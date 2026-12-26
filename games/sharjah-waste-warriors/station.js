// A cutaway of the enclosed plastics unit. All moving parts use the same
// normalized phase, so opening Pause freezes the rollers and water together.
import { sprite } from "./machine.js";
const clamp = n => Math.max(0, Math.min(n, 1));
export function drawStation(canvas, step, t) {
  const c = canvas.getContext("2d");
  // Hold the open mould for a moment before showing the planted pot in the results.
  if (step === 2) t = clamp((t * 3.4) / 2.5);
  c.setTransform(2, 0, 0, 2, 0, 0);
  const grad = (x, y, w, h, colors) => {
    const g = c.createLinearGradient(x, y, x + w, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  };
  const rect = (x, y, w, h, f, r = 0) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = f;
    c.fill();
  };
  const dot = (x, y, r, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };
  const steel = (x, y, w, h, r = 3) =>
    rect(
      x,
      y,
      w,
      h,
      grad(x, y, w < h ? w : 0, w < h ? 0 : h, [
        "#405861",
        "#cedcd8",
        "#829395",
        "#23343d",
      ]),
      r
    );
  const glow = (x, y, r, v) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, v);
    g.addColorStop(1, "#00000000");
    rect(x - r, y - r, r * 2, r * 2, g);
  };
  const active = clamp(Math.min(t * 9, (1 - t) * 10));
  rect(0, 0, 640, 310, grad(0, 0, 0, 310, ["#071a23", "#163f47", "#071d26"]));
  for (let x = 0; x < 640; x += 30) rect(x, 0, 1, 310, "#e2fafa09");
  for (let y = 0; y < 310; y += 30) rect(0, y, 640, 1, "#e2fafa09");
  glow(320, 145, 250, "#72ded640");
  for (const x of [28, 588]) {
    steel(x, -10, 24, 336);
    for (const y of [42, 241]) {
      steel(x - 6, y, 36, 22);
      dot(x + 12, y + 10, 5, "#132736");
    }
    for (let i = 0; i < 6; i++)
      rect(x + 6, 195 - i * 17, 12, 10, i < 6 * t ? "#a4ffe3" : "#304853", 2);
  }
  if (step === 0) {
    for (const x of [195, 320, 445]) {
      steel(x - 13, -10, 26, 44);
      steel(x - 30, 23, 60, 15);
      rect(x - 25, 36, 50, 8, "#e8ab46", 3);
      c.save();
      c.globalAlpha = active;
      for (let i = 0; i < 7; i++) {
        c.beginPath();
        c.moveTo(x - 18 + i * 6, 44);
        c.lineTo(x + (i - 3) * 31, 265);
        c.lineWidth = 3;
        c.strokeStyle = grad(x, 44, 0, 224, ["#c6ffff", "#28dfef22"]);
        c.stroke();
      }
      c.restore();
    }
    sprite(c, t < 0.85 ? 0 : 17, 320, 166 - 7 * Math.sin(t * 22) * active, 184);
    steel(100, 261, 440, 19);
    rect(89, 279, 462, 9, "#b57d2b");
    c.save();
    c.globalAlpha = active;
    for (let j = 0; j < 126; j++) {
      const f = (t * 4.7 + j * 0.211) % 1;
      const x = 195 + 125 * (j % 3) + Math.sin(j * 143) * (18 + f * 68);
      dot(x, 45 + f * 218, 1.6 + (j % 4) * 0.58, "#a2eff2ca");
    }
    for (let j = 0; j < 42; j++)
      dot(
        126 + j * 9.3,
        259 - Math.abs(Math.sin(j + 32 * t)) * 19,
        3 + (j % 4),
        "#c4ffff88"
      );
    c.restore();
  } else if (step === 1) {
    for (const sign of [-1, 1]) {
      c.save();
      c.translate(320, 0);
      c.scale(sign, 1);
      c.translate(92, 161);
      c.rotate(0.58);
      steel(-10, -163, 20, 181);
      rect(-7, -161, 7, 178, "#ffb441");
      c.restore();
    }
    c.save();
    c.beginPath();
    c.rect(0, 0, 640, 170);
    c.clip();
    sprite(c, 17, 320, 80 + 175 * clamp((t - 0.05) / 0.68), 148);
    c.restore();
    const cut = clamp((t - 0.11) * 1.36);
    for (let i = 0; i < 44; i++) {
      const v = (t - i * 0.016 - 0.08) * 6.4;
      if (v < 0 || v > 1) continue;
      c.save();
      c.translate(320 + Math.cos(i * 22) * (24 + v * 60), 167 + 116 * v * v);
      c.rotate(10 * v + i);
      rect(-4, -4, 11, 7, i % 2 ? "#72e8d7" : "#299caa", 1);
      c.restore();
    }
    for (const sign of [-1, 1]) {
      c.save();
      c.translate(320 + sign * 43, 163);
      c.rotate(-sign * t * 9);
      for (let i = 0; i < 10; i++) {
        c.rotate(Math.PI / 5);
        steel(-8, -46, 16, 18);
      }
      dot(0, 0, 37, "#526a72");
      dot(0, 0, 31, "#19363f");
      dot(0, 0, 23, "#e7a142");
      for (let i = 0; i < 4; i++) {
        c.rotate(Math.PI / 2);
        dot(0, 15, 4, "#59442d");
      }
      dot(0, 0, 8, "#d3e0d8");
      c.restore();
    }
    if (cut) sprite(c, 18, 320, 295 - cut * 62, cut * 190);
    steel(152, 284, 336, 13);
  } else {
    // Prepared flakes enter a heated barrel. The two halves of the
    // mould stay closed during filling and open to show the new planter.
    const feed = clamp(t * 3),
      open = clamp((t - 0.63) / 0.3);
    if (feed < 1) sprite(c, 18, 320, 32 + feed * 39, 115 * (1 - feed));
    steel(227, 65, 186, 28);
    steel(294, 91, 52, 49);
    for (let j = 0; j < 6; j++)
      rect(
        243 + 27 * j,
        70,
        15,
        14,
        t > 0.06 && t < 0.68 ? "#ffb446" : "#36565c",
        2
      );
    if (t > 0.13 && t < 0.68) {
      glow(320, 120, 110, "#ffbc4566");
      rect(313, 92, 14, 63, "#62e6d1");
    }
    if (t > 0.6) {
      c.save();
      c.beginPath();
      c.moveTo(241, 151);
      c.lineTo(399, 151);
      c.lineTo(380, 279);
      c.lineTo(260, 279);
      c.closePath();
      c.fillStyle = grad(241, 0, 158, 0, [
        "#0e4244",
        "#75d5c9",
        "#439f96",
        "#156062",
        "#0a3439",
      ]);
      c.fill();
      c.clip();
      for (let i = 0; i < 13; i++) {
        const dx = (i - 6) * 12;
        c.beginPath();
        c.moveTo(320 + dx, 160);
        c.lineTo(320 + dx * 0.75, 277);
        c.lineWidth = 4;
        c.strokeStyle = "#cafff72b";
        c.stroke();
      }
      for (let i = 0; i < 89; i++)
        dot(
          241 + ((i * 77) % 159),
          165 + ((i * 41) % 111),
          1.9,
          i % 2 ? "#d7c785" : "#196666"
        );
      c.restore();
      rect(
        233,
        141,
        174,
        21,
        grad(233, 0, 174, 0, ["#1f676a", "#7ed9c8", "#388d8e", "#0e545d"]),
        5
      );
      rect(249, 161, 143, 6, "#11243355", 2);
    }
    for (const sign of [-1, 1]) {
      const d = sign * open * 135;
      const x = (sign === 1 ? 320 : 195) + d;
      steel(x, 107, 125, 177, 4);
      rect(x + 8, 119, 109, 150, "#284550", 6);
      rect(x + 13, 124, 99, 140, "#365660", 6);
      for (const y of [145, 245])
        for (const dx of [30, 95]) dot(x + dx, y, 6, "#162f38");
      for (let i = 0; i < 5; i++)
        rect(
          x + 26,
          172 + i * 10,
          73,
          6,
          i < clamp((t - 0.08) * 2.2) * 5 ? "#81e8ca" : "#112b36",
          3
        );
    }
    steel(91, 284, 458, 16);
  }
  for (const x of [9, 631]) for (const y of [10, 300]) dot(x, y, 4, "#6a8788");
}
