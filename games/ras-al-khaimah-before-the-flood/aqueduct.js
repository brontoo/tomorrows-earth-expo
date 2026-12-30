// Oblique survey projection of the diversion bridge. The open wadi intake
// is at u=246. The deck carries overflow over the berm to a stilling apron.
// Its near parapet and gate are painted after the water, in depth order.
export function inlet(ctx, flow, seconds, storage) {
  const q = Math.min(1, flow / 4.5),
    wet = flow > 0.005;
  const { sin, cos } = Math;
  const P = (u, v, z) => [462 + u - 0.434 * v, 275 + 0.319 * u + 0.546 * v - z];
  const path = (points, close = false) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (close) ctx.closePath();
  };
  function face(c, ...points) {
    path(
      points.map(p => P(...p)),
      true
    );
    ctx.fillStyle = c;
    ctx.fill();
  }
  function line(c, w, ...points) {
    path(points.map(p => P(...p)));
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  function ramp(a, b, colors) {
    const g = ctx.createLinearGradient(...P(...a), ...P(...b));
    colors.forEach((c, k) => g.addColorStop(k / (colors.length - 1), c));
    return g;
  }
  const stone = ["#f0d8b3", "#afa08d", "#786455"],
    dark = ["#74675a", "#4f473e", "#332d27"],
    steel = ["#a6b1b2", "#3f505b", "#22313b"],
    ochre = ["#ffdb7b", "#d39132", "#784322"];
  function block(x1, x2, v1, v2, base, top, palette = stone) {
    const [light, side, shade] = palette;
    face(shade, [x1, v1, base], [x1, v2, base], [x1, v2, top], [x1, v1, top]);
    face(
      ramp([x1, v2, top], [x1 - 0.29 * (top - base), v2, base], [side, shade]),
      [x1, v2, base],
      [x2, v2, base],
      [x2, v2, top],
      [x1, v2, top]
    );
    face(light, [x1, v1, top], [x2, v1, top], [x2, v2, top], [x1, v2, top]);
    line("#ffefd383", 0.65, [x1, v2, top], [x2, v2, top]);
  }
  ctx.save();
  ctx.lineJoin = "round";
  // Warm late-afternoon shadows on the gravel. The deck tapers into
  // the wadi bank, so both the drop and the shadow shorten upstream.
  ctx.save();
  ctx.shadowColor = "#2b1b13a8";
  ctx.shadowBlur = 5;
  face(
    "#32241b67",
    [-18, -15, -38],
    [221, -23, -12],
    [208, 25, -19],
    [-37, 33, -45]
  );
  ctx.restore();
  for (const u of [28, 78, 126, 174, 213]) {
    const depth = u > 200 ? 22 : u > 140 ? 31 : 41;
    const [cx, cy] = P(u - 2, 3, -depth - 2);
    const occlusion = ctx.createRadialGradient(cx, cy, 3, cx, cy, 27);
    occlusion.addColorStop(0, "#22150ce0");
    occlusion.addColorStop(1, "#25150700");
    ctx.fillStyle = occlusion;
    ctx.fillRect(cx - 27, cy - 27, 54, 54);
    block(u - 13, u + 11, -20, 20, -depth - 3, -depth + 2, dark);
    if (u < 90 && storage > 0.08) {
      ctx.fillStyle = "rgba(103,89,63," + Math.min(0.87, storage) + ")";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 22, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    block(u - 10, u + 10, -19, 19, -depth + 1, -depth + 6);
    block(u - 6, u + 6, -15, 15, -depth + 6, -11);
    face(
      "#2d211d65",
      [u - 6, 15, -12],
      [u + 6, 15, -12],
      [u + 6, 15, -22],
      [u - 6, 15, -18]
    );
    block(u - 11, u + 11, -21, 21, -15, -10);
    block(u - 9, u + 9, -19, 19, -10, -8, dark);
  }
  // The energy-dissipation apron sits on the basin floor.
  const depth = -36 + storage * 20;
  if (storage < 0.24) {
    ctx.save();
    ctx.globalAlpha = 1 - storage / 0.24;
    block(-35, 11, -25, 25, -40, -36, dark);
    for (let j = -18; j <= 19; j += 9) block(-27, -21, j - 2, j + 2, -36, -31);
    ctx.restore();
  }
  block(0, 224, -23, 23, -9, 0);
  // Flared end walls and wing walls at the stream.
  function wing(v) {
    const bank = v * 18,
      rim = v * 24,
      tip = v * 38;
    face(
      "#6b5849",
      [220, bank, -12],
      [248, tip, -8],
      [248, tip, 5],
      [220, bank, 10]
    );
    face(
      "#e5d0ad",
      [220, rim, 10],
      [245, tip + v * 6, 5],
      [248, tip, 5],
      [220, bank, 10]
    );
  }
  wing(-1);
  // Across the channel, perpendicular to the deck in screen space.
  face(
    ramp([41, -19, 0], [50, 19, 0], ["#463931", "#9b8971", "#afa28e"]),
    [0, -20, 0],
    [222, -20, 0],
    [255, -33, -3],
    [255, 33, -3],
    [222, 20, 0],
    [0, 20, 0]
  );
  for (let u = 10; u < 240; u += 12)
    line("#433a3438", 0.85, [u, -19, 0.2], [u, 19, 0.2]);
  block(0, 222, -24, -18, 0, 10);
  // Dark railing and sunlit safety rail along the back maintenance walk.
  function rail(v) {
    for (let a = 4; a < 218; a += 14) {
      line("#3f403b", 1.55, [a, v, 10], [a, v, 18]);
      line("#eac18a", 0.48, [a + 0.7, v, 11], [a + 0.7, v, 18]);
    }
    for (let z of [14, 18]) {
      line("#4a4541", 1.4, [3, v, z], [215, v, z]);
      line("#f5bb62", 0.8, [3, v, z + 0.6], [215, v, z + 0.6]);
    }
  }
  rail(-22);
  block(157, 180, -28, -16, -8, 34);
  if (wet) {
    const level = 1 + q * 6;
    face(
      ramp(
        [42, -18, level],
        [50.5, 18, level],
        ["#554033", "#91765b", "#b69c77", "#947350", "#654e3b"]
      ),
      [0, -18, level],
      [220, -18, level],
      [257, -32, 0],
      [257, 32, 0],
      [220, 18, level],
      [0, 18, level]
    );
    // Faster central current, finer eddies at the two retaining walls.
    for (let i = 0; i < 320; i++) {
      const v = sin(i * 12.77) * 16.7,
        velocity = (65 + 53 * q) * (1 - 0.42 * (v / 17) ** 2);
      const u = 244 - ((i * 37.37 + velocity * seconds) % 244);
      const z = level + 0.68 * sin(seconds * 9 + i);
      line(
        i % 4 ? "#f5dec973" : "#49361a88",
        0.45 + (i % 3) * 0.3,
        [u, v, z],
        [Math.max(0, u - 2 - (i % 9)), v + 0.9 * sin(i), z]
      );
    }
    // Gravity bends the falling sheet. It shortens as the pool rises.
    const reach = 8 + 10 * q;
    for (let i = 0; i < 54; i++) {
      const v = -17 + (34 * i) / 53;
      const strip = [];
      for (let j = 0; j <= 9; j++) {
        const f = j / 9;
        strip.push([
          -reach * f,
          v * (1 + 0.14 * f),
          level + (depth - level) * f * f,
        ]);
      }
      line(
        i % 4 === 0 ? "#fff5dcd9" : i % 3 ? "#ccb493" : "#a2927f",
        1.55,
        ...strip
      );
      const l = (i * 0.37 + seconds * 2.7) % 1;
      line(
        "#fff6dcba",
        0.87,
        [-reach * l, v, level + (depth - level) * l * l],
        [-reach * l - 1, v, level + (depth - level) * l * l - 3]
      );
    }
    for (let i = 0; i < 11; i++) {
      const t = (i / 11 + seconds * 0.48) % 1;
      const [x, y] = P(-reach - 3 - 21 * t, 0, depth);
      ctx.beginPath();
      ctx.ellipse(x, y, 8 + t * 21, 5 + t * 10, 0.14, 0.55, 5.5);
      ctx.lineWidth = 1.5 - 0.8 * t;
      ctx.strokeStyle = "rgba(255,244,218," + 0.52 * (1 - t) + ")";
      ctx.stroke();
    }
    for (let i = 0; i < 85; i++) {
      const [x, y] = P(
        -reach + cos(i * 79 + seconds * 7) * (3 + 5 * q),
        19 * sin(i * 53),
        depth + 4 * sin(seconds * 8 + i)
      );
      ctx.beginPath();
      ctx.ellipse(
        x,
        y,
        1.3 + (i % 4),
        0.65 + (i % 3) * 0.44,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = i % 3 ? "#fff1d5a8" : "#e3dbbd87";
      ctx.fill();
    }
  }
  // Sliding steel gate is raised only while the model diverts water.
  const lift = wet ? 6 + q * 10 : 0;
  block(166, 170, -17, 18, lift, lift + 14, steel);
  for (let z = 1; z < 16; z += 4)
    line("#87969c", 1.3, [165, -17, lift + z], [165, 18, lift + z]);
  for (const v of [-9, 9]) block(166, 168, v, v + 1, lift + 14, 35, steel);
  wing(1);
  face(
    ramp([222, 24, 9], [221, 24, -11], stone.slice(1)),
    [220, 24, 10],
    [245, 44, 5],
    [245, 44, -7],
    [220, 24, -12]
  );
  line("#ffefcc", 1, [220, 24, 10], [245, 44, 5]);
  block(0, 222, 18, 24, 0, 10);
  // Concrete form ties and weathering below the cap.
  for (let i = 0; i < 460; i++) {
    const [x, y] = P((i * 79.143) % 221, 24, 7 - ((i * 15.156) % 15));
    ctx.fillStyle = i % 2 ? "#24170c32" : "#ffefdb38";
    ctx.fillRect(x, y, 1 + (i % 3) * 0.5, 0.6);
  }
  for (let u = 4; u < 221; u += 8) {
    for (let z of [-5, 5]) {
      const [x, y] = P(u, 24, z);
      ctx.fillStyle = "#392b2296";
      ctx.fillRect(x, y, 1.25, 1.25);
    }
  }
  for (let x = 0; x < 222; x += 25) {
    line("#382c244d", 1, [x, 24, -8], [x, 24, 10], [x, 18, 10]);
    line("#f7deb064", 0.7, [x + 1, 24, -8], [x + 1, 24, 10]);
  }
  block(0, 223, 18, 25, 9, 11);
  line("#392b2391", 1.2, [0, 24, 8.3], [221, 24, 8.3]);
  rail(22);
  block(157, 180, 16, 28, -9, 34);
  for (const v of [-29, 15]) {
    block(155, 182, v, v + 14, 32, 35, dark);
    block(155, 182, v, v + 14, 35, 37);
  }
  block(163, 174, -28, 28, 36, 40, ochre);
  for (let v of [-11, 11]) {
    block(163, 174, v - 4, v + 4, 40, 47, steel);
    block(163, 174, v - 4, v + 4, 47, 48, ochre);
  }
  for (let x of [162, 167]) line("#332e26", 1.15, [x, 28, -4], [x, 28, 33]);
  for (let z = 0; z < 34; z += 4)
    line("#ead6ab", 0.94, [162, 28, z], [167, 28, z]);
  ctx.restore();
}
