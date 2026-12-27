import {
  shift,
  clock,
  quota,
  total,
  materials,
  item,
  streams,
  checks,
  inspect,
  protocol,
  route,
  settle,
  stars,
  stampKey,
  recovered,
  target,
  rejectTray,
  hazards,
  skip,
  canCorrect,
  correct,
  passed,
  earnedStamp,
  beginRecycling,
  selectStation,
  leaveStation,
  finishWorkshop,
  workshopDone,
  completeRichStation,
  completedWorkshop,
} from "./model.js";
import { stations } from "./workshop.js";
import { createRich, products, stationArt } from "./rich-mount";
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
  hold = false,
  auto = false,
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
  panel = $("panel"),
  rich = createRich($("rich-workshops"));
const tones = [
  "#87cafd",
  "#ffcf7d",
  "#cedce7",
  "#75e6d6",
  "#bae482",
  "#ff9980",
];
const pad = n => String(n).padStart(2, "0");
const digits = "٠١٢٣٤٥٦٧٨٩";
const num = n =>
  ar ? String(n).replace(/[0-9]/g, i => digits[Number(i)]) : String(n);
const count = (a, b) => '<bdi dir="ltr">' + num(a) + "/" + num(b) + "</bdi>";
const stepOne = () => L("Stage 1 of 2 · Sort", "المرحلة ١ من ٢ · الفرز");
const stepTwo = () => L("Stage 2 of 2 · Recycle", "المرحلة ٢ من ٢ · التدوير");
const tray = () => L("Reject tray", "صينية الاستبعاد");
const rule = () =>
  L(
    `Sort at least ${quota} of ${total} items safely, including both the batteries and the broken phone.`,
    `افرزي ${num(quota)} قطع من أصل ${num(total)} على الأقل بأمان، بما فيها البطاريات والهاتف المكسور.`
  );
