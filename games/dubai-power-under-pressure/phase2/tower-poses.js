// Bake the actual switchback route on the articulated rig. Dimensions here
// are metres at ~100 cutaway pixels per metre. Feet are solved before posing.
import { poseAt, stairRoute, lobbyRoute, ease, mix } from "./motion.js";
import { flightAt, run, steps } from "../tower/stairway.js";

const stairs = stairRoute(),
  floor = lobbyRoute(),
  pi = Math.PI;
export const rest = -2.32;
const profile = -pi / 2 - 0.135;
function soften(p, gain) {
  const r = p.recorded;
  for (const a of r.arms) {
    a.upper *= gain;
    a.lower *= gain;
  }
  for (const key of ["shoulderYaw", "shoulderRoll", "nod", "pitch"])
    r[key] *= gain;
  p.activity *= gain;
  p.hipRoll *= gain;
  p.hipYaw *= gain;
  p.passing *= gain;
}
// Lower the pelvis smoothly to stay inside both leg reach envelopes.
function balance(p) {
  for (const f of p.feet) {
    const cap =
      f.y + 0.081 + Math.sqrt(Math.max(0, 0.707 ** 2 - (f.z - p.body.z) ** 2));
    const soft = Math.max(0, 0.022 - Math.abs(p.body.y - cap));
    p.body.y = Math.min(p.body.y, cap) - (soft * soft) / 0.088;
  }
}
export function onStairs(k, up) {
  const step = k * steps;
  const { distance, t, yaw } = flightAt(step);
  const j = Math.min(5, Math.floor(t)),
    u = t - j;
  const p = poseAt(stairs, 16 + (j % 2), u);
  const gain = ease(t) * ease(6 - t);
  soften(p, gain);
  const d = run / 500,
    rise = up ? 0.26 : -0.26;
  const a = Math.max(0, j - 1),
    b = Math.min(j + 1, 5);
  const lift = Math.sin(pi * u) ** 2;
  const swinging = p.feet.find(f => f.stepUp);
  const support = p.feet.find(f => f !== swinging);
  // Lift before crossing a riser on ascent. Lead with the forefoot on
  // descent, keeping the supporting knee flexed until weight transfers.
  const reach = up ? ease((u - 0.12) / 0.87) : ease(u / 0.85);
  const height = up ? ease(u / 0.87) : ease((u - 0.14) / 0.86);
  const push = up ? 0.37 : 0.24;
  const roll = push * (j === 0 ? 0 : 1 - ease(u / 0.56));
  shoe(
    support,
    j * d,
    j * rise,
    -push * ease((u - 0.7) / 0.3) * (j === 5 ? 0 : 1)
  );
  shoe(
    swinging,
    mix(a, b, reach) * d,
    mix(a, b, height) * rise + 0.021 * lift,
    -roll - (up ? 0.42 : 0.29) * lift
  );
  p.body.z = -distance * d;
  // Keep bent knees through the turn rather than standing straight
  // for a single frame on the half-landing.
  const pivot = 1 - ease(Math.abs(step - 6) / 1.1);
  p.body.y =
    distance * rise +
    mix(0.781, up ? 0.671 : 0.651, gain) +
    0.024 * lift -
    0.092 * pivot +
    (up ? -0.017 : 0.018) * Math.sin(2 * pi * u) * gain;
  carriage(p, step, gain, true);
  p.lean = (up ? 1.14 : 0.36) * gain;
  p.turn = -0.37 * Math.sin(pi * yaw);
  balance(p);
  const heading = mix(rest, profile, Math.max(gain, pivot));
  return {
    p,
    yaw: mix(heading, -2 * pi - heading, yaw),
    center: distance * rise,
  };
}

// The heel and toe are the pivot points while a shoe is in contact.
// Rotation changes ankle height and advances the ankle past the toe.
function shoe(f, forward, height, pitch) {
  const pivot = pitch < 0 ? 0.171 : -0.066;
  f.pitch = pitch;
  f.z = -(forward + pivot * (1 - Math.cos(pitch)) - 0.081 * Math.sin(pitch));
  f.y = height - pivot * Math.sin(pitch) - 0.081 * (1 - Math.cos(pitch));
}

