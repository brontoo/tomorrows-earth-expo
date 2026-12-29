"use strict";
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
let ar = false,
  scene = "menu",
  muted = false,
  tool = 0,
  stage = 0,
  advice = "",
  warned = false;
const tr = (e, a) => (ar ? a : e),
  txt = (id, en, arabic) => ($(id).textContent = tr(en, arabic));
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const scenes = ["menu", "overview", "cinema", "case", "end"];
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
  txt("region", "Ras Al Khaimah", "رأس الخيمة");
  $("chapter").textContent = {
    menu: tr("06  /  Hajar Mountains", "٠٦  /  جبال الحجر"),
    overview: tr("Drone camera", "كاميرا المسيّرة"),
    case: tr("Rescue equipment", "معدات الإنقاذ"),
    cinema: tr("Wadi camera  /  Simulation", "كاميرا الوادي  /  محاكاة"),
    end: tr("Field report", "التقرير الميداني"),
  }[scene];
  for (const key of scenes) $(key).hidden = scene !== key;
  if (scene === "menu") {
    txt(
      "ridgeline",
      "Jebel Jais  /  Mountain rescue",
      "جبل جيس  /  الإنقاذ الجبلي"
    );
    $("title").innerHTML = tr(
      "Before <span>the Flood</span>",
      "قبل <span>السيل</span>"
    );
    txt(
      "brief",
      "You’re Noora, a mountain rescue officer. A storm is building above a dry valley. Can you warn the campers in time?",
      "أنتِ نورة، مسؤولة الإنقاذ الجبلي. تتجمّع سحب العاصفة فوق وادٍ جاف. هل يمكنكِ تحذير المخيّمين في الوقت المناسب؟"
    );
    $("start").innerHTML =
      tr("Inspect the valley", "استكشفي الوادي") + icon("arrow");
    $("quick").innerHTML = icon("play") + tr("Watch the flood", "شاهدي السيل");
    $("kit").innerHTML = icon("pack") + tr("Noora’s field kit", "معدات نورة");
    txt("fiction", "Fictional rescue simulation", "محاكاة لعملية إنقاذ خيالية");
  } else if (scene === "overview") survey();
  else if (scene === "case") kit();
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
    $("again").innerHTML =
      icon(warned ? "restart" : "scan") +
      (warned
        ? tr("Try again", "أعيدي التجربة")
        : tr("Inspect the valley", "استكشفي الوادي"));
    $("review").innerHTML = icon("play") + tr("Replay flood", "أعيدي المشاهدة");
  }
}
function show(next) {
  if (scene === "cinema") film.pause();
  scene = next;
  render();
  window.scrollTo(0, 0);
  if (!motion.matches)
    $(next).animate([{ opacity: 0.1 }, { opacity: 1 }], {
      duration: 480,
      easing: "ease-out",
    });
  const target = {
    menu: "start",
    case: "itemName",
    overview: "instruction",
    cinema: "play",
    end: "result",
  }[scene];
  $(target).tabIndex = $(target).tagName === "BUTTON" ? 0 : -1;
  $(target).focus({ preventScroll: true });
}
function start() {
  stage = 0;
  warned = false;
  advice = "";
  show("overview");
}
function tapTone(f) {
  if (muted) return;
  try {
    const ctx = (tapTone.ctx ??= new AudioContext());
    if (ctx.state === "suspended") ctx.resume();
    const o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime;
    o.frequency.value = f;
    v.gain.setValueAtTime(0.00001, t);
    v.gain.exponentialRampToValueAtTime(0.075, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.00001, t + 0.23);
    o.connect(v);
    v.connect(ctx.destination);
    o.start();
    o.stop(t + 0.24);
  } catch {}
}
const points = [
  [37, 18],
  [44.6, 46],
  [68, 68],
  [17, 25],
];
function survey() {
  const names = [
    tr("Rain over the peaks", "المطر فوق القمم"),
    tr("Dry channel", "المجرى الجاف"),
    tr("Tents on the valley floor", "الخيام في قاع الوادي"),
    tr("Mountain road", "الطريق الجبلي"),
  ];
  const question = [
    tr("Where is it raining?", "أين يهطل المطر؟"),
    tr("Which path will the water follow?", "أيّ مسار ستسلكه المياه؟"),
    tr("Who is in the flood’s path?", "من يواجه خطر السيل؟"),
    tr(
      "The camp is dry. When should you warn them?",
      "المخيّم جافّ. متى تحذّرين المخيّمين؟"
    ),
  ];
  const hint = [
    tr(
      "Tap the marker under the dark rain clouds.",
      "اضغطي العلامة تحت السحب الممطرة الداكنة."
    ),
    tr(
      "Rain is falling upstream. Tap the winding gravel channel below.",
      "يهطل المطر في أعالي الجبال. اختاري مجرى الحصى المتعرّج أسفل الجبل."
    ),
    tr(
      "Water gathers in the wadi. Find the campers near its edge.",
      "تتجمّع المياه في الوادي. ابحثي عن المخيّمين بالقرب من حافّته."
    ),
    tr(
      "The tents are on low ground beside the wadi.",
      "تقع الخيام في أرض منخفضة بجانب الوادي."
    ),
  ];
  const wrong = [
    tr(
      "Look for a grey curtain falling from the clouds in the distance.",
      "ابحثي عن ستار رمادي يهبط من السحب البعيدة."
    ),
    tr(
      "Look lower. Water collects in the pale, stony channel between the slopes.",
      "انظري إلى الأسفل. تتجمّع المياه في المجرى الحجري الفاتح بين المنحدرات."
    ),
    tr(
      "Look for orange tents on the valley floor.",
      "ابحثي عن الخيام البرتقالية في قاع الوادي."
    ),
    tr(
      "Waiting for local rain could be too late. Water is already coming downhill.",
      "قد يكون انتظار المطر في المخيّم خطراً. المياه تتدفّق بالفعل من الجبال."
    ),
  ];
  $("valley").alt = tr(
    "A dry valley with distant rain, a hillside road and tents beside a gravel channel.",
    "وادٍ جافّ، ومطر بعيد، وطريق جبلي، وخيام بجوار مجرى حصوي."
  );
  $("markers").replaceChildren();
  if (stage < 3)
    points.forEach(([x, y], i) => {
      const b = document.createElement("button");
      b.className = "spot";
      b.id = "point" + i;
      b.style.left = x + "%";
      b.style.top = y + "%";
      b.disabled = i < stage;
      label(b, names[i]);
      b.innerHTML = "<span>" + icon(b.disabled ? "check" : "scan") + "</span>";
      b.onclick = () => select(i);
      $("markers").append(b);
    });
  const msg = $("instruction");
  msg.innerHTML =
    '<div id="meter"><small>' +
    tr("Clues", "الأدلّة") +
    ' <bdi dir="ltr">' +
    stage +
    " / 3</bdi></small>" +
    [0, 1, 2]
      .map(i => '<i class="' + (i < stage ? "hit" : "") + '"></i>')
      .join("") +
    "</div><h2>" +
    question[stage] +
    '</h2><p class="' +
    (advice ? "hint" : "") +
    '">' +
    (advice ? wrong[stage] : hint[stage]) +
    "</p>";
  if (stage === 3) {
    msg.insertAdjacentHTML(
      "beforeend",
      '<div class="actions"><button id="alertCamp" class="gold">' +
        icon("radio") +
        tr("Warn them now", "حذّريهم الآن") +
        '</button><button id="delay">' +
        tr("Wait for rain at camp", "انتظري المطر في المخيّم") +
        "</button></div>"
    );
    $("delay").onclick = () => select(-1);
    $("alertCamp").onclick = () => {
      warned = true;
      tapTone(910);
      watch();
    };
  }
}
function select(i) {
  if (stage === i && stage < 3) {
    tapTone(750);
    advice = "";
    stage++;
  } else {
    advice = "retry";
    tapTone(270);
  }
  survey();
  $("instruction").focus({ preventScroll: true });
}
$("view").onclick = e => {
  if (e.target.closest("button") || stage >= 3) return;
  const rect = $("view").getBoundingClientRect(),
    x = (100 * (e.clientX - rect.x)) / rect.width,
    y = (100 * (e.clientY - rect.y)) / rect.height;
  if (stage === 0 && x > 23 && x < 52 && y < 27) select(0);
  else if (stage === 1 && x > 24 && x < 51 && y > 30 && y < 74) select(1);
  else if (stage === 2 && x > 59 && x < 78 && y > 56 && y < 78) select(2);
  else select(-1);
};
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
  film.volume = 0.61;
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
            "Warning sent. The team is directing campers to high ground.",
            "أُرسل التحذير. يُرشد الفريق المخيّمين إلى مكان مرتفع."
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
  warned = false;
  watch();
};
$("review").onclick = watch;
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
  if (e.key === "Escape") show("menu");
  if (e.key.toLowerCase() === "m") $("sound").click();
  if (scene === "overview" && stage < 3 && ["1", "2", "3", "4"].includes(e.key))
    $("point" + (Number(e.key) - 1)).click();
});
render();
