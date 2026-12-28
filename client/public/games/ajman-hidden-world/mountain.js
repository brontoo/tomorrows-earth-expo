// Ground coordinates are mapped to the same ledge in both orientations.
// They are illustrative units, not metres or field measurements.
const sunLab = (() => {
  const sites = [
    [222, 390],
    [500, 428],
    [778, 390],
    [500, 249],
  ];
  const dawn = [0, -1, 1, -1];
  const names = ["A", "B", "C", "☀"];
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = x => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  };
  function footprint(type, angle) {
    const width = [131, 128, 200][type],
      depth = [93, 94, 79][type];
    const a = type === 2 ? angle : 0;
    return [Math.cos(a), Math.sin(a), 1 / width, 1 / depth];
  }
  // The same footprints drive the temperature raster, probe readings and
  // crossing test. Shade is strongest in the centre with a soft penumbra.
  function model(plan, angle, hour = 14, loss = 0) {
    const hot = 38 + 10 * smooth((hour - 9) / 5);
    const shapes = [];
    plan.forEach((type, i) => {
      if (type < 0) return;
      const [x, y] = sites[i],
        [cos, sin, sx, sy] = footprint(type, angle);
      shapes.push({
        x,
        y,
        cos,
        sin,
        sx,
        sy,
        cooling: (hot - ([31, 32, 31][type] - (14 - hour) * 0.8)) * (1 - loss),
      });
    });
    function temp(x, y) {
      const base =
        hot +
        0.72 * Math.sin(x * 0.014 + y * 0.022) +
        0.8 * Math.cos(y * 0.039 - x * 0.004);
      let t = base;
      for (const f of shapes) {
        const dx = x - f.x,
          dy = y - f.y;
        const a = (dx * f.cos + dy * f.sin) * f.sx,
          b = (dy * f.cos - dx * f.sin) * f.sy;
        const q = a * a + b * b;
        if (q < 1.42)
          t = Math.min(t, base - f.cooling * (1 - smooth((q - 0.78) / 0.64)));
      }
      return t;
    }
    const readings = sites.map(([x, y]) => Math.round(temp(x, y)));
    const gaps = [];
    let peak = 0;
    for (let k = 0; k < 2; k++) {
      const [x, y] = sites[k],
        [X, Y] = sites[k + 1];
      let worst = { temp: -Infinity };
      for (let j = 0; j <= 100; j++) {
        let a = mix(x, X, j / 100),
          b = mix(y, Y, j / 100),
          v = temp(a, b);
        if (v > worst.temp) worst = { temp: v, x: a, y: b };
      }
      peak = Math.max(peak, worst.temp);
      if (Math.round(worst.temp) > 35) gaps.push(worst);
    }
    return {
      temp,
      readings,
      peak: Math.round(peak),
      gaps,
      pass: !gaps.length && readings[3] >= 40,
    };
  }
  return { mix, smooth, model, sites, dawn, names };
})();

