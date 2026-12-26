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
  next,
  stars,
  stampKey,
  recovered,
  target,
  products,
  shuffle,
  finish,
} from "./model.js";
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
  html(
    "story",
    L(
      "You’re Noora, the engineer running Sharjah’s sorting line. Keep at least <b>12 of 15 items</b> out of landfill in <b>1 min 45 sec</b>.",
      "أنتِ نورة، مهندسة خط الفرز في الشارقة. أنقذي <b>١٢ قطعة من أصل ١٥</b> من المكب خلال <b>دقيقة و٤٥ ثانية</b>."
    )
  );
  html(
    "steps",
    [
      [
        "scan",
        L(
          "Scan the item under the claw for clues.",
          "افحصي القطعة تحت الملقط للحصول على أدلة."
        ),
      ],
      [
        "shield",
        L(
          "Choose its bin. Isolate both batteries and electronics.",
          "اختاري الحاوية. اعزلي البطاريات والإلكترونيات."
        ),
      ],
      [
        "recycle",
        L(
          "Turn recovered materials into a new product.",
          "حوّلي المواد المستردة إلى منتج جديد."
        ),
      ],
    ]
      .map(([i, m]) => '<div class="step">' + icon(i) + m + "</div>")
      .join("")
  );
  html("start", L("Start shift", "ابدئي الوردية") + icon("arrow"));
  html("practice", L("Untimed practice", "تدريب دون وقت محدد"));
  html(
    "brand",
    icon("recycle") +
      "<div><small>" +
      place +
      "</small><b>" +
      title +
      "</b></div>"
  );
  html("goal", L("Goal " + quota, "الهدف ١٢"));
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
      val +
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
  html("score", "<bdi>" + recovered(s) + " / " + total + "</bdi>");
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
      L("Isolated", "معزول") +
      '</small><strong dir="ltr">' +
      s.counts[5] +
      " / 2</strong></div>"
  );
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
  const msg =
    s.phase === "lift"
      ? L("Good catch! Watch the claw.", "أحسنتِ! تابعي حركة الملقط.")
      : s.phase === "reject"
        ? L("Diverted for a second check.", "حُوّلت القطعة لمراجعة الفرز.")
        : attention
          ? L(
              "Hold the line! Scan this item before sorting.",
              "توقفي! افحصي هذه القطعة قبل الفرز."
            )
          : s.cleared && target(s) === 5
            ? L(
                "Use Isolate for specialist collection.",
                "اختاري العزل الآمن للجمع المتخصص."
              )
            : s.pos === 0
              ? L(
                  "Pick a bin for the bottle under the claw.",
                  "اختاري حاوية القارورة تحت الملقط."
                )
              : s.pos === 1
                ? L(
                    "Try dragging the item to its bin.",
                    "جرّبي سحب القطعة إلى حاويتها."
                  )
                : s.pos === 2
                  ? L(
                      "Unsure? Tap Scan for a clue.",
                      "لستِ متأكدة؟ اضغطي على فحص."
                    )
                  : s.pos >= 10
                    ? L(
                        "Final batch! Keep the materials clean.",
                        "الدفعة الأخيرة! حافظي على نقاء المواد."
                      )
                    : L(
                        "Sort the item in the gold frame.",
                        "افرزي القطعة داخل الإطار الذهبي."
                      );
  $("tip").textContent = msg;
  [...$("bins").children].forEach((b, i) => {
    b.disabled = !active;
    b.querySelector("small").textContent = s.counts[i] || "";
    b.classList.toggle("flash", s.phase === "lift" && s.bin === i);
    b.ariaLabel = pair(streams[i]) + " " + s.counts[i];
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
  hold = paused = false;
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
  if (pic) sprite(pic.getContext("2d"), photo, 160, 160, 292);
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
  hold = false;
  card(
    L("Sharjah · Line paused", "الشارقة · توقف الخط"),
    L("Your shift", "ورديتك"),
    L(
      "Recover 12 of 15 items, including both hazards. Tap Scan or press S for clues. Drag the framed item or choose a bin with keys 1–6. The belt waits while you decide. Only decision time counts. The speed button changes machine speed.",
      "أنقذي ١٢ قطعة من ١٥، بما فيها القطعتان الخطرتان. اضغطي فحص أو مفتاح S. اسحبي القطعة المحددة أو اختاري الحاوية بالأرقام ١–٦. ينتظر الناقل قرارك. يُحتسب وقت القرار فقط. يغيّر زر السرعة حركة الآلة."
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
            panel.querySelector(".hint").textContent =
              id === 12
                ? L(
                    "Oil spoils the paper pulp. Keep only the dry part.",
                    "الزيت يفسد عجينة الورق. احتفظي بالجزء الجاف فقط."
                  )
                : L(
                    "Keep hazardous items intact and use specialist collection.",
                    "اتركي القطع الخطرة سليمة واختاري الجمع المتخصص."
                  );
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
  if (s.phase === "interlock")
    card(
      L("Safety lock", "قفل الأمان"),
      L("Route blocked", "المسار مغلق"),
      target(s) === 5
        ? L(
            "Batteries and electronics must go to Isolate. The machine stopped before the item reached the crusher.",
            "البطاريات والإلكترونيات تحتاج إلى العزل. توقفت الآلة قبل وصول القطعة إلى الكسارة."
          )
        : L(
            "Reserve Isolate for batteries and electronics. Scan this item to find its material.",
            "العزل للبطاريات والإلكترونيات. افحصي القطعة لمعرفة مادتها."
          ),
      [[L("Try again", "حاولي مجدداً"), backToSort, "gold"]],
      item(s)
    );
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
function review() {
  const id = s.missed.at(-1);
  card(
    L("Removed from this load", "استُبعدت من الدفعة"),
    pair(materials[id], 1) + " · " + pair(streams[materials[id][0]]),
    pair(materials[id], 3),
    [
      [
        L("Continue", "متابعة"),
        () => {
          close();
          s.phase = next(s);
          transition();
        },
        "gold",
      ],
    ],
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
function result() {
  const win = s.phase === "won",
    n = stars(s);
  if (win && !s.practice && n > best())
    try {
      localStorage.setItem(stampKey, String(n));
    } catch {}
  const trophy = win
    ? good(5) +
      '<div class="medal" dir="ltr">' +
      "★".repeat(n) +
      "☆".repeat(3 - n) +
      "</div>"
    : "";
  const label = win
    ? s.practice
      ? L("Practice complete", "اكتمل التدريب")
      : L("Sharjah stamp earned", "حصلتِ على ختم الشارقة")
    : L("Shift report", "تقرير الوردية");
  const tally = L(
    "Recovered " +
      recovered(s) +
      " of 15 items · " +
      s.counts[5] +
      " of 2 hazards isolated.",
    "استرددتِ " +
      recovered(s) +
      " من ١٥ قطعة · تم عزل " +
      s.counts[5] +
      " من ٢."
  );
  const text = win
    ? pair(products[s.product], 2) +
      "<br><br>" +
      tally +
      "<br>" +
      L(
        "Stars for completing the shift, recovering all 15, and making every safety and processing choice correctly.",
        "نجوم لإتمام الوردية واسترداد كل القطع وصحة قرارات السلامة والمعالجة."
      )
    : tally +
      "<br>" +
      L(
        "Recover at least 12 and isolate both hazards. Scan whenever you need a clue.",
        "استردّي ١٢ قطعة على الأقل واعزلي الخطرين. استخدمي الفحص للمساعدة."
      );
  const title = win
    ? L(
        products[s.product][0] + " created!",
        "أتممتِ إنتاج " + products[s.product][1] + "!"
      )
    : s.phase === "expired"
      ? L("Time’s up", "انتهى الوقت")
      : L("Below the target", "لم يتحقق الهدف");
  card(
    label,
    title,
    text,
    [
      [L("Play again", "العبي مجدداً"), () => start(s.practice), "gold"],
      [L("Briefing", "التعليمات"), home],
    ],
    null,
    trophy,
    false,
    true
  );
}
function processLoad() {
  const i = s.product;
  const choices = shuffle([i, (i + 1) % 5, (i + 3) % 5]);
  card(
    L("Final task · Resource recovery", "المهمة الأخيرة · استرداد الموارد"),
    L("Give it a second life", "امنحيها حياة جديدة"),
    L(
      "What can the plant make from the " +
        s.counts[i] +
        " items in the " +
        streams[i][0] +
        " bin?",
      "ماذا يمكن إنتاجه من المواد في حاوية «" + streams[i][1] + "»؟"
    ),
    choices.map(v => [
      good(v) + pair(products[v]),
      () => {
        if (v !== i) {
          s.slips++;
          sound("warn");
          panel.querySelector(".hint").textContent = pair(products[i], 2);
          return;
        }
        panel.style.setProperty("--progress", 0);
        s.phase = "press";
        s.stage = 0;
        sound("ok");
        card(
          L("Processing line", "خط المعالجة"),
          pair(products[i]),
          L(
            "Hold the button to run the recovery cycle. Release to stop and resume.",
            "اضغطي باستمرار لتشغيل دورة المعالجة. يمكنكِ التوقف ثم المتابعة."
          ),
          [[L("Hold to process", "اضغطي للمعالجة"), null, "gold"]],
          null,
          '<div class="product">' + icon(i) + icon("arrow") + good(i) + "</div>"
        );
        const b = panel.querySelector("button");
        b.id = "press";
        panel.querySelector(".product").classList.add("processing");
        b.onpointerdown = e => {
          if (e.button !== 0 || !e.isPrimary) return;
          b.setPointerCapture(e.pointerId);
          hold = true;
        };
        // Suppress the compatibility click when releasing over the next dialog.
        b.addEventListener("touchend", e => e.preventDefault(), {
          passive: false,
        });
        b.onpointerup =
          b.onpointercancel =
          b.onlostpointercapture =
          b.onblur =
            () => (hold = false);
        b.onkeydown = e => {
          if ([" ", "Enter"].includes(e.key)) {
            e.preventDefault();
            hold = true;
          }
        };
        b.onkeyup = () => (hold = false);
      },
    ]),
    null,
    '<div class="product">' + icon(i) + "</div>",
    true
  );
}
function transition() {
  s.stage = 0;
  refresh();
  if (s.phase === "report") clue();
  if (s.phase === "review") review();
  if (s.phase === "process") processLoad();
  if (["expired", "short", "won"].includes(s.phase)) result();
}
panel.oncancel = e => {
  e.preventDefault();
  if (paused) resume();
  else if (["report", "interlock"].includes(s.phase)) backToSort();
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
    } else if (s.phase === "press" && s.stage >= 1 && !hold) {
      finish(s);
      sound("ok");
      transition();
    } else if (s.phase === "press" && hold) {
      s.stage = Math.min(1, s.stage + Math.min(dt, 0.12) / 1.9);
      panel.style.setProperty("--progress", s.stage);
      $("press").textContent =
        L("Processing ", "المعالجة ") + Math.floor(s.stage * 100) + "%";
      if (s.stage === 1)
        $("press").textContent = L(
          "Complete · Release to finish",
          "اكتملت المعالجة · ارفعي إصبعك للإنهاء"
        );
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
      if (s.stage >= 1) {
        if (s.phase === "feed") s.phase = "ready";
        else if (s.phase === "scan") s.phase = "report";
        else {
          if (s.phase === "lift") sound("drop");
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
$("practice").disabled = true;
$("sprites")
  .decode()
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
