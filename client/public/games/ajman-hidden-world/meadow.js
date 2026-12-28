// The pollination model is illustrative. Each equal-area plot has a small
// baseline of local visits, plus exchanges with nearby flowering neighbours.
function meadowModel(mask) {
  const plots = Array.from({ length: 5 }, (_, i) => !(mask & (1 << i)));
  const paths = plots.slice(1).map((p, i) => p && plots[i]);
  const links = paths.filter(Boolean).length;
  const visits = plots.map((p, i) =>
    p ? 1 + Number(!!paths[i - 1]) + Number(!!paths[i]) : 0
  );
  return {
    plots,
    paths,
    links,
    visits,
    seedlings: visits.reduce((a, b) => a + b, 0),
  };
}

const meadow = (() => {
  const ground = new Image(),
    garden = new Image(),
    bee = tiles[3];
  ground.src = "meadow.webp";
  garden.src = "asters.webp";
  const ready = Promise.all([
    ground.decode(),
    garden.decode(),
    bee.decode(),
  ]).then(
    () => true,
    () => false
  );
  const { sin, cos, PI, sqrt, min, max, abs } = Math,
    tau = PI * 2;
  const smooth = u => {
    u = clamp(u, 0, 1);
    return u * u * (3 - 2 * u);
  };
  const mix = (a, b, u) => a + (b - a) * u;
  const wind = (x, t) =>
    sin(t * 1.68 + x * 5) +
    0.42 * sin(t * 2.9 - x * 7) +
    0.22 * cos(4 * t + x * 2);
  const rand = i => {
    const v = sin(i * 81.47 + 42.71) * 57942.03;
    return v - Math.floor(v);
  };
  let c, w, h, unit, time, zoom, sky, angle;
  const tufts = [];
  // The atlas is sampled once. Individual blossoms and jointed stems carry
  // pollen centres, buds, landing points and moving shadows in world space.
  function texture(k, x, y, width, rotation = 0, mirror = 1) {
    if (width < 0.8) return;
    if (!tufts[k]) {
      const tile = document.createElement("canvas");
      tile.width = tile.height = 400;
      tile
        .getContext("2d")
        .drawImage(
          garden,
          (k % 3) * 512,
          k > 2 ? 512 : 0,
          512,
          512,
          0,
          0,
          400,
          400
        );
      tufts[k] = tile;
    }
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.scale(mirror, 1);
    c.drawImage(tufts[k], -width / 2, -width / 2, width, width);
    c.restore();
  }
  function halo(x, y, rx, ry, rgb, opacity) {
    if (opacity <= 0.002 || rx < 0.1 || ry < 0.1) return;
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(" + rgb + "," + opacity + ")");
    g.addColorStop(1, "rgba(" + rgb + ",0)");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  // Perspectively project the five plant beds. Stagger depth to keep distinct
  // touch targets even on narrow displays. Camera looks slightly down.
  function layout(W, H, zoom = 1) {
    const ratio = W / H,
      tall = ratio < 1.06,
      compact = ratio < 0.74;
    const unit = min(W * (tall ? 0.283 : 0.208), H * 0.545);
    const out = [];
    for (let i = 0; i < 5; i++) {
      const z = i % 2 ? -0.9 : i === 2 ? 0.68 : 0.09;
      const depth = 1 / (1 - z * 0.18);
      const x = (0.5 + (i - 2) * (tall ? 0.18 : 0.192) * zoom) * W;
      const y = (0.727 + (tall ? 0.149 : 0.09) * z + (compact ? 0.015 : 0)) * H;
      out.push({ i, x, y, r: unit * depth * zoom, z });
    }
    return out;
  }
  function background() {
    const wide = w / h > 1.77,
      s = max(w / 1672, h / 941) * zoom;
    const X = (w - 1672 * s) * (0.445 + 0.015 * sin(0.17 * time)),
      Y = (h - 941 * s) * (wide ? 0.52 : 0.38);
    c.drawImage(ground, X, Y, 1672 * s, 941 * s);
    // A small flock flaps and glides along the far ridge.
    const flight = (time * 0.023 + 0.22) % 1.25;
    for (let i = 0; i < 4; i++) {
      const x = w * (flight - 0.15 - 0.037 * i),
        y =
          h * (0.223 + 0.013 * i + 0.014 * sin(time * 0.64 + i)) +
          sin(time * 1.3 + i) * 1.3;
      const q = clamp(w * 0.004, 2.3, 8) * (1 - i * 0.08),
        beat = sin(time * 7.3 + i) * max(0, sin(time * 1.5 + i)) - 0.21;
      c.beginPath();
      c.moveTo(x - q, y + q * beat);
      c.quadraticCurveTo(x - 0.45 * q, y - 0.48 * q, x, y);
      c.quadraticCurveTo(x + 0.45 * q, y - 0.48 * q, x + q, y + q * beat);
      c.strokeStyle = "#342435ab";
      c.lineWidth = max(0.8, q * 0.21);
      c.stroke();
    }
    // Fine seed grasses on the ledge and in the close foreground.
    for (let n = 0; n < 48; n++) {
      const x = w * rand(n + 10),
        y = h * (0.59 + rand(n) * 0.37),
        size = unit * (0.011 + rand(n + 52) * 0.043);
      if (y < h * 0.69 && x > w * 0.06 && x < w * 0.94) continue;
      for (let k = -2; k <= 2; k++) {
        const dx = size * (k * 0.42 + 0.17 * wind(x / w, time)),
          dy = size * (1 - 0.3 * abs(k)) * (0.65 + rand(n + k));
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + 0.27 * dx, y - 0.6 * dy, x + dx, y - dy);
        c.strokeStyle = k % 2 ? "#79621d70" : "#e6c15ea3";
        c.lineWidth = max(0.65, size * 0.078);
        c.stroke();
      }
    }
  }
  function shadow(p, f) {
    const { x, y, r } = p,
      d = r * f;
    halo(x + d * 0.11, y + d * 0.02, d * 0.62, d * 0.127, "47,23,14", 0.64);
    halo(x, y, d * 0.43, d * 0.06, "31,16,6", 0.85);
    for (const shift of [-0.25, 0.26, -0.07])
      halo(x + d * shift, y + d * 0.026, d * 0.19, d * 0.048, "30,12,3", 0.7);
    c.save();
    c.translate(x, y);
    c.transform(1, 0, -angle, 0.23, 0, 0);
    halo(0, -d * 0.17, d * 0.39, d * 0.25, "47,23,14", 0.36);
    halo(-d * 0.055, -d * 0.57, d * 0.18, d * 0.16, "47,23,14", 0.28);
    c.restore();
  }
  function head(p, side, f = 1) {
    const { x, y, r, i } = p;
    const a = i * 6 + side;
    const dx =
      side === 0 ? 0.16 * rand(a) - 0.08 : side * (0.19 + 0.14 * rand(a));
    const ht =
      side === 0 ? 0.59 + rand(a + 19) * 0.118 : 0.29 + 0.2 * rand(a - 8);
    const sway = wind(i * 0.25 + 0.09 * side, time) * 0.018;
    return {
      x: x + (dx + sway) * r * f,
      y: y - (ht - 0.004 * sin(time * 3 + a)) * r * f,
      tilt: dx * 0.94 + sway * 1.7,
      base: x + dx * r * 0.35,
      size: (side === 0 ? 0.46 : 0.22 + rand(a + 4) * 0.11) * r * f,
    };
  }
  function stem(p, b, f) {
    const x = b.base,
      y = p.y,
      sz = p.r * f,
      dx = b.x - x;
    const g = c.createLinearGradient(x, y, b.x, b.y);
    g.addColorStop(0, "#273308");
    g.addColorStop(0.6, "#72902d");
    g.addColorStop(1, "#506c17");
    function draw(line, wid, off) {
      c.beginPath();
      c.moveTo(x + off, y - sz * 0.09);
      c.bezierCurveTo(
        x + off,
        y - sz * 0.25,
        b.x + off - 0.42 * dx,
        b.y + sz * 0.24,
        b.x + off,
        b.y
      );
      c.lineCap = "round";
      c.lineWidth = max(0.65, sz * wid);
      c.strokeStyle = line;
      c.stroke();
    }
    draw("#464014", 0.023, 0);
    draw(g, 0.018, 0);
    draw("#fcdf83", 0.004, -sz * 0.008);
  }
  function plant(p, f, season, visitCount) {
    if (f < 0.01) return;
    const { x, y, i } = p,
      r = p.r * f;
    // A cluster has three flowering stems, a basal rosette and side shoots.
    texture(3, x - r * 0.164, y - r * 0.186, r * 0.61, -0.12, -1);
    for (const s of [-1, 1, 0]) {
      const b = head(p, s, f);
      stem(p, b, f);
      const kind = s === 0 ? [1, 2, 1, 0, 2][i] : Math.abs(i + s + 3) % 3;
      texture(
        kind,
        b.x,
        b.y,
        b.size,
        b.tilt + (kind === 1 ? 0.39 : 0),
        s < 0 ? -1 : 1
      );
    }
    texture(
      4,
      x + r * 0.164,
      y - r * 0.193,
      r * 0.52,
      wind(i, time) * 0.014,
      i % 2 ? 1 : -1
    );
    texture(3, x - r * 0.07, y - r * 0.119, r * 0.475, -0.08);
    texture(5, x + r * 0.265, y - r * 0.089, r * 0.31, 0.165);
    texture(5, x - r * 0.275, y - r * 0.062, r * 0.246, -0.13, -1);
    for (let j = 0; j < visitCount; j++) {
      const age = season - 2 - 0.07 * j;
      if (age <= 0) continue;
      const sx = x + [-0.237, 0.254, 0.012][j] * p.r,
        sy = y + p.r * (0.159 + (j === 2 ? 0.045 : 0));
      // Each seed disperses from its own head and settles at the new plant.
      const origin = head(p, [-1, 1, 0][j]);
      const fall = clamp(age / 0.4, 0, 1),
        seedX = mix(origin.x, sx, fall) + sin(PI * fall) * r * 0.088,
        seedY = mix(origin.y, sy, fall * fall) - sin(fall * PI) * r * 0.13;
      const sprout = smooth((age - 0.395) * 2.38);
      halo(
        seedX,
        seedY - r * 0.022,
        r * 0.095,
        r * 0.09,
        "255,228,85",
        0.77 * (1 - sprout)
      );
      if (sprout < 1) {
        c.beginPath();
        c.ellipse(seedX, seedY, r * 0.014, r * 0.03, fall * 7 + j, 0, tau);
        c.fillStyle = "#976230";
        c.fill();
        c.lineWidth = max(0.7, r * 0.005);
        c.strokeStyle = "#fff3b5";
        c.stroke();
      }
      if (sprout < 0.01) continue;
      const sc = sprout * r * 0.26;
      halo(sx, sy, sc * 0.62, sc * 0.15, "35,15,0", 0.85);
      texture(
        5,
        sx,
        sy - sc * 0.29,
        sc,
        0.065 * sin(time * 2 + j),
        j === 0 ? 1 : -1
      );
      halo(sx, sy - sc * 0.39, sc * 0.9, sc * 0.72, "174,255,69", 0.3);
      for (let n = 0; n < 7; n++) {
        const u = sprout * (1 + rand(n) * 0.75);
        if (u >= 1) continue;
        dot(
          sx + sc * sin(743 * n) * u,
          sy - sc * u * (0.4 + rand(n + 4)),
          1.7 * (1 - u),
          "#fff5b2"
        );
      }
    }
  }
  function drawBee(x, y, q, dir, air, turn, roll, phase, pollen) {
    c.save();
    c.translate(x, y);
    c.rotate(roll);
    const size = q / 624;
    c.scale(size * dir, size);
    // Wing strokes sampled across an exposure, folded on contact.
    const flap = time * 49 + phase;
    function wing(far, offset, alpha) {
      c.save();
      c.translate(36, -71);
      c.globalAlpha *= alpha;
      c.rotate(
        0.29 +
          0.06 * sin(phase + time * 3) +
          air * (0.55 + 0.77 * sin(flap + offset)) +
          (far ? 0.21 : 0)
      );
      c.drawImage(bee, 628, 186, 626, 260, -468, -111, 500, 208);
      c.restore();
    }
    wing(true, 0, 0.72);
    c.save();
    c.scale(turn, 1);
    c.drawImage(bee, 0, 92, 627, 435, -315, -198, 627, 435);
    if (pollen)
      for (let j = 0; j < 11; j++)
        dot(
          -83 + 35 * rand(j),
          67 + 42 * rand(42 + j),
          9 + rand(10 + j) * 8,
          "#ffb316"
        );
    c.restore();
    if (air > 0.1)
      for (let j = -2; j <= 2; j++) wing(false, j * 1.4, 0.128 * air);
    wing(false, 0, 0.9 - 0.45 * air);
    c.restore();
  }
  function forage(plots, visibility, links, glow, history) {
    // One local forager per patch. On fragmented plots it travels out to the
    // ridge, rather than taking an impossible shortcut through empty space.
    for (const i of [1, 3, 0, 4, 2]) {
      const p = plots[i],
        neighbour = plots[i === 4 ? 3 : i + 1],
        from = head(p, i === 1 || i === 3 ? 1 : 0),
        to = head(neighbour, i === 1 ? -1 : 0);
      const id = i === 4 ? 3 : i;
      const visit = links[id];
      const travel =
        (time * [0.161, 0.128, 0.179, 0.145, 0.11][i] +
          [0.05, 0.43, 0.68, 0.23, 0.47][i]) %
        1;
      const returning = travel > 0.5,
        stage = (travel % 0.5) * 2;
      const u = returning
        ? 1 - smooth((stage - 0.28) / 0.72)
        : smooth((stage - 0.28) / 0.72);
      let v = max(0, sin(PI * u)),
        b = returning ? -1 : 1;
      const toward = neighbour.x > p.x ? 1 : -1;
      // Departure trajectories take each bee up and out of the frame.
      const lost = max(
        1 - visibility[i],
        (1 - visit) * smooth(0.16 + history * 0.86)
      );
      const away = smooth(lost);
      // One occasional visitor also feeds locally after fragmentation.
      if (i === 4) {
        const a = head(p, -1),
          u = (sin(0.91 * time) + 1) * 0.5;
        const flight = smooth((u - 0.22) * 1.35),
          off = max(1 - visibility[i], flight);
        const dx = mix(a.x, p.x + unit * 0.69, off),
          dy =
            mix(a.y, -unit * 0.36, off) - p.r * (0.07 + 0.09 * sin(PI * off));
        if (dy > -p.r * 0.15) {
          const q = p.r * (0.18 - 0.09 * off);
          halo(
            dx,
            dy + q * 0.4,
            q * 0.53,
            q * 0.13,
            "45,15,2",
            0.51 * (1 - off)
          );
          drawBee(
            dx - q * 0.14 * clamp(cos(0.91 * time) * 7, -1, 1),
            dy,
            q,
            cos(0.91 * time) > 0 ? 1 : -1,
            min(1, off * 5),
            1,
            -0.17 + 0.08 * sin(time * 3),
            6,
            true
          );
        }
        continue;
      }
      const edge = p.x + (i < 2 ? -1 : 1) * unit * (0.35 + 0.45 * rand(i));
      const arrive = mix(to.x, edge, away),
        top = mix(to.y, -h * 0.19, away);
      let x = mix(from.x, arrive, u) + sin(6 * time + i) * p.r * 0.018 * v;
      let y =
        mix(from.y, top, u) -
        v * p.r * (0.27 + 0.11 * rand(i)) +
        0.015 * p.r * sin(time * 8 + i * 6) * v;
      // A small vertical lift clears the petals before forward flight.
      y -= p.r * 0.058 * sin(PI * sqrt(v));
      if (away > 0) {
        x = mix(x, edge, away * 0.42);
        y = mix(y, -h * 0.22, away * (i % 2 === 0 ? 0.67 : 1));
        v = max(v, away);
      }
      if (y < -unit * 0.24) continue;
      const direction =
        away > 0.4 ? (edge > p.x ? 1 : -1) : toward * (stage > 0.12 ? b : -b);
      const size =
        mix(p.r, neighbour.r, u) * (0.215 + v * 0.017) * (1 - 0.52 * away);
      const lean = 1 - 0.61 * max(0, 1 - abs(0.12 - stage) * 10);
      y -= size * (0.35 + 0.028 * sin(time * 4.25 + i));
      x -=
        size * direction * (1 - v) * 0.18 * clamp(abs(0.12 - stage) * 10, 0, 1);
      const tilt =
        direction *
        (0.245 - 0.31 * v + 0.052 * sin(3 * time + i) + 0.08 * cos(tau * u));
      if (visit > 0.75 && stage > 0.265 && stage < 0.58) {
        const impact = (stage - 0.265) / 0.315;
        const flower = returning ? to : from;
        for (let n = 0; n < 12; n++) {
          const px = flower.x + (rand(n + 31) - 0.5) * size * impact * 2;
          const py = flower.y - size * impact * (0.6 + rand(n));
          dot(
            px,
            py,
            max(0.9, size * 0.04) * (1 - impact * 0.8),
            "rgba(255,218,63," + (1 - impact) + ")"
          );
        }
      }
      if (glow && visit > 0.75) {
        const a = sin(time * 4) * 0.12 + 0.8;
        for (let j = 0; j < 16; j++) {
          const t = u - (b * (j + 0.15)) / 55;
          if (t < 0 || t > 1) continue;
          const px = mix(from.x, to.x, t),
            py =
              mix(from.y, to.y, t) -
              sin(t * PI) * p.r * (0.27 + 0.11 * rand(i)) -
              size * 0.27;
          dot(
            px,
            py,
            max(1.2, unit * 0.009) * (1 - j / 22),
            "rgba(255,233,122," + a + ")"
          );
        }
      }
      halo(
        x + size * 0.06,
        y + size * 0.38,
        size * 0.6,
        size * 0.156,
        "35,10,0",
        0.57 * (1 - v) * (1 - away)
      );
      drawBee(x, y, size, direction, v, lean, tilt, i * 2.3, true);
    }
  }
  function atmosphere(stage) {
    // A moving sun marks the time jumps. Blue shadows at dusk fade back to gold.
    const twilight = sky;
    if (twilight > 0.002) {
      const grad = c.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "rgba(17,30,80," + 0.79 * twilight + ")");
      grad.addColorStop(0.5, "rgba(80,44,86," + 0.57 * twilight + ")");
      grad.addColorStop(1, "rgba(18,31,55," + 0.71 * twilight + ")");
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
      for (let j = 0; j < 24; j++)
        dot(
          rand(j + 100) * w,
          h * 0.19 * rand(j),
          0.65 + rand(j + 99),
          "rgba(255,250,215," + twilight * 0.68 + ")"
        );
    }
    c.globalCompositeOperation = "screen";
    halo(
      w * (0.072 + 0.049 * sin(time * 0.5)),
      h * 0.192,
      w * 0.32,
      h * 0.7,
      "255,182,81",
      0.17 + 0.045 * sin(0.89 * time)
    );
    for (let j = 0; j < 42; j++) {
      const speed = 0.009 + 0.013 * rand(j),
        x = w * ((rand(j + 42) + time * speed) % 1),
        y = h * (0.7 * rand(j + 9) + 0.12 + sin(j + time * 0.74) * 0.043);
      const a = 0.15 + 0.62 * Math.pow(0.5 + 0.5 * sin(j * 2 + time * 1.24), 3);
      const r = 0.44 + min(2.8, unit * 0.009) * rand(j + 5);
      dot(x, y, r, "rgba(255,231,151," + a + ")");
      if (j % 3 === 0) halo(x, y, r * 4, r * 4, "255,204,86", a * 0.36);
    }
    c.globalCompositeOperation = "source-over";
  }
  function render(
    ctx,
    W,
    H,
    t,
    { coverage = [1, 1, 1, 1, 1], stage = 0, pollen = false, dolly = 0 } = {}
  ) {
    if (
      !W ||
      !H ||
      !ground.naturalWidth ||
      !garden.naturalWidth ||
      !bee.naturalWidth
    )
      return;
    c = ctx;
    w = W;
    h = H;
    time = t;
    zoom = 1 + dolly * 0.04;
    sky = 0.87 * Math.pow(sin(PI * stage), 6);
    angle = 0.68 + 0.45 * sin(tau * stage);
    const plots = layout(W, H, zoom);
    unit = plots[2].r;
    const links = coverage.slice(1).map((v, i) => v * coverage[i]);
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    background();
    for (const i of [1, 3, 0, 4, 2]) shadow(plots[i], coverage[i]);
    for (const i of [1, 3, 0, 4, 2]) {
      const p = plots[i];
      plant(
        p,
        coverage[i],
        stage,
        1 + Math.round((links[i - 1] || 0) + (links[i] || 0))
      );
      if (pollen && i < 4 && links[i] > 0.8) {
        const a = head(p, 0),
          b = head(plots[i + 1], 0);
        c.save();
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.quadraticCurveTo(
          (a.x + b.x) / 2,
          (a.y + b.y) / 2 - unit * 0.44,
          b.x,
          b.y
        );
        c.setLineDash([2, 7]);
        c.lineDashOffset = -time * 18;
        c.lineWidth = 2.1;
        c.strokeStyle = "#fff1a1";
        c.shadowBlur = 5;
        c.shadowColor = "#914217";
        c.stroke();
        c.restore();
      }
    }
    forage(plots, coverage, links, pollen, stage);
    atmosphere(stage);
    c.restore();
  }
  return { render, layout, ready };
})();
