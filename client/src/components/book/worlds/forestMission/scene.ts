import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  forestBankY as bank,
  forestChannel as channel,
} from "../forestTerrain";
import { canWalk, START, stations, type Position } from "./mission";
import { explorer } from "./player";

export type Quality = "balanced" | "reduced";
type Inputs = {
  getFixed(): number;
  getQuality(): Quality;
  motionReduced(): boolean;
  canMove(): boolean;
  isFinished(): boolean;
  stationElements: (HTMLElement | null)[];
  onPosition(position: Position): void;
  onIssue(message: string): void;
};
const ASSETS = "/worlds/abu-dhabi/";
const sand = new T.Color(0xa99771),
  mud = new T.Color(0x5d6455),
  sick = new T.Color(0x767e66),
  clear = new T.Color(0x319c8c);
const standard = (color: number) =>
  new T.MeshStandardMaterial({ color, roughness: 0.93 });
const flat = (color: number) => new T.MeshBasicMaterial({ color });
function noise(n: number) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function mountMissionScene(host: HTMLElement, opts: Inputs) {
  const world = new T.Scene();
  const sky = 0xb9d1c9;
  world.background = new T.Color(sky);
  world.fog = new T.Fog(sky, 28, 125);
  const camera = new T.PerspectiveCamera(55, 1, 0.09, 148);
  const renderer = new T.WebGLRenderer({
    antialias: false,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  host.appendChild(renderer.domElement);
  const hemisphere = new T.HemisphereLight(0xfbf2de, 0x827b59, 2.05);
  const sun = new T.DirectionalLight(0xffe4b8, 2.35);
  sun.position.set(-16, 24, 14);
  world.add(hemisphere, sun);
  const terrain = new T.PlaneGeometry(66, 72, 84, 84).rotateX(-Math.PI / 2);
  const vertices = terrain.getAttribute("position"),
    tint = new T.Color(),
    colors = new Float32Array(vertices.count * 3);
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      z = vertices.getZ(i) - 6,
      y = bank(x, z) - Math.max(0, -z - 25) * 0.13;
    vertices.setXYZ(i, x, y, z);
    tint.copy(mud).lerp(sand, T.MathUtils.smoothstep(y, -0.25, 0.56));
    tint.multiplyScalar(0.88 + noise(i) * 0.21).toArray(colors, i * 3);
  }
  terrain.computeVertexNormals();
  terrain.setAttribute("color", new T.BufferAttribute(colors, 3));
  world.add(
    new T.Mesh(
      terrain,
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 })
    )
  );
  const water = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: {
      clock: { value: 0 },
      clarity: { value: 0 },
      dirty: { value: sick },
      clean: { value: clear },
      sites: { value: stations.map(s => new T.Vector2(s.x + 3.6, s.z)) },
      repaired: { value: 0 },
    },
    vertexShader: `varying vec3 p; void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec3 p;uniform float clock,clarity,repaired;uniform vec3 dirty,clean;uniform vec2 sites[12];
      void main(){
        float d=abs(p.x-2.2*sin(p.z*.16));
        float depth=clamp(.18-(.66-1.59*exp(-pow(d/4.55,2.))),0.,1.2);
        float local=0.;
        for(int i=0;i<12;i++){if(float(i)<repaired){local=max(local,.26*(1.-smoothstep(.7,3.4,distance(p.xz,sites[i]))));}}
        float recovery=clamp(clarity+local,0.,1.);
        vec3 c=mix(dirty,clean,recovery);
        float wave=pow(.5+.5*sin(p.z*4.5+p.x*1.55+sin(p.x*.83+p.z*.63)*.82+clock*1.58),9.);
        float glint=pow(.5+.5*sin(p.x*14.+p.z*6.+clock*.72),10.)*pow(.5+.5*cos(p.x*5.2-p.z*3.),7.);
        c=mix(c,vec3(.72,.83,.71),(wave*.065+glint*.11)*(.3+recovery*.7));
        c=mix(c,vec3(.63,.73,.70),smoothstep(32.,95.,distance(p,cameraPosition))*.81);
        float alpha=mix(.96,mix(.23,.55,smoothstep(.02,1.15,depth)),recovery);
        alpha=mix(alpha,1.,smoothstep(28.,56.,-p.z));
        gl_FragColor=vec4(c,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const surface = new T.Mesh(
    new T.PlaneGeometry(166, 166).rotateX(-Math.PI / 2),
    water
  );
  surface.position.set(0, 0.17, -35);
  surface.renderOrder = 3;
  world.add(surface);
  const box = new T.BoxGeometry(1, 1, 1),
    cylinder = new T.CylinderGeometry(0.65, 1, 1, 5),
    leafGeometry = new T.IcosahedronGeometry(1, 0),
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
  skyline.position.set(20, -0.1, -70);
  world.add(skyline);
  const towers = [
    [0, 11, 1.55, 0.51],
    [2.35, 13.8, 1.36, -0.28],
    [4.9, 17.3, 1.5, -0.7],
    [7.6, 12.45, 1.7, 0.5],
    [10, 9.8, 1.54, 0.6],
  ];
  const towerMat = flat(0x658690);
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
    const h = 0.35 + noise(i + 30) * 1.22;
    prop(box, towerMat, i * 2.1 - 10, h * 0.5, -1.2, 1.9, h, 2.05, skyline);
  }

  const treeSpots = Array.from({ length: 42 }, (_, i) => {
    const z = -28 + (i % 21) * 2.62 + noise(9 * i) * 1.75;
    const x =
      channel(z) +
      (i < 21 ? -1 : 1) * (6.9 + noise(i * 19 + 4) * (i < 21 ? 7.5 : 5.2));
    // Keep the walking corridor and interaction points unobstructed.
    return {
      x: i < 21 ? Math.min(x, channel(z) - 8.7) : x,
      z,
      size: 0.65 + noise(i + 401) * 0.67,
      rot: noise(i + 89) * 6.3,
    };
  });
  const skeleton = new T.InstancedMesh(
    cylinder,
    stressedMat,
    treeSpots.length * 5
  );
  const crisp = new T.InstancedMesh(
    leafGeometry,
    standard(0xc4ae63),
    treeSpots.length * 2
  );
  const silhouettes = new T.InstancedMesh(
    leafGeometry,
    standard(0x759854),
    treeSpots.length * 4
  );
  const up = new T.Vector3(0, 1, 0),
    axis = new T.Vector3(),
    base = new T.Vector3(),
    tip = new T.Vector3();
  function segment(
    target: T.InstancedMesh,
    id: number,
    start: T.Vector3,
    end: T.Vector3,
    r: number
  ) {
    axis.copy(end).sub(start);
    object.position.copy(start).lerp(end, 0.5);
    object.quaternion.setFromUnitVectors(up, axis.clone().normalize());
    object.scale.set(r, axis.length(), r);
    object.updateMatrix();
    target.setMatrixAt(id, object.matrix);
  }
  treeSpots.forEach((t, i) => {
    const y = bank(t.x, t.z),
      mid = y + 2.06 * t.size;
    segment(
      skeleton,
      i * 5,
      base.set(t.x, y, t.z),
      tip.set(t.x + 0.18, mid, t.z),
      0.16 * t.size
    );
    for (let j = 0; j < 4; j++) {
      const a = j * 1.57 + t.rot,
        r = (0.69 + noise(i * 41 + j) * 0.7) * t.size;
      segment(
        skeleton,
        i * 5 + j + 1,
        base.set(t.x + 0.12, mid - 0.54 * t.size, t.z),
        tip.set(t.x + Math.cos(a) * r, mid + r * 0.9, t.z + Math.sin(a) * r),
        0.063 * t.size
      );
      object.position.copy(tip);
      object.rotation.set(0, a, 0);
      object.scale.set(r * 0.83, r * 0.49, r * 0.78);
      object.updateMatrix();
      silhouettes.setMatrixAt(i * 4 + j, object.matrix);
      if (j < 2) {
        object.scale.multiplyScalar(0.43);
        object.updateMatrix();
        crisp.setMatrixAt(i * 2 + j, object.matrix);
      }
    }
  });
  world.add(skeleton, crisp, silhouettes);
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
      const metal = standard(0x66766b);
      prop(box, metal, -0.04, 0.19, 0.14, 0.72, 0.32, 0.54, group).rotation.y =
        0.31;
      prop(box, rootMat, 0.04, 0.38, 0.12, 0.58, 0.13, 0.17, group).rotation.z =
        0.26;
      prop(box, metal, 0.03, 0.13, 0.15, 0.55, 0.23, 0.4, fixed);
      prop(box, green, -0.05, 0.26, 0.11, 0.28, 0.04, 0.22, fixed);
    } else if (st.kind === "litter") {
      for (let i = 0; i < 4; i++)
        prop(
          box,
          i === 3 ? standard(0x819398) : stressedMat,
          i * 0.24 - 0.31,
          0.06 + (i % 2) * 0.055,
          0.19 - i * 0.08,
          0.23,
          0.16,
          0.14,
          group
        ).rotation.y = i * 0.73;
    } else {
      prop(cylinder, rootMat, 0, 0.26, 0.13, 0.07, 0.49, 0.07, group);
      prop(box, stressedMat, 0.02, 0.48, 0.13, 0.32, 0.135, 0.065, group);
      for (const x of [-0.42, 0.42])
        prop(cylinder, rootMat, x, 0.24, 0, 0.055, 0.46, 0.055, fixed);
      prop(box, green, 0, 0.405, 0.02, 0.83, 0.043, 0.054, fixed);
      if (st.kind === "plant") {
        prop(cylinder, rootMat, 0, 0.25, 0.23, 0.047, 0.46, 0.047, fixed);
        prop(leafGeometry, green, 0.11, 0.48, 0.23, 0.23, 0.12, 0.12, fixed);
        prop(leafGeometry, green, -0.11, 0.39, 0.28, 0.22, 0.105, 0.13, fixed);
      }
    }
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
  const liveTrees: T.InstancedMesh[] = [];
  const fauna = {
    bird: new T.Group(),
    fish: new T.Group(),
    crab: new T.Group(),
  };
  world.add(fauna.bird, fauna.fish, fauna.crab);
  async function load(file: string) {
    const response = await fetch(ASSETS + file, { signal: controller.signal });
    if (!response.ok) throw Error(String(response.status));
    const { scene } = await loader.parseAsync(
      await response.arrayBuffer(),
      ASSETS
    );
    if (disposed) {
      disposeObjects([scene]);
      return;
    }
    detached.push(scene);
    return scene;
  }
  const treeChoices = treeSpots
    .map((_, i) => i)
    .sort(
      (a, b) => ((a % 21) % 3) - ((b % 21) % 3) || noise(a + 11) - noise(b + 11)
    );
  void load("mangrove-far.glb")
    .then(source => {
      if (!source) return;
      source.updateMatrixWorld(true);
      source.position.y -= new T.Box3().setFromObject(source, true).min.y;
      source.updateMatrixWorld(true);
      source.traverse(node => {
        if (!(node instanceof T.Mesh)) return;
        const treeMat = (node.material as T.MeshStandardMaterial).clone();
        treeMat.color.set(0xc8dcbc);
        treeMat.roughness = 0.88;
        treeMat.metalness = 0;
        const mesh = new T.InstancedMesh(
          node.geometry,
          treeMat,
          treeSpots.length
        );
        const matrix = new T.Matrix4();
        treeChoices.forEach((id, i) => {
          const t = treeSpots[id];
          object.position.set(t.x, bank(t.x, t.z) - 0.035, t.z);
          object.rotation.set(0, t.rot, 0);
          object.scale.setScalar(t.size);
          object.updateMatrix();
          mesh.setMatrixAt(
            i,
            matrix.multiplyMatrices(object.matrix, node.matrixWorld)
          );
          mesh.setColorAt(
            i,
            new T.Color().setHSL(
              0.19 + noise(i + 8) * 0.038,
              0.23,
              0.61 + noise(i + 12) * 0.19
            )
          );
        });
        mesh.computeBoundingSphere();
        mesh.count = 0;
        world.add(mesh);
        liveTrees.push(mesh);
      });
    })
    .catch(() => {
      if (!disposed)
        opts.onIssue(
          "Detailed mangroves are unavailable. Simplified trees will be shown."
        );
    });

  const wildlife: {
    group: T.Group;
    x: number;
    z: number;
    w: number;
    type: keyof typeof fauna;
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
        file: "little-bird.glb",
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
              fauna[cfg.type].add(holder);
              wildlife.push({
                group: holder,
                x: channel(z) + x,
                z,
                w: i * 1.5,
                type: cfg.type,
              });
            });
          })
          .catch(() => {
            if (!disposed)
              opts.onIssue("A returning wildlife model could not load.");
          })
    );
  }

  const keys = new Set<string>();
  let yaw = 0,
    pitch = 0.21,
    drag: { id: number; x: number; y: number } | undefined;
  let position = { ...START },
    walk = 0,
    step = 0,
    lastNow = 0,
    lastReact = 0,
    frame = 0,
    quality: Quality | undefined;
  let clarity = 0,
    finishStart: number | null = null,
    poseAngle = 0;
  const playerPoint = new T.Vector3(),
    eye = new T.Vector3(),
    look = new T.Vector3(),
    markerPoint = new T.Vector3();
  let width = 1,
    height = 1;
  function resize() {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  const heading = () =>
    yaw +
    Math.atan2(channel(position.z - 0.6) - channel(position.z + 0.6), 1.2);
  function orient(snap = false, ending = 0) {
    const ground = bank(position.x, position.z);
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
    else camera.position.lerp(eye, 0.21);
    camera.lookAt(look);
    avatar.root.position.copy(playerPoint);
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
    const x = (Math.sin(course) * fw + Math.cos(course) * rt) / span,
      z = (-Math.cos(course) * fw + Math.sin(course) * rt) / span;
    if (go) {
      const stride = 2.85 * dt;
      const nextZ = T.MathUtils.clamp(position.z + z * stride, -15, 20);
      const nextX = T.MathUtils.clamp(
        position.x + x * stride,
        -16,
        channel(nextZ) - 4.86
      );
      const next = { x: nextX, z: nextZ };
      if (canWalk(next)) position = next;
      poseAngle = Math.atan2(-x, -z);
      if (now - lastReact > 70) {
        lastReact = now;
        opts.onPosition({ ...position });
      }
    }
    walk = T.MathUtils.lerp(walk, go ? 1 : 0, Math.min(1, dt * 10));
    step += dt * 10.2;
    avatar.root.rotation.y = poseAngle;
    avatar.pose(step, opts.motionReduced() ? 0 : walk);
  }
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (quality === "reduced" && now - lastNow < 32) return;
    const dt = Math.min(0.1, (now - (lastNow || now)) / 1000);
    lastNow = now;
    const next = opts.getQuality();
    if (quality !== next) {
      quality = next;
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, next === "reduced" ? 0.8 : 1.25)
      );
      resize();
    }
    const fixed = opts.getFixed(),
      reduced = opts.motionReduced();
    move(dt, now);
    if (opts.isFinished() && finishStart === null) finishStart = now;
    if (!opts.isFinished()) finishStart = null;
    const ending =
      finishStart === null
        ? 0
        : reduced
          ? 1
          : Math.min(1, (now - finishStart) / 3700);
    orient(reduced, ending);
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
    if (fixed >= 7) getWildlife();
    for (const { group, x, z, w, type } of wildlife) {
      const enabled = type === "bird" ? fixed >= 9 : fixed >= 8;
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
      } else {
        const wander = type === "crab" ? Math.sin(t * 0.6 + w) * 0.22 : 0;
        group.position.set(
          x + wander,
          Math.max(0.17, bank(x + wander, z)) + (type === "bird" ? 0.1 : 0.017),
          z
        );
        group.rotation.y =
          type === "bird" ? 0.3 + w * 0.26 : Math.cos(t * 0.6 + w) * 0.22 + w;
      }
    }
    const details = quality === "reduced" ? 11 : 21;
    const recovery = fixed === 12 ? 10 + ending * 2 : fixed;
    const growth = Math.min(
      details,
      Math.floor(recovery * (quality === "reduced" ? 0.95 : 1.76))
    );
    const dead = Math.max(8, 34 - Math.floor(recovery * 2.15));
    skeleton.count = dead * 5;
    crisp.count = Math.max(0, dead * 2 - Math.floor(recovery * 1.5));
    for (const mesh of liveTrees) mesh.count = growth;
    silhouettes.count = liveTrees.length
      ? Math.floor(recovery * 5.6)
      : Math.floor(recovery * 8.5);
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
    renderer.render(world, camera);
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
    position: () => ({ ...position }),
    rotate: (angle: number) => {
      yaw += angle;
    },
    reset() {
      position = { ...START };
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
