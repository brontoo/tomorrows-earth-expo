import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { release } from "../mangrove/releaseScene";
import {
  bridge,
  canMove,
  dist,
  ecology,
  responseDone,
  sites,
  start,
  trees,
  waste,
  type Position,
  type State,
} from "./mission";

export type Quality = "balanced" | "reduced";
export type Graphics = {
  fps: number;
  p95: number;
  calls: number;
  triangles: number;
  heap: number | null;
  geometries: number;
  textures: number;
};
type Inputs = Set<string>;
type Options = {
  state: () => State;
  inputs: Inputs;
  frozen: () => boolean;
  interact: (id?: string) => void;
  tracking: (pos: Position, id: string | null) => void;
  graphics: (graphics: Graphics) => void;
  ready: (readyMs: number) => void;
  issue: (message: string) => void;
  quality: () => Quality;
  reduced: () => boolean;
};
const height = (x: number, z: number) =>
  Math.abs(x) < 3.35 && bridge(z) ? 0.31 : 0;
const shades = {
  mud: 0x6c6048,
  wet: 0x464838,
  board: 0x8f6d4b,
  edge: 0x533f2d,
  post: 0x64756d,
  steel: 0x65847e,
  pale: 0xc0c4a1,
  tarp: 0x1c6664,
  glass: 0x749d97,
  dark: 0x283a32,
  cream: 0xe4d2a3,
  alert: 0xd2a136,
  plastic: 0x507eaa,
  leaf: 0x64894a,
  reed: 0x8f9a45,
};
export function mountRestoration(host: HTMLDivElement, opts: Options) {
  const created = performance.now();
  const scene = new T.Scene();
  scene.background = new T.Color(0xb9d0c7);
  scene.fog = new T.FogExp2(0xb9d0c7, 0.03);
  const renderer = new T.WebGLRenderer({
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  host.append(renderer.domElement);
  const camera = new T.PerspectiveCamera(48, 1, 0.08, 105);
  const key = new T.DirectionalLight(0xffdfac, 2.25);
  key.position.set(3, 9, 7);
  scene.add(key, new T.HemisphereLight(0xe2f1eb, 0x695331, 1.75));
  const material = new Map<number, T.MeshStandardMaterial>();
  const cube = new T.BoxGeometry(1, 1, 1);
  const cone = new T.ConeGeometry(1, 1, 6);
  const sphere = new T.SphereGeometry(1, 9, 5);
  function mesh(
    parent: T.Object3D,
    shape: T.BufferGeometry,
    color: number,
    size: number[],
    pos: number[]
  ) {
    let mat = material.get(color);
    if (!mat) {
      mat = new T.MeshStandardMaterial({ color, roughness: 0.83 });
      material.set(color, mat);
    }
    const object = new T.Mesh(shape, mat);
    object.scale.set(size[0], size[1], size[2]);
    object.position.set(pos[0], pos[1], pos[2]);
    parent.add(object);
    return object;
  }
  const box = (
    p: T.Object3D,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number
  ) => mesh(p, cube, c, [w, h, d], [x, y, z]);
  function prop(x: number, z: number) {
    const group = new T.Group();
    group.position.set(x, height(x, z), z);
    scene.add(group);
    return group;
  }
  function textTexture(text: string) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#153e37";
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = "#b3c09a";
    ctx.strokeRect(4, 4, 248, 56);
    ctx.fillStyle = "#f6eac0";
    ctx.font = "bold 22px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 32, 224);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    return texture;
  }
  function sign(p: T.Object3D, name: string, y = 1.36) {
    const sign = new T.Mesh(
      new T.PlaneGeometry(1.55, 0.39),
      new T.MeshBasicMaterial({ map: textTexture(name), side: T.DoubleSide })
    );
    sign.position.set(0, y, 0.35);
    p.add(sign);
    return sign;
  }

  // The canal and banks are separate shapes to keep the water shader's fill cost bounded.
  for (const side of [-1, 1]) {
    box(scene, shades.mud, side * 9.25, -0.13, -5, 11.8, 0.24, 39);
    box(scene, shades.wet, side * 3.55, -0.043, -5, 0.76, 0.08, 39);
    box(scene, shades.board, side * 4.2, 0.09, -3, 1.14, 0.16, 31);
    box(scene, shades.edge, side * 4.76, 0.08, -3, 0.085, 0.18, 31);
    box(scene, shades.edge, side * 3.64, 0.08, -3, 0.085, 0.18, 31);
  }
  for (const z of [1.2, -18.5]) {
    box(scene, shades.board, 0, 0.21, z, 8.75, 0.21, 1.85);
    box(scene, shades.edge, 0, 0.61, z + 0.86, 8.75, 0.09, 0.08);
    box(scene, shades.edge, 0, 0.61, z - 0.86, 8.75, 0.09, 0.08);
    for (const x of [-4, -2, 0, 2, 4]) {
      box(scene, shades.edge, x, 0.42, z + 0.86, 0.075, 0.49, 0.075);
      box(scene, shades.edge, x, 0.42, z - 0.86, 0.075, 0.49, 0.075);
    }
  }
  box(scene, 0x757e66, 0, -0.13, -5, 7.1, 0.09, 39);
  const waterUniforms = {
    time: { value: 0 },
    clarity: { value: 0.34 },
    exchange: { value: 0.24 },
  };
  const water = new T.Mesh(
    new T.PlaneGeometry(7.02, 39),
    new T.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: `varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 tex;uniform float time,clarity,exchange;
      void main(){
        vec2 p=tex*vec2(7.,39.);
        float r=sin(p.x*7.+p.y*4.-time*(.45+exchange)*4.+sin(p.y*2.1+p.x*1.3)*.7);
        float wave = cos(p.x*11. - p.y*3.8+time*1.17);
        float gleam=smoothstep(.76,1.,.56*r+.44*wave)*.055;
        float shoal=smoothstep(.27,.50,abs(tex.x-.5));
        vec3 dye=mix(vec3(.16,.24,.15),vec3(.045,.30,.265),clarity);
        gl_FragColor=vec4(mix(dye,vec3(.28,.30,.19),shoal*.73)+gleam,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.077, -5);
  scene.add(water);

  const objects = new Map<string, T.Group>();
  const labels: T.Object3D[] = [];
  const cartFill: T.Mesh[] = [];
  for (const site of sites) {
    const g = prop(site.x, site.z);
    objects.set(site.id, g);
    if (site.kind === "station" || site.kind === "review") {
      const review = site.kind === "review";
      box(
        g,
        shades.edge,
        0,
        0.055,
        0,
        review ? 3.1 : 2.45,
        0.14,
        review ? 2.2 : 1.65
      );
      box(
        g,
        review ? shades.tarp : shades.steel,
        0,
        0.65,
        0,
        review ? 2.25 : 1.45,
        1.15,
        0.73
      );
      box(g, shades.pale, 0, 1.35, 0.01, review ? 2.8 : 1.8, 0.12, 1.25);
      box(g, shades.glass, 0, 0.84, 0.39, review ? 1.38 : 0.78, 0.46, 0.045);
      labels.push(sign(g, review ? "OPERATIONS" : "EQUIPMENT", 1.62));
    } else if (site.kind === "sorting") {
      box(g, shades.edge, 0, 0.18, 0, 1.55, 0.16, 0.7);
      for (let i = 0; i < 4; i++) {
        box(
          g,
          [0x4a7d9a, 0xb9943d, 0x73a38a, 0x9a7862][i],
          (i - 1.5) * 0.29,
          0.47,
          0,
          0.26,
          0.51,
          0.48
        );
        box(g, shades.dark, (i - 1.5) * 0.29, 0.75, 0, 0.26, 0.054, 0.46);
      }
      for (let i = 0; i < 4; i++) {
        const filling = box(
          g,
          0xc6b982,
          (i - 1.5) * 0.29,
          0.78,
          0,
          0.18,
          0.09,
          0.34
        );
        filling.visible = false;
        cartFill.push(filling);
      }
      labels.push(sign(g, "SORTING CART", 1.13));
    } else if (site.kind === "nursery") {
      box(g, shades.edge, 0, 0.08, 0, 2.9, 0.15, 1.8);
      for (const x of [-1.22, 1.22])
        for (const z of [-0.72, 0.72])
          box(g, shades.edge, x, 0.91, z, 0.075, 1.7, 0.075);
      const roof = box(g, shades.tarp, 0, 1.76, 0, 3.05, 0.073, 1.96);
      roof.rotation.z = 0.09;
      box(g, shades.dark, 0, 0.56, 0, 2.18, 0.21, 0.82);
      for (let i = 0; i < 7; i++)
        mesh(
          g,
          cone,
          shades.leaf,
          [0.17, 0.33, 0.17],
          [(i - 3) * 0.27, 0.8, 0]
        );
      labels.push(sign(g, "NURSERY", 1.22));
    } else if (site.kind === "dock") {
      box(g, shades.board, 0.52, 0.13, 0, 1.5, 0.18, 1.6);
      labels.push(sign(g, "KAYAK LANDING", 0.9));
    } else if (site.kind === "blockage") {
      for (let i = 0; i < 8; i++)
        box(
          g,
          i % 2 ? shades.edge : shades.dark,
          0.55 + i * 0.68,
          0.18,
          0.08 * Math.sin(i),
          0.64,
          0.26,
          0.43
        ).rotation.y = (i % 3) * 0.6;
      labels.push(sign(g, "TIDAL INLET", 0.9));
    } else if (
      site.kind === "intake" ||
      site.kind === "pipe" ||
      site.kind === "sample"
    ) {
      if (site.kind === "intake") {
        box(g, shades.steel, 0, 0.4, 0, 1.35, 0.85, 1.05);
        box(g, shades.dark, -0.46, 0.2, 0.59, 0.29, 0.27, 0.13);
        box(g, shades.dark, -0.11, 0.2, 0.59, 0.29, 0.27, 0.13);
      } else {
        box(g, shades.post, 0, 0.22, 0, 1.16, 0.48, 1.07);
        box(g, shades.pale, 0, 0.55, 0, 1.35, 0.18, 1.14);
      }
      labels.push(
        sign(
          g,
          site.kind === "pipe"
            ? "TREATMENT"
            : site.kind === "sample"
              ? "SAMPLING"
              : "OUTFALL",
          1.07
        )
      );
    } else if (site.kind === "plot") {
      box(
        g,
        site.zone === "damaged" ? 0x7f694d : 0x62745a,
        0,
        0.016,
        0,
        1.65,
        0.031,
        1.65
      );
      box(g, shades.edge, -0.67, 0.17, -0.68, 0.075, 0.35, 0.075);
      box(g, shades.edge, 0.67, 0.17, -0.68, 0.075, 0.35, 0.075);
      labels.push(
        sign(g, site.id.replace("plot-", "PLOT ").toUpperCase(), 0.64)
      );
    } else if (site.kind === "wildlife") {
      mesh(g, sphere, 0xc8c4af, [0.29, 0.17, 0.12], [0, 0.35, 0]);
      mesh(g, sphere, 0xcac7ad, [0.069, 0.07, 0.061], [0.22, 0.49, 0.015]);
      box(g, 0x696958, 0.15, 0.42, 0.015, 0.14, 0.05, 0.04).rotation.z = 0.6;
      box(g, 0xa18f55, 0.31, 0.47, 0.015, 0.15, 0.026, 0.02);
      for (const z of [-0.05, 0.05])
        box(g, 0x524d39, 0, 0.15, z, 0.024, 0.33, 0.024);
    } else if (site.kind === "waste") {
      const item = waste.find(entry => entry.id === site.id)!;
      const tint =
        item.category === "metal"
          ? 0xb7c4bd
          : item.category === "glass"
            ? 0x6ea980
            : item.category === "gear"
              ? 0xcf8c65
              : 0x648bad;
      mesh(
        g,
        item.category === "gear" ? cube : sphere,
        tint,
        item.category === "gear" ? [0.5, 0.1, 0.27] : [0.23, 0.11, 0.12],
        [0, item.afloat ? -0.05 : 0.08, 0]
      );
      box(
        g,
        0xede5c3,
        0.07,
        item.afloat ? -0.016 : 0.11,
        0,
        0.093,
        0.022,
        0.08
      );
    }
  }

  // Bake static props by colour and local cell. Survey targets remain at the original site positions.
  scene.updateMatrixWorld(true);
  const buckets = new Map<
    string,
    { material: T.Material; sources: T.Mesh[] }
  >();
  const worldPoint = new T.Vector3();
  const staticRoots: T.Object3D[] = [
    ...scene.children.filter(
      child => child instanceof T.Mesh && child !== water
    ),
  ];
  for (const site of sites)
    if (!["waste", "wildlife", "blockage"].includes(site.kind))
      staticRoots.push(objects.get(site.id)!);
  staticRoots.forEach(root =>
    root.traverse(child => {
      if (
        !(child instanceof T.Mesh) ||
        !child.visible ||
        Array.isArray(child.material) ||
        child.material instanceof T.MeshBasicMaterial
      )
        return;
      child.getWorldPosition(worldPoint);
      const id = `${child.material.id}:${Math.floor(worldPoint.x / 13)}:${Math.floor(worldPoint.z / 13)}`;
      const batch = buckets.get(id) ?? {
        material: child.material,
        sources: [] as T.Mesh[],
      };
      batch.sources.push(child);
      buckets.set(id, batch);
    })
  );
  buckets.forEach(({ material, sources }) => {
    if (sources.length < 2) return;
    const parts = sources.map(object =>
      object.geometry.clone().applyMatrix4(object.matrixWorld)
    );
    const geometry = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    if (!geometry) return;
    sources.forEach(source => source.removeFromParent());
    scene.add(new T.Mesh(geometry, material));
  });

  const distantCrown = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshStandardMaterial({ color: 0x626f48, roughness: 0.96 }),
    trees.length
  );
  const distantStem = new T.InstancedMesh(
    cube,
    new T.MeshStandardMaterial({ color: 0x544836, roughness: 0.96 }),
    trees.length
  );
  distantCrown.count = distantStem.count = 0;
  scene.add(distantCrown, distantStem);
  const planting = new Map<string, T.Group>();
  const buffers = new Map<string, T.Object3D>();
  for (const site of sites.filter(s => s.kind === "plot")) {
    const g = prop(site.x, site.z);
    box(g, shades.edge, 0, 0.2, 0, 0.031, 0.4, 0.03);
    for (let i = 0; i < 5; i++) {
      const a = i * 2.4;
      mesh(
        g,
        sphere,
        shades.leaf,
        [0.125, 0.027, 0.06],
        [Math.cos(a) * 0.08, 0.16 + i * 0.049, Math.sin(a) * 0.08]
      ).rotation.y = a;
    }
    const markers = new T.Group();
    for (const x of [-0.33, 0.33]) {
      box(markers, 0xbb9454, x, 0.13, 0.2, 0.028, 0.26, 0.035);
      box(markers, 0xe5b951, x, 0.25, 0.2, 0.09, 0.05, 0.032);
    }
    g.add(markers);
    buffers.set(site.id, markers);
    g.visible = false;
    planting.set(site.id, g);
  }
  const pipeVisual = prop(8, 3);
  for (let i = 0; i < 5; i++)
    box(
      pipeVisual,
      i === 2 ? 0x8b9870 : 0x468c7e,
      -0.62 + i * 0.29,
      0.7,
      0.3,
      0.25,
      0.09,
      0.079
    );
  pipeVisual.visible = false;
  const fieldSigns = new Set(labels);
  const kayak = prop(-3.18, 4);
  mesh(kayak, sphere, 0xdda840, [0.4, 0.143, 1.13], [0, 0.11, 0]);
  mesh(kayak, sphere, shades.dark, [0.22, 0.033, 0.36], [0, 0.24, 0]);
  const operator = prop(start.x, start.z);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.35, 16),
    new T.MeshBasicMaterial({
      color: 0x1c2620,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.y = 0.68;
  shadow.position.y = 0.01;
  operator.add(shadow);
  box(operator, 0x355a5c, 0, 0.82, 0, 0.34, 0.4, 0.24);
  box(operator, 0xd6a850, 0, 0.94, 0.12, 0.35, 0.2, 0.039);
  mesh(operator, sphere, 0xc79b73, [0.15, 0.18, 0.15], [0, 1.16, 0]);
  mesh(operator, sphere, 0xded1a0, [0.16, 0.1, 0.17], [0, 1.27, 0]);
  const legs = [-0.102, 0.102].map(x =>
    box(operator, 0x303e37, x, 0.31, 0, 0.13, 0.6, 0.15)
  );
  const arms = [-0.24, 0.24].map(x =>
    box(operator, 0x527076, x, 0.76, 0, 0.115, 0.38, 0.12)
  );
  const tool = box(operator, 0xc1b58a, 0.26, 0.56, -0.15, 0.048, 0.052, 0.33);
  const fieldResponse = prop(6.1, -8.3);
  box(fieldResponse, 0x8aaf8d, 0, 0.17, 0, 0.44, 0.38, 0.33);
  box(fieldResponse, 0x355950, 0, 0.73, 0, 0.27, 0.56, 0.22);
  mesh(fieldResponse, sphere, 0xd6af8e, [0.12, 0.15, 0.12], [0, 1.08, 0]);
  fieldResponse.visible = false;
  const school = prop(0, -6);
  for (let i = 0; i < 5; i++) {
    mesh(
      school,
      sphere,
      0x8cac97,
      [0.21, 0.065, 0.078],
      [Math.cos(i * 2.1) * 0.51, -0.005, i * 0.38]
    );
  }
  school.visible = false;
  const foliageRoot = new T.Group();
  scene.add(foliageRoot);
  const fallback = new T.Group();
  scene.add(fallback);
  trees.forEach((item, i) => {
    const g = new T.Group();
    g.position.set(item.x, 0, item.z);
    box(g, 0x5d503d, 0, 0.88, 0, 0.145, 1.78, 0.14);
    for (let j = 0; j < 3; j++)
      mesh(
        g,
        sphere,
        i % 3 ? 0x65794b : 0x576b47,
        [0.8, 0.53, 0.71],
        [(j - 1) * 0.48, 1.63 + (j % 2) * 0.32, 0.12 * Math.sin(j)]
      );
    fallback.add(g);
  });

  const abort = new AbortController();
  let asset: T.Group | undefined;
  const batches: T.InstancedMesh[] = [];
  const treeMatrix = new T.Object3D();
  const hiddenMatrix = new T.Matrix4();
  let disposed = false;
  let settings: Quality | undefined;
  let lastTreeCell = "";
  let treeScale = 1;
  let baseCenter = new T.Vector3();
  const treeSources: T.Mesh[] = [];
  const radius = (p: Position) =>
    Math.hypot(p.x - position.x, p.z - position.z);
  const frustum = new T.Frustum();
  const projection = new T.Matrix4();
  const cluster = new T.Sphere(new T.Vector3(), 2.7);
  function vegetation(force = false) {
    const quality = opts.quality();
    const cell = `${Math.round(position.x / 2)},${Math.round(position.z / 2)},${Math.round(yaw * 4)},${quality}`;
    if (!force && cell === lastTreeCell) return;
    lastTreeCell = cell;
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      projection.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse
      )
    );
    const visible = trees
      .filter(item => {
        cluster.center.set(item.x, 1.5, item.z);
        return (
          radius(item) < (quality === "reduced" ? 16 : 26) &&
          frustum.intersectsSphere(cluster)
        );
      })
      .sort((a, b) => radius(a) - radius(b));
    const limit = quality === "reduced" ? 5 : 12;
    const nearest = visible.slice(0, limit);
    const distant = asset ? visible.slice(limit) : [];
    distant.forEach((item, index) => {
      treeMatrix.rotation.set(0, index * 2.4, 0);
      treeMatrix.position.set(item.x, 1.96, item.z);
      treeMatrix.scale.set(0.9, 0.58, 0.78);
      treeMatrix.updateMatrix();
      distantCrown.setMatrixAt(index, treeMatrix.matrix);
      treeMatrix.position.y = 0.83;
      treeMatrix.scale.set(0.11, 1.67, 0.105);
      treeMatrix.updateMatrix();
      distantStem.setMatrixAt(index, treeMatrix.matrix);
    });
    for (const batch of [distantCrown, distantStem]) {
      batch.count = distant.length;
      batch.instanceMatrix.needsUpdate = true;
      batch.computeBoundingSphere();
    }
    batches.forEach((batch, index) => {
      const source = treeSources[index];
      nearest.forEach((item, i) => {
        const seed = trees.indexOf(item);
        const scale = treeScale * (0.8 + ((seed * 19) % 36) / 100);
        treeMatrix.scale.setScalar(scale);
        treeMatrix.rotation.set(0, seed * 2.4, 0);
        treeMatrix.position
          .copy(baseCenter)
          .multiplyScalar(-scale)
          .applyQuaternion(treeMatrix.quaternion)
          .add(new T.Vector3(item.x, -0.02, item.z));
        treeMatrix.updateMatrix();
        batch.setMatrixAt(
          i,
          hiddenMatrix.multiplyMatrices(treeMatrix.matrix, source.matrixWorld)
        );
      });
      batch.count = nearest.length;
      batch.instanceMatrix.needsUpdate = true;
      batch.computeBoundingSphere();
    });
  }
  void (async () => {
    try {
      const response = await fetch("/worlds/abu-dhabi/grey-mangrove-far.glb", {
        signal: abort.signal,
      });
      if (!response.ok) throw new Error("Tree asset missing");
      const { scene: g } = await new GLTFLoader().parseAsync(
        await response.arrayBuffer(),
        "/worlds/abu-dhabi/"
      );
      if (disposed) {
        release(g);
        return;
      }
      asset = g;
      g.updateMatrixWorld(true);
      const bounds = new T.Box3().setFromObject(g, true);
      baseCenter = bounds.getCenter(new T.Vector3());
      baseCenter.y = bounds.min.y;
      treeScale = 2.95 / (bounds.max.y - bounds.min.y);
      g.traverse(object => {
        if (object instanceof T.Mesh) {
          const batch = new T.InstancedMesh(
            object.geometry,
            object.material,
            trees.length
          );
          batch.count = 0;
          treeSources.push(object);
          batches.push(batch);
          foliageRoot.add(batch);
        }
      });
      fallback.visible = false;
      vegetation(true);
    } catch {
      if (!disposed)
        opts.issue(
          "GLB grove unavailable. The mission is using the simplified trees."
        );
    }
  })();

  const position: Position = { ...start };
  let yaw = -0.15,
    zoom = 1,
    bearing = 0;
  let frameId = 0,
    time = 0,
    previous = performance.now();
  let reportAt = previous,
    intervals: number[] = [];
  let lastTrack = 0,
    closest: string | null = null;
  let previousNote = "";
  let toolPulse = 0;
  let priorBoat = false,
    lastPhase: State["phase"] = "brief";
  let activeGesture: {
    id: number;
    x: number;
    y: number;
    startX: number;
    startY: number;
  } | null = null;
  const activeTouches = new Map<number, { x: number; y: number }>();
  let pinchDistance = 0;
  const look = new T.Vector3(),
    eye = new T.Vector3();
  camera.position.set(start.x + 1.7, 3.8, start.z + 6.5);
  let currentRadius = 6.1;
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    settings = opts.quality();
    renderer.setPixelRatio(
      Math.min(devicePixelRatio || 1, settings === "reduced" ? 0.64 : 0.94)
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  function actualPosition() {
    return { ...position };
  }
  function reset() {
    Object.assign(position, start);
    priorBoat = false;
    yaw = -0.15;
    zoom = 1;
    bearing = 0;
  }
  function nearby(s: State) {
    return sites
      .filter(site => {
        if (s.boat)
          return (
            site.kind === "dock" ||
            waste.some(
              w =>
                w.afloat &&
                w.id === site.id &&
                !s.bag.includes(w.id) &&
                !s.packed.includes(w.id) &&
                !s.disposed.includes(w.id)
            )
          );
        if (site.kind === "waste")
          return waste.some(
            w =>
              !w.afloat &&
              w.id === site.id &&
              !s.bag.includes(w.id) &&
              !s.packed.includes(w.id) &&
              !s.disposed.includes(w.id)
          );
        return site.kind !== "blockage" || !s.opened;
      })
      .map(site => ({ id: site.id, d: dist(site, position) }))
      .filter(({ d }) => d <= 2.3)
      .sort((a, b) => a.d - b.d);
  }

  function frame(now: number) {
    const s = opts.state();
    const delta = Math.min(0.16, Math.max(0, (now - previous) / 1000));
    intervals.push(now - previous);
    previous = now;
    if (settings !== opts.quality()) resize();
    if (s.phase === "brief" && lastPhase !== "brief") reset();
    lastPhase = s.phase;
    if (priorBoat !== s.boat) {
      position.x = s.boat ? -2.46 : -4.18;
      position.z = 4;
      priorBoat = s.boat;
    }
    const active = s.phase === "active" && !opts.frozen();
    const fx =
      (opts.inputs.has("forward") ? 1 : 0) - (opts.inputs.has("back") ? 1 : 0);
    const sx =
      (opts.inputs.has("right") ? 1 : 0) - (opts.inputs.has("left") ? 1 : 0);
    const motion = active && (fx !== 0 || sx !== 0);
    if (motion) {
      const magnitude = Math.hypot(fx, sx),
        speed = s.boat ? 4.85 : 4.1;
      const dx =
        ((Math.sin(yaw) * fx + Math.cos(yaw) * sx) * delta * speed) / magnitude;
      const dz =
        ((-Math.cos(yaw) * fx + Math.sin(yaw) * sx) * delta * speed) /
        magnitude;
      if (canMove({ x: position.x + dx, z: position.z }, s.boat, s.opened))
        position.x += dx;
      if (canMove({ x: position.x, z: position.z + dz }, s.boat, s.opened))
        position.z += dz;
      bearing = Math.atan2(dx, dz);
    }
    if (active && !opts.reduced()) time += delta;
    const eco = ecology(s, now);
    if (s.note !== previousNote) {
      toolPulse = 0.38;
      previousNote = s.note;
    }
    toolPulse = Math.max(0, toolPulse - delta);
    if (s.phase === "active" || s.phase === "brief")
      animator(s, motion, now, time, eco);
    if (active || s.phase === "brief") {
      currentRadius = T.MathUtils.lerp(
        currentRadius,
        6.1 * zoom,
        opts.reduced() ? 1 : 0.21
      );
      const observerX = position.x - Math.sin(yaw) * currentRadius;
      const observerZ = position.z + Math.cos(yaw) * currentRadius;
      eye.set(observerX, 3.6 + zoom * 0.48, observerZ);
      look.set(position.x, 0.78, position.z);
      camera.position.lerp(eye, opts.reduced() ? 1 : 0.24);
      camera.lookAt(look);
      vegetation();
    }
    if (now - lastTrack > 120) {
      const next = nearby(s)[0]?.id ?? null;
      closest = next;
      opts.tracking(actualPosition(), next);
      lastTrack = now;
    }
    renderer.render(scene, camera);
    if (now - reportAt >= 2200) {
      intervals.sort((a, b) => a - b);
      const memory = (
        performance as Performance & { memory?: { usedJSHeapSize: number } }
      ).memory;
      opts.graphics({
        fps: (intervals.length * 1000) / (now - reportAt),
        p95:
          intervals[Math.max(0, Math.ceil(intervals.length * 0.95) - 1)] ?? 0,
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        heap: memory ? memory.usedJSHeapSize / 1048576 : null,
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
      });
      intervals = [];
      reportAt = now;
    }
    frameId = requestAnimationFrame(frame);
  }
  function animator(
    s: State,
    moving: boolean,
    now: number,
    t: number,
    eco: ReturnType<typeof ecology>
  ) {
    operator.position.set(
      position.x,
      s.boat ? 0.16 : height(position.x, position.z),
      position.z
    );
    operator.rotation.y = bearing;
    operator.scale.y = s.boat ? 0.64 : 1;
    legs.forEach((leg, i) => {
      leg.rotation.x =
        moving && !s.boat ? Math.sin(t * 14 + i * Math.PI) * 0.46 : 0;
    });
    arms.forEach((arm, i) => {
      arm.rotation.x = s.boat
        ? Math.sin(t * 5 + i * Math.PI) * 0.5
        : moving
          ? Math.sin(t * 14 + i * Math.PI) * 0.36
          : 0;
    });
    tool.visible = Boolean(s.tool);
    if (toolPulse > 0 && !opts.reduced()) {
      const arc = Math.sin((toolPulse / 0.38) * Math.PI);
      arms[1].rotation.x -= arc * 0.68;
      tool.rotation.x = -arc * 0.63;
      tool.position.y = 0.56 + arc * 0.21;
    } else {
      tool.rotation.x = 0;
      tool.position.y = 0.56;
    }
    kayak.position.set(
      s.boat ? position.x : -3.18,
      -0.066,
      s.boat ? position.z : 4
    );
    kayak.rotation.y = s.boat ? bearing : 0;
    waterUniforms.time.value = t;
    waterUniforms.clarity.value =
      0.31 + (s.opened ? 0.19 : 0) + (s.tested ? 0.12 : 0);
    waterUniforms.exchange.value = eco.tidal / 100;
    const rescued = responseDone(s, now);
    const reported = s.reportedAt !== null;
    fieldResponse.visible = reported && !rescued;
    fieldResponse.position.z = -9.5 + Math.sin(t * 0.5) * 0.21;
    school.visible = eco.water >= 47 && eco.safety >= 45;
    cartFill.forEach((marker, i) => {
      marker.visible = s.packed.length > i;
    });
    school.position.set(
      Math.sin(t * 0.45) * 1.1,
      -0.028,
      -6 + Math.sin(t * 0.4) * 2.5
    );
    pipeVisual.visible = s.tested;
    pipeVisual.children.forEach(
      (part, index) => (part.scale.x = 0.2 + Math.sin(t * 6 - index) * 0.08)
    );
    planting.forEach((plant, id) => {
      const p = s.plots[id];
      plant.visible = p === "planted" || p === "protected" || p === "monitored";
      const markers = buffers.get(id);
      if (markers) markers.visible = p === "protected" || p === "monitored";
    });
    for (const site of sites) {
      const g = objects.get(site.id)!;
      if (site.kind === "waste") {
        g.visible =
          !s.bag.includes(site.id) &&
          !s.packed.includes(site.id) &&
          !s.disposed.includes(site.id);
        if (waste.some(item => item.id === site.id && item.afloat))
          g.position.y = Math.sin(t * 2 + site.z) * 0.032;
      }
      if (site.kind === "blockage") g.visible = !s.opened;
      if (site.kind === "wildlife") {
        g.visible = !rescued;
        g.rotation.y = Math.sin(t * 1.4) * 0.11;
      }
    }
    fieldSigns.forEach(label => {
      const parent = label.parent!;
      label.rotation.y = yaw - 0.35;
      label.visible =
        dist(position, { x: parent.position.x, z: parent.position.z }) < 11;
    });
  }
  const canvas = renderer.domElement;
  const raycaster = new T.Raycaster();
  const pointer = new T.Vector2();
  function pick(ev: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(
      ((ev.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((ev.clientY - bounds.top) / bounds.height) * 2
    );
    raycaster.setFromCamera(pointer, camera);
    const ray = raycaster.ray;
    const candidates = nearby(opts.state());
    let best: string | undefined,
      rayDistance = 0.63;
    for (const item of candidates) {
      const g = objects.get(item.id)!;
      const d = ray.distanceToPoint(
        new T.Vector3(g.position.x, g.position.y + 0.32, g.position.z)
      );
      if (d < rayDistance) {
        best = item.id;
        rayDistance = d;
      }
    }
    if (best) opts.interact(best);
  }
  const down = (ev: PointerEvent) => {
    if (ev.button !== 0) return;
    activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    canvas.setPointerCapture(ev.pointerId);
    activeGesture = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      startX: ev.clientX,
      startY: ev.clientY,
    };
    if (activeTouches.size === 2) {
      const [a, b] = Array.from(activeTouches.values());
      pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };
  const move = (ev: PointerEvent) => {
    if (!activeGesture || opts.frozen()) return;
    activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (activeTouches.size === 2) {
      const [a, b] = Array.from(activeTouches.values());
      const current = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDistance)
        zoom = T.MathUtils.clamp((zoom * pinchDistance) / current, 0.6, 1.65);
      pinchDistance = current;
      return;
    }
    if (activeGesture.id !== ev.pointerId) return;
    yaw -= (ev.clientX - activeGesture.x) * 0.012;
    activeGesture.x = ev.clientX;
    activeGesture.y = ev.clientY;
  };
  const up = (ev: PointerEvent) => {
    if (
      activeTouches.size === 1 &&
      activeGesture &&
      activeGesture.id === ev.pointerId &&
      Math.hypot(
        ev.clientX - activeGesture.startX,
        ev.clientY - activeGesture.startY
      ) < 8 &&
      !opts.frozen()
    )
      pick(ev);
    activeTouches.delete(ev.pointerId);
    activeGesture = null;
    pinchDistance = 0;
  };
  const wheel = (ev: WheelEvent) => {
    if (opts.frozen()) return;
    ev.preventDefault();
    zoom = T.MathUtils.clamp(zoom + Math.sign(ev.deltaY) * 0.1, 0.6, 1.65);
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", wheel, { passive: false });
  const contextLost = () =>
    opts.issue(
      "Graphics context lost. The mission is paused. Reload to restore the scene."
    );
  canvas.addEventListener("webglcontextlost", contextLost);
  renderer.render(scene, camera);
  opts.ready(performance.now() - created);
  frameId = requestAnimationFrame(frame);
  return {
    position: actualPosition,
    reset,
    target: () => closest,
    turn: (step: number) => {
      yaw += step;
    },
    zoom: (direction: number) => {
      zoom = T.MathUtils.clamp(zoom + direction * 0.13, 0.6, 1.65);
    },
    dispose() {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("wheel", wheel);
      canvas.removeEventListener("webglcontextlost", contextLost);
      batches.forEach(batch => {
        foliageRoot.remove(batch);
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
