import { createWorld } from "./world.js";
const $ = id => document.getElementById(id);
let ar = false,
  stage = "intro",
  pick = -1,
  water = false;
const seen = new Set();
const t = (en, arabic) => (ar ? arabic : en);
const paths = {
  arrow: "M4 12H20M13 5l7 7-7 7",
  home: "M3 10l9-8 9 8v11h-6v-8H9v8H3Z",
  rain: "M6 14a4.5 4.5 0 0 1 0-9 6 6 0 0 1 11 2 4 4 0 0 1 1 8M9 13l-2 4m7-4-2 4m5 0-2 4M10 20l-.5 1",
  back: "M20 12H4m7 7-7-7 7-7",
  redo: "M3 4v6h6M4 9a9 9 0 1 1 0 7",
  check: "M4 13l5 5L20 6",
  leaf: "M4 21L17 8M7 18C-2 6 14 6 20 3C21 16 17 21 7 18Z",
  sun: "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0",
  bus: "M5 18h14V6Q19 3 16 3H8Q5 3 5 6ZM5 12h14M7 18v3m10-3v3M8 15h1M15 15h1",
  west: "M7 4 3 8l4 4M3 8h12a6 6 0 1 1 0 12h-4",
  east: "M17 4l4 4-4 4m4-4H9a6 6 0 0 0 0 12h4",
  centre: "M9 3H4v5m11-5h5v5M4 16v5h5m11-5v5h-5M7 12l5-4 5 4-5 4Z",
  wider: "M5 12h14",
  plus: "M5 12h14M12 5v14",
};
const icon = name =>
  '<svg class="' +
  (name === "back" ? "arrow back" : name) +
  '" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[name] +
  '"/></svg>';
const sites = [
  [0.55, 0.566],
  [0.265, 0.615],
  [0.792, 0.38],
];
const tour = [
  [0.36, 0.238],
  [0.492, 0.44],
  [0.755, 0.497],
];
function title(el, txt) {
  el.title = txt;
  el.setAttribute("aria-label", txt);
}
function button(txt, fn, symbol, primary = false) {
  const b = document.createElement("button");
  b.innerHTML = txt + icon(symbol);
  if (primary) b.className = "gold";
  b.onclick = fn;
  $("actions").append(b);
}
function go(s) {
  stage = s;
  pick = -1;
  water = false;
  seen.clear();
  draw();
  window.scrollTo(0, 0);
  $(s === "intro" ? "heading" : "question").focus({ preventScroll: true });
}
function mark(i) {
  const recenter = stage === "plan" && $("pin" + i)?.classList.contains("far");
  pick = i;
  if (stage === "walk") seen.add(i);
  if (stage === "plan" && i === 0) water = true;
  draw(recenter);
  $("pin" + i).focus({ preventScroll: true });
}
function showWater() {
  water = !water;
  draw();
}
let world = null,
  unavailable = false;