const takeaway = () =>
  L(
    "Check what your local bins accept. Take batteries and broken electronics to special collection.",
    "تحققي مما تقبله حاويات الفرز في منطقتك. خذي البطاريات والأجهزة الإلكترونية التالفة إلى نقاط جمع مخصصة."
  );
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
    return [1, 2, 3].includes(+localStorage.getItem(stampKey))
      ? +localStorage.getItem(stampKey)
      : 0;
  } catch {
    return 0;
  }
}
function localize() {
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  html("lang", L("عربي", "EN"));
  $("lang").ariaLabel = L("العربية", "English");
  html("pause", icon("pause"));
  $("pause").ariaLabel = L("Pause and help", "إيقاف مؤقت ومساعدة");
  audioIcon();
  const place = L("Sharjah · Mission 03", "الشارقة · المهمة ٠٣"),
    title = L("Waste Warriors", "أبطال التدوير");
  document.title = title + " · " + place;
  html("region", icon("recycle") + place);
  html("title", L("Waste <span>Warriors</span>", "أبطال <span>التدوير</span>"));
  html("subtitle", L("The race to zero waste", "السباق نحو صفر نفايات"));
  html("story", rule());
  html(
    "steps",
    [
      [
        "scan",
        L(
          "1. Tap a bin to sort. Tap Scan for clues.",
          "١. اضغطي على الحاوية للفرز. اضغطي على فحص للمساعدة."
        ),
      ],
      [
        "shield",
        L(
          "Keep batteries and the phone out of the machine.",
          "أبعدي البطاريات والهاتف عن آلة التدوير."
        ),
      ],
      [
        "recycle",
        L(
          "2. Make five new products in the recycling workshop.",
          "٢. اصنعي خمسة منتجات جديدة في ورشة إعادة التدوير."
        ),
      ],
    ]
      .map(([i, m]) => '<div class="step">' + icon(i) + m + "</div>")
      .join("")
  );
  html("start", L("Timed shift", "وردية بوقت محدد"));
  html("practice", L("Try without a timer", "جرّبي دون مؤقت") + icon("arrow"));
  html(
    "brand",
    icon("recycle") +
      "<div><small>" +
      stepOne() +
      "</small><b>" +
      title +
      "</b></div>"
  );
  html(
    "goal",
    L(`Sorted safely · Goal ${quota}`, `الفرز الآمن · الهدف ${num(quota)}`)
  );
  html("rejectTray", icon("arrow") + tray());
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
          num(i + 1) +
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
  $("sound").ariaLabel = L("Sound", "الصوت");
  $("sound").setAttribute("aria-pressed", !muted);
}
// Background music: one quiet loop, started by the player's first gesture.
// It steps aside while a recycling workshop is open, so the workshop's own
// machine and tool sounds are heard on their own.
const music = $("music");
if (music) music.volume = 0.14;
let musicHold = false;
const playMusic = () => {
  if (music && !muted && !musicHold) music.play().catch(() => {});
};
const syncMusic = () => {
  if (!music) return;
  if (muted || musicHold) music.pause();
  else playMusic();
};
const holdMusic = on => {
  musicHold = on;
  syncMusic();
};
addEventListener("pointerdown", playMusic, { once: true });
addEventListener("keydown", playMusic, { once: true });
$("sound").onclick = () => {
  muted = !muted;
  audioIcon();
  enableAudio();
  sound("switch");
  syncMusic();
};
$("lang").onclick = () => {
  ar = !ar;
  localize();
  resize();
};
function time() {
  const seconds = Math.ceil(s.time);
  const val = s.practice
    ? "∞"
    : Math.floor(seconds / 60) + ":" + pad(seconds % 60);
  if ($("clock").dataset.value === val + ar) return;
  $("clock").dataset.value = val + ar;
  $("clock").classList.toggle("urgent", !s.practice && seconds <= 15);
  html(
    "clock",
    icon("time") +
      "<div><small>" +
      (s.practice ? L("Practice", "تدريب") : L("Time", "الوقت")) +
      '</small><strong dir="ltr">' +
      num(val) +
      "</strong></div>"
  );
}
function refresh() {
  dirty = true;
  $("guide").classList.toggle("lifting", s.phase === "lift");
  const active = s.phase === "ready" && !paused,
    id = item(s),
    attention = checks[id] && !s.cleared;
  time();
  html("score", count(recovered(s), total));
  html(
    "segments",
    Array.from(
      { length: total },
      (_, i) => '<i class="' + (i < recovered(s) ? "full" : "") + '"></i>'
    ).join("")
  );
  html(
    "safe",
    icon("shield") +
      "<div><small>" +
      L("Batteries + phone", "البطاريات والهاتف") +
      "</small><strong>" +
      count(s.counts[5], hazards.length) +
      "</strong></div>"
  );
  html(
    "speed",
    icon("fast") +
      "<span>" +
      L("Belt", "الناقل") +
      "</span>" +
      (fast ? num(2) + "×" : num(1) + "×")
  );
  $("speed").ariaLabel = L("Change belt speed", "تغيير سرعة الناقل");
  $("speed").setAttribute("aria-pressed", fast);
  html(
    "combo",
    icon("streak") +
      "<span>" +
      L("Streak", "توالٍ") +
      "</span> ×" +
      num(s.streak)
  );
  const name =
    id === undefined
      ? L("Load complete", "اكتملت الدفعة")
      : id === 12 && s.cleared
        ? L("Clean lid", "الغطاء النظيف")
        : pair(materials[id], 1);
  html(
    "now",
    "<span>" + count(Math.min(s.pos + 1, total), total) + "</span>" + name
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
  $("scan").disabled = $("grab").disabled = $("rejectTray").disabled = !active;
  $("grab").ariaLabel = L("Inspect or drag ", "افحصي أو اسحبي ") + name;
  const msg =
    s.phase === "lift"
      ? L("Good catch! Watch the claw.", "أحسنتِ! تابعي حركة الملقط.")
      : s.phase === "divert"
        ? L(
            "Good check! Keep this out of the clean batch.",
            "أحسنتِ! أبعدي هذه القطعة عن الدفعة النظيفة."
          )
        : s.phase === "reject"
          ? L("Checking that route…", "جارٍ التحقق من المسار…")
          : attention
            ? L(
                "Tap Scan to check this item before sorting.",
                "اضغطي على فحص للتحقق من هذه القطعة قبل فرزها."
              )
            : s.cleared && target(s) === 5
              ? L(
                  "Tap Isolate for specialist collection.",
                  "اضغطي على العزل الآمن للجمع المتخصص."
                )
              : s.cleared && id === 12
                ? L(
                    "The greasy base goes to general waste. Tap Paper for the clean lid.",
                    "تذهب القاعدة الدهنية إلى النفايات العامة. اضغطي على الورق للغطاء النظيف."
                  )
                : s.pos === 0
                  ? L(
                      "Tap Plastic for this bottle. Next time you're unsure, tap Scan. The timer stops while you read.",
                      "اضغطي على البلاستيك لهذه القارورة. إذا لم تكوني متأكدة، اضغطي على فحص. يتوقف المؤقت أثناء القراءة."
                    )
                  : L(
                      "Tap a bin, or tap Scan if you're unsure.",
                      "اضغطي على الحاوية، أو اضغطي على فحص للمساعدة."
                    );
  $("tip").textContent = msg;
  [...$("bins").children].forEach((b, i) => {
    b.disabled = !active;
    b.querySelector("small").textContent = s.counts[i] ? num(s.counts[i]) : "";
    b.classList.toggle("flash", s.phase === "lift" && s.bin === i);
    b.ariaLabel = pair(streams[i]) + " " + num(s.counts[i]);
  });
}
function resize() {
  if (!s) return;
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
  delete panel.dataset.lab;
  hold = paused = auto = false;
  touched = null;
  if (panel.open) panel.close();
  prev = 0;
  cancelDrag();
}
function clearRich(){rich.reset(); $("app").classList.remove("ww-in-workshop"); holdMusic(false);}
function start(practice) {
  clearRich();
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
  clearRich();
  close();
  s = null;
  show("game", false);
  show("pause", false);
  show("intro", true);
  $("app").scrollTop = 0;
  $("practice").focus({ preventScroll: true });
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
  const pic = panel.querySelector("canvas.photo");
  if (pic) sprite(pic.getContext("2d"), photo, 160, 160, 292);
  for (const canvas of panel.querySelectorAll("[data-sprite]"))
    sprite(canvas.getContext("2d"), +canvas.dataset.sprite, 90, 90, 156);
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
  if (!s || panel.open || s.phase === "station") return;
  paused = true;
  hold = false;
  card(
    L("Sharjah · Line paused", "الشارقة · توقف الخط"),
    L("Your shift", "ورديتك"),
    rule() +
      "<br><br>" +
      L(
        "Tap a bin, drag the framed item, or use keys 1 to 6. Tap Scan or press S for a clue. Use the reject tray or press R for dirty items. Scan, Pause and machine movement stop the clock.",
        "اضغطي على الحاوية، أو اسحبي القطعة المحددة، أو استخدمي المفاتيح من ١ إلى ٦. اضغطي على فحص أو S للمساعدة. استخدمي صينية الاستبعاد أو المفتاح R للقطع المتسخة. يتوقف المؤقت عند الفحص والإيقاف المؤقت وأثناء حركة الآلة."
      ),
    [
      [L("Resume", "متابعة"), resume, "gold"],
      [L("Restart", "إعادة الوردية"), () => start(s.practice)],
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
    special = checks[id] && !s.cleared;
  const buttons = special
    ? checks[id].map((opt, i) => [
        pair(opt),
        () => {
          if (protocol(s, i)) {
            sound("ok");
            backToSort();
          } else {
            sound("warn");
            settle(s);
            transition();
          }
        },
      ])
    : [[L("Back to sorting", "عودة إلى الفرز"), backToSort, "gold"]];
  card(
    special
      ? L("Safety check · Clock paused", "فحص السلامة · توقف الوقت")
      : L("Scanner report · Clock paused", "نتيجة الفحص · توقف الوقت"),
    pair(materials[id], 1),
    pair(materials[id], 3),
    buttons,
    id,
    "",
    true
  );
}
function scan() {
  if (panel.open || s.phase !== "ready") return;
  cancelDrag();
  inspect(s);
  s.stage = 0;
  sound("scan");
  refresh();
}
$("scan").onclick = scan;
function choose(bin) {
  if (panel.open || s.phase !== "ready") return;
  cancelDrag();
  s.bin = bin;
  s.stage = 0;
  route(s, bin);
  refresh();
  sound(s.phase === "lift" ? "grip" : s.phase === "scan" ? "scan" : "warn");
  if (s.phase === "interlock") {
    settle(s);
    transition();
  }
}
$("rejectTray").onclick = () => choose(rejectTray);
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
function review() {
  const id = item(s);
  const dest = target(s) === rejectTray ? tray() : pair(streams[target(s)]);
  const routeText =
    id === 5
      ? L(
          "Use Isolate, then send these to the battery collection unit.",
          "استخدمي العزل الآمن، ثم أرسلي البطاريات إلى وحدة جمع البطاريات."
        )
      : id === 11
        ? L(
            "Use Isolate, then send the phone intact to an electronics specialist.",
            "استخدمي العزل الآمن، ثم أرسلي الهاتف كاملاً إلى مختص بالنفايات الإلكترونية."
          )
        : id === 12
          ? L(
              "Paper takes the clean lid only. Send the greasy base to general waste at this plant.",
              "ضعي الغطاء النظيف فقط في حاوية الورق. في هذا المصنع تذهب القاعدة الدهنية إلى النفايات العامة."
            )
          : L(`Correct route: ${dest}.`, `المسار الصحيح: ${dest}.`);
  const retry = canCorrect(s);
  const nextAction = () => {
    close();
    skip(s);
    transition();
  };
  card(
    s.unsafeMiss
      ? L("Safety lock · Route blocked", "قفل الأمان · المسار مغلق")
      : stepOne(),
    `${pair(materials[id], 1)} → ${dest}`,
    routeText +
      " " +
      pair(materials[id], 3) +
      "<br><br>" +
      (retry
        ? L("Try once more for credit.", "حاولي مرة أخرى لاحتساب القطعة.")
        : L("This item didn't count.", "لم تُحتسب هذه القطعة.")),
    retry
      ? [
          [
            L("Try again", "حاولي مجدداً"),
            () => {
              close();
              correct(s);
              refresh();
            },
            "gold",
          ],
          [L("Skip item", "تخطي القطعة"), nextAction],
        ]
      : [[L("Continue", "متابعة"), nextAction, "gold"]],
    id
  );
}
function good(i) {
  return (
    '<div class="good" style="background-position:' +
    (i % 3) * 50 +
    "% " +
    (i >= 3 ? 100 : 0) +
    '%" aria-hidden="true"></div>'
  );
}
function routes() {
  return hazards
    .map(id => {
      const destination = s.sorted.includes(id)
        ? id === 5
          ? L("battery collection unit", "وحدة جمع البطاريات")
          : L(
              "sent intact to an electronics specialist",
              "أُرسل كاملاً إلى مختص بالنفايات الإلكترونية"
            )
        : s.missed.includes(id)
          ? L("not isolated", "لم تُعزل")
          : L("not reached", "لم يحن دورها");
      return (
        '<span class="route-line">' +
        pair(materials[id], 1) +
        ": " +
        destination +
        "</span>"
      );
    })
    .join("");
}
function result() {
  const won = s.phase === "won",
    pass = passed(s),
    stamp = earnedStamp(s),
    score = stars(s);
  if (stamp && score > best()) {
    try {
      localStorage.setItem(stampKey, String(score));
    } catch {}
  }
  const trophy =
    stamp || (pass && !s.practice)
      ? (stamp ? good(5) : "") +
        '<div class="medal" aria-hidden="true" dir="ltr">' +
        "★".repeat(score) +
        "☆".repeat(3 - score) +
        "</div>"
      : "";
  const title = stamp
    ? L("Sharjah stamp earned", "حصلتِ على ختم الشارقة")
    : won
      ? pass
        ? L("Practice complete", "اكتمل التدريب")
        : L("Demo complete", "اكتمل العرض التعليمي")
      : pass
        ? L("You passed sorting", "اجتزتِ مرحلة الفرز")
        : s.phase === "expired"
          ? L("Time's up", "انتهى الوقت")
          : L("Sorting target not met", "لم يتحقق هدف الفرز");
  const tally =
    L("Sorted safely: ", "الفرز الآمن: ") +
    count(recovered(s), total) +
    routes();
  const reasons = [];
  if (!pass) {
    const gap = quota - recovered(s);
    if (gap > 0)
      reasons.push(
        L(
          "More correct routes needed: ",
          "المسارات الصحيحة الإضافية المطلوبة: "
        ) +
          num(gap) +
          "."
      );
    if (hazards.some(id => !s.sorted.includes(id)))
      reasons.push(
        L(
          "Both hazards must go to Isolate.",
          "يجب وضع البطاريات والهاتف في العزل الآمن."
        )
      );
  }
  const product = won
    ? L("Products made: ", "المنتجات: ") +
      stations.map(v => pair(v.product)).join(L(", ", "، "))
    : "";
  const rating =
    s.practice || !pass
      ? won
        ? L(
            "Learning mode: no timed stars or stamp.",
            "وضع تعليمي: لا نجوم أو ختم للوردية المحددة بوقت."
          )
        : ""
      : won
        ? score === 3
          ? L(
              "★ Sorting passed · ★ Recycling complete · ★ All choices correct first try",
              "★ اجتزتِ الفرز · ★ اكتمل التدوير · ★ كل الاختيارات صحيحة من أول مرة"
            )
          : L(
              "★ Sorting passed · ★ Recycling complete · ☆ Third star needs every choice right on the first try",
              "★ اجتزتِ الفرز · ★ اكتمل التدوير · ☆ النجمة الثالثة تتطلب صحة كل الاختيارات من أول مرة"
            )
        : L(
            "★ Sorting passed. Finish all five stations to earn the stamp.",
            "★ اجتزتِ الفرز. أكملي المحطات الخمس لتحصلي على الختم."
          );
  const go = () => {
    close();
    beginRecycling(s);
    transition();
  };
  const replay = [
    L("Play again", "العبي مجدداً"),
    () => start(s.practice),
    "gold",
  ];
  const buttons = won
    ? [replay, [L("Briefing", "التعليمات"), home]]
    : pass
      ? [
          [L("Open recycling workshop", "افتحي ورشة التدوير"), go, "gold"],
          [L("Start over", "ابدئي من جديد"), () => start(s.practice)],
        ]
      : [
          [L("Retry sorting", "أعيدي الفرز"), () => start(s.practice), "gold"],
          [L("Try the unscored demo", "جرّبي العرض دون نقاط"), go],
          [L("Briefing", "التعليمات"), home],
        ];
  card(
    won ? stepTwo() : stepOne(),
    title,
    '<span class="result-lines">' +
      [tally, ...reasons, product, rating, won ? takeaway() : ""]
        .filter(Boolean)
        .map(line => "<span>" + line + "</span>")
        .join("") +
      "</span>",
    buttons,
    null,
    trophy +
      (won
        ? '<div class="lab-gallery">' +
          stations
            .map(
              (st, id) =>
                `<img src="${products[id]}" alt="${pair(st.product)}" width="100" height="100">`
            )
            .join("") +
          "</div>"
        : ""),
    false,
    won
  );
}
function hint(line) {
  panel.querySelector(".hint").textContent = line;
}
function sourceText(line) {
  return line.source === "saved"
    ? L("From your sorting round", "من جولة الفرز الخاصة بك")
    : L("Practice sample", "عينة تدريبية");
}
function labMap() {
  const done = workshopDone(s),
    all = completedWorkshop(s);
  const list = stations.map((station, id) => {
    const line = s.workshop.lines[id],
      made = line.status === "done";
    return [
      `<span class="lab-card-art" style="--lab-tint:${station.color}">` +
        `<img src="${stationArt[id]}" alt="">` +
        (made ? `<span class="lab-card-check">${icon("check")}</span>` : "") +
        `</span>` +
        `<span class="lab-card-text">` +
        `<strong class="lab-card-name">${pair(station.title)}</strong>` +
        `<small class="lab-card-product">${pair(station.product)}</small>` +
        (made
          ? `<small class="lab-map-tag lab-map-done">${L("Made", "تمّ الصنع")}</small>`
          : line.source === "sample"
            ? `<small class="lab-map-tag lab-map-sample">${L("Practice sample", "عينة تدريبية")}</small>`
            : "") +
        `</span>`,
      () => {
        if (selectStation(s, id)) transition();
      },
      `lab-tile lab-tile-${id}`,
    ];
  });
  const shelf =
    '<div class="lab-shelf">' +
    '<span class="lab-shelf-slots" aria-hidden="true">' +
    stations
      .map(
        (station, id) =>
          `<span class="lab-slot${s.workshop.lines[id].status === "done" ? " is-filled" : ""}"><img src="${products[id]}" alt=""></span>`
      )
      .join("") +
    "</span>" +
    '<span class="lab-tally" aria-live="polite">' +
    count(done, stations.length) +
    " " +
    L("products made", "منتجات جاهزة") +
    "</span>" +
    "</div>";
  card(
    stepTwo() + " · " + L("Untimed", "دون مؤقت"),
    L("Recycling workshop", "ورشة إعادة التدوير"),
    L(
      "Choose any station. Try all five to fill the display.",
      "اختاري أي محطة. جرّبي المحطات الخمس لإكمال لوحة المنتجات."
    ) +
      (!s.workshop.scored && !s.practice
        ? " " + L("This is an unscored demo.", "هذا عرض دون نقاط.")
        : ""),
    [
      ...list,
      [
        icon("shield") +
          L("See the battery and phone routes", "شاهدي مسارَي البطاريات والهاتف"),
        specialistCard,
        "lab-route lab-tile",
      ],
      ...(all
        ? [
            [
              L("See what you made", "شاهدي المنتجات"),
              () => {
                if (finishWorkshop(s)) transition();
              },
              "gold lab-results",
            ],
          ]
        : []),
    ],
    null,
    shelf
  );
  const focus = panel.querySelector(
    all
      ? ".lab-results"
      : `.lab-tile-${s.workshop.lines.findIndex(v => v.status !== "done")}`
  );
  if (focus) focus.focus({ preventScroll: true });
}
function specialistCard() {
  panel.dataset.lab = "specialist";
  card(
    stepTwo() + " · " + L("Separate routes", "مساران منفصلان"),
    L("Never into the machine", "لا تدخل الآلة أبداً"),
    L(
      "Batteries go to dedicated collection. The broken phone goes intact to an electronics specialist. Neither is crushed or dismantled here.",
      "تذهب البطاريات إلى نقطة جمع مخصصة. ويذهب الهاتف المكسور كاملاً إلى مختص بالنفايات الإلكترونية. لا تُسحق هذه القطع ولا تُفكّك هنا."
    ) +
      '<span class="result-lines"><span>' +
      routes() +
      "</span></span>",
    [[L("Back to workshop", "العودة إلى الورشة"), transition, "gold"]],
    null,
    '<div class="lab-special" aria-hidden="true">' +
      hazards
        .map(
          id =>
            '<div><canvas data-sprite="' +
            id +
            '" width="180" height="180"></canvas>' +
            icon("arrow") +
            icon("shield") +
            "</div>"
        )
        .join("") +
      "</div>"
  );
}
function goToLab() {
  rich.hide();
  $("app").classList.remove("ww-in-workshop");
  leaveStation(s);
  holdMusic(false);
  transition();
}
function renderStation() {
  const id = s.workshop.active, line = s.workshop.lines[id];
  const sorted = line.source === "saved";
  close();
  $("app").classList.add("ww-in-workshop");
  holdMusic(true);
  rich.open({
    id, ar,
    batch: sourceText(line),
    input: sorted ? (line.input === 12 ? L("Clean pizza-box lid", "الغطاء النظيف لعلبة البيتزا") : pair(materials[line.input], 1)) : L("Practice sample · Untimed", "عينة تدريبية · دون مؤقت"),
    onBack: goToLab,
    onMade: () => { if (completeRichStation(s,id)) sound("ok"); },
  });
}
function transition() {
  s.stage = 0;
  refresh();
  if (s.phase === "workshop") panel.dataset.lab = "map";
  else if (s.phase === "station") panel.dataset.lab = "station";
  else delete panel.dataset.lab;
  if (s.phase === "report") clue();
  if (s.phase === "review") review();
  if (s.phase === "workshop") labMap();
  if (s.phase === "station") renderStation();
  if (["passed", "expired", "short", "won"].includes(s.phase)) result();
}
panel.oncancel = e => {
  e.preventDefault();
  if (paused) resume();
  else if (s.phase === "report") backToSort();
  else if (s.phase === "station") goToLab();
  else if (s.phase === "workshop" && panel.dataset.lab === "specialist")
    transition();
  else if (["expired", "short", "won"].includes(s.phase)) home();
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
  if (e.repeat || !s || panel.open || s.phase === "station" || e.altKey || e.ctrlKey || e.metaKey)
    return;
  if (e.key === "Escape" || e.key.toLowerCase() === "p") {
    e.preventDefault();
    pause();
  } else if (/^[1-6]$/.test(e.key)) choose(Number(e.key) - 1);
  else if (e.key.toLowerCase() === "r") choose(rejectTray);
  else if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
    e.preventDefault();
    scan();
  } else if (e.key.toLowerCase() === "s") scan();
});
addEventListener("blur", () => {
  hold = false;
  cancelDrag();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    hold = false;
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
    } else if (["feed", "lift", "scan", "reject", "divert"].includes(s.phase)) {
      const duration = {
        feed: 0.82,
        lift: 1.35,
        scan: 0.78,
        reject: 0.75,
        divert: 0.85,
      }[s.phase];
      s.stage = Math.min(
        1,
        s.stage +
          (Math.min(dt, 0.12) * (fast && s.phase !== "scan" ? 2 : 1)) / duration
      );
      dirty = true;
      if (s.stage >= 1) {
        if (s.phase === "feed") s.phase = "ready";
        else if (s.phase === "scan") s.phase = "report";
        else {
          if (["lift", "divert"].includes(s.phase)) sound("drop");
          settle(s);
        }
        transition();
      }
    }
    if (dirty) {
      art.draw(s, drag);
      dirty = false;
    }
  }
  requestAnimationFrame(frame);
}
localize();
const atl = $("sprites");
const ready = () => {
  if (!atl.naturalWidth) return false;
  $("start").disabled = $("practice").disabled = false;
  return true;
};
atl.addEventListener("load", ready);
if (!ready()) {
  atl.decode().then(ready).catch(() => {});
  setTimeout(() => { if (!ready()) html("story", L("Materials failed to load. Refresh to retry.", "تعذّر تحميل المواد. أعيدي تحميل الصفحة.")); }, 8000);
}
requestAnimationFrame(frame);

