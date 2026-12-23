import { walk, stairs } from "./gait-data.js";
// World units are metres. Alternate support feet at each step, with double
// support at both ends. Every tread gets a contact point on its horizontal face.
export const clamp = (x, l = 0, h = 1) => Math.min(h, Math.max(l, x));
export const ease = x => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};
export const mix = (a, b, t) => a + (b - a) * t;
const path = (x, z, yaw = 0, y = 0) => ({ x, z, y, yaw });
export const start = path(-0.9, 5.25);
export const dock = path(-0.9, 1.5);
export const roomStart = path(-1.75, 3.35);
export const panel = path(2.02, 2.13);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const between = (a, b, t) =>
  path(
    mix(a.x, b.x, t),
    mix(a.z, b.z, t),
    mix(a.yaw, b.yaw, t),
    mix(a.y, b.y, t)
  );
const direction = (a, b) => Math.atan2(a.x - b.x, a.z - b.z);

// Place footprints along the route. Take a shorter opening and closing
// step, and round inside corners so there is no stop to rotate in place.
export function route(...points) {
  const first = points[0],
    last = points.at(-1);
  const yaw = direction(first, points[1]);
  const r = [{ ...first, duration: 0, firstSide: yaw < first.yaw ? 1 : -1 }];
  if (Math.abs(yaw - first.yaw) > 0.02)
    r.push({
      ...between(first, points[1], 0.128 / distance(first, points[1])),
      yaw: mix(first.yaw, yaw, 0.65),
      duration: 0.45,
    });
  function line(end, heading, finish) {
    const a = r.at(-1),
      d = distance(a, end);
    const open = r.length <= 2;
    const n = Math.max(
      1,
      Math.ceil(d / 0.545 + (open ? 0.24 : 0) + (finish ? 0.25 : 0))
    );
    const weights = Array.from({ length: n }, (_, i) =>
      i === 0 && open ? 0.74 : i === n - 1 && finish ? 0.72 : 1
    );
    const total = weights.reduce((a, b) => a + b);
    let pos = 0;
    for (const [j, w] of weights.entries()) {
      const u = between(a, end, (pos += w) / total);
      u.yaw = heading;
      u.duration =
        open && j === 0
          ? 0.531
          : finish && j === n - 1
            ? 0.505
            : 0.477 + 0.012 * Math.sin(r.length * 2.1);
      r.push(u);
    }
  }
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      c = points[i + 1];
    const heading = direction(a, b);
    if (!c) {
      const turn = Math.abs(b.yaw - heading) > 0.02;
      line(turn ? between(b, a, 0.145 / distance(a, b)) : b, heading, true);
      if (turn)
        r.push({ ...b, yaw: mix(heading, b.yaw, 0.59), duration: 0.359 });
      break;
    }
    const radius = Math.min(0.83, distance(a, b) * 0.4, distance(b, c) * 0.47);
    const entry = between(b, a, radius / distance(a, b)),
      exit = between(b, c, radius / distance(b, c));
    line(entry, heading, false);
    for (const t of [0.31, 0.69, 1]) {
      const p = between(entry, b, t),
        q = between(b, exit, t);
      r.push({ ...between(p, q, t), yaw: direction(p, q), duration: 0.466 });
    }
  }
  r.push({ ...last, duration: 0.396 });
  return r;
}
export const lobbyRoute = () => route(start, dock);
export function stairRoute() {
  const r = route(dock, path(2.3, 1.5), path(2.3, -0.982));
  r.pop(); // Step straight onto the first tread.
  for (let i = 1; i <= 20; i++)
    r.push({
      ...path(2.3, -0.982 - i * 0.3, 0, i * 0.17),
      duration: 0.517 + 0.012 * Math.cos(i * 1.54) + (i === 1 ? 0.046 : 0),
    });
  for (let i = 1; i <= 7; i++)
    r.push({
      ...path(2.3, -6.982 - 0.465 * i, 0, 3.4),
      duration: i === 1 ? 0.512 : 0.475,
    });
  r.push({ ...r.at(-1), duration: 0.396 });
  return r;
}
export const roomRoute = () => route(roomStart, path(2.02, 3.35), panel);
export function turnAtPanel() {
  const r = Array.from({ length: 4 }, (_, i) => ({
    ...panel,
    yaw: i * 0.775,
    duration: i === 1 ? 0.36 : 0.305,
  }));
  for (let i = 1; i <= 3; i++)
    r.push({
      ...path(panel.x - 0.182 * i, panel.z + 0.246 * i, 2.33 + i * 0.253),
      duration: 0.39,
    });
  r.push({ ...r.at(-1), duration: 0.36 });
  return r;
}

