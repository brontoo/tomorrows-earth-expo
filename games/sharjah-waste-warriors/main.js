import {
  order,
  bottle,
  box,
  cup,
  phone,
  batteries,
  hazard,
  shift,
  clock,
  quota,
  total,
  materials,
  item,
  streams,
  inspect,
  split,
  route,
  settle,
  acknowledge,
  passed,
  stars,
  stamp,
  stampKey,
  recycle,
  recover,
  quality,
  operate,
  advance,
} from "./model.js";
import { drawStation } from "./station.js";
import { machine, sprite } from "./machine.js";
import { icon } from "./icons.js";
const $ = id => document.getElementById(id),
  html = (id, x) => ($(id).innerHTML = x),
  show = (id, yes) => ($(id).hidden = !yes);
let ar = false,
  s,
  muted = false,
  ac,
  fast = false,
  paused = false,
  drag = null,
  pointer = null,
  dirty = false,
  prev = 0;
const L = (a, b) => (ar ? b : a),
  pair = (row, i = 0) => row[i + Number(ar)];
const path =
  location.pathname.endsWith("/sharjah-waste-warriors/index.html") ||
  location.pathname.endsWith("/sharjah-waste-warriors/")
    ? "../uae-eco-missions/index.html"
    : "";
const art = machine($),
  panel = $("panel");
