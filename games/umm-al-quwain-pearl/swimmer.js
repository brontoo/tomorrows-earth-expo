// Local metres. +X points from the hips towards the head, +Y towards
// the cylinder. The diver turns through the lens, never by mirroring a pose.
import * as T from "three";
import { portrait } from "./portrait.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const { sin, cos, PI } = Math,
  V = (...p) => new T.Vector3(...p);
export function swimmer(canvas) {
  const gl = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1.45, 1.45, 0.925, -0.925, 0.01, 10);
  camera.position.z = 4;
  const clock = { value: 0 };
  function material(color, shine = 16, spec = 0x192c36) {
    const m = new T.MeshPhongMaterial({
      color,
      specular: spec,
      shininess: shine,
      side: T.DoubleSide,
    });
    m.onBeforeCompile = s => {
      s.uniforms.oceanTime = clock;
      s.fragmentShader =
        "uniform float oceanTime;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
      vec3 p=vViewPosition*vec3(22.,30.,14.);
      float t=oceanTime*1.35;
      float net=sin(p.x+.7*sin(p.y+t)+t)+sin(p.y+.7*sin(p.z-t)-t)+cos(p.z+p.x*.65+t);
      float bands=exp(-8.*abs(net));
      float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);
      float up=smoothstep(-.4,.85,normal.y);
      outgoingLight*=1.+up*(.16+.8*bands);
      outgoingLight+=up*vec3(.45,.42,.21)*bands*.33+fres*mix(vec3(.01,.08,.115),vec3(.95,.86,.51),up)*.66;
      outgoingLight+=vec3(.001,.008,.012);
      #include <opaque_fragment>`
        );
    };
    return m;
  }
  const suit = material(0x152b46),
    rubber = material(0x091522, 25),
    strap = material(0x212a33, 9),
    hood = material(0x0a3641, 19),
    teal = material(0x267676, 20),
    gold = material(0xd79a40, 28, 0xe0a977),
    alloy = material(0x75838c, 25, 0x9cacbc),
    ivory = material(0xffefda),
    glass = new T.MeshPhongMaterial({
      color: 0x75c5c7,
      transparent: true,
      opacity: 0.108,
      shininess: 36,
      depthWrite: false,
      side: T.DoubleSide,
    });
  glass.forceSinglePass = true;
  const glow = new T.MeshBasicMaterial({ color: 0xfff1c2 });
  function group(parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function mesh(p, geo, m, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(geo, m);
    p.add(o);
    o.position.set(x, y, z);
    return o;
  }
  function oval(p, m, x, y, z, a, b, c) {
    const o = mesh(p, new T.SphereGeometry(1, 20, 14), m, x, y, z);
    o.scale.set(a, b, c);
    return o;
  }
  function box(p, m, x, y, z, a, b, c) {
    return mesh(p, new T.BoxGeometry(a, b, c), m, x, y, z);
  }
  function cyl(p, m, x, y, z, len, r, r2 = r) {
    const o = mesh(p, new T.CylinderGeometry(r2, r, len, 32), m, x, y, z);
    o.rotation.z = -PI / 2;
    return o;
  }
  function tube(p, m, r, pts, closed = false) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(
          pts.map(a => V(...a)),
          closed
        ),
        Math.max(12, pts.length * 4),
        r,
        8,
        closed
      ),
      m
    );
  }
  // Cross sections [station, height, half thickness, half breadth, lateral centre]
  function loft(p, m, rows, n = 24) {
    const pos = [],
      idx = [];
    rows.forEach(([x, y, a, b, z = 0], i) => {
      for (let j = 0; j < n; j++) {
        const t = (2 * PI * j) / n;
        pos.push(x, y + a * cos(t), z + b * sin(t));
        if (i) {
          const u = i * n + j,
            v = i * n + ((j + 1) % n);
          idx.push(u - n, v - n, u, v - n, v, u);
        }
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return mesh(p, g, m);
  }
  // Batch the rigid parts of each bone to keep mobile draw calls low.
  function batch(p) {
    const by = new Map();
    for (const obj of p.children.slice()) {
      if (!obj.isMesh) continue;
      const m = obj.material;
      if (!by.has(m)) by.set(m, []);
      obj.updateMatrix();
      const g = obj.geometry;
      g.deleteAttribute("uv");
      g.applyMatrix4(obj.matrix);
      by.get(m).push(g);
      p.remove(obj);
    }
    for (const [m, geos] of by) mesh(p, mergeGeometries(geos), m);
  }
  const yaw = group(scene),
    body = group(yaw),
    chest = group(body),
    head = group(chest, 0.663, 0.012);
  loft(chest, suit, [
    [-0.107, 0, 0.01, 0.07],
    [-0.08, 0, 0.082, 0.138],
    [0, 0, 0.118, 0.164],
    [0.09, 0, 0.109, 0.148],
    [0.19, 0.005, 0.09, 0.128],
    [0.28, 0, 0.103, 0.142],
    [0.39, -0.008, 0.128, 0.158],
    [0.48, 0.002, 0.118, 0.173],
    [0.54, 0.01, 0.088, 0.152],
    [0.59, 0.01, 0.067, 0.072],
    [0.626, 0.01, 0.03, 0.04],
  ]);
  // Buoyancy vest, straps, webbing, waist buckle and one brushed alloy cylinder.
  loft(chest, rubber, [
    [0.09, 0.02, 0.095, 0.145],
    [0.12, 0.03, 0.105, 0.165],
    [0.25, 0.036, 0.115, 0.153],
    [0.39, 0.035, 0.12, 0.168],
    [0.49, 0.046, 0.108, 0.17],
    [0.535, 0.05, 0.078, 0.139],
  ]);
  loft(chest, strap, [
    [0.076, 0, 0.118, 0.153],
    [0.081, 0, 0.126, 0.163],
    [0.146, 0, 0.122, 0.165],
    [0.151, 0, 0.113, 0.156],
  ]);
  for (const s of [-1, 1]) {
    oval(chest, rubber, 0.19, 0.049, s * 0.16, 0.134, 0.079, 0.035);
    box(chest, strap, 0.168, 0.038, 0.187 * s, 0.12, 0.09, 0.023);
    box(chest, gold, 0.168, 0.012, 0.2 * s, 0.085, 0.009, 0.006);
    tube(chest, strap, 0.023, [
      [0.23, -0.072, 0.126 * s],
      [0.34, -0.126, 0.093 * s],
      [0.47, -0.102, 0.116 * s],
      [0.54, -0.04, 0.139 * s],
      [0.54, 0.079, 0.103 * s],
      [0.454, 0.146, 0.071 * s],
    ]);
    box(chest, gold, 0.306, -0.112, 0.116 * s, 0.046, 0.024, 0.039);
    box(chest, rubber, 0.306, -0.125, 0.116 * s, 0.032, 0.015, 0.027);
    box(chest, strap, 0.112, -0.102, 0.086 * s, 0.066, 0.039, 0.064);
    tube(chest, teal, 0.004, [
      [0.31, 0.138, 0.103 * s],
      [0.19, 0.124, 0.137 * s],
      [0.086, 0.09, 0.145 * s],
    ]);
  }
  box(chest, strap, 0.368, -0.139, 0, 0.035, 0.017, 0.195);
  box(chest, gold, 0.368, -0.15, 0.017, 0.038, 0.012, 0.045);
  box(chest, rubber, 0.368, -0.157, 0.017, 0.026, 0.01, 0.029);
  box(chest, rubber, 0.265, 0.144, 0, 0.42, 0.045, 0.115);
  cyl(chest, alloy, 0.247, 0.231, 0, 0.444, 0.085);
  oval(chest, alloy, 0.469, 0.231, 0, 0.057, 0.085, 0.085);
  oval(chest, rubber, 0.025, 0.231, 0, 0.027, 0.086, 0.086);
  for (const x of [0.048, 0.183, 0.407]) {
    cyl(chest, rubber, x, 0.231, 0, 0.045, 0.089);
    cyl(chest, strap, x, 0.231, 0, 0.029, 0.091);
    box(chest, alloy, x, 0.22, 0.09, 0.035, 0.041, 0.008);
    box(chest, rubber, x, 0.22, 0.096, 0.024, 0.033, 0.007);
  }
  cyl(chest, alloy, 0.534, 0.231, 0, 0.054, 0.023);
  box(chest, alloy, 0.55, 0.233, 0, 0.036, 0.04, 0.093);
  cyl(chest, rubber, 0.574, 0.231, 0, 0.03, 0.026);
  cyl(chest, gold, 0.4, -0.158, 0.082, 0.021, 0.032).rotation.z = 0;
  cyl(chest, ivory, 0.4, -0.171, 0.082, 0.005, 0.026).rotation.z = 0;
  // Face, neoprene hood, wraparound mask with one clear lens and a recessed seal.
  oval(chest, hood, 0.565, 0, 0, 0.091, 0.083, 0.087);
  oval(head, hood, -0.028, 0.012, 0, 0.124, 0.143, 0.117);
  const face = portrait(head);
  const seal = [
    [0.081, 0.097, 0],
    [0.067, 0.076, 0.067],
    [0.047, 0.03, 0.095],
    [0.044, -0.042, 0.094],
    [0.045, -0.091, 0.066],
    [0.046, -0.12, 0],
  ];
  tube(
    head,
    hood,
    0.011,
    [
      ...seal,
      ...seal
        .slice(1, -1)
        .reverse()
        .map(([x, y, z]) => [x, y, -z]),
    ],
    true
  );
  for (const s of [-1, 1]) {
    tube(head, strap, 0.01, [
      [0.08, 0.015, 0.106 * s],
      [0.019, 0.014, 0.114 * s],
      [-0.07, 0.021, 0.111 * s],
      [-0.142, 0.024, 0.039 * s],
    ]);
    box(head, rubber, 0.065, 0.016, 0.106 * s, 0.041, 0.039, 0.012);
  }
  const rim = [
    [0.164, -0.014, 0],
    [0.154, -0.042, 0.034],
    [0.125, -0.041, 0.078],
    [0.099, -0.02, 0.097],
    [0.096, 0.046, 0.096],
    [0.121, 0.069, 0.075],
    [0.15, 0.072, 0],
    [0.121, 0.069, -0.075],
    [0.096, 0.046, -0.096],
    [0.099, -0.02, -0.097],
    [0.125, -0.041, -0.078],
    [0.154, -0.042, -0.034],
  ];
  tube(
    head,
    rubber,
    0.0075,
    rim.map(([x, y, z]) => [x - 0.011, y, z]),
    true
  );
  tube(head, gold, 0.006, rim, true);
  // Silicone mask skirt tapers from the curved perimeter to the cheeks.
  const skirt = new T.BufferGeometry(),
    band = [],
    edges = [];
  const gasket = new T.CatmullRomCurve3(
    rim.map(p => V(...p)),
    true
  );
  for (let i = 0; i <= 48; i++) {
    const { x, y, z } = gasket.getPoint(i / 48);
    const inset = 0.027 + 0.019 * Math.abs(z / 0.1);
    band.push(x - 0.008, y, z, x - inset, y * 0.98, z * 0.86);
    if (i) {
      const k = 2 * i;
      edges.push(k - 2, k - 1, k, k - 1, k + 1, k);
    }
  }
  skirt.setAttribute("position", new T.Float32BufferAttribute(band, 3));
  skirt.setIndex(edges);
  skirt.computeVertexNormals();
  mesh(head, skirt, hood);
  // A single clear, curved visor follows the inside of the gold rim.
  const pane = new T.BufferGeometry(),
    pts = [0.164, 0.014, 0],
    tri = [];

  for (let j = 0; j < 48; j++) {
    pts.push(...gasket.getPoint(j / 48).toArray());
    tri.push(0, j + 1, ((j + 1) % 48) + 1);
  }
  pane.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  pane.setIndex(tri);
  pane.computeVertexNormals();
  mesh(head, pane, glass);
  for (const [x, r, m] of [
    [0.136, 0.039, rubber],
    [0.162, 0.042, strap],
    [0.176, 0.036, rubber],
    [0.185, 0.027, strap],
  ])
    cyl(head, m, x, -0.077, 0, 0.016, r);
  // Flexible low-pressure hose follows the regulator while the tank end stays fixed.
  const hosePath = new T.CatmullRomCurve3(
    Array.from({ length: 6 }, (_, i) => V(i, 0, 0))
  );
  const hose = mesh(
    scene,
    new T.TubeGeometry(hosePath, 22, 0.012, 8, false),
    rubber
  );
  hose.frustumCulled = false;
  function connect() {
    const r = hosePath.points;
    r[0].set(0.144, -0.08, -0.024).applyMatrix4(head.matrixWorld);
    r[1].set(0.136, -0.082, -0.142).applyMatrix4(head.matrixWorld);
    r[2].set(0.715, -0.112, -0.246).applyMatrix4(chest.matrixWorld);
    r[3].set(0.622, 0.086, -0.218).applyMatrix4(chest.matrixWorld);
    r[4].set(0.554, 0.22, -0.142).applyMatrix4(chest.matrixWorld);
    r[5].set(0.551, 0.232, -0.04).applyMatrix4(chest.matrixWorld);
    hosePath.needsUpdate = true;
    const g = hose.geometry,
      { position, normal } = g.attributes;
    const q = V(),
      n = V(),
      f = hosePath.computeFrenetFrames(22, false);
    for (let i = 0; i <= 22; i++) {
      hosePath.getPointAt(i / 22, q);
      for (let j = 0; j <= 8; j++) {
        const angle = (PI * j) / 4;
        n.copy(f.normals[i])
          .multiplyScalar(-cos(angle))
          .addScaledVector(f.binormals[i], sin(angle));
        normal.setXYZ(9 * i + j, n.x, n.y, n.z);
        position.setXYZ(
          9 * i + j,
          q.x + 0.012 * n.x,
          q.y + 0.012 * n.y,
          q.z + 0.012 * n.z
        );
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
  }
  tube(chest, rubber, 0.009, [
    [0.56, 0.246, 0.044],
    [0.57, 0.2, 0.136],
    [0.48, 0.146, 0.172],
    [0.356, 0.104, 0.187],
    [0.293, -0.063, 0.164],
    [0.362, -0.161, 0.097],
  ]);
  const mask = group(head, 0.179, -0.08, 0.018);
  const limbs = [];
  let lamp, endRay;
  for (const side of [-1, 1]) {
    const upper = group(chest, 0.462, 0, side * 0.19),
      fore = group(upper, 0.291, 0, 0),
      hand = group(fore, 0.263, 0, 0);
    loft(upper, suit, [
      [-0.067, 0, 0.018, 0.017],
      [-0.04, 0, 0.063, 0.05],
      [0, 0, 0.074, 0.067],
      [0.075, 0, 0.069, 0.062],
      [0.147, 0, 0.056, 0.054],
      [0.23, 0, 0.046, 0.044],
      [0.288, 0, 0.042, 0.041],
    ]);
    oval(upper, teal, 0.019, 0.008, side * 0.021, 0.088, 0.072, 0.05);
    tube(upper, teal, 0.003, [
      [0.05, 0.05, side * 0.038],
      [0.14, 0.036, side * 0.045],
      [0.275, 0.021, side * 0.037],
    ]);
    oval(fore, suit, 0, 0, 0, 0.045, 0.043, 0.041);
    loft(fore, suit, [
      [0, 0, 0.043, 0.041],
      [0.062, 0, 0.047, 0.043],
      [0.135, 0, 0.039, 0.035],
      [0.231, 0, 0.029, 0.027],
      [0.263, 0, 0.029, 0.027],
    ]);
    cyl(fore, rubber, 0.226, 0, 0, 0.061, 0.034);
    box(fore, alloy, 0.209, 0, 0.033 * side, 0.035, 0.04, 0.009);
    box(fore, teal, 0.209, 0, 0.039 * side, 0.026, 0.031, 0.005);
    oval(hand, rubber, 0.027, 0, 0, 0.064, 0.033, 0.044);
    if (side === 1) {
      for (let i = 0; i < 4; i++)
        oval(hand, strap, 0.053 + i * 0.016, -0.014, 0, 0.011, 0.024, 0.037);
      oval(hand, rubber, 0.058, 0.009, 0.035, 0.041, 0.015, 0.018);
      cyl(hand, strap, 0.084, 0, 0, 0.167, 0.024);
      cyl(hand, gold, 0.125, 0, 0, 0.02, 0.026);
      cyl(hand, rubber, 0.166, 0, 0, 0.066, 0.024, 0.04);
      cyl(hand, gold, 0.204, 0, 0, 0.012, 0.04);
      cyl(hand, glow, 0.211, 0, 0, 0.005, 0.035);
      lamp = group(hand, 0.216, 0, 0);
      endRay = group(hand, 0.916, 0, 0);
    } else {
      for (let i = 0; i < 4; i++)
        tube(hand, rubber, 0.01, [
          [0.047, 0, (i - 1.5) * 0.018],
          [0.095, -0.006, (i - 1.5) * 0.019],
          [0.126 - 0.007 * Math.abs(i - 1), -0.022, (i - 1.5) * 0.022],
        ]);
      oval(hand, rubber, 0.063, 0.014, 0.036, 0.041, 0.016, 0.017);
    }
    const thigh = group(body, 0, 0, side * 0.083),
      shin = group(thigh, -0.407, 0, 0),
      ankle = group(shin, -0.398, 0, 0);
    loft(thigh, suit, [
      [-0.414, 0, 0.056, 0.052],
      [-0.34, 0, 0.062, 0.056],
      [-0.25, 0.003, 0.079, 0.067],
      [-0.135, 0.006, 0.095, 0.077],
      [-0.06, 0.007, 0.104, 0.084],
      [0.004, 0, 0.101, 0.081],
      [0.06, 0, 0.057, 0.064],
    ]);
    oval(thigh, suit, -0.003, 0.009, 0, 0.11, 0.104, 0.087);
    tube(thigh, gold, 0.0032, [
      [-0.39, 0.002, side * 0.054],
      [-0.264, 0.008, side * 0.067],
      [-0.125, 0.002, side * 0.078],
      [-0.035, 0.01, side * 0.086],
    ]);
    oval(shin, suit, 0, 0, 0, 0.059, 0.056, 0.052);
    loft(shin, suit, [
      [-0.402, 0, 0.034, 0.034],
      [-0.318, 0.003, 0.036, 0.034],
      [-0.211, 0.012, 0.05, 0.045],
      [-0.135, 0.012, 0.059, 0.051],
      [-0.086, 0.007, 0.057, 0.049],
      [0.006, 0, 0.055, 0.051],
    ]);
    oval(shin, rubber, -0.015, -0.03, 0, 0.081, 0.033, 0.05);
    tube(shin, gold, 0.0028, [
      [-0.334, 0, side * 0.034],
      [-0.14, 0.008, side * 0.052],
      [0, 0, side * 0.052],
    ]);
    cyl(shin, rubber, -0.364, 0, 0, 0.068, 0.042);
    oval(ankle, rubber, -0.055, -0.01, 0, 0.126, 0.05, 0.054);
    cyl(ankle, strap, -0.064, -0.009, 0, 0.035, 0.055);
    box(ankle, gold, -0.062, -0.012, side * 0.055, 0.026, 0.024, 0.008);
    // One continuous, deformable fin surface with a stiff rim and split inset.
    const blade = new T.PlaneGeometry(1, 1, 14, 16);
    const positions = blade.attributes.position,
      colour = [];
    for (let i = 0; i < positions.count; i++) {
      const v = i % 15;
      const c = new T.Color(
        v === 0 || v === 14 || v === 7
          ? 0x0a1823
          : v === 1 || v === 13
            ? 0x315155
            : 0x258581
      );
      colour.push(c.r, c.g, c.b);
    }
    blade.setAttribute("color", new T.Float32BufferAttribute(colour, 3));
    const composite = material(0xffffff);
    composite.vertexColors = true;
    for (const b of [thigh, shin, ankle, upper, fore, hand]) batch(b);
    mesh(ankle, blade, composite).frustumCulled = false;
    limbs.push({
      side,
      upper,
      fore,
      hand,
      thigh,
      shin,
      ankle,
      blade,
      positions,
    });
  }
  for (const bone of [body, chest, head]) batch(bone);
  scene.add(new T.HemisphereLight(0xf2ffff, 0x74cdd8, 1.58));
  function sun(x, y, z, c, k) {
    const l = new T.DirectionalLight(c, k);
    l.position.set(x, y, z);
    scene.add(l);
  }
  sun(-2, 4, 2, 0xffeac0, 2.3);
  sun(1, 2, -2, 0x99faff, 3.1);
  sun(4, 0.5, 2, 0xffdfce, 0.9);
  function point(o) {
    const p = o.getWorldPosition(V());
    return [p.x, -p.y];
  }
  function draw(
    t,
    phase,
    power,
    heading,
    pitch,
    turn = 0,
    breathing = t * 1.47
  ) {
    yaw.rotation.y = heading;
    body.rotation.z =
      pitch +
      0.016 * sin(phase * 2 - 0.7) * power +
      0.019 * cos(breathing - 0.25);
    body.rotation.x =
      0.075 * power * sin(phase - 0.4) + 0.25 * turn + 0.032 * sin(t * 1.48);
    chest.rotation.z =
      0.012 * cos(phase * 2) * power + 0.023 * cos(breathing - 0.42);
    chest.scale.y = 1 + 0.011 * cos(breathing);
    head.rotation.z =
      -0.37 -
      0.032 * cos(breathing - 0.57) +
      0.018 * sin(t * 0.93) -
      0.12 * (1 - power) -
      pitch * 0.46;
    head.rotation.y = -0.22 * cos(heading) + 0.3 * turn;
    for (const {
      side,
      upper,
      fore,
      hand,
      thigh,
      shin,
      ankle,
      positions,
      blade,
    } of limbs) {
      const a = phase + (side < 0 ? PI : 0),
        k = 0.05 + 0.95 * power;
      // Hip-driven flutter, with a recovery bend and a travelling wave of
      // curvature down the blade. A hovering diver draws both knees up.
      thigh.rotation.z =
        0.115 + 0.085 * (1 - power) + (0.276 * k + 0.043) * sin(a);
      thigh.rotation.y =
        side * (0.058 + 0.032 * cos(a - 1.4) + 0.094 * Math.abs(turn));
      shin.rotation.z =
        -(0.46 - 0.25 * power) +
        0.19 * k * sin(a - 1.37) -
        0.042 * k * cos(2 * a - 0.45);
      ankle.rotation.z = 0.16 + 0.18 * k * sin(a - 2.14) - 0.04 * side * turn;
      ankle.rotation.x = side * (0.34 + 0.08 * cos(a)) - 0.055 * sin(phase);
      let x = -0.105,
        y = -0.023;
      for (let j = 0; j <= 16; j++) {
        const q = j / 16,
          flex = (0.36 * q + 0.17 * q * q) * k * sin(a - 2.25 - q * 1.54);
        if (j) {
          x -= 0.024 * cos(flex);
          y -= 0.024 * sin(flex);
        }
        for (let h = 0; h <= 14; h++) {
          const v = (h - 7) / 7;
          positions.setXYZ(
            j * 15 + h,
            x + 0.024 * q * q * (1 - v * v),
            y + 0.012 * v * v + 0.005 * (h === 7),
            v * (0.05 + 0.059 * Math.pow(q, 0.66))
          );
        }
      }
      positions.needsUpdate = true;
      blade.computeVertexNormals();
      upper.rotation.z =
        (side === 1 ? -1.17 : -1.82) +
        0.12 * sin(a - 0.9) * power +
        0.079 * sin(breathing + side) +
        0.037 * sin(t * 2.26 + side * 0.7) -
        0.32 * side * turn;
      upper.rotation.y =
        -side * (0.24 + 0.12 * sin(a) * power + 0.4 * Math.abs(turn));
      fore.rotation.z =
        (side === 1 ? 1.22 : 1.52) +
        0.125 * sin(a - 1.86) * power +
        0.067 * sin(t * 1.51);
      fore.rotation.y = side * 0.22;
      hand.rotation.z =
        (side === 1 ? -0.53 : -0.24) -
        0.09 * sin(t * 1.33 + side) +
        0.082 * sin(a - 2.48) * power;
    }
    yaw.updateMatrixWorld();
    connect();
    face.update(t);
    clock.value = t;
    gl.render(scene, camera);
    return [point(mask), point(lamp), point(endRay)];
  }
  return {
    draw,
    resize(w) {
      gl.setSize(w, Math.round((w * 1.85) / 2.9), false);
    },
    dispose() {
      scene.traverse(o => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      face.dispose();
      gl.dispose();
    },
  };
}
