// Offline model for the office staff. Coordinates are metres, facing -Z.
import * as T from "../phase2/node_modules/three/build/three.module.js";
import { lobbyRoute, poseAt, ease, mix } from "../phase2/motion.js";
const V = (...args) => new T.Vector3(...args),
  { sin, cos, PI } = Math;
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-0.8, 0.8, 1.86, -0.06, 0.1, 10);
cam.position.set(0, 0, 4);
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(320, 384);
scene.add(new T.HemisphereLight(0xfff7e9, 0xa0a6ba, 1.5));
for (const [x, y, z, color, intensity] of [
  [4, 6, 4, 0xffecd2, 2.1],
  [-3, 4, -2, 0xffd091, 3],
  [-3, 2, 3, 0xdbefff, 0.7],
]) {
  const light = new T.DirectionalLight(color, intensity);
  light.position.set(x, y, z);
  scene.add(light);
}
const sphere = new T.SphereGeometry(1, 24, 16),
  cube = new T.BoxGeometry(),
  mats = new Map();
function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
function piece(parent, color, x, y, z, w, h, d, geo = sphere) {
  if (!mats.has(color))
    mats.set(color, new T.MeshStandardMaterial({ color, roughness: 0.79 }));
  const m = new T.Mesh(geo, mats.get(color));
  parent.add(m);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  return m;
}
function section(g, col, profile, depth) {
  const mesh = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    36
  );
  return piece(g, col, 0, 0, 0, 1, 1, depth, mesh);
}
const jointGeo = new T.CylinderGeometry(0.84, 1, 1, 18);
function link(parent, color, r) {
  const m = piece(parent, color, 0, 0, 0, r, 1, r, jointGeo);
  return (a, b) => {
    const d = b.clone().sub(a);
    m.scale.y = d.length();
    m.position.copy(a).lerp(b, 0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  };
}
const navy = 0x273444,
  hair = 0x291f22,
  gold = 0xdab07c;
function colleague(kind) {
  const walker = kind === "walk",
    technician = kind === "desk",
    scarf = kind === "rose";
  const skin = walker
    ? 0xab6341
    : scarf
      ? 0xcd855b
      : technician
        ? 0xb8714d
        : 0xd49368;
  const coat = walker
    ? 0x688b8c
    : scarf
      ? 0x995e59
      : technician
        ? 0xd6b98b
        : 0x425571;
  const body = group(scene),
    torso = group(body),
    head = group(torso, 0, 0.585, -0.014);
  section(
    torso,
    coat,
    [
      [0.132, -0.075],
      [0.155, 0.014],
      [0.145, 0.156],
      [0.177, 0.35],
      [0.155, 0.403],
      [0.075, 0.44],
      [0.04, 0.445],
    ],
    0.68
  );
  piece(torso, skin, 0, 0.457, 0, 0.059, 0.083, 0.057);
  if (scarf) {
    piece(head, 0x623d42, 0, 0.004, 0.016, 0.146, 0.169, 0.15);
    piece(head, 0x865356, 0, -0.122, 0.02, 0.152, 0.088, 0.154);
    piece(torso, 0x704349, 0, 0.396, -0.005, 0.176, 0.073, 0.123).rotation.z =
      0.16;
  } else {
    piece(torso, 0xf1e5d8, 0, 0.413, 0, 0.104, 0.046, 0.095);
    for (const s of [-1, 1]) {
      piece(
        torso,
        0xf3e9d8,
        0.046 * s,
        0.392,
        -0.085,
        0.052,
        0.056,
        0.014
      ).rotation.z = 0.55 * s;
      piece(
        torso,
        navy,
        0.041 * s,
        0.316,
        -0.118,
        0.009,
        0.196,
        0.007,
        cube
      ).rotation.z = -s * 0.32;
    }
    piece(torso, navy, 0, 0.207, -0.123, 0.096, 0.069, 0.01, cube);
    piece(torso, 0xf8ebd5, 0, 0.21, -0.13, 0.084, 0.049, 0.006, cube);
    piece(torso, 0x46808c, -0.02, 0.209, -0.134, 0.022, 0.03, 0.005, cube);
  }
  piece(head, skin, 0, 0, -0.024, 0.114, 0.142, 0.119);
  piece(head, skin, 0, -0.025, -0.14, 0.018, 0.025, 0.022);
  piece(head, 0x8f4639, 0, -0.072, -0.127, 0.035, 0.006, 0.007);
  if (!scarf) {
    piece(head, hair, 0, 0.033, 0.041, 0.123, 0.125, 0.112);
    piece(head, hair, 0, 0.102, -0.042, 0.128, 0.075, 0.109).rotation.z = 0.19;
    if (technician) {
      piece(head, hair, 0, 0.004, 0.079, 0.138, 0.161, 0.103);
      piece(head, hair, 0, 0.114, 0.161, 0.083, 0.08, 0.081);
      piece(head, gold, 0, 0.073, 0.144, 0.071, 0.013, 0.058);
    } else {
      piece(head, hair, 0.037, 0.128, -0.099, 0.086, 0.045, 0.063);
      piece(head, 0x3f2924, 0, -0.099, -0.032, 0.09, 0.048, 0.091);
    }
  }
  const eyes = [];
  for (const s of [-1, 1]) {
    if (!scarf)
      piece(head, skin, s * 0.111, -0.019, -0.006, 0.019, 0.037, 0.021);
    const eye = group(head, 0.05 * s, 0.006, -0.13);
    eyes.push(eye);
    piece(eye, 0xfff4ea, 0, 0, 0, 0.026, 0.018, 0.009);
    piece(eye, hair, 0, 0, -0.008, 0.013, 0.016, 0.006);
    piece(head, hair, s * 0.05, 0.04, -0.127, 0.033, 0.009, 0.008).rotation.z =
      0.14 * s;
    if (!scarf && !walker) {
      piece(
        head,
        navy,
        s * 0.05,
        0.007,
        -0.15,
        1,
        1,
        1,
        new T.TorusGeometry(0.04, 0.005, 6, 24)
      );
      piece(head, navy, s * 0.098, 0.016, -0.079, 0.009, 0.011, 0.131, cube);
    }
  }
  const limbs = [-1, 1].map((s, i) => {
    const shoulder = piece(
      torso,
      coat,
      0.164 * s,
      0.347,
      0,
      0.062,
      0.064,
      0.063
    );
    const upper = link(torso, coat, 0.058),
      lower = link(torso, coat, 0.047);
    const elbow = piece(torso, coat, 0, 0, 0, 0.05, 0.05, 0.05),
      hand = piece(torso, skin, 0, 0, 0, 0.031, 0.058, 0.038);
    const thigh = link(body, navy, 0.082),
      shin = link(body, navy, 0.062),
      knee = piece(body, navy, 0, 0, 0, 0.066, 0.068, 0.066);
    const shoe = group(body);
    piece(shoe, 0x282127, 0, -0.041, -0.04, 0.065, 0.053, 0.132);
    piece(shoe, 0x17161b, 0, -0.077, -0.04, 0.067, 0.017, 0.138);
    return (p, t, gesture, standing) => {
      const hip = V(0.081 * s, torso.position.y, 0);
      let ankle = hip.clone().add(V(0, -0.366, -0.39)),
        bend = hip.clone().add(V(0, 0.012, -0.396));
      if (p) {
        const f = p.feet[i];
        ankle = V(f.x - p.body.x, f.y + 0.093, f.z - p.body.z);
        if (standing !== null) {
          ankle.z = mix(-0.39, 0, ease(standing * 2.8));
          ankle.y = 0.093;
        }
        const unit = ankle.clone().sub(hip).normalize();
        const pole = V(s * 0.09, 0, -1);
        pole.addScaledVector(unit, -pole.dot(unit)).normalize();
        bend = hip
          .clone()
          .lerp(ankle, 0.5)
          .addScaledVector(
            pole,
            Math.sqrt(
              Math.max(0.0001, 0.384 ** 2 - hip.distanceToSquared(ankle) / 4)
            )
          );
        shoe.rotation.x = f.pitch || 0;
      }
      thigh(hip, bend);
      shin(bend, ankle);
      knee.position.copy(bend);
      shoe.position.copy(ankle);
      const a = shoulder.position;
      let u = 0.21,
        v = 1.42;
      if (p) {
        u = -0.08 + p.recorded.arms[i].upper;
        v = Math.max(0.34 + p.recorded.arms[i].lower, u + 0.23);
        if (standing !== null) {
          u = mix(0.42, u, ease(standing));
          v = mix(1.56, v, ease(standing));
        }
      } else if (technician) {
        u = 0.36 + 0.06 * sin(t * 2 + s);
        v = 1.56 + 0.06 * cos(5 * t + s);
      } else {
        u = 0.16 + 0.16 * gesture;
        v = 1.41 + gesture * (s === 1 ? 0.83 : 0.23);
      }
      const b = a.clone().add(V(0.025 * s, -0.26 * cos(u), -0.26 * sin(u)));
      const wrist = b
        .clone()
        .add(V((walker ? 0 : -0.059) * s, -0.255 * cos(v), -0.255 * sin(v)));
      upper(a, b);
      lower(b, wrist);
      elbow.position.copy(b);
      hand.position.copy(wrist).add(V(0, -0.036 * cos(v), -0.036 * sin(v)));
      hand.rotation.x = v;
    };
  });
  return {
    body,
    pose(k, mode) {
      const t = k * PI * 2,
        gesture = (1 - cos(t)) * 0.5;
      const standing = mode === "rise" ? k : null;
      const p =
        standing !== null
          ? poseAt(path, 0, 0)
          : walker || mode === "transfer"
            ? poseAt(
                path,
                mode === "turn" ? 2 : 2 + Math.floor(2 * k),
                mode === "turn" ? 0 : (2 * k) % 1
              )
            : null;
      if (mode === "turn") {
        const rest = Math.min(1, 4 * k);
        for (const f of p.feet) {
          f.z += (p.body.z - f.z) * rest;
          f.y *= 1 - rest;
          f.pitch = (f.pitch || 0) * (1 - rest);
        }
        for (const a of p.recorded.arms) {
          a.upper *= 1 - rest;
          a.lower *= 1 - rest;
        }
        p.body.y += (0.76 - p.body.y) * rest;
      }
      torso.position.y = p ? p.body.y + 0.052 : 0.435;
      body.rotation.y = p ? -PI / 2 : technician ? 0.24 : -2.03;
      if (mode === "turn")
        body.rotation.y = -PI / 2 - (PI / 2) * Math.max(0, 2 * gesture - 1);
      torso.rotation.x = p ? p.recorded.pitch - 0.05 : -0.055 + 0.045 * cos(t);
      torso.rotation.y = p ? p.recorded.shoulderYaw : 0.083 * sin(t);
      head.rotation.x = p
        ? p.recorded.nod
        : technician
          ? -0.14 + 0.07 * cos(t)
          : -0.04 + 0.085 * sin(2 * t);
      head.rotation.y = p ? 0.07 * sin(t) : 0.2 * sin(t + 0.4);
      if (standing !== null) {
        const stand = ease((k - 0.16) / 0.7);
        torso.position.y = mix(0.435, 0.83, stand);
        torso.rotation.x = -0.045 - 0.35 * sin(PI * ease(k / 0.83));
        body.rotation.y = mix(0.24, -PI / 2, ease((k - 0.42) / 0.58));
        head.rotation.y = -0.31 * sin(k * PI);
      }
      if (mode === "cold") {
        torso.rotation.x -= 0.12;
        head.rotation.x -= 0.08;
        torso.rotation.z = 0.023 * sin(4 * t);
      }
      eyes.forEach(e => (e.scale.y = k < 0.042 ? 0.12 : 1));
      limbs.forEach(l =>
        l(p, t, mode === "cold" ? 0.8 + 0.05 * sin(t * 4) : gesture, standing)
      );
    },
  };
}
const path = lobbyRoute(),
  models = Object.fromEntries(
    ["walk", "desk", "rose", "suit"].map(k => [k, colleague(k)])
  );
window.renderStaff = (kind, mode, k) => {
  for (const [id, model] of Object.entries(models))
    model.body.visible = id === kind;
  models[kind].pose(k, mode);
  renderer.render(scene, cam);
  return renderer.domElement;
};
