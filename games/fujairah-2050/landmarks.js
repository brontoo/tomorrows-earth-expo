import * as T from "three";

// The signs are part of the buildings, so their perspective and shadows
// follow the geometry. Keep both scripts on the signs when the UI switches.
export function sign(
  group,
  x,
  y,
  z,
  w,
  h,
  label,
  colour,
  ink = "#fff7dd",
  floor = false
) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = Math.round((768 * h) / w);
  const g = canvas.getContext("2d"),
    H = canvas.height;
  g.fillStyle = colour;
  g.fillRect(0, 0, 768, H);
  g.strokeStyle = ink;
  g.fillStyle = ink;
  if (label === "bolt") {
    g.scale(7.68, H / 100);
    g.beginPath();
    for (const [x, y] of [
      [54, 9],
      [23, 57],
      [45, 57],
      [39, 91],
      [78, 39],
      [54, 39],
      [68, 9],
    ])
      g.lineTo(x, y);
    g.closePath();
    g.fill();
  } else if (label === "clock") {
    g.translate(384, 384);
    g.lineWidth = 35;
    g.beginPath();
    g.arc(0, 0, 356, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 12; i++) {
      g.fillRect(-10, -310, 20, i % 3 ? 40 : 80);
      g.rotate(Math.PI / 6);
    }
    g.lineWidth = 38;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-155, -92);
    g.lineTo(0, 0);
    g.lineTo(225, -130);
    g.stroke();
  } else {
    g.textAlign = "center";
    g.textBaseline = "middle";
    const lines = label.split("|");
    lines.forEach((text, i) => {
      g.font =
        "700 " +
        Math.floor(H * (i === 0 ? 0.45 : 0.4)) +
        "px " +
        (i ? "DM" : "Arabic") +
        ",sans-serif";
      g.fillText(text, 384, H * (i === 0 ? 0.29 : 0.78), 700);
    });
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map })
  );
  if (floor) m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  group.add(m);
}

export function schoolBus(parts, x, z) {
  const yellow = 0xffb515,
    trim = 0x172431,
    glass = 0x204258;
  const b = (u, y, v, w, h, d, c) =>
    parts.put("box", x + u, 6.13 + y, z + v, w, h, d, c);
  b(0, 0.56, 0, 10.9, 0.43, 2.36, trim);
  b(0, 1.08, 0, 11.12, 1.16, 2.52, yellow);
  b(0, 2.1, 0, 11.07, 1.21, 2.5, trim);
  b(0, 2.87, 0, 11.12, 0.4, 2.52, yellow);
  b(0, 3.1, 0, 10.85, 0.14, 2.3, 0xffcb3d);
  b(1, 3.24, 0, 3.5, 0.24, 1.64, 0xfff2c0);
  for (let j = 0; j < 6; j++)
    b(0.1 + j * 0.33, 3.375, 0, 0.14, 0.04, 1.24, 0x908776);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      const u = -4.74 + j * 1.36;
      b(u, 2.11, 1.257 * s, 1.21, 0.93, 0.036, glass);
      b(u, 2.44, 1.281 * s, 1.19, 0.16, 0.029, 0x54778a);
      b(u + 0.66, 2.12, 1.273 * s, 0.075, 1.26, 0.048, yellow);
    }
    for (const y of [0.78, 1.41]) b(0, y, s * 1.27, 11, 0.105, 0.045, trim);
    b(0, 1.09, s * 1.27, 3.8, 0.19, 0.048, trim);
    b(-5.56, 2.08, 0, 0.067, 1.42, 2.3, glass);
    b(-5.58, 2.91, 0, 0.05, 0.37, 1.76, trim);
    b(-5.61, 2.78, s * 1.32, 0.47, 0.08, 0.56, trim);
    b(-5.85, 2.51, s * 1.54, 0.16, 0.49, 0.19, trim);
    b(5.58, 1.09, s * 0.87, 0.05, 0.42, 0.3, 0xdd3520);
    b(-5.58, 0.87, 0.89 * s, 0.09, 0.33, 0.51, 0xfff6cf);
    b(-5.57, 1.15, 0, 0.06, 0.53, 1.13, trim);
    b(s * 5.52, 0.49, 0, 0.19, 0.22, 2.43, trim);
    for (const u of [-3.37, 3.43]) {
      for (const [offset, r, c] of [
        [1.17, 1.06, 0x191d23],
        [1.32, 0.6, 0xd7d7cf],
        [1.37, 0.28, trim],
      ])
        parts.put(
          "round",
          x + u,
          6.66,
          z + s * offset,
          r,
          offset === 1.17 ? 0.29 : 0.1,
          r,
          c,
          0,
          0,
          Math.PI / 2
        );
    }
  }
  b(-4.76, 1.51, -1.29, 1.07, 2.22, 0.05, trim);
  for (const u of [-5, -4.51]) b(u, 1.7, -1.33, 0.39, 1.65, 0.04, glass);
}

