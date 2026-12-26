// Bake the actual switchback route on the articulated rig. Dimensions here
// are metres at ~100 cutaway pixels per metre. Feet are solved before posing.
import { poseAt, stairRoute, lobbyRoute, ease, mix } from "./motion.js";
import { flightAt, run, steps } from "../tower/stairway.js";

const stairs = stairRoute(),
  floor = lobbyRoute(),
  pi = Math.PI;
export const rest = -2.32;
const profile = -pi / 2 - 0.05;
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
  const reach = up ? ease((u - 0.19) / 0.79) : ease(u / 0.79);
  const height = up ? ease(u / 0.77) : ease((u - 0.24) / 0.76);
  support.z = -j * d;
  support.y = j * rise;
  swinging.z = -mix(a, b, reach) * d;
  swinging.y = mix(a, b, height) * rise + (up ? 0.063 : 0.062) * lift;
  swinging.pitch = -(up ? 0.31 : 0.27) * lift;
  p.body.z = -distance * d;
  // Keep bent knees through the turn rather than standing straight
  // for a single frame on the half-landing.
  const pivot = 1 - ease(Math.abs(step - 6) / 1.1);
  p.body.y =
    distance * rise + mix(0.781, 0.645, gain) + 0.012 * lift - 0.077 * pivot;
  p.lean = (up ? 0.91 : 0.29) * gain;
  p.turn = -0.37 * Math.sin(pi * yaw);
  balance(p);
  const heading = mix(rest, profile, gain);
  return {
    p,
    yaw: mix(heading, -2 * pi - heading, yaw),
    center: distance * rise,
  };
}

export function onFloor(k, gain) {
  const step = 2 * k;
  const p = poseAt(floor, 2 + Math.floor(step), step % 1);
  for (const f of p.feet) {
    f.z = mix(p.body.z, f.z, gain);
    f.y *= gain;
    f.pitch = (f.pitch || 0) * gain;
  }
  p.body.y = mix(0.781, p.body.y, gain * gain);
  soften(p, gain);
  balance(p);
  return { p, yaw: mix(rest, profile, gain) };
}