const mountainArt = (() => {
  const { mix, smooth, model, sites } = sunLab;
  const { sin, cos, PI, min, max, abs, sqrt } = Math;
  const tau = Math.PI * 2;
  const sheet = new Image(),
    cliff = new Image(),
    cover = new Image(),
    badge = new Image();
  sheet.src = "shelters.webp";
  cliff.src = "ledge.webp";
  cover.src = "heat-cover.webp";
  badge.src = "engineer.webp";
  const ready = Promise.all(
    [sheet, cliff, cover, badge, tiles[3]].map(a => a.decode())
  ).then(
    () => true,
    () => false
  );
  const crops = [
    [5, 309, 505, 458],
    [487, 340, 577, 403],
    [1066, 341, 451, 440],
  ];
  const rng = n => {
    let a = sin(n * 405.23 + 177.9) * 11139;
    return a - Math.floor(a);
  };
  const newCanvas = () => document.createElement("canvas");
  const field = newCanvas(),
    layer = newCanvas();
  let fieldPixels,
    cacheKey = "",
    baseKey = "";
  let c, w, h, u, t;
  function stroke(points, col, thick) {
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = col;
    c.lineWidth = thick;
    c.beginPath();
    c.moveTo(...points[0]);
    for (let n = 1; n < points.length; n++) c.lineTo(...points[n]);
    c.stroke();
  }
  function oval(x, y, rx, ry, color, a = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, a, 0, tau);
    c.fill();
  }
  function glow(x, y, rx, ry, col, alpha, tilt = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(" + col + "," + alpha + ")");
    g.addColorStop(0.54, "rgba(" + col + "," + alpha * 0.6 + ")");
    g.addColorStop(1, "rgba(" + col + ",0)");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  const pieces = [];
  function piece(k) {
    if (!pieces[k]) {
      const tile = newCanvas(),
        [x, y, w, h] = crops[k];
      tile.width = w;
      tile.height = h;
      const pen = tile.getContext("2d");
      pen.translate(-x, -y);
      if (k < 2)
        pen.clip(
          new Path2D(
            k === 0
              ? "M0 300H511V528L464 574V800H0Z"
              : "M514 300H1065V777H480V548L514 530Z"
          )
        );
      pen.drawImage(sheet, 0, 0);
      pieces[k] = tile;
    }
    return pieces[k];
  }
  function photo(k, x, y, size) {
    const rect = crops[k],
      ht = (size * rect[3]) / rect[2];
    c.drawImage(piece(k), x - size / 2, y - ht, size, ht);
  }
  function thumbnail(canvas, k) {
    const pen = canvas.getContext("2d");
    pen.clearRect(0, 0, 120, 98);
    const [x, y, w, h] = crops[k];
    const s = Math.min(116 / w, 96 / h);
    pen.drawImage(piece(k), (120 - w * s) / 2, (98 - h * s) / 2, w * s, h * s);
  }
  function coverImage(pen, art, W, H, fx, fy) {
    const s = Math.max(W / art.naturalWidth, H / art.naturalHeight);
    pen.drawImage(
      art,
      (W - art.width * s) * fx,
      (H - art.height * s) * fy,
      art.width * s,
      art.height * s
    );
  }
  function air(intro = false) {
    c.save();
    c.globalCompositeOperation = "screen";
    glow(
      w * 0.11,
      h * 0.05,
      w * 0.54,
      h * 0.8,
      "255,195,90",
      0.115 + 0.032 * sin(t * 0.72)
    );
    for (let j = 0; j < 46; j++) {
      const x = w * ((rng(j) + t * (0.007 + rng(j + 9) * 0.012)) % 1),
        y = h * (0.86 * rng(j + 12) + 0.03 + 0.03 * sin(t * 1.14 + j));
      const r = (0.003 + 0.007 * rng(j + 5)) * u,
        alpha = 0.14 + (sin(t * 1.34 + j) + 1) * 0.214;
      oval(x, y, r, r, "rgba(255,227,144," + alpha + ")");
      if (j % 3 === 0) glow(x, y, r * 3, r * 3, "255,216,134", alpha * 0.55);
    }
    if (intro) {
      for (let n = 0; n < 5; n++) {
        const r = 0.18 + 0.039 * n + 0.014 * cos(t * 0.38 + n),
          end = (r + 0.22) * w;
        const beam = c.createLinearGradient(0, 0, 0, h * 0.7);
        beam.addColorStop(0, "#fff2af18");
        beam.addColorStop(1, "#ffe47900");
        c.beginPath();
        c.moveTo(r * w, 0);
        c.lineTo((r + 0.011) * w, 0);
        c.lineTo(end + w * 0.055, h * 0.73);
        c.lineTo(end, h * 0.73);
        c.fillStyle = beam;
        c.fill();
      }
    }
    c.restore();
  }
  function background(pen, W, H) {
    // Keep the mountain horizon locked above the play surface on wide views.
    const ratio = W / H;
    if (ratio > 1.79) pen.drawImage(cliff, 0, 0, W, H);
    else coverImage(pen, cliff, W, H, 0.55, 0.36);
  }
  const palette = [
    [20, 30, 85],
    [36, 68, 166],
    [20, 154, 222],
    [73, 227, 236],
    [92, 80, 178],
    [178, 47, 122],
    [222, 51, 61],
    [255, 114, 30],
    [255, 194, 50],
    [255, 247, 163],
  ];
  const lut = Array.from({ length: 256 }, (_, i) => {
    const f = (i / 255) * 8.9999,
      j = Math.floor(f);
    return palette[j].map((v, k) => mix(v, palette[j + 1][k], f - j));
  });
  // Texture is sampled once at resize, then a cached false-colour field is
  // recalculated only when sun exposure or shelter geometry actually changes.
  function heatmap(data, key, draft) {
    const width = Math.min(draft ? 406 : 1120, Math.round(w * 1.4)),
      height = Math.round((width * h) / w);
    const id = width + "x" + height;
    if (baseKey !== id) {
      baseKey = id;
      field.width = layer.width = width;
      field.height = layer.height = height;
      const pen = field.getContext("2d", { willReadFrequently: true });
      background(pen, width, height);
      fieldPixels = pen.getImageData(0, 0, width, height).data;
      cacheKey = "";
    }
    if (cacheKey !== key) {
      cacheKey = key;
      const l = layer.getContext("2d"),
        pixels = l.createImageData(width, height),
        out = pixels.data;
      for (let y = 0; y < height; y++) {
        const v = y / height;
        for (let x = 0; x < width; x++) {
          const n = (y * width + x) * 4;
          const lum =
            fieldPixels[n] * 0.4 +
            fieldPixels[n + 1] * 0.47 +
            fieldPixels[n + 2] * 0.13;
          const edge =
            0.325 + 0.035 * cos((5 * x) / width) + 0.043 * (lum < 134);
          const temp = mix(
            25 + lum * 0.027,
            data.temp((x / width) * 1000, v * 600),
            smooth((v - edge + 0.012) / 0.056)
          );
          const heat = Math.min(
            255,
            Math.max(0, Math.round((temp - 25) * 10 + (lum - 168) * 0.067))
          );
          const tone = lut[heat],
            shade = 0.71 + lum * 0.00165;
          out[n] = tone[0] * shade;
          out[n + 1] = tone[1] * shade;
          out[n + 2] = tone[2] * shade;
          out[n + 3] = 255;
        }
      }
      l.putImageData(pixels, 0, 0);
    }
    c.drawImage(layer, 0, 0, w, h);
  }
  function groundShadow(x, y, type, angle) {
    c.save();
    c.translate(x, y);
    c.scale(w / 1000, h / 600);
    c.rotate(type === 2 ? angle : 0);
    glow(0, 0, type === 2 ? 230 : 164, type === 2 ? 97 : 112, "32,22,37", 0.64);
    glow(
      -24,
      -13,
      type === 2 ? 180 : 114,
      type === 2 ? 61 : 65,
      "21,13,19",
      0.38
    );
    c.restore();
  }
  // A stretched fabric sail rotates around a vertical axis. Perspective
  // projection separately handles each post, rope, hem and the sagging cloth.
  function canopy(x, y, a) {
    const cs = cos(a),
      sn = sin(a);
    function corner(dx, dy, z = 0) {
      return [
        x + ((dx * cs - dy * sn - 32) * w) / 1000,
        y + ((dx * sn + dy * cs - 18) * h) / 600 - z * u,
      ];
    }
    const posts = [
      [-157, -45, 0.43],
      [163, -28, 0.35],
      [48, 62, 0.4],
      [-135, 41, 0.32],
    ];
    const roof = posts.map(p => corner(...p));
    const feet = posts.map(([a, b]) => corner(a, b));
    function pole(i) {
      const [X, Y] = feet[i],
        [A, B] = roof[i],
        d = u * 0.013;
      glow(X, Y, d * 3, d * 1.3, "24,14,5", 0.62);
      stroke(
        [
          [X, Y],
          [A, B - d],
        ],
        "#6c361c",
        d * 2.25
      );
      stroke(
        [
          [X - d * 0.52, Y],
          [A - d * 0.52, B - d],
        ],
        "#c38146",
        d
      );
      stroke(
        [
          [X - d * 0.88, Y],
          [A - d * 0.88, B - d],
        ],
        "#f6c182",
        d * 0.24
      );
      oval(A, B - d, d, d * 0.48, "#e6af69");
    }
    const sorted = [0, 1, 2, 3].sort((i, j) => feet[i][1] - feet[j][1]);
    sorted.slice(0, 2).forEach(pole);
    const fabric = new Path2D();
    fabric.moveTo(...roof[0]);
    for (let i = 0; i < 4; i++) {
      const [a, b] = roof[i],
        [e, f] = roof[(i + 1) % 4];
      fabric.quadraticCurveTo(
        mix((a + e) / 2, x, 0.095),
        (b + f) / 2 + 0.046 * u,
        e,
        f
      );
    }
    const g = c.createLinearGradient(0, y - u * 0.7, 0, y - u * 0.03);
    g.addColorStop(0, "#fff0c0");
    g.addColorStop(0.45, "#e8b777");
    g.addColorStop(0.75, "#f9e5ac");
    g.addColorStop(1, "#b47848");
    c.fillStyle = g;
    c.fill(fabric);
    c.strokeStyle = "#ab723c";
    c.lineWidth = max(1, u * 0.013);
    c.stroke(fabric);
    c.strokeStyle = "#ffecb2";
    c.lineWidth = max(0.7, u * 0.006);
    c.stroke(fabric);
    c.save();
    c.clip(fabric);
    for (let j = 0; j < 37; j++) {
      const f = j / 37;
      stroke(
        [
          [mix(roof[0][0], roof[1][0], f), mix(roof[0][1], roof[1][1], f)],
          [mix(roof[3][0], roof[2][0], f), mix(roof[3][1], roof[2][1], f)],
        ],
        j % 9 ? "#fff9cf31" : "#95512242",
        max(0.6, u * 0.003)
      );
    }
    c.restore();
    sorted.slice(2).forEach(pole);
    for (const [a, b] of roof)
      for (let j = 0; j < 3; j++)
        stroke(
          [
            [a - u * 0.014, b + j * u * 0.008],
            [a + u * 0.014, b + j * u * 0.008],
          ],
          j === 1 ? "#936439" : "#f5d295",
          max(1, u * 0.007)
        );
  }
  function putShade(i, k, a, progress) {
    const x = (w * sites[i][0]) / 1000,
      y = (h * sites[i][1]) / 600;
    c.save();
    c.globalAlpha *= progress;
    c.translate(0, -u * 0.14 * (1 - progress));
    if (k === 2) canopy(x, y, a);
    else {
      const X = x - u * (k === 0 ? 0.19 : 0.12),
        Y = y + u * 0.048;
      glow(X, Y - u * 0.046, u * 0.43, u * 0.09, "20,11,3", 0.73);
      photo(k, X, Y, u * (k === 0 ? 0.94 : 1.015));
    }
    c.restore();
  }
  // The exposed slab is the permanent basking site, even when the
  // surrounding shelters are removed. Sample its grain from the local rock.
  function baskingSlab(heat) {
    c.save();
    c.translate(w * 0.5, h * 0.415);
    c.scale(u / 200, u / 200);
    c.globalAlpha *= 1 - heat * 0.71;
    function stone(X, Y, scale) {
      c.save();
      c.translate(X, Y);
      c.scale(scale, scale);
      glow(15, 5, 103, 29, "60,28,16", 0.62);
      glow(3, 2, 74, 20, "37,15,10", 0.59);
      const face = new Path2D(
        "M-68 -14L-51 -31L-18 -38L20 -40L49 -36L66 -23L63 -8L45 1L3 8L-44 6L-60 1Z"
      );
      const top = new Path2D(
        "M-68 -14L-51 -31L-18 -38L20 -40L49 -36L64 -25L40 -14L-8 -6L-52 -6Z"
      );
      c.save();
      c.clip(face);
      c.drawImage(piece(0), 80, 184, 199, 90, -71, -44, 146, 60);
      c.fillStyle = "#5c2d1d59";
      c.fill(face);
      c.clip(top);
      c.drawImage(piece(0), 103, 128, 211, 86, -70, -45, 143, 52);
      const sun = c.createLinearGradient(-42, -39, 12, 2);
      sun.addColorStop(0, "#ffdc9180");
      sun.addColorStop(1, "#dfa25b42");
      c.fillStyle = sun;
      c.fill(top);
      c.restore();
      stroke(
        [
          [-64, -16],
          [-51, -7],
          [-10, -7],
          [40, -14],
          [62, -25],
        ],
        "#ffd393b5",
        1.35
      );
      c.restore();
    }
    stone(0, -2, 1);
    stone(-74, 1, 0.21);
    stone(56, 8, 0.33);
    stone(80, 5, 0.09);
    stone(-43, 10, 0.13);
    c.restore();
  }
  function climate(shade, plan, angle, opacity, heat, key, draft, arrival) {
    background(c, w, h);
    baskingSlab(0);
    if (heat < 1) {
      c.save();
      c.globalAlpha = opacity;
      plan.forEach((type, i) => {
        if (type >= 0)
          groundShadow(
            (w * sites[i][0]) / 1000,
            (h * sites[i][1]) / 600,
            type,
            angle
          );
      });
      c.restore();
    }
    if (heat > 0) {
      c.save();
      c.globalAlpha = heat;
      heatmap(shade, key, draft);
      c.restore();
      if (heat > 0.92) {
        c.save();
        c.globalAlpha = (heat - 0.92) / 0.08;
        baskingSlab(heat);
        c.restore();
      }
    }
    c.save();
    c.globalAlpha = 1 - 0.51 * heat;
    for (let i of [3, 0, 2, 1])
      if (plan[i] >= 0)
        putShade(i, plan[i], angle, opacity * (arrival[i] ?? 1));
    c.restore();
  }
  // Alternating diagonal footfalls track distance, so a resting animal never
  // runs in place. The tail trails the spine with progressively delayed phase.
  function agama(x, y, angle, walk, speed) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const s = u / 222;
    c.scale(s, s * 0.82);
    const phase = (walk * PI * 2) / 39,
      sway = sin(phase) * speed;
    glow(-6, 6, 59, 21, "26,12,2", 0.7);
    for (let n = 35; n >= 0; n--) {
      const f = n / 35,
        X = -25 - n * 2.52,
        Y =
          sin(f * 4 + t * 0.77) * f * 16 +
          sin(phase - f * 4) * speed * (3 + f * 6);
      const r = 10 - 9.12 * f;
      oval(X + 3, Y + 4, r + 1, r * 0.96, "#2e1b1960");
      oval(X, Y, r + 1, r, n % 7 < 4 ? "#936033" : "#493432");
      oval(X, Y - r * 0.35, r, r * 0.41, n % 7 < 4 ? "#d6a762" : "#91654c");
    }
    for (let side of [-1, 1])
      for (let fore of [-1, 1]) {
        const a = phase + (side === fore ? 0 : PI),
          stride = sin(a) * speed,
          lift = max(0, cos(a)) * speed;
        const base = [fore * 23, side * 9 + sway * fore * 3],
          knee = [fore * 17 - fore * 6 + stride * 7, side * (23 + 4 * lift)],
          foot = [fore * 24 + stride * 10, side * (31 - 5 * lift)];
        stroke([base, knee, foot], "#472b1b", 8);
        stroke([base, knee, foot], "#996035", 6);
        stroke([base, [knee[0] - 1, knee[1] - 1], foot], "#e4a95f", 2.3);
        for (let j = -2; j <= 2; j++) {
          const dx = j * 2.6 + 2 * fore,
            dy = side * (9 - abs(j) * 2);
          stroke(
            [
              foot,
              [foot[0] + dx, foot[1] + dy],
              [foot[0] + dx + 2, foot[1] + dy + side],
            ],
            "#492f1e",
            1.8
          );
          stroke([foot, [foot[0] + dx, foot[1] + dy]], "#d7a063", 0.8);
        }
      }
    const breath = 1 + sin(3.3 * t) * 0.026;
    c.save();
    c.rotate(sway * 0.11);
    const grad = c.createLinearGradient(0, -16, 0, 18);
    for (const [m, col] of [
      [0, "#fde08e"],
      [0.22, "#c5833f"],
      [0.55, "#97623b"],
      [1, "#361f1c"],
    ])
      grad.addColorStop(m, col);
    oval(-1, 0, 34, 16.5 * breath, grad);
    for (let n = 0; n < 78; n++) {
      const x = rng(n) * 58 - 29,
        yy = (rng(n + 1) * 2 - 1) * sqrt(1 - (x * x) / 992) * 13;
      oval(
        x,
        yy,
        2.5,
        1.8,
        n % 5 === 0 ? "#221921" : n % 3 ? "#fcdc8580" : "#684435"
      );
    }
    c.translate(22, 0);
    c.rotate(0.09 * sin(t * 2.1) + sway * 0.06);
    const head = c.createLinearGradient(0, -16, 0, 14);
    head.addColorStop(0, "#7fdfda");
    head.addColorStop(0.38, "#238aab");
    head.addColorStop(0.86, "#125772");
    head.addColorStop(1, "#092937");
    c.beginPath();
    c.moveTo(-8, 0);
    c.bezierCurveTo(-9, -23, 26, -17, 36, -4);
    c.quadraticCurveTo(42, 3, 28, 9);
    c.bezierCurveTo(11, 18, -9, 16, -8, 0);
    c.fillStyle = head;
    c.fill();
    c.strokeStyle = "#332828";
    c.lineWidth = 1;
    c.stroke();
    for (let i = 0; i < 37; i++)
      oval(
        rng(i) * 23 - 3,
        rng(i + 32) * 18 - 9,
        1.17,
        0.86,
        i % 4 ? "#73bac7" : "#ffe392"
      );
    for (const d of [-1, 1]) {
      oval(21, d * 9, 5, 4.1, "#d59943");
      oval(22, d * 9, 3.6, 3.3, "#211616");
      oval(23, d * 9 - 1, 1.4, 1.2, "#fff1c8");
      oval(32, d * 3, 1.4, 1.2, "#123336");
    }
    c.restore();
    c.restore();
  }
  function beetle(x, y, a, walk) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    const s = u / 302;
    c.scale(s, s);
    glow(3, 5, 45, 24, "28,13,9", 0.71);
    for (let side of [-1, 1])
      for (let j = -1; j <= 1; j++) {
        const phase = walk * 0.32 + (j === 0 ? 0 : PI) + (side > 0 ? PI : 0),
          v = sin(phase) * 4;
        const foot = [19 * j + v, (20 + 2 * cos(phase)) * side];
        stroke(
          [
            [j * 10, 0],
            [j * 14 + v * 0.5, side * 15],
            foot,
            [foot[0] + j * 4, foot[1] + 2 * side],
          ],
          "#321d14",
          2.7
        );
      }
    c.drawImage(tiles[3], 640, 720, 579, 270, -32, -16, 64, 32);
    for (let d of [-1, 1])
      stroke(
        [
          [26, d * 4],
          [33, d * 7],
          [39, d * (11 + sin(4 * t))],
        ],
        "#21150e",
        1.6
      );
    c.restore();
  }
  function animals(escape, returned, thermal) {
    const z = smooth(escape),
      back = smooth(returned);
    const xL = mix(0.595, 0.923, z) - 0.194 * back,
      yL = 0.542 + 0.025 * z + 0.124 * back + 0.022 * sin(z * PI * 3);
    const xB = 0.304 - 0.231 * z + 0.205 * back,
      yB = 0.686 - 0.152 * z + 0.165 * back - 0.087 * sin(PI * z);
    const v = sin(PI * z) + sin(PI * back);
    c.save();
    if (thermal) {
      glow(w * xL, h * yL, u * 0.36, u * 0.19, "255,240,151", 0.48 * thermal);
      glow(w * xB, h * yB, u * 0.18, u * 0.11, "255,240,151", 0.6 * thermal);
    }
    agama(
      xL * w,
      yL * h,
      0.17 - 0.15 * z + (PI - 0.31) * smooth(returned * 5),
      (w * (0.328 * z + 0.194 * back) * 222) / u,
      v
    );
    beetle(
      xB * w,
      yB * h,
      PI + 0.3 - 0.46 * z - (PI - 0.61) * smooth(returned * 4),
      (w * (0.231 * z + 0.205 * back) * 302) / u
    );
    c.restore();
  }
  function path(data, showGap) {
    for (let j = 0; j < 2; j++) {
      const [x, y] = sites[j],
        [X, Y] = sites[j + 1];
      for (let k = 0; k < 16; k++) {
        const r = ((k + t * 0.62) % 16) / 16,
          a = mix(x, X, r),
          b = mix(y, Y, r);
        if (r < 0.09 || r > 0.91) continue;
        const color = Math.round(data.temp(a, b)) <= 35 ? "#95ffe4" : "#ffecab",
          size = clamp(u * 0.012, 1.65, 4);
        oval(
          (a * w) / 1000,
          (b * h) / 600,
          size + 1.2,
          size + 1.2,
          "#2c161a90"
        );
        oval((a * w) / 1000, (b * h) / 600, size, size, color);
      }
    }
    if (showGap) {
      for (const p of data.gaps) {
        const x = (p.x * w) / 1000,
          y = (p.y * h) / 600,
          r = clamp(u * 0.054, 9, 15);
        oval(x, y, r + 1, r + 1, "#fff1bc");
        oval(x, y, r, r, "#912b14");
        c.fillStyle = "#fff6e6";
        c.font = "bold " + r * 1.6 + "px DM";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("!", x, y + 0.5);
      }
    }
  }
  function draw(ctx, W, H, time, s) {
    c = ctx;
    w = W;
    h = H;
    u = min(w * 0.244, h * 0.403);
    t = time;
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    if (s.phase === "intro") {
      coverImage(c, cover, w, h, 0.584, 0.455);
      air(true);
      c.restore();
      return;
    }
    const key = [
      ...s.plan,
      s.angle.toFixed(3),
      s.hour.toFixed(2),
      s.loss.toFixed(2),
    ].join("/");
    climate(
      s.data,
      s.plan,
      s.angle,
      1 - s.loss,
      s.heat,
      key,
      s.draft,
      s.arrival
    );
    if (s.heat < 1) {
      c.save();
      c.globalAlpha = 1 - s.heat;
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#ffd59519");
      g.addColorStop(1, "#e466240d");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      air();
      c.restore();
    }
    if (s.heat > 0.01) {
      const y = ((time * 0.123) % 1) * h;
      const g = c.createLinearGradient(0, y - 28, 0, y + 2);
      g.addColorStop(0, "#c7fffe00");
      g.addColorStop(0.95, "#f5ffff13");
      g.addColorStop(1, "#f5ffff42");
      c.save();
      c.globalAlpha = s.heat;
      c.fillStyle = g;
      c.fillRect(0, y - 28, w, 30);
      c.restore();
    }
    if (s.phase === "build" || s.phase === "check") path(s.data, s.bad);
    animals(s.escape, s.back, s.heat);
    if (s.hover) {
      const { k, x, y } = s.hover;
      glow(x, y, u * 0.55, u * 0.12, "26,13,5", 0.5);
      c.save();
      c.globalAlpha = 0.9;
      photo(k, x, y, u * 0.64);
      c.restore();
    }
    c.restore();
  }
  return { draw, thumbnail, ready, badge };
})();