function restore() {
  unavailable = true;
  $("bay").hidden = $("camera").hidden = true;
  $("scene").classList.remove("live");
  draw();
}
function mapView(recenter) {
  const plan = stage === "plan" || stage === "built";
  if (plan && !world && !unavailable) {
    try {
      world = createWorld($("scene"), $("bay"), mark, restore);
    } catch (error) {
      console.warn("Using the illustrated map", error);
      unavailable = true;
    }
  }
  const live = plan && !unavailable;
  $("bay").hidden = $("camera").hidden = !live;
  $("scene").classList.toggle("live", live);
  if (live) {
    title(
      $("bay"),
      t(
        "Drag to orbit. Scroll or pinch to zoom. Press 0 to reset.",
        "اسحبي لتدوير المشهد. قرّبي بإصبعين. اضغطي 0 للعودة."
      )
    );
    title($("camera"), t("Camera", "الكاميرا"));
    for (const [id, txt] of [
      ["west", t("Rotate left", "دوران لليسار")],
      ["east", t("Rotate right", "دوران لليمين")],
      ["wider", t("Zoom out", "تصغير")],
      ["closer", t("Zoom in", "تكبير")],
      ["centre", t("Reset view", "إعادة المنظور")],
    ]) {
      title($(id), txt);
      $(id).innerHTML = icon(id === "closer" ? "plus" : id);
    }
  }
  if (world && !unavailable) world(stage, pick, water, recenter);
}
function draw(recenter = false) {
  const root = document.documentElement;
  root.dir = ar ? "rtl" : "ltr";
  root.lang = ar ? "ar" : "en";
  const intro = stage === "intro",
    walk = stage === "walk",
    built = stage === "built",
    plan = stage === "plan";
  $("town").className = stage;
  $("start").hidden = !intro;
  $("board").hidden = intro;
  $("home").hidden = intro;
  $("heading").lang = root.lang;
  $("lang").textContent = ar ? "EN" : "عربي";
  $("lang").lang = ar ? "en" : "ar";
  title($("lang"), ar ? "English" : "العربية");
  $("home").innerHTML = icon("home");
  title($("home"), t("Start over", "العودة إلى البداية"));
  $("brand").textContent = intro
    ? t("Tomorrow’s Earth", "أرض الغد")
    : t("Fujairah 2050", "الفجيرة 2050");
  $("chapter").textContent = intro
    ? t("07 / Seven Emirates", "٠٧ / الإمارات السبع")
    : t("01 / Design your city", "٠١ / صمّمي مدينتك");
  $("place").textContent = t("Fujairah", "الفجيرة");
  $("kicker").textContent = t("Build Tomorrow", "ابني مدينة الغد");
  $("brief").textContent = t(
    "You’re Noora, the city planner. A new neighbourhood needs a school. Can you put it close to families and keep the wadi clear?",
    "أنتِ نورة، مخطِّطة المدينة. يحتاج الحيّ الجديد إلى مدرسة. هل يمكنكِ اختيار موقع قريب من الأسر مع إبقاء مجرى الوادي مفتوحاً؟"
  );
  $("go").innerHTML =
    t("Choose a school site", "اختاري موقع المدرسة") + icon("arrow");
  $("fiction").textContent = t(
    "A fictional neighbourhood on the Gulf of Oman",
    "حيّ خيالي على ساحل خليج عُمان"
  );
  if (intro) {
    mapView();
    return;
  }
  $("actions").replaceChildren();
  $("pins").replaceChildren();
  $("flow").classList.toggle("on", water && plan);
  const choices = [
    [
      t("Wadi bed", "مجرى الوادي"),
      t("Keep this channel open", "اتركي مجرى الوادي مفتوحاً"),
      t(
        "This dry channel can fill quickly when rain falls in the mountains. A school here would block the flow. Try another site.",
        "قد يمتلئ هذا المجرى الجاف بسرعة عندما تهطل الأمطار على الجبال. ستعيق المدرسة تدفّق المياه هنا. جرّبي موقعاً آخر."
      ),
    ],
    [
      t("Neighbourhood terrace", "الأرض المرتفعة في الحيّ"),
      t("Close to home, above the wadi", "قرب المنازل وفوق مجرى الوادي"),
      t(
        "Families can walk here or take the bus. The raised lot leaves the wadi and beach open.",
        "يمكن للأسر الوصول سيراً أو بالحافلة. يترك هذا الموقع المرتفع مجرى الوادي والشاطئ مفتوحين."
      ),
    ],
    [
      t("Beachfront", "الشاطئ"),
      t("Leave room for the shore", "اتركي مساحة للشاطئ"),
      t(
        "This strip of sand is a protected beach in our plan. Building here would take away coastal habitat. Look near the bus stop.",
        "هذا الشريط الرملي شاطئ محميّ في مخططنا. سيؤدي البناء هنا إلى فقدان موائل ساحلية. ابحثي قرب موقف الحافلة."
      ),
    ],
  ];
  const details = [
    [
      t("Solar roof", "ألواح شمسية"),
      t("Power from the roof", "طاقة من السطح"),
      t(
        "The panels turn sunlight into electricity for classrooms during the school day.",
        "تحوّل الألواح ضوء الشمس إلى كهرباء للفصول خلال اليوم الدراسي."
      ),
    ],
    [
      t("Shaded courtyard", "الفناء المظلّل"),
      t("A cooler walk to class", "طريق مظلّل إلى الصف"),
      t(
        "Screens and trees shade the courtyard. The screens let daylight in while keeping direct sun off the windows.",
        "تظلّل الأشجار والمشربيات الفناء. تسمح المشربيات بدخول ضوء النهار وتحجب أشعة الشمس المباشرة عن النوافذ."
      ),
    ],
    [
      t("Electric bus", "الحافلة الكهربائية"),
      t("One bus, fewer cars", "حافلة واحدة وسيارات أقل"),
      t(
        "A shared electric bus can replace many car trips. Its shaded stop is just outside the school gate.",
        "يمكن لحافلة كهربائية واحدة أن تقلّل عدد رحلات السيارات. وموقفها المظلّل أمام بوابة المدرسة مباشرةً."
      ),
    ],
  ];
  for (let i = 0; i < 3; i++) {
    $("area" + i).classList.toggle("on", plan && pick === i);
    if (!walk && !plan) continue;
    const b = document.createElement("button"),
      [x, y] = (walk ? tour : sites)[i];
    b.id = "pin" + i;
    b.className =
      "pin" +
      (plan && i === 1 ? " good" : "") +
      (walk && seen.has(i) ? " seen" : "");
    b.style.left = x * 100 + "%";
    b.style.top = y * 100 + "%";
    const code = t("ABC"[i], "أبج"[i]);
    b.innerHTML = walk ? icon(seen.has(i) ? "check" : "plus") : code;
    title(b, walk ? details[i][0] : code + " · " + choices[i][0]);
    b.setAttribute("aria-pressed", String(pick === i));
    b.onclick = () => mark(i);
    $("pins").append(b);
  }
  let label, q, h;
  if (plan) {
    label = t("Site survey", "دراسة الموقع");
    q = t("Where should the school go?", "أين نبني المدرسة؟");
    h = water
      ? t(
          "Follow the blue line from the mountains to the sea. Keep that route open and look for a site near homes.",
          "تتبّعي الخط الأزرق من الجبال إلى البحر. اتركي المسار مفتوحاً وابحثي عن موقع قريب من المنازل."
        )
      : t(
          "Inspect A, B or C. Find a site near homes and a bus stop. Keep the wadi and beach clear.",
          "اضغطي على أ أو ب أو ج لفحص الموقع. ابحثي عن منازل وموقف حافلة قريبَين. حافظي على مجرى الوادي والشاطئ."
        );
    if (pick >= 0) {
      label =
        t("Site ", "الموقع ") +
        t("ABC"[pick], "أبج"[pick]) +
        "  /  " +
        choices[pick][0];
      [, q, h] = choices[pick];
    }
    button(
      water
        ? t("Hide rain path", "إخفاء مسار السيل")
        : t("Trace the rain", "تتبّعي مسار السيل"),
      () => {
        showWater();
        $("actions").firstChild.focus({ preventScroll: true });
      },
      "rain",
      pick !== 1
    );
    $("actions").firstChild.setAttribute("aria-pressed", String(water));
    if (pick === 1)
      button(
        t("Build the school", "ابني المدرسة"),
        () => go("built"),
        "arrow",
        true
      );
  }
  if (built) {
    label = t("Site B  /  School built", "الموقع ب  /  اكتمل البناء");
    q = t("The school is ready", "المدرسة جاهزة");
    h = t(
      "The bus stops at the gate. Rainwater can still flow from the mountains to the sea.",
      "تتوقف الحافلة عند البوابة. ويمكن لمياه الأمطار مواصلة تدفّقها من الجبال إلى البحر."
    );
    button(t("Replan", "إعادة التخطيط"), () => go("plan"), "redo");
    button(
      t("Visit the school", "زوري المدرسة"),
      () => go("walk"),
      "arrow",
      true
    );
  }
  if (walk) {
    const done = seen.size === 3;
    label =
      t("School visit", "زيارة المدرسة") +
      "  /  " +
      t(seen.size + " of 3", "٠١٢٣"[seen.size] + " من ٣");
    q = t("What makes this school work?", "ما الذي يميّز هذه المدرسة؟");
    h = t(
      "Tap the three markers to explore how the school uses sunlight, shade and shared transport.",
      "اضغطي على العلامات الثلاث لاستكشاف دور الشمس والظل والنقل المشترك."
    );
    if (pick >= 0) [, q, h] = details[pick];
    if (done)
      button(t("Finish visit", "أنهي الزيارة"), () => go("end"), "check", true);
    else
      button(t("Back to map", "العودة إلى الخريطة"), () => go("built"), "back");
  }
  if (stage === "end") {
    label = t("Design complete  /  School", "اكتمل التصميم  /  المدرسة");
    q = t("A school within reach", "مدرسة قريبة من الجميع");
    h = t(
      "You kept the wadi open, protected the beach and gave families a short trip to school. What would you change on your own route to school?",
      "حافظتِ على مجرى الوادي والشاطئ وقرّبتِ المدرسة من الأسر. ما الذي تودّين تغييره في طريقكِ إلى المدرسة؟"
    );
    button(t("Plan again", "خطّطي مجدداً"), () => go("plan"), "redo", true);
  }
  const tags =
    walk || stage === "end"
      ? [
          [t("Solar", "الشمس"), "sun"],
          [t("Shade", "الظل"), "leaf"],
          [t("Bus", "الحافلة"), "bus"],
        ]
      : [
          [t("Homes", "المنازل"), "home"],
          [t("Bus stop", "الموقف"), "bus"],
          [t("Open wadi", "مجرى مفتوح"), "rain"],
        ];
  $("features").innerHTML = tags
    .map(([name, symbol], i) => {
      const yes =
        built ||
        stage === "end" ||
        (walk && seen.has(i)) ||
        (plan && pick === 1);
      return (
        '<span class="' +
        (yes ? "yes" : "") +
        '">' +
        icon(yes ? "check" : symbol) +
        name +
        "</span>"
      );
    })
    .join("");
  $("kind").textContent = label;
  $("question").textContent = q;
  $("hint").textContent = h;
  mapView(recenter);
  if (plan && pick < 0 && !unavailable)
    $("kind").textContent = t(
      "3D survey  /  Drag to rotate",
      "استكشاف ثلاثي الأبعاد  /  اسحبي للتدوير"
    );
}
$("go").onclick = () => go("plan");
$("home").onclick = () => go("intro");
$("lang").onclick = () => {
  ar = !ar;
  draw();
};
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape" && stage !== "intro") go("intro");
  const i = "123".indexOf(e.key);
  if (i >= 0 && (stage === "plan" || stage === "walk")) mark(i);
});
draw();
