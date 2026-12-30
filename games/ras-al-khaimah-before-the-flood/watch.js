import { createMix } from "./mix.js";
import { createRewards } from "./rewards.js";
import { createPlanner } from "./planning.js";
import { createRescue } from "./rescue.js";
import {
  flight3d,
  overhead,
  posts,
  goals,
  safeHeight,
  clamp,
} from "./valley.js";
const $ = id => document.getElementById(id);
const symbols = {
  logo: '<path d="M3 17 12 3l9 14M1 20h22M7 11l3 1.2 2-2.6 2 2 2.6-1.3M8 17l3-3 2 2 2-1 2 2"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q7 7 0 14"/>',
  silent: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',
  arrow: '<path d="M3 12h17m-6-7 7 7-7 7"/>',
  home: '<path d="M3 11 12 3l9 8v10h-6v-7H9v7H3Z"/>',
  play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
  pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  check: '<path d="m4 12 5 5L20 6" stroke-width="2.5"/>',
  scan: '<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5"/><circle cx="12" cy="12" r="3"/>',
  restart: '<path d="M4 10a8.4 8.4 0 1 1 1 7M3 4v6h6"/>',
  pack: '<rect x="4" y="5" width="16" height="16" rx="5"/><path d="M9 5V2h6v3M4 11h16M8 15h8v6H8z"/>',
  radio:
    '<circle cx="12" cy="9" r="2"/><path d="M8 5q-4 4 0 8m8-8q4 4 0 8M5 2q-7 7 0 14M19 2q7 7 0 14M9 22l3-11 3 11M11 18h3"/>',
};
const icon = k =>
  '<svg class="' +
  k +
  '" viewBox="0 0 24 24" aria-hidden="true">' +
  symbols[k] +
  "</svg>";
const label = (el, text) => {
  el.setAttribute("aria-label", text);
  el.title = text;
};
const film = $("film");
const mix = createMix();
mix.scene("summit");
let ar = false,
  scene = "menu",
  muted = false,
  tool = 0,
  stage = 0,
  warned = false;
