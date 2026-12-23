import { tide } from "./foam.js";
import {
  portrait,
  finish,
  cuff,
  clothMat,
  outfit,
  trousers,
} from "./character.js";
import * as T from "three";
import {
  V,
  PI,
  TAU,
  min,
  max,
  clamp,
  sin,
  cos,
  abs,
  sqrt,
  exp,
  mix,
  smooth,
  group,
  blob,
  box,
  mesh,
  rod,
  tube,
  span,
  bake,
  shadow,
} from "./world.js";
import { buildHull, blades, TIP } from "./marine.js";
export function craft(scene) {
  const boat = group(scene),
    deck = group(boat),
    hull = buildHull(boat),
    skin = clothMat(0xc87d4a, 0.039, 0.018, 0.45),
    sleeve = clothMat(0xb1c4b1, 0.049, 0.058, 0.36);
  blob(deck, 0x253044, 0, 0.347, 0.038, 0.114, 0.068, 0.081, 3);
  for (let s of [-1, 1]) {
    // Heel support and traction ribs follow the slope of each shoe.
    const support = group(deck, 0.089 * s, 0.312, -0.764);
    support.rotation.x = 1.055;
    box(support, 0x244040, 0, 0, 0, 0.121, 0.024, 0.146, 0.011);
    for (let j = -2; j <= 2; j++)
      box(support, 0x34605a, 0, 0.014, j * 0.023, 0.111, 0.006, 0.008, 0.002);
    box(deck, 0xd77913, s * 0.089, 0.266, -0.805, 0.112, 0.076, 0.058, 0.012);
    trousers(
      deck,
      s,
      V(0.068 * s, 0.36, 0.044),
      V(0.113 * s, 0.455, -0.324),
      V(0.089 * s, 0.339, -0.678),
    );
  }
  bake(deck);
  const torso = group(boat, 0, 0.35, 0.013);
  outfit(torso, sleeve);
  const { head, blink } = portrait(torso);
  let paddle = group(boat);
  blades(paddle);
  let arms = [];
  for (let s of [-1, 1]) {
    arms.push(makeArm(boat, paddle, s, skin, sleeve));
  }
  const ao =
    typeof document === "undefined"
      ? new T.Group()
      : shadow(scene, 0, 0, 1.58, 5.1, 0.76, 0.016);

  const heave = { x: 0, v: 0 },
    roll = { x: 0, v: 0 },
    pitch = { x: 0, v: 0 };
  function damp(s, target, dt, hz) {
    let f = hz * 2 * PI;
    s.v += (f * f * (target - s.x) - 1.5 * f * s.v) * dt;
    s.x += s.v * dt;
    return s.x;
  }
  let phase = 0,
    weight = 0,
    rhythm = 0,
    command = 1,
    trim = 0,
    lean = 0;
  const driveState = { push: 0, yaw: 0, wet: 0 };
  const reset = () => {
    phase = weight = rhythm = trim = lean = 0;
    command = 1;
    for (const v of [heave, pitch, roll]) v.x = v.v = 0;
    for (const a of arms) {
      a.ready = a.inWater = false;
      a.drips = [];
      a.next = 0;
    }
  };
  boat.rotation.order = "YXZ";
  function pose(
    t,
    dt,
    drive,
    steer,
    fx,
    quiet,
    speed = 0,
    rate = 0,
    acceleration = 0,
  ) {
    const input = max(abs(drive), abs(steer));
    const effort = input < 0.04 ? 0 : min(1, 0.47 + 0.53 * input);
    weight = mix(weight, effort, smooth(effort ? 9 : 5.4, dt));
    rhythm = mix(rhythm, effort, smooth(4.8, dt));
    trim = mix(trim, steer, smooth(5.7, dt));
    if (weight > 0.006) phase = (phase + dt * (2.66 + 1.06 * rhythm)) % TAU;
    else phase = sin(phase) < 0 ? PI : 0;
    // Sharpen the catch, keep the blade vertical through the pull, then lift.
    const cycle = sin(phase),
      cross = cos(phase);
    const stroke = (cycle + 0.14 * cycle * (1 - cycle * cycle)) * weight;
    const aim =
      abs(drive) > 0.06 ? Math.sign(drive) : -Math.tanh(cycle * 4) * trim;
    if (input > 0) command = mix(command, aim, smooth(14, dt));
    const bias = 1 - 0.25 * trim * cycle * Math.sign(command || 1);
    const tilt = 0.8 * stroke * clamp(bias, 0.87, 1.05);
    const twist = 0.633 * weight * cross * command;
    const pull = weight * cycle * cross * command;
    paddle.position.set(
      0.038 * stroke,
      0.55 + weight * (0.147 + 0.041 * cos(2 * phase)),
      -0.355 + 0.074 * weight - 0.079 * pull,
    );
    paddle.rotation.order = "YXZ";
    paddle.rotation.set(0.065 * weight * cross, twist, -tilt);
    torso.rotation.order = "YXZ";
    torso.rotation.set(
      -0.072 - 0.059 * weight - 0.031 * pull,
      0.655 * twist,
      -0.061 * stroke - 0.028 * trim,
    );
    lean = mix(lean, steer, smooth(4, dt));
    blink(t);
    head.rotation.z = 0.024 * sin(t * 0.85) - 0.025 * stroke;
    head.rotation.y =
      -0.48 * torso.rotation.y -
      0.265 * lean +
      0.084 * sin(0.77 * t) +
      0.119 * sin(0.48 * t);
    head.rotation.x = 0.042 * sin(2 * t) + 0.032;
    // Sample the wave at the bow, stern and beam. Positive pitch lifts the bow.
    const p = boat.position,
      dx = -sin(boat.rotation.y),
      dz = -cos(boat.rotation.y);
    const wave = (front, side) =>
      tide(p.x + front * dx - side * dz, p.z + front * dz + side * dx, t);
    const bow = wave(1.14, 0),
      rear = wave(-1.14, 0),
      right = wave(0, 0.31),
      left = wave(0, -0.31);
    p.y = damp(
      heave,
      (bow + rear + left + right) * 0.25 +
        0.0035 * speed * speed -
        0.004 * abs(stroke),
      dt,
      1.43,
    );
    boat.rotation.z = damp(
      roll,
      clamp(
        (right - left) * 0.89 - 0.038 * stroke + 0.026 * rate * speed,
        -0.084,
        0.084,
      ),
      dt,
      1.72,
    );
    boat.rotation.x = damp(
      pitch,
      clamp(
        (bow - rear) * 0.43 + 0.0044 * acceleration + 0.0027 * speed,
        -0.033,
        0.033,
      ),
      dt,
      1.35,
    );
    ao.position.x = p.x;
    ao.position.z = p.z;
    ao.rotation.y = boat.rotation.y;
    ao.position.y = wave(0, 0) + 0.014;
    let load = 0,
      force = 0,
      moment = 0;
    for (let arm of arms) {
      const { s, a, b, c, d, hand, elbow, tip } = arm;
      let shoulder = V(
        s * 0.129,
        0.359 + 0.009 * max(0, -s * stroke),
        -0.013 - 0.009 * s * twist,
      )
        .applyQuaternion(torso.quaternion)
        .add(torso.position);
      hand
        .set(s * 0.307, 0, 0)
        .applyQuaternion(paddle.quaternion)
        .add(paddle.position);
      // Two-bone solve in boat space. The pole faces out and down on both sides.
      let axis = hand.clone().sub(shoulder),
        length = axis.length();
      axis.normalize();
      let pole = V(s * 0.78, -1, 0.44);
      pole.addScaledVector(axis, -axis.dot(pole)).normalize();
      let midpoint = (length * length + 0.216 ** 2 - 0.259 ** 2) / (2 * length);
      elbow
        .copy(shoulder)
        .addScaledVector(axis, midpoint)
        .addScaledVector(pole, sqrt(max(0.0001, 0.216 ** 2 - midpoint ** 2)));
      d.position.copy(shoulder);
      c.position.copy(elbow);
      span(a, shoulder, elbow, 0.042);
      span(b, elbow, hand, 0.034);

      // Keep each hand centred on the shaft and let the knuckles roll slightly
      // with the wrist as the top hand crosses the shoulder.
      arm.grip.rotation.x = 0.2 * stroke * s + 0.12 * twist;
      const local = V(s * TIP, 0, 0)
        .applyQuaternion(paddle.quaternion)
        .add(paddle.position);
      tip.copy(local).applyQuaternion(boat.quaternion).add(p);
      const dy = tip.y - tide(tip.x, tip.z, t),
        wet = dy < 0;
      const v = arm.ready
        ? tip
            .clone()
            .sub(arm.previous)
            .multiplyScalar(1 / max(dt, 0.000001))
        : V();
      const backSpeed = arm.ready
        ? (local.z - arm.local.z) / max(dt, 0.000001)
        : 0;
      const sub = clamp(-dy / 0.161, 0, 1);
      if (arm.ready && wet !== arm.inWater && !quiet) {
        // Interpolate the instant of crossing between simulation samples.
        const old =
          arm.previous.y - tide(arm.previous.x, arm.previous.z, t - dt);
        const f = clamp(old / (old - dy || 1), 0, 1);
        const contact = arm.previous.clone().lerp(tip, f);
        contact.y = tide(contact.x, contact.z, t - dt * (1 - f));
        fx.splash(
          contact,
          clamp(0.45 + 0.29 * abs(v.y), 0.49, 1.14) * (wet ? 1 : 0.8),
          v,
          !wet,
        );
        if (!wet)
          arm.drips = [0.042, 0.102, 0.16, 0.233, 0.318].map((d) => t + d);
        else arm.drips.length = 0;
      }
      if (wet && t > arm.next && !quiet) {
        const base = V(s * 0.68, 0, 0)
          .applyQuaternion(paddle.quaternion)
          .add(paddle.position)
          .applyQuaternion(boat.quaternion)
          .add(p);
        const line = tip
          .clone()
          .lerp(base, clamp(-dy / (base.y - tip.y), 0, 1));
        fx.ripple?.(line.x, line.z, 0.46 + 0.17 * sub, 0.81);
        arm.next = t + 0.112;
      }
      if (!wet && !quiet && arm.drips.length && t >= arm.drips[0]) {
        arm.drips.shift();
        const q = tip.clone().lerp(
          V(s * 0.91, -0.049, 0)
            .applyQuaternion(paddle.quaternion)
            .add(paddle.position)
            .applyQuaternion(boat.quaternion)
            .add(p),
          0.06 + 0.12 * (4 - arm.drips.length),
        );
        const launch = v.clone().multiplyScalar(0.45);
        launch.y = clamp(v.y * 0.22, -0.4, 0.48);
        fx.droplet?.(q, launch, 0.0045 + 0.0006 * arm.drips.length, true);
      }
      if (sub > 0) {
        // Longitudinal reaction opposes the immersed blade's motion relative to the water.
        const slip = backSpeed - speed;
        const push = sub * clamp(slip / 1.92, -1.25, 1.25);
        force += push;
        moment -= s * push;
      }
      arm.ready = true;
      arm.inWater = wet;
      arm.previous.copy(tip);
      arm.local.copy(local);
      load += sub;
    }
    driveState.push = force;
    driveState.yaw = moment;
    driveState.wet = load;
    return load;
  }
  return { boat, hull, pose, arms, torso, head, paddle, driveState, reset, ao };
}

