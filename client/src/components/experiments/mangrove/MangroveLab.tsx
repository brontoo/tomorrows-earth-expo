import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Minus, Plus, RotateCcw, RotateCw } from "lucide-react";
import MangroveComparison from "./MangroveComparison";
import {
  createInspectionScene,
  type FieldStats,
  type FrameSample,
} from "./inspectionScene";
import {
  featureIds,
  features,
  sources,
  type Feature,
  type Tide,
} from "./mangroveScience";
import "./mangrove-lab.css";

const tideOptions: { key: Tide; label: string }[] = [
  { key: "low", label: "Low" },
  { key: "rising", label: "Mid" },
  { key: "high", label: "High" },
];

function FieldLab() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createInspectionScene> | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [count, setCount] = useState(12);
  const [active, setActive] = useState<Feature>("canopy");
  const [tide, setTide] = useState<Tide>("low");
  const [cutaway, setCutaway] = useState(false);
  const [loaded, setLoaded] = useState<{ ms: number; bytes: number } | null>(
    null
  );
  const [stats, setStats] = useState<FieldStats | null>(null);
  const [sample, setSample] = useState<FrameSample | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [issue, setIssue] = useState("");

  useEffect(() => {
    if (!host.current) return;
    try {
      scene.current = createInspectionScene(host.current, {
        loaded: (ms, bytes) => setLoaded({ ms, bytes }),
        stats: setStats,
        selected: index => {
          setSelected(index);
          setActive("canopy");
          setCutaway(false);
          setSample(null);
        },
        hover: setHover,
        error: setIssue,
        sample: result => {
          setSample(result);
          setMeasuring(false);
        },
      });
    } catch {
      setIssue("The viewer needs a working WebGL 2 context.");
    }
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  function reset() {
    scene.current?.reset();
    setCount(12);
    setTide("low");
    setMeasuring(false);
  }
  function chooseFeature(next: Feature) {
    setSample(null);
    setActive(next);
    if (next === "roots") setCutaway(true);
    scene.current?.feature(next);
  }
  function changeTide(next: Tide) {
    setSample(null);
    setTide(next);
    scene.current?.tide(next);
  }
  const feature = features[active];
  const inspecting = selected !== null;

  return (
    <div className="lab-body">
      <section
        className="lab-visual"
        aria-label={inspecting ? "Specimen viewport" : "Grove viewport"}
      >
        <div className="lab-view">
          <div
            ref={host}
            className="lab-canvas"
            data-selectable={hover !== null}
          />
          <p className="lab-view-tag" data-testid="field-mode">
            {inspecting
              ? `Tree ${selected + 1} · ${feature.label}`
              : hover !== null
                ? `Inspect tree ${hover + 1}`
                : `${count}-tree GLB grove`}
          </p>
          {(issue || !loaded) && (
            <p className="lab-status" role="status">
              {issue || "Loading the grove…"}
            </p>
          )}
        </div>
        <div className="lab-viewport-footer">
          <span>
            {inspecting
              ? "Drag to orbit · Scroll or pinch to zoom"
              : "Select a tree in the grove to begin"}
          </span>
          <div className="lab-view-buttons" aria-label="Camera controls">
            <button
              type="button"
              aria-label="Rotate left"
              onClick={() => scene.current?.orbit(-0.28)}
            >
              <RotateCcw size={17} />
            </button>
            <button
              type="button"
              aria-label="Rotate right"
              onClick={() => scene.current?.orbit(0.28)}
            >
              <RotateCw size={17} />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => scene.current?.orbit(0, 0.8)}
            >
              <Plus size={17} />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => scene.current?.orbit(0, 1.25)}
            >
              <Minus size={17} />
            </button>
            <button type="button" onClick={reset}>
              Reset scene
            </button>
          </div>
        </div>
      </section>
      <aside className="lab-sidebar">
        {!inspecting ? (
          <>
            <p className="lab-eyebrow">FIELD VIEW</p>
            <h2>Choose a tree</h2>
            <p>
              Explore the grove, then open a model of <i>Avicennia marina</i> to
              examine its adaptations.
            </p>
            <div className="lab-field">
              <label htmlFor="lab-count">Trees in grove</label>
              <select
                id="lab-count"
                value={count}
                disabled={!loaded || measuring}
                onChange={event => {
                  const value = Number(event.currentTarget.value);
                  setCount(value);
                  setSample(null);
                  scene.current?.count(value);
                }}
              >
                <option value="12">12 trees</option>
                <option value="48">48 trees</option>
              </select>
            </div>
            <button
              className="lab-primary"
              type="button"
              onClick={() => scene.current?.inspect(0)}
              disabled={!loaded}
            >
              Inspect a tree
            </button>
          </>
        ) : (
          <>
            <p className="lab-eyebrow">SCIENTIFIC INSPECTION</p>
            <h2>{feature.label}</h2>
            <div className="lab-feature-buttons" aria-label="Plant structures">
              {featureIds.map(id => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === active}
                  onClick={() => chooseFeature(id)}
                >
                  {features[id].label}
                </button>
              ))}
            </div>
            <div className="lab-fact">
              <p>{feature.fact}</p>
              <a
                href={sources[feature.source]}
                target="_blank"
                rel="noreferrer"
              >
                Botanical source ↗
              </a>
            </div>
            <div className="lab-observation">
              <span>OBSERVE</span>
              <p>{feature.question}</p>
            </div>
            <p className="lab-model-note">{feature.model}</p>
            <button
              type="button"
              aria-pressed={cutaway}
              onClick={() => {
                setCutaway(!cutaway);
                scene.current?.cutaway(!cutaway);
              }}
            >
              Cutaway
            </button>
          </>
        )}
        <div className="lab-tide" aria-label="Illustrative tide">
          <span>Illustrative tide</span>
          <div>
            {tideOptions.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                disabled={!loaded}
                aria-pressed={tide === key}
                onClick={() => changeTide(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <details className="lab-diagnostics">
          <summary>Performance measurements</summary>
          <dl>
            <div>
              <dt>Scene triangles</dt>
              <dd data-testid="field-triangles">
                {stats?.triangles.toLocaleString() ?? "—"}
              </dd>
            </div>
            <div>
              <dt>Draw calls</dt>
              <dd data-testid="field-calls">{stats?.calls ?? "—"}</dd>
            </div>
            <div>
              <dt>Initial grove load</dt>
              <dd data-testid="field-load">
                {loaded ? loaded.ms.toFixed(1) + " ms" : "—"}
              </dd>
            </div>
            <div>
              <dt>Grove GLB</dt>
              <dd data-testid="field-bytes">
                {loaded ? loaded.bytes.toLocaleString() + " B" : "—"}
              </dd>
            </div>
            <div>
              <dt>Page JS heap</dt>
              <dd data-testid="field-heap">
                {stats?.heapMb === null || stats?.heapMb === undefined
                  ? "Unavailable"
                  : stats.heapMb + " MiB"}
              </dd>
            </div>
            <div>
              <dt>Geometries / textures</dt>
              <dd data-testid="field-resources">
                {stats ? stats.geometries + " / " + stats.textures : "—"}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={measuring || !loaded}
            onClick={() => {
              if (scene.current?.benchmark()) {
                setSample(null);
                setMeasuring(true);
              }
            }}
          >
            Measure orbit
          </button>
          <p className="lab-measure" role="status" data-testid="field-sample">
            {measuring
              ? "Measuring orbit…"
              : sample
                ? `${sample.fps.toFixed(1)} FPS · ${sample.p95Ms.toFixed(1)} ms p95 · ${sample.frames} frames`
                : ""}
          </p>
        </details>
        {inspecting && (
          <button className="lab-return" type="button" onClick={reset}>
            <ArrowLeft size={17} /> Return to grove
          </button>
        )}
      </aside>
    </div>
  );
}

export default function MangroveLab() {
  const [compare, setCompare] = useState(false);
  return (
    <main className="mangrove-lab">
      <header>
        <div>
          <p className="lab-eyebrow">THE SEVEN EMIRATES · ABU DHABI</p>
          <h1>Grey mangrove lab</h1>
        </div>
        <nav className="lab-switch" aria-label="Lab views">
          <button
            type="button"
            aria-pressed={!compare}
            onClick={() => setCompare(false)}
          >
            Explore grove
          </button>
          <button
            type="button"
            aria-pressed={compare}
            onClick={() => setCompare(true)}
          >
            Compare models
          </button>
        </nav>
      </header>
      {compare ? <MangroveComparison /> : <FieldLab />}
      <footer>
        Experimental species study · Botanical traits are sourced. Model
        dimensions and tide heights are illustrative.
      </footer>
    </main>
  );
}
