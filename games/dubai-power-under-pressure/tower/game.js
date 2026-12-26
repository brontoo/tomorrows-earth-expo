import { showVictory, playComparison } from "./finale.js";
import { setupThermostat } from "./thermostat.js";
import { cases } from "./cases.js";
import {
  nextAction,
  stations,
  markerRows,
  command,
  shift,
  count,
  unlocked,
  nearest,
  tick,
  visible,
  initialPower,
  power,
  clamp,
} from "./shift.js";
import { renderer } from "./render.js";
import { icon } from "./icons.js";
import { createSound, readLevels, saveLevels } from "./sound.js";
const $ = id => document.getElementById(id),
  text = (id, str) => {
    if ($(id).textContent !== str) $(id).textContent = str;
  };
const tower = $("tower"),
  view = $("view"),
  modal = $("modal"),
  brief = $("brief");
if (location.protocol === "file:") {
  $("back").hidden = $("hub").hidden = true;
}
let ar = new URLSearchParams(location.search).get("lang") === "ar",
  sound,
  s = shift(),
  art,
  last = 0,
  toastUntil = 0,
  modalType = "";
const levels = readLevels();
const L = (en, arabic) => (ar ? arabic : en);
const labels = {
  ac: ["Cooling", "التبريد", "Set AC to 24°C", "اضبطي المكيف على ٢٤°"],
  blinds: ["Blinds", "الستائر", "Block direct sun", "احجبي الشمس المباشرة"],
  lights: ["Corridor lights", "إنارة الممر", "Dim the LEDs", "خفّضي الإضاءة"],
  screens: [
    "Idle screens",
    "شاشات خاملة",
    "Sleep idle screens",
    "فعّلي وضع السكون",
  ],
  strip: [
    "Chargers",
    "طاقة الاستعداد",
    "Cut standby power",
    "أوقفي طاقة الاستعداد",
  ],
  chip: ["Sensor chip", "شريحة الاستشعار", "Collect the chip", "خذي الشريحة"],
  sync: ["Lobby console", "لوحة التحكم", "Sync the building", "زامني المبنى"],
  server: ["Keep servers on", "اتركي الخوادم تعمل"],
  exit: ["Keep exit lit", "اتركي ضوء الطوارئ"],
};
const label = (n, action = false) =>
  labels[n.id][(action && !n.safe ? 2 : 0) + Number(ar)];
const pins = new Map(),
  numbers = [],
  quick = new Map();
document
  .querySelectorAll("[data-icon]")
  .forEach(el => (el.innerHTML = icon(el.dataset.icon)));
