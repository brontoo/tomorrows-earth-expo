import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createProceduralMangrove, type Detail } from "./proceduralMangrove";
import spec from "./mangroveSpec.json";
import "./mangrove-lab.css";

const details = ["hero", "low", "far"] as const;
type Source = "procedural" | "existing";
type View = "whole" | "low-angle" | "roots";
type Statistics = {
  triangles: number;
  calls: number;
  setupMs: number;
  bytes: number;
};

function release(root: T.Object3D) {
  const materials = new Set<T.Material>();
  root.traverse(object => {
    if (!(object instanceof T.Mesh)) return;
    if (object instanceof T.InstancedMesh) object.dispose();
    object.geometry.dispose();
    for (const material of Array.isArray(object.material)
      ? object.material
      : [object.material])
      materials.add(material);
  });
  for (const material of Array.from(materials)) {
    const maps = new Set(
      Object.values(material).filter(
        value => value instanceof T.Texture
      ) as T.Texture[]
    );
    maps.forEach(map => map.dispose());
    material.dispose();
  }
}

export default function MangroveLab() {
  const host = useRef<HTMLDivElement>(null);
  const [source, setSource] = useState<Source>("procedural");
  const [detail, setDetail] = useState<Detail>("hero");
  const [view, setView] = useState<View>("whole");
  const [issue, setIssue] = useState("");
  const [stats, setStats] = useState<Statistics | null>(null);
  const [benchmark, setBenchmark] = useState<string>("");
  const actions = useRef<{
    setView: (view: View) => void;
    benchmark: () => void;
  } | null>(null);

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    const scene = new T.Scene();
    scene.background = new T.Color(0xc1cec9);
    scene.fog = new T.Fog(0xc1cec9, 18, 38);
    const camera = new T.PerspectiveCamera(35, 1, 0.04, 60);
    camera.position.set(7.2, 4.2, 8.6);
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch {
      setIssue("A WebGL 2 context is required for the specimen viewer.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    target.append(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 0.65;
    controls.maxDistance = 22;
    controls.target.set(0, 1.2, 0);
    controls.update();
    const sun = new T.DirectionalLight(0xffe6bf, 2.8);
    sun.position.set(-3, 8, 4);
    const rim = new T.DirectionalLight(0xe1f5ff, 1.2);
    rim.position.set(3, 2, -5);
    scene.add(sun, rim, new T.HemisphereLight(0xe4f5ff, 0x574d39, 2.0));
    const ground = new T.Mesh(
      new T.CircleGeometry(22, 64),
      new T.MeshStandardMaterial({ color: 0x827a60, roughness: 0.93 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.008;
    scene.add(ground);
    const shadow = new T.Mesh(
      new T.CircleGeometry(2.17, 48),
      new T.MeshBasicMaterial({
        color: 0x443d2c,
        transparent: true,
        opacity: 0.11,
      })
    );
    shadow.rotation.copy(ground.rotation);
    shadow.position.set(0.24, 0.001, -0.21);
    shadow.scale.y = 0.62;
    scene.add(shadow);
    const specimen = new T.Group();
    scene.add(specimen);
    let laterals: T.Group | undefined;
    let settled = false;
    let disposed = false;
    let running = 0;
    const abort = new AbortController();
    const paint = () => renderer.render(scene, camera);
    const observer = new ResizeObserver(() => {
      const { width, height } = target.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      paint();
    });
    observer.observe(target);
    controls.addEventListener("change", paint);
    function setCamera(next: View) {
      const cutaway = next === "roots" && source === "procedural";
      if (laterals) laterals.visible = cutaway;
      ground.visible = shadow.visible = !cutaway;
      if (next === "roots") {
        camera.position.set(2.7, 1.27, 2.5);
        controls.target.set(0.28, 0.05, 0.13);
      } else if (next === "low-angle") {
        camera.position.set(-8.9, 2, 2.0);
        controls.target.set(0, 1.47, 0);
      } else {
        camera.position.set(7.2, 4.2, 8.6);
        controls.target.set(0, 1.2, 0);
      }
      const aspectFit = Math.max(1, 0.9 / camera.aspect);
      camera.position
        .sub(controls.target)
        .multiplyScalar(aspectFit)
        .add(controls.target);
      controls.update();
      paint();
    }
    actions.current = {
      setView: setCamera,
      benchmark() {
        if (!settled || running) return;
        setBenchmark("Measuring…");
        const gl = renderer.getContext();
        const samples: number[] = [];
        // Same static viewport in all modes. Synchronous finish includes graphics completion.
        const tick = () => {
          const start = performance.now();
          paint();
          gl.finish();
          const elapsed = performance.now() - start;
          if (samples.length >= 5) samples.push(elapsed);
          else samples.push(0);
          if (samples.length < 35) running = requestAnimationFrame(tick);
          else {
            const sorted = samples.slice(5).sort((a, b) => a - b);
            running = 0;
            setBenchmark(
              `${sorted[15].toFixed(1)} ms median · ${sorted[28].toFixed(1)} ms p95`
            );
          }
        };
        running = requestAnimationFrame(tick);
      },
    };

    async function load() {
      const start = performance.now();
      let bytes = 0;
      if (source === "procedural") {
        const created = createProceduralMangrove(detail);
        specimen.add(created.tree);
        const crown = new T.Box3().setFromObject(created.tree);
        created.tree.scale.setScalar(spec.heightMetres / crown.max.y);
        laterals = created.lateral;
      } else {
        const path = `/worlds/abu-dhabi/mangrove-${detail}.glb`;
        const response = await fetch(path, { signal: abort.signal });
        if (!response.ok)
          throw new Error(`Asset request returned ${response.status}.`);
        const buffer = await response.arrayBuffer();
        bytes = buffer.byteLength;
        const { scene: model } = await new GLTFLoader().parseAsync(
          buffer,
          "/worlds/abu-dhabi/"
        );
        if (disposed) {
          release(model);
          return;
        }
        const bounds = new T.Box3().setFromObject(model, true);
        const center = bounds.getCenter(new T.Vector3());
        const scale =
          spec.heightMetres / Math.max(0.001, bounds.max.y - bounds.min.y);
        const anchor = new T.Group();
        anchor.add(model);
        anchor.scale.setScalar(scale);
        anchor.position.set(
          -center.x * scale,
          -bounds.min.y * scale,
          -center.z * scale
        );
        specimen.add(anchor);
      }
      setCamera("whole");
      setStats({
        triangles: renderer.info.render.triangles - 112,
        calls: renderer.info.render.calls - 2,
        setupMs: performance.now() - start,
        bytes,
      });
      settled = true;
    }
    void load().catch(error => {
      if (!disposed)
        setIssue(
          error instanceof Error
            ? error.message
            : "The specimen could not load."
        );
    });
    return () => {
      disposed = true;
      actions.current = null;
      abort.abort();
      cancelAnimationFrame(running);
      observer.disconnect();
      controls.removeEventListener("change", paint);
      controls.dispose();
      release(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [source, detail]);

  function resetComparison(nextSource: Source, nextDetail: Detail) {
    if (nextSource === source && nextDetail === detail) return;
    setIssue("");
    setBenchmark("");
    setStats(null);
    setView("whole");
    setSource(nextSource);
    setDetail(nextDetail);
  }
  return (
    <main className="mangrove-lab">
      <header>
        <div>
          <p className="lab-eyebrow">THE SEVEN EMIRATES · ABU DHABI</p>
          <h1>Grey mangrove lab</h1>
        </div>
        <a
          href="https://www.grida.no/resources/8939"
          target="_blank"
          rel="noreferrer"
        >
          Abu Dhabi field reference ↗
        </a>
      </header>
      <section className="lab-body">
        <div className="lab-view">
          <div
            ref={host}
            className="lab-canvas"
            aria-label="Interactive grey mangrove model"
          />
          <p className="lab-view-tag">
            {source === "procedural" ? "Procedural specimen" : "Original GLB"} ·{" "}
            {detail}
          </p>
          {(issue || !stats) && (
            <p className="lab-status" role="status">
              {issue || "Preparing specimen…"}
            </p>
          )}
        </div>
        <aside>
          <div className="lab-field">
            <label htmlFor="lab-source">Model</label>
            <select
              id="lab-source"
              value={source}
              onChange={event =>
                resetComparison(event.target.value as Source, detail)
              }
            >
              <option value="procedural">Procedural grey mangrove</option>
              <option value="existing">Existing mangrove GLB</option>
            </select>
          </div>
          <div className="lab-field">
            <label htmlFor="lab-detail">Level of detail</label>
            <select
              id="lab-detail"
              value={detail}
              onChange={event =>
                resetComparison(source, event.target.value as Detail)
              }
            >
              {details.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="lab-inspection" aria-label="Inspection viewpoints">
            {(
              [
                ["whole", "Whole tree"],
                ["low-angle", "Branching"],
                ["roots", "Roots"],
              ] as const
            ).map(([id, name]) => (
              <button
                type="button"
                key={id}
                disabled={!stats}
                aria-pressed={view === id}
                onClick={() => {
                  actions.current?.setView(id);
                  setView(id);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <p>
            {view === "roots" && source === "procedural"
              ? "The sediment is hidden to show how upright pneumatophores join lateral roots. The underground layout is illustrative."
              : view === "low-angle"
                ? "Look under the canopy. Grey mangrove leaves grow in opposite pairs and have a paler lower surface."
                : "Drag to orbit or scroll to zoom. Compare the spreading crown and the upright breathing roots."}
          </p>
          <dl>
            <div>
              <dt>Triangles</dt>
              <dd data-testid="triangles">
                {stats?.triangles.toLocaleString() ?? "—"}
              </dd>
            </div>
            <div>
              <dt>Model draw calls</dt>
              <dd data-testid="draw-calls">{stats?.calls ?? "—"}</dd>
            </div>
            <div>
              <dt>GLB payload</dt>
              <dd data-testid="model-bytes">
                {stats?.bytes.toLocaleString() ?? "—"} B
              </dd>
            </div>
            <div>
              <dt>Load and first render</dt>
              <dd data-testid="setup-ms">
                {stats?.setupMs.toFixed(1) ?? "—"} ms
              </dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={!stats || benchmark === "Measuring…"}
            onClick={() => actions.current?.benchmark()}
          >
            Measure render time
          </button>
          <p className="lab-measure" role="status">
            {benchmark}
          </p>
        </aside>
      </section>
      <footer>
        Experimental species study · Dimensions and root layout are
        illustrative.
      </footer>
    </main>
  );
}