const tones = [
  "#87cafd",
  "#ffcf7d",
  "#cedce7",
  "#75e6d6",
  "#bae482",
  "#ff9980",
];
const pad = n => String(n).padStart(2, "0");
function enableAudio() {
  if (muted || !window.AudioContext) return;
  try {
    ac ??= new AudioContext();
    if (ac.state === "suspended") ac.resume().catch(() => {});
  } catch {}
}
// Short non-musical interlock, motor and switch sounds, all started by play.
function sound(type) {
  if (!ac || muted || ac.state !== "running") return;
  const now = ac.currentTime,
    osc = ac.createOscillator(),
    gain = ac.createGain();
  const [a, b, loud, seconds] = {
    grip: [96, 63, 0.05, 0.14],
    scan: [620, 1320, 0.025, 0.25],
    drop: [180, 70, 0.05, 0.16],
    warn: [235, 133, 0.035, 0.28],
    ok: [535, 884, 0.038, 0.16],
    switch: [420, 120, 0.03, 0.08],
  }[type];
  osc.type = type === "warn" ? "triangle" : "sine";
  osc.frequency.setValueAtTime(a, now);
  osc.frequency.exponentialRampToValueAtTime(b, now + seconds);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(loud, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(now + seconds);
}
function best() {
  try {
    return [2, 3].includes(+localStorage.getItem(stampKey))
      ? +localStorage.getItem(stampKey)
      : 0;
  } catch {
    return 0;
  }
}
const stage = n =>
  n === 1
    ? L("Stage 1: Sort", "المرحلة ١: الفرز")
    : L("Stage 2: Recycle", "المرحلة ٢: التدوير");
const rule = () =>
  L(
    "Sort at least <b>7 of 9</b> correctly, including <b>both the batteries and the phone</b>. Tap Isolate for each.",
    "افرزي <b>٧ قطع من ٩</b> على الأقل بشكل صحيح، بما فيها <b>البطاريات والهاتف معاً</b>. اختاري العزل الآمن لكل منهما."
  );
const tip = () =>
  L(
    "Tap a bin. You can also drag the item or use keys 1–6.",
    "اضغطي على الحاوية. يمكنكِ أيضاً سحب القطعة أو استخدام الأرقام ١–٦."
  );
const closing = () =>
  L(
    "Check what your local bins accept. Take batteries and broken electronics to special collection.",
    "تحققي مما تقبله حاويات منطقتك. خذي البطاريات والأجهزة الإلكترونية المكسورة إلى نقاط جمع متخصصة."
  );
const awards = () =>
  L(
    "★ Pass sorting · ★ Finish recycling · ★ Sort 9/9 and pass the quality check on your first try.",
    "★ اجتياز الفرز · ★ إتمام التدوير · ★ فرز ٩ من ٩ واجتياز فحص الجودة من المحاولة الأولى."
  );
const practiceLabel = () => L("Try without a timer", "جرّبي دون مؤقت");
const number = n => (ar ? n.toLocaleString("ar-EG") : String(n));
const tally = (n, den) =>
  '<bdi dir="ltr">' + number(n) + "/" + number(den) + "</bdi>";
const nameOf = id => pair(materials[id], 1);
const title = () => L("Waste Warriors", "أبطال التدوير");
const stepNames = () => [
  L("Check", "فحص"),
  L("Wash", "غسل"),
  L("Shred", "فرم"),
  L("Mould", "تشكيل"),
];
function localize() {
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  html("lang", L("عربي", "EN"));
  $("lang").ariaLabel = L("العربية", "English");
  html("pause", icon("pause"));
  $("pause").ariaLabel = L("Pause and help", "إيقاف مؤقت ومساعدة");
  audioIcon();
  const place = L("Sharjah · Mission 03", "الشارقة · المهمة ٠٣");
  document.title = title() + " · " + place;
  html("region", icon("recycle") + place);
  html("title", L("Waste <span>Warriors</span>", "أبطال <span>التدوير</span>"));
  html(
    "subtitle",
    L(
      "You’re Noora, Sharjah’s sorting engineer.",
      "أنتِ نورة، مهندسة الفرز في الشارقة."
    )
  );
  html("story", '<b class="phase">' + stage(1) + "</b>" + rule());
  html(
    "steps",
    '<div class="step">' +
      icon("scan") +
      "<span>" +
      tip() +
      '</span></div><div><b class="phase">' +
      stage(2) +
      "</b>" +
      L(
        "Check the batch and turn your bottle into a plant pot. No timer.",
        "افحصي الدفعة وحوّلي قارورتك إلى أصيص نبات دون مؤقت."
      ) +
      '</div><div class="starGuide">' +
      awards() +
      "</div>"
  );
  html("start", L("Start · 1:45", "ابدئي · ١:٤٥") + icon("arrow"));
  html("practice", practiceLabel());
  html("speaker", L("Noora", "نورة"));
  html(
    "bins",
    streams
      .map(
        (st, i) =>
          '<button class="bin" style="--tint:' +
          tones[i] +
          '" data-bin="' +
          i +
          '" aria-keyshortcuts="' +
          (i + 1) +
          '"><kbd>' +
          (i + 1) +
          "</kbd>" +
          icon(i) +
          pair(st) +
          "<small></small></button>"
      )
      .join("")
  );
  if (s) refresh();
}
function audioIcon() {
  html("sound", icon(muted ? "mute" : "sound"));
  $("sound").ariaLabel = L("Sound effects", "المؤثرات الصوتية");
  $("sound").setAttribute("aria-pressed", !muted);
}
$("sound").onclick = () => {
  muted = !muted;
  audioIcon();
  enableAudio();
  sound("switch");
};
$("lang").onclick = () => {
  ar = !ar;
  localize();
  resize();
};
function time() {
  const seconds = Math.ceil(s.time),
    val =
      s.practice || s.second
        ? "∞"
        : Math.floor(seconds / 60) + ":" + pad(seconds % 60);
  const key = val + ar + s.second;
  if ($("clock").dataset.value === key) return;
  $("clock").dataset.value = key;
  $("clock").classList.toggle(
    "urgent",
    !s.practice && !s.second && seconds <= 15
  );
  html(
    "clock",
    icon("time") +
      "<div><small>" +
      (s.practice
        ? L("Practice", "تدريب")
        : s.second
          ? L("Untimed", "دون مؤقت")
          : L("Time", "الوقت")) +
      '</small><strong dir="ltr">' +
      val +
      "</strong></div>"
  );
}
function sortedText() {
  return (
    L("Sorted: ", "الفرز: ") +
    tally(s.sorted.length, total) +
    L(" (goal 7)", " (الهدف ٧)")
  );
}
function safeText() {
  return (
    L("Batteries + phone: ", "البطاريات + الهاتف: ") + tally(s.counts[5], 2)
  );
}
function refresh() {
  dirty = true;
  $("game").classList.toggle("second", s.second);
  show("recycle", s.second);
  html(
    "brand",
    icon("recycle") +
      "<div><small>" +
      L("Sharjah", "الشارقة") +
      " · " +
      (s.practice ? L("Practice", "تدريب") : title()) +
      "</small><b>" +
      stage(s.second ? 2 : 1) +
      "</b></div>"
  );
  html("score", sortedText());
  html(
    "segments",
    order
      .map(
        (_, i) => '<i class="' + (i < s.sorted.length ? "full" : "") + '"></i>'
      )
      .join("")
  );
  html("safe", icon("shield") + "<strong>" + safeText() + "</strong>");
  time();
  if (s.second) {
    showRecycling();
    return;
  }
  $("guide").classList.toggle("lifting", s.phase === "lift");
  const active = s.phase === "ready" && !paused,
    id = item(s);
  html(
    "speed",
    icon("fast") +
      "<span>" +
      L("Belt", "الناقل") +
      "</span>" +
      (fast ? "2×" : "1×")
  );
  $("speed").ariaLabel = L("Change belt speed", "تغيير سرعة الناقل");
  $("speed").setAttribute("aria-pressed", fast);
  html(
    "combo",
    icon("streak") + "<span>" + L("Streak", "توالٍ") + "</span> ×" + s.streak
  );
  const name =
    id === undefined
      ? L("Load complete", "اكتملت الدفعة")
      : id === 12 && s.cleared
        ? L("Clean lid", "الغطاء النظيف")
        : pair(materials[id], 1);
  html(
    "now",
    "<span><bdi>" +
      pad(Math.min(s.pos + 1, total)) +
      " / " +
      total +
      "</bdi></span>" +
      name
  );
  html(
    "scan",
    icon("scan") +
      "<div>" +
      L("Scan", "فحص") +
      "<small>" +
      L("Inspect item", "افحصي القطعة") +
      "</small></div>"
  );
  $("scan").disabled = $("grab").disabled = !active;
  $("grab").ariaLabel = L("Inspect or drag ", "افحصي أو اسحبي ") + name;
  $("tip").textContent =
    s.phase === "lift"
      ? L("Watch the claw.", "تابعي الملقط.")
      : s.phase === "reject"
        ? L("Sent for another check.", "أُرسلت لمراجعة الفرز.")
        : id === bottle
          ? L(
              "Tap Plastic for this bottle. Not sure next time? Tap Scan. The timer pauses while you read.",
              "اضغطي على البلاستيك لهذه القارورة. إن احترتِ لاحقاً فاضغطي على فحص. يتوقف المؤقت أثناء القراءة."
            )
          : hazard(id)
            ? L(
                "Keep it intact. Tap Isolate for specialist collection.",
                "أبقيها سليمة. اختاري العزل الآمن للجمع المتخصص."
              )
            : id === box && s.cleared
              ? L(
                  "Sort the clean lid. Keep the greasy base out.",
                  "افرزي الغطاء النظيف واستبعدي القاعدة الدهنية."
                )
              : id === box
                ? L(
                    "Tap Scan to check the lid and base.",
                    "اضغطي على فحص للتحقق من الغطاء والقاعدة."
                  )
                : id === cup
                  ? L(
                      "Choose the material first. We’ll check for food in Stage 2.",
                      "اختاري نوع المادة أولاً. سنفحص بقايا الطعام في المرحلة الثانية."
                    )
                  : s.pos === 1
                    ? tip()
                    : L(
                        "Check for food or grease. Tap Scan for a clue.",
                        "تحققي من بقايا الطعام أو الدهون. اضغطي على فحص للحصول على دليل."
                      );
  [...$("bins").children].forEach((b, i) => {
    b.disabled = !active;
    b.querySelector("small").textContent = s.counts[i] || "";
    b.classList.toggle("flash", s.phase === "lift" && s.bin === i);
    b.classList.toggle("lesson", active && id === bottle && i === 0);
    b.ariaLabel = pair(streams[i]) + " " + s.counts[i];
  });
}
function resize() {
  if (!s || s.second) return;
  art.resize();
  dirty = true;
}
new ResizeObserver(resize).observe($("line"));
window.addEventListener("resize", resize);
function cancelDrag() {
  pointer = drag = null;
  dirty = true;
  document.querySelector(".selected")?.classList.remove("selected");
}
function close() {
  paused = false;
  if (panel.open) panel.close();
  prev = 0;
  cancelDrag();
}
function start(practice) {
  enableAudio();
  close();
  sound("switch");
  fast = false;
  s = shift(practice);
  show("intro", false);
  show("game", true);
  show("pause", true);
  $("app").scrollTop = 0;
  refresh();
  resize();
}
$("start").onclick = () => start(false);
$("practice").onclick = () => start(true);
$("speed").onclick = () => {
  fast = !fast;
  sound("switch");
  refresh();
};
function home() {
  close();
  s = null;
  show("game", false);
  show("pause", false);
  show("intro", true);
  $("app").scrollTop = 0;
  $("start").focus({ preventScroll: true });
}
function card(
  kicker,
  title,
  body,
  buttons,
  photo,
  extra = "",
  vertical = false,
  hub = false
) {
  cancelDrag();
  panel.dataset.type = paused ? "pause" : s.phase;
  panel.setAttribute("aria-labelledby", "cardTitle");
  html(
    "inside",
    '<div class="kicker">' +
      kicker +
      "</div>" +
      (Number.isInteger(photo)
        ? '<canvas class="photo" width="320" height="320"></canvas>'
        : "") +
      extra +
      '<h2 id="cardTitle">' +
      title +
      "</h2><p>" +
      body +
      '</p><div class="hint" role="status"></div><div class="actions ' +
      (vertical ? "vertical" : "") +
      '">' +
      buttons
        .map(
          ([label, , kind = ""]) =>
            '<button class="' + kind + '">' + label + "</button>"
        )
        .join("") +
      (hub && path
        ? '<a href="' + path + '">' + L("Mission hub", "المهمات") + "</a>"
        : "") +
      "</div>"
  );
  const pic = panel.querySelector("canvas");
  if (pic) sprite(pic.getContext("2d"), photo, 160, 160, 292, s.cleared);
  const btns = panel.querySelectorAll("button");
  btns.forEach((b, i) => (b.onclick = buttons[i][1]));
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  btns[0]?.focus({ preventScroll: true });
}
function resume() {
  close();
  refresh();
}
function pause() {
  if (!s || panel.open) return;
  paused = true;
  card(
    stage(s.second ? 2 : 1),
    L("Paused", "متوقف مؤقتاً"),
    (s.second
      ? L(
          "Remove the dirty cup. Tap each machine button once to wash, shred and mould the plastic.",
          "استبعدي الكوب المتسخ. اضغطي على كل زر مرة لغسل البلاستيك وفرمه وتشكيله."
        )
      : rule() +
        " " +
        tip() +
        " " +
        L(
          "Tap Scan or press S. The timer pauses while you read. The speed button changes only the belt.",
          "اضغطي على فحص أو S. يتوقف المؤقت أثناء القراءة. يغيّر زر السرعة سرعة الناقل فقط."
        )) +
      "<br><br>" +
      (s.practice
        ? L(
            "Practice gives one retry per item. No stamp is saved.",
            "في التدريب لكِ إعادة واحدة لكل قطعة. لا يُحفظ ختم."
          )
        : awards()),
    [
      [L("Resume", "متابعة"), resume, "gold"],
      [L("Restart", "إعادة البدء"), () => start(s.practice)],
      [L("Briefing", "التعليمات"), home],
    ],
    null,
    "",
    false,
    true
  );
}
$("pause").onclick = pause;
function backToSort() {
  close();
  s.phase = "ready";
  refresh();
}
function clue() {
  const id = item(s),
    special = id === box && !s.cleared;
  function lid(value) {
    split(s, value);
    if (s.phase === "feedback") feedback();
    else {
      sound("ok");
      resume();
    }
  }
  card(
    L("Scan · Clock paused", "فحص · المؤقت متوقف"),
    s.cleared ? L("Clean lid", "الغطاء النظيف") : nameOf(id),
    pair(materials[id], 3),
    special
      ? [
          [L("Separate the clean lid", "افصلي الغطاء النظيف"), () => lid(true)],
          [L("Recycle the whole box", "دوّري العلبة كاملة"), () => lid(false)],
        ]
      : [[L("Back to sorting", "عودة إلى الفرز"), backToSort, "gold"]],
    id,
    "",
    true
  );
}
function scan() {
  if (!s || panel.open || s.phase !== "ready") return;
  cancelDrag();
  inspect(s);
  sound("scan");
  refresh();
}
$("scan").onclick = scan;
function feedback() {
  const id = item(s),
    danger = hazard(id);
  sound("warn");
  const loss = s.retry
    ? L("Try once more for this point.", "حاولي مرة أخرى لكسب النقطة.")
    : id === 3
      ? L("This bottle didn't count.", "لم تُحتسب هذه الزجاجة.")
      : L("This item didn’t count.", "لم تُحتسب هذه القطعة.");
  card(
    danger
      ? L("Unsafe route blocked", "تم منع المسار الخطر")
      : L("Sorting check", "مراجعة الفرز"),
    pair(materials[id], 5),
    loss,
    [
      [
        s.retry
          ? L("Try again", "حاولي مجدداً")
          : danger
            ? L("Send safely to Isolate", "أرسليها إلى العزل الآمن")
            : L("Continue", "متابعة"),
        () => {
          close();
          acknowledge(s);
          refresh();
        },
        "gold",
      ],
    ],
    id
  );
}
function choose(bin) {
  if (!s || panel.open || s.phase !== "ready") return;
  cancelDrag();
  route(s, bin);
  refresh();
  if (s.phase === "feedback") feedback();
  else sound(s.phase === "lift" ? "grip" : "scan");
}
// Some touch browsers suppress the click immediately after a drag. Match
// down and up to the same chute and let the phase guard ignore duplicate clicks.
let touched = null;
$("bins").onpointerdown = e => {
  if (e.isPrimary && e.pointerType === "touch")
    touched = e.target.closest("[data-bin]");
};
$("bins").onpointerup = e => {
  if (!e.isPrimary || e.pointerType !== "touch") return;
  if (touched && hit(e) === touched) choose(+touched.dataset.bin);
  touched = null;
};
$("bins").onpointercancel = () => (touched = null);
$("bins").onclick = e => {
  const b = e.target.closest("[data-bin]");
  if (b) choose(+b.dataset.bin);
};
function reason() {
  const more = quota - s.sorted.length;
  let out = [];
  if (s.phase === "expired")
    out.push(
      L(
        "Time ran out with " + (total - s.pos) + " left to sort.",
        "انتهى الوقت. عدد القطع المتبقية: " + number(total - s.pos) + "."
      )
    );
  if (more > 0)
    out.push(
      L(
        "You sorted " +
          s.sorted.length +
          "/9. You needed " +
          (more === 1 ? "one" : more) +
          " more.",
        "فرزتِ " +
          number(s.sorted.length) +
          " من ٩. " +
          (more === 1
            ? "كنتِ بحاجة إلى قطعة أخرى."
            : "عدد النقاط الإضافية المطلوبة: " + number(more) + ".")
      )
    );
  if (!s.sorted.includes(batteries))
    out.push(
      L(
        "The batteries still need to go to Isolate.",
        "ما زلتِ بحاجة إلى اختيار العزل الآمن للبطاريات."
      )
    );
  if (!s.sorted.includes(phone))
    out.push(
      L(
        "The phone still needs to go to Isolate.",
        "ما زلتِ بحاجة إلى اختيار العزل الآمن للهاتف."
      )
    );
  return out.join(" ");
}
function hazardStory() {
  const missed = [batteries, phone].filter(id => s.missed.includes(id));
  return (
    L(
      "Batteries → battery collection. Intact phone → electronics specialist.",
      "البطاريات إلى مركز جمع البطاريات. الهاتف كاملاً إلى مختص بالإلكترونيات."
    ) +
    (missed.length
      ? L(" The safety system redirected ", " أعاد نظام الأمان توجيه ") +
        missed.map(nameOf).join(L(" and ", " و")) +
        "."
      : "")
  );
}
function again() {
  start(s.practice);
}
const recap = () =>
  '<span class="recap">' + sortedText() + " · " + safeText() + "</span>";
function summary() {
  const ok = passed(s),
    guided = s.practice && !ok;
  const actions =
    ok || guided
      ? [
          [
            guided
              ? L("Try Stage 2 with help", "جرّبي المرحلة الثانية بمساعدة")
              : stage(2),
            () => {
              close();
              recycle(s);
              refresh();
            },
            "gold",
          ],
        ]
      : [];
  actions.push([
    L("Replay", "العبِي مجدداً"),
    again,
    actions.length ? "" : "gold",
  ]);
  if (!ok && !s.practice) actions.push([practiceLabel(), () => start(true)]);
  actions.push([L("Briefing", "التعليمات"), home]);
  const interlock = s.missed.some(hazard)
    ? L(
        " The safety system stepped in. Choose Isolate yourself to get the point.",
        " تدخّل نظام الأمان. اختاري العزل الآمن بنفسك لكسب النقطة."
      )
    : "";
  const msg = ok ? hazardStory() : reason() + interlock;
  const timing =
    '<small class="elapsed">' +
    L(
      "Sorting decisions · " + Math.ceil(s.elapsed) + " s",
      "زمن قرارات الفرز · " + number(Math.ceil(s.elapsed)) + " ث"
    ) +
    "</small>";
  card(
    stage(1),
    ok
      ? s.practice
        ? L("Practice goal reached", "تحقق هدف التدريب")
        : L("★ Sorting passed", "★ اجتزتِ الفرز")
      : s.phase === "expired"
        ? L("Time’s up", "انتهى الوقت")
        : L("Sorting goal missed", "لم يتحقق هدف الفرز"),
    recap() +
      timing +
      msg +
      (guided
        ? "<br>" +
          L(
            "Noora can guide you through recycling. Your score stays the same.",
            "يمكن لنورة مساعدتكِ في التدوير. ستبقى نتيجتك كما هي."
          )
        : ok
          ? "<br>" +
            L(
              "Next, turn a plastic bottle into a plant pot.",
              "الآن حوّلي قارورة بلاستيكية إلى أصيص نبات."
            )
          : "<br>" + closing()),
    actions,
    null,
    "",
    false,
    !ok
  );
}
function result() {
  const n = stamp(s);
  if (n > best())
    try {
      localStorage.setItem(stampKey, String(n));
    } catch {}
  const title = s.practice
    ? L("Practice complete · No stamp", "اكتمل التدريب · بلا ختم")
    : L("Sharjah expo stamp earned", "حصلتِ على ختم معرض الشارقة");
  const list = s.sorted
    .filter(id => !hazard(id))
    .map(id => (id === box ? L("Clean lid", "الغطاء النظيف") : nameOf(id)));
  const notes = s.practice
    ? L("Practice scores stay separate.", "نتيجة التدريب منفصلة.")
    : stars(s) === 3
      ? L(
          "Perfect sort and first-try quality check!",
          "فرز كامل وفحص جودة من المحاولة الأولى!"
        )
      : s.sorted.length !== total
        ? L(
            "Sort 9/9 and pass the quality check first try for three stars.",
            "افرزي ٩ من ٩ واجتازي فحص الجودة من أول محاولة لكسب ثلاث نجوم."
          )
        : L(
            "For three stars, remove the dirty cup on the first try.",
            "لثلاث نجوم، استبعدي الكوب المتسخ من المحاولة الأولى."
          );
  const story =
    recap() +
    (list.length
      ? '<span class="materials">' +
        L("You sorted ", "فرزتِ ") +
        list.map(x => x.toLowerCase()).join(L(", ", "، ")) +
        ".</span>"
      : "") +
    hazardStory() +
    "<br>" +
    (s.correctedBottle
      ? L(
          "You recovered the bottle in Stage 2. ",
          "استعدتِ القارورة في المرحلة الثانية. "
        )
      : "") +
    L(
      "You washed and shredded the bottle, then moulded the plastic into a plant pot.",
      "غسلتِ القارورة وفرمتِها ثم شكّلتِ البلاستيك لصنع أصيص نبات."
    ) +
    '<span class="notes">' +
    notes +
    '</span><span class="lesson">' +
    closing() +
    "</span>";
  const extra = n
    ? '<div class="earned" dir="ltr"><span class="stamp"></span><span id="stars">' +
      "★".repeat(n) +
      "☆".repeat(3 - n) +
      "</span></div>"
    : "";
  card(
    title,
    L("You made a plant pot!", "صنعتِ أصيص نبات!"),
    story,
    [
      [L("Replay", "العبِي مجدداً"), again, "gold"],
      [L("Briefing", "التعليمات"), home],
    ],
    19,
    extra,
    false,
    true
  );
}
function showRecycling() {
  const isRecover = s.phase === "recover",
    checking = s.phase === "quality",
    moving = s.phase === "running",
    step = s.step;
  if (s.phase === "won") {
    result();
    return;
  }
  const stepIndex = checking || isRecover ? 0 : step + 1;
  const track = stepNames()
    .map(
      (x, i) =>
        '<span class="' +
        (i === stepIndex ? "on" : i < stepIndex ? "done" : "") +
        '">' +
        (i < stepIndex ? "✓ " : number(i + 1) + " ") +
        x +
        "</span>"
    )
    .join("");
  const tasks = [
    [
      L("Wash the bottle", "اغسلي القارورة"),
      L(
        "The dirty cup is out. Rinse the bottle and remove the cap and label.",
        "استبعدنا الكوب المتسخ. اشطفي القارورة وأزيلي الغطاء والملصق."
      ),
      L("Start wash", "ابدئي الغسل"),
      L("Washing…", "جارٍ الغسل…"),
    ],
    [
      L("Shred the clean plastic", "افرمي البلاستيك النظيف"),
      L(
        "The bottle is clean. Start the enclosed rollers to cut it into flakes.",
        "القارورة نظيفة. شغّلي الأسطوانات المغلقة لتقطيعها إلى رقائق."
      ),
      L("Start shredder", "شغّلي آلة الفرم"),
      L("Shredding…", "جارٍ الفرم…"),
    ],
    [
      L("Make a plant pot", "اصنعي أصيص نبات"),
      L(
        "Heat the flakes, fill the mould and let the new pot cool.",
        "سخّني الرقائق واملئي القالب واتركي الأصيص ليبرد."
      ),
      L("Mould the pot", "شكّلي الأصيص"),
      L("Moulding…", "جارٍ التشكيل…"),
    ],
  ];
  const heading = isRecover
    ? L("Find the bottle’s bin", "اختاري حاوية القارورة")
    : checking
      ? L("Check for food or grease", "تحققي من بقايا الطعام أو الدهون")
      : tasks[step][0];
  const message = isRecover
    ? L(
        "You missed this bottle. Sort it now to recycle it. Your Stage 1 score stays the same.",
        "فاتتكِ هذه القارورة. افرزيها الآن لتدويرها. لن تتغير نتيجة المرحلة الأولى."
      )
    : checking
      ? L(
          "Your bottle is in this batch. Tap the dirty item to remove it before washing.",
          "قارورتك ضمن هذه الدفعة. اضغطي على القطعة المتسخة لاستبعادها قبل الغسل."
        )
      : tasks[step][1];
  const contents = isRecover
    ? '<div class="rescue"><canvas data-pic="0" width="300" height="300"></canvas><div class="routes">' +
      [3, 0, 2]
        .map(
          i =>
            '<button data-route="' +
            i +
            '">' +
            icon(i) +
            pair(streams[i]) +
            "</button>"
        )
        .join("") +
      "</div></div>"
    : checking
      ? '<div class="batch">' +
        s.batch
          .map(
            (id, i) =>
              '<button data-pick="' +
              id +
              '" aria-label="' +
              (id === cup
                ? nameOf(id)
                : id === 0
                  ? L("Your bottle", "قارورتك")
                  : L("Empty bottle", "قارورة فارغة")) +
              '"><canvas width="300" height="300" data-pic="' +
              id +
              '"></canvas><span>' +
              number(i + 1) +
              "</span></button>"
          )
          .join("") +
        "</div>"
      : '<canvas id="chamber" width="1280" height="620" role="img" aria-label="' +
        heading +
        '"></canvas><button id="operate" class="gold" ' +
        (moving ? "disabled" : "") +
        ">" +
        tasks[step][moving ? 3 : 2] +
        (moving ? "" : icon("arrow")) +
        "</button>";
  html(
    "recycle",
    '<article><div class="track">' +
      track +
      '</div><div class="instructions"><div class="face"></div><div><h2>' +
      heading +
      '</h2><p id="message" role="status">' +
      message +
      "</p></div></div>" +
      contents +
      "</article>"
  );
  const root = $("recycle");
  root
    .querySelectorAll("[data-pic]")
    .forEach(pic =>
      sprite(pic.getContext("2d"), +pic.dataset.pic, 150, 150, 272)
    );
  root.querySelectorAll("[data-route]").forEach(
    btn =>
      (btn.onclick = () => {
        if (recover(s, +btn.dataset.route)) {
          sound("ok");
          refresh();
        } else {
          sound("warn");
          $("message").textContent = L(
            "Choose Plastic for this PET bottle. Your score won’t change.",
            "اختاري البلاستيك لهذه القارورة. لن تتغير نتيجتك."
          );
        }
      })
  );
  root.querySelectorAll("[data-pick]").forEach(
    btn =>
      (btn.onclick = () => {
        if (quality(s, +btn.dataset.pick)) {
          sound("ok");
          refresh();
        } else {
          sound("warn");
          btn.classList.add("keep");
          $("message").textContent = L(
            "That bottle is clean. Keep it and tap the cup with food inside.",
            "هذه القارورة نظيفة. احتفظي بها واضغطي على الكوب الذي يحتوي على بقايا طعام."
          );
        }
      })
  );
  if ($("chamber")) {
    drawStation($("chamber"), step, s.stage);
    $("operate").onclick = () => {
      operate(s);
      sound("grip");
      refresh();
    };
  }
}
function transition() {
  s.stage = 0;
  refresh();
  if (s.phase === "report") clue();
  if (["expired", "summary"].includes(s.phase)) summary();
}
panel.oncancel = e => {
  e.preventDefault();
  if (paused) resume();
  else if (s.phase === "report") backToSort();
  else if (["summary", "expired", "won"].includes(s.phase)) home();
};
const grab = $("grab");
grab.onpointerdown = e => {
  if (!s || s.phase !== "ready" || !e.isPrimary || e.button !== 0) return;
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
  grab.setPointerCapture(e.pointerId);
};
function hit(e) {
  return document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-bin]");
}
grab.onpointermove = e => {
  if (!pointer || pointer.id !== e.pointerId) return;
  if (!drag && Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 8)
    return;
  const r = $("line").getBoundingClientRect();
  drag = { x: e.clientX - r.left, y: e.clientY - r.top };
  dirty = true;
  document.querySelector(".selected")?.classList.remove("selected");
  hit(e)?.classList.add("selected");
};
grab.onpointerup = e => {
  if (!pointer || pointer.id !== e.pointerId) return;
  const drop = hit(e);
  if (!drag) scan();
  else if (drop) choose(+drop.dataset.bin);
  cancelDrag();
};
grab.onlostpointercapture = grab.onpointercancel = cancelDrag;
grab.onclick = e => {
  if (e.detail === 0) scan();
};
addEventListener("keydown", e => {
  if (e.repeat || !s || panel.open || e.altKey || e.ctrlKey || e.metaKey)
    return;
  if (e.key === "Escape" || e.key.toLowerCase() === "p") {
    e.preventDefault();
    pause();
  } else if (/^[1-6]$/.test(e.key)) choose(Number(e.key) - 1);
  else if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
    e.preventDefault();
    scan();
  } else if (e.key.toLowerCase() === "s") scan();
});
addEventListener("blur", () => {
  cancelDrag();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pause();
  }
  prev = 0;
});
function frame(now) {
  const dt = prev ? Math.max(0, (now - prev) / 1000) : 0;
  prev = now;
  if (s && !paused && !document.hidden) {
    if (s.phase === "ready") {
      clock(s, dt);
      time();
      if (s.phase === "expired") {
        sound("warn");
        transition();
      }
    } else if (s.phase === "running") {
      const step = s.step;
      advance(s, Math.min(dt, 0.12));
      drawStation($("chamber"), step, s.phase === "running" ? s.stage : 1);
      if (s.phase !== "running") {
        sound("ok");
        refresh();
      }
    } else if (["feed", "lift", "scan", "reject"].includes(s.phase)) {
      const duration = { feed: 0.82, lift: 1.35, scan: 0.78, reject: 0.75 }[
        s.phase
      ];
      s.stage = Math.min(
        1,
        s.stage +
          (Math.min(dt, 0.12) * (fast && s.phase !== "scan" ? 2 : 1)) / duration
      );
      dirty = true;
      if (s.stage === 1) {
        if (s.phase === "feed") s.phase = "ready";
        else if (s.phase === "scan") s.phase = "report";
        else {
          if (s.phase === "lift") sound("drop");
          settle(s);
        }
        transition();
      }
    }
    if (dirty && !s.second) {
      art.draw(s, drag);
      dirty = false;
    }
  }
  requestAnimationFrame(frame);
}
localize();
Promise.all([$("sprites").decode(), $("cycle").decode()])
  .then(() => {
    $("start").disabled = $("practice").disabled = false;
  })
  .catch(() =>
    html(
      "story",
      L(
        "Materials failed to load. Refresh to retry.",
        "تعذّر تحميل المواد. أعيدي تحميل الصفحة."
      )
    )
  );
requestAnimationFrame(frame);