function place(el, x, y) {
  el.style.left = x / 15.36 + "%";
  el.style.top = y / 10.24 + "%";
}
for (const n of stations) {
  if (n.save) {
    const shortcut = document.createElement("button");
    shortcut.onclick = () => (visible(s, n) ? act("node", n.id) : act("scan"));
    $("quick").append(shortcut);
    quick.set(n, shortcut);
  }
  const el = document.createElement("button");
  place(el, n.x, n.y);
  el.dataset.id = n.id;
  el.addEventListener("click", () => act("node", n.id));
  $("pins").append(el);
  pins.set(n, el);
}
markerRows.forEach((y, i) => {
  const el = document.createElement("span");
  el.className = "floorNo";
  el.textContent = "0" + (i + 1);
  place(el, 63, y);
  $("pins").append(el);
  numbers.push(el);
});
function localize() {
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  for (const [id, val] of Object.entries({
    name: L("Noura", "نورة"),
    powerGoal: L("Goal 2.66 kW", "الهدف ٢٫٦٦ ك.و"),
    assist: L("Expo Assist", "مساعدة المعرض"),
    assistPanel: L("Expo Assist", "مساعدة المعرض"),
    assistNote: L(
      "Confirm with a tap instead of timing Lock.",
      "تأكيد بلمسة واحدة دون الحاجة إلى توقيت التثبيت."
    ),
    role: L("Energy engineer", "مهندسة الطاقة"),
    briefRegion: L("Dubai   /   Mission 02", "دبي   /   المهمة ٠٢"),
    mission: L("Power Under Pressure", "الطاقة تحت الضغط"),
    intro: L(
      "You’re Noura, the building’s energy engineer. Cut power demand by a third in four minutes. Keep the building safe.",
      "أنتِ نورة، مهندسة الطاقة في المبنى. خفّضي استهلاك الكهرباء بمقدار الثلث خلال أربع دقائق قبل أن يصل حمل الشبكة إلى ١٠٠٪."
    ),
    protect: L(
      "Keep the servers and exit light on.",
      "اتركي الخوادم وضوء الطوارئ قيد التشغيل."
    ),
    begin: L("Start mission", "ابدئي المهمة"),
    language: L("عربي", "EN"),
    back: L("Mission hub", "المهمات"),
    title: L("Power Under Pressure", "الطاقة تحت الضغط"),
    emirate: L("Dubai  /  Mission 02", "دبي  /  المهمة ٠٢"),
    timeLabel: L("Shift", "الوقت"),
    powerLabel: L("Power now", "القدرة الآن"),
    safetyLabel: L(
      "Keep exit light and servers ON",
      "أبقي ضوء الطوارئ والخوادم قيد التشغيل"
    ),
    loadLabel: L("Grid load", "حمل الشبكة"),
    scanLabel: L("Scan", "مسح"),
    lang: L("عربي", "EN"),
    hub: L("Mission hub", "المهمات"),
    again: L("Restart", "إعادة البدء"),
    resume: L("Resume", "متابعة"),
  }))
    text(id, val);
  for (const [id, title] of Object.entries({
    sound: L(
      "Toggle sound (M) • Volume in Pause",
      "تبديل الصوت (M) • مستوى الصوت في قائمة الإيقاف"
    ),
    lang: L("Switch to Arabic", "التحويل للإنجليزية"),
    language: L("Switch to Arabic", "التحويل للإنجليزية"),
    briefMix: L("Sound settings", "إعدادات الصوت"),
    pause: L("Pause", "إيقاف مؤقت"),
    help: L("How to play", "طريقة اللعب"),
    scan: L("Scan for hidden faults • F", "اكشفي الأعطال المخفية"),
    chip: L("Sensor chip", "شريحة الاستشعار"),
  })) {
    $(id).title = title;
    $(id).setAttribute("aria-label", title);
  }
  document
    .querySelectorAll("#walk button")
    .forEach((el, i) =>
      el.setAttribute(
        "aria-label",
        L(
          ["Left", "Right", "Upstairs", "Downstairs"][i],
          ["يسار", "يمين", "صعود", "نزول"][i]
        )
      )
    );
  $("steps").innerHTML = [
    [
      "chip",
      L(
        "Tap the chip at reception to collect it.",
        "اضغطي على الشريحة في مكتب الاستقبال لجمعها."
      ),
    ],
    [
      "scan",
      L(
        "Scan for five faults. Tap the gold markers to investigate.",
        "امسحي لكشف الأعطال الخمسة. اضغطي على العلامات الذهبية للتحقيق."
      ),
    ],
    [
      "sync",
      L(
        "After five fixes, sync the lobby console.",
        "بعد خمسة إصلاحات، زامني لوحة البهو."
      ),
    ],
  ]
    .map(
      ([shape, description]) =>
        "<li><i>" + icon(shape) + "</i><span>" + description + "</span></li>"
    )
    .join("");
  text("mixTitle", L("Sound", "الصوت"));
  text("mixButton", L("Sound settings", "إعدادات الصوت"));
  text("musicLabel", L("Music", "الموسيقى"));
  text("effectsLabel", L("Office & task sounds", "أصوات المكتب والمهام"));
  text("mixDone", L("Done", "تم"));
  showLevels();
  $("toast").hidden = true;
}
function layout() {
  const w = view.clientWidth,
    h = view.clientHeight;

  view.classList.toggle("roomy", h - w * 0.68 > 170 && w < 850);
  // Leave the lobby clear when the progress counter sits below it.
  const centered =
    !view.classList.contains("roomy") &&
    !matchMedia("(orientation: landscape) and (max-height: 580px)").matches;
  const height = Math.min(
    w * 0.68,
    h * 1.02,
    centered ? Math.max(1, h - 50) / 0.92 : h * 1.02
  );
  tower.style.width = height * 1.5 + "px";
  tower.style.bottom = centered
    ? Math.max(-h * 0.016, 50 - height * 0.08) + "px"
    : "";
  // Match the single curb to the street in the glass lobby doors. Use the
  // actual cutaway rect because portrait mode reserves space for shortcuts.
  const office = tower.getBoundingClientRect();
  const pavement =
    office.top -
    view.getBoundingClientRect().top +
    (office.height * 883) / 1024;
  const scale = Math.max(w / 1672, pavement / 878);
  view.style.setProperty("--street-width", 1672 * scale + "px");
  view.style.setProperty("--street-top", pavement - 878 * scale + "px");
  view.style.setProperty("--pavement", pavement + "px");
}
function showLevels() {
  for (const key of ["music", "effects"]) {
    $(key).value = levels[key];
    const percent = levels[key] + "%";
    text(key + "Value", percent);
    $(key).setAttribute("aria-valuetext", percent);
  }
  for (const key of ["sound", "briefMix", "muteAll"])
    $(key).innerHTML = icon(levels.muted ? "mute" : "sound");
  $("sound").setAttribute("aria-pressed", String(!levels.muted));
  $("muteAll").setAttribute("aria-pressed", String(levels.muted));
  const action = levels.muted
    ? L("Unmute", "تشغيل الصوت")
    : L("Mute all", "كتم الكل");
  $("muteAll").setAttribute("aria-label", action);
  $("muteAll").title = action;
  text(
    "mixHint",
    levels.muted
      ? L("All sound muted", "كل الأصوات مكتومة")
      : L("M to mute all", "اضغطي M لكتم الكل")
  );
}
function setLevels() {
  showLevels();
  saveLevels(levels);
  sound?.levels(levels);
}
function syncAudio() {
  sound?.pause(document.hidden || (s.paused && !s.end));
}
function audible() {
  if (!sound) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      sound = createSound(new Audio(), levels, SCORE);
    } catch {
      return;
    }
  }
  syncAudio();
}
function act(cmd, arg) {
  if (!art || brief.open || modal.open || s.end) return;
  command(s, cmd, arg);
  refresh();
}
function toast(msg, warn = false) {
  text("toast", msg);
  $("toast").className = warn ? "warn" : "";
  $("toast").hidden = false;
  toastUntil = s.clock + 2.6;
}
function burst(n) {
  art.pulse(n, s.clock);
  const el = document.createElement("span");
  el.className = "gain";
  el.textContent = n.save ? "−" + n.save + " W" : L("Chip +1", "شريحة +١");
  place(el, n.x, n.y);
  $("rewards").replaceChildren(el);
  el.onanimationend = () => el.remove();
}
const audit = $("audit");
const thermostat = setupThermostat($, L, act, () => s);
function inspect() {
  releaseInputs();
  const n = s.choice.node,
    info = cases[n.id];
  const translate = pair => pair[Number(ar)];
  text(
    "room",
    L("Floor ", "الطابق ") + (n.f + 1) + "   /   " + translate(info.title)
  );
  text("question", translate(info.question));
  text("clue", translate(info.clue));
  const cooling = n.id === "ac";
  $("options").hidden = cooling;
  $("projection").hidden = $("thermostat").hidden = !cooling;
  if (cooling) thermostat();
  text("frozen", L("Clock paused", "الوقت متوقف"));
  $("dismiss").setAttribute(
    "aria-label",
    L("Back to office", "عودة إلى المكتب")
  );
  $("reason").hidden = true;
  $("deskTags").hidden = n.id !== "screens";
  $("options").replaceChildren(
    ...(info.options || []).map((option, i) => {
      const button = document.createElement("button");
      button.textContent = translate(option);
      button.onclick = () => act("choose", i);
      return button;
    })
  );
  audit.dataset.case = n.id;
  art.draw(s, 0);
  audit.showModal();
  if (cooling) $("dial").focus({ preventScroll: true });
  audit.scrollTop = 0;
}
$("dismiss").onclick = () => act("cancel");
audit.oncancel = e => {
  e.preventDefault();
  act("cancel");
};
function events() {
  for (const { key, id } of s.events.splice(0)) {
    const n = stations.find(n => n.id === id);
    sound?.cue(key, id);
    switch (key) {
      case "inspect":
        $("toast").hidden = true;
        inspect();
        break;
      case "needChip":
        toast(
          L(
            "Pick up the chip before scanning or repairing equipment.",
            "خذي الشريحة قبل المسح أو الإصلاح."
          )
        );
        break;
      case "needScan":
        toast(
          L(
            "Scan first to find all five faults.",
            "امسحي أولاً لاكتشاف الأعطال الخمسة."
          )
        );
        break;
      case "practice":
        toast(
          L(
            "Practice · Try again. No penalty.",
            "تدريب · حاولي مجدداً دون عقوبة."
          )
        );
        break;
      case "reconsider":
        if (id === "ac") {
          thermostat();
          break;
        }
        $("reason").hidden = false;
        text("reason", cases[id].why[s.choice.wrong][Number(ar)]);
        $("options").children[s.choice.wrong].classList.add("retry");
        $("reason").scrollIntoView({ block: "nearest" });
        break;
      case "protected":
        toast(
          L(
            "Safety check passed. Power stays on.",
            "تم فحص السلامة. بقي التيار موصولاً."
          )
        );
        break;
      case "calibrate":
        $("toast").hidden = true;
        break;
      case "scan":
        toast(
          L(
            "Hidden faults revealed • Blinds and standby power",
            "اكتشفت الستائر وطاقة الاستعداد"
          )
        );
        break;
      case "limit":
        toast(
          L(
            "There’s no floor in that direction.",
            "لا يوجد طابق في هذا الاتجاه."
          )
        );
        break;
      case "hold":
        toast(
          L(
            "Keep the Hold button or E pressed until the bar fills.",
            "استمري بالضغط على الزر أو E حتى يمتلئ الشريط."
          )
        );
        break;
      case "charging":
        toast(L("Scanner recharging", "جارٍ شحن الماسح"));
        break;
      case "hidden":
        toast(
          L("Scan here to reveal a hidden fault.", "امسحي هنا لاكتشاف عطل مخفي")
        );
        break;
      case "closer":
        toast(
          L(
            "Tap an equipment marker or walk closer.",
            "اضغطي على علامة الجهاز أو اقتربي منه"
          )
        );
        break;
      case "locked":
        toast(
          L(
            "Collect the chip and fix all five faults to sync.",
            "اجمعي الشريحة وأصلحي الأعطال الخمسة للمزامنة"
          )
        );
        break;
      case "wait":
        toast(L("Control resetting…", "انتظر عودة التحكم"));
        break;
      case "chip":
        burst(n);
        toast(L("Sensor chip collected", "جمعت شريحة الاستشعار"));
        break;
      case "hit":
        break;
      case "fixed":
        burst(n);
        toast(label(n, true) + "   ✓   −" + n.save + " W");
        break;
      case "ready":
        toast(
          L(
            "All five fixed! Return to the lobby console.",
            "اكتملت الإصلاحات! عودي إلى لوحة البهو"
          )
        );
        break;
      case "relapse":
        $("toast").hidden = true;
        break;
      case "strike":
        toast(
          (n.safe ? label(n) : L("Two misses", "محاولتان خاطئتان")) +
            L(" • Lost 1 shield", " • خسرت درعاً"),
          true
        );
        break;
      case "miss":
        toast(
          L(
            "Missed • +8% grid load. Try again.",
            "محاولة خاطئة • زاد الحمل ٨٪. حاولي مجدداً"
          ),
          true
        );
        break;
      default:
        if (s.end) {
          openPanel("result");
        }
    }
  }
}
function refresh() {
  if (audit.open && !s.choice) {
    audit.close();
    last = 0;
  }
  events();
  sound?.mix(s);
  const seconds = Math.ceil(s.time),
    time =
      String(Math.floor(seconds / 60)).padStart(2, "0") +
      ":" +
      String(seconds % 60).padStart(2, "0");
  text("time", time);
  $("time").style.color = seconds <= 30 ? "#ff8d76" : "";
  text("load", Math.floor(s.pressure) + "%");
  $("fill").style.width = s.pressure + "%";
  $("fill").classList.toggle("danger", s.pressure > 75);
  text("power", (power(s) / 1000).toFixed(2) + " kW");
  if ($("shields").dataset.n !== String(s.shields)) {
    $("shields").dataset.n = s.shields;
    $("shields").innerHTML = [1, 2, 3]
      .map(i => icon("shield", i > s.shields ? "lost" : ""))
      .join("");
    $("shields").setAttribute("aria-label", s.shields + "/3");
  }
  const fixed = count(s);
  if ($("dots").dataset.n !== String(fixed)) {
    $("dots").dataset.n = fixed;
    $("dots").innerHTML = [1, 2, 3, 4, 5]
      .map(i => '<i class="' + (fixed >= i ? "fixed" : "") + '"></i>')
      .join("");
  }
  text(
    "count",
    L(
      fixed + " / 5 fixes",
      "إصلاحات " + fixed.toLocaleString("ar-EG") + " من ٥"
    )
  );
  $("chip").classList.toggle("got", s.done.has("chip"));
  const [cmd, station] = nextAction(s);
  $("guide").hidden = !!s.cal;
  $("guide").disabled =
    !!station && (s.trip?.n?.id === station || s.gesture?.n.id === station);
  text(
    "guide",
    !s.done.has("chip")
      ? L("1. Pick up chip", "١. خذي الشريحة")
      : cmd === "scan"
        ? L("2. Scan", "٢. امسحي")
        : station === "sync"
          ? L("4. Finish in lobby", "٤. أنهي في البهو")
          : fixed
            ? L("3. Fix next problem", "٣. أصلحي المشكلة التالية")
            : L("3. Fix 5 problems", "٣. أصلحي ٥ مشكلات")
  );
  $("scan").hidden = !s.seen || !!s.cal;
  $("scan").disabled = !s.done.has("chip");
  $("surge").hidden = !s.relapse;
  if (s.relapse) {
    const watts = amount => "\u2066" + amount + " W\u2069";
    const reset = stations.find(n => n.id === s.relapse),
      repair = s.surgeRepair;
    const issue =
      reset.id === "ac"
        ? L("AC reset to 18°C", "عاد المكيّف إلى ١٨°م")
        : L("Lights reset", "عادت الإضاءة إلى السطوع الكامل");
    text(
      "surgeText",
      L("Surge · Floor 2", "ارتفاع الحمل · الطابق ٢") +
        "   " +
        issue +
        " " +
        watts("+" + reset.save) +
        "\n" +
        label(repair) +
        " " +
        watts("−" + repair.save)
    );
    text(
      "surgeGo",
      reset.id === "ac"
        ? L("Go to AC", "إلى المكيّف")
        : L("Go to lights", "إلى الإضاءة")
    );
    $("surgeGo").disabled = (s.trip?.n || s.cal?.node) === reset;
  }
  $("scan").classList.toggle("on", s.scan);
  $("scan").setAttribute("aria-pressed", String(s.scan));
  $("battery").style.width = s.battery + "%";
  $("pins").classList.toggle("scanning", s.scan);
  for (const [n, el] of pins) {
    const done = s.done.has(n.id),
      locked = n.id === "sync" && !unlocked(s),
      target = (s.trip?.n || s.cal?.node) === n;
    const style = done
      ? "done"
      : s.relapse === n.id || s.locks[n.id] > s.clock
        ? "faulted"
        : n.safe
          ? "safe"
          : locked
            ? "locked"
            : n.id === "chip"
              ? "chip"
              : "";
    const code = style + (target ? " target" : "") + ar + s.scan;
    if (el.dataset.code !== code) {
      el.dataset.code = code;
      el.className = "pin " + style + (target ? " target" : "");
      const mark = done
        ? "check"
        : style === "faulted"
          ? "warning"
          : n.safe
            ? "shield"
            : locked
              ? "lock"
              : n.id;
      const tag =
        label(n) + (s.scan && n.save && !done ? " • " + n.save + " W" : "");
      el.innerHTML =
        '<span class="coin">' +
        icon(mark) +
        '</span><span class="tag" dir="auto">' +
        tag +
        "</span>";
      el.setAttribute("aria-label", tag);
      el.disabled = done;
    }
    const ring = s.cal?.node === n && !!n.duration;

    el.classList.toggle(
      "firstStep",
      n.id === "chip" && !s.seen && !done && !s.trip && !fixed
    );
    el.classList.toggle("meter", ring);
    if (ring)
      el.style.setProperty(
        "--done",
        (s.cal.elapsed / n.duration) * 360 + "deg"
      );
    el.hidden = !visible(s, n);

    if (n.save) {
      const key = quick.get(n),
        blocked = el.hidden;
      key.classList.toggle("selected", target);
      const id = [ar, blocked, done, s.seen].join("-");
      if (key.dataset.code !== id) {
        key.dataset.code = id;
        key.disabled = done || !s.seen;
        key.classList.toggle("repaired", done);
        key.innerHTML =
          "<small>0" +
          (n.f + 1) +
          "</small>" +
          icon(done ? "check" : blocked ? "scan" : n.id) +
          "<span>" +
          (blocked
            ? n.id === "blinds"
              ? L("Hidden 1", "مخفي ١")
              : L("Hidden 2", "مخفي ٢")
            : label(n)) +
          "</span>";
      }
    }
  }
  numbers.forEach((el, i) => el.classList.toggle("on", i === s.f));
  if (s.clock > toastUntil) $("toast").hidden = true;
  const near = nearest(s),
    travel = s.trip?.n;
  $("precision").hidden = !s.cal;
  $("prompt").hidden = !!s.cal;
  $("tools").classList.toggle("calibrating", !!s.cal);
  $("use").hidden = !s.cal;
  const holding = !!s.cal?.node.duration;
  $("precision").classList.toggle("assisted", !holding && s.assist);
  $("precision").classList.toggle("durationTask", holding);
  $("use").classList.toggle("durationTask", holding);
  $("use").classList.toggle("pressing", !!s.cal?.pressing);
  if (s.cal) {
    const c = s.cal;
    if (holding) {
      const pct = (100 * c.elapsed) / c.node.duration;
      $("charge").style.width = pct + "%";
      text(
        "target",
        label(c.node, true) + (pct > 0 ? " · " + Math.floor(pct) + "%" : "")
      );
      text(
        "instruction",
        L(
          "Press and hold until the bar fills.",
          "واصلي الضغط حتى يمتلئ الشريط."
        )
      );
      text(
        "act",
        c.node.id === "sync"
          ? L("Hold to finish", "اضغطي للإنهاء")
          : L("Hold", "اضغطي مطولاً")
      );
      return;
    }
    text("target", label(c.node, true));
    text(
      "instruction",
      s.assist
        ? L(
            "Expo Assist · Tap Confirm to apply.",
            "مساعدة المعرض · اضغطي تأكيد للتطبيق."
          )
        : (s.lockLearned
            ? ""
            : L("Practice · No penalty. ", "تدريب بلا عقوبة. ")) +
            L(
              "Tap when the line enters the striped zone.",
              "اضغطي عندما يصل الخط إلى المنطقة المخططة."
            )
    );
    $("zone").style.left = (0.5 - c.half) * 100 + "%";
    $("zone").style.width = 200 * c.half + "%";
    $("needle").style.left = c.needle * 100 + "%";
    text("act", s.assist ? L("Confirm", "تأكيد") : L("Lock", "تثبيت"));
    return;
  }
  let title = L("Find 5 things wasting power", "ابحثي عن ٥ أشياء تهدر الطاقة"),
    hint = L(
      "Choose a gold marker or use the guide.",
      "اضغطي على علامة ذهبية أو زر الإرشاد."
    );
  if (s.gesture) {
    title = label(s.gesture.n, true);
    hint = L("Applying…", "جارٍ التنفيذ…");
  } else if (travel) {
    title = label(travel, s.solved.has(travel.id) || !cases[travel.id]);
    hint = L("On the way to floor ", "في الطريق إلى الطابق ") + (travel.f + 1);
  } else if (s.stairs) {
    title = L("Taking the stairs", "على الدرج");
    hint = L("Floor ", "الطابق ") + (s.stairs.to + 1);
  } else if (!s.done.has("chip")) {
    title = L("Pick up the chip at reception", "خذي الشريحة من مكتب الاستقبال");
    hint = L(
      "Tap the gold button to send Noura there.",
      "اضغطي الزر الذهبي لتتجه نورة إلى الاستقبال."
    );
  } else if (!s.seen) {
    title = L("Scan for hidden faults", "امسحي لكشف الأعطال المخفية");
    hint = L(
      "The scanner reveals two hidden problems.",
      "يكشف الماسح مشكلتين مخفيتين."
    );
  } else if (unlocked(s)) {
    title = L(
      "All 5 fixed! Finish in the lobby",
      "أصلحتِ المشكلات الخمس! أنهي المهمة في البهو"
    );
    hint = L(
      "Go to the console on floor 1.",
      "اذهبي إلى لوحة التحكم في الطابق الأول."
    );
  } else if (s.relapse) {
    title = L("Restore the reset control", "أعيدي ضبط الجهاز");
    hint = L(
      "The surge cancelled one repair.",
      "ألغى ارتفاع الحمل أحد الإصلاحات."
    );
  } else if (near?.safe)
    hint = L(
      "Keep the exit light and servers on.",
      "اتركي الخوادم وضوء الطوارئ قيد التشغيل."
    );
  text("task", title);
  text("hint", hint);
  text("act", L("Use", "تفاعل"));
}
function openPanel(type) {
  releaseInputs();
  s.paused = true;
  s.held = 0;
  s.run = false;
  modalType = type;
  syncAudio();
  $("mixButton").hidden = type === "result";
  const result = type === "result",
    win = s.end === "won";
  $("assistPanel").hidden =
    win || (result && !["lights", "screens", "strip"].includes(s.shutdownAt));
  modal.classList.toggle("win", win);
  $("victory").hidden = !win;
  $("content").hidden = win;
  $("again").hidden = result;
  $("passport").hidden = true;
  if (win) {
    showVictory(s, art, L);
    text("resume", L("Play again", "العبي مجدداً"));
    modal.setAttribute("aria-labelledby", "awardTitle");
    modal.showModal();
    $("awardTitle").focus({ preventScroll: true });
    modal.scrollTop = 0;
    return;
  }
  modal.removeAttribute("aria-labelledby");
  const title = result
    ? s.end === "expired"
      ? L(
          "Time ran out. Finish all five repairs and sync.",
          "انتهى الوقت. أكملي الإصلاحات الخمسة والمزامنة."
        )
      : s.end === "overload"
        ? L(
            "Grid load hit 100%. Repair faults to lower it.",
            "وصل الحمل إلى ١٠٠٪. أصلحي الأعطال لخفضه."
          )
        : s.shutdownAt === "server"
          ? L(
              "Out of shields. Keep the servers on.",
              "نفدت الدروع. اتركي الخوادم تعمل."
            )
          : s.shutdownAt === "exit"
            ? L(
                "Out of shields. Keep the exit lit.",
                "نفدت الدروع. اتركي ضوء الطوارئ مضاءً."
              )
            : L(
                "Out of shields. Try Expo Assist for Lock.",
                "نفدت الدروع. جرّبي مساعدة المعرض للتثبيت."
              )
    : L("Your Dubai shift", "مهمتك في دبي");
  const content = result
    ? "<b>" +
      L("Power reduced by ", "انخفضت القدرة بمقدار ") +
      (initialPower - power(s)) +
      " W • " +
      Math.round((100 * (initialPower - power(s))) / initialPower) +
      "%</b><p>" +
      L("Simulated demand", "القدرة في المحاكاة") +
      ' <b dir="ltr">4.016 kW → ' +
      (power(s) / 1000).toFixed(3) +
      " kW</b></p><p>" +
      L("Repairs", "الإصلاحات") +
      " " +
      count(s) +
      "/5 · " +
      L("Shields", "الدروع") +
      " " +
      s.shields +
      "/3 · " +
      L("Time left", "الوقت المتبقي") +
      " " +
      $("time").textContent +
      "</p><p>" +
      L("Correct first choices", "قرارات صحيحة من أول محاولة") +
      " <b dir='ltr'>" +
      [...s.solved].filter(id => !s.retried.has(id)).length +
      "/5</b></p><p>" +
      L(
        "Scan early. Protect the exit and servers. Follow the Hold or Lock prompt for each repair.",
        "استخدمي المسح مبكراً واحمي ضوء الطوارئ والخوادم. اتبعي تعليمات الضغط أو التثبيت لكل إصلاح."
      ) +
      "</p>"
    : "<p>" +
      L(
        "As Noura, the energy engineer, cut demand from <b>4.02 to 2.66 kW</b> in four minutes. Keep grid load below 100%.",
        "أنتِ نورة مهندسة الطاقة. خفّضي استهلاك المبنى من ٤٫٠٢ إلى ٢٫٦٦ كيلوواط خلال أربع دقائق. أبقي حمل الشبكة دون ١٠٠٪."
      ) +
      "</p><p>" +
      L(
        "Complete the sync to earn your first star. Protect essential systems and get all five decisions right on the first try for two more. Tap a marker to walk there, or use the arrow keys or WASD. Hold Shift to hurry. Up and down route Noura via the stairs.",
        "أتمّي المزامنة لكسب النجمة الأولى. احمي الأنظمة الأساسية وأجيبي عن الأسئلة الخمسة من أول محاولة لكسب نجمتين إضافيتين. اضغطي على علامة للانتقال أو استخدمي الأسهم. يوجّه السهمان لأعلى ولأسفل نورة عبر الدرج."
      ) +
      "</p><p>" +
      L(
        "Pick up the chip, then <b>Scan (F)</b> to reveal two hidden faults. <b>Use (E)</b> inspects a nearby device. The clock pauses while you decide. Choose a fix, then follow the prompt. For <b>Hold</b>, keep the button or E pressed until the bar fills. For <b>Lock</b>, tap it or E in the green zone. The first Lock is practice. After that, two misses on a device cost a shield. Expo Assist replaces timing with a tap. A surge may reset one repair.",
        "خذي الشريحة أولاً. يكشف <b>المسح (F)</b> عطلين مخفيين. افحصي الجهاز بزر <b>تفاعل (E)</b>. يتوقف الوقت حتى تختاري الحل. ثم اضغطي باستمرار حتى يمتلئ الشريط عند ظهور «استمرار»، أو اضغطي «تثبيت» عند وصول المؤشر للون الأخضر. التثبيت الأول تدريب. بعد ذلك تكلفك محاولتان خاطئتان درعاً. تتيح مساعدة المعرض التأكيد بلمسة واحدة. قد يعيد ارتفاع الحمل ضبط إصلاح واحد."
      ) +
      "</p><p>" +
      L(
        "Leave blue shields powered on. Pick up the <b>sensor chip</b> at reception and sync the lobby console after five fixes. Power readings are simulated.",
        "اتركي أجهزة الدروع الزرقاء تعمل. خذي <b>شريحة الاستشعار</b> من الاستقبال وزامني لوحة البهو بعد خمسة إصلاحات. القراءات محاكاة."
      ) +
      "</p>";
  modal.setAttribute("aria-labelledby", "panelTitle");
  $("content").innerHTML = '<h1 id="panelTitle">' + title + "</h1>" + content;
  text(
    "resume",
    result
      ? L("Play again", "العبي مجدداً")
      : s.active
        ? L("Resume", "متابعة")
        : L("Play", "العب")
  );
  $("again").hidden = result;
  if (!modal.open) modal.showModal();
}
function closePanel(restart) {
  if (restart) {
    s = { ...shift(), assist: s.assist };
    $("toast").hidden = true;
    $("rewards").replaceChildren();
  }
  s.paused = false;
  s.active = true;
  modal.close();
  $("victory").hidden = true;
  modal.classList.remove("win");
  modalType = "";
  last = 0;
  audible();
  refresh();
}
$("resume").onclick = () => closePanel(!!s.end);
$("again").onclick = () => closePanel(true);
modal.oncancel = e => {
  e.preventDefault();
  if (!s.end) closePanel(false);
};
$("start").onclick = () => {
  brief.close();
  closePanel(false);
};
brief.oncancel = e => e.preventDefault();
let languageChanged = false;
$("language").onclick = $("lang").onclick = () => {
  languageChanged = true;
  ar = !ar;
  localize();
  refresh();
};
$("pause").onclick = $("help").onclick = () => openPanel("pause");
$("briefMix").onclick = $("mixButton").onclick = () => $("mixer").showModal();
$("mixDone").onclick = () => $("mixer").close();
$("sound").onclick = $("muteAll").onclick = () => {
  levels.muted = !levels.muted;
  setLevels();
  if (!levels.muted && s.active && !s.paused) audible();
};
for (const key of ["music", "effects"])
  $(key).oninput = () => {
    levels[key] = $(key).valueAsNumber;
    setLevels();
  };
