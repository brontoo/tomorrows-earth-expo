// A classroom water balance. Each pulse carries a number of equal water
// units. Retained water remains in storage for the duration of the event.
export const pulses = [2, 4, 6, 8, 10, 9, 7, 5, 3, 1];
export const capacity = 14,
  limit = 6;
export const sites = [
  [857, 659],
  [1317, 349],
  [617, 490],
];
export function route(trigger) {
  let stored = 0;
  const waves = pulses.map(input => {
    const diverted = Math.min(capacity - stored, Math.max(0, input - trigger));
    stored += diverted;
    return { input, diverted, stored, out: input - diverted };
  });
  const peak = Math.max(...waves.map(w => w.out));
  return {
    waves,
    peak,
    stored,
    peakAt: waves.reduce(
      (best, w, i) =>
        w.out === peak && (!best || w.input > waves[best - 1].input)
          ? i + 1
          : best,
      0
    ),
  };
}
export const original = route(10);
export const mix = (a, b, t) => a + (b - a) * t;
export const unit = x => Math.max(0, Math.min(1, x));
const smooth = x => unit(x) ** 2 * (3 - 2 * unit(x));
export function read(plan, t, key) {
  if (t <= 0) return 0;
  if (t >= plan.waves.length + 1) return key === "stored" ? plan.stored : 0;
  const i = Math.floor(t);
  return mix(
    plan.waves[i - 1]?.[key] || 0,
    plan.waves[i]?.[key] ?? (key === "stored" ? plan.stored : 0),
    smooth(t - i)
  );
}
// Survey points on the illustrated plate, x at channel centre, bank at level
// six, maximum inundation. The terrace is above every modelled flood.
const rows = [
  [0, 793, 729, 862, 717, 880],
  [42, 800, 764, 854, 750, 873],
  [101, 900, 861, 935, 844, 961],
  [130, 909, 862, 951, 824, 966],
  [164, 859, 787, 914, 756, 963],
  [207, 776, 708, 851, 694, 963],
  [255, 716, 656, 784, 653, 934],
  [316, 688, 625, 756, 621, 935],
  [353, 710, 633, 784, 619, 976],
  [391, 758, 664, 834, 611, 942],
  [432, 792, 715, 866, 565, 955],
  [467, 799, 670, 876, 499, 990],
  [493, 788, 587, 881, 428, 1002],
  [521, 743, 581, 836, 419, 1075],
  [557, 693, 568, 811, 450, 1109],
  [593, 701, 549, 813, 458, 1138],
  [620, 717, 547, 834, 447, 1159],
  [653, 754, 580, 891, 497, 1176],
  [696, 805, 624, 934, 548, 1166],
  [734, 832, 634, 951, 545, 1110],
  [779, 827, 671, 955, 475, 1083],
  [840, 767, 604, 912, 467, 1040],
  [940, 680, 523, 831, 414, 944],
];
const profile = Array.from({ length: 941 }, (_, y) => {
  const i = rows.findIndex(r => r[0] >= y) || 1;
  const a = rows[i - 1],
    b = rows[i];
  return a.map((v, k) => mix(v, b[k], (y - a[0]) / (b[0] - a[0])));
});
function extent(y, q) {
  const [, x, l, r, left, right] = profile[y];
  const fill = unit((q - limit) / (10 - limit)),
    s = Math.pow(unit(q / limit), 0.77);
  return [mix(x, l, s) + (left - l) * fill, mix(x, r, s) + (right - r) * fill];
}
export function inundated(site, peak) {
  const [x, y] = sites[site],
    [l, r] = extent(y, peak);
  return x >= l && x <= r;
}
// Build a tile of turbulent surface normals. Sample in channel coordinates,
// advecting faster at the centre and adding smaller, crossing ripples.
function texture() {
  let seed = 1167;
  const index = (x, y) => ((y & 255) << 8) + (x & 255);
  const grid = Float32Array.from(
    { length: 65536 },
    () => (seed = Math.imul(16807, seed) >>> 0) / 4294967296 - 0.5
  );
  const height = new Float32Array(65536);
  for (let scale = 64; scale >= 1; scale /= 2) {
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        const i = x - (x % scale),
          j = y - (y % scale),
          fx = smooth((x % scale) / scale),
          fy = smooth((y % scale) / scale);
        height[index(x, y)] +=
          mix(
            mix(grid[index(i, j)], grid[index(i + scale, j)], fx),
            mix(
              grid[index(i, j + scale)],
              grid[index(i + scale, j + scale)],
              fx
            ),
            fy
          ) * Math.pow(scale, 0.64);
      }
  }
  const tile = new Int16Array(65536);
  for (let j = 0; j < 256; j++)
    for (let i = 0; i < 256; i++) {
      const k = index(i, j),
        dx = height[index(i + 1, j)] - height[index(i - 1, j)],
        dz = height[index(i, j + 1)] - height[index(i, j - 1)];
      const refl =
        (0.74 + 0.54 * dx - 0.21 * dz) / Math.sqrt(1 + dx * dx + dz * dz);
      tile[k] = Math.round(
        35 * refl +
          (14 * height[k]) / 4 +
          112 * smooth((refl - 0.75) * 5) * smooth((height[k] + 2) / 7)
      );
    }
  return { tile, height };
}
function pool(ctx, f, t) {
  if (f <= 0) return;
  ctx.save();
  // The inner bowl fills first, then successive terraces on the sloping bank.
  const path = new Path2D(
    "M 201 324 C 176 266 300 265 380 222 C 418 201 389 172 497 173 C 599 171 685 208 639 246 Q 594 278 596 311 Q 603 349 546 365 C 418 400 246 393 201 324Z"
  );
  ctx.clip(path);
  ctx.translate(439, 302);
  ctx.scale(Math.pow(f, 0.36), Math.pow(f, 0.47));
  ctx.translate(-439, -302);
  ctx.clip(path);
  const g = ctx.createLinearGradient(0, 172, 0, 389);
  g.addColorStop(0, "#504839");
  g.addColorStop(0.28, "#76644b");
  g.addColorStop(0.76, "#96856c");
  g.addColorStop(1, "#b4aa92");
  ctx.fillStyle = g;
  ctx.fill(path);
  ctx.strokeStyle = "#3a3324a6";
  ctx.lineWidth = 16;
  ctx.stroke(path);
  ctx.strokeStyle = "#eee1b988";
  ctx.lineWidth = 3;
  ctx.stroke(path);
  for (let i = 0; i < 910; i++) {
    const x = 190 + ((i * 113.19) % 480) + Math.sin(i + t * 2) * 5,
      y = 166 + ((i * 97.86) % 230);
    ctx.fillStyle =
      i % 3 === 0
        ? "rgba(43,41,32,.14)"
        : "rgba(235,224,186," + (0.12 + 0.11 * Math.sin(t * 4 + i)) + ")";
    ctx.fillRect(x, y, 3 + (i % 21), 0.65 + (i % 4) * 0.36);
  }
  ctx.restore();
}
function inlet(ctx, q, t) {
  const a = unit(q / 2);
  ctx.save();
  const ditch = new Path2D("M715 390 Q630 386 552 360 Q516 348 472 310");
  ctx.lineCap = "round";
  ctx.lineWidth = 21;
  ctx.strokeStyle = "#4c372687";
  ctx.stroke(ditch);
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#b39973";
  ctx.stroke(ditch);
  if (q > 0) {
    ctx.lineWidth = 9 + 13 * a;
    ctx.strokeStyle = "#816045";
    ctx.stroke(ditch);
    ctx.lineWidth = 4 + 6 * a;
    ctx.strokeStyle = "#e2c999";
    ctx.setLineDash([4, 8, 11, 6]);
    ctx.lineDashOffset = -t * 125;
    ctx.stroke(ditch);
    ctx.setLineDash([]);
  }
  ctx.translate(619, 379);
  ctx.rotate(0.19);
  ctx.fillStyle = "#211b18a8";
  ctx.fillRect(-17, -16, 30, 42);
  ctx.fillStyle = "#adaba2";
  ctx.fillRect(-12, -20, 25, 40);
  ctx.fillStyle = "#30373a";
  ctx.fillRect(-8, -15, 17, 29);
  ctx.fillStyle = a ? "#a08766" : "#58585e";
  ctx.fillRect(-7, -14, 15, 27);
  ctx.fillStyle = "#f2b654";
  ctx.fillRect(-8 - a * 4, -16, 6, 32);
  ctx.restore();
}
function tent(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const shadow = ctx.createRadialGradient(-9, 3, 3, -8, 2, 37);
  shadow.addColorStop(0, "#1e140ddb");
  shadow.addColorStop(1, "#20150e00");
  ctx.save();
  ctx.scale(1.2, 0.45);
  ctx.fillStyle = shadow;
  ctx.fillRect(-46, -37, 80, 79);
  ctx.restore();
  ctx.fillStyle = "#33231b";
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 5, 0.04, 0, Math.PI * 2);
  ctx.fill();
  const shape = new Path2D("M-24 0 Q-18 -31 4 -27 Q20 -24 24 -1 L8 3 Z");
  const g = ctx.createLinearGradient(-22, -2, 12, -18);
  g.addColorStop(0, "#942c09");
  g.addColorStop(0.61, "#fd7506");
  g.addColorStop(1, "#ffca49");
  ctx.fillStyle = g;
  ctx.fill(shape);
  ctx.strokeStyle = "#69320c";
  ctx.stroke(shape);
  ctx.stroke(new Path2D("M-5 2 Q-1 -22 4 -27 Q10 -24 16 1"));
  ctx.fillStyle = "#4c3023";
  ctx.fill(new Path2D("M0 0 Q6 -22 12 0 Z"));
  ctx.restore();
}
export function createValley(canvas, bg) {
  const ctx = canvas.getContext("2d"),
    water = document.createElement("canvas");
  water.width = 460;
  water.height = 470;
  const wc = water.getContext("2d"),
    img = wc.createImageData(water.width, water.height),
    px = img.data;
  const { tile, height } = texture();
  const box = (i, j) => ((j & 255) << 8) + (i & 255);
  const grove = new Path2D(
    "M440 574 L482 544 L497 572 L510 563 L534 594 L516 630 L561 650 L554 680 L573 676 L592 703 L584 723 L558 733 L555 750 L440 765 Z M857 337 Q866 314 888 319 Q914 308 947 332 L926 334 907 342 905 352 898 352 895 340 882 342 Z M874 530 Q884 509 913 511 Q939 504 967 524 L950 530 941 528 926 537 924 552 919 552 914 534 901 535 894 530Z"
  );
  return function draw(plan, site, frame, elapsed, freeze = false) {
    if (!bg.naturalWidth) return;
    ctx.drawImage(bg, 0, 0);
    const [cx, cy] = sites[site];
    tent(ctx, cx - 23, cy, 0.92);
    tent(ctx, cx + 24, cy + 10, 1.02);
    if (!frame) {
      if (plan !== original) inlet(ctx, 0, 0);
      return;
    }
    const value = key => read(plan, frame, key);
    const stored = value("stored") / capacity;
    if (plan !== original) inlet(ctx, value("diverted"), elapsed);
    pool(ctx, stored, elapsed);
    px.fill(0);
    for (let row = 0; row < 470; row++) {
      const y = row * 2,
        center = profile[y][1],
        u = (y - 390) / 460;
      const local = frame - (y - 390) / 425;
      const q = mix(
        read(plan, freeze ? frame : local, "input"),
        read(plan, freeze ? frame : local, "out"),
        smooth((y - 313) / 125)
      );
      if (q < 0.035) continue;
      const [l, r] = extent(y, q);
      const bend = height[box(52, y / 4)] * 0.38;
      const start = Math.max(0, Math.floor((l - 344) / 2)),
        end = Math.min(460, Math.ceil((r - 296) / 2));
      const scale = 1.42 - 0.56 * u,
        yy = y * 1.03 - y * y * 0.00033,
        travel = elapsed * 74;
      for (let j = start; j < end; j++) {
        const x = 320 + j * 2,
          dx = (x - center) * scale * 0.57;
        const k = box(x * 0.58, y * 0.58),
          warp = height[k],
          grain = tile[box(2 * x, y)];
        const dist = Math.min(x - l, r - x) + warp * 1.1 + grain * 0.032 + bend;
        if (dist < 0) continue;
        const roll = yy - travel;
        const ripple = height[box(dx * 0.42, roll * 0.46)];
        const i = box(
          dx + ripple * 1.36 + warp,
          roll + warp * 0.89 + ripple * 0.47
        );
        const v =
          tile[i] +
          tile[
            box(
              dx * 1.77 + warp + yy * 0.65,
              yy * 1.88 - travel * 1.46 - dx * 0.47
            )
          ] *
            0.7;
        const edge = unit(1 - dist / 14);
        const white = unit((v - 62 + 14 * edge + warp * 2.8) / 83);
        const shade =
          8 * Math.sin((x + 3 * y) / 148) +
          0.54 * v +
          1.55 * ripple +
          grain * 0.12;
        const offset = (row * 460 + j) * 4;
        px[offset] = 91 + shade + white * 77;
        px[offset + 1] = 65 + shade + white * 93;
        px[offset + 2] = 46 + shade + white * 102;
        px[offset + 3] = 233 + 20 * white - 88 * edge;
      }
    }
    wc.putImageData(img, 0, 0);
    ctx.drawImage(water, 320, 0, 920, 940);
    ctx.save();
    ctx.clip(grove);
    ctx.drawImage(bg, 0, 0);
    ctx.restore();
    ctx.fillStyle = "rgba(9,31,54," + 0.12 * unit(frame / 3) + ")";
    ctx.fillRect(0, 0, 1672, 940);
    if (!freeze) {
      ctx.strokeStyle = "#e7f4ff46";
      ctx.lineWidth = 1.12;
      ctx.beginPath();
      for (let k = 0; k < 390; k++) {
        const speed = 245 + (k % 7) * 38,
          x = (k * 83.82 + speed * elapsed * 0.25) % 1672,
          y = (k * 111.31 + speed * elapsed) % 941;
        ctx.moveTo(x, y);
        ctx.lineTo(x + 2, y + 8);
      }
      ctx.stroke();
    }
  };
}
