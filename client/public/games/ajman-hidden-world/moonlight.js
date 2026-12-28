// One simplified light model for the beam, both sensors and the flight trials.
// Values are game indices, not field measurements or safe lighting standards.
const nightModel = (() => {
  const flowers = [0.12, 0.265, 0.417],
    stones = [0.625, 0.7, 0.775];
  const initial = { aim: 25, power: 100, hood: 0 };
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  function measure({ aim, power, hood }) {
    const centre = 0.1 + 0.008 * aim,
      width = 0.27 - 0.16 * hood,
      diffuse = 0.48 - 0.34 * hood;
    const at = x =>
      power *
      (diffuse + (1 - diffuse) * Math.exp(-0.5 * ((x - centre) / width) ** 2));
    const path = Math.round(Math.min(...stones.map(at))),
      spill = Math.round(Math.max(...flowers.map(at)));
    const visitors = [32, 22, 12].filter(limit => spill <= limit).length;
    return {
      path,
      spill,
      visitors,
      pass: path >= 30 && spill <= 12,
      centre,
      width,
      at,
    };
  }
  return { measure, flowers, stones, initial, mix, smooth };
})();
const moonlight = (() => {
  const { measure, flowers, stones, mix, smooth } = nightModel;
  const { sin, cos, PI, max, min, abs, atan2, hypot } = Math;
  const tau = 2 * PI;
  const art = [
    "night-cover.webp",
    "moonrise.webp",
    "moonflower.webp",
    "guardian.webp",
    "night-portrait.webp",
  ].map(file => {
    const a = new Image();
    a.src = file;
    return a;
  });
  const ready = Promise.all(art.map(a => a.decode())).then(
    () => true,
    () => false
  );
  let p, w, h, u, t, light, ground, bx, by;
  const random = i => {
    const v = sin(3.4 + i * 347.47) * 31416.477;
    return v - Math.floor(v);
  };
  function dot(x, y, a, b, c, r = 0) {
    p.fillStyle = c;
    p.beginPath();
    p.ellipse(x, y, a, b, r, 0, tau);
    p.fill();
  }
  function glow(x, y, a, b, color, alpha) {
    p.save();
    p.translate(x, y);
    p.scale(a, b);
    const g = p.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(" + color + "," + alpha + ")");
    g.addColorStop(0.5, "rgba(" + color + "," + alpha * 0.39 + ")");
    g.addColorStop(1, "rgba(" + color + ",0)");
    p.fillStyle = g;
    p.fillRect(-1, -1, 2, 2);
    p.restore();
  }
  function gradient(x, y, endX, endY, ...colors) {
    const g = p.createLinearGradient(x, y, endX, endY);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  }
  function line(d, c, size) {
    p.strokeStyle = c;
    p.lineWidth = size;
    p.lineJoin = "round";
    p.lineCap = "round";
    p.stroke(new Path2D(d));
  }
  function shape(d, c) {
    p.fillStyle = c;
    p.fill(new Path2D(d));
  }
  function sky(intro) {
    const a = art[intro ? (w / h < 1.36 ? 4 : 0) : 1];
    if (intro) {
      const size = max(w / a.width, h / a.height);
      p.drawImage(
        a,
        (w - a.width * size) * 0.455,
        (h - a.height * size) * (w / h < 1.36 ? 0.4 : 0.48),
        a.width * size,
        a.height * size
      );
    } else {
      const fw = max(w, h * 1.92);
      p.drawImage(a, (w - fw) * 0.335, 0, fw, h);
    }
    for (let i = 0; i < 96; i++) {
      const x = w * random(i),
        y = h * random(i + 100) * 0.337;
      if (intro && x > 0.2 * w && x < 0.82 * w) continue;
      const r = min(1.55, u * 0.006) * (0.55 + random(i + 65) * 0.66);
      const a = 0.44 + 0.38 * sin(t * (0.7 + random(i)) + i);
      dot(x, y, r, r, "rgba(224,240,255," + a + ")");
      if (i % 3 === 0) glow(x, y, r * 5, r * 5, "184,221,255", a * 0.32);
    }
    if (intro) {
      for (let j = 0; j < 30; j++) {
        const a = t * (0.19 + random(j) * 0.13) + j * 81,
          b = 0.16 + random(j + 5) * 0.2;
        const x = w * 0.46 + u * (sin(a) * 0.52 - 0.18),
          y = h * (0.67 - ((a * 0.31) % 1) * b);
        const radius = 0.002 * u * (0.65 + random(j));
        dot(
          x,
          y,
          radius,
          radius,
          "rgba(255,219,134," + (0.35 - 0.32 * cos(t + j)) + ")"
        );
      }
    }
  }
  // Project the near and far wing pairs about the thorax. The hindwings
  // trail the forewings and expose the coral band on the upstroke.
  function wing(phase, near) {
    p.save();
    const stroke = sin(phase),
      depth = near ? 1 : -1;
    const lift = 0.22 + 0.77 * stroke;
    p.transform(
      0.83 + 0.17 * cos(phase) * depth,
      0.09 + 0.13 * stroke,
      0.18 * depth,
      lift + depth * 0.18,
      0,
      0
    );
    p.translate(-1, 0);
    const rear = "M0 0Q-25 -37 -46 -28Q-54 -19 -43 -8Q-33 0 0 0";
    shape(rear, "#2a1d26");
    line(rear, "#fbce96", 1.5);
    shape("M-6 -2Q-31 -33 -44 -24Q-44 -13 -33 -9Z", "#e06c58");
    p.rotate(0.085 * cos(phase));
    const front = "M2 1C-3 -26 -29 -62 -53 -71Q-56 -48 -43 -27L-23 -9Z";
    shape(
      front,
      gradient(-16, -65, -44, -9, "#eabe7a", "#754432", "#312124", "#8c6139")
    );
    line(front, "#ffe4b4", 1.55);
    shape("M0 -1Q-33 -24 -52 -69Q-43 -36 -22 -16Z", "#ffe9bb");
    for (let j = 0; j < 5; j++) {
      line(
        "M-8 -9 Q-28 -26 " + (-49 + j * 2) + " " + (-59 + j * 8),
        "#efbf86",
        0.7
      );
    }
    p.restore();
  }
  function moth(x, y, size, direction, bank, phase, feed) {
    p.save();
    p.translate(x, y);
    p.scale((size / 100) * direction, size / 100);
    p.rotate(bank);
    wing(phase + 0.14, false);
    p.save();
    p.rotate(-0.18 - 0.24 * feed + 0.04 * sin(phase));
    const body = "M5 -8Q-21 -11 -50 2Q-23 12 7 7Z";
    shape(body, gradient(0, -8, 0, 9, "#faca82", "#85542e", "#19131c"));
    line(body, "#f1bf89", 1.3);
    for (let i = 0; i < 6; i++) {
      const x = -12 - i * 5.7;
      line(
        "M" + x + " " + (-7 + i * 0.96) + "q4 5 0 " + (13 - 1.8 * i),
        i % 2 ? "#2c1a20" : "#ffe9bd",
        2.9
      );
    }
    p.restore();
    for (let i = 0; i < 3; i++)
      line("M4 4l" + (5 - i * 7) + " 11l" + (8 - i * 3) + " 8", "#fcd59e", 1.5);
    dot(
      2,
      -2,
      17,
      12,
      gradient(-8, -13, 7, 9, "#fce4ba", "#76502d", "#211820")
    );
    wing(phase, true);
    dot(
      14,
      -4,
      10,
      9,
      gradient(6, -13, 17, 3, "#fff8d0", "#b38759", "#7d502a")
    );
    dot(17, -6, 6.5, 6, "#201924");
    dot(19, -8, 2, 1.8, "white");
    line("M14 -10Q22 -22 37 -24M11 -10Q14 -21 22 -28", "#ffe7bb", 1.5);
    line(
      "M21 0Q" +
        (35 + feed * 17) +
        " 9 " +
        (26 + feed * 25) +
        " " +
        (11 + feed * 23),
      "#ffe6a4",
      1.7
    );
    p.restore();
  }
  function beds() {
    return flowers.map((value, i) => {
      const size = u * [0.78, 1, 0.83][i],
        x = value * w,
        y = h * [0.912, 0.973, 0.895][i];
      const dir = i === 1 ? -1 : 1;
      const shift = sin(t * 1.25 + i) * 0.008;
      glow(x, y - size * 0.04, size * 0.68, size * 0.115, "0,5,12", 0.92);
      p.save();
      p.translate(x, y);
      p.scale(dir, 1);
      p.rotate(shift);
      p.drawImage(art[2], -0.575 * size, -size, size, size);
      p.restore();
      const tipY = y - size * 0.72;
      glow(
        x,
        tipY,
        size * 0.34,
        size * 0.29,
        "255,229,150",
        0.1 + (0.47 * light.at(value)) / 100
      );
      glow(
        x,
        tipY,
        size * 0.6,
        size * 0.67,
        "255,198,95",
        (0.26 * light.at(value)) / 100
      );
      return { x: x + dir * shift * size * 0.72, y: tipY, dir: 1 };
    });
  }
  function track() {
    for (let i = 0; i < 3; i++) {
      p.save();
      p.translate(w * stones[i], ground);
      p.scale(w * 0.00073, h * 0.0011);
      glow(1, 9, 59, 22, "12,8,17", 0.9);
      shape("M-43 -7L42 -7L42 10L33 18L-38 16L-43 9Z", "#392e30");
      const slab = "M-43 8L-35 -11L-25 -14L32 -15L43 4L36 10L-35 11Z";
      shape(slab, gradient(0, -14, 0, 11, "#79777a", "#ae9c89"));
      line(slab, "#dbba96", 1.25);
      for (let j = 0; j < 66; j++)
        dot(
          random(i * 100 + j) * 65 - 32,
          random(j + 80) * 17 - 10,
          random(j) * 2 + 0.24,
          0.67,
          j % 2 ? "#f6d39268" : "#342b385b"
        );
      p.restore();
    }
  }
  function pole() {
    p.save();
    p.translate(bx, by);
    const height = h * 0.48,
      span = w * 0.078,
      d = max(2, u * 0.021);
    p.translate(span, 0);
    glow(d * 2, height, d * 7, d * 0.95, "6,9,16", 0.92);
    p.fillStyle = gradient(
      -d,
      0,
      d,
      0,
      "#23283b",
      "#a39076",
      "#4c4751",
      "#192237"
    );
    p.fillRect(-d, 0, 2 * d, height);
    for (const [y, scale] of [
      [0, 1.42],
      [d * 2, 1.26],
      [height - d * 4, 1.4],
      [height - d * 2, 1.9],
      [height - d, 2.46],
    ]) {
      p.fillStyle = gradient(
        -d * scale,
        0,
        d * scale,
        0,
        "#241e26",
        "#c39761",
        "#51473b",
        "#151c2c"
      );
      p.fillRect(-d * scale, y, d * scale * 2, d * 1.25);
    }
    const elbow =
      "M0 0Q0 " + -d * 4 + " " + -d * 4 + " " + -d * 4 + "H" + -span + "V0";
    line(elbow, "#182030", d * 2);
    line(elbow, "#716357", d * 1.38);
    line(elbow, "#c3b096", d * 0.42);
    p.restore();
  }
  function lamp(s) {
    const x = light.centre * w,
      dx = x - bx,
      dy = ground - by;
    const angle = atan2(-dx, dy),
      power = s.power / 100,
      hood = s.hood;
    const rad = u * 0.103;
    p.save();
    p.globalCompositeOperation = "screen";
    glow(
      bx,
      by,
      w * 0.66,
      h * 0.91,
      "255,197,114",
      power * (0.26 - 0.23 * hood)
    );
    glow(
      bx,
      by,
      w * 0.32,
      h * 0.56,
      "255,219,149",
      power * (0.33 - 0.3 * hood)
    );
    // Overlapping penumbra layers keep the beam continuous as the player aims.
    for (let j = 1; j <= 16; j++) {
      const r = light.width * w * (0.24 + j * 0.11);
      const g = gradient(bx, by, x, ground, "#ffefc1", "#ffd185", "#ffae53");
      p.fillStyle = g;
      p.globalAlpha = (1 - j / 18) * 0.052 * power * (1 + 0.31 * hood);
      p.beginPath();
      p.moveTo(bx + rad * 0.59, by);
      p.lineTo(x + r, ground);
      p.quadraticCurveTo(x, ground + h * 0.08, x - r, ground);
      p.lineTo(bx - rad * 0.59, by);
      p.fill();
    }
    p.globalAlpha = 1;
    glow(x, ground, light.width * w * 2, h * 0.133, "255,165,75", power * 0.82);
    glow(
      x,
      ground,
      light.width * w * 1.25,
      h * 0.083,
      "255,227,154",
      power * 0.81
    );
    p.restore();
    p.save();
    p.translate(bx, by);
    p.rotate(angle);
    p.scale(rad / 30, rad / 30);
    const fixture = "M-34 12L-24 -10Q-21 -24 0 -24Q21 -24 24 -10L34 12Z";
    shape(
      fixture,
      gradient(
        -33,
        -6,
        34,
        1,
        "#312938",
        "#e1ad69",
        "#8d5833",
        "#483746",
        "#101b2b"
      )
    );
    line(fixture, "#e6c28d", 1.3);
    dot(0, -12, 6, 6, "#29202a");
    dot(-1, -13, 3, 3, "#cc9e63");
    dot(0, 12, 32, 7, "#211921");
    dot(0, 15, 27, 6, power ? "#ffe096" : "#807873");
    if (hood > 0) {
      p.save();
      p.scale(1, hood);
      shape(
        "M-35 11H35L42 37Q0 45 -42 37Z",
        gradient(-39, 0, 40, 0, "#222131", "#d9a864", "#755440", "#152136")
      );
      dot(0, 37, 42, 6, "#1a161d");
      dot(0, 37, 36, 3, power ? "#ffda86" : "#827662");
      p.restore();
    }
    p.globalCompositeOperation = "screen";
    glow(
      0,
      15 + hood * 21,
      137 - hood * 79,
      111 - hood * 74,
      "255,176,55",
      power * 0.97
    );
    glow(
      0,
      15 + hood * 21,
      76 - hood * 33,
      60 - hood * 36,
      "255,238,169",
      power * 0.99
    );
    p.restore();
  }
  function wildlife(blooms, flight) {
    const size = min(w * 0.093, u * 0.415);
    for (let i = 0; i < 3; i++) {
      const f = flight[i],
        b = blooms[i],
        a = i * 2.09 + t * (1.48 + i * 0.15);
      const X = bx + w * ([-0.114, -0.066, 0.097][i] + 0.036 * cos(a)),
        Y =
          by +
          u * 0.116 * sin(a) +
          min(h, 1.45 * w) * [-0.012, 0.204, 0.083][i];
      const hoverX = b.x + b.dir * size * (0.51 + 0.025 * sin(t * 2 + i)),
        hoverY = b.y - size * (0.34 + 0.028 * cos(t * 3 + i));
      const x = mix(hoverX, X, f),
        y = mix(hoverY, Y, f) - sin(PI * f) * h * (0.13 + i * 0.055);
      const sign = i === 2 ? -1 : 1;
      const turn = flight.inbound
        ? mix(-1, sign, smooth((f - 0.86) / 0.14))
        : mix(mix(-1, 1, smooth(f / 0.09)), sign, smooth((f - 0.85) / 0.15));
      const dir = (turn < 0 ? -1 : 1) * (0.49 + 0.51 * abs(turn));
      const bank =
        0.05 * sin(a) + 0.26 * sin(PI * f * 2) * (flight.inbound ? 1 : -1);
      glow(x, y, size * 0.79, size * 0.64, "255,202,119", 0.19);
      moth(
        x,
        y,
        size * (1 - 0.16 * f),
        dir,
        bank,
        t * tau * (6.8 + i * 0.57) + i,
        1 - f
      );
      if (f < 0.15)
        for (let j = 0; j < 8; j++) {
          const age = (t * 0.7 + random(i * 16 + j)) % 1;
          dot(
            b.x + sin(a + j) * size * 0.19 * age,
            b.y - age * size * 0.29,
            max(0.6, size * 0.015),
            max(0.6, size * 0.015),
            "rgba(255,207,86," + (1 - age) + ")"
          );
        }
    }
  }
  function draw(ctx, W, H, s) {
    p = ctx;
    w = W;
    h = H;
    t = s.time;
    u = min(w * (w < h ? 0.22 : 0.2), h * 0.485);
    ground = h * 0.869;
    bx = w * 0.78;
    by = h * (h < 275 ? 0.418 : 0.354);
    p.save();
    sky(s.intro);
    if (!s.intro) {
      light = measure(s.lamp);
      track();
      pole();
      lamp(s.lamp);
      const blooms = beds();
      if (s.flight) wildlife(blooms, s.flight);
      p.fillStyle = gradient(0, h * 0.89, 0, h, "#05102200", "#09172c88");
      p.fillRect(0, h * 0.89, w, h * 0.11);
    }
    p.restore();
  }
  return { ready, draw, badge: art[3] };
})();