$("guide").onclick = () => act(...nextAction(s));
$("surgeGo").onclick = () => {
  if (s.relapse) act("node", s.relapse);
};
$("assist").onclick = $("assistPanel").onclick = () => {
  s.assist = !s.assist;
  for (const id of ["assist", "assistPanel"])
    $(id).setAttribute("aria-pressed", String(s.assist));
  refresh();
};
$("scan").onclick = () => act("scan");
// A press belongs only to the station where it began. Never let the
// following click or an unrelated pointer commit a second action.
const use = $("use");
let owner = null,
  walkPointer = null,
  keyStep = null;
function beginUse(source) {
  if (owner !== null || modal.open || brief.open) return;
  if (!s.cal?.node.duration) return act("use");
  owner = source;
  $("toast").hidden = true;
  act("press");
}
function endUse(source) {
  if (source !== owner) return;
  owner = null;
  command(s, "lift");
  sound?.mix(s);
  use.classList.remove("pressing");
}
function releaseInputs() {
  endUse(owner);
  s.held = 0;
  s.run = false;
  walkPointer = null;
  keyStep = null;
  document
    .querySelectorAll("#walk .held")
    .forEach(el => el.classList.remove("held"));
}
use.oncontextmenu = e => e.preventDefault();
use.onpointerdown = e => {
  if (e.button !== 0 || owner !== null) return;
  use.setPointerCapture(e.pointerId);
  beginUse(e.pointerId);
};
use.onpointerup =
  use.onpointercancel =
  use.onlostpointercapture =
    e => endUse(e.pointerId);
