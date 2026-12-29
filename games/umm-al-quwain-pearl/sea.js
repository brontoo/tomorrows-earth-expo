const { cos, sin, PI } = Math;
const seed = n => 0.5 + 0.5 * sin(3412.42 * n + 233.41 * sin(n * 8.82));
export function halo(c, x, y, w, h, col) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, col);
  g.addColorStop(1, "transparent");
  c.fillStyle = g;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}
export function fish(c, x, y, len, t, dir = 1, young = false) {
  // Body and caudal fin have separate rhythms. The narrow tail peduncle leads.
  c.save();
  c.translate(x, y);
  c.rotate(0.048 * sin(t * 0.53));
  c.scale(dir * len, len);
  const flap = sin(t),
    d = 0.49 - 0.12 * flap * flap;
  c.fillStyle = "#e6b544b8";
  c.strokeStyle = "#ffe793bb";
  c.lineWidth = 0.007;
  c.beginPath();
  c.moveTo(-0.21, 0.019);
  c.lineTo(-d, 0.16);
  c.lineTo(-d + 0.055, flap * 0.038);
  c.lineTo(-d, -0.16);
  c.lineTo(-0.21, -0.024);
  c.fill();
  c.stroke();
  c.fillStyle = young ? "#e4ae46" : "#749988";
  c.beginPath();
  c.moveTo(-0.23, -0.069);
  c.lineTo(0.01, -0.235);
  c.lineTo(0.17, -0.14);
  c.fill();
  c.beginPath();
  c.moveTo(-0.17, 0.076);
  c.lineTo(-0.14, 0.194);
  c.lineTo(0.073, 0.119);
  c.fill();
  const skin = c.createLinearGradient(0, -0.19, 0, 0.185);
  (young
    ? ["#ffdf72", "#ab8436", "#edb74b", "#ffe6a1", "#ae8861"]
    : ["#fbffd5", "#265d62", "#8ca28a", "#d0e2d0", "#6aa6ac"]
  ).forEach((v, i) => skin.addColorStop(i / 4, v));
  c.fillStyle = skin;
  c.beginPath();
  c.moveTo(-0.28, -0.02);
  c.bezierCurveTo(0.04, -0.23, 0.22, -0.255, 0.48, -0.014);
  c.bezierCurveTo(0.462, 0.087, 0.216, 0.202, 0.052, 0.155);
  c.lineTo(-0.28, 0.02);
  c.closePath();
  c.fill();
  c.stroke();
  c.save();
  c.clip();
  if (young)
    for (let i = -1; i < 3; i++) {
      c.fillStyle = "#202e36df";
      c.beginPath();
      c.moveTo(i * 0.133 - 0.021, -0.2);
      c.quadraticCurveTo(i * 0.13 - 0.076, -0.01, i * 0.145, 0.19);
      c.lineTo(i * 0.145 + 0.039, 0.19);
      c.quadraticCurveTo(i * 0.13 + 0.018, 0, i * 0.133 + 0.046, -0.2);
      c.fill();
    }
  for (let k = 0; k < 32; k++) {
    c.fillStyle = "#ffffe142";
    c.fillRect(
      seed(k) * 0.56 - 0.19,
      seed(k + 39) * 0.23 - 0.105,
      0.023,
      0.008
    );
  }
  c.restore();
  c.beginPath();
  c.moveTo(0.2, 0.005);
  c.lineTo(0.008, 0.126 + 0.022 * flap);
  c.lineTo(0.04, 0.006);
  c.fillStyle = "#9574359c";
  c.fill();
  for (const [r, f] of [
    [0.044, "#ffda77"],
    [0.03, "#00141e"],
    [0.01, "#fff"],
  ]) {
    c.fillStyle = f;
    c.beginPath();
    c.arc(0.345, r === 0.01 ? -0.039 : -0.026, r, 0, 7);
    c.fill();
  }
  c.restore();
}
export function water(c, t, left, w, quiet, modern = false) {
  c.save();
  c.globalCompositeOperation = "screen";
  // Multiple sun fans narrow, brighten, then fade with depth.
  for (const x of [230, 1160, 1860]) {
    if (x - left > w + 300 || x - left < -600) continue;
    for (let i = 0; i < 18; i++) {
      const f = seed(i),
        a = x + 150 * (f - 0.5) + 10 * sin(t * 0.59 + i),
        slant = (f - 0.35) * 0.87 + 0.09 * sin(t * 0.37 + i * 0.41);
      c.save();
      c.translate(a, -25);
      c.transform(1, 0, slant, 1, 0, 0);
      const radius = 7 + 42 * seed(i + 27),
        g = c.createLinearGradient(0, 0, 0, 520);
      g.addColorStop(0, "#fff5bb");
      g.addColorStop(1, "rgba(97,255,226,0)");
      c.globalAlpha =
        (0.028 + 0.036 * seed(i + 4)) *
        (0.65 + 0.35 * sin(i * 6.11 + t * 0.83));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-radius * 0.17, 0);
      c.lineTo(radius * 0.17, 0);
      c.lineTo(radius, 520);
      c.lineTo(-radius, 520);
      c.fill();
      c.restore();
    }
  }
  // Bright flecks at the surface and softly wandering light on the sand.
  for (let i = 0; i < 200; i++) {
    const x = seed(i) * 2172;
    if (x < left - 30 || x > left + w + 30) continue;
    const y = seed(i + 37) * 99,
      k = sin(t * (1.1 + seed(i + 80)) + i * 14);
    if (k < 0) continue;
    c.globalAlpha = 0.62 * k * k;
    halo(c, x + 7 * sin(i + t), y, 6 + seed(i + 11) * 26, 1.8, "#ffefbf");
  }
  for (let i = 0; i < 40; i++) {
    const x = seed(i + 89) * 2172;
    if (x < left - 140 || x > left + w + 140) continue;
    c.globalAlpha = 0.07 + 0.065 * cos(t * 1.3 + i * 21);
    halo(
      c,
      x + 23 * sin(t * 0.81 + i),
      539 + seed(i + 45) * 183 + 6 * sin(t + i),
      97,
      19,
      "#fff4bb"
    );
  }
  c.restore();
  c.save();
  for (let i = 0; i < 280; i++) {
    const z = seed(i + 54),
      x =
        (seed(i + 130) * 2172 + t * (0.7 + z * 4) - left * z * 0.064 + 2172) %
        2172,
      y = seed(i + 12) * 720 + 6 * sin(i + t * 0.56);
    if (x < left || x > left + w) continue;
    c.fillStyle = "#fffee3";
    c.globalAlpha = (0.09 + 0.27 * z) * (0.73 + 0.27 * sin(i + t));
    c.beginPath();
    c.arc(x, y, 0.38 + z * z * 1.26, 0, 7);
    c.fill();
  }
  if (!quiet)
    for (let j = 0; j < (modern ? 1 : 2); j++) {
      const d = j === 1 ? -1 : 1;
      c.globalAlpha = j ? 0.31 : 0.54;
      for (let i = 0; i < (modern ? 2 : j ? 19 : 11); i++) {
        const q =
          ((354 +
            i * (j ? 23 : 32) +
            seed(i + 9) * 24 +
            t * (j ? 43 : 67) +
            616 * j) %
            2390) -
          95;
        const x = d < 0 ? 2172 - q : q;
        if (x < left - 55 || x > left + w + 55) continue;
        fish(
          c,
          x,
          (j ? 226 : 339) +
            70 * seed(i) +
            sin(0.7 * t + i) * 7 +
            22 * sin(q * 0.006),
          (j ? 18 : 31) + seed(i + 10) * 24,
          t * 7 + i * 85,
          d
        );
      }
    }
  c.restore();
}
export function line(c, t) {
  // A descent weight on a separate line beside the dhow.
  const x = 1128 + 4 * sin(t * 0.63);
  c.save();
  halo(c, 1129, 569, 88, 15, "#0a2a2dd1");
  c.strokeStyle = "#32433a";
  c.lineWidth = 4.7;
  c.beginPath();
  c.moveTo(1061, 0);
  c.quadraticCurveTo(1112 + 9 * cos(t * 0.8), 248, x, 529);
  c.stroke();
  c.strokeStyle = "#b69358";
  c.lineWidth = 3.25;
  c.stroke();
  c.translate(-0.6, 0);
  c.strokeStyle = "#ffdc9a99";
  c.lineWidth = 1.9;
  c.setLineDash([2.5, 2]);
  c.stroke();
  c.setLineDash([]);
  c.translate(x, 519);
  c.rotate(0.07 * sin(0.86 * t));
  const g = c.createLinearGradient(0, -17, 4, 34);
  g.addColorStop(0, "#f3dda4");
  g.addColorStop(0.4, "#917a56");
  g.addColorStop(1, "#223835");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-27, 25);
  c.lineTo(-19, -7);
  c.quadraticCurveTo(-7, -16, 12, -11);
  c.bezierCurveTo(21, -7, 29, 16, 27, 25);
  c.quadraticCurveTo(27, 36, 13, 36);
  c.lineTo(-17, 35);
  c.quadraticCurveTo(-26, 35, -27, 25);
  c.fill();
  for (let i = 0; i < 118; i++) {
    c.fillStyle = i % 2 ? "#39231442" : "#fcf4bc48";
    c.fillRect(
      seed(i) * 36 - 18,
      seed(i + 49) * 36 - 5,
      1 + seed(i + 23) * 3,
      1.6
    );
  }
  c.strokeStyle = "#513723";
  c.lineWidth = 5;
  c.beginPath();
  c.ellipse(0, -10, 11, 16, -0.18, 0, 7);
  c.stroke();
  c.strokeStyle = "#eaca88";
  c.lineWidth = 2;
  c.stroke();
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(-22, i * 4 + 2);
    c.lineTo(20, i * 4 + 5);
    c.stroke();
  }
  c.restore();
}
export function beam(c, x, y, u, v) {
  c.save();
  c.translate(x, y);
  c.rotate(Math.atan2(v - y, u - x));
  const len = Math.min(268, Math.hypot(v - y, u - x) * 2);
  const g = c.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, "#fff5c6b0");
  g.addColorStop(0.36, "#ffedb533");
  g.addColorStop(1, "#ffdfa000");
  c.globalCompositeOperation = "screen";
  c.fillStyle = g;
  for (let j = 0; j < 12; j++) {
    const radius = len * (0.085 + j * 0.019);
    c.globalAlpha = 0.105 - 0.004 * j;
    c.beginPath();
    c.moveTo(0, -4);
    c.lineTo(len, -radius);
    c.lineTo(len, radius);
    c.lineTo(0, 4);
    c.fill();
  }
  c.globalAlpha = 0.68;
  halo(c, 0, 0, 27, 25, "#ffe295bd");
  c.restore();
}
export function bubbles(c, cloud, t) {
  c.save();
  for (const b of cloud) {
    const dt = t - b.start,
      y = b.y - (65 + b.r * 14) * dt - 12 * dt * dt,
      x =
        b.x +
        (b.drift || 0) * 0.31 * (1 - Math.exp(-dt / 0.31)) +
        5 * sin(dt * 5 + b.r) * dt +
        dt * 4;
    if (y < 0) continue;
    c.globalAlpha =
      0.74 * Math.min(1, y / 72, dt * 13, Math.max(0, (4 - dt) * 2));
    halo(c, x, y, b.r * 1.25, b.r * 1.18, "#0a4f6e91");
    c.strokeStyle = "#b8edff";
    c.lineWidth = 0.65;
    c.beginPath();
    c.ellipse(
      x,
      y,
      b.r * (1 + dt * 0.12),
      b.r * 0.87,
      0.32 * sin(dt * 7 + b.r),
      0,
      7
    );
    c.stroke();
    c.fillStyle = "#fff8dc";
    c.beginPath();
    c.arc(x - b.r * 0.32, y - b.r * 0.48, 0.39 + b.r * 0.24, 0, 7);
    c.fill();
  }
  c.restore();
}