// Interpolate the centre of mass through successive double-support poses.
// One velocity at each contact, including when the cadence changes.
const duration = p => p?.duration ?? 0.418;
function centre(r, j) {
  const a = r[Math.max(0, j - 1)],
    b = r[j],
    p = between(a, b, 0.5);
  const stride = clamp(distance(a, b) / 0.52),
    stair = clamp((b.y - a.y) / 0.17);
  p.y += 0.782 - 0.047 * stride * stride - 0.085 * stair;
  p.stride = stride;
  p.stair = stair;
  return p;
}
function track(r, i, k) {
  const a = centre(r, i),
    b = centre(r, i + 1),
    prev = i ? centre(r, i - 1) : null,
    next = i + 2 < r.length ? centre(r, i + 2) : null;
  const dt = duration(r[i + 1]);
  const p = {};
  for (const key of ["x", "y", "z", "yaw", "stride", "stair"]) {
    const u = prev ? ((b[key] - prev[key]) * dt) / (duration(r[i]) + dt) : 0;
    const v = next
      ? ((next[key] - a[key]) * dt) / (dt + duration(r[i + 2]))
      : 0;
    p[key] = mix(a[key], b[key], ease(k)) + k * (1 - k) * ((1 - k) * u - k * v);
  }
  return p;
}
// Anchor two-step cycles to the alternating foot contacts. Blend using
// continuous route state so stair transitions never reset the upper body.
function capture(side, k, activity, climbing) {
  const n = walk.sway.length;
  const pos = ((k + (side > 0 ? 1 : 0)) * n) / 2;
  const j = Math.floor(pos),
    t = pos - j;
  const weight = clamp(activity + 0.42 * climbing);
  const channel = key => {
    const at = i => mix(walk[key][i % n], stairs[key][i % n], climbing);
    return 0.001 * weight * mix(at(j), at(j + 1), t);
  };
  const arms = ["Left", "Right"].map(s => ({
    upper: 0.78 * channel(s + "Upper"),
    lower: 0.76 * channel(s + "Lower"),
  }));
  return {
    arms,
    hipYaw: channel("hipYaw"),
    hipRoll: 0.51 * channel("hipRoll"),
    shoulderYaw: 0.89 * channel("shoulderYaw"),
    shoulderRoll: 0.76 * channel("shoulderRoll"),
    nod: 0.5 * channel("nod"),
    pitch: 0.68 * channel("lean"),
    sway: 0.043 * channel("sway"),
    height: 0.021 * channel("height"),
  };
}