use.onclick = e => {
  if (!e.detail) act("use");
};
use.onkeydown = e => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (!e.repeat) beginUse(e.key);
  }
};
use.onkeyup = e => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    endUse(e.key);
  }
};
use.onblur = () => {
  if (owner === " " || owner === "Enter") endUse(owner);
};

for (const el of document.querySelectorAll("#walk button")) {
  let heldAt = 0,
    startX = 0;
  el.onpointerdown = e => {
    if (e.button !== 0 || walkPointer !== null) return;
    walkPointer = e.pointerId;
    heldAt = performance.now();
    startX = s.x;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add("held");
    if (el.dataset.dir) act("walk", +el.dataset.dir);
    else act("floor", +el.dataset.floor);
  };
  el.onpointerup =
    el.onpointercancel =
    el.onlostpointercapture =
      e => {
        if (walkPointer !== e.pointerId) return;
        walkPointer = null;
        el.classList.remove("held");
        if (el.dataset.dir) {
          act("release");
          if (
            e.type === "pointerup" &&
            performance.now() - heldAt < 155 &&
            !s.stairs &&
            Math.abs(startX - s.x) < 29
          )
            act("point", { x: startX + 57 * el.dataset.dir, f: s.f });
        }
      };
  el.onclick = e => {
    if (!e.detail) {
      if (el.dataset.dir)
        act("point", { f: s.f, x: s.x + 125 * el.dataset.dir });
      else act("floor", +el.dataset.floor);
    }
  };
}
$("scene").onclick = e => {
  const rect = tower.getBoundingClientRect(),
    x = (1536 * (e.clientX - rect.left)) / rect.width,
    y = (1024 * (e.clientY - rect.top)) / rect.height;
  if (y < 150 || y > 934) return;
  const f = y < 412 ? 2 : y < 659 ? 1 : 0;
  const n = stations.find(
    n => n.f === f && Math.abs(n.x - x) < 65 && !s.done.has(n.id)
  );
  if (n && visible(s, n)) act("node", n.id);
  else if (x > 1260 && f === s.f)
    act("floor", f === 2 || (f === 1 && y > 565) ? -1 : 1);
  else act("point", { x, f });
};
// Physical keys also work with an Arabic keyboard layout.
const keyName = e =>
  /^Key[A-Z]$/.test(e.code)
    ? e.code.slice(3).toLowerCase()
    : e.key.toLowerCase();
