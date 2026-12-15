import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import {
  forestBankY as bank,
  forestChannel as channel,
} from "../forestTerrain";
import {
  canPaddle,
  canReach,
  canWalk,
  START,
  stations,
  WATER_HALF,
  type Position,
} from "./mission";
import { explorer } from "./player";
import { createGrove, createShorelineLife } from "./vegetation";
import { addAtmosphere, coastSand, coastWater, haze } from "./coast";
import { damping, kayakMotion, paddleWater } from "./kayakMotion";
import { boardExplorer, createKayakSeat, disembarkExplorer } from "./kayakSeat";

import { createAutoQuality, type Quality, type RenderQuality } from "./quality";
type Inputs = {
  getFixed(): number;
  getQuality(): Quality;
  motionReduced(): boolean;
  canMove(): boolean;
  isFinished(): boolean;
  isActive(): boolean;
  stationElements: (HTMLElement | null)[];
  onPosition(position: Position): void;
  onIssue(message: string): void;
};
const ASSETS = "/worlds/abu-dhabi/";
const sand = new T.Color(0xb69666),
  mud = new T.Color(0x676654);
const standard = (color: number) =>
  new T.MeshStandardMaterial({ color, roughness: 0.93 });
const flat = (color: number) => new T.MeshBasicMaterial({ color });
function noise(n: number) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function mountMissionScene(host: HTMLElement, opts: Inputs) {
  const world = new T.Scene();
  world.background = new T.Color(haze);
  world.fog = new T.Fog(haze, 32, 108);
  addAtmosphere(world);
  const camera = new T.PerspectiveCamera(55, 1, 0.09, 250);
  const renderer = new T.WebGLRenderer({
    antialias: opts.getQuality() === "balanced",
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.AgXToneMapping;
  renderer.toneMappingExposure = 1.12;
  // Shadow maps cost a second render of every caster, so only the full
  // quality tier pays for them; reduced keeps the painted blob shadows.
  renderer.shadowMap.enabled = opts.getQuality() === "balanced";
  renderer.shadowMap.type = T.PCFShadowMap;
  host.appendChild(renderer.domElement);
  // Warmer late-afternoon key lighting emphasizes foliage and the waterline.
  // Reuse the existing light rig; additional shadow-casting lights are costly.
  const hemisphere = new T.HemisphereLight(0xe0edf0, 0x53513b, 1.17);
  const sun = new T.DirectionalLight(0xffd59c, 2.88);
  sun.position.set(-30, 18, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 110;
  // The frustum covers both banks and the channel, not the far skyline.
  sun.shadow.camera.left = -42;
  sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42;
  sun.shadow.camera.bottom = -42;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  sun.shadow.camera.updateProjectionMatrix();
  sun.target.position.set(0, 0, -6);
  world.add(hemisphere, sun, sun.target);
  // Image-based lighting baked from the sky dome: every standard material
  // picks up soft sky ambience, which reads as the illustration's open-air light.
  const pmrem = new T.PMREMGenerator(renderer);
  const skyOnly = new T.Scene();
  addAtmosphere(skyOnly);
  const environment = pmrem.fromScene(skyOnly, 0.04).texture;
  world.environment = environment;
  world.environmentIntensity = 0.66;
  pmrem.dispose();
  const terrain = new T.PlaneGeometry(145, 84, 146, 84).rotateX(-Math.PI / 2);
  const vertices = terrain.getAttribute("position"),
    tint = new T.Color(),
    colors = new Float32Array(vertices.count * 3);
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      z = vertices.getZ(i) - 12,
      beyond = T.MathUtils.smoothstep(Math.abs(x), 19, 43),
      surf = bank(x, z) - Math.max(0, -z - 24) * 0.14,
      y =
        surf +
        (1 - beyond) *
          T.MathUtils.smoothstep(Math.abs(x - channel(z)), 8.3, 15) *
          (0.38 * Math.sin(x * 0.64 + z * 0.25) + 0.22 * Math.sin(z * 0.88)) -
        beyond * 1.4;
    vertices.setXYZ(i, x, y, z);
    tint.copy(mud).lerp(sand, T.MathUtils.smoothstep(y, -0.25, 0.56));
    tint.multiplyScalar(0.91 + noise(i) * 0.14).toArray(colors, i * 3);
  }
  terrain.computeVertexNormals();
  terrain.setAttribute("color", new T.BufferAttribute(colors, 3));
  const ground = new T.Mesh(terrain, coastSand());
  ground.receiveShadow = true;
  world.add(ground);
  const water = coastWater(stations.map(st => new T.Vector2(st.x + 3.6, st.z)));
  const surface = new T.Mesh(
    new T.PlaneGeometry(330, 330).rotateX(-Math.PI / 2),
    water
  );
  surface.position.set(0, 0.17, -35);
  surface.renderOrder = 3;
  world.add(surface);
  const box = new T.BoxGeometry(1, 1, 1),
    cylinder = new T.CylinderGeometry(0.65, 1, 1, 5),
    stoneGeometry = new T.DodecahedronGeometry(1, 0),
    ringGeometry = new T.RingGeometry(0.87, 1, 24).rotateX(-Math.PI / 2);
  const object = new T.Object3D();
  function prop(
    geo: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    parent: T.Object3D = world
  ) {
    const mesh = new T.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    parent.add(mesh);
    return mesh;
  }
  const outletPipe = new T.CylinderGeometry(
    0.205,
    0.205,
    0.46,
    16,
    1,
    true
  ).rotateX(Math.PI / 2);
  const cap = new T.CircleGeometry(0.204, 16);
  const rim = new T.TorusGeometry(0.207, 0.025, 6, 16);
  const strap = new T.TorusGeometry(0.18, 0.016, 5, 19);
  const runoffFlow = new T.PlaneGeometry(0.46, 0.29).rotateX(-Math.PI / 2);
  const leafShape = new T.SphereGeometry(1, 9, 5);
  const youngLeaf = standard(0x5c9144);
  const stone = standard(0x7e8173),
    inner = flat(0x263332),
    oldZinc = standard(0xa18e6f);
  const rootMat = standard(0x63503a),
    stressedMat = standard(0x857449),
    gold = flat(0xc9aa69),
    green = flat(0x85b97f);
  const roots = new T.InstancedMesh(cylinder, rootMat, 250);
  let rootCount = 0;
  for (let i = 0; i < 430 && rootCount < 250; i++) {
    const z = -23 + noise(i * 7 + 18) * 44,
      x = channel(z) + (noise(i * 9) * 2 - 1) * 6.1,
      y = bank(x, z),
      h = 0.12 + noise(i * 9 + 1) * 0.38;
    if (y < 0.115 || y > 0.49) continue;
    object.position.set(x, y + h * 0.46, z);
    object.scale.set(0.025, h, 0.025);
    object.rotation.set(noise(i) * 0.23, noise(i + 1) * 6, 0);
    object.updateMatrix();
    roots.setMatrixAt(rootCount++, object.matrix);
  }
  roots.count = rootCount;
  world.add(roots);

  // Recognizable five-tower Corniche silhouette, faceted profiles rather than a heavy model.
  const skyline = new T.Group();
  skyline.position.set(27, -0.13, -65);
  world.add(skyline);
  const towers = [
    [0, 11, 1.55, 0.51],
    [2.35, 13.8, 1.36, -0.28],
    [4.9, 17.3, 1.5, -0.7],
    [7.6, 12.45, 1.7, 0.5],
    [10, 9.8, 1.54, 0.6],
  ];
  const towerMat = new T.MeshStandardMaterial({
    color: 0x688e99,
    roughness: 0.68,
  });
  towerMat.side = T.DoubleSide;
  for (const [x, h, w, curve] of towers) {
    const points: number[] = [];
    const index: number[] = [];
    for (let j = 0; j < 5; j++) {
      const t = j / 4,
        center = x + curve * t * t,
        width =
          w * (0.86 + 0.18 * Math.sin(t * Math.PI)) * (j === 4 ? 0.77 : 1);
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        points.push(
          center + Math.cos(a) * width * 0.72,
          t * h + (j === 4 ? Math.sin(a) * 0.3 : 0),
          Math.sin(a) * width * 0.63
        );
      }
    }
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 8; k++) {
        const a = j * 8 + k,
          b = j * 8 + ((k + 1) % 8);
        index.push(a, b, a + 8, b, b + 8, a + 8);
      }
    for (let k = 1; k < 7; k++) index.push(32, 32 + k, 33 + k);
    const shell = new T.BufferGeometry();
    shell.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    shell.setIndex(index);
    shell.computeVertexNormals();
    skyline.add(new T.Mesh(shell, towerMat));
  }
  for (let i = 0; i < 16; i++) {
    const h = 0.46 + noise(i + 30) * 2.2;
    prop(box, towerMat, i * 2.1 - 10, h * 0.5, -1.2, 1.9, h, 2.05, skyline);
  }

  const grove = createGrove(world);
  const shoreline = createShorelineLife(world);
  // Pneumatophore fields: dense breathing-root spikes along both waterlines,
  // the signature texture of a grey-mangrove creek at low tide.
  const spikeGeometry = new T.CylinderGeometry(0.011, 0.036, 0.34, 5).translate(
    0,
    0.15,
    0
  );
  const spikeMaterial = new T.MeshStandardMaterial({
    color: 0x554838,
    roughness: 0.97,
  });
  const spikeTransforms: T.Matrix4[] = [];
  for (let z = -30; z < 19.5; z += 0.16) {
    for (const side of [-1, 1]) {
      const per = 1 + Math.floor(noise(z * 13 + side * 7) * 3);
      for (let k = 0; k < per; k++) {
        const seed = z * 91 + k * 17 + side * 31;
        const x =
          channel(z) +
          side * (WATER_HALF - 0.55 + noise(seed) * 3.1) +
          (noise(seed + 5) - 0.5) * 0.3;
        const y = bank(x, z);
        if (y < -0.24 || y > 0.52) continue;
        object.position.set(x, y - 0.05, z + (noise(seed + 9) - 0.5) * 0.14);
        object.rotation.set(
          (noise(seed + 13) - 0.5) * 0.22,
          noise(seed + 21) * 6.3,
          (noise(seed + 27) - 0.5) * 0.22
        );
        const s = 0.55 + noise(seed + 33) * 1.05;
        object.scale.set(s, s * (0.72 + noise(seed + 41) * 0.7), s);
        object.updateMatrix();
        spikeTransforms.push(object.matrix.clone());
      }
    }
  }
  const spikes = new T.InstancedMesh(
    spikeGeometry,
    spikeMaterial,
    spikeTransforms.length
  );
  spikeTransforms.forEach((m, i) => spikes.setMatrixAt(i, m));
  spikes.frustumCulled = false;
  world.add(spikes);
  const groundPebbles = new T.InstancedMesh(
    stoneGeometry,
    standard(0x8e8e74),
    350
  );
  for (let i = 0; i < groundPebbles.count; i++) {
    const z = -23 + noise(i + 27) * 46,
      x = channel(z) + (i % 2 === 0 ? 1 : -1) * (3.4 + noise(i + 71) * 11.9),
      size = 0.018 + Math.pow(noise(i + 619), 3) * 0.105;
    object.position.set(x, bank(x, z) + size * 0.23, z);
    object.rotation.set(noise(i) * 0.29, i, 0);
    object.scale.set(size * 1.36, size * 0.49, size);
    object.updateMatrix();
    groundPebbles.setMatrixAt(i, object.matrix);
  }
  world.add(groundPebbles);
  const fixes: T.Group[] = [];
  const debris: T.Group[] = [];
  const shadow = flat(0x72725b);
  shadow.transparent = true;
  shadow.opacity = 0.36;
  shadow.depthWrite = false;
  for (const st of stations) {
    const group = new T.Group(),
      fixed = new T.Group(),
      y = bank(st.x, st.z) + 0.028;
    group.position.set(st.x, y, st.z);
    fixed.position.copy(group.position);
    world.add(group, fixed);
    fixes.push(fixed);
    debris.push(group);
    prop(ringGeometry, gold, 0, 0.02, 0, 0.72, 1, 0.72, group);
    prop(ringGeometry, green, 0, 0.02, 0, 0.68, 1, 0.68, fixed);
    if (st.kind === "runoff") {
      for (const state of [group, fixed]) {
        const mouth = new T.Group();
        mouth.position.set(0.03, 0.19, 0.06);
        mouth.rotation.y = 0.48;
        state.add(mouth);
        prop(outletPipe, stone, 0, 0, 0, 1, 1, 1, mouth);
        prop(cap, inner, 0, 0, 0.214, 1, 1, 1, mouth);
        prop(rim, stone, 0, 0, 0.232, 1, 1, 1, mouth);
        prop(box, stone, 0, -0.12, -0.04, 0.63, 0.12, 0.55, mouth);
        if (state === group) {
          for (let i = 0; i < 4; i++) {
            const slat = prop(
              box,
              i % 2 ? oldZinc : rootMat,
              -0.09 + i * 0.065,
              -0.025 + i * 0.026,
              0.26,
              0.26,
              0.05,
              0.037,
              mouth
            );
            slat.rotation.z = 0.59 + i * 0.24;
          }
        } else {
          const flow = prop(
            runoffFlow,
            flat(0x689c8a),
            0,
            -0.173,
            0.38,
            1,
            1,
            1,
            mouth
          );
          flow.material.transparent = true;
          flow.material.opacity = 0.45;
        }
      }
    } else if (st.kind === "litter") {
      for (let i = 0; i < 3; i++) {
        const loop = prop(
          strap,
          i % 2 === 1 ? standard(0x537971) : oldZinc,
          i * 0.22 - 0.28,
          0.054 + i * 0.018,
          0.12 - i * 0.15,
          1.21,
          0.62,
          0.83,
          group
        );
        loop.rotation.set(1.36, i * 0.3, i * 0.47);
      }
    } else {
      prop(cylinder, rootMat, 0, 0.26, 0.13, 0.07, 0.49, 0.07, group);
      prop(box, stressedMat, 0.02, 0.48, 0.13, 0.32, 0.135, 0.065, group);
      for (const x of [-0.42, 0.42])
        prop(cylinder, rootMat, x, 0.24, 0, 0.055, 0.46, 0.055, fixed);
      prop(box, green, 0, 0.405, 0.02, 0.83, 0.043, 0.054, fixed);
      if (st.kind === "plant") {
        for (let i = 0; i < 3; i++) {
          const x = -0.26 + i * 0.26,
            h = 0.34 + i * 0.095,
            z = 0.27 + (i % 2) * 0.24;
          prop(
            cylinder,
            rootMat,
            x,
            h * 0.5,
            z,
            0.034,
            h,
            0.034,
            fixed
          ).rotation.z = 0.12 * (i - 1);
          for (let j = 0; j < 4; j++) {
            const leaf = prop(
              leafShape,
              youngLeaf,
              x + (j % 2 ? 0.108 : -0.113),
              h - j * 0.055,
              z + (j % 3) * 0.041,
              0.137,
              0.036,
              0.061,
              fixed
            );
            leaf.rotation.z = j % 2 ? 0.36 : -0.38;
            leaf.rotation.y = j * 0.55;
          }
        }
      }
    }
  }

  // CC0 prop models (3DAssets.dev, see asset-report.json) dress each station kind.
  const PROP_DIR = "mission/props/";
  const propLib = new Map<string, T.Group>();
  function normalize(source: T.Group, size: number) {
    const bounds = new T.Box3().setFromObject(source, true),
      dims = bounds.getSize(new T.Vector3()),
      factor = size / Math.max(dims.x, dims.y, dims.z, 0.001);
    const holder = new T.Group(),
      center = bounds.getCenter(new T.Vector3());
    center.y = bounds.min.y;
    source.position.copy(center.multiplyScalar(-1));
    holder.add(source);
    holder.scale.setScalar(factor);
    return holder;
  }
  // Deferred past the synchronous setup: fetchModel uses the loader and
  // abort controller declared below, so loading must not start in the TDZ.
  queueMicrotask(() => {
    void Promise.all(
      [
        "water-treatment-station.glb",
        "litter-bin.glb",
        "water-bottle.glb",
        "drinks-can.glb",
        "plastic-crate.glb",
        "hawksbill-turtle.glb",
        "shovel.glb",
        "kayak.glb",
        "kayak-paddle.glb",
      ].map(file =>
        load(PROP_DIR + file)
          .then(model => {
            if (model) propLib.set(file, model);
          })
          .catch(() => {})
      )
    ).then(() => {
      if (disposed) return;
      dressStations();
      buildKayak();
    });
  });
  function cloneProp(file: string, size: number) {
    const source = propLib.get(file);
    if (!source) return undefined;
    const clone = source.clone(true);
    return normalize(clone, size);
  }
  let freedTurtle: T.Group | undefined,
    freedTurtleHome = { x: 0, z: 0, dir: 1 },
    turtleFreedAt: number | null = null;
  let heldTool: T.Group | undefined;
  function dressStations() {
    stations.forEach((st, i) => {
      const face = st.bank === "east" ? -1 : 1;
      const worn = debris[i],
        fixed = fixes[i];
      const put = (
        file: string,
        size: number,
        dx: number,
        dz: number,
        rotY: number,
        parent: T.Group
      ) => {
        const item = cloneProp(file, size);
        if (!item) return;
        item.position.set(dx, 0, dz);
        item.rotation.y = rotY;
        parent.add(item);
      };
      if (st.kind === "runoff") {
        for (const state of [worn, fixed])
          put(
            "water-treatment-station.glb",
            1.72,
            -face * 1.16,
            -0.55,
            face > 0 ? 0.62 : -0.62 + Math.PI,
            state
          );
        // Broken: the downpipe lies detached in a murky leak on the mud.
        const fallen = cloneProp("downpipe.glb", 0.62);
        if (fallen) {
          fallen.position.set(face * 0.42, 0.02, -0.02);
          fallen.rotation.set(0, face > 0 ? -0.9 : Math.PI + 0.9, 1.32);
          worn.add(fallen);
        }
        const leak = prop(
          new T.CircleGeometry(0.31, 16).rotateX(-Math.PI / 2),
          flat(0x6f7a5c),
          face * 0.2,
          0.012,
          -0.38,
          1,
          1,
          1,
          worn
        );
        leak.material.transparent = true;
        leak.material.opacity = 0.55;
        // Repaired: the downpipe is reattached with a clear stream running out.
        put("downpipe.glb", 0.62, face * 0.34, -0.35, face > 0 ? -0.4 : Math.PI + 0.4, fixed);
        const stream = prop(
          box,
          flat(0x8fd0bd),
          face * 0.3,
          0.014,
          -0.66,
          0.09,
          0.012,
          0.6,
          fixed
        );
        stream.material.transparent = true;
        stream.material.opacity = 0.5;
      } else if (st.kind === "litter") {
        put("water-bottle.glb", 0.34, 0.35, 0.3, 0.7, worn);
        put("drinks-can.glb", 0.26, -0.42, 0.18, 2.1, worn);
        put("water-bottle.glb", 0.3, 0.05, -0.42, 1.6, worn);
        put("plastic-crate.glb", 0.5, -0.2, 0.48, 0.3, worn);
        for (const state of [worn, fixed])
          put("litter-bin.glb", 0.85, face * 1.05, 0.72, face > 0 ? -0.5 : 0.5, state);
        // Collected litter ends up in and around the bin after the cleanup.
        put("water-bottle.glb", 0.2, face * 0.82, 0.5, 2.4, fixed);
        put("drinks-can.glb", 0.16, face * 1.27, 0.55, 0.4, fixed);
      } else if (st.kind === "turtle") {
        put("hawksbill-turtle.glb", 0.92, 0, 0.18, face > 0 ? 0.35 : Math.PI - 0.35, worn);
        const free = cloneProp("hawksbill-turtle.glb", 0.92);
        if (free) {
          free.position.set(face * 0.4, 0, -0.5);
          free.rotation.y = face > 0 ? 1.2 : Math.PI - 1.2;
          fixed.add(free);
          freedTurtle = free;
          freedTurtleHome = { x: face * 0.4, z: -0.5, dir: face };
        }
        for (let j = 0; j < 2; j++) {
          const ring = prop(
            strap,
            standard(0x9fb6ad),
            -0.1 + j * 0.22,
            0.16 + j * 0.05,
            0.18,
            1.5,
            1.5,
            1.5,
            worn
          );
          ring.rotation.set(1.35, j * 0.5, 0.4 + j * 0.7);
        }
      } else if (st.kind === "plant") {
        for (const state of [worn, fixed]) {
          put("plastic-crate.glb", 0.66, -face * 1.05, 0.62, 0.35, state);
          const spade = cloneProp("shovel.glb", 1.06);
          if (spade) {
            spade.position.set(-face * 0.62, 0.02, 0.66);
            spade.rotation.set(0, face > 0 ? 0.5 : -0.5, face * 0.5);
            state.add(spade);
          }
        }
      }
    });
  }

  const avatar = explorer();
  world.add(avatar.root);
  const contact = prop(
    new T.CircleGeometry(0.4, 18).rotateX(-Math.PI / 2),
    shadow,
    START.x,
    bank(START.x, START.z) + 0.01,
    START.z,
    1,
    1,
    0.78
  );
  const controller = new AbortController(),
    loader = new GLTFLoader();
  let disposed = false;
  const detached: T.Object3D[] = [];

  const fauna = {
    bird: new T.Group(),
    fish: new T.Group(),
    crab: new T.Group(),
  };
  world.add(fauna.bird, fauna.fish, fauna.crab);
  async function fetchModel(file: string) {
    const response = await fetch(ASSETS + file, { signal: controller.signal });
    if (!response.ok) throw Error(String(response.status));
    const gltf = await loader.parseAsync(await response.arrayBuffer(), ASSETS);
    const { scene } = gltf;
    if (disposed) {
      disposeObjects([scene]);
      return;
    }
    detached.push(scene);
    return gltf;
  }
  async function load(file: string) {
    return (await fetchModel(file))?.scene;
  }
  void fetchModel("mission/field-explorer.glb")
    .then(model => {
      if (model) avatar.install(model.scene, model.animations);
    })
    .catch(() => {
      if (!disposed)
        opts.onIssue("Explorer model unavailable. Reload to try again.");
    });
  void load("grey-mangrove-far.glb")
    .then(tree => {
      if (tree) grove.add(tree, 0);
    })
    .catch(() => {
      if (!disposed)
        opts.onIssue("Mangrove models could not load. Reload to try again.");
    });
  let study: T.Group | undefined;
  let streamedLow = false,
    streamedHero = false,
    streamedRoots = false;
  function loadDetail(fixed: number, detail: boolean, balanced: boolean) {
    if (detail && !streamedLow) {
      streamedLow = true;
      void load("grey-mangrove-low.glb")
        .then(tree => {
          if (tree) grove.add(tree, 1);
        })
        .catch(() => {});
    }
    if (balanced && fixed >= 7 && !streamedHero) {
      streamedHero = true;
      void load("grey-mangrove-hero.glb")
        .then(tree => {
          if (tree) grove.add(tree, 2);
        })
        .catch(() => {});
    }
    if (balanced && fixed >= 3 && !streamedRoots) {
      streamedRoots = true;
      void load("grey-mangrove-roots.glb")
        .then(tree => {
          if (!tree) return;
          const roots = new T.Group(),
            bounds = new T.Box3().setFromObject(tree, true),
            dims = bounds.getSize(new T.Vector3());
          const center = bounds.getCenter(new T.Vector3()),
            scale = 2.1 / Math.max(dims.x, dims.y, dims.z, 0.001);
          tree.position.sub(center);
          roots.add(tree);
          roots.scale.setScalar(scale);
          const site = stations[4],
            x = site.x + 1.02,
            z = site.z + 0.82;
          roots.position.set(x, bank(x, z) + dims.y * scale * 0.37, z);
          roots.rotation.y = -0.44;
          study = roots;
          world.add(roots);
        })
        .catch(() => {});
    }
  }
  const wildlife: {
    group: T.Group;
    x: number;
    z: number;
    w: number;
    type: keyof typeof fauna;
    wings?: (T.Object3D | undefined)[];
  }[] = [];
  let wildlifeRequested = false;
  function getWildlife() {
    if (wildlifeRequested) return;
    wildlifeRequested = true;
    const entries = [
      {
        type: "fish",
        file: "flathead-mullet.glb",
        size: 0.74,
        rot: [0, Math.PI / 2, 0],
        spots: [
          [0, 3],
          [0.9, 1.9],
          [-0.55, 0.2],
          [0.8, -2],
          [-0.65, -3],
        ],
      },
      {
        type: "crab",
        file: "mangrove-crab.glb",
        size: 0.63,
        rot: [-Math.PI / 2, 0, Math.PI],
        spots: [
          [-4.7, 4.6],
          [5.35, 1],
          [5.6, -5.4],
        ],
      },
      {
        type: "bird",
        file: "coastal-heron.glb",
        size: 1.41,
        rot: [0, 0, 0],
        spots: [
          [-5.18, 5.2],
          [5.4, -2.7],
          [4.9, -9],
        ],
      },
    ] as const;
    entries.forEach(
      cfg =>
        void load("wildlife/" + cfg.file)
          .then(source => {
            if (!source) return;
            const oriented = new T.Group();
            oriented.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            oriented.add(source);
            const bounds = new T.Box3().setFromObject(oriented, true),
              size = bounds.getSize(new T.Vector3());
            const factor = cfg.size / Math.max(size.x, size.y, size.z, 0.001),
              center = bounds.getCenter(new T.Vector3());
            if (cfg.type !== "fish") center.y = bounds.min.y;
            oriented.scale.setScalar(factor);
            oriented.position.copy(center.multiplyScalar(-factor));
            cfg.spots.forEach(([x, z], i) => {
              const holder = new T.Group();
              holder.add(i ? oriented.clone() : oriented);
              const wings =
                cfg.type === "bird"
                  ? [
                      holder.getObjectByName("Heronwingleft"),
                      holder.getObjectByName("Heronwingright"),
                    ]
                  : undefined;
              fauna[cfg.type].add(holder);
              wildlife.push({
                group: holder,
                x: channel(z) + x,
                z,
                w: i * 1.5,
                type: cfg.type,
                wings,
              });
            });
          })
          .catch(() => {
            if (!disposed)
              opts.onIssue("A returning wildlife model could not load.");
          })
    );
  }


  // Kayak ferry between the two banks. Board near it, paddle the channel, beach on the far side.
  const kayakState = {
    x: channel(14.2) - (WATER_HALF - 0.5),
    z: 14.2,
    boarded: false,
    boardSide: -1,
    angle: 0.4,
  };
  const kayakGroup = new T.Group();
  kayakGroup.position.set(kayakState.x, 0.17, kayakState.z);
  world.add(kayakGroup);
  // Keep the same rig parented to a dedicated local seat, rather than hiding
  // the player whenever the kayak is boarded.
  const kayakSeat = createKayakSeat(kayakGroup);
  let dismountTimer = 0;
  const ferryMotion = kayakMotion();
  let paddleModel: T.Group | undefined;
  let paddleFx: ReturnType<typeof paddleWater> | undefined;
  let wakeTravel = 0;
  const bladePoint = new T.Vector3();
  const sternPoint = new T.Vector3();
  function buildKayak() {
    const hull = cloneProp("kayak.glb", 2.85);
    if (hull) kayakGroup.add(hull);
    const paddle = cloneProp("kayak-paddle.glb", 1.9);
    if (paddle) {
      paddle.position.set(0, 0.34, 0.1);
      paddle.rotation.set(0.5, 0.2, 1.25);
      kayakGroup.add(paddle);
      paddleModel = paddle;
    }
  }
  const kayakGroupPrev = { x: kayakState.x, z: kayakState.z };
  const ground2 = (now: number) => 0.2 + Math.sin(now / 620) * 0.024;
  const kayakDistance = () =>
    Math.hypot(position.x - kayakState.x, position.z - kayakState.z);
  // Beach only on the far bank: the ferry's job is the crossing.
  const kayakNearBank = () =>
    Math.abs(kayakState.x - channel(kayakState.z)) >= WATER_HALF - 1.1 &&
    Math.sign(kayakState.x - channel(kayakState.z)) === -kayakState.boardSide;
  function toggleKayak() {
    if (kayakState.boarded) {
      if (!kayakNearBank()) return false;
      const side = Math.sign(kayakState.x - channel(kayakState.z)) || -1;
      kayakState.boarded = false;
      position = {
        x: channel(kayakState.z) + side * (WATER_HALF + 0.42),
        z: kayakState.z,
      };
      disembarkExplorer(avatar.root, world);
      avatar.setBoarded(false);
      avatar.setPaddle(0, 0);
      dismountTimer = 0.65;
    } else {
      const edge = Math.abs(position.x - channel(position.z));
      if (Math.abs(edge - WATER_HALF) > 2.2) return false;
      if (kayakDistance() > 2.75) {
        // The tethered kayak drifts along the shore to meet the player.
        const side = Math.sign(position.x - channel(position.z)) || -1;
        kayakState.x = channel(position.z) + side * (WATER_HALF - 0.5);
        kayakState.z = position.z;
      }
      kayakState.boardSide = Math.sign(position.x - channel(position.z)) || -1;
      kayakState.boarded = true;
      ferryMotion.reset(Math.atan2(kayakState.boardSide, 0));
      position = { x: kayakState.x, z: kayakState.z };
      kayakGroup.position.set(kayakState.x, ground2(lastNow), kayakState.z);
      boardExplorer(avatar.root, kayakSeat);
      avatar.setBoarded(true);
      dismountTimer = 0;
    }
    opts.onPosition({ ...position });
    return true;
  }

  const keys = new Set<string>();
  let yaw = 0,
    pitch = 0.21,
    drag: { id: number; x: number; y: number } | undefined;
  let position = { ...START },
    lastNow = 0,
    lastReact = 0,
    frame = 0,
    quality: RenderQuality | undefined;
  let selection: Quality | undefined,
    auto = createAutoQuality(),
    wasSampling = false;
  let clarity = 0,
    finishStart: number | null = null,
    poseAngle = 0;
  const playerPoint = new T.Vector3(),
    eye = new T.Vector3(),
    look = new T.Vector3(),
    ferryLook = new T.Vector3(),
    markerPoint = new T.Vector3();
  let width = 1,
    height = 1;
  // Real sun shadows replace the painted blobs on full-quality devices;
  // the reduced tier keeps the blobs and never runs a shadow pass.
  let realShadows = renderer.shadowMap.enabled;
  for (const root of [avatar.root, kayakGroup, ...debris, ...fixes])
    root.traverse(node => {
      if (node instanceof T.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
  function applyShadowMode(on: boolean) {
    const changed = renderer.shadowMap.enabled !== on;
    realShadows = on;
    renderer.shadowMap.enabled = on;
    grove.shade.visible = !on;
    shadow.visible = !on;
    if (!changed) return;
    // Toggling the shadow map changes every program, so recompile once.
    world.traverse(node => {
      const material = (node as T.Mesh).material as
        | T.Material
        | T.Material[]
        | undefined;
      if (!material) return;
      for (const m of Array.isArray(material) ? material : [material])
        m.needsUpdate = true;
    });
  }
  applyShadowMode(realShadows);
  // Bloom lives in a composer chain; reduced renders straight to the canvas.
  let composer: EffectComposer | null = null;
  function ensureComposer() {
    if (composer) return composer;
    const size = renderer.getDrawingBufferSize(new T.Vector2());
    composer = new EffectComposer(
      renderer,
      new T.WebGLRenderTarget(size.x, size.y, {
        type: T.HalfFloatType,
        samples: 4,
      })
    );
    composer.addPass(new RenderPass(world, camera));
    // HDR threshold: only sun glints on water and the sky dome get a halo.
    // Bloom works from a half-resolution chain; the halo is soft either way.
    const bloomSize = size.clone().multiplyScalar(0.5);
    composer.addPass(new UnrealBloomPass(bloomSize, 0.28, 0.44, 0.94));
    composer.addPass(new OutputPass());
    return composer;
  }
  function disposeComposer() {
    if (!composer) return;
    for (const pass of composer.passes) pass.dispose();
    composer.dispose();
    composer = null;
  }
  function resize() {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (composer) {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(width, height);
    }
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  const heading = () =>
    yaw +
    Math.atan2(channel(position.z - 0.6) - channel(position.z + 0.6), 1.2);
  let ferryCamera = false;
  function orient(snap = false, ending = 0, ferry = false, dt = 0) {
    const ground = kayakState.boarded
      ? 0.2 + Math.sin(lastNow / 620) * 0.024
      : bank(position.x, position.z);
    playerPoint.set(position.x, ground, position.z);
    const viewYaw = yaw + (heading() - yaw) * 0.43 + 0.16;
    const dx = Math.sin(viewYaw),
      dz = -Math.cos(viewYaw),
      lateral = 1.43;
    eye.set(
      position.x - dx * 4.9 + Math.cos(viewYaw) * lateral,
      ground + 2.7 + pitch * 2.8,
      position.z - dz * 4.9 + Math.sin(viewYaw) * lateral
    );
    look.set(
      position.x + dx * 5.4 + Math.cos(viewYaw) * 1.15,
      ground + 1.46 - pitch * 0.73,
      position.z + dz * 5.4 + Math.sin(viewYaw) * 1.15
    );
    if (ending > 0) {
      const fly = T.MathUtils.smoothstep(ending, 0, 1);
      const z = T.MathUtils.lerp(eye.z, 13.5, fly);
      eye.set(
        T.MathUtils.lerp(eye.x, channel(z) - 2.8, fly),
        eye.y + fly * 3.9,
        z
      );
      look.lerp(overlook, fly);
    }
    if (snap) camera.position.copy(eye);
    // Frame-rate-independent camera damping prevents different follow speeds
    // on 30 Hz classroom laptops versus 60/120 Hz desktops.
    else camera.position.lerp(eye, damping(ferry ? 11 : 13, dt));
    if (ferry) {
      if (!ferryCamera) ferryLook.copy(look);
      else ferryLook.lerp(look, damping(14, dt));
    }
    ferryCamera = ferry;
    camera.lookAt(ferry ? ferryLook : look);
    if (!kayakState.boarded) {
      if (dismountTimer > 0 && !snap)
        avatar.root.position.lerp(playerPoint, damping(10, dt));
      else avatar.root.position.copy(playerPoint);
    }
    contact.position.set(position.x, ground + 0.021, position.z);
  }
  const overlook = new T.Vector3(2.2, 1.35, -12.5);
  orient(true);
  function move(dt: number, now: number) {
    const fw =
      Number(keys.has("KeyW") || keys.has("ArrowUp")) -
      Number(keys.has("KeyS") || keys.has("ArrowDown"));
    const rt =
      Number(keys.has("KeyD") || keys.has("ArrowRight")) -
      Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    const go = opts.canMove() && Boolean(fw || rt);
    const span = Math.hypot(fw, rt) || 1;
    const course = heading();
    let x = (Math.sin(course) * fw + Math.cos(course) * rt) / span,
      z = (-Math.cos(course) * fw + Math.sin(course) * rt) / span;
    if (kayakState.boarded && go) {
      // The kayak is a ferry: W paddles straight across to the far bank,
      // A/D nudge along the channel, S paddles back.
      x = -kayakState.boardSide * fw;
      z = rt * 0.55;
      const rescale = Math.hypot(x, z) || 1;
      x /= rescale;
      z /= rescale;
    }
    let moved = false;
    if (go) {
      const stride = (kayakState.boarded ? 4.65 : 2.85) * dt;
      const nextZ = T.MathUtils.clamp(
        position.z + z * stride,
        -14.6,
        19.6
      );
      const nextX = T.MathUtils.clamp(position.x + x * stride, -16, 16);
      const legal = kayakState.boarded ? canPaddle : canWalk;
      // Axis-separated fallback lets the player slide along the water's edge
      // instead of sticking when the channel curves into the movement vector.
      const candidates = [
        { x: nextX, z: nextZ },
        { x: nextX, z: position.z },
        { x: position.x, z: nextZ },
      ];
      for (const next of candidates) {
        if (!legal(next)) continue;
        moved = Math.hypot(next.x - position.x, next.z - position.z) > 0.0001;
        position = next;
        if (moved) break;
      }
      if (kayakState.boarded && moved) {
        kayakState.x = position.x;
        kayakState.z = position.z;
      }
      poseAngle = Math.atan2(-x, -z);
      if (now - lastReact > 70) {
        lastReact = now;
        opts.onPosition({ ...position });
      }
    }

    // When walking, face the direction of travel. While aboard, the rig
    // inherits the hull heading from its seat anchor instead.
    if (!kayakState.boarded) {
      const facing = avatar.root.rotation.y;
      const angularDelta = Math.atan2(
        Math.sin(poseAngle - facing),
        Math.cos(poseAngle - facing)
      );
      avatar.root.rotation.y =
        facing + angularDelta * damping(opts.motionReduced() ? 20 : 12, dt);
    }
    avatar.update(dt, moved, opts.motionReduced(), opts.getFixed());
  }
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const requested = opts.getQuality();
    if (selection !== requested) {
      selection = requested;
      if (requested === "auto") auto = createAutoQuality();
    }
    const gap = lastNow ? now - lastNow : 0;
    const sampling = requested === "auto" && !document.hidden && opts.isActive();
    if (sampling && wasSampling) auto.observe(gap);
    else if (wasSampling) auto.clearSample();
    wasSampling = sampling;
    const next = requested === "auto" ? auto.current() : requested;
    if (quality === next && next === "reduced" && gap < 32) return;
    const dt = Math.min(0.18, gap / 1000);
    lastNow = now;
    if (quality !== next) {
      quality = next;
      renderer.domElement.dataset.renderQuality = next;
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, next === "reduced" ? 0.8 : next === "standard" ? 1 : 1.25)
      );
      applyShadowMode(next === "balanced");
      if (next !== "balanced") disposeComposer();
      resize();
    }
    const fixed = opts.getFixed(),
      reduced = opts.motionReduced();
    loadDetail(fixed, next !== "reduced", next === "balanced");
    if (study)
      study.visible =
        next === "balanced" &&
        Math.hypot(
          study.position.x - position.x,
          study.position.z - position.z
        ) < 10;
    const previousX = position.x, previousZ = position.z;
    move(dt, now);
    const ferryVisuals = kayakState.boarded && next !== "reduced" && !reduced;
    kayakGroup.visible = true;
    kayakGroup.position.set(kayakState.x, kayakState.boarded ? ground2(lastNow) : 0.17, kayakState.z);
    if (ferryVisuals) {
      const dx = position.x - previousX, dz = position.z - previousZ;
      const stroke = ferryMotion.advance(dx, dz, dt);
      avatar.setPaddle(stroke.strength, stroke.wave);
      const wave = Math.sin(stroke.wave);
      kayakGroup.rotation.set(
        Math.cos(stroke.wave * 2) * 0.023 * stroke.strength,
        stroke.yaw,
        wave * 0.052 * stroke.strength,
        "YXZ"
      );
      // Emit wake at distance intervals, not frame intervals. This avoids
      // overdraw on 120 Hz displays and prevents sparse trails at 30 Hz.
      const travelled = Math.hypot(dx, dz);
      if (next === "balanced" && opts.isActive() && travelled > 0.0001) {
        wakeTravel += travelled;
        if (wakeTravel >= 0.72) {
          wakeTravel %= 0.72;
          paddleFx ??= paddleWater(world);
          sternPoint.set(0, 0, 0.77)
            .applyEuler(kayakGroup.rotation)
            .add(kayakGroup.position);
          if (canPaddle({ x: sternPoint.x, z: sternPoint.z }))
            paddleFx.wake(sternPoint.x, sternPoint.z);
        }
      }
      if (paddleModel) {
        paddleModel.position.set(0, 0.48, 0.1);
        paddleModel.rotation.set(0, Math.cos(stroke.wave) * 0.38 * stroke.strength, wave * 0.69 * stroke.strength, "YXZ");
        if (next === "balanced" && stroke.contact && opts.isActive()) {
          // The paddle spans the local X axis; hit at the blade, not at the hull center.
          bladePoint
            .set(stroke.contact * 0.89, 0, 0)
            .applyQuaternion(paddleModel.quaternion)
            .add(paddleModel.position);
          kayakGroup.localToWorld(bladePoint);
          if (canPaddle({ x: bladePoint.x, z: bladePoint.z })) {
            paddleFx ??= paddleWater(world);
            const length = Math.hypot(dx, dz) || 1;
            paddleFx.splash(bladePoint.x, bladePoint.z, dx / length, dz / length);
          }
        }
      }
    } else {
      wakeTravel = 0;
      avatar.setPaddle(0, 0);
      kayakGroup.rotation.set(0, kayakState.boarded
        ? Math.atan2(-(position.x - kayakGroupPrev.x), -(position.z - kayakGroupPrev.z)) || kayakState.angle
        : kayakState.angle, 0, "XYZ");
      if (paddleModel) {
        paddleModel.position.set(0, 0.34, 0.1);
        paddleModel.rotation.set(0.5, 0.2, 1.25, "XYZ");
      }
    }
    if (next !== "balanced" || reduced) paddleFx?.clear();
    else if (opts.isActive()) paddleFx?.update(dt);
    kayakGroupPrev.x = position.x;
    kayakGroupPrev.z = position.z;
    // Never hide or unmount the explorer on boarding. Its skinned rig stays
    // alive under kayakSeat and remains visible above the hull at all times.
    avatar.root.visible = true;
    contact.visible = !kayakState.boarded && !realShadows;
    if (opts.isFinished() && finishStart === null) finishStart = now;
    if (!opts.isFinished()) finishStart = null;
    const ending =
      finishStart === null
        ? 0
        : reduced
          ? 1
          : Math.min(1, (now - finishStart) / 3700);
    orient(reduced, ending, kayakState.boarded, dt);
    dismountTimer = Math.max(0, dismountTimer - dt);
    const target =
      fixed < 4
        ? fixed * 0.087
        : fixed < 8
          ? 0.62 + (fixed - 4) * 0.058
          : fixed < 12
            ? 0.85 + (fixed - 8) * 0.023
            : 0.91 + ending * 0.09;
    clarity = reduced
      ? target
      : T.MathUtils.lerp(clarity, target, Math.min(1, dt * 2.1));
    water.uniforms.clarity.value = clarity;
    water.uniforms.clock.value = reduced ? 0 : now / 1000;
    water.uniforms.repaired.value = fixed;
    water.uniforms.quality.value = next === "balanced" ? 1 : 0.4;
    grove.sway(reduced ? 0 : now / 1000);
    shoreline.update(now / 1000, next, reduced);
    // Stream wildlife after gameplay starts; a few ambient animals are
    // visible from the beginning, while habitat recovery attracts more.
    if (opts.isActive() && next !== "reduced") getWildlife();
    for (const { group, x, z, w, type, wings } of wildlife) {
      const enabled = w === 0 || (type === "bird" ? fixed >= 9 : fixed >= 8);
      group.visible =
        enabled && (w < 4 || (fixed >= 12 && quality !== "reduced"));
      const t = reduced ? 0 : now / 1000;
      if (type === "fish") {
        group.position.set(
          x + Math.sin(t * 0.75 + w) * 0.8,
          -0.045 + Math.sin(t + w) * 0.035,
          z + Math.cos(t * 0.68 + w) * 1.25
        );
        group.rotation.y = Math.cos(t * 0.65 + w) * 0.34 + w;
      } else if (type === "bird") {
        const route = t * 0.47 + w,
          wing = reduced ? 0 : Math.sin(t * 8 + w) * 0.41;
        group.position.set(
          x + Math.cos(route) * 2.4,
          1.27 + Math.sin(t * 1.9 + w) * 0.15,
          z + Math.sin(route) * 1.8
        );
        group.rotation.set(0, -route + 0.32, Math.sin(route) * 0.16);
        if (wings?.[0]) wings[0].rotation.z = -wing;
        if (wings?.[1]) wings[1].rotation.z = wing;
      } else {
        const wander = type === "crab" ? Math.sin(t * 0.6 + w) * 0.22 : 0;
        group.position.set(
          x + wander,
          Math.max(0.17, bank(x + wander, z)) + 0.017,
          z
        );
        group.rotation.y = Math.cos(t * 0.6 + w) * 0.22 + w;
      }
    }
    if (freedTurtle) {
      const turtleStation = stations.findIndex(st => st.kind === "turtle");
      if (fixed > turtleStation && turtleStation >= 0) {
        if (turtleFreedAt === null) turtleFreedAt = now;
        // Once freed the turtle slips toward the creek and settles underwater.
        const swim = reduced ? 9 : (now - turtleFreedAt) / 1000,
          drift = Math.min(2.9, swim * 0.5);
        freedTurtle.position.x = freedTurtleHome.x + freedTurtleHome.dir * drift;
        freedTurtle.position.y =
          -Math.min(0.26, drift * 0.11) +
          (reduced ? 0 : Math.sin(now / 390) * 0.028);
        freedTurtle.rotation.y =
          freedTurtleHome.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else if (turtleFreedAt !== null) {
        turtleFreedAt = null;
        freedTurtle.position.set(freedTurtleHome.x, 0, freedTurtleHome.z);
        freedTurtle.rotation.y =
          freedTurtleHome.dir > 0 ? 1.2 : Math.PI - 1.2;
      }
    }
    if (!heldTool) {
      // Carried at the character's right side; wrist-bone attachment put the
      // tool under the terrain because the rig's bone space is offset.
      const held = cloneProp("shovel.glb", 0.85);
      if (held) {
        avatar.root.add(held);
        held.position.set(0.3, 0.52, 0.14);
        held.rotation.set(0.5, 0, -0.3);
        held.visible = false;
        heldTool = held;
      }
    }
    if (heldTool) {
      const site = stations[fixed];
      heldTool.visible = Boolean(
        !kayakState.boarded &&
          site &&
          site.kind === "plant" &&
          canReach(position, site.id)
      );
    }
    const recovery = fixed >= 12 ? 10.5 + ending * 1.5 : fixed;
    grove.update(recovery, next, camera, position);
    for (let i = 0; i < stations.length; i++) {
      debris[i].visible = i >= fixed;
      fixes[i].visible = i < fixed;
      const el = opts.stationElements[i];
      if (!el) continue;
      const st = stations[i];
      markerPoint.set(st.x, bank(st.x, st.z) + 0.88, st.z).project(camera);
      const visible =
        i >= fixed &&
        i <= fixed + 2 &&
        markerPoint.z < 1 &&
        markerPoint.z > 0 &&
        Math.abs(markerPoint.x) < 0.96 &&
        Math.abs(markerPoint.y) < 0.86;
      el.style.visibility = visible ? "visible" : "hidden";
      if (visible)
        el.style.transform = `translate(${(markerPoint.x * 0.5 + 0.5) * width}px,${(0.5 - markerPoint.y * 0.5) * height}px) translate(-50%,-100%)`;
    }
    if (quality === "balanced") ensureComposer().render();
    else renderer.render(world, camera);
  }
  frame = requestAnimationFrame(draw);
  const allowed = /^(Key[WASD]|Arrow(?:Up|Down|Left|Right))$/;
  const setKey = (code: string, down: boolean) => {
    if (allowed.test(code)) {
      if (down) keys.add(code);
      else keys.delete(code);
    }
  };
  const clearKeys = () => keys.clear();
  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    renderer.domElement.setPointerCapture(e.pointerId);
  }
  function pointer(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return;
    yaw -= (e.clientX - drag.x) * 0.006;
    pitch = T.MathUtils.clamp(
      pitch + (e.clientY - drag.y) * 0.0024,
      -0.22,
      0.61
    );
    drag.x = e.clientX;
    drag.y = e.clientY;
  }
  function upPointer(e: PointerEvent) {
    if (drag?.id === e.pointerId) drag = undefined;
  }
  const lost = (e: Event) => {
    e.preventDefault();
    opts.onIssue("3D graphics were interrupted. Reload the page to try again.");
  };
  renderer.domElement.addEventListener("pointerdown", down);
  renderer.domElement.addEventListener("pointermove", pointer);
  renderer.domElement.addEventListener("pointerup", upPointer);
  renderer.domElement.addEventListener("pointercancel", upPointer);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  return {
    setKey,
    clearKeys,
    kayak: {
      near: () =>
        !kayakState.boarded &&
        Math.abs(Math.abs(position.x - channel(position.z)) - WATER_HALF) <=
          2.2,
      boarded: () => kayakState.boarded,
      canBeach: () => kayakState.boarded && kayakNearBank(),
      toggle: toggleKayak,
    },
    position: () => ({ ...position }),
    rotate: (angle: number) => {
      yaw += angle;
    },
    reset() {
      position = { ...START };
      kayakState.x = channel(14.2) - (WATER_HALF - 0.5);
      kayakState.z = 14.2;
      kayakState.boarded = false;
      disembarkExplorer(avatar.root, world);
      avatar.setBoarded(false);
      avatar.setPaddle(0, 0);
      dismountTimer = 0;
      paddleFx?.clear();
      wakeTravel = 0;
      kayakGroup.position.set(kayakState.x, 0.17, kayakState.z);
      yaw = 0;
      pitch = 0.21;
      finishStart = null;
      clarity = 0;
      poseAngle = 0;
      keys.clear();
      orient(true);
      opts.onPosition({ ...position });
    },
    dispose() {
      disposed = true;
      controller.abort();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      renderer.domElement.removeEventListener("pointermove", pointer);
      renderer.domElement.removeEventListener("pointerup", upPointer);
      renderer.domElement.removeEventListener("pointercancel", upPointer);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      avatar.dispose();
      environment.dispose();
      disposeComposer();
      disposeObjects([world, ...detached]);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

function disposeObjects(objects: T.Object3D[]) {
  const mats = new Set<T.Material>(),
    geos = new Set<T.BufferGeometry>(),
    tex = new Set<T.Texture>();
  objects.forEach(o =>
    o.traverse(node => {
      if (node instanceof T.InstancedMesh) node.dispose();
      if (!(node instanceof T.Mesh)) return;
      geos.add(node.geometry);
      (Array.isArray(node.material) ? node.material : [node.material]).forEach(
        m => mats.add(m)
      );
    })
  );
  mats.forEach(m => {
    Object.values(m).forEach(v => {
      if (v instanceof T.Texture) tex.add(v);
    });
    m.dispose();
  });
  geos.forEach(g => g.dispose());
  tex.forEach(t => {
    if (typeof ImageBitmap !== "undefined" && t.image instanceof ImageBitmap)
      t.image.close();
    t.dispose();
  });
}
