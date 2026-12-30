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
const thumbs = ["art/school.webp", "art/market.webp", "art/charging.webp"];
const sites = [
  [0.55, 0.566],
  [0.265, 0.615],
  [0.792, 0.38],
  [0.29, 0.826],
  [0.48, 0.27],
];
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
  if (s === "intro") {
    placement.fill(-1);
    project = site = -1;
    job = null;
    seen.clear();
  }
  if (s === "choose") {
    project = site = -1;
  }
  if (s === "walk") returnTo = stage;
  stage = s;
  pick = -1;
  water = false;
  draw();
  window.scrollTo(0, 0);
  $(s === "intro" ? "heading" : "question").focus({ preventScroll: true });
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
  const plan = !["walk", "intro"].includes(stage);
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
      job
    );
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
    : t(count() + " / 3 built", "اكتمل " + number(count()) + " من ٣");
  $("place").textContent = t("Fujairah", "الفجيرة");
  $("kicker").textContent = t("Build Tomorrow", "ابني مدينة الغد");
  $("brief").textContent = t(
    "You’re Noora, Fujairah’s city planner. Build a school, a fresh market and a solar charging hub. Keep the wadi and beach clear.",
    "أنتِ نورة، مخطّطة مدينة الفجيرة. ابني مدرسة وسوقاً للخضار والفواكه ومحطة شحن بالطاقة الشمسية. حافظي على مجرى الوادي والشاطئ."
  );
  $("go").innerHTML = t("Start planning", "ابدئي التخطيط") + icon("arrow");
  $("fiction").textContent = t(
    "A fictional neighbourhood on the Gulf of Oman",
    "حيّ خيالي على ساحل خليج عُمان"
  );
  $("projects").hidden = !plan && !(stage === "choose" && count() === 3);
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
            "Pick a project, then tap a site on the map.",
            "اختاري مشروعاً ثم اضغطي على موقع في الخريطة."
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
        swapping(pick)
          ? t("Swap sites", "بدّلي الموقعين")
          : placement[project] === pick
            ? t("Keep site", "أبقي الموقع")
            : t("Build here", "ابني هنا"),
        build,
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
    label = t("City plan complete", "اكتمل مخطّط المدينة");
    q = t("Your Fujairah in 2050", "الفجيرة عام ٢٠٥٠ برؤيتكِ");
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
    button(
      t("Replay", "إعادة اللعب"),
      () => {
        placement.fill(-1);
        seen.clear();
        go("choose");
      },
      "redo"
    ).id = "replay";
    button(t("Visit school", "زوري المدرسة"), () => go("walk"), "home").id =
      "visit";
    button(
      t("Review projects", "راجعي المشاريع"),
      () => go("choose"),
      "arrow",
      true
    ).id = "review";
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
  $("kind").textContent = label;
  $("question").textContent = q;
  $("hint").textContent = h;
  if (construct) progress();
  mapView(recenter);
}
$("go").onclick = () => go("choose");
$("home").onclick = () => go("intro");
$("lang").onclick = () => {
  ar = !ar;
  draw();
};
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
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
draw();
