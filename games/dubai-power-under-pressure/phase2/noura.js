import * as T from "three";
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
    [0.162, -0.071],
    [0.161, -0.041],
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
  return (a, b, c, angle) => {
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
    shoe.rotation.y = angle - s * 0.063;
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
  const hand = group(g);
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
    digit.rotation.z = -s * 0.19;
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
  return (origin, wrist, reach, grasp) => {
    const joint = bend(origin, wrist, V(s * 0.38, -0.82, 1), 0.24, 0.264);
    shoulder.position.copy(origin);
    elbow.position.copy(joint);
    span(a, origin, joint, 0.046);
    span(b, joint, wrist, 0.033);
    hand.position.copy(wrist);
    hand.rotation.x = reach * PI * 0.5 + grasp * 1.6;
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
  jacket(torso, coat, clothMat(teal));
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
  function update(p, t, reach = 0, target = null, hold = 0, look = 0) {
    root.visible = true;
    const { x, y, z, yaw } = p.body;
    root.position.set(x, y - 0.753, z);
    root.rotation.y = yaw;
    root.updateMatrixWorld(true);
    const height = 0.753 + 0.0028 * sin(t * 3);
    hips.position.y = height;
    torso.position.set(0, height, 0);
    torso.rotation.set(
      -0.048 * p.step - 0.082 * reach,
      0.084 * p.swing,
      0.021 * p.swing
    );
    torso.updateMatrix();
    head.rotation.set(
      -0.08 - 0.23 * reach + 0.026 * sin(t * 1.7),
      look + 0.04 * cos(t * 1.2),
      0.02 * sin(t)
    );
    blink(t);
    limbs.forEach(({ s, arm, leg, ao }, i) => {
      const f = p.feet[i],
        foot = root.worldToLocal(V(f.x, f.y + 0.081, f.z)),
        hip = V(s * 0.073, height, 0);
      const knee = bend(hip, foot, V(s * 0.04, 0, -1), 0.359, 0.356);
      leg(hip, knee, foot, f.yaw - yaw);
      ao.position.copy(foot);
      ao.position.y -= 0.078;
      ao.material.opacity =
        0.56 * (i === (p.swing > 0 ? 1 : 0) ? 1 - 0.67 * p.step : 1);
      ao.position.z -= 0.044;
      const origin = V(s * 0.153, 0.344, 0).applyMatrix4(torso.matrix);
      const wrist = origin
        .clone()
        .add(
          V(
            s * 0.051,
            -0.473 + 0.052 * Math.abs(p.swing),
            -0.065 + 0.169 * s * p.swing
          )
        );
      if (s === 1) {
        if (target)
          wrist.lerp(
            root.worldToLocal(target.clone()).add(V(0, 0.02, 0.103)),
            reach
          );
        wrist.lerp(V(0.138, 1.184, -0.373), hold);
        camera.visible = hold > 0.015;
        camera.position.copy(wrist);
        camera.position.z -= 0.039;
      }
      arm(origin, wrist, s === 1 ? reach : 0, s === 1 ? hold : 0);
    });
  }
  return { root, update };
}
