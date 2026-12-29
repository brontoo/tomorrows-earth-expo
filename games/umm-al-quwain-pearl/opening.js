// The Pearl Diver's Secret • Interactive prologue. The gallery has its own state.
const opening = (() => {
  const tr = (en, arabic) => (ar ? arabic : en),
    paint = (id, txt) => ($(id).textContent = txt);
  const stage = $("stage"),
    hit = $("sceneHit"),
    guide = $("guide");
  const film = $("surface"),
    screen = film.getContext("2d"),
    dust = $("dust").getContext("2d");
  const w = film.width,
    h = film.height;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = t => Math.max(0, Math.min(1, t)),
    smooth = t => clamp(t) ** 2 * (3 - 2 * clamp(t));
  const salt = i => {
    const v = Math.sin(343.78 * i + 2.9) * 9756.62;
    return v - Math.floor(v);
  };
  const sheets = new Map();
  const assets = ["house", "lid", "chest", "journal", "dhow", "old-bank"];
  const backgrounds = [
    "house",
    "chest",
    "chest",
    "chest",
    "chest",
    "journal",
    "journal",
    "dhow",
    "old-bank",
    "old-bank",
  ];
  const marks = {
    clasp: [33, 65, 19, 28, 86, 45, "Brass clasp", "المشبك النحاسي"],
    bag: [21, 48, 31, 68, 88, 56, "Woven bag", "الكيس الشبكي"],
    clip: [52, 29, 24, 38, 84, 73, "Curved clip", "المشبك المقوّس"],
    pearl: [50, 68, 23, 33, 84, 66, "Pearl in a shell", "لؤلؤة في صدفة"],
    journal: [79, 46, 24, 62, 86, 83, "Leather journal", "الدفتر الجلدي"],
    sail: [25, 49, 45, 79, 74, 24, "The dhow", "السفينة"],
    rock: [74, 26, 44, 45, 84, 72, "The split rock", "الصخرة المشقوقة"],
    shells: [74, 70, 42, 37, 85, 59, "Oyster shells", "أصداف المحار"],
    notch: [23, 31, 32, 20, 88, 53, "Notch in the rock", "الشق في الصخرة"],
    fish: [86, 27, 25, 21, 58, 100, "School of fish", "سرب الأسماك"],
    sand: [58, 67, 26, 41, 49, 76, "Sand channel", "الممر الرملي"],
  };
  const items = ["bag", "clip", "pearl", "journal"],
    keys = [
      "clasp",
      "clip",
      "bag",
      "pearl",
      "journal",
      null,
      "rock",
      null,
      "notch",
      null,
    ];
  const insights = {
    clip: [
      "The nose clip · Fitaam",
      "الفطام",
      "The clip pinched the diver’s nostrils closed. He made each dive on a single breath.",
      "يُثبّت الغوّاص الفطام على أنفه ليمنع دخول الماء. وكان يغوص في كل مرّة بنَفَس واحد.",
    ],
    bag: [
      "The oyster bag · Dayyeen",
      "الديّين",
      "The woven bag hung from the diver’s neck. Water drained through the mesh while the oysters stayed inside.",
      "كان الغوّاص يعلّق الديّين في عنقه. يمرّ الماء من فتحاته ويبقى المحار داخله.",
    ],
    pearl: [
      "A rare find",
      "كنز نادر",
      "Most oysters held no pearl. Their shells still mattered. Small fish could shelter in the spaces between them.",
      "لم تكن معظم المحارات تحتوي على لؤلؤة. ومع ذلك كانت الفراغات بين أصدافها مأوى للأسماك الصغيرة.",
    ],
    rock: [
      "The split rock",
      "الصخرة المشقوقة",
      "Remember the deep notch between the two peaks. The diver drew it beside the oyster bank, called a hayr in the Gulf.",
      "تذكّري الشقّ العميق بين القمّتين. رسم الغوّاص الصخرة بجوار تجمّع المحار الذي يسمّى في الخليج هيراً.",
    ],
  };
  const hints = [
    ["Look below the gold shell.", "انظري أسفل الصدفة الذهبية."],
    [
      "Look for a small curved piece on a cord.",
      "ابحثي عن قطعة صغيرة مقوّسة معلّقة بخيط.",
    ],
    ["Water flows through its woven sides.", "يمرّ الماء عبر جوانبه المنسوجة."],
    [
      "Look for a small, round glimmer inside a shell.",
      "ابحثي عن حبّة لامعة مستديرة داخل صدفة.",
    ],
    [
      "Find a gold shell stamped on brown leather.",
      "ابحثي عن صدفة ذهبيّة على جلد بني.",
    ],
    null,
    [
      "Look for a solid landmark that stays on the seabed.",
      "ابحثي عن علامة صلبة ثابتة في قاع البحر.",
    ],
    null,
    [
      "Look on the left, beneath the sunlight.",
      "انظري إلى اليسار تحت أشعّة الشمس.",
    ],
  ];
  Object.assign(path, {
    tick: "M4 12l5 5L20 6",
    spark: "M12 2a7 7 0 0 0-5 12l1 3h8l1-3a7 7 0 0 0-5-12zM9 21h6",
    pause: "M8 5v14m8-14v14",
    resume: "M6 4l13 8-13 8z",
    again: "M4 10a8 8 0 1 1 .5 6M4 4v6h6",
    skip: "M5 6l8 6-8 6zM18 5v14",
  });
  let step = 0,
    solved = false,
    wrong = "",
    hint = false,
    quiet = media.matches,
    playing = false,
    busy = false,
    loading = false,
    token = 0,
    shown = "",
    time = 0,
    frame = 0,
    last = 0,
    transition = null,
    frozen = false;
  const n = i => i.toLocaleString(ar ? "ar-EG" : "en");
  function preload(key) {
    if (!sheets.has(key)) {
      const img = new Image();
      const ready = new Promise((resolve, reject) => {
        img.onload = () => resolve(img);
        img.onerror = () => {
          sheets.delete(key);
          reject(Error(key));
        };
      });
      img.src = source(key);
      sheets.set(key, { img, ready });
    }
    return sheets.get(key).ready;
  }
  function pic(key) {
    return sheets.get(key).img;
  }
  function say() {
    if (solved) {
      const i = insights[keys[step]];
      return [tr(i[0], i[1]), tr(i[2], i[3])];
    }
    switch (step) {
      case 0:
        return [
          tr("The forgotten chest", "الصندوق المنسيّ"),
          tr(
            "You’re Noora, a marine researcher. Find the oyster bed in a diver’s journal. Tap the brass clasp to open his chest.",
            "أنتِ نورة، باحثة بحرية. مهمتكِ العثور على هير المحار المرسوم في دفتر الغوّاص. اضغطي على المشبك النحاسي لفتح صندوقه."
          ),
        ];
      case 1:
        return [
          tr(
            "What kept water out of his nose?",
            "ما الذي منع الماء من دخول أنفه؟"
          ),
          tr(
            "The diver had no mask. Tap the object he wore on his nose.",
            "كان الغوّاص يغوص من دون قناع. اضغطي على الأداة التي وضعها على أنفه."
          ),
        ];
      case 2:
        return [
          tr("How did he carry the oysters?", "كيف حمل الغوّاص المحار؟"),
          tr(
            "Choose something that could hold shells while leaving both hands free.",
            "اختاري ما يحفظ الأصداف ويترك يديه حرّتين."
          ),
        ];
      case 3:
        return [
          tr(
            "What was the diver hoping to find?",
            "ما الذي كان الغوّاص يأمل أن يجده؟"
          ),
          tr(
            "Tap the little treasure that can form inside an oyster.",
            "اضغطي على الكنز الصغير الذي قد يتكوّن داخل المحارة."
          ),
        ];
      case 4:
        return [
          tr("One object tells his story", "شيء واحد يروي قصّته"),
          tr(
            "Find the journal. Its cover bears the same mark as the chest.",
            "اعثري على الدفتر. يحمل غلافه العلامة نفسها التي على الصندوق."
          ),
        ];
      case 5:
        return [
          tr("In the diver’s own words", "من كلمات الغوّاص"),
          tr(
            "“Beneath these waters lies a garden of pearls. I wonder what my grandchildren will find here.”",
            "«تحت هذه المياه بستان من اللؤلؤ. تُرى ماذا سيجد أحفادي هنا؟»"
          ),
        ];
      case 6:
        return [
          tr(
            "Which sketch could guide us back?",
            "أيّ رسم يدلّنا على طريق العودة؟"
          ),
          tr(
            "Tap the landmark that could still be in the same place many years later.",
            "اضغطي على المعلم الذي قد يبقى في مكانه بعد سنوات طويلة."
          ),
        ];
      case 7:
        return [
          tr("Aboard the pearling dhow", "على متن سفينة الغوص"),
          tr(
            "The journal takes you back to the diver’s voyage. Look beneath the waves for the landmark he drew.",
            "يأخذكِ الدفتر إلى زمن رحلة الغوّاص. ابحثي تحت الأمواج عن المعلم الذي رسمه."
          ),
        ];
      case 8:
        return [
          tr(
            "Can you find the diver’s landmark?",
            "أين المعلم الذي رسمه الغوّاص؟"
          ),
          tr(
            "Tap the split rock to confirm that you have found the oyster bed.",
            "اضغطي على الصخرة المشقوقة لتتأكّدي من أنّكِ عثرتِ على الهير."
          ),
        ];
      case 9:
        return [
          tr("You found the oyster bed", "عثرتِ على الهير"),
          tr(
            "The notch matches the sketch. Swim through the diver’s story and record three clues about this reef.",
            "يتطابق الشقّ مع الرسم. اسبحي في عالم الغوّاص وسجّلي ثلاثة أدلّة عن الهير."
          ),
        ];
    }
  }
  function feedback(id) {
    if (id === "sail")
      return tr(
        "A dhow moves with its crew. Find something fixed to the seabed.",
        "تتنقّل السفينة مع طاقمها. ابحثي عن شيء ثابت في القاع."
      );
    if (id === "shells")
      return tr(
        "Loose shells can drift with the current. Find something larger and more permanent.",
        "قد يجرف التيّار الأصداف المفكّكة. ابحثي عن شيء أكبر وأكثر ثباتاً."
      );
    if (id === "sand")
      return tr(
        "Currents can shift sand. Look for the notch in the stone.",
        "قد تغيّر التيارات شكل الرمال. ابحثي عن الشقّ في الصخر."
      );
    if (id === "fish")
      return tr(
        "Fish swim away. Look for two rocky peaks with a gap between them.",
        "تسبح الأسماك بعيداً. ابحثي عن قمّتين صخريّتين بينهما شقّ."
      );
    return (
      {
        bag: tr("The bag held oysters.", "كان الكيس يحمل المحار."),
        clip: tr(
          "The clip closed the diver’s nostrils.",
          "كان الفطام يغلق فتحتي أنف الغوّاص."
        ),
        pearl: tr("The pearl was a rare find.", "كانت اللؤلؤة كنزاً نادراً."),
        journal: tr(
          "The journal stayed dry on the boat.",
          "بقي الدفتر جافّاً على السفينة."
        ),
      }[id] +
      " " +
      L(hints[step])
    );
  }
  function controls() {
    const title =
      step < 5
        ? tr("The sea chest", "صندوق البحّار")
        : step < 7
          ? tr("The forgotten journal", "الدفتر المنسيّ")
          : tr("Into the past", "رحلة إلى الماضي");
    paint("chapter", title);
    paint("location", tr("Umm Al Quwain", "أم القيوين"));
    paint("switchLang", tr("عربي", "EN"));
    label("switchLang", tr("العربية", "English"));
    $("storyExit").innerHTML = icon("home");
    label("storyExit", tr("Return to cover", "العودة إلى الغلاف"));
    $("pause").innerHTML = icon(quiet ? "resume" : "pause");
    $("pause").setAttribute("aria-pressed", String(quiet));
    label(
      "pause",
      quiet
        ? tr("Enable motion", "تشغيل الحركة")
        : tr("Reduce motion", "تقليل الحركة")
    );
    $("holdHelp").innerHTML =
      icon("spark") + "<span>" + tr("Hint", "تلميح") + "</span>";
    label(
      "holdHelp",
      hint ? tr("Hide hint", "إخفاء التلميح") : tr("Show a hint", "عرض تلميح")
    );
    $("holdHelp").hidden = busy || solved || !keys[step];
    $("track").style.width = (step + 1) * 10 + "%";
    $("story").classList.toggle("quiet", quiet);
    $("holdHelp").setAttribute("aria-pressed", String(hint));
  }
  function button(
    id,
    name,
    action,
    glyph = "next",
    gold = true,
    target = $("actions")
  ) {
    const b = document.createElement("button");
    b.id = id;
    b.className = gold ? "gold" : "";
    b.innerHTML = name + (glyph ? icon(glyph) : "");
    b.onclick = action;
    target.appendChild(b);
  }
  function copy() {
    const [title, txt] = say();
    let tag =
      step === 0
        ? tr(
            "Al Sinniyah Island · A fictional story",
            "جزيرة السينية · قصة خيالية"
          )
        : step < 5
          ? tr("Objects examined", "مقتنيات فُحصت") +
            "  ·  " +
            n(Math.min(3, step - 1 + Number(solved))) +
            " / " +
            n(3)
          : step === 5
            ? tr("Journal entry", "من الدفتر")
            : step === 6
              ? tr("Find the clue", "اكتشفي الدليل")
              : step === 7
                ? tr("At first light", "مع الفجر")
                : step === 8
                  ? tr("Below the surface", "تحت السطح")
                  : tr("Prologue complete", "اكتملت المقدّمة");
    paint("beat", tag);
    paint("question", title);
    paint("detail", wrong ? feedback(wrong) : hint ? L(hints[step]) : txt);
    $("actions").replaceChildren();
    if (solved)
      button(
        "act",
        step === 6
          ? tr("Enter the past", "انتقلي إلى الماضي")
          : tr("Continue", "تابعي"),
        () => enter(step + 1)
      );
    else if (step === 0)
      button("act", tr("Open chest", "افتحي الصندوق"), () => pick("clasp"));
    else if (step === 5)
      button("act", tr("Study the sketches", "تأمّلي الرسوم"), () => enter(6));
    else if (step === 7)
      button("act", tr("Look underwater", "انظري تحت الماء"), () => enter(8));
    else if (step === 9) {
      button("replay", tr("Replay", "إعادة"), start, "again", false);
      button("act", tr("Dive into History", "الغوص في الماضي"), () => {
        pearlDive.passage(quiet, () => {
          leave(true);
          return pearlDive.start(quiet, false, true);
        });
      });
    }
  }
  function paintTargets() {
    hit.replaceChildren();
    if (busy) return;
    if (solved) {
      const [x, y, width, height] = marks[keys[step]];
      const found = document.createElement("div");
      found.className = "discovery";
      found.style.cssText =
        "left:" +
        x +
        "%;top:" +
        y +
        "%;width:" +
        width +
        "%;height:" +
        height +
        "%";
      hit.appendChild(found);
      return;
    }
    const list =
      step === 0
        ? ["clasp"]
        : step <= 4
          ? items
          : step === 6
            ? ["sail", "rock", "shells"]
            : step === 8
              ? ["notch", "fish", "sand"]
              : [];
    for (const id of list) {
      const [x, y, width, height, mx, my, en, arabic] = marks[id],
        b = document.createElement("button");
      const found = step > keys.indexOf(id) && items.includes(id);
      b.id = "find-" + id;
      b.className =
        "item" +
        (hint && keys[step] === id ? " hinted" : found ? " found" : "");
      b.style.cssText =
        "left:" +
        x +
        "%;top:" +
        y +
        "%;width:" +
        width +
        "%;height:" +
        height +
        "%;--x:" +
        mx +
        "%;--y:" +
        my +
        "%";
      b.innerHTML = "<span>" + (found ? icon("tick") : "") + "</span>";
      b.setAttribute("aria-label", tr(en, arabic));
      b.onclick = () => pick(id);
      hit.appendChild(b);
    }
  }
  function render() {
    controls();
    paintTargets();
    stage.dataset.busy = busy;
    stage.dataset.step = step;
    if (!busy) copy();
    else {
      paint("beat", tr("The Pearl Diver’s Secret", "سرّ غوّاص اللؤلؤ"));
      const title =
        step === 1
          ? tr("Inside the chest", "داخل الصندوق")
          : step === 5
            ? tr("The forgotten journal", "الدفتر المنسيّ")
            : step === 6
              ? tr("Three sketches", "ثلاثة رسوم")
              : step === 7
                ? tr("The ink comes to life", "تدبّ الحياة في الرسم")
                : step === 8
                  ? tr("Beneath the waves", "تحت الأمواج")
                  : tr("Al Sinniyah Island", "جزيرة السينية");
      paint("question", title);
      paint("detail", "");
      $("actions").replaceChildren();
      if (!loading) button("act", tr("Skip", "تخطّي"), finish, "skip", false);
    }
  }
  function pick(id) {
    if (!playing || busy || solved || guide.open) return;
    hint = false;
    if (id !== keys[step]) {
      tides.ping(310, 0.17, 0.054, 0, 250);
      wrong = id;
      controls();
      copy();
      paintTargets();
      $("find-" + id).focus({ preventScroll: true });
      return;
    }
    wrong = "";
    if ([0, 4, 8].includes(step)) {
      enter(step + 1);
      return;
    }
    tides.ping(850, 0.47, 0.072);
    solved = true;
    render();
    $("act").focus({ preventScroll: true });
  }
  function onReady() {
    if (step === 5) readingStart = time;
    framePage(step === 6 ? study : null);
    film.style.transform = "";
    transition = null;
    busy = false;
    loading = false;
    film.hidden =
      $("darken").hidden =
      $("leaf").hidden =
      $("bookShade").hidden =
      $("shellLid").hidden =
        true;
    $("loading").hidden = true;
    $("still").style.opacity = 1;
    render();
    stage.focus({ preventScroll: true });
    animate();
  }
  function still(key) {
    shown = key;
    if ($("still").src !== pic(key).src) $("still").src = pic(key).src;
    $("still").alt = L(
      {
        house: ["Noora beside a closed sea chest.", "نورة بجوار صندوق مغلق."],
        chest: [
          "A woven bag, a curved clip, a pearl and a leather journal.",
          "كيس ومشبك ولؤلؤة ودفتر.",
        ],
        journal: [
          "Through Noora’s eyes, her hands hold the journal open. A dhow is on the left, a split rock and two shells on the right.",
          "تمسك نورة الدفتر المفتوح بين يديها. ترين سفينة على اليسار وصخرة مشقوقة وصدفتين على اليمين.",
        ],
      }[key] ||
        pages.find(p => p[0] === key)?.[2] || ["", ""]
    );
    $("surround").style.setProperty("--back", 'url("' + pic(key).src + '")');
  }
  async function enter(i) {
    const serial = ++token;
    step = i;
    wrong = "";
    hint = false;
    solved = false;
    transition = null;
    const key = backgrounds[i];
    if (shown === key && i !== 6) {
      onReady();
      return;
    }
    busy = loading = true;
    render();
    $("loading").hidden = true;
    let delay = setTimeout(() => {
      if (serial === token && loading) {
        $("loading").hidden = false;
        paint("loading", tr("Opening the story…", "جارٍ فتح القصة…"));
      }
    }, 350);
    const previous = shown;
    try {
      await Promise.all((i === 1 ? [key, "lid"] : [key]).map(preload));
    } catch (e) {
      if (serial !== token) return;
      clearTimeout(delay);
      $("loading").hidden = false;
      paint("loading", tr("The image could not load.", "تعذّر تحميل الصورة."));
      button(
        "retry",
        tr("Try again", "حاولي مجدّداً"),
        () => enter(i),
        "again",
        true,
        $("loading")
      );
      return;
    }
    clearTimeout(delay);
    if (serial !== token) return;
    loading = false;
    $("loading").hidden = true;
    const future = assets.indexOf(key);
    assets
      .slice(future + 1, future + 3)
      .forEach(k => preload(k).catch(() => {}));
    if (i === 1) tides.fx("latch");
    if (i === 5 && quiet) tides.fx("paper", 0.12);
    if (i === 7) tides.fx("wake");
    if (i === 8 && quiet) {
      tides.scene("bank");
      tides.fx("dive");
    }
    still(key);
    if (quiet || !previous) {
      onReady();
      return;
    }
    dust.clearRect(0, 0, 1200, 675);
    transition = {
      from: previous,
      t: 0,
      duration: { 1: 1.85, 5: 3.28, 6: 1.12, 7: 3.65, 8: 2.9 }[i] || 0.65,
    };
    last = 0;
    render();
    drawTransition(0);
    animate();
  }
  function underwater() {
    if (step === 8 && !transition.submerged) {
      transition.submerged = true;
      tides.scene("bank");
      tides.fx("dive");
    }
  }
  function finish() {
    if (transition) underwater();
    if (transition) onReady();
  }
  // The camera follows the sail across the gutter. A rough, expanding wash
  // reveals the matching full-colour view without deforming either illustration.
  function wash(t) {
    const f = smooth(t / 0.58);
    const [x, y, width] = study;
    const span = width + (514 - width) * f;
    screen.drawImage(
      pic("journal"),
      x + (297 - x) * f,
      y + (291 - y) * f,
      span,
      (span * h) / w,
      0,
      0,
      w,
      h
    );
    if (t < 0.45) return;
    const reveal = smooth((t - 0.44) / 0.43);
    screen.save();
    for (let layer = 0; layer < 4; layer++) {
      const rad = (reveal * 1.16 - 0.027 * layer) * w;
      if (rad <= 0) continue;
      screen.save();
      screen.beginPath();
      for (let j = 0; j <= 220; j++) {
        const a = (2 * Math.PI * j) / 220,
          r =
            rad *
            (1 +
              0.05 * Math.sin(a * 7) +
              0.034 * Math.cos(a * 17) +
              0.018 * salt(j % 220));
        screen.lineTo(
          w * 0.31 + Math.cos(a) * r,
          h * 0.57 + Math.sin(a) * r * 0.76
        );
      }
      screen.closePath();
      screen.clip();
      if (layer < 3) {
        screen.globalAlpha = 0.47;
        screen.fillStyle = layer === 2 ? "#fff4d7" : "#ffd083";
        screen.fillRect(0, 0, w, h);
      } else {
        screen.drawImage(pic("dhow"), 0, 0, w, h);
      }
      screen.restore();
    }
    screen.restore();
    const flare = Math.exp(-Math.pow((t - 0.635) / 0.087, 2));
    const glow = screen.createRadialGradient(
      w * 0.32,
      h * 0.55,
      0,
      w * 0.32,
      h * 0.55,
      w * 0.88
    );
    glow.addColorStop(0, "rgba(255,255,244," + flare + ")");
    glow.addColorStop(0.65, "rgba(255,230,185," + 0.82 * flare + ")");
    glow.addColorStop(1, "rgba(255,218,146,0)");
    screen.fillStyle = glow;
    screen.fillRect(0, 0, w, h);
  }
  // Surface crossing, with an independent meniscus and rising bubbles.
  function descend(t) {
    const k = smooth((t - 0.07) / 0.76);
    screen.drawImage(pic("dhow"), 0, -h * 0.36 * k, w, h);
    const edge = x =>
      h * (1.11 - k * 1.25) +
      Math.sin(0.014 * x + 8 * t) * 19 +
      Math.sin(0.035 * x - 11 * t) * 5;
    screen.save();
    screen.beginPath();
    screen.moveTo(0, h);
    for (let x = 0; x <= w; x += 3) screen.lineTo(x, edge(x));
    screen.lineTo(w, h);
    screen.closePath();
    screen.clip();
    screen.drawImage(pic("old-bank"), 0, h * (1 - k) * 0.76, w, h);
    screen.fillStyle =
      "rgba(2,57,68," + 0.72 * (1 - smooth((t - 0.55) / 0.45)) + ")";
    screen.fillRect(0, 0, w, h);
    for (let j = 0; j < 65; j++) {
      const x = salt(200 + j) * w + 12 * Math.sin(j + t * 13),
        r = 3 + salt(32 + j) * 15,
        y = h * (0.85 + salt(3 + j) * 0.62 - t * (1.1 + r / 17));
      const g = screen.createRadialGradient(x, y, r * 0.42, x, y, r);
      g.addColorStop(0, "#10505d26");
      g.addColorStop(0.76, "#092e3f45");
      g.addColorStop(1, "#affaffbb");
      screen.fillStyle = g;
      screen.beginPath();
      screen.ellipse(x, y, r, r * 0.87, 0, 0, 7);
      screen.fill();
      screen.fillStyle = "#efffffcc";
      screen.beginPath();
      screen.ellipse(
        x - r * 0.38,
        y - r * 0.48,
        r * 0.24,
        r * 0.11,
        -0.5,
        0,
        7
      );
      screen.fill();
    }
    screen.restore();
    for (let j = 0; j < 5; j++) {
      screen.strokeStyle = "rgba(225,255,249," + (0.62 - j * 0.11) + ")";
      screen.lineWidth = 4 + j * 2;
      screen.beginPath();
      for (let x = 0; x <= w; x += 3)
        screen.lineTo(x, edge(x) + j * 5 + Math.sin(x * 0.08 + t * 15) * j);
      screen.stroke();
    }
  }
  // Camera windows in the original journal plate. Both moves stay on the
  // same illustration, including the fold and the three interactive clues.
  const spine = 832,
    fullWidth = 1672,
    fullHeight = 941;
  const near = [302, 164, 1060],
    study = [258, 140, 1148];
  let readingStart = 0;
  function framePage(view, amount = 1) {
    if (!view || !amount) {
      $("still").style.transform = "";
      return;
    }
    const [x, y, span] = view;
    const s = fullWidth / (fullWidth + (span - fullWidth) * amount);
    $("still").style.transform =
      "scale(" +
      s +
      ") translate(" +
      (-100 * x * amount) / fullWidth +
      "%," +
      (-100 * y * amount) / fullHeight +
      "%)";
  }
  function openJournal(t, f) {
    const leaf = $("leaf"),
      shade = $("bookShade");
    if (t === 0) {
      const [x, y, span] = near,
        half = spine - x,
        high = (span * fullHeight) / fullWidth;
      shade.style.setProperty("--timber", 'url("' + pic("lid").src + '")');
      leaf.style.setProperty("--chest", 'url("' + pic("chest").src + '")');
      // Align the back of the turning leaf exactly with the stationary page.
      leaf.style.setProperty(
        "--page",
        'url("' +
          pic("journal").src +
          '") ' +
          (100 * x) / (fullWidth - half) +
          "% " +
          (100 * y) / (fullHeight - high) +
          "% / " +
          (100 * fullWidth) / half +
          "% " +
          (100 * fullHeight) / high +
          "%"
      );
    }
    const turn = smooth((t - 0.21) / 0.395);
    if (t >= 0.205 && !f.rustled) {
      f.rustled = true;
      tides.fx("paper", 0.12);
    }
    leaf.hidden = shade.hidden = t >= 0.61;
    if (!leaf.hidden) {
      leaf.style.transform =
        "perspective(185cqw) rotateY(" + -180 * turn + "deg)";
      const shadeAngle = Math.sin(turn * Math.PI);
      $("leather").style.filter = $("paper").style.filter =
        "brightness(" + (1 - 0.38 * shadeAngle) + ")";
      $("paper").style.opacity = 1 - smooth((turn - 0.91) / 0.09);
      $("paper").style.boxShadow =
        "0 0 2cqw rgba(26,5,5," + 0.64 * shadeAngle + ")";
      shade.style.opacity = 1 - smooth((turn - 0.55) / 0.45);
    }
    framePage(near, 1 - smooth((t - 0.61) / 0.39));
    // Track the journal on the chest's right until the same brass emblem
    // on the leather cover fills its new position beside the binding.
    film.hidden = t >= 0.215;
    if (!film.hidden) {
      const ease = smooth(t / 0.215),
        span = fullWidth - 804 * ease;
      screen.clearRect(0, 0, w, h);
      screen.globalAlpha = 1 - smooth((t - 0.064) / 0.151);
      screen.drawImage(
        pic(f.from),
        675 * ease,
        203 * ease,
        span,
        (span * fullHeight) / fullWidth,
        0,
        0,
        w,
        h
      );
      screen.globalAlpha = 1;
    }
  }
  // Rigid thumb pads pivot at the last knuckle. Their proximal support
  // stays planted on the binding. The watch, page and sleeve never move.
  const pads = [
    {
      x: 254,
      y: 554,
      dir: 1,
      edge: new Path2D(
        "M204 594 C223 580 224 558 239 540 Q255 519 267 510 C281 498 297 510 296 531 C295 553 280 575 271 587 Q255 603 245 633 Z"
      ),
    },
    {
      x: 1399,
      y: 554,
      dir: -1,
      edge: new Path2D(
        "M1450 598 C1435 583 1434 563 1417 542 Q1398 517 1384 509 C1366 499 1355 517 1357 535 C1359 560 1375 582 1385 593 Q1399 610 1409 633 Z"
      ),
    },
  ];
  function hands(t, grip = 1) {
    film.hidden = false;
    screen.clearRect(0, 0, w, h);
    screen.save();
    screen.scale(w / fullWidth, h / fullHeight);
    for (const { x, y, dir, edge } of pads) {
      // Settle the grip, then make occasional independent adjustments.
      const phase = (t + (dir === 1 ? 0 : 5.8)) % 10.7;
      const flex =
        smooth((phase - 0.18) / 0.74) * (1 - smooth((phase - 1.28) / 1.26));
      const weight =
        grip *
        smooth(t / 0.8) *
        (0.12 + 0.09 * Math.sin(t * 1.76 + dir) + 0.79 * flex);
      screen.save();
      screen.translate(x + dir * 4.9 * weight, y - 4.3 * weight);
      screen.rotate(dir * 0.035 * weight);
      screen.translate(-x, -y);
      screen.save();
      screen.shadowBlur = ((3.6 + 2.2 * weight) * w) / fullWidth;
      screen.shadowOffsetX = -1.2;
      screen.shadowOffsetY = 3.9;
      screen.shadowColor = "rgba(68,23,4," + (0.14 + 0.22 * weight) + ")";
      screen.fillStyle = "#873e16";
      screen.fill(edge);
      screen.restore();
      screen.save();
      screen.clip(edge);
      screen.drawImage(
        pic("journal"),
        x - 74,
        y - 68,
        148,
        158,
        x - 74,
        y - 68,
        148,
        158
      );
      screen.restore();
      // Blend the pad into the stationary palm and end the shadow on the
      // paper. No shadow should run across the base of a thumb.
      const fade = screen.createLinearGradient(
        x + dir * 3,
        y - 4,
        x - dir * 26,
        y + 34
      );
      fade.addColorStop(0, "transparent");
      fade.addColorStop(1, "black");
      screen.globalCompositeOperation = "destination-out";
      screen.fillStyle = fade;
      screen.fillRect(x - 96, y - 85, 192, 200);
      screen.restore();
    }
    screen.restore();
  }

  function drawTransition(t) {
    const f = transition;
    if (!f) return;
    if (step === 5) return openJournal(t, f);
    if (step === 6) {
      // Keep the grip in register as Noora leans in, releasing the
      // pressure on both margins before the clues become interactive.
      framePage(study, smooth(t));
      film.hidden = t >= 0.36;
      if (!film.hidden) {
        film.style.transformOrigin = "0 0";
        film.style.transform = $("still").style.transform;
        hands(time - readingStart, 1 - smooth(t / 0.36));
      }
      return;
    }
    const hinge = step === 1,
      intro = hinge ? 0.28 : 0;
    if (hinge) {
      const lid = $("shellLid"),
        u = smooth((t - intro) / (1 - intro));
      lid.hidden = false;
      if (lid.src !== pic("lid").src) lid.src = pic("lid").src;
      lid.style.transform = "perspective(210cqw) rotateX(" + u * 96 + "deg)";
      lid.style.filter = "brightness(" + (1 - 0.42 * u) + ")";
      $("darken").hidden = false;
      $("darken").style.opacity = 1 - smooth(u);
    }
    film.hidden = hinge && t >= intro;
    if (film.hidden) return;
    if (step === 7) {
      wash(t);
      return;
    }
    if (step === 8) {
      descend(t);
      return;
    }
    const fader = smooth(t / (intro || 1));
    screen.clearRect(0, 0, w, h);
    screen.globalAlpha = 1 - fader;
    screen.drawImage(pic(f.from), 0, 0, w, h);
    screen.globalAlpha = 1;
  }
  function gulls(c) {
    // Three distant birds glide in from offshore, with independent wingbeats.
    c.save();
    for (let j = 0; j < 3; j++) {
      let x = ((time * 46 + j * 48) % 1460) - 120,
        y = 106 + 35 * Math.sin(0.31 * time + j * 0.67) + j * 12;
      const phase = time * 7 + j * 1.72;
      const flap = Math.sin(phase) * (0.46 + 0.54 * Math.sin(time * 1.4 + j));
      c.save();
      c.translate(x, y);
      c.rotate(0.16 * Math.sin(time + j));
      c.scale(0.74 + 0.12 * j, 0.74 + 0.12 * j);
      c.strokeStyle = "#745339";
      c.lineWidth = 1.6;
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(0, 1);
        c.quadraticCurveTo(5 * side, -4 + flap * 4, 12 * side, -2 + flap * 8);
        c.stroke();
      }
      c.restore();
    }
    c.restore();
  }
  function atmosphere() {
    const c = dust,
      sea = step >= 8,
      air = step === 0 || step === 5;
    c.clearRect(0, 0, 1200, 675);
    if (quiet || busy || (!sea && !air && step !== 7)) return;
    if (step === 5) {
      hands(time - readingStart);
      return;
    }
    if (step === 7) gulls(c);
    c.save();
    c.globalCompositeOperation = "screen";
    if (sea || air) {
      for (let j = 1; j <= (sea ? 96 : 48); j++) {
        const depth = salt(j * 7);
        const x = sea
          ? (1200 * salt(j + 89) + time * (5 + depth * 7)) % 1200
          : 125 + salt(j + 80) * 560 + Math.cos(time * 0.55 + j) * 18;
        const y = sea
          ? 40 + salt(j + 11) * 535 + 18 * Math.sin(time * 0.65 + j)
          : 430 - ((salt(j + 4) * 420 + time * (2 + depth * 4)) % 420);
        const opacity =
          (0.18 + 0.35 * depth) * (0.61 + 0.36 * Math.sin(time * 1.4 + j));
        c.fillStyle = "rgba(255,233,176," + opacity + ")";
        c.beginPath();
        c.arc(x, y, depth * 1.48 + 0.32, 0, 7);
        c.fill();
      }
    }
    if (sea) {
      for (let j = 1; j <= 9; j++) {
        const a = 0.036 * Math.sin(time * 0.45 + j);
        const x = 160 + 47 * j;
        const beam = c.createLinearGradient(x, 0, x + 50, 515);
        beam.addColorStop(0, "rgba(177,255,243," + (0.054 + a) + ")");
        beam.addColorStop(1, "rgba(255,255,211,0)");
        c.fillStyle = beam;
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x + j * 3, 0);
        c.lineTo(x + j * 45 + 800 * a, 555);
        c.lineTo(x + j * 32 + 700 * a, 550);
        c.fill();
      }
    }
    if (step === 7 || air) {
      const left = step === 7 ? 0 : 201;
      const top = step === 7 ? 385 : 246;
      const range = step === 7 ? 268 : 34;
      for (let j = 1; j < 125; j++) {
        const d = salt(33 + j),
          k = Math.max(0, Math.sin(j * 13 + time * (3 + d)));
        const x =
          left +
          (step === 7 ? 225 : 79) * salt(43 + j) +
          Math.cos(j + time) * 4;
        const y = top + range * d + Math.sin(j + time * 2) * 2;
        c.fillStyle = "rgba(255,220,157," + k * 0.54 + ")";
        c.beginPath();
        c.ellipse(x, y, (2 + 6 * d) * k, 0.35 + d * k, -0.05, 0, 7);
        c.fill();
      }
    }
    c.restore();
  }
  function tick(now) {
    frame = 0;
    if (!playing || document.hidden || frozen || quiet) return;
    if ($("soundPanel").open) {
      last = 0;
      animate();
      return;
    }
    if (last && now - last < 15) {
      animate();
      return;
    }
    const dt = last ? Math.min(0.1, (now - last) * 0.001) : 0;
    last = now;
    time += dt;
    if (transition) {
      transition.t += dt;
      const u = clamp(transition.t / transition.duration);
      if (u >= 0.32) underwater();
      if (u >= 1) finish();
      else drawTransition(u);
    }
    atmosphere();
    animate();
  }
  function animate() {
    if (
      playing &&
      !frame &&
      !document.hidden &&
      !frozen &&
      !quiet &&
      (transition || [0, 5, 7, 8, 9].includes(step))
    )
      frame = requestAnimationFrame(tick);
  }
  function motion(value) {
    quiet = value;
    if (!playing) return;
    if (quiet) {
      finish();
      if (step === 5) film.hidden = true;
    }
    controls();
    atmosphere();
    last = 0;
    animate();
  }
  function leave(continuing = false) {
    if (continuing !== true) tides.scene("cover");
    ++token;
    playing = frozen = loading = busy = false;
    if (guide.open) guide.close();
    transition = null;
    shown = "";
    cancelAnimationFrame(frame);
    frame = 0;
    $("story").hidden = true;
    if (continuing === true) return;
    $("book").hidden = false;
    go(0);
    $("begin").focus({ preventScroll: true });
  }
  function start() {
    tides.scene("journal");
    playing = true;
    shown = "";
    time = last = 0;
    frozen = false;
    $("book").hidden = true;
    $("story").hidden = false;
    $("still").removeAttribute("src");
    $("still").alt = "";
    $("surround").style.removeProperty("--back");
    dust.clearRect(0, 0, 1200, 675);
    film.hidden =
      $("darken").hidden =
      $("leaf").hidden =
      $("bookShade").hidden =
      $("shellLid").hidden =
        true;
    window.scrollTo(0, 0);
    enter(0);
  }
  function exitPrompt() {
    if (guide.open) return;
    frozen = true;
    paint("guidePlace", tr("Umm Al Quwain", "أم القيوين"));
    paint("guideTitle", tr("Leave the story?", "هل تريدين مغادرة القصة؟"));
    paint(
      "guideText",
      tr(
        "Returning to the cover clears your discoveries.",
        "عند العودة إلى الغلاف ستُمحى اكتشافاتكِ."
      )
    );
    $("guideActions").replaceChildren();
    button(
      "stay",
      tr("Keep exploring", "واصلي الاستكشاف"),
      () => guide.close(),
      "",
      true,
      $("guideActions")
    );
    button("quit", tr("Leave", "مغادرة"), leave, "", false, $("guideActions"));
    guide.showModal();
  }
  guide.onclose = () => {
    frozen = false;
    last = 0;
    animate();
  };
  $("storyExit").onclick = exitPrompt;
  $("switchLang").onclick = () => {
    ar = !ar;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.documentElement.lang = ar ? "ar" : "en";
    document.title = L(pages[0][2]);
    if (shown) still(shown);
    render();
  };
  $("holdHelp").onclick = () => {
    wrong = "";
    hint = !hint;
    render();
  };
  $("pause").onclick = () => motion(!quiet);
  media.addEventListener("change", e => motion(e.matches));
  document.addEventListener("visibilitychange", () => {
    last = 0;
    animate();
  });
  document.addEventListener("keydown", e => {
    if (
      !playing ||
      guide.open ||
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return;
    if (e.key === "Escape") {
      e.preventDefault();
      exitPrompt();
    }
    if (e.key.toLowerCase() === "h" && !$("holdHelp").hidden)
      $("holdHelp").click();
    if (e.key.toLowerCase() === "p") motion(!quiet);
  });
  return { start };
})();
