// Offline character rig. +X along the trail, +Y vertical, +Z towards the lens.
// World units are metres. The near/far boots use the same terrain as the game.
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { poseAt, frameTime, fork } from "../hikers.js";
const { PI, sin, cos, atan2, acos, hypot, min, max } = Math;
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-3.2, 3.2, 2.06, -0.34, 0.1, 35);
cam.position.set(0, 1.18, 12);
cam.lookAt(0, 0, 0);
const renderer = new T.WebGLRenderer({
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(96 * 4 * 2, 144 * 2);
scene.add(new T.HemisphereLight(0xd5e8ff, 0xf3b990, 1.18));
for (const [x, y, z, col, n] of [
  [5, 4, -3, 0xffd696, 4.4],
  [-3, 2, -5, 0xb8dafb, 1.8],
  [4, 3, 5, 0xffede4, 1.36],
]) {
  const sun = new T.DirectionalLight(col, n);
  sun.position.set(x, y, z);
  scene.add(sun);
}
const ball = new T.SphereGeometry(1, 16, 12),
  box = new RoundedBoxGeometry(2, 2, 2, 2, 0.32),
  paints = new Map();
function group(p, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
function shape(p, c, x, y, z, w, h, d, geo = ball) {
  if (!paints.has(c))
    paints.set(
      c,
      new T.MeshStandardMaterial({
        color: c,
        roughness: 0.81,
        side: T.DoubleSide,
      })
    );
  const m = new T.Mesh(geo, paints.get(c));
  p.add(m);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  return m;
}
// Elliptical sections with uneven cloth ridges crossing each seam.
function cloth(g, c, rows, wrinkle = 0.002) {
  const pos = [],
    ids = [],
    sides = 22;
  rows.forEach(([y, w, d = w, x = 0], i) => {
    for (let j = 0; j < sides; j++) {
      const a = (2 * PI * j) / sides,
        rr = i === 0 || i === rows.length - 1 ? 0 : wrinkle;
      const fold = rr * (sin(5 * a + 2 * i) + 0.6 * sin(a * 9 - i * 0.6));
      pos.push(
        x + (w + fold) * cos(a),
        y + rr * 1.65 * sin(2 * a + i * 0.8),
        (d + fold) * sin(a)
      );
      if (!i) continue;
      const l = i * sides + j,
        r = i * sides + ((j + 1) % sides);
      ids.push(l - sides, l, r, r, r - sides, l - sides);
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(ids);
  geo.computeVertexNormals();
  return shape(g, c, 0, 0, 0, 1, 1, 1, geo);
}
function cord(g, c, pts, r) {
  const path = new T.CatmullRomCurve3(pts.map(v => new T.Vector3(...v)));
  shape(g, c, 0, 0, 0, 1, 1, 1, new T.TubeGeometry(path, 12, r, 6, false));
}
const web = 0x202328,
  metal = 0xb6a582,
  hair = 0x291c18,
  boot = 0x574137,
  sole = 0x201e21;
function make(i) {
  const color = [0xc83f20, 0x067b77, 0xf3a51e, 0x224e98][i],
    skin = [0xb8744e, 0xd99062, 0x995533, 0xbb734b][i],
    trouser = [0x262933, 0x202c39, 0x303139, 0x253249][i],
    pack = [0x413a34, 0x283339, 0x534435, 0x42382e][i];
  const root = group(scene, (i - 1.5) * 1.6),
    torso = group(root);
  const body = group(torso);
  body.scale.z = [1.02, 0.88, 1.07, 0.97][i];
  cloth(
    body,
    color,
    [
      [-0.1, 0, 0],
      [-0.093, 0.139, 0.192],
      [-0.056, 0.151, 0.197],
      [-0.03, 0.146, 0.196],
      [0.036, 0.155, 0.194],
      [0.067, 0.144, 0.188],
      [0.13, 0.132, 0.162],
      [0.16, 0.14, 0.17],
      [0.191, 0.131, 0.168],
      [0.28, 0.143, 0.178],
      [0.396, 0.154, 0.213],
      [0.45, 0.148, 0.215],
      [0.49, 0.121, 0.219],
      [0.52, 0.097, 0.17],
      [0.535, 0.074, 0.079],
    ],
    0.005
  );
  cloth(body, web, [
    [0.055, 0.151, 0.198],
    [0.105, 0.149, 0.19],
  ]);
  shape(body, web, 0.14, 0.08, 0, 0.024, 0.037, 0.055, box);
  cord(
    body,
    web,
    [
      [0.14, -0.095, 0],
      [0.146, 0.11, 0],
      [0.14, 0.25, 0],
      [0.155, 0.39, 0],
      [0.112, 0.51, 0],
    ],
    0.008
  );
  // Storm collar, folded hood, suspended expedition pack with equipment loops.
  shape(body, color, -0.103, 0.492, 0, 0.129, 0.089, 0.183);
  shape(body, web, -0.034, 0.525, 0, 0.106, 0.052, 0.134);
  shape(body, skin, 0.023, 0.54, 0, 0.063, 0.12, 0.069);
  const bag = group(body, -0.231, 0.284);
  bag.rotation.z = 0.068;
  shape(bag, pack, 0, 0, 0, 0.123, 0.249, 0.173, box);
  shape(bag, web, -0.014, -0.145, 0, 0.127, 0.078, 0.177, box);
  shape(bag, pack, -0.023, 0.194, 0, 0.131, 0.071, 0.174, box);
  shape(bag, pack, -0.096, -0.002, 0, 0.069, 0.142, 0.141, box);
  for (const s of [-1, 1]) {
    cord(
      body,
      web,
      [
        [-0.209, 0.422, s * 0.117],
        [-0.036, 0.523, s * 0.142],
        [0.093, 0.472, s * 0.153],
        [0.121, 0.357, s * 0.136],
        [0.089, 0.204, s * 0.14],
        [-0.146, 0.066, s * 0.172],
      ],
      0.026
    );
    shape(body, metal, 0.113, 0.402, s * 0.155, 0.023, 0.015, 0.022, box);
    shape(bag, 0x6e7978, -0.002, -0.031, s * 0.181, 0.043, 0.107, 0.034, box);
    shape(bag, web, -0.002, 0.08, s * 0.181, 0.032, 0.017, 0.029, box);
    shape(bag, pack, 0, -0.085, s * 0.18, 0.079, 0.079, 0.053, box);
    for (const y of [0.13, -0.115])
      shape(bag, web, -0.03, y, s * 0.18, 0.125, 0.012, 0.012, box);
  }
  shape(body, web, 0.156, 0.347, 0, 0.008, 0.014, 0.158, box);
  const head = group(torso, 0.043, 0.53);
  shape(head, skin, 0.016, 0.129, 0, 0.108, 0.135, 0.096);
  shape(head, skin, 0.052, 0.078, 0, 0.073, 0.073, 0.079);
  shape(head, skin, 0.12, 0.104, 0, 0.026, 0.021, 0.017);
  if (i === 1) {
    shape(head, 0x142235, -0.053, 0.156, 0, 0.102, 0.143, 0.115);
    shape(head, 0x142235, -0.045, 0.036, 0, 0.121, 0.095, 0.113);
    shape(head, 0x15283c, -0.004, 0.012, 0, 0.139, 0.068, 0.148);
    shape(head, 0x18283d, 0.021, 0.224, 0, 0.106, 0.058, 0.104);
  } else {
    shape(head, hair, -0.035, 0.151, 0, 0.089, 0.109, 0.099);
    shape(
      head,
      i === 3 ? 0x432a1f : hair,
      0.071,
      0.049,
      0,
      0.062,
      0.051,
      0.079
    );
    if (i === 3) {
      shape(head, hair, 0, 0.219, 0, 0.119, 0.066, 0.101);
      for (let j = 0; j < 33; j++)
        shape(
          head,
          hair,
          0.003 + 0.081 * cos(2.1 * j),
          0.22 + 0.036 * sin(j * 3.37),
          0.076 * sin(2.1 * j),
          0.041,
          0.039,
          0.039
        );
    } else {
      const cap = i === 2 ? 0x182941 : 0xa44321;
      shape(head, cap, 0, 0.201, 0, 0.128, 0.097, 0.114);
      shape(head, cap, 0.112, 0.196, 0, 0.094, 0.012, 0.108).rotation.z = -0.09;
    }
  }
  for (const s of [-1, 1]) {
    if (i !== 1)
      shape(head, skin, -0.012, 0.113, s * 0.095, 0.021, 0.034, 0.014);
    shape(head, hair, 0.103, 0.132, s * 0.042, 0.013, 0.008, 0.013);
    shape(head, hair, 0.102, 0.15, s * 0.044, 0.011, 0.007, 0.027);
  }
  const limbs = [-1, 1].map(s => {
    const thigh = group(root),
      shin = group(root),
      foot = group(root);
    cloth(
      thigh,
      trouser,
      [
        [-0.49, 0],
        [-0.463, 0.071],
        [-0.4, 0.079],
        [-0.37, 0.087],
        [-0.34, 0.081],
        [-0.29, 0.094],
        [-0.187, 0.104],
        [-0.072, 0.113],
        [0.02, 0.112],
        [0.065, 0.075],
        [0.077, 0],
      ],
      0.004
    );
    shape(thigh, trouser, 0, -0.235, s * 0.083, 0.078, 0.085, 0.029, box);
    shape(thigh, web, 0, -0.184, s * 0.109, 0.071, 0.009, 0.007, box);
    cloth(
      shin,
      trouser,
      [
        [-0.44, 0.055],
        [-0.4, 0.071],
        [-0.365, 0.067],
        [-0.337, 0.073],
        [-0.306, 0.068],
        [-0.268, 0.077],
        [-0.21, 0.078],
        [-0.137, 0.087],
        [-0.09, 0.081],
        [-0.06, 0.079],
        [0.006, 0.078],
        [0.05, 0.056],
        [0.057, 0],
      ],
      0.004
    );
    shape(foot, boot, 0, 0.008, 0, 0.077, 0.08, 0.069, box);
    shape(foot, boot, 0.051, -0.027, 0, 0.133, 0.054, 0.069);
    shape(foot, sole, 0.055, -0.071, 0, 0.134, 0.018, 0.069, box);
    shape(foot, 0x292523, 0.149, -0.044, 0, 0.043, 0.023, 0.065);
    for (let j = 0; j < 3; j++)
      shape(
        foot,
        0xa27e49,
        0.062 + j * 0.017,
        0.04 - j * 0.014,
        0,
        0.007,
        0.007,
        0.057,
        box
      );
    const arm = group(torso),
      fore = group(arm, 0.002, -0.317, 0);
    cloth(
      arm,
      color,
      [
        [-0.378, 0],
        [-0.348, 0.067],
        [-0.301, 0.077],
        [-0.274, 0.072],
        [-0.253, 0.079],
        [-0.17, 0.078],
        [-0.06, 0.092],
        [0.008, 0.089],
        [0.05, 0.067],
        [0.08, 0],
      ],
      0.004
    );
    cloth(
      fore,
      color,
      [
        [-0.292, 0.047],
        [-0.26, 0.057],
        [-0.23, 0.054],
        [-0.204, 0.064],
        [-0.166, 0.061],
        [-0.125, 0.071],
        [-0.066, 0.076],
        [-0.024, 0.075],
        [0.015, 0.069],
        [0.045, 0.05],
        [0.047, 0],
      ],
      0.004
    );
    shape(fore, web, 0, -0.286, 0, 0.05, 0.021, 0.054, box);
    shape(fore, skin, 0.004, -0.359, 0, 0.05, 0.075, 0.036, box);
    shape(fore, skin, 0.046, -0.341, -s * 0.021, 0.018, 0.039, 0.019);
    return { thigh, shin, foot, arm, fore };
  });
  return t => {
    const p = poseAt(t, i),
      { pelvisX: x, pelvisY, phase, turn, pace, slope } = p,
      y = -pelvisY,
      weight = sin(phase * PI),
      sway = sin(2 * PI * phase - 0.58),
      rest = 1 - pace,
      breathe = sin(2.8 * t + i * 0.9),
      stop = turn * rest;
    const lookBack = rest * (t > 6 && t < 12 ? 1 : 0);
    torso.position.set(x, y + 0.004 * breathe, 0.023 * pace * cos(phase * PI));
    torso.rotation.order = "ZXY";
    torso.rotation.z = -(
      0.038 +
      (0.119 - 0.26 * slope + 0.014 * sway) * pace +
      0.014 * breathe * rest
    );
    torso.rotation.y =
      -0.18 - 0.69 * stop - 0.108 * weight * pace - 0.21 * lookBack;
    head.rotation.y =
      -0.12 - 0.28 * stop - 0.31 * lookBack + 0.12 * sin(0.9 * t + i) * rest;
    head.rotation.z = 0.064 + 0.055 * breathe * rest + 0.021 * sway;
    limbs.forEach(({ thigh, shin, foot, arm, fore }, j) => {
      const { ax, ay, angle, side: s } = p.feet[j],
        hx = x - s * 0.037 * weight * pace - s * 0.045 * stop,
        hz = s * 0.098,
        dy = -ay - y,
        dx = ax - hx;
      const knee = acos(min(0.999, hypot(dx, dy) / 0.884)),
        theta = atan2(dx, -dy) + knee;
      thigh.position.set(hx, y, hz);
      thigh.rotation.z = theta;
      shin.position.set(hx + 0.442 * sin(theta), y - 0.442 * cos(theta), hz);
      shin.rotation.z = theta - 2 * knee;
      foot.position.set(ax, -ay, hz);
      foot.rotation.z = -angle * pace + max(-0.1, min(0.16, -angle)) * rest;
      foot.rotation.y = -stop * 0.35 - s * 0.085;
      arm.position.set(0, 0.44, s * (i === 1 ? 0.197 : 0.224));
      arm.rotation.x = -s * (0.09 + 0.06 * pace);
      arm.rotation.z =
        s * 0.52 * sin(phase * PI - 0.13) * pace -
        0.25 * pace -
        0.1 +
        rest * 0.037 * breathe;
      fore.rotation.z =
        0.23 + pace * (0.62 - 0.22 * slope + s * 0.125 * sin(phase * PI - 0.6));
      if (s === 1 && i === 0) {
        arm.rotation.x -= 0.65 * stop;
        arm.rotation.z += 1.56 * stop;
        fore.rotation.z += 1.46 * stop;
      }
      if (s === 1 && i === 3) {
        fore.rotation.z += rest * 1.74;
        arm.rotation.z += 0.18 * rest;
      }
      if (i === 1) {
        fore.rotation.z += 1.81 * rest;
        arm.rotation.z += 0.12 * rest;
      }
      if (i === 2) {
        fore.rotation.z += 0.39 * rest;
        arm.rotation.z -= 0.19 * rest;
      }
    });
  };
}
const people = [0, 1, 2, 3].map(make);
export function render(n) {
  for (const move of people) move(frameTime(n));
  renderer.render(scene, cam);
  return renderer.domElement;
}
