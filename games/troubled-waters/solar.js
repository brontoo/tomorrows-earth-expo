import { combine, blades } from "./marine.js";
// All service-platform coordinates are in metres, facing the channel (+Z).
import * as T from "three";
import {
  V,
  PI,
  clamp,
  mix,
  cos,
  sin,
  group,
  mesh,
  box,
  blob,
  rod,
  tube,
  bake,
  shadow,
  span,
  texture,
} from "./world.js";
import { outfit, portrait, clothMat, trousers } from "./character.js";
import { makeArm } from "./kayak.js";

const brass = 0xefad44,
  ink = 0x0d3039,
  cream = 0xf5efd5,
  jade = 0x157673,
  seal = 0x243439;
const alloy = new T.MeshStandardMaterial({
  color: 0xd0d9d6,
  metalness: 0.36,
  roughness: 0.29,
});
const gold = new T.MeshStandardMaterial({
  color: brass,
  metalness: 0.22,
  roughness: 0.38,
});
const ring = (g, c, x, y, z, r, d) =>
  mesh(g, new T.TorusGeometry(r, d, 12, 48), c, x, y, z);
const disc = (g, c, x, y, z, r, len, n = 32) =>
  rod(g, c, V(x, y, z - len / 2), V(x, y, z + len / 2), r, r, n);
const ease = (t, from = 0, to = 1) => {
  const x = clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
};
export function ringSpanner(g) {
  const a = group(g);
  ring(a, alloy, 0, 0, 0, 0.076, 0.015);
  ring(a, seal, 0, 0, 0.009, 0.066, 0.005);
  box(a, alloy, 0.189, 0, 0, 0.246, 0.044, 0.027, 0.012);
  box(a, brass, 0.287, 0, 0, 0.158, 0.04, 0.032, 0.014);
  for (let j = -3; j <= 3; j++)
    box(a, ink, 0.29 + j * 0.017, 0, 0.016, 0.004, 0.024, 0.002);
  for (let x of [0.212, 0.358])
    box(a, seal, x, 0, 0, 0.012, 0.043, 0.033, 0.005);
  ring(a, alloy, 0.372, 0, 0, 0.013, 0.005);
  bake(a);
  return a;
}
export const pivot = V(0.015, 1.174, 0.613);
export const angleFor = (turn) => 0.526 - 1.0472 * turn;
export const pointOnTool = (turn, r) =>
  V(r * cos(angleFor(turn)), r * sin(angleFor(turn)), 0).add(pivot);

