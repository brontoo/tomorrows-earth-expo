import * as T from "three";
import { mix, ease } from "./motion.js";
import {
  group,
  V,
  mesh,
  mat,
  rod,
  span,
  box,
  blob,
  shadow,
  cyl,
  tube,
  PI,
  sin,
  cos,
} from "../../troubled-waters/world.js";
import {
  trousers,
  clothMat,
  cuff,
  portrait,
} from "../../troubled-waters/character.js";
const navy = 0x1b3141,
  teal = 0x105056,
  gold = 0xee9a2b;
function jacket(g, canvas, trim) {
  const contour = [
    [0.165, -0.052],
    [0.165, -0.036],
    [0.151, 0.045],
    [0.116, 0.139],
    [0.126, 0.205],
    [0.15, 0.286],
    [0.161, 0.365],
    [0.149, 0.391],
    [0.098, 0.41],
    [0.062, 0.431],
  ];
  const geo = new T.LatheGeometry(
    contour.map(([x, y]) => new T.Vector2(x, y)),
    44
  );
  const coat = mesh(g, geo, canvas);
  coat.scale.z = 0.682;
  // Bias the lower panels forward to leave room for the thigh as it
  // comes up. Only the portion below the belt follows the leg.
  const position = geo.attributes.position,
    original = position.array.slice();
  function hem(s, knee) {
    const flex = Math.min(1, Math.max(0, -knee.z / 0.3));
    for (let i = 0; i < position.count; i++) {
      const x = original[i * 3],
        y = original[i * 3 + 1],
        z = original[i * 3 + 2];
      if (x * s < -0.00001 || y > 0.086 || z >= 0) continue;
      const weight = Math.max(0, (0.084 - y) / 0.136);
      const lateral = Math.sin(Math.min(Math.PI / 2, Math.abs(x) * 15));
      position.setZ(
        i,
        z - weight * (0.014 + flex * 0.078 * lateral) * Math.min(1, -z * 14)
      );
    }
    position.needsUpdate = true;
  }
  const yoke = mesh(
    g,
    new T.LatheGeometry(
      contour.slice(6).map(([x, y]) => new T.Vector2(x + 0.002, y)),
      44
    ),
    trim
  );
  yoke.scale.z = 0.687;
  const belt = cyl(g, navy, 0, 0.122, 0, 0.126, 0.126, 0.044, 40);
  belt.scale.z = 0.73;
  box(g, navy, 0, 0.12, -0.092, 0.069, 0.05, 0.012, 0.005);
  box(g, teal, -0.118, 0.086, 0.073, 0.114, 0.092, 0.052, 0.015);
  box(g, navy, -0.118, 0.087, 0.099, 0.099, 0.074, 0.008, 0.007);
  box(g, gold, -0.15, 0.096, 0.106, 0.008, 0.031, 0.007, 0.003);
  tube(
    g,
    0xb79874,
    contour.slice(0, 9).map(([x, y]) => [0, y, -x * 0.69]),
    0.003
  );
  box(g, gold, 0, 0.325, -0.114, 0.009, 0.036, 0.008, 0.003);
  // Tailored seams, belt loops and piping follow the jacket profile.
  for (const side of [-1, 1]) {
    tube(
      g,
      0xd4b68d,
      contour.slice(0, 7).map(([r, y]) => [side * r * 0.56, y, 0.575 * r]),
      0.0015
    );
    box(
      g,
      0x2b4652,
      side * 0.064,
      0.121,
      0.08,
      0.016,
      0.058,
      0.009,
      0.003
    ).rotation.y = side * 0.31;
  }
  for (const [r, y, tint] of [[0.162, 0.365, 0xe3b977]]) {
    tube(
      g,
      tint,
      Array.from({ length: 25 }, (_, j) => [
        r * 1.008 * sin((j * PI) / 12),
        y,
        r * 0.694 * cos((j * PI) / 12),
      ]),
      0.002
    );
  }
  for (const s of [-1, 1]) {
    const pocket = group(g, s * 0.081, 0.286, -0.089);
    pocket.rotation.y = -s * 0.36;
    box(pocket, canvas, 0, 0, 0, 0.085, 0.099, 0.012, 0.006);
    box(pocket, 0xe1caa2, 0, 0.033, -0.008, 0.089, 0.025, 0.01, 0.004);
    const flap = box(
      g,
      canvas,
      s * 0.084,
      0.008,
      -0.082,
      0.084,
      0.067,
      0.014,
      0.007
    );
    flap.rotation.y = -s * 0.5;
    if (s < 0) {
      box(pocket, teal, 0, -0.003, -0.02, 0.061, 0.076, 0.01, 0.003);
      box(pocket, gold, 0, 0.035, -0.023, 0.012, 0.022, 0.007);
    }
  }
  return hem;
}
function leg(parent, s) {
  // Split the shared standing garment at its existing seam rings into rigid segments.
  const rest = group(parent),
    upper = group(parent),
    lower = group(parent);
  const hip = V(0, 0, 0),
    knee = V(0, -0.359, 0),
    ankle = V(0, -0.715, 0);
  trousers(rest, s, hip, knee, ankle, true);
  const parts = rest.children.slice(),
    shoe = parts.pop();
  if (!shoe.isGroup || parts.length !== 13)
    throw Error("Unexpected garment topology");
  for (const [i, p] of parts.entries()) {
    if (i < 10) upper.add(p);
    else {
      lower.add(p);
      p.position.y += 0.359;
    }
  }
  parent.add(shoe);
  return (a, b, c, angle, pitch) => {
    upper.position.copy(a);
    lower.position.copy(b);
    shoe.position.copy(c);
    for (const [joint, u, v, len] of [
      [upper, a, b, 0.359],
      [lower, b, c, 0.356],
    ]) {
      const diff = v.clone().sub(u);
      joint.scale.y = diff.length() / len;
      joint.quaternion.setFromUnitVectors(V(0, -1, 0), diff.normalize());
    }
    shoe.rotation.set(pitch, angle - s * 0.063, 0, "YXZ");
  };
}
function bend(a, b, pole, l1, l2) {
  const d = b.clone().sub(a),
    len = Math.max(0.001, d.length());
  d.normalize();
  pole.addScaledVector(d, -pole.dot(d)).normalize();
  const t = (l1 * l1 - l2 * l2 + len * len) / (2 * len);
  return a
    .clone()
    .addScaledVector(d, t)
    .addScaledVector(pole, Math.sqrt(Math.max(0, l1 * l1 - t * t)));
}
function arm(g, s, coat, skin) {
  const a = rod(g, coat, V(), V(0, 1, 0), 0.045),
    b = rod(g, coat, V(), V(0, 1, 0), 0.034);
  cuff(a, coat, false);
  cuff(b, coat, true, skin);
  b.children
    .slice(1)
    .forEach((p, i) => (p.material = mat(i === 1 ? gold : teal)));
  const elbow = blob(g, coat, 0, 0, 0, 0.033, 0.036, 0.035, 2);
  const shoulder = blob(g, coat, 0, 0, 0, 0.048, 0.048, 0.048, 2);
  const hand = group(g),
    fingers = [];
  blob(hand, skin, 0, -0.033, 0, 0.022, 0.048, 0.034, 3);
  for (let i = 0; i < 4; i++) {
    const digit = group(hand, 0, -0.061, -0.021 + 0.014 * i);
    blob(
      digit,
      skin,
      0,
      -0.022,
      0,
      0.008,
      0.029 - (i === 3 ? 0.008 : 0),
      0.008,
      2
    );
    fingers.push(digit);
  }
  blob(
    hand,
    skin,
    -s * 0.009,
    -0.024,
    -0.029,
    0.012,
    0.031,
    0.013,
    2
  ).rotation.x = 0.56;
  return (origin, wrist, reach, grasp, pendulum) => {
    const joint = bend(origin, wrist, V(s * 0.38, -0.82, 1), 0.24, 0.264);
    shoulder.position.copy(origin);
    elbow.position.copy(joint);
    span(a, origin, joint, 0.046);
    span(b, joint, wrist, 0.033);
    hand.position.copy(wrist);
    hand.rotation.set(
      pendulum * (1 - reach) * (1 - grasp) + reach * PI * 0.5 + grasp * 1.48,
      0,
      -s * 0.062 * (1 - reach),
      "XYZ"
    );
    fingers.forEach((digit, i) => {
      const bend = mix(0.24 + i * 0.084, i === 0 ? 0 : 1.04 + 0.1 * i, reach);
      digit.rotation.z = -s * mix(bend, 1.12, grasp);
    });
  };
}
function cameraProp(g) {
  const p = group(g);
  box(p, teal, 0, 0.015, 0, 0.048, 0.142, 0.052, 0.014);
  box(p, navy, 0, 0.116, 0, 0.173, 0.114, 0.087, 0.018);
  box(p, teal, 0, 0.116, 0.04, 0.16, 0.105, 0.017, 0.007);
  box(
    p,
    new T.MeshBasicMaterial({ color: 0x68e7ce }),
    0,
    0.116,
    0.049,
    0.133,
    0.079,
    0.003
  );
  for (let j = 0; j < 4; j++)
    box(
      p,
      navy,
      -0.048 + j * 0.031,
      0.116,
      0.052,
      0.018,
      0.019 + j * 0.008,
      0.002
    );
  for (let i = 0; i < 3; i++)
    cyl(
      p,
      i === 1 ? gold : navy,
      0,
      0.116,
      -0.05 - i * 0.022,
      0.039,
      0.039,
      0.024,
      30
    ).rotation.x = PI / 2;
  return p;
}
export function investigator(scene) {
  const root = group(scene),
    torso = group(root),
    coat = clothMat(0xffe6bf, 0.05, 0.055, 0.27),
    skin = clothMat(0xc78151);
  const hem = jacket(torso, coat, clothMat(teal));
  const { head, blink } = portrait(torso);
  blob(root, navy, 0, 0.745, 0, 0.133, 0.091, 0.086, 3);
  const hips = root.children.at(-1),
    camera = cameraProp(root);
  const limbs = [-1, 1].map(s => ({
    s,
    leg: leg(root, s),
    arm: arm(root, s, coat, skin),
    ao: shadow(root, 0, 0, 0.3, 0.47, 0.58),
  }));
  root.traverse(m => {
    if (m.isMesh && !m.material.transparent) m.castShadow = true;
  });
  let lastTime = 0,
    gaze = 0,
    lead = 0;
  function update(p, t, reach = 0, target = null, hold = 0, look = 0) {
    root.visible = true;
    const { x, y, z, yaw } = p.body;
    root.position.set(x, y - 0.753, z);
    root.rotation.y = yaw;
    root.updateMatrixWorld(true);
    // Attention leads a turn. Dampen changes of focus across interaction
    // boundaries and steady the head while the shoulders counter-rotate.
    const dt = Math.max(0, t - lastTime);
    lastTime = t;
    gaze = mix(gaze, look + 0.69 * p.turn, 1 - Math.exp(-dt * 10));
    lead = mix(lead, 0.26 * p.turn, 1 - Math.exp(-dt * 8));
    const gait = p.recorded;
    const breath = sin(2.28 * t + 0.24 * sin(t * 0.75));
    const idle = (1 - p.activity) * (1 - reach) * (1 - hold);
    const shift = 0.011 * idle * sin(t * 1.29);
    const height = 0.753 + 0.0016 * breath * idle;
    hips.position.set(shift, height, 0);
    hips.rotation.set(0, p.hipYaw, p.hipRoll, "YXZ");
    torso.position.copy(hips.position);
    torso.rotation.set(
      gait.pitch -
        0.058 * p.activity -
        0.104 * reach -
        0.091 * p.lean +
        0.006 * breath,
      lead + gait.shoulderYaw + 0.043 * reach + 0.014 * idle * sin(t * 1.17),
      gait.shoulderRoll - 0.014 * reach - 0.63 * shift,
      "YXZ"
    );
    torso.updateMatrix();
    head.rotation.set(
      gait.nod -
        0.062 -
        0.22 * reach -
        0.097 * p.lean -
        0.48 * torso.rotation.x +
        0.017 * sin(t * 1.71),
      gaze - 0.8 * torso.rotation.y + 0.022 * idle * cos(t * 1.23),
      -0.69 * torso.rotation.z + 0.012 * sin(t)
    );
    blink(t);
    limbs.forEach(({ s, arm, leg, ao }, i) => {
      const f = p.feet[i],
        foot = root.worldToLocal(V(f.x, f.y + 0.081, f.z)),
        hip = V(s * 0.073, 0, 0)
          .applyQuaternion(hips.quaternion)
          .add(hips.position);
      const knee = bend(hip, foot, V(s * 0.04, 0, -1), 0.359, 0.356);
      leg(hip, knee, foot, f.yaw - yaw, f.pitch || 0);
      hem(s, knee);
      ao.position.copy(foot);
      ao.position.y -= 0.078;
      ao.material.opacity =
        0.56 * (1 - (f.clearance || 0) * (f.stepUp ? 1 : 0.72));
      ao.position.z -= 0.044;
      const origin = V(s * 0.153, 0.344, 0).applyMatrix4(torso.matrix);
      // Keep the recorded arm asymmetry and elbow timing. Reconstruct
      // the wrist on Noura's bone lengths before applying hand targets.
      const armPose = gait.arms[i];
      const upper = -0.156 + armPose.upper + 0.014 * breath;
      const lower = Math.max(
        upper + 0.155,
        0.245 + armPose.lower + 0.1 * p.lean + 0.014 * breath
      );
      const wrist = origin
        .clone()
        .add(
          V(
            s * (0.051 + 0.012 * p.activity - 0.026 * armPose.upper),
            -0.238 * cos(upper) - 0.259 * cos(lower),
            -0.238 * sin(upper) - 0.259 * sin(lower)
          )
        );
      if (s === 1) {
        if (target)
          wrist.lerp(
            root.worldToLocal(target.clone()).add(V(0, -0.021, 0.111)),
            reach
          );
        wrist.y += 0.047 * Math.sin(PI * reach);
        const clip = V(0.141, 0.726, 0.105).applyAxisAngle(
          V(0, 1, 0),
          torso.rotation.y
        );
        const grip = clip.clone().add(V(0, 0, 0.039));
        const pickup = ease(hold / 0.3),
          lift = ease((hold - 0.3) / 0.7);
        wrist.lerp(grip, pickup);
        wrist.lerp(V(0.112, 1.184, -0.373), lift);
        wrist.x += 0.118 * sin(PI * lift) + 0.058 * sin(PI * pickup);
        wrist.y += 0.067 * sin(PI * lift);
        camera.scale.setScalar(0.81 + 0.19 * lift);
        camera.position.copy(clip);
        if (hold > 0.3) {
          camera.position.copy(wrist);
          camera.position.z -= 0.039;
        }
        camera.rotation.set(
          -0.18 * sin(PI * lift),
          torso.rotation.y * (1 - lift),
          0
        );
      }
      arm(
        origin,
        wrist,
        s === 1 ? reach : 0,
        s === 1 ? ease(hold / 0.32) : 0,
        0.63 * lower + 0.085 * s * p.passing
      );
    });
  }
  return { root, update };
}