const tr = (e, a) => (ar ? a : e),
  txt = (id, en, arabic) => ($(id).textContent = tr(en, arabic));
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let report = null;
const rewards = createRewards($, tr);
const planner = createPlanner({
  $,
  tr,
  icon,
  motion,
  tapTone,
  mix,
  muted: () => muted,
  finish: (summary, firstTestPassed) => {
    rewards.finish(firstTestPassed);
    report = summary;
    show("end");
  },
});
function beginPlanning(afterRescue = false) {
  if (!afterRescue) rewards.practice();
  warned = afterRescue;
  report = null;
  tapTone(820);
  planner.start(afterRescue);
  show("planning");
}
$("planNow").onclick = $("retryPlan").onclick = () => beginPlanning(false);
const rescue = createRescue({
  $,
  tr,
  icon,
  motion,
  tapTone,
  mix,
  onUnsafe: rewards.miss,
  finish: () => beginPlanning(true),
});
const scenes = [
  "planning",
  "rescue",
  "menu",
  "overview",
  "cinema",
  "case",
  "end",
];
function render() {
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  $("intro").dir = $("basebar").dir = ar ? "rtl" : "ltr";
  $("lang").textContent = tr("عربي", "EN");
  $("lang").lang = tr("ar", "en");
  label($("lang"), tr("العربية", "English"));
  $("stamp").innerHTML = icon("logo");
  $("stamp").hidden = scene !== "menu";
  $("home").hidden = scene === "menu";
  $("home").innerHTML = icon("home");
  label($("home"), tr("Mission home", "بداية المهمة"));
  $("sound").innerHTML = icon(muted ? "silent" : "sound");
  label(
    $("sound"),
    muted ? tr("Enable sound", "تشغيل الصوت") : tr("Mute sound", "كتم الصوت")
  );
  film.muted = muted;
  $("current").muted = muted;
  if (
    location.protocol.startsWith("http") &&
    location.pathname.startsWith("/games/")
  ) {
    const book = new URLSearchParams(location.search).get("from") === "book";
    $("exit").hidden = false;
    $("exit").href = book
      ? "/eco-journey?chapter=ras-al-khaimah"
      : "/games/uae-eco-missions/index.html";
    $("exit").textContent = book
      ? tr("Travel book", "كتاب الرحلة")
      : tr("All missions", "كل المهام");
  }
  txt("region", "Ras Al Khaimah", "رأس الخيمة");
  $("chapter").textContent = {
    menu: tr("06  /  Hajar Mountains", "٠٦  /  جبال الحجر"),
    planning: tr("The next storm", "العاصفة القادمة"),
    rescue: tr("Rescue before the flood", "الإنقاذ قبل السيل"),
    overview: tr("Eyes in the Sky", "عيون في السماء"),
    case: tr("Rescue equipment", "معدات الإنقاذ"),
    cinema: tr("Wadi camera  /  Simulation", "كاميرا الوادي  /  محاكاة"),
    end: tr("Field report", "التقرير الميداني"),
  }[scene];
  for (const key of scenes) $(key).hidden = scene !== key;
  if (scene === "menu") {
    rewards.menu();
    txt("ridgeline", "Jebel Jais", "جبل جيس");
    $("title").innerHTML = tr(
      "Before <span>the Flood</span>",
      "قبل <span>السيل</span>"
    );
    txt(
      "brief",
      "You’re Noora, a mountain rescue officer. Fly the drone, guide four campers to safety and help the village prepare for the next storm.",
      "أنتِ نورة، مسؤولة الإنقاذ الجبلي. حلّقي بالمسيّرة، وأرشدي أربعة مخيّمين إلى الأمان، وساعدي القرية على الاستعداد للعاصفة القادمة."
    );
    $("start").innerHTML =
      tr("Fly the drone", "حلّقي بالمسيّرة") + icon("arrow");
    $("planNow").innerHTML = icon("logo") + tr("Flood lab", "مختبر السيول");
    $("quick").innerHTML = icon("play") + tr("Flood video", "فيديو السيل");
    $("rescueNow").innerHTML =
      icon("radio") + tr("Start rescue", "ابدئي الإنقاذ");
    $("kit").innerHTML = icon("pack") + tr("Noora’s field kit", "معدات نورة");
    txt("fiction", "Fictional rescue simulation", "محاكاة لعملية إنقاذ خيالية");
  } else if (scene === "overview") survey();
  else if (scene === "case") kit();
  else if (scene === "rescue") rescue.render();
  else if (scene === "planning") planner.render();
  else if (scene === "cinema") {
    txt("skip", "Field report", "التقرير");
    label($("seek"), tr("Flood timeline", "زمن المحاكاة"));
    film.setAttribute(
      "aria-label",
      tr(
        "A storm builds over the ridge. A muddy flood moves down a dry wadi.",
        "تتجمّع السحب فوق الجبل ثم يندفع السيل في مجرى الوادي الجاف."
      )
    );
    status();
  } else {
    $("status").innerHTML =
      (warned ? icon("radio") : "") +
      (warned
        ? tr("Warning sent", "أُرسل التحذير")
        : tr("Wadi camera  /  Replay", "كاميرا الوادي  /  تسجيل"));
    txt(
      "result",
      "Rain upstream can flood a dry valley.",
      "قد تغمر السيول الوادي الجاف بسبب الأمطار في أعالي الجبال."
    );
    txt(
      "lesson",
      "The rain fell in the mountains. Water ran downhill through the wadi toward the tents. If a flood threatens, move to higher ground away from the channel. Never walk or drive through floodwater.",
      "هطل المطر على الجبال، فاندفعت المياه عبر الوادي نحو الخيام. عند خطر السيول، انتقلي إلى مكان مرتفع بعيداً عن المجرى. لا تعبرِي مياه السيل مشياً أو بالسيارة."
    );
    if (warned) {
      $("status").innerHTML =
        icon("radio") +
        tr("Warning sent · 4/4 safe", "أُرسل التحذير · الأربعة بأمان");
      txt(
        "result",
        "All four reached high ground.",
        "وصل الأربعة إلى مكان مرتفع."
      );
      txt(
        "lesson",
        "You warned the camp before the water arrived and kept everyone away from the crossing. Stay together on high ground until authorities give the all-clear. Never walk or drive through floodwater.",
        "حذّرتِ المخيّمين قبل وصول المياه وأبعدتِ الجميع عن المعبر. ابقوا معاً في مكان مرتفع حتى تعلن السلطات زوال الخطر. لا تعبروا مياه السيل سيراً أو بالسيارة."
      );
    }
    $("retryPlan").hidden = !report;
    if (report) {
      if (!warned)
        $("status").innerHTML =
          icon("check") + tr("Storm test passed", "نجح اختبار العاصفة");
      txt(
        "result",
        "The camp and village stayed dry.",
        "بقي المخيّم والقرية جافّين."
      );
      txt(
        "lesson",
        "The new camp sits above the floodplain. The basin held " +
          report.stored +
          " water units and cut the peak flow at the village from 10 to " +
          report.peak +
          ". This was a simulation. In a flood, follow official warnings and never cross floodwater.",
        "أصبح المخيّم فوق السهل الفيضي. احتفظ الحوض بـ " +
          report.stored +
          " وحدة ماء فانخفضت ذروة التدفّق عند القرية من 10 إلى " +
          report.peak +
          ". هذه محاكاة. عند حدوث سيل اتّبعوا التحذيرات الرسمية ولا تعبروا مياهه."
      );
      $("retryPlan").textContent = tr("New plan", "خطّة جديدة");
    }
    rewards.show(report);
    $("repeatRescue").innerHTML =
      icon("radio") +
      tr(
        warned ? "Redo rescue" : "Start rescue",
        warned ? "أعيدي الإنقاذ" : "ابدئي الإنقاذ"
      );
    $("again").innerHTML =
      icon(warned ? "restart" : "scan") +
      (warned
        ? tr("Fly again", "حلّقي مجدداً")
        : tr("Fly the drone", "حلّقي بالمسيّرة"));
    $("review").innerHTML = icon("play") + tr("Flood camera", "كاميرا السيل");
  }
}
function show(next) {
  if (scene === "planning") planner.stop();
  if (scene === "rescue") rescue.stop();
  if (scene === "cinema") film.pause();
  if (scene === "overview" && next !== "overview") stopFlight();
  const from = scene;
  scene = next;
  if (next !== "overview") {
    mix.scene(
      {
        menu: "summit",
        case: "summit",
        rescue: "rescue",
        planning: "basin",
        cinema: "",
        end: report && from === "planning" ? "safe" : "",
      }[next]
    );
  }
  render();
  if (next === "rescue" || (next === "planning" && from === "rescue"))
    mix.effect("radio");
  if (next === "end" && from === "planning" && !$("award").hidden)
    mix.effect("seal", motion.matches ? 0 : 0.33);
  window.scrollTo(0, 0);
  if (!motion.matches)
    $(next).animate([{ opacity: 0.18 }, { opacity: 1 }], {
      duration: next === "end" ? 820 : 520,
      easing: "ease-out",
    });
  const target = {
    planning: "planTitle",
    rescue: "radioTitle",
    menu: "start",
    case: "itemName",
    overview: "overview",
    cinema: "play",
    end: "result",
  }[scene];
  $(target).tabIndex = $(target).tagName === "BUTTON" ? 0 : -1;
  $(target).focus({ preventScroll: true });
}
function start() {
  rewards.start();
  report = null;
  stage = 0;
  warned = false;
  resetFlight();
  show("overview");
}
function tapTone(f) {
  if (muted) return;
  try {
    mix.unlock();
    const ctx = mix.ctx;
    if (!ctx) return;
    const o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime;
    o.frequency.value = f;
    v.gain.setValueAtTime(0.00001, t);
    v.gain.exponentialRampToValueAtTime(0.075, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.00001, t + 0.23);
    o.connect(v);
    v.connect(mix.output);
    o.start();
    o.stop(t + 0.24);
  } catch {}
}
function kit() {
  const cards = [
    [
      tr("Noora", "نورة"),
      tr("Mountain rescue officer", "مسؤولة الإنقاذ الجبلي"),
      tr(
        "A climbing helmet protects Noora’s head. Reflective strips help the team spot her in low light.",
        "تحمي الخوذة رأس نورة، وتساعد الشرائط العاكسة الفريق على رؤيتها في الإضاءة الخافتة."
      ),
    ],
    [
      tr("Drone", "المسيّرة"),
      tr("A view from above", "نظرة من الأعلى"),
      tr(
        "A camera under the drone shows where rain is falling, even when the campsite is dry.",
        "تُظهر الكاميرا أسفل المسيّرة مكان هطول المطر حتى لو ظلّ المخيّم جافاً."
      ),
    ],
    [
      tr("Controller", "وحدة التحكّم"),
      tr("Camera controls", "التحكّم بالكاميرا"),
      tr(
        "Noora checks the drone’s screen for the lowest ground between the slopes.",
        "تتابع نورة شاشة المسيّرة لتحدّد أخفض نقطة بين المنحدرات."
      ),
    ],
    [
      tr("Radio", "اللاسلكي"),
      tr("Early warning", "إنذار مبكّر"),
      tr(
        "Noora can radio the rescue team to alert campers before the water reaches them.",
        "تتواصل نورة مع فريق الإنقاذ عبر اللاسلكي لتحذير المخيّمين قبل وصول السيل."
      ),
    ],
  ];
  $("tools").alt = tr(
    "Front and back views of Noora in a rescue suit with a drone, controller and radio.",
    "نورة بزيّ الإنقاذ من الأمام والخلف، مع مسيّرة ووحدة تحكّم وجهاز لاسلكي."
  );
  $("itemName").textContent = cards[tool][1];
  $("itemText").textContent = cards[tool][2];
  $("tabs").replaceChildren();
  cards.forEach(([name], i) => {
    const b = document.createElement("button");
    b.id = "tab" + i;
    b.textContent = name;
    b.setAttribute("aria-pressed", i === tool);
    b.onclick = () => {
      tool = i;
      tapTone(560);
      kit();
      $("tab" + i).focus({ preventScroll: true });
    };
    $("tabs").append(b);
  });
}
function watch() {
  film.volume = 0.37;
  film.playbackRate = 1;
  film.currentTime = 0;
  show("cinema");
  film.play().catch(status);
}
$("speed").onclick = () => {
  film.playbackRate = film.playbackRate === 1 ? 0.5 : 1;
  status();
};
function status() {
  const slow = film.playbackRate < 1;
  $("speed").textContent = slow ? "0.5×" : "1×";
  $("speed").setAttribute("aria-pressed", slow);
  label(
    $("speed"),
    slow
      ? tr("Return to normal speed", "العودة إلى السرعة العادية")
      : tr("Watch at half speed", "شاهدي بنصف السرعة")
  );

  const t = film.currentTime;
  $("play").innerHTML = icon(film.paused ? "play" : "pause");
  label(
    $("play"),
    film.paused ? tr("Play", "تشغيل") : tr("Pause", "إيقاف مؤقت")
  );
  $("timer").textContent = "0:" + String(Math.floor(t)).padStart(2, "0");
  $("seek").value = t;
  const copy =
    t < 3.8
      ? warned
        ? tr(
            "Upstream camera · Watch how the flood began.",
            "كاميرا أعلى الوادي · شاهدي كيف بدأ السيل."
          )
        : tr(
            "Watch the dry channel below the storm.",
            "راقبي المجرى الجافّ أسفل العاصفة."
          )
      : t < 6.9
        ? tr(
            "Rainwater is gathering upstream.",
            "تتجمّع مياه الأمطار في أعالي الجبال."
          )
        : t < 10.9
          ? tr(
              "Look between the trees. The first surge is coming.",
              "انظري بين الأشجار. تقترب أولى دفعات السيل."
            )
          : t < 15.4
            ? ""
            : tr(
                "Stay on high ground, away from the water.",
                "ابقي في مكان مرتفع بعيداً عن المياه."
              );
  if ($("caption").textContent !== copy) $("caption").textContent = copy;
}
function toggle() {
  if (film.paused) film.play().catch(status);
  else film.pause();
}
$("home").onclick = () => show("menu");
$("start").onclick = $("again").onclick = start;
$("quick").onclick = () => {
  rewards.practice();
  report = null;
  warned = false;
  watch();
};
$("review").onclick = watch;
function beginRescue() {
  report = null;
  warned = true;
  tapTone(910);
  rescue.start();
  show("rescue");
}
$("rescueNow").onclick = $("repeatRescue").onclick = () => {
  rewards.practice();
  beginRescue();
};
$("kit").onclick = () => {
  tool = 0;
  show("case");
};
$("lang").onclick = () => {
  ar = !ar;
  render();
};
$("sound").onclick = () => {
  muted = !muted;
  mix.mute(muted);
  if (!muted && scene === "overview") rotors();
  render();
  if (!muted && scene !== "cinema") tapTone(570);
};
$("play").onclick = film.onclick = toggle;
$("seek").oninput = e => {
  film.currentTime = +e.target.value;
  status();
};
film.ontimeupdate = film.onpause = film.onplay = status;
$("skip").onclick = film.onended = () => {
  if (scene === "cinema") show("end");
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) film.pause();
});
document.addEventListener("keydown", e => {
  if ($("rules").open) return;
  if (e.key === "Escape") {
    if (scene === "planning" && planner.pause()) return;
    if (scene === "rescue" && rescue.pause()) return;
    if (scene === "overview" && mode !== "fly" && stage < 3) resumeFlight();
    else show("menu");
  }
  if (e.key.toLowerCase() === "m") $("sound").click();
});
// Standoff waypoints keep the flight path over the valley, clear of the rain cell.
let mode = "brief",
  vehicle,
  view,
  frame = 0,
  last = 0,
  clock = 0,
  pilot = null,
  stick = null,
  controls = new Set(),
  streams = new Set(),
  lastSaved = -1,
  photo = false,
  feedback = "",
  scanning = 0,
  session = 0,
  loaded = false;