// A single timeline drives the rocker, hand targets, compression fitting and wrench.
// The wrist stays attached to the handle even when the player pauses half a turn.
export function servicePose(n, phase, turn, time = 0) {
  const reach =
    n === 1 || n === 4
      ? ease(phase, 0, 0.21) * (1 - ease(phase, 0.3, 0.46))
      : 0;
  const switched = ease(phase, 0.19, 0.27);
  const power = n === 0 ? 1 : n === 1 ? 1 - switched : n === 4 ? switched : 0;
  const run = n === 4 ? ease(phase, 0.28, 0.63) : 0;
  const press = n < 2 ? 0 : n === 2 ? ease(phase, 0.65, 0.92) : 1;
  const fit =
    n < 2
      ? 0
      : n === 2
        ? ease(phase, 0.02, 0.64)
        : n === 3
          ? 1 - ease(phase, 0.17, 0.96)
          : n === 4
            ? 0
            : 1;
  // Do not swivel the ring until it has cleared the nut.
  const align =
    n === 2
      ? ease(phase, 0.02, 0.36)
      : n === 3
        ? 1 - ease(phase, 0.53, 0.96)
        : fit;
  const toolAngle = mix(0.2, angleFor(turn), align);
  const tool = pivot.clone();
  tool.z += 0.071 * (1 - press);
  const rest = V(0.112, 1.018, 0.905);
  const approach = align;
  tool.x = mix(rest.x, tool.x, approach);
  tool.y = mix(rest.y, tool.y, approach);
  tool.z = mix(
    rest.z,
    tool.z,
    n === 2
      ? ease(phase, 0.35, 0.65)
      : n === 3
        ? 1 - ease(phase, 0.06, 0.48)
        : fit,
  );
  const left = V(0.282 * cos(toolAngle), 0.282 * sin(toolAngle), 0).add(tool);
  const right = V(0.489, 0.96, 0.46).lerp(
    V(0.268, 1.354 + 0.038 * (1 - 2 * power), 0.442),
    reach,
  );
  right.x -= 0.039 * sin(PI * reach);
  const torso = new T.Quaternion().setFromEuler(
    new T.Euler(
      -0.095 - 0.235 * fit - 0.05 * turn * fit + 0.009 * sin(2.8 * time),
      1.88 - 0.26 * reach,
      0.042 * fit,
      "YXZ",
    ),
  );
  const hip = V(0.606, 0.993, 0.672);
  const arms = [left, right].map((hand, i) => {
    const s = i ? 1 : -1;
    const shoulder = V(0.129 * s, 0.359, -0.013)
      .applyQuaternion(torso)
      .add(hip);
    const axis = hand.clone().sub(shoulder),
      length = axis.length();
    axis.normalize();
    const pole = V(0.65, -1, -s * 0.65);
    pole.addScaledVector(axis, -axis.dot(pole)).normalize();
    const d = (length * length + 0.216 ** 2 - 0.259 ** 2) / (2 * length);
    const elbow = shoulder
      .clone()
      .addScaledVector(axis, d)
      .addScaledVector(pole, Math.sqrt(Math.max(0, 0.216 ** 2 - d * d)));
    return { hand, shoulder, elbow };
  });
  return { arms, hip, torso, tool, toolAngle, reach, fit, press, power, run };
}

function technician(parent) {
  const figure = group(parent),
    legs = group(figure, 0.606, 0.2, 0.672),
    torso = group(figure);
  legs.rotation.y = 1.88;
  const sleeve = clothMat(0xb1c4b1, 0.049, 0.058, 0.36),
    skin = clothMat(0xc87d4a, 0.039, 0.018, 0.45);
  outfit(torso, sleeve);
  const { head, blink } = portrait(torso);
  blob(legs, clothMat(0x252f42), 0, 0.759, 0.011, 0.132, 0.093, 0.085, 3);
  const arms = [-1, 1].map((s) => {
    const shift = s === 1 ? 0.026 : 0;
    const foot = V(s * (0.088 + shift * 1.7), 0.082, 0.008 + shift * 4);
    trousers(
      legs,
      s,
      V(s * 0.064, 0.77, 0.01),
      V(s * (0.081 + shift), 0.435, -0.024 + shift * 2),
      foot,
      true,
    );
    shadow(legs, foot.x, foot.z - 0.04, 0.27, 0.46, 0.7, 0.002);
    return makeArm(figure, figure, s, skin, sleeve);
  });
  const tool = ringSpanner(figure);
  return (pose, t) => {
    torso.position.copy(pose.hip);
    torso.quaternion.copy(pose.torso);
    blink(t);
    head.rotation.set(
      -0.27 + 0.085 * pose.fit + 0.13 * pose.reach,
      -0.22 + 0.045 * sin(t * 0.94),
      -0.025,
    );
    tool.position.copy(pose.tool);
    tool.rotation.z = pose.toolAngle;
    arms.forEach(({ a, b, c, d, grip }, i) => {
      const { shoulder, elbow, hand } = pose.arms[i];
      span(a, shoulder, elbow, 0.042);
      span(b, elbow, hand, 0.034);
      c.position.copy(elbow);
      d.position.copy(shoulder);
      grip.position.copy(hand);
      grip.rotation.set(
        i ? 0.16 : 0,
        i ? -0.87 : 0,
        i ? 0.25 : pose.toolAngle,
        "ZXY",
      );
    });
  };
}

