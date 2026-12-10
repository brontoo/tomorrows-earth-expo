import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { release } from "./releaseScene";
import {
  createLeafStudy,
  createProceduralMangrove,
} from "./proceduralMangrove";
import { tides, type Feature, type Tide } from "./mangroveScience";

export type FieldStats = {
  triangles: number;
  calls: number;
  geometries: number;
  textures: number;
  heapMb: number | null;
};
export type FrameSample = { fps: number; p95Ms: number; frames: number };
type Point = [number, number, number];
type CameraShot = { eye: Point; target: Point };
type Update = {
  loaded: (ms: number, bytes: number) => void;
  stats: (stats: FieldStats) => void;
  selected: (index: number | null) => void;
  error: (message: string) => void;
  hover: (index: number | null) => void;
  sample: (sample: FrameSample | null) => void;
};
const shoreHeight = (x: number, z: number) =>
  -0.27 +
  0.29 *
    T.MathUtils.smoothstep(Math.abs(x - Math.sin(z * 0.21) * 2), 1.4, 3.7) +
  Math.sin(x * 0.89 + z * 0.77) * 0.013;
const locations = Array.from({ length: 48 }, (_, i) => {
  const bank = i % 2 === 0 ? 1 : -1;
  const step = Math.floor(i / 2);
  const x = bank * (4 + (step % 4) * 2.9 + Math.sin(i * 12.17) * 0.68);
  const z =
    4 -
    Math.floor(step / 4) * 3.65 -
    (step % 4) * 0.64 +
    Math.sin(i * 3.17) * 0.61;
  return new T.Vector3(x, shoreHeight(x, z), z);
});

const fieldShot: CameraShot = {
  eye: [8.5, 5.05, 11.8],
  target: [-0.05, 0.7, -2.5],
};
const closeShots: Record<Feature, CameraShot> = {
  canopy: { eye: [3.55, 2.75, 4.95], target: [0, 1.62, 0] },
  leaves: { eye: [0.3, 1.6, 0.23], target: [0, 1.25, 0] },
  trunk: { eye: [1.6, 0.95, 1.49], target: [0.08, 0.71, 0] },
  roots: { eye: [2.88, 1.48, 3.52], target: [0.04, -0.03, 0] },
  pneumatophores: { eye: [1.52, 0.64, 2.18], target: [0.23, 0.07, 0] },
};

