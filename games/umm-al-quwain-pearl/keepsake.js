import { halo, fish } from "./sea.js";
import { stations } from "./survey.js";

const { PI, sin, cos } = Math;
const tr = (en, arabic) => (ar ? arabic : en);
function phase(t) {
  const k = Math.max(0, Math.min(1, t));
  return k * k * (3 - 2 * k);
}
function ring(c, x, y, r, fill, stroke, width = 1) {
  c.beginPath();
  c.arc(x, y, r, 0, 2 * PI);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke();
  }
}
function ramp(g, stops) {
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}
function star(c, x, y, size) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.fillStyle = "#fffbea";
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    c.moveTo(0, 0);
    c.lineTo(0, -1);
    c.quadraticCurveTo(0.03, -0.04, 0.74, 0);
    c.lineTo(0, 0);
    c.fill();
    c.beginPath();
    c.rotate(PI / 2);
  }
  c.restore();
}
// An enamel passport seal. Render at double resolution for the field card.
const dies = new Map();
function seal() {
  if (dies.has(ar)) return dies.get(ar);
  const plate = document.createElement("canvas");
  plate.width = plate.height = 1000;
  const c = plate.getContext("2d");
  c.scale(2, 2);
  c.translate(250, 250);
  const gold = ramp(c.createLinearGradient(-142, -205, 145, 206), [
    "#ad6428",
    "#fff5b8",
    "#d29a49",
    "#fff4c5",
    "#b37838",
    "#ffe9a2",
  ]);
  ring(c, 0, 0, 239, "#113038", "#412714", 6);
  ring(c, 0, 0, 236, "#0a3439", gold, 9);
  ring(c, 0, 0, 223, null, gold, 2);
  ring(
    c,
    0,
    0,
    174,
    ramp(c.createLinearGradient(0, -160, 0, 160), [
      "#167977",
      "#113942",
      "#062631",
    ]),
    gold,
    3
  );
  for (let i = 0; i < 96; i++) {
    c.save();
    c.rotate((i * PI) / 48);
    c.fillStyle = "#baffef22";
    c.fillRect(-0.65, 85, 1.3, i % 3 === 0 ? 75 : 61);
    c.restore();
  }
  for (const side of [-1, 1]) {
    star(c, 195 * side, 0, 18);
    for (let i = 1; i <= 6; i++)
      for (const s of [-1, 1])
        ring(
          c,
          side * 196 * cos(0.096 * i),
          s * 196 * sin(0.096 * i),
          i === 1 ? 3.4 : 2.3,
          gold
        );
  }
  c.fillStyle = "#ffe9b1";
  c.textAlign = "center";
  c.textBaseline = "middle";
  function arc(txt, y) {
    const span = txt.length * 0.151;
    for (let i = 0; i < txt.length; i++) {
      c.save();
      c.rotate(-y * span * ((i + 0.5) / txt.length - 0.5));
      c.fillText(txt[i], 0, y * 197);
      c.restore();
    }
  }
  if (ar) {
    c.direction = "rtl";
    c.font = "bold 28px Ar";
    c.fillText("أم القيوين", 0, -196);
    c.fillText("حارسة الهير", 0, 196);
  } else {
    c.direction = "ltr";
    c.font = "bold 25px DM";
    arc("UMM AL QUWAIN", -1);
    arc("REEF GUARDIAN", 1);
  }
  // Gilded shell ribs cradle the collectible.
  c.lineJoin = c.lineCap = "round";
  for (let j = -5; j <= 5; j++) {
    c.save();
    c.translate(0, 123);
    c.rotate(0.247 * j);
    const length = 135 - Math.abs(j) * 7;
    c.beginPath();
    c.moveTo(0, 6);
    c.bezierCurveTo(-6, -12, -22, -length, 0, -length);
    c.bezierCurveTo(22, -length, 6, -12, 0, 6);
    c.fillStyle = j % 2 ? "#b57e3b" : "#f4d188";
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = "#69451c";
    c.stroke();
    c.restore();
  }
  ring(c, 0, 128, 10, gold, "#613e20", 1.8);
  dies.set(ar, plate);
  return plate;
}
function pearl(c, t) {
  // A moving highlight and colored reflections along the lower rim suggest nacre.
  const x = -41 + 7 * sin(t * 1.1),
    y = -48 + 5 * cos(t * 0.87);
  c.save();
  halo(c, 9, 71, 112, 57, "#050c1bf7");
  const g = c.createRadialGradient(x, y, 2, -2, 0, 103);
  const colors = [
    "#fffff8",
    "#fffbde",
    "#f4ede8",
    "#c2d8db",
    "#edced1",
    "#a799b1",
    "#6f8b9c",
    "#496376",
    "#d8f6ef",
  ];
  ring(c, 0, 0, 100, ramp(g, colors), "#f9f5dc", 1.6);
  c.clip();
  c.globalCompositeOperation = "screen";
  halo(c, 34, 65, 98, 42, "#fbc886ca");
  halo(c, -74, 33, 43, 61, "#6ddbdcc2");
  halo(c, x, y, 52, 42, "#fffbee");
  c.translate(x - 1, y - 4);
  c.rotate(-0.58);
  c.fillStyle = "#ffffffef";
  c.beginPath();
  c.ellipse(0, 0, 19, 9, 0, 0, 2 * PI);
  c.fill();
  ring(c, 24, 2, 4, "white");
  c.restore();
}
export function medal(c, x, y, r, stamped, t = 6) {
  c.save();
  c.translate(x, y);
  c.scale(r / 240, r / 240);
  const pop = phase((t - 1.38) / 0.78);
  c.save();
  c.globalCompositeOperation = "screen";
  halo(c, 0, 0, 364, 364, "#a6ffe987");
  c.restore();
  if (stamped && pop) {
    c.save();
    c.globalAlpha = pop;
    const z = 0.57 + 0.43 * pop + 0.045 * Math.sin(PI * pop);
    c.scale(z, z);
    c.rotate(-0.17 * (1 - pop));
    c.shadowBlur = 19;
    c.shadowOffsetY = 8;
    c.shadowColor = "#021c24ab";
    c.drawImage(seal(), -250, -250, 500, 500);
    c.restore();
  }
  c.save();
  c.translate(0, -21 * pop * Number(stamped));
  const size = 1.37 - (stamped ? 0.45 * pop : 0);
  c.scale(size, size);
  pearl(c, t);
  c.restore();
  const spark =
    0.17 + 0.83 * Math.exp(-4 * (t - 3.63) ** 2) + 0.09 * sin(2.1 * t);
  c.save();
  c.globalCompositeOperation = "screen";
  halo(c, -69, -91, 102 * spark, 102 * spark, "#ffefd0");
  star(c, -69, -91, 48 * spark);
  c.restore();
  c.restore();
}
export function finale(c, time, stamp, still) {
  const t = still ? 6 : time;
  const rise = phase((t - 0.17) / 1.42);
  const x = 1276 + Math.sin(t * 1.1) * 6,
    y = 599 - 265 * rise + Math.sin(1.69 * t) * 7;
  c.save();
  // The school stays in the blue water beyond Noora and the ledge.
  for (let j = 0; j < 6; j++) {
    const u = (t * 85 - j * 69 + 3110) % 1070;
    c.globalAlpha = 0.86 * phase(u / 158) * phase((1020 - u) / 129);
    fish(
      c,
      1790 - u,
      169 + 54 * sin(0.006 * u + j * 3.7) + j * 14,
      66 + 12 * sin(j * 8),
      t * 5.4 + 2 * j,
      -1,
      true
    );
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = "screen";
  for (let j = 0; j < 52; j++) {
    const k = (0.15 * t + 0.618 * j) % 1,
      angle = j * 4.715 + 2.74 * k;
    const radius = 76 + 220 * k + 64 * sin(j * 9.56);
    const px = x + radius * sin(angle),
      py = 662 - 578 * k + 54 * cos(angle);
    c.globalAlpha =
      rise * sin(PI * k) ** 2 * (0.57 + 0.4 * sin(j * 0.42 + t * 2.5));
    const a = 4 + 4 * (j % 3);
    halo(c, px, py, a, a, "#ffe6a8");
    if (j % 5 === 0) star(c, px, py, a * 0.87);
  }
  c.restore();
  c.save();
  c.globalAlpha = rise;
  if (rise) medal(c, x, y, 204 * (0.74 + 0.26 * rise), stamp, t);
  c.restore();
}
export function findings(record, site) {
  const [heat, salt, oxygen] = stations.map(s => s.result + " " + s.unit);
  const readings = [heat, salt, oxygen].map(s =>
    ar ? "\u2066" + s + "\u2069" : s
  );
  return [
    [
      record.history,
      tr("Dive into History", "الغوص في الماضي"),
      record.history
        ? tr(
            "Oysters clung to rock. A lifeline linked the diver to his crew. Three fish sheltered nearby.",
            "التصق المحار بالصخر، وربط حبل الغوّاص بطاقمه، واحتمت ثلاث سمكات قرب المحار."
          )
        : tr(
            "Find three clues on the old oyster bank.",
            "اكتشفي ثلاثة أدلّة في الهير القديم."
          ),
    ],
    [
      record.survey,
      tr("The Silent Oyster Bed", "هير المحار الصامت"),
      record.survey
        ? tr(
            `Warm ledge · ${readings[0]}   /   Usual salinity · ${readings[1]}   /   Low oxygen · ${readings[2]}`,
            `حرارة مرتفعة ${readings[0]}   /   ملوحة معتادة ${readings[1]}   /   أكسجين منخفض ${readings[2]}`
          )
        : tr(
            "Check three readings and plan a follow-up.",
            "تحقّقي من ثلاث قراءات وخطّطي للمتابعة."
          ),
    ],
    [
      true,
      tr("Bring Life Back", "أعيدي الحياة"),
      site +
        " · " +
        tr(
          `${record.score} of 12 alive after six months. `,
          `بقيت ${record.score} من 12 محارة حيّة بعد ستة أشهر. `
        ) +
        (record.score === 12
          ? tr(
              "All three clusters held on rock.",
              "ثبتت المجموعات الثلاث على الصخر."
            )
          : tr("Sand buried three oysters.", "دفن الرمل ثلاث محارات.")),
    ],
  ];
}
export function saveCard(img, record, site) {
  const canvas = document.createElement("canvas");
  canvas.width = 1440;
  canvas.height = 1580;
  const pen = canvas.getContext("2d");
  const complete = record.history && record.survey;
  pen.fillStyle = "#05242c";
  pen.fillRect(0, 0, 1440, 1580);
  pen.drawImage(img, 0, 0, 1440, 810);
  const g = pen.createLinearGradient(0, 460, 0, 810);
  g.addColorStop(0, "#05242c00");
  g.addColorStop(1, "#05242c");
  pen.fillStyle = g;
  pen.fillRect(0, 460, 1440, 350);
  medal(pen, 1100, 308, 189, complete);
  pen.direction = ar ? "rtl" : "ltr";
  pen.textAlign = "start";
  function write(text, y, size, font = "bold DM", color = "#fff4dc") {
    pen.fillStyle = color;
    const [weight, family] = font.split(" ");
    pen.font = `${weight} ${size}px ${family}, Ar, sans-serif`;
    pen.fillText(text, ar ? 1364 : 76, y, 1288);
  }
  write(
    complete
      ? tr(
          "UMM AL QUWAIN    /    REEF GUARDIAN STAMP",
          "أم القيوين   /   ختم حارسة الهير"
        )
      : tr(
          "UMM AL QUWAIN    /    DIGITAL PEARL",
          "أم القيوين   /   اللؤلؤة الرقمية"
        ),
    702,
    32,
    "bold DM",
    "#ffdb9c"
  );
  write(
    tr("The Pearl Diver’s Secret", "سرّ غوّاص اللؤلؤ"),
    808,
    77,
    ar ? "bold Ar" : "normal Fraunces"
  );
  findings(record, site).forEach(([done, name, copy], i) => {
    const y = 932 + i * 162;
    pen.fillStyle = "#517474";
    pen.fillRect(76, y - 76, 1288, 2);
    write(
      (done ? "✓  " : "○  ") + name,
      y,
      38,
      "bold DM",
      done ? "#98ead8" : "#f5d595"
    );
    write(copy, y + 55, 31, "normal DM");
  });
  write(
    tr(
      "Simulated trial  ·  Check again next season to see whether the oysters survive.",
      "تجربة افتراضية   ·   عودي في الموسم المقبل لتتحقّقي من بقاء المحار."
    ),
    1480,
    32,
    "normal DM",
    "#ffdb9c"
  );
  const link = document.createElement("a");
  link.href = canvas.toDataURL();
  link.download = "Umm-Al-Quwain-" + (ar ? "AR" : "EN") + ".png";
  link.click();
}