const siteNames = () => [
  tr("Rain gauge", "مقياس المطر"),
  tr("Wadi junction", "ملتقى الشعاب"),
  tr("Campsite", "المخيّم"),
];
const keys = [
  "ArrowUp",
  "ArrowDown",
  "ArrowRight",
  "ArrowLeft",
  "w",
  "s",
  "d",
  "a",
  "q",
  "e",
  "+",
  "-",
];
const atSite = () => distance() <= 7;
const distance = () =>
  Math.hypot(goals[stage][0] - vehicle.x, goals[stage][1] - vehicle.z);
const flightAudio = {};
function rotors() {
  if (muted || !mix.ctx || flightAudio.gain) return;
  const ctx = mix.ctx,
    gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(mix.output);
  const wave = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  let v = wave.getChannelData(0);
  for (let i = 0; i < v.length; i++) v[i] = Math.random() - 0.5;
  const noise = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter();
  noise.buffer = wave;
  noise.loop = true;
  filter.type = "lowpass";
  filter.frequency.value = 870;
  noise.connect(filter).connect(gain);
  noise.start();
  const motors = [94, 97, 182, 284].map(f => {
    const o = ctx.createOscillator(),
      a = ctx.createGain();
    o.frequency.value = f;
    a.gain.value = 0.075;
    o.connect(a).connect(gain);
    o.start();
    return [o, f];
  });
  Object.assign(flightAudio, { ctx, gain, motors });
}
function volume(speed = 0) {
  const a = flightAudio;
  if (!a.gain) return;
  const on =
    scene === "overview" &&
    !document.hidden &&
    !muted &&
    (mode === "fly" || mode === "scan");
  a.gain.gain.setTargetAtTime(
    on ? 0.09 + speed * 0.003 : 0,
    a.ctx.currentTime,
    0.09
  );
  if (on)
    for (const [o, f] of a.motors)
      o.frequency.setTargetAtTime(
        f * (1 + speed * 0.018 + 0.025 * Math.sin(clock * 3)),
        a.ctx.currentTime,
        0.12
      );
}
function clearInput() {
  controls.clear();
  stick = null;
  $("stick").firstElementChild.style.transform = "";
}
function halt() {
  clearInput();
  pilot = null;
  scanning = 0;
  cancelAnimationFrame(frame);
  frame = last = 0;
  volume();
}
function stopFlight() {
  session++;
  mode = "off";
  halt();
  $("lab").replaceChildren();
}
function resetFlight() {
  mode = "brief";
  halt();
  feedback = "";
  photo = false;
  zoomed = false;
  streams.clear();
  lastSaved = -1;
  clock = 0;
  vehicle = { x: -2, z: 141, vx: 0, vz: 0, h: 42.75, alt: 34, dt: 0 };
  tapTone(580);
  rotors();
}
async function initFlight() {
  const token = ++session;
  const l = $("loading");
  l.hidden = false;
  l.textContent = tr("Connecting camera…", "جارٍ توصيل الكاميرا…");
  try {
    await Promise.all([$("terrain").decode(), $("airframe").decode()]);
    if (token !== session) return;
    if (!view) {
      const c = $("flycam");
      try {
        if (!c.getContext("webgl2", { antialias: true })) throw Error("canvas");
        view = flight3d(c, $("terrain"));
        c.dataset.mode = "3d";
      } catch {
        const replacement = c.cloneNode();
        c.replaceWith(replacement);
        view = overhead(replacement, $("terrain"));
        replacement.dataset.mode = "map";
      }
    }
    view.resize();
    loaded = true;
    l.hidden = true;
    paint();
    if (mode === "fly") wake();
  } catch (e) {
    l.textContent = tr("Camera unavailable. ", "تعذّر تشغيل الكاميرا. ");
    const b = document.createElement("button");
    b.textContent = tr("Retry", "إعادة المحاولة");
    b.onclick = initFlight;
    l.append(b);
  }
}
function survey() {
  mix.scene(mode === "brief" ? "summit" : "flight");
  mix.pause(mode === "help");
  mix.soften(["scan", "study", "evidence"].includes(mode));
  const fly = mode === "fly" || mode === "scan";
  $("console").dir = $("commands").dir = ar ? "rtl" : "ltr";
  $("lab").hidden = fly;
  $("cockpit").classList.toggle("dim", !fly);
  $("cockpit").inert = !fly;
  $("sweep").hidden = mode !== "scan";
  if (!loaded) initFlight();
  else if (fly) {
    view.resize();
    paint();
  }
  if (fly) {
    $("lab").replaceChildren();
    label($("stick"), tr("Drag to steer", "اسحبي للتوجيه"));
    label($("up"), tr("Climb", "ارتفاع"));
    label($("down"), tr("Descend", "انخفاض"));
    label($("help"), tr("Pause and controls", "إيقاف وتعليمات"));
    hud();
    wake();
  } else panel();
  volume();
}
function enter(next) {
  if (next === "evidence") lastSaved = stage;
  mode = next;
  halt();
  feedback = "";
  survey();
  $("lab").scrollTop = 0;
  const el = mode === "fly" ? $("operate") : $("labTitle");
  el?.focus({ preventScroll: true });
}
function resumeFlight() {
  if (stage < 3) enter("fly");
}
function wake() {
  if (
    loaded &&
    !frame &&
    scene === "overview" &&
    !document.hidden &&
    (mode === "fly" || mode === "scan")
  )
    frame = requestAnimationFrame(tick);
}
function paint() {
  if (!loaded || stage >= 3) return;
  const [u, v] = view.draw(vehicle, stage, clock, motion.matches);
  const node = $("beacon"),
    w = $("flycam").clientWidth,
    h = $("flycam").clientHeight;
  let px = clamp(u * w, 46, w - 46),
    py = clamp(v * h, Math.min(134, h * 0.32), h * 0.64);
  // Leave the drone, the controls and the current objective clear.
  if (Math.abs(px - w * 0.5) < Math.min(w * 0.175, 190) && py < h * 0.54)
    py = h * 0.57;
  if (w >= 700 || w > h) {
    const box = $("console").getBoundingClientRect();
    if (px < box.right + 40 && py < box.bottom + 75) px = box.right + 44;
  } else py = Math.min(py, h - 272);
  node.style.left = px + "px";
  node.style.top = py + "px";
  const off = Math.abs(px - u * w) > 45 || Math.abs(py - v * h) > 60;
  $("locate").style.transform = off
    ? "rotate(" + Math.atan2(v * h - py, u * w - px) + "rad)"
    : "";
  node.classList.toggle("off", off);
}
function put(el, t) {
  if ($(el).textContent !== t) $(el).textContent = t;
}
function hud() {
  const d = Math.round(distance()),
    near = atSite(),
    scan = mode === "scan";
  put("stageName", tr("Site ", "الموقع ") + (stage + 1) + " / 3");
  put("task", siteNames()[stage]);
  put("height", Math.round(vehicle.h - 0.062 * vehicle.z) + tr(" m", " م"));
  put("targetDist", near ? "✓" : d + tr(" m", " م"));
  $("beacon").hidden = near || scan;
  $("beacon").classList.toggle("moving", !!pilot);
  label($("beacon"), tr("Guide me to ", "وجّهيني إلى ") + siteNames()[stage]);
  put(
    "hint",
    scan
      ? tr("Reading sensor…", "جارٍ جمع البيانات…")
      : near
        ? tr("In range. Tap Scan.", "وصلتِ. اضغطي افحصي.")
        : pilot
          ? tr("Flying to the marker…", "في الطريق إلى العلامة…")
          : tr(
              "Drag the stick or tap the gold marker.",
              "اسحبي عصا التوجيه أو اضغطي العلامة الذهبية."
            )
  );
  put(
    "operate",
    scan
      ? Math.min(100, Math.round(scanning * 100)) + "%"
      : near
        ? tr("Scan", "افحصي")
        : pilot
          ? tr("Hover", "توقّفي")
          : tr("Fly to site", "توجّهي للموقع")
  );
  $("operate").disabled = scan;
  $("up").disabled = vehicle.alt >= 48 || scan;
  $("down").disabled = vehicle.alt <= 22 || scan;
}
function guide() {
  if (mode !== "fly") return;
  clearInput();
  pilot = goals[stage];
  if (motion.matches) {
    const [x, z] = pilot;
    Object.assign(vehicle, {
      x,
      z,
      vx: 0,
      vz: 0,
      h: safeHeight(x, z, vehicle.alt),
    });
    pilot = null;
    paint();
  }
  tapTone(620);
  hud();
}
function operate() {
  if (mode !== "fly") return;
  if (!atSite()) {
    if (pilot) {
      pilot = null;
      vehicle.vx = vehicle.vz = 0;
      hud();
    } else guide();
    return;
  }
  pilot = null;
  clearInput();
  vehicle.vx = vehicle.vz = 0;
  scanning = 0;
  mode = "scan";
  tapTone(790);
  survey();
}
function tick(now) {
  frame = 0;
  if (scene !== "overview" || !["fly", "scan"].includes(mode)) return;
  const dt = last ? Math.min(0.16, (now - last) / 1000) : 0.016;
  last = now;
  clock += dt;
  const s = vehicle;
  const oldHeight = s.h;
  s.dt = dt;
  const held = (...a) => +a.some(k => controls.has(k));
  let x = held("d", "ArrowRight") - held("a", "ArrowLeft") + (stick?.x || 0),
    z = held("s", "ArrowDown") - held("w", "ArrowUp") + (stick?.z || 0);
  if (mode === "scan") {
    scanning += dt / (motion.matches ? 0.22 : 1.38);
    if (scanning >= 1) {
      tapTone(1050);
      enter(stage === lastSaved ? "evidence" : "study");
      return;
    }
  } else {
    const k = held("e", "+") - held("q", "-");
    s.alt = clamp(s.alt + dt * k * 12, 22, 48);
    if (pilot) {
      x = pilot[0] - s.x;
      z = pilot[1] - s.z;
      const d = Math.hypot(x, z);
      if (d < 0.28) {
        x = z = 0;
        pilot = null;
      } else {
        const f = Math.min(17 / d, 3.1);
        x *= f;
        z *= f;
      }
    } else {
      const gain = 14 / Math.max(1, Math.hypot(x, z));
      x *= gain;
      z *= gain;
    }
    const a = 1 - Math.exp(-dt * 8.6);
    s.vx += (x - s.vx) * a;
    s.vz += (z - s.vz) * a;
    s.x = clamp(s.x + s.vx * dt, -45, 50);
    s.z = clamp(s.z + s.vz * dt, -68, 145);
    s.h = Math.max(
      safeHeight(s.x, s.z, 0),
      s.h + (safeHeight(s.x, s.z, s.alt) - s.h) * (1 - Math.exp(-dt * 3))
    );
  }
  volume(
    Math.hypot(s.vx, s.vz) +
      Math.min(8, Math.max(-3, (s.h - oldHeight) / Math.max(dt, 0.001)))
  );
  paint();
  hud();
  wake();
}
$("stick").onpointerdown = e => {
  if (mode !== "fly") return;
  e.currentTarget.setPointerCapture(e.pointerId);
  pilot = null;
  stick = { id: e.pointerId, x: 0, z: 0 };
  steer(e);
};
function steer(e) {
  if (!stick || stick.id !== e.pointerId) return;
  const r = $("stick").getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width - 0.5,
    z = (e.clientY - r.top) / r.height - 0.5;
  const m = Math.max(0.36, Math.hypot(x, z));
  stick.x = x / m;
  stick.z = z / m;
  $("stick").firstElementChild.style.transform =
    "translate(" +
    stick.x * r.width * 0.31 +
    "px," +
    stick.z * r.width * 0.31 +
    "px)";
}
$("stick").onpointermove = steer;
$("stick").onlostpointercapture = () => clearInput();
$("up").onclick = () => (vehicle.alt = clamp(vehicle.alt + 5, 22, 48));
$("down").onclick = () => (vehicle.alt = clamp(vehicle.alt - 5, 22, 48));
$("operate").onclick = operate;
$("beacon").onclick = guide;
$("help").onclick = () => enter("help");
$("cockpit").onclick = e => {
  if (e.target.id !== "flycam" || mode !== "fly") return;
  const r = e.target.getBoundingClientRect();
  const [x, z] = view.hit(
    (e.clientX - r.x) / r.width,
    (e.clientY - r.y) / r.height
  );
  pilot = [clamp(x, -45, 50), clamp(z, -68, 145)];
};
function key(e) {
  return e.key.length === 1 ? e.key.toLowerCase() : e.key;
}
document.addEventListener("keydown", e => {
  if (scene !== "overview" || e.ctrlKey || e.metaKey || e.altKey) return;
  if (key(e) === "p" && !e.repeat) {
    if (mode === "fly") enter("help");
    else if (mode === "help") resumeFlight();
    return;
  }
  if (mode !== "fly") return;
  if (keys.includes(key(e))) {
    e.preventDefault();
    controls.add(key(e));
    pilot = null;
  }
  if (e.code === "Space" && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    if (!e.repeat) operate();
  }
});
document.addEventListener("keyup", e => controls.delete(key(e)));
window.addEventListener("blur", clearInput);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInput();
    cancelAnimationFrame(frame);
    frame = last = 0;
    volume();
  } else wake();
});
window.addEventListener("resize", () => {
  if (scene === "overview" && view) {
    view.resize();
    paint();
  }
});

