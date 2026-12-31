import { screening } from "./tour.js";
import { leakGame } from "./leak.js";
import { createMix } from "./mix.js";
import { finale } from "./finale.js";
import { summer } from "./summer.js";
import {
  evaluate,
  limits,
  projects,
  deal,
  routes,
  compare,
  hint as findHint,
} from "./resources.js";
import { createWorld } from "./world.js";
const $ = id => document.getElementById(id);
new ResizeObserver(([entry]) => {
  $("scene").style.setProperty(
    "--sceneHalf",
    entry.contentRect.height / 2 + "px"
  );
}).observe($("scene"));
let ar = false,
  stage = "intro",
  pick = -1,
  water = false;
const seen = new Set();
const t = (en, arabic) => (ar ? arabic : en);
const paths = {
  play: "M6 4L20 12L6 20Z",
  pause: "M8 5H6V19H8ZM18 5H16V19H18Z",
  sound: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",
  quiet: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
  moon: "M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM17 3v6m-3-3h6",
  star: "M12 2l3.1 6.5L22 9.4l-5 5 1.1 7L12 18l-6.2 3.4 1.2-7-5-5 6.9-.9Z",
  book: "M12 6C8 4 5 4 2 5v14c4-1 6-1 10 1 4-2 6-2 10-1V5c-3-1-6-1-10 1v14",
  stall:
    "M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 14v6h14v-6M10 20v-5h4v5",
  budget: "M3 6h17v14H3zM4 6l13-4v4M20 11h-6v5h6",
  power: "M14 2 4 14h7l-1 8 10-12h-7Z",
  water: "M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Zm-4 13q0 3 3 3",
  close: "M5 5l14 14M5 19 19 5",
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
const thumbs = ["art/school.webp", "art/market.webp", "art/charging.webp"];
const sites = [
  [0.55, 0.566],
  [0.265, 0.615],
  [0.792, 0.38],
  [0.29, 0.826],
  [0.48, 0.27],
];
const designs = [0, 0, 0];
let order = deal();
const placement = [-1, -1, -1];
let project = -1,
  site = -1,
  job = null,
  returnTo = "built";
const count = () => placement.filter(s => s >= 0).length;
const code = i => t("ABCDE"[i], "أبجده"[i]);
const number = n => t(String(n), "٠١٢٣٤٥"[n]);
function fits(id, i) {
  return id === 0 ? i === 1 : i === 3 || i === 4;
}
function swapping(i) {
  return (
    project > 0 &&
    placement[project] >= 0 &&
    i >= 0 &&
    placement[3 - project] === i
  );
}
function permitted(i) {
  return (
    stage === "plan" &&
    fits(project, i) &&
    (!placement.includes(i) || placement[project] === i || swapping(i))
  );
}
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
  return b;
}
function go(s) {
  if (stage === "film") film.stop();
  if (s === "film") film.start();
  if (stage === "heat") hot.stop();
  if (stage === "leak") lab.clear();
  if (s === "leak") lab.begin(placement, designs);
  if (s === "intro" || s === "choose") lab.reset();
  if (s === "choose" || s === "intro") hot.reset();
  if (s === "intro") {
    placement.fill(-1);
    designs.fill(0);
    order = deal(order);
    project = site = -1;
    job = null;
    seen.clear();
  }
  if (s === "choose") {
    project = site = -1;
  }
  if (s === "walk") returnTo = stage;
  if (s === "results" && stage === "walk") prize.award(hot.summary());
  mix.enter(s, s === "results" && stage === "heat");
  stage = s;
  pick = -1;
  water = false;
  draw();
  if (s === "leak") $("leakLab").scrollTop = 0;
  if (s === "heat") $("summer").scrollTop = 0;
  if (s === "results") $("certificate").scrollTop = 0;
  window.scrollTo(0, 0);
  $(
    s === "film"
      ? "filmTitle"
      : s === "intro"
        ? "heading"
        : s === "mission"
          ? "goal"
          : s === "heat"
            ? "dayTitle"
            : s === "leak"
              ? "leakTitle"
              : s === "results"
                ? "stampTitle"
                : "question"
  ).focus({
    preventScroll: true,
  });
}
function choose(id) {
  project = id;
  site = placement[id];
  go(site < 0 ? "plan" : "built");
}
function finish() {
  if (stage !== "construct" || !job) return;
  if (swapping(site)) placement[3 - project] = placement[project];
  placement[project] = site;
  job = null;
  go("built");
}
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function build() {
  if (!permitted(pick)) return;
  site = pick;
  if (placement[project] === site) {
    go("built");
    return;
  }
  const task = (job = { progress: 0 });
  go("construct");
  if (motion.matches || unavailable) {
    finish();
    return;
  }
  let last;
  function advance(now) {
    if (task !== job) return;
    if (!document.hidden && last !== undefined)
      task.progress = Math.min(
        1,
        task.progress + Math.min(350, now - last) / 5100
      );
    last = now;
    if (task.progress === 1 || motion.matches) {
      finish();
      return;
    }
    progress();
    requestAnimationFrame(advance);
  }
  requestAnimationFrame(advance);
}
function progress() {
  const v = job.progress;
  const part =
    v < 0.22
      ? t("Laying foundations", "وضع الأساسات")
      : v < 0.72
        ? t("Building the structure", "تشييد الهيكل")
        : t("Installing solar panels", "تركيب الألواح الشمسية");
  if ($("hint").textContent !== part) $("hint").textContent = part;
  $("meter").value = v;
}
function replan() {
  site = -1;
  go("plan");
}
function mark(i) {
  const recenter = stage === "plan" && $("pin" + i)?.classList.contains("far");
  pick = i;
  if (stage === "walk") seen.add(i);
  if (stage === "plan") water = i === 0;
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
// Keep the confirmed plan intact until the student commits the new construction.
function visiblePlan() {
  if (!job) return placement;
  const next = placement.slice();
  if (swapping(site)) next[3 - project] = placement[project];
  next[project] = -1;
  return next;
}
function mapView(recenter) {
  const plan = !["walk", "intro", "mission"].includes(stage);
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
  $("bay").tabIndex = stage === "film" ? -1 : 0;
  if (stage === "film") {
    $("camera").hidden = true;
    film.show(live);
  }
  if (live) {
    title(
      $("bay"),
      t(
        "Drag to orbit. Scroll or pinch to zoom. Press 0 to reset.",
        "اسحبي لتدوير المشهد. قرّبي بإصبعين. اضغطي 0 للعودة."
      )
    );
    if (stage === "film")
      title($("bay"), t("Your completed city", "مدينتكِ بعد البناء"));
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
  if (world && !unavailable)
    world(
      stage,
      pick,
      water,
      recenter,
      visiblePlan(),
      project,
      site,
      permitted(pick),
      job,
      designs,
      stage === "film"
        ? { film: film.state }
        : stage === "heat"
          ? hot.snapshot()
          : stage === "leak"
            ? {
                moves: [false, false, false],
                hour: lab.done() ? 0 : 4,
                network: lab.state(),
              }
            : stage === "results"
              ? { ...hot.snapshot(), hour: 2 }
              : null
    );
}
function briefing() {
  const landscape = $("briefLandscape");
  if (!landscape.hasAttribute("src"))
    landscape.src = document.querySelector(".cover").src;
  $("role").textContent = t(
    "Your role  /  City planner",
    "دوركِ  /  مخطّطة المدينة"
  );
  $("goal").textContent = t(
    "Can you build a neighbourhood that stays cool and saves water?",
    "كيف تبنين حيّاً يخفّف الحرّ ويوفّر المياه؟"
  );
  $("reason").textContent = t(
    "It’s 2050. Families are moving to a new neighbourhood between Fujairah’s mountains and the sea. Cooling buildings takes electricity, and fresh water is limited. Three groups need your help.",
    "في عام ٢٠٥٠، تنتقل عائلات إلى حيّ جديد بين جبال الفجيرة والبحر. يحتاج تبريد المباني إلى الكهرباء، والمياه العذبة محدودة. ثلاث فئات تحتاج إلى مساعدتكِ."
  );
  $("needs").innerHTML = [
    [
      t("A school for students", "مدرسة للطلاب"),
      t(
        "Find a safe site near the bus stop. How could you cool classrooms with less power?",
        "اختاري موقعاً آمناً قرب موقف الحافلات. كيف تبرّدين الصفوف بكهرباء أقل؟"
      ),
    ],
    [
      t("A market for families", "سوق للعائلات"),
      t(
        "Keep food fresh and save water when washing produce. Can families walk there?",
        "حافظي على طزاجة الخضار ووفّري مياه الغسل. هل يمكن للعائلات الوصول سيراً؟"
      ),
    ],
    [
      t("Solar charging for drivers", "شحن شمسي للسائقين"),
      t(
        "Use sunlight to charge cars. Where can drivers stop without adding traffic near homes?",
        "استخدمي الشمس لشحن السيارات. أين يتوقّف السائقون دون زيادة الازدحام قرب المنازل؟"
      ),
    ],
  ]
    .map(
      ([title, text], i) =>
        '<article><img alt="" src="' +
        thumbs[i] +
        '"><div><h3>' +
        title +
        "</h3><p>" +
        text +
        "</p></div></article>"
    )
    .join("");
  $("target").textContent = t(
    "Build all three within four limits",
    "أنجزي المشاريع الثلاثة ضمن أربعة حدود"
  );
  $("caps").innerHTML = limits
    .map(
      (cap, i) =>
        '<span data-metric="' +
        i +
        '">' +
        icon(metricIcons[i]) +
        metricNames()[i] +
        " <b>" +
        format(cap) +
        "</b></span>"
    )
    .join("");
  $("instructions").textContent = t(
    "Choose a site and compare designs before you build. Leave the wadi clear for rain and the beach for nesting turtles. Then test your city in a summer heatwave. All limits use game points.",
    "اختاري موقعاً وقارني التصاميم قبل البناء. اتركي مجرى الوادي للسيول والشاطئ لتعشيش السلاحف. ثم اختبري مدينتكِ خلال موجة حرّ صيفية. تُقاس الحدود بنقاط اللعبة."
  );
  $("begin").innerHTML = t("Start planning", "ابدئي التخطيط") + icon("arrow");
}
function draw(recenter = false) {
  const root = document.documentElement;
  root.dir = ar ? "rtl" : "ltr";
  root.lang = ar ? "ar" : "en";
  const intro = stage === "intro",
    walk = stage === "walk",
    built = stage === "built",
    plan = stage === "plan";
  const heat = stage === "heat",
    results = stage === "results";
  const leak = stage === "leak";
  $("leakLab").hidden = !leak;
  const cinema = stage === "film";
  $("film").hidden = !cinema;
  $("town").className = cinema
    ? film.state.compare
      ? "heat cinema comparison"
      : "cinema watching"
    : leak
      ? "heat leak"
      : results
        ? "heat results"
        : stage;
  $("certificate").hidden = !results;
  $("rewards").hidden = !intro;
  if (intro) prize.menu();
  mix.label();
  $("summer").hidden = $("weather").hidden = !heat;
  document.querySelector(".panel").hidden = heat || results || leak || cinema;
  if (!heat) delete $("town").dataset.hour;
  $("start").hidden = !intro;
  const mission = stage === "mission";
  $("board").hidden = intro || mission;
  $("mission").hidden = !mission;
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
  $("chapter").textContent = mission
    ? t("Mission briefing", "موجز المهمة")
    : intro
      ? t("07 / Seven Emirates", "٠٧ / الإمارات السبع")
      : t(count() + " / 3 built", "اكتمل " + number(count()) + " من ٣");
  $("place").textContent = t("Fujairah", "الفجيرة");
  $("kicker").textContent = t("Build Tomorrow", "ابني مدينة الغد");
  $("brief").textContent = t(
    "Build a school, a market and a solar charging hub. Can you meet the city’s needs without exceeding its limits?",
    "مهمتكِ تخطيط حيّ ساحلي جديد يضمّ مدرسة وسوقاً ومحطة شحن بالطاقة الشمسية ضمن حدود الميزانية والموارد والانبعاثات."
  );
  $("go").innerHTML = t("See your mission", "اكتشفي مهمتكِ") + icon("arrow");
  $("fiction").textContent = t(
    "A fictional neighbourhood on the Gulf of Oman",
    "حيّ خيالي على ساحل خليج عُمان"
  );
  $("projects").hidden = !plan && !(stage === "choose" && count() === 3);
  $("limits").hidden = intro || walk || stage === "construct";
  if (mission) {
    $("limits").hidden = true;
    briefing();
    return;
  }
  if (intro) {
    mapView();
    return;
  }
  $("actions").replaceChildren();
  $("pins").replaceChildren();
  $("flow").classList.toggle("on", water && plan);
  const names = [
    t("School", "مدرسة"),
    t("Fresh market", "سوق الخضار"),
    t("Solar charging", "شحن شمسي"),
  ];
  const labels = [
    t("Wadi bed", "مجرى الوادي"),
    t("Bus stop", "موقف الحافلة"),
    t("Protected beach", "الشاطئ المحمي"),
    t("Homes", "المنازل"),
    t("Main road", "الطريق الرئيسي"),
  ];
  const outcome = [
    t(
      "Children can walk to school or take the bus. The wadi stays open.",
      "يمكن للأطفال المشي إلى المدرسة أو ركوب الحافلة. يبقى مجرى الوادي مفتوحاً."
    ),
    site === 3
      ? t(
          "Families can walk to the stalls. Delivery vans will share the residential street.",
          "يمكن للأسر المشي إلى السوق. ستستخدم شاحنات التوصيل شارع الحيّ أيضاً."
        )
      : t(
          "Trucks can unload by the main road. Families have a longer walk to the stalls.",
          "يمكن للشاحنات التفريغ قرب الطريق الرئيسي. ستمشي الأسر مسافة أطول إلى السوق."
        ),
    site === 3
      ? t(
          "Neighbours can charge close to home. Other drivers will enter their street.",
          "يمكن للسكان الشحن قرب منازلهم. سيدخل سائقون آخرون شارع الحيّ."
        )
      : t(
          "Drivers can charge by the main road without driving past the homes.",
          "يمكن للسائقين الشحن عند الطريق الرئيسي دون المرور بين المنازل."
        ),
  ];
  const study = [
    t(
      "Find the large plot near the school bus. Leave the wadi and beach open.",
      "ابحثي عن الأرض الواسعة قرب حافلة المدرسة. اتركي الوادي والشاطئ مفتوحين."
    ),
    t(
      "Tap a site. Should the market be closer to homes or easier for trucks to reach?",
      "اختاري موقعاً. هل تفضّلين سوقاً قرب المنازل أم يسهل وصول الشاحنات إليه؟"
    ),
    t(
      "Choose where to charge electric cars. Think about traffic near homes.",
      "اختاري موقعاً لشحن السيارات الكهربائية. فكّري في حركة السيارات قرب المنازل."
    ),
  ];
  const choices = [
    [
      t("Keep the wadi open", "اتركي مجرى الوادي مفتوحاً"),
      t(
        "Mountain rain rushes through here. A building would block the flow. Try higher ground.",
        "تجري سيول الجبال هنا. سيعيق البناء تدفق المياه. جرّبي أرضاً أعلى."
      ),
    ],
    project === 0
      ? [
          t("A short trip to school", "رحلة قصيرة إلى المدرسة"),
          t(
            "The bus stops at the gate. This raised plot fits classrooms and a shaded courtyard.",
            "تتوقف الحافلة عند البوابة. تتّسع الأرض المرتفعة للصفوف وفناء مظلّل."
          ),
        ]
      : [
          t("Reserved for the school", "أرض مخصّصة للمدرسة"),
          t(
            "Only this plot fits a school beside the bus stop. Look near the homes or main road.",
            "هذه الأرض وحدها تتّسع للمدرسة قرب الموقف. ابحثي قرب المنازل أو الطريق الرئيسي."
          ),
        ],
    [
      t("Protect the beach", "احمي الشاطئ"),
      t(
        "Sea turtles need undisturbed sand to nest. Move inland to leave this shore clear.",
        "تحتاج السلاحف البحرية إلى رمال هادئة للتعشيش. اختاري أرضاً أبعد عن الشاطئ."
      ),
    ],
    project === 0
      ? [
          t("Too narrow for a school", "الأرض ضيّقة للمدرسة"),
          t(
            "There is no room for the courtyard here. Find the bus stop.",
            "لا توجد مساحة للفناء هنا. ابحثي عن موقف الحافلة."
          ),
        ]
      : project === 1
        ? [
            t("Walk to the market", "سوق قريب سيراً"),
            t(
              "Shoppers can walk here, but delivery vans will use the street beside their homes.",
              "يمكن للمتسوقين المشي إلى هنا، لكن شاحنات التوصيل ستمرّ بجوار منازلهم."
            ),
          ]
        : [
            t("Charge near home", "الشحن قرب المنازل"),
            t(
              "Convenient for residents, but passing drivers will turn into the neighbourhood.",
              "يستفيد السكان من قرب المحطة، لكن السائقين العابرين سيدخلون الحيّ."
            ),
          ],
    project === 0
      ? [
          t("A busy road to cross", "طريق مزدحم للعبور"),
          t(
            "This plot is too small and traffic is heavy. Look for the school bus.",
            "الأرض صغيرة والطريق مزدحم. ابحثي عن حافلة المدرسة."
          ),
        ]
      : project === 1
        ? [
            t("Easy deliveries", "توصيل أسهل"),
            t(
              "Trucks can unload off the main road. Shoppers walk farther from home.",
              "يسهل وصول الشاحنات من الطريق الرئيسي. سيقطع المتسوقون مسافة أطول سيراً."
            ),
          ]
        : [
            t("Charge on the way", "الشحن على الطريق"),
            t(
              "Passing drivers can stop here. Residents travel farther, but their street stays quieter.",
              "يمكن للعابرين الشحن هنا. يقطع السكان مسافة أطول ويبقى شارعهم أهدأ."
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
  const choosing = stage === "choose",
    construct = stage === "construct",
    end = stage === "end";
  $("meter").hidden = !construct;
  $("projects").innerHTML =
    icon("back") +
    (choosing ? t("View city", "المدينة") : t("Projects", "المشاريع"));
  $("projects").onclick = () => go(choosing ? "end" : "choose");
  $("frame").classList.toggle("hasSchool", !walk && placement[0] === 1);
  for (let i = 0; i < 5; i++) {
    $("area" + i).classList.toggle("on", plan && i === pick);
  }
  for (let i = 0; i < (walk ? 3 : plan ? 5 : 0); i++) {
    const b = document.createElement("button"),
      [x, y] = (walk ? tour : sites)[i];
    const occupant = placement.indexOf(i);
    b.id = "pin" + i;
    b.className =
      "pin" +
      (plan && permitted(i) ? " good" : "") +
      (walk && seen.has(i) ? " seen" : "") +
      (plan && occupant >= 0 ? " occupied" : "");
    b.style.left = x * 100 + "%";
    b.style.top = y * 100 + "%";
    b.innerHTML = walk ? icon(seen.has(i) ? "check" : "plus") : code(i);
    title(
      b,
      walk
        ? details[i][0]
        : code(i) + " · " + (occupant >= 0 ? names[occupant] : labels[i])
    );
    b.setAttribute("aria-pressed", String(pick === i));
    b.onclick = () => mark(i);
    $("pins").append(b);
  }
  $("landmarks").replaceChildren();
  if (choosing || end || heat || results || leak)
    placement.forEach((slot, i) => {
      if (slot < 0) return;
      const tag = document.createElement("span");
      tag.className = "landmark";
      tag.dataset.slot = slot;
      tag.dataset.id = i;
      tag.dir = ar ? "rtl" : "ltr";
      tag.style.setProperty("--x", sites[slot][0] * 100 + "%");
      tag.style.setProperty("--y", (sites[slot][1] - 0.115) * 100 + "%");
      tag.innerHTML = icon(["book", "stall", "power"][i]) + names[i];
      $("landmarks").append(tag);
    });
  $("models").replaceChildren();
  if (!walk)
    visiblePlan().forEach((slot, i) => {
      if (slot < 0 || i === 0) return;
      const img = new Image();
      img.src = thumbs[i];
      img.alt = names[i];
      img.style.left = sites[slot][0] * 100 + "%";
      img.style.top = sites[slot][1] * 100 + "%";
      $("models").append(img);
    });
  if (cinema) {
    $("home").innerHTML = icon("back");
    title($("home"), t("Back to results", "العودة إلى النتائج"));
    $("limits").hidden = true;
    mapView();
    return;
  }
  if (leak) {
    $("limits").hidden = true;
    lab.show(names);
    mapView();
    return;
  }
  if (results) {
    $("watchCity").innerHTML =
      icon("play") + t("Tour your city", "جولة في مدينتكِ") + icon("arrow");
    $("bonusLeak").innerHTML =
      icon(lab.done() ? "check" : "water") +
      (lab.done()
        ? t("Leak repaired · Play again", "أُصلح التسرّب · العبي مجدداً")
        : t("Bonus · The Midnight Leak", "مهمة إضافية · تسرّب منتصف الليل")) +
      icon("arrow");
    $("limits").hidden = true;
    prize.show(hot.summary(), barMarkup(evaluate(placement, designs)));
    mapView();
    return;
  }
  if (heat) {
    $("limits").hidden = true;
    hot.show(placement, designs);
    mapView();
    return;
  }
  let label, q, h;
  if (choosing) {
    label = t("City plan", "مخطّط المدينة");
    q =
      count() === 0
        ? t("What will you build first?", "ماذا ستبنين أولاً؟")
        : count() === 3
          ? t("Review your city", "راجعي مدينتكِ")
          : t("What’s next?", "ما المشروع التالي؟");
    h =
      count() === 0
        ? t(
            "Pick a project, tap a site and compare designs. Keep all four bars within their limits.",
            "اختاري مشروعاً وموقعاً ثم قارني التصاميم. لا تتجاوزي الحدود الأربعة."
          )
        : count() === 3
          ? t(
              "Reopen the market or solar hub to try swapping their sites.",
              "افتحي السوق أو المحطة لتجربة تبديل موقعيهما."
            )
          : t(
              "Choose another project or revisit a finished one.",
              "اختاري مشروعاً جديداً أو راجعي مشروعاً مكتملاً."
            );
    for (let i = 0; i < 3; i++) {
      const b = document.createElement("button");
      b.id = "project" + i;
      b.className = "choice" + (placement[i] >= 0 ? " complete" : "");
      b.innerHTML =
        '<img src="' +
        thumbs[i] +
        '" alt=""><span>' +
        names[i] +
        "</span>" +
        icon(placement[i] < 0 ? "arrow" : "check");
      title(b, names[i] + (placement[i] >= 0 ? t(" · Built", " · مكتمل") : ""));
      b.onclick = () => choose(i);
      $("actions").append(b);
    }
  }
  if (plan) {
    label = names[project] + "  /  " + t("Site survey", "دراسة الموقع");
    q = [
      t("Where should the school go?", "أين نبني المدرسة؟"),
      t("Where should the market go?", "أين نبني السوق؟"),
      t("Where should drivers charge?", "أين نشحن السيارات؟"),
    ][project];
    h = water
      ? t(
          "Trace the blue path from the mountains to the sea. Keep it clear.",
          "تتبّعي المسار الأزرق من الجبال إلى البحر. اتركيه مفتوحاً."
        )
      : study[project];
    if (placement[project] >= 0 && project > 0) {
      h = t(
        "Tap the other site to compare locations. Your plan stays as it is until you confirm.",
        "اضغطي على الموقع الآخر للمقارنة. لن يتغيّر المخطط حتى تؤكّدي اختياركِ."
      );
    }
    if (pick >= 0) {
      const occupant = placement.indexOf(pick);
      label = names[project] + "  /  " + code(pick) + " · " + labels[pick];
      [q, h] = choices[pick];
      if (occupant === project) {
        q = t("Keep the current site?", "هل تُبقين على الموقع الحالي؟");
        h = t(
          "Your " +
            ["school", "market", "charging hub"][project] +
            " is here. Return to Projects to leave the plan unchanged.",
          "هذا هو الموقع الحالي. يمكنكِ العودة إلى المشاريع دون تغيير المخطط."
        );
      } else if (swapping(pick)) {
        q = t(
          "Swap the market and chargers?",
          "هل تبدّلين موقعَي السوق ومحطة الشحن؟"
        );
        h =
          (project === 1 ? pick : placement[project]) === 3
            ? t(
                "The market moves closer to homes. Drivers charge by the main road.",
                "ينتقل السوق إلى جوار المنازل والمحطة إلى الطريق الرئيسي."
              )
            : t(
                "Chargers move closer to homes. Trucks reach the market from the main road.",
                "تنتقل المحطة إلى جوار المنازل والسوق إلى الطريق الرئيسي."
              );
      } else if (occupant >= 0) {
        q = t("This plot is in use", "هذه الأرض مشغولة");
        h = t(
          names[occupant] +
            " is already here. Choose a free plot or reopen the project to move it.",
          "المشروع القائم هنا هو " +
            names[occupant] +
            ". اختاري موقعاً شاغراً أو عودي إلى المشاريع لتغيير الموقع."
        );
      }
    }
    const rain = button(
      water
        ? t("Hide rain path", "إخفاء المسار")
        : t("Trace the rain", "مسار السيل"),
      () => {
        showWater();
        $("rain").focus({ preventScroll: true });
      },
      "rain",
      !permitted(pick)
    );
    rain.id = "rain";
    rain.setAttribute("aria-pressed", String(water));
    if (permitted(pick))
      button(
        t("Compare designs", "قارني التصاميم"),
        () => openPlanner(true),
        "arrow",
        true
      ).id = "build";
  }
  if (construct) {
    label = t("Construction", "البناء") + "  /  " + code(site);
    q = names[project];
    h = "";
    $("meter").setAttribute("aria-label", label);
    button(t("Skip animation", "تخطّي الحركة"), finish, "arrow").id = "skip";
  }
  if (built) {
    label =
      t("Site ", "الموقع ") + code(site) + "  /  " + t("Complete", "مكتمل");
    q = [
      t("The school is ready", "المدرسة جاهزة"),
      t("The market is open", "افتُتح السوق"),
      t("The chargers are ready", "محطة الشحن جاهزة"),
    ][project];
    h = outcome[project];
    button(t("Replan", "راجعي الموقع"), replan, "redo").id = "replan";
    if (project === 0)
      button(t("Visit school", "زوري المدرسة"), () => go("walk"), "home").id =
        "visit";
    button(
      count() === 3
        ? t("View city", "شاهدي المدينة")
        : t("Next project", "المشروع التالي"),
      () => go(count() === 3 ? "end" : "choose"),
      "arrow",
      true
    ).id = "next";
  }
  if (walk) {
    label =
      t("School visit", "زيارة المدرسة") +
      "  /  " +
      number(seen.size) +
      " / " +
      number(3);
    q = t("What makes this school work?", "ما الذي يميّز هذه المدرسة؟");
    h = t(
      "Tap the three markers to explore sunlight, shade and shared transport.",
      "اضغطي على العلامات الثلاث لاستكشاف دور الشمس والظل والنقل المشترك."
    );
    if (pick >= 0) [, q, h] = details[pick];
    button(
      seen.size === 3
        ? t("Finish visit", "أنهي الزيارة")
        : t("Back to map", "العودة للخريطة"),
      () => go(returnTo),
      seen.size === 3 ? "check" : "back",
      true
    ).id = "back";
  }
  if (end) {
    h =
      placement[1] === 3
        ? t(
            "Families can walk to the market. Drivers charge by the main road. You kept the wadi and beach clear.",
            "تصل الأسر إلى السوق سيراً ويشحن السائقون سياراتهم على الطريق الرئيسي. حافظتِ على الوادي والشاطئ."
          )
        : t(
            "Residents charge near home. Trucks reach the market from the main road. You kept the wadi and beach clear.",
            "يشحن السكان سياراتهم قرب المنزل وتصل الشاحنات إلى السوق من الطريق الرئيسي. حافظتِ على الوادي والشاطئ."
          );
    button(t("Replay", "إعادة اللعب"), replay, "redo").id = "replay";
  }
  $("features").innerHTML = walk
    ? ["Solar", "Shade", "Bus"]
        .map(
          (name, i) =>
            '<span class="' +
            (seen.has(i) ? "yes" : "") +
            '">' +
            icon(seen.has(i) ? "check" : ["sun", "leaf", "bus"][i]) +
            t(name, ["الشمس", "الظل", "الحافلة"][i]) +
            "</span>"
        )
        .join("")
    : "";
  const report = evaluate(placement, designs);
  $("town").dataset.outcome = end
    ? report.success
      ? "balanced"
      : "revise"
    : "";
  if (end) {
    if (!report.success) {
      label = t("City review  /  3 built", "مراجعة المدينة  /  ٣ مشاريع");
      q = t("Your plan needs a change", "مخطّطكِ يحتاج إلى تعديل");
      h =
        excess(report) +
        t(
          " Compare designs to bring the totals down.",
          " قارني التصاميم لخفض الاستهلاك."
        );
      button(t("Projects", "المشاريع"), () => go("choose"), "back").id =
        "visit";
      button(
        t("Adjust designs", "عدّلي التصاميم"),
        () => openPlanner(false),
        "arrow",
        true
      ).id = "review";
    } else {
      label = t(
        "All four limits met  /  3 built",
        "ضمن الحدود الأربعة  /  ٣ مشاريع"
      );
      q = t("Your city is in balance", "مدينتكِ متوازنة");
      h += t(
        " Now test the power grid on a hot day.",
        " اختبري الآن شبكة الكهرباء في يوم حارّ."
      );
      button(
        t("Review projects", "راجعي المشاريع"),
        () => go("choose"),
        "arrow"
      ).id = "review";
      button(
        t("Heatwave test", "اختبار الحرّ"),
        () => go("heat"),
        "sun",
        true
      ).id = "heatTest";
    }
  }
  if (built) {
    label = code(site) + " · " + designText(project, designs[project])[0];
    if (!report.ok)
      h =
        excess(report) +
        t(
          " Tap the bars to adjust your plan.",
          " اضغطي على المؤشرات لتعديل المخطط."
        );
    if (report.complete && !report.ok)
      $("next").innerHTML = t("Check plan", "راجعي المخطط") + icon("arrow");
  }
  if (!walk && !construct) {
    const preview = permitted(pick);
    const totals = preview ? evaluate(proposed(), designs) : report;
    $("limits").innerHTML =
      barMarkup(totals) +
      (preview
        ? '<span class="forecast">' + t("Preview", "تقدير") + "</span>"
        : "");
    title(
      $("limits"),
      (preview ? t("Preview", "تقدير") : t("City totals", "إجمالي المدينة")) +
        " · " +
        summary(totals) +
        t(". Review designs", ". مراجعة التصاميم")
    );
    $("limits").onclick = () => openPlanner(preview);
  }
  $("kind").textContent = label;
  $("question").textContent = q;
  $("hint").textContent = h;
  if (construct) progress();
  mapView(recenter);
}
// A draft lives only while the comparison sheet is open. Site and design changes
// are applied together, including moves that swap both commercial projects.
let draft = null;
const format = n =>
  ar ? String(n).replace(/\d/g, c => "٠١٢٣٤٥٦٧٨٩"[c]) : String(n);
const metricIcons = ["budget", "power", "water", "leaf"];
const metricNames = () => [
  t("Budget", "الميزانية"),
  t("Power", "الكهرباء"),
  t("Water", "المياه"),
  t("Emissions", "الانبعاثات"),
];
const shortNames = () => [
  t("School", "المدرسة"),
  t("Market", "السوق"),
  t("Charging", "الشحن"),
];
function designText(id, variant) {
  return [
    [
      [
        t("Basic school", "مدرسة عادية"),
        t(
          "Lower cost. Classrooms use standard cooling and taps.",
          "تكلفة أقل مع تبريد وصنابير عادية."
        ),
      ],
      [
        t("Shaded classrooms", "صفوف مظلّلة"),
        t(
          "Extra window shades reduce the need for cooling.",
          "مظلّات إضافية للنوافذ تقلّل الحاجة إلى التبريد."
        ),
      ],
      [
        t("Water reuse", "إعادة استخدام المياه"),
        t(
          "Treat water from sinks to irrigate the courtyard.",
          "تُعالَج مياه المغاسل لريّ الفناء."
        ),
      ],
    ],
    [
      [
        t("Basic stalls", "أكشاك عادية"),
        t(
          "Low cost, with open coolers and hoses for cleaning.",
          "تكلفة أقل مع برّادات مفتوحة وخراطيم للتنظيف."
        ),
      ],
      [
        t("Efficient coolers", "برّادات موفّرة"),
        t(
          "Closed display cases keep cold air in. Low-flow taps save water.",
          "تحفظ الأبواب البرودة وتوفّر الصنابير المياه."
        ),
      ],
      [
        t("Smart washing", "غسل موفّر"),
        t(
          "Trigger sprays stop water between rinses.",
          "تتوقف مرشّات الغسل عند ترك المقبض."
        ),
      ],
    ],
    [
      [
        t("Basic charging", "شحن عادي"),
        t(
          "Cars also draw grid power when the sun is low.",
          "تستخدم السيارات كهرباء الشبكة عند ضعف ضوء الشمس."
        ),
      ],
      [
        t("Battery storage", "تخزين الطاقة"),
        t(
          "Store spare solar power for evening charging.",
          "تُخزّن الطاقة الشمسية الفائضة للشحن مساءً."
        ),
      ],
      [
        t("Dry cleaning", "تنظيف جاف"),
        t(
          "Brushes clean the panels without rinsing. Clean panels produce more power.",
          "تنظّف الفُرش الألواح دون شطف فتنتج طاقة أكثر."
        ),
      ],
    ],
  ][id][variant];
}
function proposed() {
  const slots = placement.slice();
  if (permitted(pick)) {
    if (swapping(pick)) slots[3 - project] = placement[project];
    slots[project] = pick;
  }
  return slots;
}
function summary(report) {
  return report.totals
    .map(
      (value, i) =>
        metricNames()[i] + " " + format(value) + " / " + format(limits[i])
    )
    .join(" · ");
}
function excess(report) {
  return (
    t("Over limit · ", "فوق الحدّ · ") +
    report.over
      .map((v, i) => (v ? metricNames()[i] + " +" + format(v) : ""))
      .filter(Boolean)
      .join(" · ") +
    "."
  );
}
function barMarkup(report) {
  return report.totals
    .map((value, i) => {
      const over = report.over[i] > 0;
      return (
        '<span data-metric="' +
        i +
        '" class="metric ' +
        (over ? "over" : "") +
        '">' +
        icon(metricIcons[i]) +
        '<span class="name">' +
        metricNames()[i] +
        '</span><b dir="ltr">' +
        (over ? "! " : "") +
        format(value) +
        "<small> / " +
        format(limits[i]) +
        '</small></b><span class="scale"><i style="width:' +
        Math.min(100, (value / limits[i]) * 100) +
        '%"></i></span></span>'
      );
    })
    .join("");
}
function openPlanner(preview) {
  const slots = preview ? proposed() : placement.slice();
  const report = evaluate(slots, designs);
  const hint = !report.ok ? findHint(slots, designs) : null;
  let active = preview
    ? project
    : hint
      ? hint[0]
      : stage === "built"
        ? project
        : slots.findIndex(s => s >= 0);
  draft = { slots, active, preview, values: designs.slice(), tip: null };
  renderPlanner();
  $("planner").showModal();
  document.querySelector(".sheetBody").scrollTop = 0;
  $("plannerTitle").focus({ preventScroll: true });
}
function guidance(id, i, result, paths) {
  const base = projects[id][0],
    metrics = projects[id][i];
  const power = format(base[1] - metrics[1]),
    water = format(base[2] - metrics[2]);
  const benefit = [
    t("Lowest cost", "أقل تكلفة"),
    t("Saves " + power + " power points", "توفير الكهرباء −" + power),
    t("Saves " + water + " water points", "توفير المياه −" + water),
  ][i];
  let label;
  if (!result.ok) label = excess(result);
  else if (result.complete)
    label = t("Meets all four limits", "ضمن الحدود الأربعة");
  else if (!paths)
    label = t("Another design must change", "يلزم تعديل تصميم آخر");
  else
    label =
      paths === 1
        ? t("1 way to finish", "طريقة واحدة لإكمال المخطّط")
        : paths === 2
          ? t("2 ways to finish", "طريقتان لإكمال المخطّط")
          : t(paths + " ways to finish", format(paths) + " طرق لإكمال المخطّط");
  return { benefit, label };
}
function renderPlanner() {
  const { slots, active, preview, values, tip } = draft;
  const report = evaluate(slots, values);
  const sheet = $("planner");
  sheet.classList.toggle("guide", active < 0);
  $("sheetLabel").textContent = preview
    ? t("Preview · Site ", "معاينة · الموقع ") + code(pick)
    : t("City plan", "مخطط المدينة");
  $("plannerTitle").textContent =
    active < 0
      ? t("Your four limits", "الحدود الأربعة")
      : t("Compare designs", "قارني التصاميم");
  $("dismiss").innerHTML = icon("close");
  title($("dismiss"), t("Cancel changes", "إلغاء التغييرات"));
  $("totals").innerHTML = barMarkup(report);
  $("reading").textContent =
    active < 0
      ? t(
          "Use up to 100 building credits. Keep grid electricity, fresh water and emissions within their limits. These are fictional game points.",
          "لديكِ ١٠٠ نقطة للبناء. أبقي كهرباء الشبكة والمياه العذبة والانبعاثات ضمن حدودها. هذه نقاط افتراضية للّعبة."
        )
      : t(
          "Lower numbers use fewer points. Savings are measured against the basic design.",
          "كلما قلّت الأرقام قلّ الاستهلاك. نقارن التوفير بالتصميم العادي."
        );
  const tabs = $("tabs"),
    choices = $("designs");
  tabs.replaceChildren();
  choices.replaceChildren();
  title(tabs, t("Projects", "المشاريع"));
  title(choices, t("Designs", "التصاميم"));
  slots.forEach((slot, i) => {
    if (slot < 0) return;
    const tab = document.createElement("button");
    tab.id = "tab" + i;
    tab.setAttribute("aria-pressed", String(active === i));
    tab.textContent = shortNames()[i] + " · " + code(slot);
    tab.onclick = () => {
      draft.active = i;
      draft.tip = null;
      renderPlanner();
      $(tab.id).focus({ preventScroll: true });
    };
    tabs.append(tab);
  });
  const options = active < 0 ? [] : compare(slots, values, active);
  const best = options.findIndex(o => o.reason);
  if (active >= 0)
    order[active].forEach(i => {
      const [name, explain] = designText(active, i);
      const b = document.createElement("button");
      const selected = i === values[active];
      b.id = "option" + i;
      b.setAttribute("aria-pressed", String(selected));
      const { result, paths } = options[i],
        row = result.rows[active];
      const badge = i === best ? t("Best fit", "الأنسب") : "";
      const { benefit, label } = guidance(active, i, result, paths);
      b.dataset.fits = String(paths > 0);
      b.innerHTML =
        '<span class="designTitle"><strong>' +
        name +
        '</strong><span class="radio">' +
        (selected ? icon("check") : "") +
        '</span></span><span class="benefit">' +
        icon(["budget", "power", "water"][i]) +
        benefit +
        '</span><span class="explainer">' +
        explain +
        '</span><span class="costs">' +
        row
          .map(
            (v, k) =>
              '<span data-metric="' +
              k +
              '" title="' +
              metricNames()[k] +
              '">' +
              icon(metricIcons[k]) +
              format(v) +
              "</span>"
          )
          .join("") +
        '</span><span class="fit">' +
        icon(paths ? "check" : "redo") +
        label +
        (badge
          ? '<span class="best">' + icon("star") + badge + "</span>"
          : "") +
        "</span>";
      title(
        b,
        name +
          ". " +
          benefit +
          ". " +
          explain +
          " " +
          label +
          " " +
          badge +
          " " +
          row.map((v, k) => metricNames()[k] + " " + format(v)).join(", ")
      );
      b.onclick = () => {
        values[active] = i;
        draft.tip = null;
        renderPlanner();
        $(b.id).focus({ preventScroll: true });
      };
      choices.append(b);
    });

  let feedback =
    active < 0
      ? t(
          "Tap a site, compare designs and build all three projects. You can revise any design for free.",
          "اختاري موقعاً وقارني التصاميم وأنجزي المشاريع الثلاثة. يمكنكِ تعديل أي تصميم مجاناً."
        )
      : !report.ok
        ? excess(report) +
          " " +
          t(
            "Try another design or ask for a hint.",
            "جرّبي تصميماً آخر أو اطلبي تلميحاً."
          )
        : report.complete
          ? t(
              "All four limits met. Your plan works.",
              "المخطط ضمن الحدود الأربعة. أحسنتِ!"
            )
          : routes(slots, values)
            ? t(
                "This choice leaves a way to finish. Compare the other designs before you build.",
                "يمكن إكمال المخطط بهذا الاختيار. قارني التصاميم الأخرى قبل البناء."
              )
            : t(
                "You’ll need to change a design to finish all three projects.",
                "ستحتاجين لتعديل أحد التصاميم لإكمال المشاريع الثلاثة."
              );
  if (best >= 0 && !report.complete && report.ok) {
    const bestName = designText(active, best)[0];
    const why =
      options[best].reason === "tie"
        ? t(
            "keeps the most options open for fewer credits.",
            "يتيح أكبر عدد من الخيارات لإكمال المخطط بتكلفة أقل."
          )
        : t(
            "leaves the most ways to finish within all four limits.",
            "يتيح أكبر عدد من الخيارات لإكمال المخطّط ضمن الحدود الأربعة."
          );
    feedback =
      (routes(slots, values)
        ? ""
        : t("Your selection needs a change. ", "اختياركِ يحتاج إلى تعديل. ")) +
      bestName +
      " " +
      why;
  }
  if (best >= 0 && report.success)
    feedback =
      t("All four limits met. ", "المخطط ضمن الحدود الأربعة. ") +
      designText(active, best)[0] +
      t(
        " is the lowest-cost design that works with the other projects.",
        " هو التصميم الأقل تكلفة الذي يناسب المشاريع الأخرى."
      );
  if ((active === 1 && slots[1] === 4) || (active === 2 && slots[2] === 3))
    feedback +=
      " " +
      t(
        "This site adds 2 emissions points for extra driving.",
        "يضيف هذا الموقع نقطتَي انبعاثات بسبب زيادة القيادة."
      );
  if (tip)
    feedback =
      shortNames()[tip[0]] +
      " · " +
      designText(tip[0], tip[1])[0] +
      " — " +
      designText(tip[0], tip[1])[1];
  $("advice").textContent = feedback;
  $("advice").className = tip ? "tip" : routes(slots, values) ? "" : "warning";
  // If one change here solves the problem, point the hint at the same
  // viable design as the badge. Otherwise find a change on another tab.
  const next =
    best >= 0
      ? routes(slots, values)
        ? null
        : [active, best]
      : findHint(slots, values);
  if (tip) $("option" + tip[1]).classList.add("recommended");
  if (active >= 0 && !report.ok) {
    $("advice").textContent += t(
      " You can revise after building.",
      " يمكنكِ التعديل بعد البناء."
    );
  }
  $("suggest").hidden = !next || !!tip;
  $("suggest").textContent = t("Hint", "تلميح");
  $("suggest").onclick = () => {
    draft.active = next[0];
    draft.tip = next;
    renderPlanner();
    $("option" + next[1]).focus();
  };
  const apply = $("apply");
  const action =
    active < 0
      ? t("Got it", "فهمت")
      : preview && swapping(pick)
        ? t("Swap sites", "بدّلي الموقعين")
        : preview && pick !== placement[project]
          ? t("Build here", "ابني هنا")
          : t("Apply designs", "اعتمدي التصاميم");
  apply.innerHTML = action + icon("arrow");
  apply.onclick = () => {
    sheet.close();
    if (active < 0) return;
    const revised = values.some((v, i) => v !== designs[i]);
    if (revised) {
      hot.reset();
      lab.reset();
    }
    designs.splice(0, 3, ...values);
    if (preview) build();
    else {
      draw();
      $("limits").focus({ preventScroll: true });
    }
  };
}
$("dismiss").onclick = () => $("planner").close();
$("planner").addEventListener("close", () => {
  if (!$("planner").open) draft = null;
});

$("go").onclick = () => go("mission");
$("begin").onclick = () => go("choose");
$("home").onclick = () => go(stage === "film" ? "results" : "intro");
$("lang").onclick = () => {
  ar = !ar;
  draw();
};
document.addEventListener("keydown", e => {
  if (
    $("rules").open ||
    $("planner").open ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  if (stage === "film") {
    if (e.key === "Escape") go("results");
    return;
  }
  if (stage === "leak") {
    if (e.key === "Escape") go("results");
    else if (!e.repeat && /^[1-9]$/.test(e.key)) lab.key(Number(e.key) - 1);
    return;
  }
  if (stage === "heat") {
    if (e.key === "Escape") go("end");
    else if (!e.repeat && ["1", "2", "3"].includes(e.key))
      hot.toggle(Number(e.key) - 1);
    return;
  }
  if (e.key === "Escape" && stage !== "intro") {
    go(stage === "plan" ? "choose" : "intro");
    return;
  }
  if (e.repeat) return;
  const i = "12345".indexOf(e.key);
  if (i < 0) return;
  if (stage === "plan" || (stage === "walk" && i < 3)) mark(i);
  else if (stage === "choose" && i < 3) choose(i);
});
function replay() {
  placement.fill(-1);
  designs.fill(0);
  order = deal(order);
  seen.clear();
  go("choose");
}
const lab = leakGame({
  t,
  format,
  icon,
  thumbs,
  render: () => draw(),
  leave: () => go("results"),
  restart: () => {
    lab.reset();
    go("leak");
  },
  celebrate: () => mix.enter("results", true),
});
$("bonusLeak").onclick = () => {
  if (lab.done()) lab.reset();
  go("leak");
};
const prize = finale({ t, format, icon, seen });
const mix = createMix($("audioToggle"), t, icon);
const film = screening({
  t,
  format,
  icon,
  designText,
  mix,
  placement,
  designs,
  motion,
  render: () => draw(),
  exit: () => go("results"),
});
$("watchCity").onclick = () => go("film");
$("playAgain").onclick = replay;
$("inspect").onclick = () => go("end");
$("testAgain").onclick = () => {
  hot.reset();
  go("heat");
};
$("schoolBonus").onclick = () => go("walk");
const hot = summer({
  t,
  format,
  icon,
  thumbs,
  back: () => go("end"),
  win: prize.award,
  finish: () => go("results"),
  render: () => draw(),
});
draw();