export function campus(parts) {
  const b = (...a) => parts.put("box", ...a),
    ivory = 0xfff2d1,
    teal = 0x117776,
    clay = 0xbf5031;
  // Two long teaching wings flank a fenced multi-use court.
  for (const x of [-58, -32]) {
    b(x, 9.66, 31, 10, 6.87, 17, ivory);
    for (const s of [-1, 1]) {
      for (const y of [8.2, 11.53]) {
        b(x + s * 5.02, y, 31, 0.18, 2.17, 16, 0x265064);
        b(x, y, 31 + s * 8.53, 9.2, 2.17, 0.18, 0x265064);
        for (let j = -4; j <= 4; j++)
          b(x + s * 5.17, y, 31 + j * 1.92, 0.33, 2.62, 0.14, ivory);
        for (let j = -2; j <= 2; j++)
          b(x + j * 2.2, y, 31 + s * 8.69, 0.17, 2.72, 0.35, ivory);
      }
      b(x + s * 5.22, 9.71, 31, 0.75, 0.64, 17.6, teal);
      b(x, 9.71, 31 + s * 8.71, 10.6, 0.64, 0.72, teal);
      for (let j = -1; j <= 1; j++)
        b(x + s * 5.25, 9.69, 31 + j * 7.94, 0.56, 6.94, 0.57, ivory);
      // Standing seam clay roofs, deep eaves and white fascias.
      const pitch = -s * 0.315;
      b(x + 2.76 * s, 14.16, 31, 5.87, 0.33, 18.7, clay, 0, pitch);
      b(x + 5.51 * s, 13.19, 31, 0.27, 0.39, 18.76, ivory);
      for (let k = -12; k <= 12; k++)
        b(
          x + 2.76 * s,
          14.39,
          31 + k * 0.75,
          5.87,
          0.11,
          0.105,
          0xec8956,
          0,
          pitch
        );
    }
    b(x, 15.17, 31, 0.35, 0.32, 18.95, 0xf39d63);
    for (const side of [-1, 1])
      for (let k = -4; k <= 4; k++)
        b(
          x + k,
          13.78 - 0.155 * Math.abs(k),
          31 + side * 8.48,
          1,
          1.53 - 0.29 * Math.abs(k),
          0.16,
          ivory
        );
  }
  b(-45, 6.28, 30, 13.8, 0.07, 10.6, teal);
  b(-45, 6.33, 30, 12.4, 0.045, 8.9, 0x49a89e);
  for (const s of [-1, 1]) {
    b(-45, 6.36, 30 + s * 4.45, 12.62, 0.03, 0.12, ivory);
    b(-45 + 6.25 * s, 6.36, 30, 0.12, 0.03, 9, ivory);
    b(-45 + 5.11 * s, 6.37, 30, 2.16, 0.045, 3.4, 0xe48748);
    b(-45 + 6.55 * s, 7.93, 30, 0.12, 3.26, 0.12, 0x123c42);
    b(-45 + 6.42 * s, 9.57, 30, 0.16, 1.14, 1.88, ivory);
    parts.put("round", -45 + s * 6.08, 9.32, 30, 0.56, 0.1, 0.56, clay);
  }
  b(-45, 6.36, 30, 0.12, 0.04, 9, ivory);
  parts.put("round", -45, 6.39, 30, 3.5, 0.055, 3.5, ivory);
  parts.put("round", -45, 6.43, 30, 3.18, 0.048, 3.18, teal);
  // Twin gate piers and clock above a shaded entrance.
  for (const x of [-51, -39]) {
    b(x, 10, 39.1, 2.6, 7.92, 3.54, teal);
    for (let j = -2; j <= 2; j++)
      b(x + j * 0.46, 10, 40.95, 0.19, 7.61, 0.26, 0xeda655);
  }
  b(-45, 13.71, 39.1, 15.46, 2.58, 3.7, teal);
  b(-45, 15.04, 39.1, 16, 0.35, 4, ivory);
  b(-45, 16.9, 39.1, 4.3, 3.68, 3.75, ivory);
  b(-45, 18.85, 39.1, 4.97, 0.34, 4.25, teal);
  b(-45, 19.2, 39.1, 4.25, 0.43, 3.63, clay);
  b(-45, 19.54, 39.1, 3.55, 0.34, 3.03, 0xe5844a);
  for (const side of [-1, 1]) {
    b(-45 + side * 8.3, 6.34, 43.51, 4.57, 0.21, 4.61, 0x658639);
    b(-45 + side * 13.26, 6.33, 43.51, 4.58, 0.22, 4.61, 0x88a84b);
  }
}

