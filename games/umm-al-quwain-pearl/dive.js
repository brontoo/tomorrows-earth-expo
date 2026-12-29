import { readPearl } from "../../shared/pearlPassport";
import { restoration } from "./restore.js";
import { survey, stations } from "./survey.js";
import { swimmer } from "./swimmer.js";
import anchors from "./anchors.json";
import { halo, beam, water, bubbles, fish, line, logger } from "./sea.js";
const { sin, cos, PI, hypot, abs, min, max } = Math;
const clamp = (x, lo, hi) => min(hi, max(lo, x)),
  mix = (x, y, r) => x + (y - x) * r;
const tr = (en, arabic) => (ar ? arabic : en);
const sea = $("ocean"),
  reef = $("reef"),
  model = $("noora"),
  c = reef.getContext("2d", { alpha: false });
const lens = $("lens"),
  slate = $("slate"),
  macro = $("macro").getContext("2d");
Object.assign(path, {
  journal: "M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15",
  oyster:
    "M10 20Q5 17 2 11Q0 6 5 6Q5 2 9 4Q12 0 15 4Q19 2 19 6Q24 6 22 11Q19 17 14 20l1 2H9l1-2M6 9l4 8M12 7v10M18 9l-4 8",
  dhow: "M2 17h20l-4 4H6zM11 17V2l10 12H11M8 6l-6 8h6z",
  fry: "M17 12Q10 2 2 12q8 10 15 0l5 5V7zM7 12h.5M11 7q3 5 0 10",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
});
const historySites = [
  {
    name: ["Oysters", "المحار"],
    brief: ["The oyster ledge", "حافّة المحار"],
    pic: "ledge",
    symbol: "oyster",
    x: 307,
    y: 526,
    px: 471,
    py: 319,
    question: ["Where did oysters grow together?", "أين نما المحار معاً؟"],
    prompt: [
      "Tap the group still attached to the rock.",
      "المسي مجموعة المحار التي لا تزال ملتصقة بالصخر.",
    ],
    options: [
      [
        14,
        65,
        25,
        32,
        "Loose shell",
        "صدفة منفردة",
        "That empty shell lies loose on sand. Look for several shells sharing a rock.",
        "صدفة فارغة فوق الرمل. ابحثي عن أصداف متجاورة على صخرة.",
      ],
      [49, 51, 41, 50, "Oyster cluster", "تجمّع المحار"],
      [
        84,
        61,
        28,
        32,
        "Seagrass",
        "عشب بحري",
        "Seagrass has leaves. Look for ridged shells.",
        "للعشب البحري أوراق. ابحثي عن أصداف مخططة.",
      ],
    ],
    found: ["Neighbours on the rock", "جيران على الصخرة"],
    fact: [
      "Young pearl oysters can anchor to rock with strong threads. An empty shell on sand is a weaker clue to where oysters grew.",
      "تتثبّت صغار محار اللؤلؤ بالصخور بخيوط متينة. أمّا الصدفة الفارغة فوق الرمل فقد تكون انتقلت من مكان آخر.",
    ],
  },
  {
    name: ["Dive line", "حبل الغوص"],
    brief: ["Beneath the dhow", "تحت السفينة"],
    pic: "diver",
    symbol: "dhow",
    x: 1129,
    y: 513,
    px: 995,
    py: 301,
    question: [
      "How could the crew help him surface?",
      "كيف ساعد الطاقم الغوّاص على الصعود؟",
    ],
    prompt: [
      "Noora sees a scene from the journal. Tap what connects the diver to the boat.",
      "ترى نورة مشهداً من الدفتر. المسي ما يصل الغوّاص بالسفينة.",
    ],
    options: [
      [
        39,
        70,
        20,
        37,
        "Oyster bag",
        "الديّين",
        "The bag carried oysters. Follow the line from the boat.",
        "حمل الديّين المحار. تتبّعي الحبل من السفينة.",
      ],
      [15, 22, 22, 36, "Line to the crew", "حبل السيب"],
      [
        64,
        37,
        13,
        20,
        "Nose clip",
        "الفطام",
        "The clip kept water out of his nose. Look towards the boat.",
        "منع الفطام دخول الماء إلى أنفه. انظري نحو السفينة.",
      ],
    ],
    found: ["A partner above", "شريك على السطح"],
    fact: [
      "The diver signalled with a tug. A crew member called the seeb pulled him up. A separate weighted line helped him descend.",
      "كان الغوّاص يشدّ الحبل إشارةً إلى السيب ليسحبه إلى السطح. وساعده حبل آخر مثقّل بحجر على النزول.",
    ],
  },
  {
    name: ["Shelter", "المأوى"],
    brief: ["The shaded hollow", "التجويف المظلّل"],
    pic: "hollow",
    symbol: "fry",
    x: 1846,
    y: 523,
    px: 1670,
    py: 308,
    question: ["Who hides in the shadows?", "مَن يختبئ في الظلّ؟"],
    prompt: [
      "Dim the torch, then photograph three striped fish together.",
      "خفّفي ضوء المصباح، ثم صوّري ثلاث سمكات مخططة معاً.",
    ],
    found: ["A place to hide", "مكان للاختباء"],
    fact: [
      "Three small fish emerged from the gap beside the oysters. Rock ledges and clusters of shells can give young fish shelter.",
      "خرجت ثلاث سمكات صغيرة من الفجوة بجوار المحار. توفّر الحواف الصخرية وتجمّعات الأصداف مأوى لصغار الأسماك.",
    ],
  },
];
let modern = false,
  sites = historySites;