let zoomed = false;
function panel() {
  const lab = $("lab");
  lab.innerHTML =
    '<article id="deck"><div id="feed" dir="ltr"></div><div id="sheet"><small id="source"></small><h2 id="labTitle" tabindex="-1"></h2><p id="prompt"></p><div id="answers"></div><p id="advice" role="status"></p></div></article>';
  const feed = $("feed");
  function shot(name) {
    const im = document.createElement("img");
    im.src = $(name).getAttribute("src");
    im.alt = "";
    feed.append(im);
  }
  function explain(title, body) {
    $("labTitle").textContent = title;
    $("prompt").textContent = body;
  }
  function button(id, name, fn, primary = false, box = "answers") {
    const b = document.createElement("button");
    b.id = id;
    b.textContent = name;
    b.onclick = fn;
    if (primary) b.className = "gold";
    $(box).append(b);
    return b;
  }
  function retry(kind) {
    if (kind === "delay") rewards.miss();
    tapTone(250);
    feedback = kind;
    note();
  }
  function note() {
    $("advice").textContent =
      {
        low: tr(
          "That is below the waterline. Read the number at the top of the blue water.",
          "هذه القراءة أقل من مستوى الماء. اختاري الرقم عند سطح الماء الأزرق."
        ),
        high: tr(
          "That mark is above the water. Try the mark just below it.",
          "هذه العلامة فوق سطح الماء. جرّبي العلامة التي تحتها."
        ),
        camp: tr(
          "Look near the white vehicle on the right. Tap the orange tents.",
          "ابحثي عن الخيام البرتقالية بجوار السيارة البيضاء على اليمين واضغطي عليها."
        ),
        delay: tr(
          "Rain upstream is enough to put the camp at risk. Send the warning before the water arrives.",
          "قد تهدّد أمطار الجبال المخيّم. أرسلي التحذير قبل وصول السيل."
        ),
      }[feedback] || "";
  }
  const destination = () => {
    stage++;
    enter("fly");
    guide();
  };
  const next = () =>
    button(
      "nextSite",
      tr("Fly to ", "حلّقي إلى ") + siteNames()[stage + 1],
      destination,
      true
    );
  const read = mode === "evidence";
  $("source").textContent =
    tr("Scan ", "الفحص ") + (stage + 1) + " / 3 · " + siteNames()[stage];
  if (mode === "brief" || mode === "help") {
    shot("hero");
    feed.className = "brief";
    $("source").textContent = tr(
      "Noora  /  Mountain rescue",
      "نورة  /  الإنقاذ الجبلي"
    );
    explain(
      mode === "help"
        ? tr("Flight paused", "توقّف الطيران مؤقتاً")
        : tr("Eyes in the Sky", "عيون في السماء"),
      tr(
        "Scan the rain gauge, follow the runoff and photograph the camp. Then decide when to warn the campers.",
        "افحصي مقياس المطر وتتبّعي جريان المياه وصوّري المخيّم، ثم حدّدي متى يجب تحذير المخيّمين."
      )
    );
    const p = document.createElement("p");
    p.className = "pilotTip";
    p.textContent = tr(
      "Tap the gold marker for guided flight, or steer with the stick or arrow keys. Use + and − to change altitude. Tap Scan when in range.",
      "اضغطي العلامة الذهبية للطيران الموجّه أو استخدمي عصا التحكّم أو الأسهم. غيّري الارتفاع باستخدام + و−. اضغطي «افحصي» عند الاقتراب."
    );
    $("prompt").after(p);
    if (mode === "help")
      button(
        "resume",
        tr("Resume flight", "واصلي التحليق"),
        resumeFlight,
        true
      );
    else {
      button(
        "guided",
        tr("Fly to the gauge", "حلّقي إلى المقياس"),
        () => {
          resumeFlight();
          guide();
        },
        true
      );
      button("manual", tr("I’ll steer", "سأقود بنفسي"), resumeFlight);
    }
    return;
  }
  if (stage === 0) {
    shot("valley");
    feed.className = "gauge";
    const gauge = document.createElement("div");
    gauge.id = "gauge";
    gauge.innerHTML =
      '<div class="glass"><div></div></div>' +
      [0, 10, 20, 30, 40, 50]
        .map(n => '<b style="bottom:' + n * 2 + '%">' + n + "</b>")
        .join("") +
      "<span>mm</span>";
    feed.append(gauge);
    if (read) {
      $("source").textContent = tr("01 / Reading saved", "٠١ / حُفظت القراءة");
      explain(
        tr("30 mm in one hour", "٣٠ ملم في ساعة"),
        tr(
          "Rain has filled the gauge high in the mountains. Water that cannot soak into the rock flows downhill. Where will it collect?",
          "سجّل المقياس هطول أمطار في أعالي الجبال. تتدفّق المياه التي لا تتسرّب إلى الصخر نحو الأسفل. أين ستتجمّع؟"
        )
      );
      next();
    } else {
      explain(
        tr("How much rain fell?", "كم هطل من المطر؟"),
        tr(
          "Read the blue waterline on the gauge. Select the rainfall for the last hour in this simulation.",
          "انظري إلى سطح الماء الأزرق. اختاري كمية المطر المسجّلة في الساعة الماضية في هذه المحاكاة."
        )
      );
      for (const n of [20, 30, 40])
        button("mm" + n, n + tr(" mm", " ملم"), () => {
          if (n === 30) {
            tapTone(960);
            enter("evidence");
          } else retry(n < 30 ? "low" : "high");
        });
    }
  } else if (stage === 1) {
    shot("terrain");
    feed.className = "flow";
    const topo = document.createElement("div");
    topo.id = "topo";
    topo.append(feed.firstElementChild);
    feed.append(topo);
    const tracks = [
      "M 150 165 Q 253 280 405 265 T 536 285",
      "M 830 569 Q 710 623 654 695 Q 590 728 468 675",
      "M 136 1038 Q 205 951 321 979 L 449 1036",
    ];
    const overlay = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    overlay.setAttribute("viewBox", "0 0 1024 1536");
    overlay.setAttribute("preserveAspectRatio", "none");
    overlay.innerHTML =
      tracks
        .map((d, i) =>
          streams.has(i) ? '<path pathLength="1" d="' + d + '"/>' : ""
        )
        .join("") +
      (read
        ? '<path pathLength="1" class="river" d="M537 285 C465 360 117 462 468 675 C652 796 622 937 449 1036 C250 1150 368 1375 485 1536"/>'
        : "");
    topo.append(overlay);
    [
      [150, 165],
      [830, 569],
      [136, 1038],
    ].forEach(([x, y], i) => {
      const b = button(
        "stream" + i,
        streams.has(i) ? "✓" : String(i + 1),
        () => {
          streams.add(i);
          tapTone(540 + 120 * streams.size);
          if (streams.size === 3) enter("evidence");
          else {
            panel();
            $("feed button:not(:disabled)")?.focus?.();
          }
        },
        false,
        "topo"
      );
      b.style.left = x / 10.24 + "%";
      b.style.top = y / 15.36 + "%";
      b.disabled = streams.has(i);
      label(b, tr("Trace stream ", "تتبّعي المجرى ") + (i + 1));
    });
    if (read) {
      explain(
        tr("Three streams, one wadi", "ثلاثة شعاب، وادٍ واحد"),
        tr(
          "All three streams feed the same low channel. Even if it is dry at camp, a surge can reach it from upstream.",
          "تتجمّع مياه الشعاب الثلاثة في مجرى منخفض واحد. قد تصل دفعة من المياه إلى المخيّم حتى إن كان الجو جافّاً هناك."
        )
      );
      next();
    } else {
      explain(tr("Follow the water", "تتبّعي المياه"), "");
      $("prompt").textContent = tr(
        "Tap each numbered stream to see how runoff from the slopes reaches the wadi.",
        "اضغطي على كل رقم لتشاهدي كيف تصل مياه الأمطار من المنحدرات إلى الوادي."
      );
      const count = document.createElement("b");
      count.id = "runoff";
      count.setAttribute("role", "status");
      count.textContent =
        tr("Streams traced  ", "المجاري المتتبعة  ") + streams.size + " / 3";
      $("answers").append(count);
    }
  } else {
    shot("valley");
    feed.className =
      "camera" + (zoomed ? " zoomed" : "") + (photo ? " captured" : "");
    const target = button(
      "tents",
      "",
      () => {
        photo = true;
        tapTone(1040);
        enter("evidence");
      },
      false,
      "feed"
    );
    label(target, tr("Photograph the tents", "صوّري الخيام"));
    target.disabled = photo;
    if (!read) {
      feed.onclick = e => {
        if (e.target === feed || e.target.tagName === "IMG") retry("camp");
      };
      explain(
        tr("Find the campers", "ابحثي عن المخيّمين"),
        tr(
          "Tap the orange tents to take a photo. Check how close they are to the dry channel.",
          "اضغطي على الخيام البرتقالية لالتقاط صورة. لاحظي مدى قربها من المجرى الجاف."
        )
      );
      button(
        "zoom",
        zoomed
          ? tr("Zoom out · 1×", "تصغير · ١×")
          : tr("Zoom in · 2×", "تكبير · ٢×"),
        () => {
          zoomed = !zoomed;
          feed.classList.toggle("zoomed", zoomed);
          $("zoom").textContent = zoomed
            ? tr("Zoom out · 1×", "تصغير · ١×")
            : tr("Zoom in · 2×", "تكبير · ٢×");
        },
        true
      );
    } else {
      $("source").textContent = tr(
        "03 / Photo saved · 3 of 3",
        "٠٣ / حُفظت الصورة · ٣ من ٣"
      );
      explain(
        tr("Warn the camp now?", "هل تحذّرين المخيّم الآن؟"),
        tr(
          "The tents are on low ground beside the wadi. Three streams are carrying rainwater downhill, but the camp is still dry.",
          "الخيام في أرض منخفضة بجانب الوادي. تحمل ثلاثة شعاب مياه الأمطار نحو الأسفل، لكن المخيّم ما زال جافاً."
        )
      );
      button(
        "alertCamp",
        tr("Send warning now", "أرسلي التحذير الآن"),
        beginRescue,
        true
      );
      button(
        "delay",
        tr("Wait for rain at camp", "انتظري المطر في المخيّم"),
        () => retry("delay")
      );
    }
  }
  note();
}
render();