function instrument(g) {
  const d = group(g, -0.355, 1.245, 0.396);
  disc(d, ink, 0, 0, 0, 0.154, 0.068);
  ring(d, alloy, 0, 0, 0.04, 0.14, 0.014);
  const face = texture(512, 512, (c) => {
    c.fillStyle = "#fff2ce";
    c.fillRect(0, 0, 512, 512);
    c.translate(256, 256);
    c.lineWidth = 30;
    for (const [i, j, color] of [
      [0.78, 1.17, "#cc4b31"],
      [1.18, 1.57, "#e0ac58"],
      [1.58, 2.23, "#148574"],
    ]) {
      c.beginPath();
      c.arc(0, 0, 194, PI * i, PI * j);
      c.strokeStyle = color;
      c.stroke();
    }
    for (let i = 0; i <= 24; i++) {
      const a = PI * (0.78 + (1.44 * i) / 24);
      c.save();
      c.rotate(a);
      c.fillStyle = "#153633";
      c.fillRect(145, -3, i % 4 ? 16 : 32, 6);
      c.restore();
    }
    c.textAlign = "center";
    c.fillStyle = "#143733";
    c.font = "bold 35px sans-serif";
    c.fillText("FLOW", 0, 99);
  });
  mesh(
    d,
    new T.CircleGeometry(0.133, 64),
    new T.MeshBasicMaterial({ map: face }),
    0,
    0,
    0.04,
  );
  const needle = group(d, 0, 0, 0.046);
  box(needle, 0xa02c18, 0.047, 0, 0, 0.139, 0.009, 0.005, 0.002);
  disc(d, ink, 0, 0, 0.054, 0.017, 0.009);
  return (run) => (needle.rotation.z = PI * (1.19 - run * 1.09));
}
function waterReturn(g) {
  const outlet = group(g, -0.57, 0.72, 0.694);
  const jet = group(outlet);
  const film = new T.MeshStandardMaterial({
    color: 0x9cedeb,
    transparent: true,
    opacity: 0.66,
    roughness: 0.13,
    depthWrite: false,
  });
  const path = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    path.push([0, -0.695 * t * t, 0.398 * t]);
  }
  tube(jet, film, path, 0.037);
  const beads = [];
  for (let j = 0; j < 17; j++)
    beads.push(
      blob(jet, j % 3 ? 0xc6faf8 : 0x85dad7, 0, 0, 0, 0.008, 0.023, 0.009),
    );
  const foam = group(g, -0.57, 0.034, 1.092);
  for (let i = 0; i < 3; i++)
    ring(
      foam,
      new T.MeshBasicMaterial({
        color: 0xe7fffb,
        transparent: true,
        depthWrite: false,
      }),
      0,
      0,
      0,
      1,
      0.02,
    ).rotation.x = -PI / 2;
  const leak = group(g, 0.015, 1.11, 0.568);
  for (let i = 0; i < 4; i++)
    blob(leak, 0x8accdf, 0, 0, 0, 0.011, 0.021, 0.011);
  return (pose, time) => {
    leak.visible = pose.power > 0.5 && pose.press < 0.1;
    if (leak.visible)
      leak.children.forEach((m, i) => {
        const t = (i / 4 + time * 0.95) % 1;
        m.position.set(-0.035 * t, -1.074 * t * t, 0.039 * t);
      });
    jet.visible = pose.run > 0.01;
    foam.visible = pose.run > 0.56;
    if (!jet.visible) return;
    jet.scale.set(0.5 + pose.run * 0.5, pose.run, Math.sqrt(pose.run));
    beads.forEach((m, j) => {
      const t = (time * 2.6 + j * 0.157) % 1;
      m.position.set(
        cos(5 * j) * 0.034,
        -0.695 * t * t,
        0.398 * t + 0.032 * sin(j * 7),
      );
      m.rotation.x = -Math.atan2(0.398, 1.39 * t);
    });
    foam.children.forEach((o, i) => {
      const f = (i / 3 + time * 0.9) % 1;
      o.scale.setScalar(0.05 + f * 0.31);
      o.material.opacity = 0.82 * (1 - f);
    });
  };
}
function cabinet(g) {
  const fixed = group(g);
  // A narrow access deck leaves the return pipe clear of the planks.
  for (let i = 0; i < 7; i++) {
    box(
      fixed,
      [0xae7950, 0xc48d5e, 0xbf8454][i % 3],
      0.654,
      0.155,
      0.048 + i * 0.171,
      0.945,
      0.09,
      0.165,
      0.008,
    );
    for (const x of [0.24, 1.064])
      blob(fixed, seal, x, 0.201, 0.048 + i * 0.171, 0.009, 0.004, 0.009);
  }
  for (const x of [-0.63, 0.23, 1.033])
    for (const z of [0.045, 1]) {
      if (x < 0 && z > 0.3) continue;
      rod(fixed, 0x644433, V(x, -0.26, z), V(x, 0.291, z), 0.055);
      rod(fixed, alloy, V(x, 0.209, z), V(x, 0.243, z), 0.059);
    }
  for (const x of [-0.638, 0.22])
    rod(fixed, ink, V(x, 0.03, 0.08), V(x, 1.696, 0.08), 0.043);
  box(fixed, ink, -0.195, 0.972, 0.133, 1.13, 0.98, 0.42, 0.069);
  box(fixed, jade, -0.195, 1.015, 0.167, 1.098, 0.898, 0.401, 0.051);
  box(fixed, cream, -0.182, 1.101, 0.357, 1.04, 0.672, 0.075, 0.042);
  const panel = group(fixed, -0.31, 1.681, 0.04);
  panel.rotation.x = 0.31;
  box(panel, alloy, 0, 0, 0, 1.45, 0.064, 0.885, 0.016);
  box(panel, ink, 0, -0.034, 0, 1.37, 0.042, 0.814);
  const cells = new T.MeshStandardMaterial({
    color: 0x1d4166,
    roughness: 0.25,
    metalness: 0.12,
  });
  for (let i = -3; i <= 3; i++)
    for (let j = -1; j <= 1; j++) {
      box(panel, cells, i * 0.2, 0.037, j * 0.276, 0.193, 0.012, 0.268);
      for (let k of [-1, 1])
        box(
          panel,
          0x5882a2,
          i * 0.2 + k * 0.042,
          0.044,
          j * 0.276,
          0.002,
          0.002,
          0.268,
        );
    }
  for (const x of [-0.642, 0.279])
    for (const y of [0.82, 1.4]) {
      disc(fixed, alloy, x, y, 0.402, 0.014, 0.011, 6);
      box(fixed, ink, x, y, 0.408, 0.015, 0.002, 0.002);
    }
  for (let i = 0; i < 6; i++)
    box(
      fixed,
      seal,
      -0.608,
      0.982 - 0.022 * i,
      0.397,
      0.09,
      0.007,
      0.01,
      0.002,
    );
  tube(
    fixed,
    alloy,
    [
      [-0.58, -0.2, 0.218],
      [-0.58, 0.35, 0.218],
      [-0.58, 0.53, 0.17],
    ],
    0.068,
  );
  tube(
    fixed,
    jade,
    [
      [-0.571, 0.719, 0.29],
      [-0.571, 0.72, 0.413],
      [-0.571, 0.72, 0.694],
    ],
    0.081,
  );
  disc(fixed, ink, -0.57, 0.72, 0.675, 0.091, 0.059);
  disc(fixed, 0x031b20, -0.57, 0.72, 0.706, 0.06, 0.006);
  ring(fixed, alloy, -0.57, 0.72, 0.707, 0.073, 0.009);
  const label = texture(512, 100, (c) => {
    c.fillStyle = "#113637";
    c.fillRect(0, 0, 512, 100);
    c.font = "bold 45px sans-serif";
    c.fillStyle = "#fff2d5";
    c.textAlign = "center";
    c.fillText("AD   /   SF – 01", 256, 66);
  });
  mesh(
    fixed,
    new T.PlaneGeometry(0.406, 0.079),
    new T.MeshBasicMaterial({ map: label }),
    -0.237,
    0.899,
    0.396,
  );
  box(fixed, ink, 0.268, 1.354, 0.404, 0.118, 0.155, 0.032, 0.018);
  const rocker = box(
    g,
    0xd24b26,
    0.268,
    1.354,
    0.428,
    0.086,
    0.118,
    0.043,
    0.016,
  );
  box(rocker, cream, 0, 0.029, 0.022, 0.005, 0.021, 0.002);
  ring(rocker, cream, 0, -0.027, 0.022, 0.012, 0.003);
  disc(fixed, ink, 0.104, 1.367, 0.402, 0.035, 0.019);
  const lamp = disc(
    g,
    new T.MeshBasicMaterial(),
    0.104,
    1.367,
    0.415,
    0.025,
    0.022,
  );
  const sleeve = group(g, pivot.x, pivot.y, 0);
  disc(fixed, ink, pivot.x, pivot.y, 0.431, 0.121, 0.077);
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5;
    disc(
      fixed,
      alloy,
      pivot.x + 0.099 * cos(a),
      pivot.y + 0.099 * sin(a),
      0.473,
      0.011,
      0.015,
      6,
    );
  }
  disc(fixed, alloy, pivot.x, pivot.y, 0.552, 0.063, 0.172);
  for (let j = 0; j < 6; j++)
    ring(fixed, seal, pivot.x, pivot.y, 0.525 + 0.011 * j, 0.065, 0.003);
  disc(sleeve, jade, 0, 0, 0.538, 0.079, 0.103);
  ring(sleeve, gold, 0, 0, 0.495, 0.077, 0.009);
  const nut = group(sleeve, 0, 0, 0.613);
  disc(nut, gold, 0, 0, 0, 0.068, 0.068, 6);
  disc(nut, ink, 0, 0, 0.034, 0.041, 0.004);
  ring(nut, alloy, 0, 0, 0.036, 0.035, 0.004);
  box(nut, cream, 0, 0.051, 0.035, 0.009, 0.017, 0.004);
  const gauge = instrument(g),
    water = waterReturn(g);
  combine(fixed);
  fixed.traverse((o) => {
    if (o.isMesh) {
      o.receiveShadow = true;
      o.castShadow = true;
    }
  });
  return (pose, turn, t) => {
    rocker.rotation.x = mix(-0.39, 0.39, pose.power);
    sleeve.position.z = 0.071 * (1 - pose.press);
    nut.rotation.z = angleFor(turn);
    lamp.material.color.set(
      pose.run > 0.1 ? 0x4fff99 : pose.power > 0.5 ? 0xff4929 : 0x2e4547,
    );
    gauge(pose.run);
    water(pose, t);
  };
}
export function solarStation(g, hull) {
  const idle = servicePose(0, 1, 0),
    fixed = servicePose(4, 1, 1);
  const animate = cabinet(g);
  const close = group(g);
  // Share the existing hull geometry and materials with the moored kayak.
  const kayak = hull.clone();
  close.add(kayak);
  kayak.rotation.y = -PI / 2;
  kayak.position.set(0.9, 0, 1.642);
  const paddle = group(kayak, 0.328, 0.276, 0.035);
  paddle.rotation.set(0.19, PI / 2, 0);
  blades(paddle);
  tube(
    close,
    0xc19158,
    [
      [0.23, 0.249, 1.0],
      [0.03, 0.197, 1.164],
      [-0.41, 0.234, 1.546],
      [-0.576, 0.249, 1.64],
    ],
    0.012,
  );
  for (let j = 0; j < 3; j++)
    ring(close, 0xc19158, 0.23, 0.231 + 0.017 * j, 1, 0.059, 0.01).rotation.x =
      -PI / 2;
  const actor = technician(close);
  return (field, t, active, reduced) => {
    close.visible = active;
    const pose =
      field.step < 1
        ? idle
        : field.step > 1
          ? fixed
          : servicePose(field.hits.length, field.motion, field.turn, t);
    animate(pose, field.turn, t);
    if (active) {
      kayak.position.y = reduced ? 0 : 0.008 * sin(t * 2.14);
      kayak.rotation.z = reduced ? 0 : 0.012 * cos(t * 2.7);
      actor(pose, t);
    }
  };
}
