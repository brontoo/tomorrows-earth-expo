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
  r.push(path(2.3, -7.45, 0, 3.4), {
    ...path(2.3, -7.45, 0, 3.4),
    duration: 0.34,
  });
  return r;
}
export const roomRoute = () => route(roomStart, path(2.02, 3.35), panel);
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
  const stride = move(origin, end, ease((k - 0.04) / 0.91));
  const lift = Math.sin(Math.PI * k),
    up = end.y - origin.y;
  stride.y = origin.y + up * ease(k * 1.9) + lift * (up ? 0.093 : 0.102);
  // Move the pelvis smoothly between the midpoints of successive supports.
  const body = move(move(prev, a, 0.5), move(a, b, 0.5), k);
  body.y += 0.744 + 0.026 * lift;
  if (up > 0) body.y -= 0.026 * lift;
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
  const swing =
    (k * (i === r.length - 2 ? 0 : 1) - (1 - k) * (i === 0 ? 0 : 1)) * side;
  return { body, feet, swing, step: lift };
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