const lab = $("survey");
const images = {},
  keys = new Set(),
  motion = matchMedia("(prefers-reduced-motion: reduce)");
let active = false,
  loaded = false,
  quiet = false,
  run = 0,
  frame = 0,
  last = 0,
  clock = 0,
  rig,
  flat;
let W,
  H,
  U,
  scale,
  left,
  top,
  diver,
  destination,
  near = -1,
  marks,
  cloud,
  exhale,
  photo,
  site,
  solved,
  light,
  elapsed;
const report = (el, v) => ($(el).textContent = v);
function add(parent, id, txt, click, glyph = "", gold = false) {
  const b = document.createElement("button");
  b.id = id;
  b.innerHTML = (glyph ? icon(glyph) : "") + txt;
  b.onclick = click;
  if (gold) b.className = "gold";
  parent.append(b);
  return b;
}
function preload(name) {
  if (images[name]) return images[name].decode();
  const im = new Image();
  im.src = source(name);
  images[name] = im;
  return im.decode().catch(e => {
    delete images[name];
    throw e;
  });
}
// Fetch the next location while the student is still reading the last clue.
const surveyImages = ["silent", "field", "old-bank", "survey"];
function prepare(names) {
  for (const name of names) preload(name).catch(() => {}); // The next scene retries with its normal error UI.
}
function size() {
  const w = sea.clientWidth,
    h = sea.clientHeight;
  if (!w || !h) return;
  scale = Math.max(h / 724, w / 2172);
  W = w / scale;
  H = h / scale;
  top = (724 - H) * 0.53;
  U = min(194, W * 0.289, H * 0.288);
  const ratio = min(devicePixelRatio || 1, 1.65, 1920 / w, 1300 / h);
  reef.width = Math.round(w * ratio);
  reef.height = Math.round(h * ratio);
  const sw = 2.9 * U * scale;
  model.style.width = sw + "px";
  model.style.height = (sw * 1.85) / 2.9 + "px";
  if (rig) rig.resize(clamp(Math.round(sw * ratio), 320, 900));
  if (diver) left = clamp(diver.x - W / 2, 0, 2172 - W);
}
function startSwim() {
  diver = {
    x: 678,
    y: 303,
    vx: 0,
    vy: 0,
    heading: -0.47,
    dir: 1,
    pitch: 0,
    turn: 0,
    phase: 1.4,
    breath: 0.53,
    pulse: 0,
    drive: 0,
    power: 0.15,
  };
  photo = null;
  cloud = [];
  keys.clear();
  exhale = 0;
  marks = [false, false, false];
  destination = null;
  near = -1;
  clock = last = 0;
  size();
  hud();
  sea.focus({ preventScroll: true });
}
// A fresh launch never credits a previous student's discoveries.
let journey = {};
let transferring = false;
// Snapshot the current scene, including its dialog, before changing owners.
// Keep the cover and its soundtrack out of the handoff, even on slow devices.
export async function passage(reduced, change) {
  if (transferring) return;
  transferring = true;
  try {
    if (!reduced && document.startViewTransition) {
      const move = document.startViewTransition(change);
      await move.finished;
    } else {
      await change();
      if (!reduced) {
        const view = document.querySelector(
          "dialog[open],#restore:not([hidden]),#dive:not([hidden])"
        );
        view?.animate(
          [
            { opacity: 0, transform: "translateY(10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 390, easing: "ease-out" }
        );
      }
    }
  } finally {
    transferring = false;
  }
}
export async function start(
  reduce = motion.matches,
  present = false,
  openingDive = false,
  progress = {}
) {
  if (active) return;
  journey = progress;
  tides.scene(present ? "research" : "bank");
  if (!present && !openingDive) tides.fx("dive");
  modern = present;
  sites = modern ? stations : historySites;
  $("dive").classList.toggle("modern", modern);
  const id = ++run;
  active = true;
  loaded = false;
  quiet = reduce;
  $("book").hidden = true;
  $("dive").hidden = false;
  $("preparing").hidden = false;
  report(
    "preparing",
    tr("Descending to the oyster bank…", "في الطريق إلى الهير…")
  );
  window.scrollTo(0, 0);
  if (!rig && !flat) {
    try {
      rig = swimmer(model);
    } catch {
      flat = true;
      model.hidden = true;
    }
  }
  try {
    await Promise.all(
      [
        ...(modern ? surveyImages : ["reef", "ledge", "diver", "hollow"]),
        ...(flat ? ["swim"] : []),
      ].map(preload)
    );
  } catch {
    report("preparing", tr("The reef could not load.", "تعذّر تحميل المشهد."));
    add($("preparing"), "dRetry", tr("Try again", "حاولي مجدداً"), () => {
      stopDive();
      start(quiet, modern, false, journey);
    });
    add($("preparing"), "dBack", tr("Return home", "الرئيسية"), exit);
    return;
  }
  if (id !== run) return;
  loaded = true;
  startSwim();
  render();
  $("preparing").hidden = true;
  if (modern) showLab("brief");
  wake();
}
$("jump").onclick = () => start();
$("today").onclick = () => start(motion.matches, true);
function trial(quiet, notes = {}) {
  return restoration(quiet, notes, (reduced, next, detach) =>
    passage(reduced, () => {
      detach();
      return start(reduced, !!next.history, false, next);
    })
  );
}
function updateCase() {
  $("pearlCase").hidden = !readPearl();
}
$("pearlCase").onclick = () => {
  const saved = readPearl();
  if (saved) trial(motion.matches, saved);
  else updateCase();
};
updateCase();
window.addEventListener("pageshow", updateCase);
window.addEventListener("storage", updateCase);
$("bring").onclick = () => trial(motion.matches);
if (location.hash === "#restore") trial(motion.matches);
if (location.hash === "#survey") start(motion.matches, true);
function showLab(page) {
  keys.clear();
  pointer = null;
  destination = null;
  last = 0;
  survey({
    page,
    images,
    quiet,
    marks,
    resume: () => {
      hud();
      resume();
    },
    complete: i => {
      marks[i] = true;
      if (count() === 3) prepare(["nursery", "spat", "return"]);
      hud();
    },
    replay: () => {
      startSwim();
      resume();
    },
    navigate: i => {
      resume();
      navigate(i);
    },
    exit,
    returning: !!journey.score,
    flags: (journey.flags ??= new Set()),
    restore: () =>
      passage(quiet, () => {
        stopDive();
        return trial(quiet, { ...journey, survey: true });
      }),
    language: () => {
      ar = !ar;
      draw();
      hud();
      size();
    },
  });
}
function stopDive() {
  active = loaded = false;
  run++;
  cancelAnimationFrame(frame);
  frame = 0;
  keys.clear();
  photo = null;
  slate.close();
  lab.close();
  lens.close();
  $("dive").hidden = true;
}
function exit() {
  stopDive();
  tides.scene("cover");
  $("book").hidden = false;
  go(0);
  $(modern ? "today" : "jump").focus({ preventScroll: true });
}
function count() {
  return marks.filter(Boolean).length;
}
function status(i) {
  return destination?.i === i
    ? "going"
    : near === i
      ? "here"
      : marks[i]
        ? "done"
        : "";
}
function hud() {
  $("dive").classList.toggle("quiet", quiet);
  report(
    "dSite",
    modern
      ? tr("Mission 2 of 3 · Today", "المهمة ٢ من ٣ · اليوم")
      : tr("Mission 1 of 3 · The past", "المهمة ١ من ٣ · الماضي")
  );
  report(
    "dTitle",
    modern
      ? tr("Test the Water", "افحصي الماء")
      : tr("Dive into History", "الغوص في الماضي")
  );
  $("dLog").innerHTML =
    icon("journal") +
    "<span>" +
    tr("Dive log", "السجل") +
    '</span> <bdi dir="ltr">' +
    count().toLocaleString(ar ? "ar-EG" : "en") +
    " / " +
    (ar ? "٣" : "3") +
    "</bdi>";
  label("dLog", tr("Open dive log", "افتحي سجلّ الغوص"));
  $("dPause").innerHTML = icon("pause");
  label("dPause", tr("Pause", "إيقاف مؤقت"));
  $("dHome").innerHTML = icon("home");
  label("dHome", tr("Exit dive", "مغادرة الغوص"));
  report("dLang", ar ? "EN" : "عربي");
  $("sites").replaceChildren();
  $("spots").replaceChildren();
  sites.forEach((s, i) => {
    const b = add(
      $("sites"),
      "route" + i,
      L(s.name),
      () => navigate(i),
      marks[i] ? "tick" : s.symbol
    );
    const m = add(
      $("spots"),
      "spot" + i,
      "",
      () => navigate(i),
      marks[i] ? "tick" : s.symbol
    );
    for (const el of [b, m]) label(el.id, L(s.brief));
  });
  updateHUD();
}
function updateHUD() {
  const going = destination?.i ?? -1;
  sites.forEach((s, i) => {
    $("route" + i).dataset.state = $("spot" + i).dataset.state = status(i);
    $("spot" + i).hidden = going === i;
  });
  let title = tr("Find three clues", "اكتشفي ثلاثة أدلّة");
  let desc = tr(
    "Tap the water to swim or choose a place to explore.",
    "المسي الماء للسباحة أو اختاري مكاناً لاستكشافه."
  );
  if (modern) {
    title = tr("Test the water", "افحصي مياه الهير");
    desc = tr(
      "Choose a sensor or swim to it. Record all three readings.",
      "اختاري جهازاً أو اسبحي نحوه. سجّلي القراءات الثلاث."
    );
  }
  if (count() === 3) {
    title = tr("The dive log is complete", "اكتمل سجلّ الغوص");
    desc = tr(
      "Open your log to review the evidence.",
      "افتحي سجلّكِ لمراجعة الأدلّة."
    );
  }
  if (modern && count() === 3) {
    title = tr("All three readings are in", "اكتملت القراءات الثلاث");
    desc = tr(
      "Open the log to review your findings.",
      "افتحي السجلّ لمراجعة نتائجكِ."
    );
  }
  if (going >= 0) {
    title = L(sites[going].brief);
    desc = tr(
      "Swimming closer… Tap the water to change course.",
      "تقتربين من الموقع… المسي الماء لتغيير الاتجاه."
    );
  } else if (near >= 0 && count() !== 3) {
    title = L(sites[near].brief);
    desc =
      marks[near] && modern
        ? tr(
            "Reading saved. Select the sensor to review it.",
            "حُفظت القراءة. اختاري الجهاز لمراجعتها."
          )
        : marks[near]
          ? tr(
              "Clue recorded. Tap again to review it.",
              "سجّلتِ الدليل. اضغطي مرّة أخرى لمراجعته."
            )
          : tr(
              "Tap the highlighted site or press Enter to investigate.",
              "اختاري الموقع المضيء أو اضغطي على مفتاح الإدخال للاستكشاف."
            );
  }
  const next = marks.indexOf(false);
  if (modern && next >= 0 && going < 0 && (near < 0 || marks[near])) {
    title = tr("Next · ", "التالي · ") + L(stations[next].name);
    desc = tr(
      "Tap the gold button to swim to your next test.",
      "اضغطي الزر الذهبي للسباحة إلى الفحص التالي."
    );
  }
  sites.forEach((_, i) =>
    $("route" + i).classList.toggle(
      "suggest",
      modern && going < 0 && next === i && (near < 0 || marks[near])
    )
  );
  $("dLog").classList.toggle("suggest", count() === 3);
  report("dGoal", title);
  report("dHelp", desc);
}
function navigate(i) {
  wake();
  if (near === i) {
    openSite(i);
    return;
  }
  keys.clear();
  const s = sites[i];
  destination = { x: s.px, y: s.py, i };
  near = -1;
  updateHUD();
}
function goTo(e) {
  wake();
  const r = sea.getBoundingClientRect();
  destination = {
    x: clamp((e.clientX - r.left) / scale + left, 249, 1923),
    y: clamp((e.clientY - r.top) / scale + top, 200, 419),
  };
  near = -1;
  updateHUD();
}
let pointer = null;
sea.onpointerdown = e => {
  if (!loaded || e.target !== sea) return;
  pointer = e.pointerId;
  sea.setPointerCapture(pointer);
  goTo(e);
};
sea.onpointermove = e => {
  if (pointer === e.pointerId) goTo(e);
};
sea.onlostpointercapture = () => (pointer = null);
function swim(dt) {
  const d = diver;
  const k = (a, b) => Number(keys.has(a) || keys.has(b));
  let dx = k("ArrowRight", "KeyD") - k("ArrowLeft", "KeyA"),
    dy = k("ArrowDown", "KeyS") - k("ArrowUp", "KeyW");
  const manual = dx || dy;
  if (manual && destination) {
    destination = null;
    updateHUD();
  }
  if (destination) {
    dx = destination.x - d.x;
    dy = destination.y - d.y;
  }
  const dist = hypot(dx, dy);
  if (abs(dx) > (manual ? 0 : 31)) d.dir = Math.sign(dx);
  const target = d.dir > 0 ? -0.43 : -PI + 0.43;
  const easing = rate => 1 - Math.exp(-rate * dt);
  const diff = target - d.heading;
  d.turn = mix(d.turn, clamp(diff, -1, 1), easing(6));
  d.heading = quiet ? target : d.heading + clamp(diff * 5.6, -3.25, 3.25) * dt;
  const aim = clamp(cos(d.heading) * d.dir * 1.16, 0, 1);
  // Ease into the reef boundaries on sustained directional input.
  const travelX = manual
    ? clamp((dx > 0 ? 1923 - d.x : d.x - 249) / 75, 0, 1)
    : 1;
  const travelY = manual
    ? clamp((dy > 0 ? 419 - d.y : d.y - 200) / 42, 0, 1)
    : 1;
  const thrust = manual ? 1 : min(1, dist / 100);
  const effort =
    thrust *
    (0.4 + 0.6 * aim) *
    (manual ? max(abs(dx) * travelX, abs(dy) * travelY) : 1);
  // Glide after a short burst of kicks, avoiding a mechanically constant beat.
  // Count active strokes, so a new swim always starts with a kick.
  d.drive = effort > 0.08 ? d.drive + dt : Math.max(0, d.drive - 3 * dt);
  if (d.power < 0.05) d.drive = 0;
  const cycle = d.drive % 4.8;
  const glide = clamp(min((cycle - 3.12) * 3, (4.74 - cycle) * 3), 0, 1);
  d.power = mix(
    d.power,
    effort * (1 - 0.68 * glide),
    easing(effort > d.power ? 4.1 : 2.5)
  );
  const before = d.phase;
  d.phase += dt * (1.36 + 4.14 * d.power) * (1 + 0.052 * sin(d.phase - 0.42));
  const pan = clamp(((d.x - left) / W) * 2 - 1, -0.65, 0.65);
  if (
    !quiet &&
    d.power > 0.54 &&
    Math.floor((before - 1.4) / PI) !== Math.floor((d.phase - 1.4) / PI)
  )
    tides.fx("fin", pan, 1.1 + 0.21 * d.power, d.power);
  // Use one respiratory cycle for the rig, buoyancy, exhale audio and mask bubbles.
  d.breath += dt / (4.68 - 0.81 * d.power + 0.17 * sin(clock * 0.71));
  if (d.breath >= 1) {
    d.breath -= 1;
    d.pulse++;
    if (!quiet)
      tides.fx(
        d.pulse % 2 ? "breath" : "trail",
        pan,
        0.95 + 0.12 * d.power,
        0.84 + 0.14 * sin(clock)
      );
  }
  const impulse = 1 + 0.058 * sin(2 * d.phase - 0.74);
  const desired =
    (thrust * 242 * impulse * (1 - 0.14 * glide)) / max(0.001, dist);
  d.vx = mix(
    d.vx,
    desired * dx * aim * travelX,
    easing(abs(diff) > 0.75 ? 6 : 3.35)
  );
  d.vy = mix(d.vy, clamp(desired * dy, -119, 119) * travelY, easing(3.55));
  d.pitch = mix(d.pitch, (-0.245 * d.vy) / 119, easing(3.4));
  d.x = clamp(d.x + d.vx * dt, 249, 1923);
  d.y = clamp(d.y + d.vy * dt, 200, 419);
  if ((d.x <= 249 && d.vx < 0) || (d.x >= 1923 && d.vx > 0)) d.vx = 0;
  if ((d.y <= 200 && d.vy < 0) || (d.y >= 419 && d.vy > 0)) d.vy = 0;
  if (quiet && destination) {
    d.x = destination.x;
    d.y = destination.y;
    d.heading = target;
    d.vx = d.vy = 0;
  }
  const reached =
    destination && (quiet || (dist < 13 && hypot(d.vx, d.vy) < 45));
  const which = destination?.i;
  if (reached) destination = null;
  const candidate =
    destination?.i != null
      ? -1
      : sites.findIndex(s => hypot(s.x - d.x, s.y - d.y) < 290);
  if (near !== candidate || reached) {
    near = reached && which != null ? which : candidate;
    updateHUD();
  }
  if (reached && which != null) {
    d.vx = d.vy = 0;
    openSite(which);
  }
  const cam = clamp(
    d.x - W / 2 + clamp(d.vx * 0.34, -W * 0.056, W * 0.056),
    0,
    2172 - W
  );
  left = quiet ? cam : clamp(mix(left, cam, easing(5)), 0, 2172 - W);
}
function render() {
  const d = diver,
    t = quiet ? 0 : clock;
  c.setTransform(
    reef.width / W,
    0,
    0,
    reef.height / H,
    (-left * reef.width) / W,
    (-top * reef.height) / H
  );
  c.drawImage(modern ? images.silent : images.reef, 0, 0, 2172, 724);
  water(c, t, left, W, quiet, modern);
  if (modern) {
    sites.forEach((s, i) =>
      logger(c, s.x, [550, 582, 573][i], t + i, marks[i])
    );
  } else {
    line(c, t);
    for (let i = 0; i < 4; i++) {
      const a = t * 0.56 + i * 0.54;
      fish(
        c,
        1720 + sin(a) * 74 + 22 * i,
        502 - 25 * i + 13 * sin(1.33 * a),
        44 - i * 3,
        t * 6 + i * 2,
        Math.tanh(9 * cos(a)),
        true
      );
    }
  }
  const x = d.x,
    y =
      d.y -
      (quiet
        ? 0
        : cos(2 * PI * d.breath - 0.44) * (6 - 2 * d.power) +
          1.4 * sin(t * 0.79));
  halo(
    c,
    x,
    538 + 68 * clamp(min((x - 670) / 300, (1600 - x) / 255), 0, 1),
    U * 1.25,
    U * 0.21,
    "#01232c68"
  );
  let pts;
  const angle = quiet ? 0 : d.pitch;
  if (rig) {
    model.style.transform =
      "translate3d(" +
      (x - left - U * 1.45) * scale +
      "px," +
      (y - top - U * 0.925) * scale +
      "px,0)";
    pts = rig.draw(
      t,
      quiet ? 1 : d.phase,
      quiet ? 0.15 : d.power,
      d.heading,
      angle,
      quiet ? 0 : d.turn,
      quiet ? 0 : 2 * PI * d.breath
    );
  } else {
    const turn = (-d.heading - 0.42) / (PI - 0.84);
    const idx =
      turn > 0.05 && turn < 0.95
        ? 32 + Math.round(clamp(turn, 0, 1) * 15)
        : (quiet || d.power < 0.3 ? 16 : 0) +
          (quiet ? 0 : Math.floor((d.phase * 8) / PI) % 16);
    const facing = idx < 32 && turn >= 0.95 ? -1 : 1;
    c.save();
    c.translate(x, y);
    c.scale(facing, 1);
    c.rotate(-angle);
    const frameWidth = images.swim.naturalWidth / 8;
    const frameHeight = images.swim.naturalHeight / 6;
    c.drawImage(
      images.swim,
      (idx % 8) * frameWidth,
      Math.floor(idx / 8) * frameHeight,
      frameWidth,
      frameHeight,
      -1.45 * U,
      -0.925 * U,
      2.9 * U,
      1.85 * U
    );
    c.restore();
    pts = anchors[idx].map(([u, v]) => [
      facing * (u * cos(angle) + v * sin(angle)),
      v * cos(angle) - u * sin(angle),
    ]);
  }
  const [mouth, torch, end] = pts.map(([u, v]) => [x + u * U, y + v * U]);
  beam(c, ...torch, ...end);
  if (!quiet) {
    if (t >= exhale) {
      const breath = d.breath * 4.15;
      if (breath < 1.04) {
        cloud.push({
          drift: d.vx * 0.19,
          x: mouth[0],
          y: mouth[1],
          r: 1.3 + 3.5 * Math.random(),
          start: t,
        });
        if (breath < 0.59)
          cloud.push({
            drift: d.vx * 0.12,
            x: mouth[0] + Math.random() * 9,
            y: mouth[1],
            r: 0.7 + 1.7 * Math.random(),
            start: t,
          });
      }
      exhale = t + 0.052;
    }
    cloud = cloud.filter(b => t - b.start < 4);
    bubbles(c, cloud, t);
  }
  if (destination && destination.i == null && !quiet) {
    c.strokeStyle = "#fff4d496";
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(destination.x, destination.y, 10 + sin(t * 5) * 3, 0, 7);
    c.stroke();
  }
  sites.forEach((s, i) => {
    const b = $("spot" + i);
    b.style.left = (s.x - left) * scale + "px";
    b.style.top = (s.y - top) * scale + "px";
    const offscreen = s.x - left < 25 / scale || s.x - left > W - 25 / scale;
    b.style.visibility =
      offscreen || (abs(x - s.x) < 1.34 * U && abs(y - s.y) < 0.75 * U)
        ? "hidden"
        : "visible";
  });
}
function tick(now) {
  frame = 0;
  if (!active || !loaded || slate.open || lab.open || document.hidden) return;
  if ($("soundPanel").open) {
    last = 0;
    wake();
    return;
  }
  if (last && now - last < 14) {
    wake();
    return;
  }
  const dt = last ? min(0.1, (now - last) * 0.001) : 0;
  last = now;
  if (lens.open) {
    if (site === 2 && light && !solved && !quiet) {
      elapsed += dt;
      paintLens();
    }
  } else {
    clock += dt;
    const n = max(1, Math.ceil(dt / 0.016));
    for (let i = 0; i < n && !lens.open; i++) swim(dt / n);
    render();
    if (quiet && !keys.size && !destination && hypot(diver.vx, diver.vy) < 0.6)
      return;
  }
  wake();
}
function wake() {
  if (
    active &&
    loaded &&
    !frame &&
    !slate.open &&
    !lab.open &&
    !document.hidden &&
    (!lens.open || (site === 2 && light && !solved && !quiet))
  )
    frame = requestAnimationFrame(tick);
}
function openSite(i) {
  tides.ping(modern ? 714 : 565, 0.48, 0.063, 0, modern ? 690 : 562);
  if (modern) {
    showLab(i);
    return;
  }
  keys.clear();
  destination = null;
  pointer = null;
  site = i;
  solved = marks[i];
  elapsed = 0;
  light = false;
  lens.classList.toggle("quiet", quiet);
  lens.showModal();
  showLens();
  lens.scrollTop = 0;
}
function closeSite() {
  lens.close();
  last = 0;
  updateHUD();
  sea.focus({ preventScroll: true });
  wake();
}
lens.oncancel = e => {
  e.preventDefault();
  closeSite();
};
$("dClose").onclick = closeSite;
function paintLens() {
  if (site === 2 && solved && photo) {
    const snap = new Image();
    snap.onload = () => {
      if (site === 2 && solved && lens.open) macro.drawImage(snap, 0, 0);
    };
    snap.src = photo;
    return;
  }
  const im = images[sites[site].pic];
  macro.drawImage(im, 0, 0, 1440, 810);
  if (site !== 2) return;
  if (!quiet) {
    macro.save();
    macro.scale(1440 / 2172, 810 / 724);
    macro.globalAlpha = 0.55;
    water(macro, elapsed, 0, 2172, true, true);
    macro.restore();
  }
  const t = solved || quiet ? 4.5 : elapsed;
  if (!light && !solved) {
    macro.save();
    macro.globalCompositeOperation = "screen";
    halo(macro, 1130, 398, 405, 310, "#ffeaa8bf");
    macro.restore();
    return;
  }
  if (t < 0.6) {
    macro.save();
    macro.globalCompositeOperation = "screen";
    macro.globalAlpha = (1 - t / 0.6) ** 2;
    halo(macro, 1130, 398, 405, 310, "#ffeaa8bf");
    macro.restore();
  }
  for (let i = 0; i < 3; i++) {
    const q = clamp((t - i * 0.64) / 1.8, 0, 1);
    if (!q) continue;
    const e = q * q * (3 - 2 * q);
    macro.globalAlpha = clamp(q * 3, 0, 1);
    fish(
      macro,
      1150 - (800 - i * 159) * e + 22 * sin(t * 1.15 + i * 2),
      400 + [-119, 2, 100][i] * e + 17 * sin(t * 1.5 + i),
      92 + e * 73,
      t * 6.6 + i * 2,
      -1,
      true
    );
  }
  macro.globalAlpha = 1;
}
function collect() {
  if (solved) return;
  if (site === 2) tides.fx("shutter", 0, 1.19);
  else tides.ping(1000, 0.46, 0.068);
  marks[site] = true;
  if (count() === 3 && !journey.survey) prepare(surveyImages);
  solved = true;
  showLens();
  hud();
  $("record").focus();
}
function showLens() {
  const s = sites[site],
    buttons = $("lensBtns");
  $("select").replaceChildren();
  buttons.replaceChildren();
  label("dClose", tr("Back to reef", "العودة إلى الهير"));
  $("dClose").innerHTML = icon("close");
  report("focusSite", L(s.brief));
  report("focusTitle", L(solved ? s.found : s.question));
  report("focusText", L(solved ? s.fact : s.prompt));
  paintLens();
  if (solved) {
    const done = count() === 3;
    add(
      buttons,
      "record",
      done
        ? tr("Finish mission 1", "أنهي المهمة الأولى")
        : tr("Keep exploring", "واصلي الاستكشاف"),
      () => {
        closeSite();
        if (done) dialog("log");
      },
      done ? "journal" : "next",
      true
    );
  } else if (site === 2) {
    if (!light) {
      add(
        buttons,
        "dim",
        tr("Dim torch", "خفّفي الإضاءة"),
        () => {
          tides.fx("shells", 0, 0.72, 0.47);
          light = true;
          last = 0;
          showLens();
          $("take").focus();
          wake();
        },
        "spark",
        true
      );
    } else {
      report(
        "focusText",
        tr(
          "Wait until all three fish leave the hollow, then take the photo.",
          "انتظري خروج السمكات الثلاث من التجويف، ثم التقطي الصورة."
        )
      );
      add(
        buttons,
        "take",
        tr("Take photo", "التقطي صورة"),
        () => {
          if (!quiet && elapsed < 3.08) {
            report(
              "focusText",
              tr(
                "Some fish are still coming out. Wait a moment and try again.",
                "بعض السمكات لا تزال تخرج من مخبئها. انتظري قليلاً وحاولي مرّة أخرى."
              )
            );
            return;
          }
          photo = macro.canvas.toDataURL("image/jpeg", 0.93);
          collect();
        },
        "camera",
        true
      );
    }
  } else
    s.options.forEach(([x, y, w, h, en, arabic, miss, missAr], i) => {
      const btn = add($("select"), "clue" + i, "", () => {
        if (i === 1) collect();
        else report("focusText", tr(miss, missAr));
      });
      btn.style.cssText =
        "left:" + x + "%;top:" + y + "%;width:" + w + "%;height:" + h + "%";
      label(btn.id, tr(en, arabic));
    });
}
function resume() {
  slate.close();
  last = 0;
  sea.focus({ preventScroll: true });
  wake();
}
function dialog(kind) {
  if (modern && kind === "log") {
    showLab("log");
    return;
  }
  keys.clear();
  pointer = null;
  const log = kind === "log",
    done = log && count() === 3;
  slate.dataset.paused = String(!log);
  slate.replaceChildren();
  function content(tag, text, parent = slate) {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  }
  content(
    "small",
    done
      ? tr("Mission 1 complete", "اكتملت المهمة الأولى")
      : tr("Al Sinniyah · A fictional dive", "السينية · غوص في عالم الخيال")
  );
  content(
    "h2",
    log
      ? done
        ? tr("Three clues from the past", "ثلاثة أدلّة من الماضي")
        : tr("Dive log", "سجلّ الغوص")
      : kind === "exit"
        ? tr("Leave the reef?", "هل تغادرين الهير؟")
        : tr("Dive paused", "توقّف الغوص مؤقتاً")
  ).id = "slateTitle";
  if (log) {
    sites.forEach((s, i) => {
      const el = content("div", "");
      el.className = "entry";
      const im = new Image();
      im.src = i === 2 && photo ? photo : images[s.pic].src;
      im.alt =
        i === 2 && photo ? tr("Three striped fish", "ثلاث سمكات مخططة") : "";
      el.append(im);
      const copy = content("div", "", el);
      content("strong", L(marks[i] ? s.found : s.brief), copy);
      content(
        "p",
        marks[i] ? L(s.fact) : tr("Still to explore", "لم يُستكشف بعد"),
        copy
      );
    });
    if (done && !journey.survey)
      content(
        "p",
        tr(
          "The oysters gave fish a place to hide. Today there are fewer oysters. Can you find two warning signs in the water?",
          "وفّر المحار مخبأً للأسماك، لكنّ عدده اليوم أقلّ. هل تستطيعين اكتشاف علامتَي خطر في الماء؟"
        )
      );
  } else if (kind === "exit")
    content(
      "p",
      tr(
        "Returning to the cover clears this dive log.",
        "عند العودة إلى الغلاف سيُمسح سجلّ هذه الجولة."
      )
    );
  else
    content(
      "p",
      tr(
        "Tap or drag in the water to steer Noora. Choose a site to swim there. With a keyboard, use the arrows or WASD, press 1–3 for a site and Enter to investigate nearby.",
        "المسي الماء أو اسحبي إصبعكِ لتوجيه نورة. اختاري موقعاً للسباحة إليه. يمكنكِ استخدام الأسهم أو WASD، والأرقام 1–3 لاختيار موقع، ومفتاح الإدخال للاستكشاف عن قرب."
      )
    );
  const controls = content("div", "");
  controls.className = "buttons";
  if (done)
    add(
      controls,
      "toPresent",
      journey.survey
        ? tr("See my rewards", "اعرضي مكافآتي")
        : tr("Next · Test the water", "التالي · افحصي الماء"),
      () =>
        passage(quiet, () => {
          const updated = { ...journey, history: true };
          stopDive();
          if (updated.survey) return trial(quiet, updated);
          return start(quiet, true, false, updated);
        }),
      "next",
      true
    );
  add(
    controls,
    "resumeDive",
    tr("Resume dive", "واصلي الغوص"),
    resume,
    "resume",
    !done
  );
  if (!log && kind !== "exit")
    add(
      controls,
      "motion",
      quiet
        ? tr("Enable motion", "تشغيل الحركة")
        : tr("Reduce motion", "تقليل الحركة"),
      () => {
        quiet = !quiet;
        hud();
        resume();
      }
    );
  if (done)
    add(
      controls,
      "againDive",
      tr("Replay dive", "أعيدي الغوص"),
      () => {
        startSwim();
        resume();
      },
      "again"
    );
  if (kind === "exit")
    add(
      controls,
      "exitDive",
      tr("Return home", "العودة للرئيسية"),
      exit,
      "home",
      false
    );
  // Keep Next above the evidence on small screens.
  if (done) slate.querySelector("h2").after($("toPresent"));
  slate.showModal();
  slate.scrollTop = 0;
}
slate.oncancel = e => {
  e.preventDefault();
  resume();
};
$("dHome").onclick = () => dialog("exit");
$("dPause").onclick = () => dialog("pause");
$("dLog").onclick = () => dialog("log");
$("dLang").onclick = () => {
  ar = !ar;
  draw();
  hud();
  size();
  wake();
};
function clear() {
  keys.clear();
  pointer = null;
  last = 0;
}
window.addEventListener("blur", clear);
document.addEventListener("visibilitychange", () => {
  clear();
  wake();
});
new ResizeObserver(() => {
  if (loaded) {
    size();
    wake();
  }
}).observe(sea);
const steer = [
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
];
document.addEventListener("keydown", e => {
  if (
    !active ||
    !loaded ||
    transferring ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    lens.open ||
    slate.open ||
    lab.open
  )
    return;
  if (steer.includes(e.code)) {
    e.preventDefault();
    keys.add(e.code);
    wake();
    sea.focus({ preventScroll: true });
    return;
  }
  if (e.repeat) return;
  if (e.code === "Escape" || e.code === "KeyP") {
    e.preventDefault();
    dialog("pause");
  }
  if (e.code === "KeyL") dialog("log");
  if (/^Digit[123]$/.test(e.code)) navigate(+e.code.at(-1) - 1);
  if (e.code === "Enter" && near >= 0 && e.target === sea) {
    e.preventDefault();
    openSite(near);
  }
});
document.addEventListener("keyup", e => keys.delete(e.code));