// The service platform and kayak share the same sleeves, hands and grip dimensions.
export function makeArm(boat, paddle, s, skin, sleeve) {
  // One grip frame for each hand. Knuckles curl around the shaft, and the
  // opposed thumb wraps onto its lower face.
  const grip = group(paddle, s * 0.307, 0, 0);
  blob(grip, skin, 0, 0.004, 0.012, 0.035, 0.026, 0.023, 3);
  for (let i = 0; i < 4; i++) {
    let x = s * (-0.022 + i * 0.0145);
    let k = 1 - 0.081 * Math.abs(i - 1);
    tube(
      grip,
      skin,
      [
        [x, 0.009, 0.019],
        [x, 0.021, 0.004],
        [x, 0.018, -0.008],
        [x, 0.009, -0.017],
        [x, -0.008 * k, -0.017],
      ],
      0.0078 * k,
    );
    blob(grip, skin, x, -0.008 * k, -0.017, 0.0077 * k, 0.008, 0.007, 2);
  }
  tube(
    grip,
    skin,
    [
      [-s * 0.019, 0.005, 0.021],
      [-s * 0.027, -0.011, 0.01],
      [-s * 0.022, -0.017, -0.003],
      [-s * 0.01, -0.017, -0.009],
    ],
    0.01,
  );
  let hand = V(),
    elbow = V(),
    a = rod(boat, sleeve, V(), V(0, 1, 0), 0.042, 0.03, 16),
    b = rod(boat, sleeve, V(), V(0, 1, 0), 0.034, 0.023, 16),
    c = blob(boat, sleeve, 0, 0, 0, 0.034, 0.033, 0.034, 2),
    d = blob(boat, sleeve, 0, 0, 0, 0.042, 0.042, 0.042, 3);
  cuff(a, sleeve, false);
  cuff(b, sleeve, true, skin);
  return {
    s,
    a,
    b,
    c,
    d,
    hand,
    elbow,
    grip,
    tip: V(),
    inWater: false,
    previous: V(),
    local: V(),
    drips: [],
    ready: false,
    next: 0,
  };
}
