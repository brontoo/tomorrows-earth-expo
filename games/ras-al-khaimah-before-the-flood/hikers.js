// Ground coordinates on the 1672 x 940 camp camera. Store distances along the
// trail so a planted boot stays on the same stone during the supporting phase.
const line = [
  [160, 675],
  [234, 673],
  [324, 666],
  [413, 657],
  [480, 645],
  [535, 630],
  [590, 613],
  [655, 589],
  [713, 575],
  [753, 565],
  [808, 548],
  [855, 526],
  [884, 512],
  [947, 490],
  [969, 478],
  [995, 453],
  [1050, 442],
  [1094, 430],
  [1150, 410],
  [1214, 392],
  [1280, 372],
  [1340, 354],
  [1388, 344],
  [1460, 340],
  [1520, 340],
];
const { sin, cos, sqrt, hypot, PI, min, max, atan2 } = Math;
const clamp = x => min(1, max(0, x));
const blend = (a, b, t) => a + (b - a) * t;
function ease(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
const pts = [],
  dist = [];
let length = 0;
for (let x = 160, i = 0; x <= 1520; x++) {
  if (x > line[i + 1][0]) i++;
  const [a, b] = line[i],
    [c, d] = line[i + 1],
    [l, m] = line[max(0, i - 1)],
    [r, s] = line[min(line.length - 1, i + 2)];
  const t = (x - a) / (c - a);
  const y =
    blend(b, d, ease(t)) +
    (c - a) *
      t *
      (1 - t) *
      (((1 - t) * (d - m)) / (c - l) - (t * (s - b)) / (r - a));
  if (x > 160) length += hypot(1, y - pts[pts.length - 1]);
  dist.push(length);
  pts.push(y);
}
const along = x => dist[x - 160];
function surface(d) {
  let a = 0,
    b = dist.length - 1;
  while (b - a > 1) {
    let mid = (a + b) >> 1;
    if (dist[mid] < d) a = mid;
    else b = mid;
  }
  const k = (d - dist[a]) / (dist[b] - dist[a]);
  return [160 + a + k, blend(pts[a], pts[b], k)];
}
export const fork = 9.46;
// Each camper has distinct stature, clothing, stance, reaction time and stride.
const party = [
  [408, 979, 1436, 1.015, 0, 0.795],
  [344, 934, 1380, 0.938, 0.29, 0.7],
  [280, 882, 1326, 1.045, 0.49, 0.792],
  [211, 831, 1270, 0.989, 0.78, 0.744],
];
function journey(t, index) {
  const [start, mid, end, size, wait, step] = party[index];
  const leg = +(t > fork);
  const a = along(leg ? mid : start),
    b = along(leg ? end : mid);
  const begin = (leg ? fork : 0) + 0.12 + wait * (leg ? 0.56 : 1),
    finish = (leg ? 17.77 : fork - 0.09) - 0.18 * (3 - index);
  const dt = min(finish - begin, max(0, t - begin)),
    duration = finish - begin;
  // Integrate a trapezoidal velocity curve. No instant starts or stops.
  const ramp = 0.49 + 0.045 * index;
  const travel =
    dt < ramp
      ? (dt * dt) / (2 * ramp)
      : dt > duration - ramp
        ? duration - ramp - (duration - dt) ** 2 / (2 * ramp)
        : dt - ramp / 2;
  // A slight personal cadence change through the climb. The offset and
  // its derivative vanish at each end. All foot locks still use arc length.
  const progress = travel / (duration - ramp);
  const u =
      progress +
      0.004 * sin(PI * progress) ** 2 * sin(6 * PI * progress + index * 1.32),
    d = blend(a, b, u);
  const pace = clamp(min(dt, duration - dt) / ramp);
  const steps = Math.round((b - a) / (35.8 * step));
  const spacing = (b - a) / steps;
  return { d, a, b, phase: steps * u, pace, spacing, leg, size, steps };
}

export function placement(t, i) {
  const q = journey(t, i),
    [x, y] = surface(q.d);
  const scale = (38 - 4.15 * ease((x - 350) / 1040)) * q.size;
  return { ...q, x, y, scale };
}
// All limb lengths below are in metres. +y points down the image. The slight
// elevation of the camera also reveals the far boot and top of the packs.
function gait(t, i) {
  const q = placement(t, i),
    { d, a, b, phase, pace, spacing, size } = q;
  const [x, y] = surface(d);
  const scale = q.scale;
  const ground = dd => {
    const [px, py] = surface(dd);
    return [(px - x) / scale, (py - y) / scale];
  };
  const slope = atan2(
    surface(d + 7)[1] - surface(d - 7)[1],
    surface(d + 7)[0] - surface(d - 7)[0]
  );
  const turn = ease((t - 16.75 - i * 0.15) / 0.94);
  const stride = (i % 2 ? 1 : -1) * sin(phase * PI) * pace;
  const feet = [];
  for (let side of [-1, 1]) {
    const off = (side === 1 ? 0 : 1) ^ i % 2;
    const contact = Math.floor((phase + 0.5 - off) / 2) * 2 + off;
    const z = phase - contact;
    // Rolling heel-to-toe contact, followed by knee lift and forward swing.
    // The first and last swings cover only half a stride. Keep the
    // support boot planted even as the body starts and stops.
    const start = Math.max(0, contact + 0.55);
    const finish = Math.min(q.steps, contact + 1.45);
    const air =
      finish <= start
        ? contact < 0
          ? 1
          : 0
        : clamp((phase - start) / (finish - start));
    const partial = contact < 0 || contact + 2 > q.steps;
    const lift = sin(PI * air) * (partial ? 0.6 : 1);
    const place = k =>
      k <= 0
        ? a + side * 3.05
        : k >= q.steps
          ? b + side * 3.05
          : a + k * spacing;
    const fd = blend(place(contact), place(contact + 2), ease(air));
    const [fx, fy] = ground(fd);
    const roll =
      (0.41 * lift +
        (0.49 - 0.31 * slope) * ease((z - 0.045) / 0.5) * (1 - air) -
        0.19 * ease((air - 0.66) / 0.28) * ease((1 - air) / 0.1)) *
      pace;
    const angle =
      atan2(
        surface(fd + 4)[1] - surface(fd - 4)[1],
        surface(fd + 4)[0] - surface(fd - 4)[0]
      ) + roll;
    const ax = fx - side * 0.029 * turn,
      ay =
        fy * (0.29 + 0.71 * pace) -
        0.087 -
        lift * (0.1 - 0.036 * slope) -
        max(0, roll) * 0.158;
    feet.push({ side, ax, ay, fx, fy, angle, lift });
  }
  // Limit pelvis height by both planted legs. Solve the two-link knee chain
  // independently on each side before posing the spine and shoulders.
  const pelvisX = (0.024 + 0.012 * sin(2 * PI * phase - 0.45)) * pace;
  let pelvisY =
    -0.963 - 0.025 * pace * cos(2 * PI * phase) - slope * 0.049 * pace;
  for (const { ax, ay, side } of feet) {
    const dx = ax - pelvisX - side * 0.035 * stride;
    pelvisY = max(
      pelvisY,
      ay - sqrt(max(0.01, (0.873 - 0.012 * pace) ** 2 - dx ** 2))
    );
  }

  return {
    x,
    y,
    scale,
    slope,
    pace,
    turn,
    stride,
    feet,
    phase: phase + (i % 2),
    pelvisX,
    pelvisY,
  };
}
// A real hiker bends the supporting knee in anticipation of a step and
// transfers weight over several frames. Bound the pelvis trajectory from
// both directions before smoothing it, preserving each foot's reach.
function weightTransfer(t, i, pose) {
  let sum = 0,
    weight = 0;
  for (let j = -8; j <= 8; j++) {
    const other = j === 0 ? pose : gait(min(18, max(0, t + j / 60)), i);
    const y = other.pelvisY * other.scale;
    const w = Math.exp(-0.5 * (j / 3.3) ** 2);
    sum += w * Math.exp(y * 0.92);
    weight += w;
  }
  return Math.log(sum / weight) / (0.92 * pose.scale);
}

export function poseAt(t, i) {
  const p = gait(t, i);
  if (p.pace > 0)
    p.pelvisY = blend(p.pelvisY, weightTransfer(t, i, p), ease(3 * p.pace));
  return p;
}
export const frameTime = n => (n === 237 ? fork : n / 25);
export const frameIndex = t =>
  Math.abs(t - fork) < 0.001 ? 237 : Math.round(25 * t);

// Each WebP sheet is a strip of four synchronized projections per frame.
// The renderer uses exactly the same distance function and world scale.
export function drawParty(ctx, time) {
  const n = frameIndex(time),
    sheet = document.getElementById("climb" + Math.floor(n / 120));
  if (!sheet.naturalWidth) return;
  const sy = Math.floor((n % 120) / 6) * 144;
  for (let i = 3; i >= 0; i--) {
    const p = poseAt(frameTime(n), i);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(p.scale, p.scale);
    const shade = (x, y, w, h, a) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.slope);
      ctx.scale(w, h);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, "rgba(38,18,11," + a + ")");
      g.addColorStop(1, "rgba(28,14,8,0)");
      ctx.fillStyle = g;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    };
    shade(-0.34, -0.3 * p.slope, 0.95, 0.126, 0.36);
    for (const { fx, fy, side, lift } of p.feet)
      shade(fx + 0.04, fy + side * 0.015, 0.27, 0.066, 0.82 * (1 - lift));
    ctx.drawImage(
      sheet,
      ((n % 6) * 4 + i) * 96,
      sy,
      96,
      144,
      -0.8,
      -2.06,
      1.6,
      2.4
    );
    ctx.restore();
  }
}