// Low-profile moored loggers at the three sampling points. The beacon sits
// just above the seabed and pulses until its reading has been saved.
export function logger(c, x, y, t, recorded) {
  c.save();
  c.translate(x, y);
  halo(c, 4, 1, 62, 10, "#041719c9");
  c.fillStyle = "#112e31";
  c.beginPath();
  c.ellipse(0, -2, 26, 6, 0, 0, 2 * PI);
  c.fill();
  const steel = c.createLinearGradient(-13, 0, 13, 0);
  ["#152832", "#a3bdb5", "#f6f6d9", "#6b8786", "#294347", "#092630"].forEach(
    (color, i) => steel.addColorStop(i / 5, color)
  );
  c.fillStyle = steel;
  c.fillRect(-12, -52, 24, 45);
  c.fillRect(-17, -11, 34, 6);
  c.fillStyle = "#13282a";
  for (const h of [-14, -31, -50]) c.fillRect(-13, h, 26, 4);
  for (let i = 0; i < 4; i++) c.fillRect(-9 + i * 5, -25, 2, 7);
  c.fillStyle = "#a6762b";
  c.fillRect(-13, -45, 26, 10);
  c.fillStyle = "#ffe9ab";
  c.fillRect(-9, -45, 9, 10);
  c.fillStyle = steel;
  c.beginPath();
  c.ellipse(0, -52, 12, 3, 0, 0, 2 * PI);
  c.fill();
  c.fillStyle = recorded ? "#82f4bb" : "#afffee";
  c.beginPath();
  c.arc(0, -54, 4, 0, 2 * PI);
  c.fill();
  c.globalCompositeOperation = "screen";
  const intensity = recorded ? 6 : 11 + 5 * sin(t * 3.2);
  halo(c, 0, -54, intensity * 1.8, intensity, "#72ffdcaa");
  c.restore();
}
