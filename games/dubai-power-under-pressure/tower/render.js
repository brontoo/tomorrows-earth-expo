import { walkPose } from "./gait.js";
import { flightAt, run, steps } from "./stairway.js";
import { staffAt } from "./routine.js";
import { cases } from "./cases.js";
import { office } from "./office.js";
import { atlas } from "./atlas.js";
import { clamp, smooth, turnTime, stations, power } from "./shift.js";
const tau = 2 * Math.PI;
const acControl = stations.find(n => n.id === "ac").x;
export function renderer(canvas, building, sprite, staff) {
  const c = canvas.getContext("2d");
  const people = office(c, building, staff);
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
  // Soft ambient occlusion under slabs, and daylight spilling through the lobby.
  for (const y of [168, 430, 680]) {
    const shadow = b.createLinearGradient(0, y, 0, y + 48);
    shadow.addColorStop(0, "#37291e38");
    shadow.addColorStop(1, "#37291e00");
    b.fillStyle = shadow;
    b.fillRect(76, y, 1375, 48);
  }
  const daylight = b.createRadialGradient(745, 855, 10, 745, 855, 212);
  daylight.addColorStop(0, "#ffdfad24");
  daylight.addColorStop(1, "#ffdfad00");
  b.globalCompositeOperation = "screen";
  b.fillStyle = daylight;
  b.fillRect(531, 680, 427, 244);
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
    const t = s.clock + (s.choice?.previewTime || 0);
    for (const n of stations) {
      const v = s.done.has(n.id)
        ? 1
        : n.duration && s.cal?.node === n
          ? smooth((s.cal.elapsed - 0.26) / (n.duration - 0.26))
          : 0;
      fade[n.id] = !s.active
        ? v
        : (fade[n.id] || 0) + (v - (fade[n.id] || 0)) * (1 - Math.exp(-dt * 5));
    }
    // Overlay only the affected parts of each office.
    const staffNow = staffAt(s);
    const { desk } = staffNow;
    for (const x of [427, 592, 753]) {
      if (x === (desk === 1 ? 427 : 753)) continue;
      c.globalAlpha = 1 - fade.screens;
      glow(x + 38, 319, 72, "#a5ddff33");
      c.globalAlpha = fade.screens;
      box(x, 291, 77, 39, "#071727", 1);
      const sheen = c.createLinearGradient(x, 291, x + 40, 330);
      sheen.addColorStop(0, "#a0b6bd4d");
      sheen.addColorStop(0.7, "#6382990a");
      box(x, 291, 77, 39, sheen, 1);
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
    c.save();
    c.beginPath();
    c.rect(85, 482, 539, 110);
    // The flowers on the table sit in front of the blind slats.
    c.ellipse(406, 566, 32, 20, 0, 0, tau);
    c.clip("evenodd");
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
    c.restore();
    const preview = s.choice?.temperature;
    const cooling = preview === undefined ? fade.ac : clamp((preview - 18) / 6);
    // Put the wall control under Noura's fingertips, beside the doorway.
    box(acControl - 13, 508, 27, 36, "#39292088", 4);
    box(acControl - 13, 506, 26, 35, "#f1e3c7", 4);
    box(acControl - 11, 508, 22, 30, "#33444a", 3);
    box(acControl - 8, 511, 16, 10, cooling > 0.5 ? "#a4e4c6" : "#99cbe5", 2);
    box(acControl - 8, 527, 6, 2, "#c2cdcf");
    box(acControl + 2, 527, 6, 2, "#c2cdcf");
    box(acControl + 4, 525, 2, 6, "#c2cdcf");
    const occupied = people(
      staffNow,
      t,
      preview === undefined ? fade : { ...fade, ac: cooling }
    );
    if (preview !== undefined) {
      if (preview < 23) box(96, 422, 617, 219, "#449ee522");
      if (preview > 25) box(96, 422, 617, 219, "#ff9d4c30");
    }
    const dim = fade.lights * (1 - 0.52 * occupied);
    c.globalAlpha = 0.15 * fade.blinds;
    box(87, 424, 625, 219, "#132b55");
    c.globalAlpha = 1;
    c.globalAlpha = 0.4 * dim;
    box(728, 422, 470, 218, "#102441");
    c.globalAlpha = 1;
    for (let i = 0; i < 4; i++) {
      const x = 858 + i * 75;
      c.globalAlpha = 1 - dim;
      glow(x - 6, 452, 30, "#fff0b875");
      glow(x - 28, 530, 103, "#fff3c13d");
      c.globalAlpha = 0.25 * (1 - dim);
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
    box(574, 424, 53, 33, "#142435", 5);
    c.fillStyle = cooling > 0.5 ? "#b1ddc6" : "#f1d19f";
    c.font = 'bold 20px "DM Sans"';
    c.textAlign = "center";
    c.fillText((preview ?? Math.round(18 + cooling * 6)) + "°", 600, 448);
    for (let i = 0; i < 3; i++) {
      c.strokeStyle =
        "rgba(198,249,255," +
        (1 - cooling * 0.75) * (0.47 + 0.28 * Math.sin(t * 4 + i)) +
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
    if (fade.sync) {
      box(1089, 767, 91 * fade.sync, 3, "#bcf4d5", 1);
      glow(1136, 747, 94, "#9afcc324");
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
    if (s.scan && !s.choice) {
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
  // Paint the glass and brass of the nearer flight in front of Noura.
  // The profile follows the existing rails in the building artwork.
  function handrail(s) {
    const low = Math.min(s.f, s.stairs.to);
    const beforeTurn = s.stairs.step < 6;
    const lower = beforeTurn === (s.f === low);

    const [x1, y1, x2, y2, h] = lower
      ? low === 0
        ? [1291, 813, 1410, 715, 59]
        : [1280, 556, 1405, 470, 50]
      : low === 0
        ? [1280, 556, 1411, 662, 53]
        : [1281, 321, 1411, 417, 49];
    const progress = beforeTurn ? s.stairs.step : 12 - s.stairs.step;
    c.save();
    c.globalAlpha = smooth(progress / 0.9) * smooth((6 - progress) / 0.8);
    c.fillStyle = "#a6d5da35";
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.lineTo(x2, y2 + h);
    c.lineTo(x1, y1 + h);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(x1 - 1, y1 - 5);
    c.lineTo(x2, y2 - 5);
    c.lineTo(x2 + 40, y2 - 5);
    c.lineTo(x2 + 40, y2 + 5);
    c.lineTo(x2, y2 + 5);
    c.lineTo(x1 - 1, y1 + 5);
    c.closePath();
    c.clip();
    c.drawImage(layer, 0, 0);
    c.restore();
  }
  function drawPose(frame) {
    c.drawImage(
      sprite,
      (frame % 20) * 160,
      Math.floor(frame / 20) * 224,
      160,
      224,
      -59.375,
      -154.6875,
      125,
      175
    );
  }
  function actor(s) {
    let mode = "idle",
      v = (s.clock % 2.6) / 2.6,
      sign = s.dir;
    const a = s.stairs;
    let loop = false;
    const reachMode = id =>
      id === "strip"
        ? "low"
        : id === "sync"
          ? "high"
          : ["lights", "blinds", "ac"].includes(id)
            ? "tap"
            : "panel";
    if (a) {
      mode = a.to > s.f ? "up" : "down";
      v = a.step / steps;
      sign = 1;
    } else if (s.turn > 0) {
      mode = "turn";
      v = 1 - s.turn / turnTime;
    } else if (s.choice?.node.id === "ac") {
      mode = "tap";
      v = smooth(s.choice.previewTime / 0.38);
    } else if (s.gesture) {
      mode = reachMode(s.gesture.n.id);
      v = clamp(Math.min(s.gesture.t / 0.38, (0.82 - s.gesture.t) / 0.35));
    } else if (s.cal?.node.duration && s.cal.reach > 0) {
      mode = reachMode(s.cal.node.id);
      v = s.cal.reach;
    } else if (s.gait) {
      [mode, v] = walkPose(s.gait);
      loop = mode === "walk";
    } else if (s.scanner > 0) {
      mode = "scan";
      v = s.scanner;
    } else loop = true;
    const [base, len] = atlas[mode];
    const frame =
      base + (loop ? Math.round(v * len) % len : Math.round(v * (len - 1)));
    c.save();
    c.translate(s.x, s.y);
    if (a) {
      const depth = smooth((a.step - 5) / 2);
      const far = a.to > s.f ? depth : 1 - depth;
      const scale = 1 - 0.062 * far * smooth(Math.min(a.step, 12 - a.step));
      c.scale(scale, scale);
    }
    // Contact shadow and a short reflection on the polished tile.
    if (!a && !s.f) {
      c.save();
      c.beginPath();
      c.rect(-68, 0, 136, 16);
      c.clip();
      c.scale(sign, -0.47);
      c.globalAlpha = 0.145;
      drawPose(frame);
      c.restore();
    }
    c.save();
    if (a) {
      // Anchor the shadow to the stance shoe instead of the moving hips.
      const { t, distance, back } = flightAt(a.step);
      const gap = Math.min(5, Math.floor(t)) - distance;
      c.translate(
        (((back ? -1 : 1) * run) / 5) * gap,
        (a.to > s.f ? -1 : 1) * 26 * gap
      );
      c.globalAlpha = 0.6;
    }
    c.save();
    c.scale(a ? 0.55 : 1, 0.19);
    glow(0, 0, 52, "#1e1421b8");
    c.restore();
    c.fillStyle = "#241d244d";
    c.beginPath();
    c.ellipse(0, 0, a ? 14 : 24, 3, 0, 0, tau);
    c.fill();
    c.restore();
    if (!a) {
      // The floor cue travels with the player without covering her face.
      c.beginPath();
      c.ellipse(0, 1, 31, 5.8, 0, 0, tau);
      c.strokeStyle = "#154548c7";
      c.lineWidth = 5;
      c.stroke();
      c.strokeStyle = "#aaf5d8";
      c.lineWidth = 2.2;
      c.stroke();
    }
    c.scale(sign, 1);
    c.shadowColor = "#10091299";
    c.shadowBlur = 5;
    c.shadowOffsetY = 2;
    drawPose(frame);
    c.restore();
    if (a) handrail(s);
  }
  function draw(s, dt) {
    c.clearRect(0, 0, 1536, 1024);
    c.drawImage(layer, 0, 0);
    equipment(s, dt);
    const atDial = s.choice?.node.id === "ac";
    if (atDial) actor(s);
    if (s.choice) {
      const evidence = document.getElementById("evidence");
      evidence
        .getContext("2d")
        .drawImage(canvas, ...cases[s.choice.node.id].rect, 0, 0, 500, 225);
    }
    if (!atDial) actor(s);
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
        p.y + 0.36 * r * Math.sin(p.a),
        7,
        7,
        i % 2 ? "#e1c791" : "#9ed3ba",
        2
      );
    }
    c.globalAlpha = 1;
  }
  // Compose aligned views at the same instant and desk assignment. Leave
  // the walkable foreground and the office's live fades untouched.
  function capture(s, before, after) {
    const saved = { ...fade };
    for (const panel of [before, after]) {
      c.drawImage(layer, 0, 0);
      equipment(
        {
          ...s,
          active: false,
          scan: false,
          cal: null,
          done: panel === before ? new Set() : s.done,
        },
        0
      );
      panel
        .getContext("2d")
        .drawImage(canvas, 80, 158, 1120, 490, 0, 0, 1120, 490);
    }
    Object.assign(fade, saved);
    draw(s, 0);
  }
  return { draw, pulse, capture };
}
