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
export function route(...points) {
  const stops = [{ ...points[0], duration: 0 }];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      dist = Math.hypot(a.x - b.x, a.z - b.z);
    let yaw = Math.atan2(a.x - b.x, a.z - b.z);
    if (Math.abs(yaw - a.yaw) > 0.02)
      stops.push({ ...a, yaw, duration: 0.28 + Math.abs(yaw - a.yaw) * 0.15 });
    let n = Math.ceil(dist / 0.49);
    for (let k = 1; k <= n; k++)
      stops.push(path(mix(a.x, b.x, k / n), mix(a.z, b.z, k / n), yaw, a.y));
    stops.push({ ...b, duration: 0.35 });
  }
  return stops;
}
export const lobbyRoute = () => route(start, dock);
export function stairRoute() {
  const r = route(dock, path(2.3, 1.5), path(2.3, -0.982));
  for (let i = 1; i <= 20; i++)
    r.push({ ...path(2.3, -0.982 - i * 0.3, 0, i * 0.17), duration: 0.43 });
  for (let i = 1; i <= 7; i++) r.push(path(2.3, -6.982 - 0.465 * i, 0, 3.4));
  r.push({
    ...r.at(-1),
    duration: 0.34,
  });
  return r;
}
export const roomRoute = () => route(roomStart, path(2.02, 3.35), panel);
// Two small shuffles pivot each foot in turn, keeping a planted support.
export function turnAtPanel() {
  const r = Array.from({ length: 4 }, (_, i) => ({
    ...panel,
    yaw: i * 0.775,
    duration: 0.298,
  }));
  for (let i = 1; i <= 3; i++)
    r.push(path(panel.x - 0.182 * i, panel.z + 0.246 * i, 2.33 + i * 0.253));
  r.push({ ...r.at(-1), duration: 0.32 });
  return r;
}
export function poseAt(r, i, k) {
  const a = r[i],
    b = r[i + 1],
    prev = r[Math.max(0, i - 1)];
  const turning = a.yaw !== b.yaw,
    side = i % 2 ? 1 : -1;
  const move = (u, v, t) => ({
    x: mix(u.x, v.x, t),
    y: mix(u.y, v.y, t),
    z: mix(u.z, v.z, t),
    yaw: mix(u.yaw, v.yaw, t),
  });
  const foot = (pos, s) => ({
    ...pos,
    x: pos.x + Math.cos(pos.yaw) * 0.089 * s,
    z: pos.z - Math.sin(pos.yaw) * 0.089 * s,
  });
  const stance = foot(a, -side),
    origin = foot(prev, side),
    end = foot(b, side);
  const up = Math.max(0, end.y - origin.y),
    rise = up > 0.001;
  const length = Math.hypot(end.x - origin.x, end.z - origin.z);
  const stride = move(
    origin,
    end,
    rise ? ease((k - 0.265) / 0.675) : ease((k - 0.05) / 0.9)
  );
  const lift = Math.sin(Math.PI * k),
    effort = clamp(length / 0.72, 0.19, 1);
  // Clear the leading nosing before advancing the toe. On level ground
  // plantar flexion at toe-off reverses to a slight heel lead at contact.
  stride.pitch = lift * (rise ? 0.09 : -0.29 * Math.cos(Math.PI * k)) * effort;
  stride.y =
    origin.y + up * ease(k / 0.47) + lift * (rise ? 0.068 : 0.062 * effort);
  stride.clearance = lift;
  stride.stepUp = rise;
  // Move the pelvis smoothly between the midpoints of successive supports.
  const body = move(move(prev, a, 0.5), move(a, b, 0.5), k);
  const drop = (u, v) => 0.062 * clamp((v.y - u.y) / 0.17);
  const upright = (u, v) =>
    0.039 * (1 - clamp(Math.hypot(u.x - v.x, u.z - v.z) / 0.42));
  body.y +=
    0.744 +
    mix(upright(prev, a), upright(a, b), ease(k)) -
    mix(drop(prev, a), drop(a, b), k) +
    lift * lift * (rise ? 0.012 : 0.026 * effort);
  body.yaw = mix(a.yaw, b.yaw, turning ? ease(k) : k);
  body.x += 0.022 * Math.cos(body.yaw) * lift * -side;
  body.z -= 0.022 * Math.sin(body.yaw) * lift * -side;
  const feet = side < 0 ? [stride, stance] : [stance, stride];
  // Lower the pelvis at double support on stairs so the rear leg never
  // stretches beyond its two bone lengths. Account for ankle and hip offsets.
  feet.forEach((foot, j) => {
    const s = j === 0 ? -1 : 1;
    const dx = foot.x - body.x - 0.073 * s * Math.cos(body.yaw);
    const dz = foot.z - body.z + 0.073 * s * Math.sin(body.yaw);
    body.y = Math.min(
      body.y,
      foot.y + 0.081 + Math.sqrt(Math.max(0, 0.708 ** 2 - dx ** 2 - dz ** 2))
    );
  });
  const arc = (u, v) => clamp(Math.hypot(u.x - v.x, u.z - v.z) / 0.47);
  const swing = mix(-arc(prev, a), arc(a, b), ease(k)) * side;
  const lean = mix(drop(prev, a), drop(a, b), k);
  return { body, feet, swing, step: lift * effort, lean };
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