function carriage(p, phase, effort, stair = false) {
  const gait = p.recorded;
  // The forearm follows the shoulder. Both move opposite the advancing leg.
  for (const [i, arm] of gait.arms.entries()) {
    const angle = phase * pi + i * pi;
    const swing = Math.cos(angle - 0.17),
      trail = Math.cos(angle - 0.41);
    arm.upper =
      effort *
      (arm.upper * 0.42 +
        (stair ? 0.21 : 0.256) * swing -
        (stair ? 0.055 : 0.02));
    arm.lower =
      effort *
      (arm.lower * 0.37 +
        (stair ? 0.2 : 0.236) * trail +
        (stair ? 0.36 : 0.12));
  }
  gait.shoulderYaw =
    effort * (0.72 * gait.shoulderYaw - 0.075 * Math.cos(pi * phase - 0.19));
  gait.shoulderRoll += effort * 0.021 * Math.sin(pi * phase);
  gait.pitch =
    effort * (0.62 * gait.pitch - 0.023 * Math.sin(2 * pi * phase) - 0.026);
  gait.nod += effort * 0.026 * Math.sin(2 * pi * phase - 0.43);
  p.hipRoll *= 1.2;
  p.hipYaw += 0.043 * effort * Math.cos(pi * phase);
}

export function onFloor(mode, k) {
  const launch = mode === "launch",
    finish = mode === "closeL" || mode === "closeR";
  const phase = launch ? 0 : finish ? (mode === "closeL" ? 1 : 0) : 2 * k;
  const j = Math.floor(phase),
    u = phase - j;
  const p = poseAt(floor, 2 + (j % 2), u);
  const rear = p.feet[j % 2],
    front = p.feet[1 - (j % 2)];
  const span = 0.615;
  const effort = launch ? ease(k) : finish ? ease(1 - k) : 1;
  const swing = Math.sin(pi * u);
  const forward = span * (u - 0.5);
  // Use the measured forward swing with a rolling heel strike at each end.
  // In double support the forward and trailing ankles have distinct pitches.
  const recordedStep = 0.50268;
  const swingPosition = (span * (p.body.z - rear.z)) / recordedStep;
  const toe =
    0.27 * (1 - ease(u / 0.54)) +
    0.47 * Math.sin(pi * Math.min(1, u / 0.61)) ** 2;
  const heel = 0.19 * ease((u - 0.59) / 0.31);
  shoe(
    front,
    -forward,
    0,
    0.19 * (1 - ease(u / 0.18)) - 0.27 * ease((u - 0.73) / 0.27)
  );
  shoe(rear, swingPosition, 0.036 * swing * swing, heel - toe);
  p.body.z = 0;
  // Accelerate around the load-bearing ankle. On the last stride bring the
  // trailing foot alongside instead of cutting the cyclic walk at an arbitrary pose.
  if (launch || finish) {
    const t = launch ? k : 1 - k;
    const travel = span * 0.5 * t * t;
    const free = launch ? front : rear;
    const anchor = launch ? rear : front;
    const lift = Math.sin(pi * t) ** 2;
    shoe(
      anchor,
      launch ? -travel : travel,
      0,
      (launch ? -0.27 : 0.19) * ease((t - 0.71) / 0.29)
    );
    shoe(
      free,
      (launch ? 1 : -1) * (span * ease(t) - travel),
      0.045 * lift,
      launch
        ? 0.19 * ease((t - 0.55) / 0.42) - 0.23 * lift
        : -0.27 * ease(t) - 0.23 * lift
    );
    anchor.clearance = 0;
    free.clearance = lift;
    soften(p, effort);
  }
  p.body.y = mix(
    0.781,
    0.731 + 0.04 * swing * swing + 0.44 * p.recorded.height,
    effort
  );
  carriage(p, phase, effort);
  if (launch) p.recorded.pitch -= 0.093 * Math.sin(pi * k);
  if (finish) p.recorded.pitch += 0.038 * Math.sin(pi * k);
  balance(p);
  return { p, yaw: mix(rest, profile, effort) };
}
