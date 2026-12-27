// Rectangles in the 1254px material atlas, kept independent of the CSS scale.
const cells = [
  [24, 39, 289, 291],
  [318, 38, 310, 292],
  [635, 44, 308, 280],
  [961, 28, 282, 301],
  [6, 336, 307, 287],
  [320, 368, 307, 240],
  [630, 341, 311, 274],
  [984, 333, 261, 295],
  [40, 635, 241, 291],
  [355, 633, 238, 292],
  [643, 624, 240, 301],
  [946, 634, 281, 307],
  [6, 951, 309, 292],
  [371, 939, 195, 303],
  [632, 952, 288, 287],
  [949, 955, 288, 287],
];
const clamp = v => Math.min(1, Math.max(0, v)),
  ease = v => clamp(v) ** 2 * (3 - 2 * clamp(v));
import { dirtyBottle } from "./model.js";
const tau = Math.PI * 2;
export function sprite(c, id, x, y, size, trimmed = false) {
  const [l, t, w, h] = cells[id === dirtyBottle ? 0 : id],
    k = size / Math.max(w, h);
  c.save();
  c.translate(x, y);
  if (trimmed && id === 12) {
    c.rotate(-0.09);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ["#6c421b", "#d59447", "#7e491b", "#e2ad69"][i];
      c.fillRect(
        -size * 0.48,
        -size * 0.3 - i * size * 0.03,
        size * 0.96,
        size * 0.62
      );
    }
    c.strokeStyle = "#ba793c";
    c.lineWidth = 2;
    c.strokeRect(-size * 0.43, -size * 0.34, size * 0.86, size * 0.51);
  } else
    c.drawImage(
      document.getElementById("sprites"),
      l,
      t,
      w,
      h,
      (-w * k) / 2,
      (-h * k) / 2,
      w * k,
      h * k
    );
  if (id === dirtyBottle) {
    // Food residue on the existing bottle sprite, not a new material artwork.
    c.shadowBlur = 0;
    c.fillStyle = "#93582d";
    for (const [x, y, r] of [
      [0, 0.07, 0.11],
      [0.05, 0.2, 0.09],
      [-0.08, -0.05, 0.06],
      [-0.1, 0.17, 0.055],
      [0.09, -0.13, 0.035],
    ]) {
      c.beginPath();
      c.ellipse(x * size, y * size, r * size, r * size * 0.66, -0.7, 0, tau);
      c.fill();
    }
  }
  c.restore();
}
export function machine($) {
  const cv = $("machine"),
    c = cv.getContext("2d");
  let w, h, H, size, base, pitch, slots;
  function metal(x, y, a, b, colors, vertical = true) {
    const g = c.createLinearGradient(
      x,
      y,
      vertical ? x : x + a,
      vertical ? y + b : y
    );
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  }
  const silver = ["#24363c", "#92a8b0", "#e8f3ef", "#75898f", "#26363c"];
  const blue = ["#59777b", "#354d52", "#22363d", "#14242c"];
  const gold = ["#fff7ac", "#ffca4d", "#e68419", "#9a490b"];
  function rect(x, y, a, b, fill, r = 0, stroke = null, line = 1) {
    c.beginPath();
    c.roundRect(x, y, a, b, r);
    c.fillStyle = Array.isArray(fill) ? metal(x, y, a, b, fill) : fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = line;
      c.stroke();
    }
  }
  function circle(x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  function screw(x, y, r) {
    circle(x, y, r * 1.3, "#111d22");
    circle(x, y, r, metal(x, y - r, 0, r * 2, silver));
    circle(x, y, r * 0.44, "#324047");
  }
  function belt(offset) {
    const t = base + size * 0.255,
      b = h - t;
    rect(0, t - size * 0.35, w, b + size * 0.35, [
      "#0c1a20",
      "#374c51",
      "#09171d",
    ]);
    rect(0, t - size * 0.39, w, size * 0.07, silver);
    rect(0, t - size * 0.32, w, size * 0.11, blue);
    rect(0, t - size * 0.23, w, b * 0.6, [
      "#14252b",
      "#41565c",
      "#2b4048",
      "#0e1d26",
    ]);
    const step = size * 0.43;
    for (let x = (offset % step) - step * 2; x < w + step; x += step) {
      const tx = x + (w / 2 - x) * 0.055;
      c.beginPath();
      c.moveTo(tx, t - size * 0.22);
      c.lineTo(x, t + b * 0.29);
      c.strokeStyle = "#112128";
      c.lineWidth = 4;
      c.stroke();
      c.strokeStyle = "#72888f";
      c.lineWidth = 1.1;
      c.stroke();
    }
    for (let i = 0; i < 16; i++)
      rect(
        0,
        t - size * 0.19 + (i * (b * 0.29 + size * 0.19)) / 16,
        w,
        0.7,
        "#b4dce511"
      );
    const y = t + b * 0.27;
    rect(0, y, w, h - y, blue);
    rect(0, y, w, b * 0.09, silver);
    rect(0, y + b * 0.1, w, b * 0.055, gold);
    for (let x = 0; x < w + size; x += size * 1.85) {
      rect(x + 2, y + b * 0.2, size * 1.85 - 4, b * 0.43, blue, 4, "#0a1b21");
      screw(x + size * 0.12, y + b * 0.41, b * 0.07);
      for (let j = 0; j < 4; j++)
        rect(
          x + size * (0.29 + j * 0.1),
          y + b * 0.29,
          size * 0.05,
          b * 0.23,
          "#10242a",
          2
        );
      rect(x + size * 1.15, y + b * 0.353, size * 0.46, b * 0.09, "#092226", 3);
      rect(x + size * 1.17, y + b * 0.36, size * 0.41, b * 0.05, "#8eedce", 3);
    }
  }
  function claw(x, cy, open, active, width) {
    const u = size / 135,
      dy = cy - 76 * u;
    c.save();
    c.translate(x, 0);
    c.shadowColor = "#0210148f";
    c.shadowBlur = 7;
    c.shadowOffsetY = 4;
    const post = (x, y, a, b, cols) =>
      rect(x * u, y, a * u, b, metal(x * u, y, a * u, b, cols, false), 2);
    const bottom = Math.max(13, dy - 11 * u);
    post(-16, 0, 32, bottom, blue);
    post(-10, 0, 20, bottom, silver);
    post(-24, 0, 48, Math.max(bottom * 0.4, 13), blue);
    rect(-50 * u, 0, 100 * u, 23 * u, gold, 4, "#522e14", 1.5);
    c.shadowColor = "transparent";
    c.shadowOffsetY = 0;
    for (const j of [-1, 1]) screw(j * 39 * u, 11 * u, 5 * u);
    c.translate(0, dy);
    c.scale(u, u);
    rect(-25, -38, 50, 32, metal(-25, -40, 50, 0, blue, false), 6);
    rect(-28, -32, 56, 5, silver, 2);
    for (let j = 0; j < 3; j++) rect(-31, -21 + j * 5, 62, 4, "#122630", 2);
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      // Pivot the shoulders out while the fingers travel down to the object.
      // Fold inward for narrow objects, open wider than the largest package.
      c.translate(28, 0);
      c.rotate(-open * 0.32);
      rect(0, -8, 49, 17, blue, 6, "#0a1c23", 2);
      rect(9, -6, 35, 9, silver, 3);
      c.translate(43, 0);
      c.rotate(open * 0.1 + 0.05 + (1 - open) * (1 - width) * 0.88);
      rect(-9, -8, 18, 92, metal(-9, 0, 18, 0, gold, false), 8, "#593716", 2);
      rect(-7, 10, 5, 47, "#ffe6a488", 3);
      rect(-14, 59, 13, 34, "#13252b", 4, "#53686b", 2);
      for (let i = 0; i < 5; i++) rect(-16, 63 + i * 6, 7, 2, "#839294", 1);
      screw(0, 0, 7);
      c.restore();
    }
    rect(-48, -15, 96, 32, gold, 9, "#623514", 2);
    rect(-34, -10, 68, 21, blue, 5, "#765029", 1);
    for (let i = -2; i <= 2; i++)
      rect(i * 10 - 3, -5, 6, 11, active ? "#96ffe1" : "#ffcf77", 2);
    for (let j of [-1, 1]) screw(j * 41, 1, 4);
    c.restore();
  }
  function resize() {
    const r = $("line").getBoundingClientRect();
    if (!r.width || !r.height) return;
    w = r.width;
    h = r.height;
    H = $("game").getBoundingClientRect().bottom - r.top;
    const d = Math.min(devicePixelRatio, 2);
    cv.width = Math.round(w * d);
    cv.height = Math.round(H * d);
    cv.style.height = H + "px";
    c.setTransform(d, 0, 0, d, 0, 0);
    size = Math.min(h * 0.33, w * 0.225, 182);
    base = h * 0.75 - size * 0.31;
    pitch = Math.min(w * 0.31, Math.max(size * 1.65, w * 0.206));
    slots = [...$("bins").children].map(el => {
      const box = el.getBoundingClientRect();
      return [box.left - r.left + box.width / 2, box.top - r.top + 10];
    });
    Object.assign($("grab").style, {
      left: w / 2 - size * 0.69 + "px",
      top: base - size * 0.67 + "px",
      width: size * 1.38 + "px",
      height: size * 1.34 + "px",
    });
  }
  function draw(s, drag) {
    if (!w) return;
    c.clearRect(0, 0, w, H);
    const mid = w / 2,
      phase = s.phase,
      q = s.stage;
    const entering = phase === "feed",
      lifting = phase === "lift",
      reject = phase === "reject";
    const arrive = entering ? ease(q) : phase === "review" ? 0 : 1;
    const bin = slots[s.bin] || [mid, h];
    const grip = lifting
      ? ease((q - 0.14) / 0.115) - ease((q - 0.72) / 0.09)
      : 0;
    const pickup = lifting ? ease(q / 0.16) - ease((q - 0.26) / 0.18) : 0;
    const travel = lifting
      ? ease((q - 0.35) / 0.37) - ease((q - 0.81) / 0.19)
      : 0;
    const fall = lifting ? clamp((q - 0.77) / 0.2) ** 2 : 0;
    const rail = Math.max(size * 0.85, h * 0.32);
    const clawY = rail + (base - rail) * pickup;
    const clawX = mid + (bin[0] - mid) * travel;
    const x = lifting
      ? q > 0.72
        ? bin[0]
        : clawX
      : mid - pitch * (1 - arrive) + (reject ? w * 0.65 * ease(q) : 0);
    const y =
      lifting && q > 0.17
        ? clawY + (bin[1] + size * 0.6 - clawY) * fall
        : base + size * 0.07 * (1 - arrive);
    const u = size / 135;
    const feed = (s.pos + arrive) * pitch;
    belt(feed);
    rect(0, 0, w, 11 * u, silver);
    // Future items ride at the same velocity as the segmented belt.
    for (let i = Math.min(s.deck.length - 1, s.pos + 5); i >= s.pos; i--) {
      const top = i === s.pos,
        px = top ? x : mid - (i - s.pos + 1 - arrive) * pitch;
      if (px < -size) continue;
      c.save();
      if (top && lifting && q > 0.73) {
        c.beginPath();
        c.rect(0, 0, w, bin[1]);
        c.clip();
      }
      if (!top || !lifting || q < 0.38) {
        const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1);
        shade.addColorStop(0, "#000b");
        shade.addColorStop(1, "#0000");
        c.save();
        c.translate(px, base + size * 0.43);
        c.scale(size * 0.6, size * 0.105);
        c.fillStyle = shade;
        c.fillRect(-1, -1, 2, 2);
        c.restore();
      }
      if (!top) c.filter = "brightness(79%)";
      c.shadowColor = "#06171dad";
      c.shadowBlur = 9;
      c.shadowOffsetY = 6;
      const dim = top ? size * (0.86 + arrive * 0.14) : size * 0.86;
      sprite(
        c,
        s.deck[i],
        px,
        top ? y : base + size * 0.07,
        dim,
        top && s.cleared
      );
      c.restore();
    }
    if (["ready", "scan"].includes(phase)) {
      c.save();
      c.translate(mid, base);
      c.scale(u, u);
      const color = phase === "scan" ? "#73ffdd" : "#ffe29b";
      c.shadowBlur = 9;
      c.shadowColor = "#133f38";
      c.strokeStyle = color;
      c.lineWidth = 4;
      c.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.moveTo(60, 83);
        c.lineTo(83, 83);
        c.lineTo(83, 60);
        c.stroke();
        c.rotate(tau / 4);
      }
      if (phase === "scan") {
        const v = -80 + 160 * (0.5 - 0.5 * Math.cos(q * tau));
        rect(-83, v - 36, 166, 36, ["#6cf9de00", "#74ffdf96"]);
        rect(-83, v, 166, 3, "#e4fff9");
      }
      c.restore();
    }
    const shape = cells[s.deck[s.pos] === dirtyBottle ? 0 : s.deck[s.pos]];
    const width = shape ? Math.min(1, shape[2] / shape[3]) : 1;
    claw(clawX, clawY, 1 - grip, lifting || phase === "scan", width);
    if (drag) {
      c.save();
      c.setLineDash([6, 8]);
      c.strokeStyle = "#ffe19e";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(mid, base);
      c.lineTo(drag.x, drag.y);
      c.stroke();
      c.globalAlpha = 0.88;
      sprite(
        c,
        s.deck[s.pos],
        drag.x,
        drag.y - size * 0.34,
        size * 0.7,
        s.cleared
      );
      c.restore();
    }
  }
  return { resize, draw };
}