const keys = { a: -1, arrowleft: -1, d: 1, arrowright: 1 };
addEventListener("keydown", e => {
  if (
    !e.repeat &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.metaKey &&
    keyName(e) === "m"
  ) {
    $("muteAll").onclick();
    e.preventDefault();
    return;
  }
  if (
    e.repeat ||
    modal.open ||
    brief.open ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  if (audit.open) {
    if (s.choice?.node.id === "ac") return;
    if (/^[123]$/.test(e.key)) {
      e.preventDefault();
      $("options").children[Number(e.key) - 1]?.click();
    }
    return;
  }
  const k = keyName(e);
  if (k === "shift") {
    s.run = true;
    return;
  }
  if (keys[k]) {
    keyStep = { k, x: s.x, at: performance.now() };
    act("walk", keys[k]);
  } else if (k === "arrowup" || k === "w") act("floor", 1);
  else if (k === "arrowdown" || k === "s") act("floor", -1);
  else if (k === "f") act("scan");
  else if (k === "e") beginUse("e");
  else if (k === "escape") {
    if (s.cal || s.trip) act("cancel");
    else openPanel("pause");
  } else return;
  e.preventDefault();
});
addEventListener("keyup", e => {
  const k = keyName(e);
  if (k === "e") endUse("e");
  if (k === "shift") s.run = false;
  if (keys[k] === s.held) {
    act("release");
    if (
      keyStep?.k === k &&
      performance.now() - keyStep.at < 155 &&
      !s.stairs &&
      Math.abs(keyStep.x - s.x) < 29
    ) {
      act("point", { x: keyStep.x + 57 * keys[k], f: s.f });
    }
    keyStep = null;
  }
});
addEventListener("blur", releaseInputs);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && s.active && !s.paused && !s.choice)
    return openPanel("pause");
  syncAudio();
});
function frame(now) {
  const dt = last ? (now - last) / 1000 : 0;
  last = now;
  if (s.end === "won") playComparison(dt);
  if (s.choice?.node.id === "ac" && !s.paused) {
    // Keep the meeting-room visitor in motion while the shift and desk handoff are paused.
    const elapsed = Math.min(0.1, dt);
    s.visit = (s.visit + elapsed) % 24;
    s.choice.previewTime += elapsed;
    art.draw(s, 0);
  }
  if (!s.paused && !s.choice) {
    let remaining = Math.min(dt, 240);
    while (remaining > 0 && !s.end && !s.choice) {
      const step = Math.min(remaining, 1 / 90);
      tick(s, step);
      remaining -= step;
    }
    s.scanner = clamp(
      (s.scanner || 0) +
        (s.scan && !s.vel && !s.stairs && !s.gesture && !s.cal ? dt : -dt) * 2.4
    );
    art.draw(s, dt);
    refresh();
  }
  requestAnimationFrame(frame);
}
const building = new Image(),
  sprite = new Image(),
  staff = new Image();
staff.src = STAFF;
building.src = BUILDING;
sprite.src = NOURA;
s.paused = true;
localize();
brief.showModal();
layout();
refresh();
new ResizeObserver(layout).observe(view);
Promise.all([building.decode(), sprite.decode(), staff.decode()])
  .then(() => {
    art = renderer($("scene"), building, sprite, staff);
    art.draw(s, 0);
    $("start").disabled = false;
    if (!languageChanged) $("start").focus({ preventScroll: true });
    requestAnimationFrame(frame);
  })
  .catch(() => {
    text("begin", L("Reload mission", "إعادة تحميل المهمة"));
    $("start").disabled = false;
    $("start").onclick = () => location.reload();
  });