// Foot channels are one-shot curves. Their endpoints describe different
// treads, so they must never wrap like the torso curves.
function footChannel(curve, k) {
  const x = k * (curve.length - 1),
    i = Math.floor(x);
  return 0.001 * mix(curve[i], curve[Math.ceil(x)], x - i);
}
export function poseAt(r, i, k) {
  const a = r[i],
    b = r[i + 1],
    prev = r[Math.max(0, i - 1)];
  const side = (r[0].firstSide ?? -1) * (i % 2 ? -1 : 1);
  const foot = (p, s) =>
    path(
      p.x + Math.cos(p.yaw) * 0.077 * s,
      p.z - Math.sin(p.yaw) * 0.077 * s,
      p.yaw,
      p.y
    );
  const stance = foot(a, -side),
    origin = foot(prev, side),
    end = foot(b, side);
  const up = Math.max(0, end.y - origin.y),
    rise = up > 0.001;
  const phase = Math.PI * k,
    lift = Math.sin(phase),
    effort = clamp(distance(end, origin) / 0.91, 0.28, 1);
  const limb = side < 0 ? "Left" : "Right";
  const clip = rise ? stairs : walk;
  const forward = footChannel(clip[limb + "Foot"], k);
  const pitch = footChannel(clip[limb + "Pitch"], k);
  const ground = rise ? ease((k - 0.268) / 0.712) : ease((k - 0.082) / 0.891);
  // Fade in recorded travel after toe-off and out before heel strike.
  const free = ease(k / 0.29) * ease((1 - k) / 0.19);
  const stride = between(
    origin,
    end,
    mix(ground, forward, free * (rise ? 0.32 : 0.72))
  );
  stride.yaw = mix(origin.yaw, end.yaw, ease(k));
  if (rise) {
    // Flex the knee early enough for the toe to clear the stair nosing.
    stride.pitch = 0.085 * lift * lift + 0.19 * pitch * free;
    stride.y = origin.y + up * ease(k / 0.468) + 0.065 * lift * lift;
  } else {
    // Roll off the toe. The ankle arcs around the toe before the shin
    // swings through, then the heel leads on the way down.
    const push = ease(k / 0.24) * (1 - ease((k - 0.24) / 0.355)) * effort;
    const heel =
      ease((k - 0.49) / 0.34) * (1 - ease((k - 0.83) / 0.17)) * effort;
    stride.pitch = -0.28 * push + 0.139 * heel + 0.16 * pitch * free * effort;
    const roll = Math.max(0, -stride.pitch);
    const advance = 0.172 * (1 - Math.cos(roll)) + 0.081 * Math.sin(roll);
    stride.x -= Math.sin(origin.yaw) * advance;
    stride.z -= Math.cos(origin.yaw) * advance;
    stride.y =
      origin.y +
      0.172 * Math.sin(roll) -
      0.081 * (1 - Math.cos(roll)) +
      0.055 * Math.sin(Math.max(0, stride.pitch)) +
      0.033 * lift * lift * effort;
  }
  // The chord across a bend can cut through the supporting ankle.
  // Swing around the outside of the planted shoe, fading to zero at contact.
  if (Math.abs(end.yaw - origin.yaw) > 0.01) {
    const mid = between(origin, end, 0.5);
    const right = Math.cos(a.yaw),
      back = -Math.sin(a.yaw);
    const gap = side * ((mid.x - stance.x) * right + (mid.z - stance.z) * back);
    const arc = side * Math.max(0, 0.159 - gap) * lift * lift;
    stride.x += right * arc;
    stride.z += back * arc;
  }
  stride.clearance = lift;
  stride.stepUp = rise;
  const feet = side < 0 ? [stride, stance] : [stance, stride];
  const body = track(r, i, k),
    cameraCentre = { ...body };
  const activity = clamp(body.stride),
    climbing = clamp(body.stair);
  const recorded = capture(side, k, activity, climbing);
  const transfer = recorded.sway - side * lift * 0.006 * effort;
  body.x += Math.cos(body.yaw) * transfer;
  body.z -= Math.sin(body.yaw) * transfer;
  body.y +=
    recorded.height + lift * lift * activity * (0.028 - 0.018 * climbing);
  // Ease the weight off the trailing shoe before rising on the planted leg.
  body.y -= 0.006 * climbing * Math.sin(2 * phase);
  // Ease into the reach limit instead of locking the trailing knee.
  feet.forEach((f, j) => {
    const s = j === 0 ? -1 : 1;
    const dx = f.x - body.x - 0.073 * s * Math.cos(body.yaw);
    const dz = f.z - body.z + 0.073 * s * Math.sin(body.yaw);
    const cap =
      f.y + 0.081 + Math.sqrt(Math.max(0, 0.708 ** 2 - dx ** 2 - dz ** 2));
    const soft = Math.max(0, 0.009 - Math.abs(body.y - cap));
    body.y = Math.min(body.y, cap) - (soft * soft) / 0.036;
  });
  const swing = recorded.arms[0].upper - recorded.arms[1].upper;
  const passing = side * lift * activity;
  const ahead = i < r.length - 2 ? track(r, i + 1, k) : track(r, i, 1);
  const turn = clamp(ahead.yaw - body.yaw, -1.05, 1.05);
  return {
    body,
    feet,
    cameraCentre,
    swing,
    passing,
    recorded,
    hipYaw: recorded.hipYaw,
    hipRoll: recorded.hipRoll,
    turn,
    activity,
    lean: climbing,
  };
}
// Illustrative meeting-room electrical demand, kW. Minute-scale response,
// simulated at 30x. Values describe this exercise only.
export function evolve(s, dt) {
  const solar = 1.25 * (1 - 0.75 * s.shade);
  const ac = clamp(0.52 + 0.448 * (s.air - s.set) + solar * 0.22, 0.15, 2.9);
  const load = 0.46 + ac;
  s.power = mix(s.power, load, 1 - Math.exp(-dt / 1.7));
  s.air +=
    dt * (solar + 0.6 + 0.12 * (26 - s.air) - 1.4 * (s.power - 0.46)) * 0.062;
}