function makeWater() {
  return new T.Mesh(
    new T.PlaneGeometry(82, 82),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: `
        varying vec3 localWorld;
        void main() {
          vec4 p = modelMatrix * vec4(position,1.);
          localWorld = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }
      `,
      fragmentShader: `
        varying vec3 localWorld;
        void main() {
          vec2 p = localWorld.xz;
          float a = sin(p.x * 9.0 + p.y * 6.0 + sin(p.y * 5.0) * .7);
          float b = cos(p.y * 7.4 - p.x * 3.7);
          float glint = smoothstep(.94, 1., .68 * a + .32 * b);
          float fade = smoothstep(5., 52., distance(cameraPosition,localWorld));
          gl_FragColor = vec4(mix(vec3(.10,.33,.30),vec3(.64,.78,.70),glint * .48 + fade * .54), .42 + fade * .34);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
  );
}

export function createInspectionScene(host: HTMLDivElement, update: Update) {
  const start = performance.now();
  const scene = new T.Scene();
  scene.background = new T.Color(0xbacfc9);
  scene.fog = new T.FogExp2(0xbacfc9, 0.025);
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.25));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  host.append(renderer.domElement);
  const camera = new T.PerspectiveCamera(40, 1, 0.015, 110);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.maxDistance = 42;
  controls.minDistance = 0.25;
  controls.maxPolarAngle = Math.PI * 0.52;
  const key = new T.DirectionalLight(0xffe5bc, 2.45);
  key.position.set(-4, 7, 5);
  const rim = new T.DirectionalLight(0xd5ece5, 1.25);
  rim.position.set(4, 3, -7);
  scene.add(key, rim, new T.HemisphereLight(0xe4f3ee, 0x6b563e, 1.73));

  const field = new T.Group();
  const survey = new T.Group();
  survey.visible = false;
  scene.add(field, survey);
  const mud = new T.PlaneGeometry(85, 85, 96, 96).rotateX(-Math.PI / 2);
  const mudPositions = mud.attributes.position;
  const colors = [];
  const sand = new T.Color(0x938569);
  const wet = new T.Color(0x554b34);
  for (let i = 0; i < mudPositions.count; i++) {
    const x = mudPositions.getX(i);
    const z = mudPositions.getZ(i);
    const y = shoreHeight(x, z);
    mudPositions.setY(i, y);
    const color = wet
      .clone()
      .lerp(sand, T.MathUtils.smoothstep(y, -0.27, 0.03))
      .multiplyScalar(0.97 + Math.cos(x * 4.4 + z * 2.7) * 0.046);
    colors.push(color.r, color.g, color.b);
  }
  mud.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  mud.computeVertexNormals();
  field.add(
    new T.Mesh(
      mud,
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94 })
    )
  );
  const flatMud = new T.Mesh(
    new T.CircleGeometry(26, 80),
    new T.MeshStandardMaterial({ color: 0x8a7a5b, roughness: 0.96 })
  );
  flatMud.rotation.x = -Math.PI / 2;
  survey.add(flatMud);
  const water = makeWater();
  water.rotation.x = -Math.PI / 2;
  water.position.y = tides.low;
  scene.add(water);

  const abort = new AbortController();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let handles = 0;
  let disposed = false;
  let asset: T.Group | undefined;
  let specimen: ReturnType<typeof createProceduralMangrove> | undefined;
  let leafStudy: T.Group | undefined;
  let selected: number | null = null;
  let count = 12;
  let cutaway = false;
  let activeFeature: Feature = "canopy";
  let targetWater: number = tides.low;
  let currentTide: Tide = "low";
  const batches: T.InstancedMesh[] = [];
  const clamp = T.MathUtils.clamp;
  const transform = new T.Object3D();
  const orbitPoint = new T.Vector3();
  let transition: {
    fromEye: T.Vector3;
    fromTarget: T.Vector3;
    toEye: T.Vector3;
    toTarget: T.Vector3;
    started: number;
    reveal: boolean;
  } | null = null;
  let test: {
    epoch: number;
    previous: number;
    frames: number[];
    eye: T.Vector3;
    target: T.Vector3;
  } | null = null;

  function paint() {
    renderer.render(scene, camera);
  }
  function summarize() {
    paint();
    const memory = (
      performance as Performance & { memory?: { usedJSHeapSize: number } }
    ).memory;
    update.stats({
      triangles: renderer.info.render.triangles,
      calls: renderer.info.render.calls,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      heapMb: memory ? Math.round(memory.usedJSHeapSize / 104857.6) / 10 : null,
    });
  }
  function shotParams(shot: CameraShot) {
    const target = new T.Vector3(...shot.target);
    const eye = new T.Vector3(...shot.eye);
    if (selected !== null) {
      eye.add(survey.position);
      target.add(survey.position);
    }
    eye
      .sub(target)
      .multiplyScalar(Math.max(1, 1.05 / camera.aspect))
      .add(target);
    return { eye, target };
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    paint();
  }
  function showStructures() {
    if (!specimen) return;
    const leafView = activeFeature === "leaves";
    if (leafView && !leafStudy) {
      leafStudy = createLeafStudy();
      leafStudy.position.y = 1.25;
      survey.add(leafStudy);
    }
    if (leafStudy) leafStudy.visible = leafView;
    specimen.tree.visible = !leafView;
    specimen.lateral.visible = cutaway;
    flatMud.visible = !cutaway;
  }
  function revealInspection() {
    field.visible = false;
    survey.visible = true;
    water.position.y = targetWater;
    showStructures();
  }
  function cancelSample() {
    if (!test) return;
    camera.position.copy(test.eye);
    controls.target.copy(test.target);
    test = null;
    controls.enabled = true;
    update.sample(null);
  }
  function frame(now: number) {
    handles = 0;
    let next = false;
    if (transition) {
      const t = clamp((now - transition.started) / 510, 0, 1);
      const ease = t * t * (3 - 2 * t);
      camera.position.lerpVectors(transition.fromEye, transition.toEye, ease);
      controls.target.lerpVectors(
        transition.fromTarget,
        transition.toTarget,
        ease
      );
      if (transition.reveal && t > 0.58 && !survey.visible) revealInspection();
      if (t < 1) next = true;
      else {
        transition = null;
        controls.enabled = true;
      }
    }
    if (test) {
      if (!test.epoch) test.epoch = test.previous = now;
      const age = now - test.epoch;
      if (age > 450 && age <= 3450) test.frames.push(now - test.previous);
      test.previous = now;
      orbitPoint
        .copy(test.eye)
        .sub(test.target)
        .applyAxisAngle(new T.Vector3(0, 1, 0), age * 0.00017);
      camera.position.copy(test.target).add(orbitPoint);
      controls.target.copy(test.target);
      if (age < 3450) next = true;
      else {
        const data = test.frames.sort((a, b) => a - b);
        camera.position.copy(test.eye);
        controls.target.copy(test.target);
        test = null;
        controls.enabled = true;
        const span = data.reduce((sum, current) => sum + current, 0);
        update.sample({
          fps: span ? (data.length * 1000) / span : 0,
          p95Ms: data[Math.max(0, Math.ceil(data.length * 0.95) - 1)] ?? 0,
          frames: data.length,
        });
      }
    }
    if (Math.abs(water.position.y - targetWater) > 0.003) {
      water.position.y = T.MathUtils.lerp(water.position.y, targetWater, 0.18);
      next = true;
    } else water.position.y = targetWater;
    controls.update();
    if (next) {
      paint();
      schedule();
    } else summarize();
  }
  function schedule() {
    if (!handles) handles = requestAnimationFrame(frame);
  }
  function move(shot: CameraShot, reveal = false, immediate = false) {
    const { eye, target } = shotParams(shot);
    if (reduced.matches || immediate) {
      transition = null;
      if (reveal) revealInspection();
      camera.position.copy(eye);
      controls.target.copy(target);
      controls.enabled = true;
      controls.update();
      summarize();
      return;
    }
    controls.enabled = false;
    transition = {
      fromEye: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toEye: eye,
      toTarget: target,
      started: performance.now(),
      reveal,
    };
    schedule();
  }

  function pick(index: number) {
    if (index >= count || index < 0 || !asset || selected !== null) return;
    cancelSample();
    if (!specimen) {
      specimen = createProceduralMangrove("hero");
      specimen.lateral.visible = false;
      const crown = new T.Box3().setFromObject(specimen.tree);
      specimen.tree.scale.setScalar(3.18 / crown.max.y);
      survey.add(specimen.tree);
    }
    selected = index;
    activeFeature = "canopy";
    cutaway = false;
    survey.position.copy(locations[index]);
    survey.position.y = 0;
    survey.updateMatrixWorld(true);
    update.selected(index);
    update.hover(null);
    move(closeShots.canopy, true);
  }

  const ray = new T.Raycaster();
  const pointer = new T.Vector2();
  const proxy = new T.Sphere();
  const hitPoint = new T.Vector3();
  const treeHeight = (index: number) =>
    3.18 * (0.79 + ((index * 47) % 31) / 100);
  let pressed: { id: number; x: number; y: number } | null = null;
  function hit(event: PointerEvent) {
    if (selected !== null || test) return null;
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      (2 * (event.clientX - bounds.left)) / bounds.width - 1,
      1 - (2 * (event.clientY - bounds.top)) / bounds.height
    );
    ray.setFromCamera(pointer, camera);
    let nearest: number | null = null;
    let distance = Infinity;
    for (let index = 0; index < count; index++) {
      const height = treeHeight(index);
      proxy.center.copy(locations[index]);
      proxy.center.y += height * 0.72;
      proxy.radius = height * 0.31;
      if (!ray.ray.intersectSphere(proxy, hitPoint)) continue;
      const next = hitPoint.distanceToSquared(ray.ray.origin);
      if (next < distance) {
        distance = next;
        nearest = index;
      }
    }
    return asset ? nearest : null;
  }
  const canvas = renderer.domElement;
  function down(event: PointerEvent) {
    pressed =
      event.isPrimary && event.button === 0
        ? { id: event.pointerId, x: event.clientX, y: event.clientY }
        : null;
  }
  function up(event: PointerEvent) {
    if (
      pressed?.id === event.pointerId &&
      Math.hypot(pressed.x - event.clientX, pressed.y - event.clientY) < 8
    ) {
      const index = hit(event);
      if (index !== null) pick(index);
    }
    pressed = null;
  }
  function hover(event: PointerEvent) {
    if (event.pointerType === "mouse" && !event.buttons)
      update.hover(hit(event));
  }
  const clearHover = () => update.hover(null);
  const clearPress = () => {
    pressed = null;
  };
  const contextLost = () => {
    update.error("The graphics context was lost. Reload the lab to try again.");
  };
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointermove", hover);
  canvas.addEventListener("pointerleave", clearHover);
  canvas.addEventListener("pointercancel", clearPress);
  controls.addEventListener("change", () => {
    if (!test && !transition && !handles) paint();
  });
  const observer = new ResizeObserver(resize);
  resize();
  observer.observe(host);
  move(fieldShot, false, true);

  void (async () => {
    try {
      const response = await fetch("/worlds/abu-dhabi/grey-mangrove-far.glb", {
        signal: abort.signal,
      });
      if (!response.ok)
        throw new Error(`Grove asset returned HTTP ${response.status}.`);
      const bytes = await response.arrayBuffer();
      const { scene: model } = await new GLTFLoader().parseAsync(
        bytes,
        "/worlds/abu-dhabi/"
      );
      if (disposed) {
        release(model);
        return;
      }
      asset = model;
      model.updateMatrixWorld(true);
      const bounds = new T.Box3().setFromObject(model, true);
      const origin = bounds.getCenter(new T.Vector3());
      origin.y = bounds.min.y;
      const normal = 3.18 / Math.max(0.01, bounds.max.y - bounds.min.y);
      model.traverse(mesh => {
        if (!(mesh instanceof T.Mesh)) return;
        const batch = new T.InstancedMesh(
          mesh.geometry,
          mesh.material,
          locations.length
        );
        locations.forEach((location, i) => {
          const scale = (normal * treeHeight(i)) / 3.18;
          transform.rotation.set(0, i * 2.39996, 0);
          transform.scale.setScalar(scale);
          transform.position
            .copy(origin)
            .multiplyScalar(-scale)
            .applyQuaternion(transform.quaternion)
            .add(location);
          transform.updateMatrix();
          batch.setMatrixAt(
            i,
            transform.matrix.clone().multiply(mesh.matrixWorld)
          );
        });
        batch.count = count;
        batch.computeBoundingSphere();
        field.add(batch);
        batches.push(batch);
      });
      summarize();
      update.loaded(performance.now() - start, bytes.byteLength);
    } catch (error) {
      if (!disposed)
        update.error(
          error instanceof Error
            ? error.message
            : "The GLB grove could not load."
        );
    }
  })();

  return {
    inspect: pick,
    feature(next: Feature) {
      if (!specimen || selected === null) return;
      cancelSample();
      activeFeature = next;
      if (next === "roots") cutaway = true;
      showStructures();
      move(closeShots[next], !survey.visible);
    },
    cutaway(value: boolean) {
      if (!specimen || selected === null) return;
      cancelSample();
      cutaway = value;
      flatMud.visible = !value;
      specimen.lateral.visible = value;
      summarize();
    },
    tide(next: Tide) {
      cancelSample();
      currentTide = next;
      targetWater = tides[currentTide];
      if (reduced.matches) {
        water.position.y = targetWater;
        summarize();
      } else schedule();
    },
    count(next: number) {
      cancelSample();
      count = next;
      batches.forEach(batch => {
        batch.count = count;
        batch.computeBoundingSphere();
      });
      summarize();
    },
    orbit(turn: number, zoom = 1) {
      cancelSample();
      transition = null;
      if (selected !== null && !survey.visible) revealInspection();
      controls.enabled = true;
      orbitPoint
        .copy(camera.position)
        .sub(controls.target)
        .applyAxisAngle(new T.Vector3(0, 1, 0), turn)
        .multiplyScalar(zoom);
      camera.position.copy(controls.target).add(orbitPoint);
      controls.update();
      summarize();
    },
    benchmark() {
      if (test || transition || !asset) return false;
      controls.enabled = false;
      test = {
        epoch: 0,
        previous: 0,
        frames: [],
        eye: camera.position.clone(),
        target: controls.target.clone(),
      };
      schedule();
      return true;
    },
    reset() {
      cancelSample();
      selected = null;
      cutaway = false;
      activeFeature = "canopy";
      currentTide = "low";
      targetWater = tides.low;
      water.position.y = targetWater;
      field.visible = true;
      survey.visible = false;
      flatMud.visible = true;
      count = 12;
      batches.forEach(batch => {
        batch.count = count;
        batch.computeBoundingSphere();
      });
      update.hover(null);
      update.selected(null);
      move(fieldShot, false, true);
    },
    dispose() {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(handles);
      observer.disconnect();
      controls.dispose();
      batches.forEach(batch => {
        field.remove(batch);
        batch.dispose();
      });
      if (asset) release(asset);
      release(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