// Vaulted market halls with glazed ends and terracotta ribs leave the
// central skylight clear for the crane's narrow solar array.
export function marketRoof(parts) {
  const box = (...v) => parts.put("box", ...v);
  for (const s of [-1, 1]) {
    const x = 7.66 * s;
    for (let j = 0; j < 16; j++) {
      const a = ((j + 0.5) * Math.PI) / 16,
        u = x + 6.12 * Math.cos(a),
        y = 11.3 + 3.47 * Math.sin(a);
      const angle = Math.atan2(-3.47 * Math.cos(a), 6.12 * Math.sin(a));
      const len = Math.hypot(6.12 * Math.sin(a), 3.47 * Math.cos(a)) * 0.2;
      box(
        u,
        y,
        -2,
        len + 0.05,
        0.16,
        10.9,
        j % 2 ? 0xb54827 : 0xd76532,
        0,
        angle
      );
      for (const k of [-1, 1]) {
        box(u, y, -2 + k * 5.46, len + 0.15, 0.4, 0.26, 0xffd596, 0, angle);
      }
      const offset = 6.03 * ((j + 0.5) / 8 - 1),
        height = 3.32 * Math.sqrt(1 - (offset / 6.03) ** 2);
      for (const k of [-1, 1]) {
        box(
          x + offset,
          11.28 + height / 2,
          -2 + k * 5.23,
          0.77,
          height,
          0.18,
          0x175b5c
        );
        box(
          x + offset,
          11.28 + height / 2,
          -2 + k * 5.35,
          0.095,
          height,
          0.15,
          0xf4c079
        );
      }
    }
    // Paired sunshades at the forecourt.
    for (const u of [x - 1.72, x + 1.72]) {
      parts.put("round", u, 7.49, 6.6, 0.11, 2.67, 0.11, 0x57412b);
      for (let i = 0; i < 3; i++)
        parts.put(
          "round",
          u,
          8.8 + i * 0.2,
          6.6,
          3.19 - i * 0.89,
          0.23,
          3.19 - i * 0.89,
          i === 1 ? 0xffe7c8 : 0xd4582e
        );
      parts.put("round", u, 7, 6.6, 1.52, 0.18, 1.52, 0xffcf91);
    }
  }
  box(0, 10.2, 5.56, 5.05, 2.17, 0.38, 0x154d42);
  box(0, 11.38, 5.56, 5.44, 0.2, 0.58, 0xffd692);
}

export function solarPlaza(parts) {
  const box = (...v) => parts.put("box", ...v);
  for (const s of [-1, 1]) {
    const x = 7.1 * s;
    box(x, 6.29, -1, 12.12, 0.035, 9.9, 0x247864);
    for (let j = -2; j <= 2; j++)
      box(x + j * 3.03, 6.32, -1, 0.14, 0.04, 9.9, 0xf4f8e4);
    for (const z of [-6.82, 2.18]) {
      box(x, 10.47, z, 13.53, 0.72, 0.32, 0x0c5554);
      box(x, 10.53, z + 0.18, 13.6, 0.31, 0.11, 0x6ffac0);
    }
    for (const u of [x - 6.55, x + 6.55])
      box(u, 10.59, -2.32, 0.43, 0.78, 9.41, 0x10aba5);
    for (let i = -1; i <= 1; i++) {
      const u = x + i * 4.8;
      box(u, 7.64, -0.87, 1.16, 2.78, 0.5, 0x06af96);
      box(u, 7.01, -0.45, 0.76, 0.11, 0.36, 0x2dbb9c);
      for (const k of [-1, 1])
        box(u + k * 0.62, 7.39, -0.82, 0.09, 1.8, 0.13, 0x122c3a);
      box(u, 6.53, -0.82, 1.21, 0.16, 0.16, 0x122c3a);
    }
    // High contrast service pylons face arriving drivers.
    const u = s * 10.49;
    box(u, 9.99, 5.48, 2.46, 7.49, 1.01, 0xf6ffed);
    box(u, 10.27, 5.48, 2.58, 7.26, 0.85, 0x068c82);
    box(u, 13.96, 5.48, 2.72, 0.27, 1.2, 0x9ffdd7);
    box(u, 8.47, 6.03, 2, 0.97, 0.13, 0x115258);
    for (let j = -1; j <= 1; j++)
      box(u + j * 0.53, 8.47, 6.11, 0.27, 0.59, 0.08, 0x6bfbb5);
  }
}
