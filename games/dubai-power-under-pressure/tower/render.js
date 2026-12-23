import { atlas } from "./atlas.js";
import { clamp, smooth, floors, stations, power } from "./shift.js";
const tau = 2 * Math.PI;
export function renderer(canvas, building, sprite) {
  const c = canvas.getContext("2d");
  const layer = document.createElement("canvas");
  layer.width = 1536;
  layer.height = 1024;
  const b = layer.getContext("2d");
  // Stop at the lobby threshold. The walkable pavement continues on both sides.
  b.clip(
    new Path2D(
      "M38 940V922H54V152H38V114L50 93L83 73L128 83L165 35H382L362 106H372L400 34H676L664 106H675L693 34H941L936 106H964V73Q964 52 1007 52V47L1032 32H1215V69H1230V44H1352V100L1370 73L1391 77L1406 64L1462 80L1487 107L1490 114V150L1473 159V922H1493V940Z"
    )
  );
  b.drawImage(building, 0, 0);
  const fade = {},
    sparks = [];
  function box(x, y, w, h, color, r = 0) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  }
  function glow(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function pulse(n, t) {
    for (let j = 0; j < 18; j++)
      sparks.push({
        x: n.x,
        y: n.y,
        t,
        a: (tau * j) / 18,
        s: 50 + Math.random() * 70,
      });
  }
  function equipment(s, dt) {
    const t = s.clock;
    for (const n of stations) {
      const v = s.done.has(n.id) ? 1 : 0;
      fade[n.id] = !s.active
        ? v
        : (fade[n.id] || 0) + (v - (fade[n.id] || 0)) * (1 - Math.exp(-dt * 5));
    }
    // Overlay only the affected parts of each office.
    for (const x of [427, 592, 753]) {
      c.globalAlpha = fade.screens;
      box(x, 291, 77, 39, "#071727", 1);
      box(x + 66, 326, 6, 2, "#90cfb7");
      c.globalAlpha = 1;
    }
    for (let j = 0; j < 3; j++) {
      const x = 1017 + 67 * j;
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = 0.54 + 0.43 * Math.sin(i * 7.3 + t * 4 + j);
        box(x, 241 + 21 * i, 4, 3, "#adc7b1");
      }
    }
    c.globalAlpha = 1;
    box(872, 363, 77, 17, "#13243a", 6);
    for (let i = 0; i < 4; i++) box(882 + i * 12, 369, 5, 5, "#60768c", 1);
    box(932, 367, 10, 9, fade.strip > 0.6 ? "#96c6ac" : "#c98c58", 2);
    c.globalAlpha = 1 - fade.strip;
    glow(937, 370, 27, "#ce985774");
    c.globalAlpha = 1;
    const drop = fade.blinds * 72;
    for (const [x, w] of [
      [96, 85],
      [189, 165],
      [361, 178],
      [548, 74],
    ]) {
      for (let y = 0; y < drop; y += 5) {
        box(x, 485 + y, w, Math.min(5, drop - y), "#ac916e");
        box(x, 485 + y, w, 1.8, "#e6d0b7");
      }
      if (drop > 0) box(x, 485 + drop, w, 3, "#79664e");
    }
    c.globalAlpha = 0.21 * fade.blinds;
    box(87, 424, 625, 219, "#132b55");
    c.globalAlpha = 1;
    c.globalAlpha = 0.44 * fade.lights;
    box(728, 422, 470, 218, "#102441");
    c.globalAlpha = 1;
    for (let i = 0; i < 4; i++) {
      const x = 858 + i * 75;
      c.globalAlpha = 0.25 * (1 - fade.lights);
      const beam = c.createLinearGradient(0, 448, 0, 621);
      beam.addColorStop(0, "#ffe996");
      beam.addColorStop(1, "#fff2aa00");
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(x - 6, 451);
      c.lineTo(x - 98, 620);
      c.lineTo(x + 30, 620);
      c.lineTo(x + 5, 453);
      c.fill();
    }
    c.globalAlpha = 1;
    box(640, 521, 53, 33, "#142435", 5);
    c.fillStyle = fade.ac > 0.5 ? "#b1ddc6" : "#f1d19f";
    c.font = 'bold 20px "DM Sans"';
    c.textAlign = "center";
    c.fillText(Math.round(18 + fade.ac * 6) + "°", 666, 545);
    for (let i = 0; i < 3; i++) {
      c.strokeStyle =
        "rgba(198,249,255," +
        (1 - fade.ac * 0.75) * (0.47 + 0.28 * Math.sin(t * 4 + i)) +
        ")";
      c.lineWidth = 3;
      c.beginPath();
      const x = 640 + i * 18;
      c.moveTo(x, 466);
      c.bezierCurveTo(x - 13, 486, x + 12, 484, x - 5, 508);
      c.stroke();
    }
    c.globalAlpha = 1;
    box(1080, 710, 111, 63, "#233c38ee", 5);
    for (let i = 0; i < 7; i++) {
      const y = ((18 + 3 * i + Math.sin(t * 2 + i) * 6) * power(s)) / 4016;
      box(1089 + 14 * i, 764 - y, 8, y, "#a5c6a6", 2);
    }
    // Reachable wall switches and the chip at the reception desk.
    for (const [x, y, id] of [
      [298, 529, "blinds"],
      [984, 530, "lights"],
    ]) {
      box(x - 10, y - 13, 20, 26, "#30425a", 4);
      box(x - 6, y - 9, 12, 18, "#dce0d8", 2);
      box(x - 4, y - 6, 8, 4, s.done.has(id) ? "#149b77" : "#ce9d57", 2);
    }
    if (!s.done.has("chip")) {
      glow(428, 820, 30, "#85b8a285");
      box(412, 810, 26, 17, "#083348", 3);
      box(416, 814, 18, 9, "#acdbc5", 1);
    }
    if (s.scan) {
      box(70, 156, 1389, 762, "#193f4644");
      c.lineWidth = 1;
      c.strokeStyle = "#9ecabc40";
      c.beginPath();
      for (let y = 158; y < 918; y += 9) {
        c.moveTo(70, y);
        c.lineTo(1459, y);
      }
      c.stroke();
      const x = 70 + ((s.clock * 496) % 1380);
      const g = c.createLinearGradient(x - 100, 0, x, 0);
      g.addColorStop(0, "#8ccfbd00");
      g.addColorStop(1, "#8ccfbd66");
      box(x - 100, 156, 100, 762, g);
      box(x, 156, 3, 762, "#b5e3d1");
    }
  }
  function actor(s) {
    let mode = "idle",
      v = (s.clock % 2.6) / 2.6,
      sign = s.dir;
    const a = s.stairs;
    if (a) {
      mode = a.to > s.f ? "up" : "down";
      v = (a.step * 0.5) % 1;
      if (a.facing > 0 && a.facing < 1) {
        mode = "turn";
        sign = a.facing > 0.5 ? -1 : 1;
        v = 1 - Math.abs(2 * a.facing - 1);
      }
    } else if (s.turn > 0) {
      mode = "turn";
      v = 1 - Math.abs(10 * s.turn - 1);
      if (s.turn < 0.1) sign = -sign;
    } else if (s.gesture) {
      mode = s.gesture.n.id === "strip" ? "low" : "tap";
      v = clamp(Math.min(s.gesture.t / 0.38, (0.82 - s.gesture.t) / 0.35));
    } else if (s.walk > 0.45) {
      mode = "walk";
      v = (s.pace * 0.5) % 1;
    } else if (s.walk > 0) {
      mode = "start";
      v = s.walk / 0.45;
    } else if (s.scanner > 0) {
      mode = "scan";
      v = s.scanner;
    }
    const [base, len] = atlas[mode],
      frame = base + Math.min(len - 1, Math.floor(v * len));
    c.save();
    c.translate(s.x, s.y);
    c.fillStyle = "#110b1a80";
    c.beginPath();
    c.ellipse(0, 0, a ? 21 : 41, 6, 0, 0, tau);
    c.fill();
    c.scale(sign, 1);
    c.shadowColor = "#10091299";
    c.shadowBlur = 5;
    c.shadowOffsetY = 2;
    c.drawImage(
      sprite,
      (frame % 12) * 192,
      Math.floor(frame / 12) * 256,
      192,
      256,
      -75,
      -175,
      150,
      200
    );
    c.restore();
    if (!a) {
      const top = s.y - 167 + 3 * Math.sin(s.clock * 4);
      c.beginPath();
      c.moveTo(s.x - 11, top);
      c.lineTo(s.x, top + 11);
      c.lineTo(s.x + 11, top);
      c.closePath();
      c.strokeStyle = "#103246";
      c.lineWidth = 5;
      c.stroke();
      c.fillStyle = "#abdfcc";
      c.fill();
    }
  }
  function draw(s, dt) {
    c.clearRect(0, 0, 1536, 1024);
    c.drawImage(layer, 0, 0);
    equipment(s, dt);
    actor(s);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i],
        u = (s.clock - p.t) / 0.8;
      if (u >= 1 || u < 0) {
        sparks.splice(i, 1);
        continue;
      }
      c.globalAlpha = 1 - u;
      const r = p.s * smooth(u);
      box(
        p.x + r * Math.cos(p.a),
        p.y + r * Math.sin(p.a) + 35 * u * u,
        7,
        7,
        i % 2 ? "#e1c791" : "#9ed3ba",
        2
      );
    }
    c.globalAlpha = 1;
  }
  return { draw, pulse };
}
