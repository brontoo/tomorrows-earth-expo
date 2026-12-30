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
  [
    408,
    979,
    1436,
    1.03,
    0,
    0.785,
    "#e34c23",
    "#552823",
    "#202d36",
    "#57221a",
    "#9e4527",
  ],
  [
    344,
    934,
    1380,
    0.945,
    0.26,
    0.721,
    "#15978e",
    "#123c46",
    "#263544",
    "#132834",
    "#e4a22e",
  ],
  [
    280,
    882,
    1326,
    1,
    0.52,
    0.766,
    "#ffb324",
    "#814028",
    "#243844",
    "#273343",
    "#9f3524",
  ],
  [
    211,
    831,
    1270,
    0.967,
    0.72,
    0.745,
    "#427cbe",
    "#24304b",
    "#272832",
    "#3f2721",
    "#146161",
  ],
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
  const steps = Math.round((b - a) / (32 * step));
  const spacing = (b - a) / steps;
  return { d, a, b, phase: steps * u, pace, spacing, leg, size, steps };
}
function tint(hex, p) {
  let n = parseInt(hex.slice(1), 16);
  return (
    "rgb(" +
    [n >> 16, (n >> 8) & 255, n & 255]
      .map((c, i) =>
        Math.round(min(255, c * p + (1 - min(p, 1)) * [9, 16, 26][i]))
      )
      .join(",") +
    ")"
  );
}
// All limb lengths below are in metres. +y points down the image. The slight
// elevation of the camera also reveals the far boot and top of the packs.
function gait(t, i) {
  const q = journey(t, i),
    { d, a, b, phase, pace, spacing, size } = q;
  const [x, y] = surface(d);
  const scale = (34 - 3.8 * ease((x - 350) / 1040)) * size;
  const ground = dd => {
    const [px, py] = surface(dd);
    return [(px - x) / scale, (py - y) / scale];
  };
  const slope = atan2(
    surface(d + 7)[1] - surface(d - 7)[1],
    surface(d + 7)[0] - surface(d - 7)[0]
  );
  const turn = ease((t - 16.75 - i * 0.15) / 0.94);
  const stride = -sin(phase * PI) * pace;
  const feet = [];
  for (let side of [-1, 1]) {
    const off = side === 1 ? 0 : 1;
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
    const ax = fx + side * 0.066 * turn,
      ay =
        fy -
        0.073 +
        side * 0.032 -
        lift * (0.1 - 0.036 * slope) -
        max(0, roll) * 0.158;
    feet.push({ side, ax, ay, fx, fy, angle, lift });
  }
  // Limit pelvis height by both planted legs. Solve the two-link knee chain
  // independently on each side before posing the spine and shoulders.
  const pelvisX = (0.024 + 0.012 * sin(2 * PI * phase - 0.45)) * pace;
  let pelvisY =
    -0.946 - 0.022 * pace * cos(2 * PI * phase) - slope * 0.049 * pace;
  for (const { ax, ay, side } of feet) {
    const dx = ax - pelvisX - side * 0.035 * stride;
    pelvisY = max(
      pelvisY,
      ay - sqrt(max(0.01, (0.858 - 0.038 * pace) ** 2 - dx ** 2))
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
    phase,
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
export function drawParty(ctx, t, clock, checked, quiet) {
  const people = [];
  for (let i = 0; i < 4; i++) {
    const pose = gait(t, i);
    const { x, y, scale, slope, pace, turn, stride, feet, phase, pelvisX } =
      pose;
    const pelvisY =
      pace > 0
        ? blend(pose.pelvisY, weightTransfer(t, i, pose), ease(3 * pace))
        : pose.pelvisY;
    const idling = quiet ? 0 : sin(clock * (2.43 + i * 0.17) + i * 1.4);
    const slow = quiet ? 0 : sin(clock * 1.75 + i);
    const waiting =
      ease((t - 8.45 - i * 0.14) / 0.68) * ease((10.09 + i * 0.15 - t) / 0.64);
    const amount = checked.get(i);
    const wave =
      amount === undefined
        ? 0
        : quiet
          ? 1
          : ease((clock - amount) / 0.46) * ease((amount + 2.1 - clock) / 0.64);
    const anticip = quiet
      ? 0
      : ease((t - (0.72 * i) / 3) / 0.24) *
        (1 - ease((t - (0.72 * i) / 3 - 0.24) / 0.53));
    const lean =
      (0.125 - 0.27 * slope + 0.017 * sin(2 * PI * phase - 0.62)) * pace +
      0.02 +
      0.022 * slow * (1 - pace) +
      0.05 * anticip;
    const chestX = pelvisX + lean * 0.49,
      chestY = pelvisY - 0.485 + 0.008 * idling + 0.25 * lean ** 2;
    const [, , , , , , shell, dark, pants, hat, pack] = party[i];
    const skin = ["#b97449", "#cf855c", "#a75e38", "#c57a4c"][i];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    function oval(x, y, w, h, paint, angle = 0) {
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, angle, 0, 2 * PI);
      ctx.fillStyle = paint;
      ctx.fill();
    }
    function seam(x, y, ex, ey, width, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
    function segment(x1, y1, x2, y2, r1, r2, color, lit = 1) {
      const dist = hypot(x2 - x1, y2 - y1);
      ctx.save();
      ctx.translate(x1, y1);
      ctx.rotate(atan2(y2 - y1, x2 - x1));
      const w = max(r1, r2);
      const g = ctx.createLinearGradient(0, -w, 0, w);
      for (const [s, v] of [
        [0, 1.48],
        [0.19, 1.12],
        [0.56, 0.87],
        [0.89, 0.53],
        [1, 0.64],
      ])
        g.addColorStop(s, tint(color, lit * v));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -r1);
      ctx.lineTo(dist, -r2);
      ctx.arc(dist, 0, r2, -PI / 2, PI / 2);
      ctx.lineTo(0, r1);
      ctx.arc(0, 0, r1, PI / 2, PI * 1.5);
      ctx.fill();
      ctx.restore();
    }
    // Cast shadow and a tight, fading contact patch for each boot.
    ctx.save();
    ctx.transform(1, Math.tan(slope), 0, 1, 0, 0);
    oval(-0.54, 0.035, 0.77, 0.064, "#24160d52", -0.035);
    oval(-0.93, 0.055, 0.33, 0.098, "#21150f45", -0.044);
    ctx.restore();
    for (const { ax, ay, side, fx, fy, lift, angle } of feet) {
      oval(
        fx + 0.045,
        fy + 0.033 * side + 0.014,
        0.182,
        0.032,
        "rgba(26,18,12," + (0.69 - 0.55 * lift) + ")",
        slope
      );
      const hx = pelvisX + side * (0.035 * stride + 0.064 * turn),
        hy = pelvisY + side * 0.014;
      const dx = ax - hx,
        dy = ay - hy,
        L = hypot(dx, dy);
      const h = sqrt(max(0, 0.44 ** 2 - L ** 2 * 0.25));
      const kx = hx + dx * 0.5 + (h * dy) / L,
        ky = hy + dy * 0.5 - (h * dx) / L;
      const lit = side === -1 ? 0.61 : 1;
      segment(hx, hy, kx, ky, 0.106, 0.075, pants, lit);
      segment(kx, ky, ax, ay, 0.08, 0.053, pants, lit);
      segment(
        kx * 0.58 + ax * 0.42,
        ky * 0.58 + ay * 0.42,
        ax,
        ay - 0.06,
        0.078,
        0.058,
        pants,
        lit
      );
      if (side === 1) {
        const px = blend(hx, kx, 0.47),
          py = blend(hy, ky, 0.47);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(atan2(hx - kx, ky - hy));
        ctx.fillStyle = "#1118259e";
        ctx.fillRect(-0.067, -0.07, 0.116, 0.142);
        ctx.fillStyle = tint(pants, 1.19);
        ctx.fillRect(-0.068, -0.085, 0.121, 0.043);
        seam(-0.05, -0.042, 0.04, -0.042, 0.007, "#e4d39b8c");
        ctx.restore();
      }
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(angle);
      segment(-0.041, 0.012, 0.146, 0.025, 0.062, 0.047, "#33271e", lit);
      segment(-0.074, 0.062, 0.18, 0.063, 0.019, 0.016, "#121922", lit);
      segment(-0.012, -0.045, 0.059, 0.008, 0.035, 0.026, "#604537", lit);
      ctx.restore();
    }
    function arm(side) {
      const lit = side === -1 ? 0.67 : 1;
      const sx = chestX + side * (0.025 - 0.057 * stride - 0.152 * turn),
        sy = chestY + 0.027 * side;
      // Arm and forearm lag the hips by different amounts. Steeper
      // stretches bring the elbows closer in for balance.
      const drive = pace * sin(phase * PI - 0.19);
      let swing =
        side * drive * (0.49 + i * 0.025 + 0.09 * slope) -
        0.13 * pace +
        0.07 * slow * (1 - pace);
      const raise = side === 1 ? wave : 0;
      swing = blend(swing, -1.99, raise);
      const elbow =
        swing +
        0.27 +
        pace * (0.71 - 0.19 * slope + side * 0.15 * sin(phase * PI - 0.58)) +
        waiting * 0.24;
      const ex = sx + 0.311 * sin(swing),
        ey = sy + 0.311 * cos(swing);
      const bend = blend(elbow, -3.02 + 0.22 * idling, raise);
      const wx = ex + 0.265 * sin(bend),
        wy = ey + 0.265 * cos(bend);
      segment(sx, sy, ex, ey, 0.084, 0.061, shell, lit);
      segment(ex, ey, wx, wy, 0.066, 0.042, shell, lit);
      if (side === 1) {
        seam(
          sx - 0.042 * cos(swing),
          sy + 0.042 * sin(swing),
          ex - 0.031 * cos(swing),
          ey + 0.031 * sin(swing),
          0.012,
          "#181d2770"
        );
        ctx.save();
        ctx.translate(blend(sx, ex, 0.36), blend(sy, ey, 0.36));
        ctx.rotate(-swing);
        ctx.fillStyle = dark;
        ctx.fillRect(-0.057, -0.033, 0.101, 0.072);
        seam(-0.048, 0.005, 0.028, 0.005, 0.017, "#ffe5a1");
        ctx.restore();
      }
      segment(
        wx - 0.012 * sin(bend),
        wy - 0.012 * cos(bend),
        wx,
        wy,
        0.046,
        0.042,
        dark,
        lit
      );
      segment(
        wx + 0.044 * sin(bend),
        wy + 0.044 * cos(bend),
        wx + 0.106 * sin(bend),
        wy + 0.106 * cos(bend),
        0.042,
        0.032,
        skin,
        lit
      );
    }
    arm(-1);
    segment(pelvisX, pelvisY, chestX, chestY, 0.149, 0.163, shell);
    segment(
      pelvisX,
      pelvisY - 0.036,
      pelvisX + lean * 0.13,
      pelvisY - 0.114,
      0.157,
      0.148,
      dark
    );
    segment(pelvisX, pelvisY - 0.115, chestX, chestY, 0.167, 0.157, shell);
    const bounce = 0.027 * pace * sin(phase * 2 * PI - 0.66);
    const back = pelvisX - 0.17 + 0.102 * turn;
    segment(
      back,
      pelvisY - 0.16 + bounce,
      back + lean * 0.39,
      chestY + 0.004 + bounce,
      0.133,
      0.126,
      "#192732"
    );
    segment(
      back - 0.048,
      pelvisY - 0.21 + bounce,
      back - 0.05 + lean * 0.38,
      chestY - 0.025 + bounce,
      0.104,
      0.127,
      pack
    );
    segment(
      back - 0.061,
      pelvisY - 0.19 + bounce,
      back - 0.062 + lean * 0.1,
      pelvisY - 0.28 + bounce,
      0.097,
      0.091,
      dark
    );
    segment(
      chestX - 0.095,
      chestY - 0.066,
      chestX + 0.105,
      chestY + 0.13,
      0.035,
      0.021,
      "#1b2530"
    );
    segment(
      chestX - 0.09,
      chestY - 0.061,
      chestX + 0.075,
      chestY + 0.1,
      0.008,
      0.009,
      "#d6af69"
    );
    seam(
      back - 0.125 + lean * 0.35,
      chestY + 0.068 + bounce,
      back + 0.038 + lean * 0.35,
      chestY + 0.046 + bounce,
      0.027,
      "#142234"
    );
    seam(
      back - 0.111 + lean * 0.35,
      chestY + 0.061 + bounce,
      back + 0.024 + lean * 0.35,
      chestY + 0.043 + bounce,
      0.009,
      "#ddbd7c"
    );
    seam(
      back - 0.133,
      pelvisY - 0.25 + bounce,
      back + 0.002,
      pelvisY - 0.26 + bounce,
      0.021,
      "#131b23"
    );
    seam(
      chestX + 0.155,
      chestY + 0.02,
      pelvisX + 0.149,
      pelvisY - 0.136,
      0.013,
      "#ffe5b990"
    );
    if (turn > 0) {
      seam(
        chestX + 0.081,
        chestY + 0.04,
        pelvisX + 0.075,
        pelvisY - 0.097,
        0.014 * turn,
        "#101f2a"
      );
      seam(
        chestX + 0.11,
        chestY + 0.047,
        pelvisX + 0.116,
        pelvisY - 0.126,
        0.03 * turn,
        dark
      );
    }
    // Hood, collar, jaw, cap and brim. Glance towards the group at the fork.
    const hx = chestX + 0.052 + 0.12 * lean,
      hy = chestY - 0.198 + 0.012 * pace * cos(2 * PI * phase - 0.29);
    const look = 1 - 0.72 * turn - 0.92 * waiting * (i % 2 === 0 ? 1 : 0.32);
    segment(hx - 0.03, hy + 0.04, chestX, chestY, 0.081, 0.092, skin);
    segment(
      chestX - 0.06,
      chestY - 0.046,
      chestX + 0.083,
      chestY - 0.034,
      0.083,
      0.053,
      dark
    );
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(0.05 + 0.058 * slow + slope * 0.52 * pace - 0.075 * wave);
    oval(-0.026, 0, 0.119, 0.143, hat);
    oval(0.041 * look, 0.01, 0.096, 0.129, skin);
    oval(0.13 * look, 0.027, 0.025, 0.022, tint(skin, 1.19));
    oval(
      0.051 * look,
      0.093,
      0.068,
      0.043,
      i === 0 || i === 2 ? "#432d25" : tint(skin, 0.83)
    );
    oval(0.067 * look, 0.001, 0.078, 0.021, "#1b2631");
    oval(0.087 * look, -0.007, 0.039, 0.007, "#758891");
    if (look > 0.6) oval(-0.049 * look, 0.02, 0.026, 0.038, skin);
    oval(0.069 * look, 0.077, 0.035, 0.007, "#52261c", 0.04 * idling);
    if (look < 0.5) oval(0.02, 0.039, 0.017, 0.015, tint(skin, 1.18));
    if (i === 1) segment(-0.083, 0.064, -0.123, 0.184, 0.077, 0.087, hat);
    else {
      oval(-0.009, -0.079, 0.126, 0.088, hat);
      oval(
        0.082 * look,
        -0.051,
        i === 2 ? 0.21 : 0.139,
        0.018,
        tint(hat, 1.32),
        0.065
      );
      oval(0.02, -0.152, 0.066, 0.012, tint(hat, 1.65), 0.14);
    }
    ctx.restore();
    arm(1);
    ctx.restore();
    people.push({ x, y, head: y + scale * (hy - 0.17) });
  }
  return people;
}
