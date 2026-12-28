// Nature Lab. One observation, two equal-area trials and a reproducible outcome.
const natureLab = (() => {
  Object.assign(paths, {
    flower:
      "M12 17v5m0-1Q6 22 5 18q5-1 7 3m0-2q1-5 7-4-1 4-7 4M12 5C16-3 22 5 17 8c8-1 5 8-1 5 2 7-7 7-6 0-6 5-11-4-4-5C1 3 9-2 12 5ZM12 7a2.7 2.7 0 1 0 0 5.4A2.7 2.7 0 1 0 12 7",
    wings:
      "M12 10C9 5 1-1 1 6c0 3 2 7 7 7-7 2-3 12 2 6l2-5 2 5c5 6 9-4 2-6 5 0 7-4 7-7 0-7-8-1-11 4Zm0 0v7m0-7q0-6-3-8m3 8q0-6 3-8M4 8l4 3m12-3-4 3",
    rewind: "M11 5 2 12l9 7zM22 5l-9 7 9 7z",
    cut: "M5 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M5 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6M8 9l13 10M8 16 21 5",
    tick: "M4 12l5 5L20 6",
    pollen: "M2 17q4-13 10-5t10-6M2 12l1-2m3-3 2-1m3 0 2 1m3 2h1",
    clock: "M12 3a9 9 0 1 0 .01 0M12 7v5l4 2",
    medal: "M12 2a7 7 0 1 0 .1 0M7 14l-2 8 5-2 2 2 2-2 5 2-2-8M8 9l3 3 5-5",
    split: "M12 2v20M8 6H3v12h5m8 0h5V6h-5M8 10l-2 2 2 2m8-4 2 2-2 2",
    back: "M3 4v6h6M3 10a9 9 0 1 1 .5 6",
  });
  const field = $("eco"),
    surface = $("meadowCanvas"),
    ctx = surface.getContext("2d", { alpha: false }),
    beds = $("beds"),
    slider = $("season"),
    split = $("compare"),
    first = 10,
    reference = meadowModel(first),
    targets = [];
  let phase = "intro",
    choice,
    mask,
    trial,
    index,
    stage,
    clock,
    running,
    pollen,
    raf = 0,
    last = 0,
    W = 0,
    H = 0,
    hold = 0,
    drag = null,
    complete,
    coverage,
    rewinding = 0;
  const active = () => !field.hidden,
    live = () => phase === "watch",
    editing = () => phase === "clear" || phase === "design";
  const steps = () => [
    L("Day 1", "اليوم الأول"),
    L("Week 1", "الأسبوع الأول"),
    L("Month 1", "الشهر الأول"),
    L("Next season", "الموسم المقبل"),
  ];
  const votes = () => [
    L("Fewer visits", "زيارات أقل"),
    L("No change", "لا تغيير"),
    L("More visits", "زيارات أكثر"),
  ];
  const success = () => meadowModel(mask).links === 2;
  const total = () => mask.toString(2).split("1").length - 1;
  const seasonCaption = () =>
    L("Seedlings", "بادرات") + " · " + num(meadowModel(mask).seedlings);
  function changes(s) {
    const { links } = meadowModel(mask);
    return [
      [
        L("The flowers are gone", "اختفت الأزهار"),
        L(
          "Bees leave the cleared patches to search for nectar elsewhere.",
          "يغادر النحل البقعتين بحثاً عن الرحيق في مكان آخر."
        ),
      ],
      [
        L("Where are the bees?", "أين النحل؟"),
        links === 0
          ? L(
              "Gaps separate all three patches. Fewer bees visit this part of the meadow.",
              "تفصل فراغات بين البقع الثلاث. يقلّ عدد النحل الذي يزور هذا الجزء من المرج."
            )
          : L(
              "Watch the bees fly between nearby flowers. They can feed without a long detour.",
              "راقبي النحل وهو يتنقّل بين الأزهار المتجاورة. يمكنه أن يتغذّى دون رحلة طويلة."
            ),
      ],
      [
        L("Follow the pollen", "تتبّعي حبوب اللقاح"),
        links === 0
          ? L(
              "Less pollen travels between patches. Fewer flowers may make seeds.",
              "تنتقل حبوب لقاح أقل بين البقع، فتنتج أزهار أقل بذوراً."
            )
          : L(
              "Bees carry pollen between neighbouring flowers. More flowers can make seeds.",
              "ينقل النحل حبوب اللقاح بين الأزهار المتجاورة، فبإمكان أزهار أكثر إنتاج البذور."
            ),
      ],
      [
        seasonCaption(),
        trial === 1
          ? choice === 0
            ? L(
                "You predicted fewer visits. The simulation agrees. Can you grow more seedlings by changing which patches stay?",
                "توقّعتِ زيارات أقل، وأكّدت المحاكاة ذلك. هل يمكنكِ زيادة البادرات بتغيير البقع المتبقية؟"
              )
            : L(
                "You predicted “" +
                  votes()[choice].toLowerCase() +
                  "”. Visits fell instead. Try a different pattern to grow more seedlings.",
                "توقّعتِ «" +
                  votes()[choice] +
                  "». قلّت الزيارات في المحاكاة. جرّبي توزيعاً آخر لزيادة البادرات."
              )
          : success()
            ? L(
                "Three neighbouring patches kept bees moving between blooms. Compare both seasons.",
                "أبقت البقع الثلاث المتجاورة النحل متنقّلاً بين الأزهار. قارني بين الموسمين."
              )
            : L(
                "A patch is still separated. Rewind and leave three neighbours together.",
                "ما زالت إحدى البقع منفصلة. أعيدي الزمن واتركي ثلاث بقع متجاورة."
              ),
      ],
    ][s];
  }
  function action(id, label, fn, glyph = "", gold = true) {
    const el = document.createElement("button");
    el.id = id;
    if (gold) el.className = "gold";
    el.innerHTML =
      (glyph && glyph !== "arrow" ? icon(glyph) : "") +
      "<span>" +
      label +
      "</span>" +
      (glyph === "arrow" ? icon(glyph) : "");
    el.onclick = fn;
    $("labActions").append(el);
    return el;
  }
  function copy(k, h, d) {
    put("labKicker", k);
    put("labHeading", h);
    put("labText", d);
  }
  function position() {
    const plots = meadow.layout(W, H);
    for (const p of plots) {
      const b = targets[p.i];
      Object.assign(b.style, {
        left: p.x + "px",
        top: p.y - p.r * 0.29 + "px",
        width: Math.max(46, Math.min(W * 0.19, p.r * 0.99)) + "px",
        height: Math.max(50, p.r * 1.07) + "px",
      });
    }
  }
  function hoverLabels() {
    targets.forEach((b, i) => {
      const cleared = !!(mask & (1 << i)),
        can = phase === "design" || !!(first & (1 << i));
      b.hidden = !editing() || !can;
      b.setAttribute("aria-pressed", String(cleared));
      b.disabled =
        (phase === "clear" && cleared) || (!cleared && total() === 2);
      b.innerHTML =
        "<span>" +
        icon(cleared ? (phase === "design" ? "back" : "tick") : "cut") +
        "</span>";
      attr(
        b.id,
        (cleared && phase === "design"
          ? L("Restore patch ", "استعادة البقعة ")
          : L("Clear patch ", "إزالة البقعة ")) + num(i + 1)
      );
      b.classList.toggle("dim", !cleared && total() === 2);
    });
  }
  function showStep() {
    const labels = steps();
    index = Math.floor(stage);
    for (const [i, btn] of [...$("timeLabels").children].entries()) {
      btn.classList.toggle("reached", stage >= i);
      btn.setAttribute("aria-current", index === i ? "step" : "false");
    }
    slider.setAttribute("aria-valuetext", labels[index]);
    const [heading, detail] = changes(index);
    copy(labels[index] + "  /  " + L("Simulation", "محاكاة"), heading, detail);
    const focused = document.activeElement?.id;
    put("labActions", "");
    if (index === 3) {
      if (trial === 2 && success())
        action("seeBoth", L("Compare", "قارني"), () => go("compare"), "split");
      else
        action(
          "rewindTrial",
          trial === 1
            ? L("Rewind", "أعيدي الزمن")
            : L("Try again", "جرّبي مجدّداً"),
          rewind,
          "rewind"
        );
    } else
      action("advance", L("Next", "التالي"), () => seek(index + 1), "arrow");
    if (["advance", "rewindTrial", "seeBoth"].includes(focused))
      $("labActions").firstChild?.focus({ preventScroll: true });
    showJourney(2, complete ? 3 : trial === 2 ? 2 : 1);
  }
  function updateTime() {
    slider.value = Math.round(stage * 100);
    slider.style.setProperty("--t", (stage * 100) / 3 + "%");
    if (live() && index !== Math.floor(stage)) showStep();
  }
  function labelMotion() {
    put("labMotion", icon(still ? "resume" : "pause"));
    attr(
      "labMotion",
      still
        ? L("Resume animation", "شغّلي الحركة")
        : L("Pause animation", "أوقفي الحركة مؤقتاً")
    );
    $("labMotion").setAttribute("aria-pressed", String(still));
    put("runTime", icon(running ? "pause" : stage >= 3 ? "back" : "resume"));
    attr(
      "runTime",
      running
        ? L("Pause time", "أوقفي الزمن")
        : stage >= 3
          ? L("Replay season", "أعيدي الموسم")
          : L("Play time", "شغّلي الزمن")
    );
    field.classList.toggle("still", still);
  }
  function seek(t) {
    running = false;
    stage = clamp(t, 0, 3);
    hold = 0;
    updateTime();
    labelMotion();
    paint();
  }
  function play() {
    if (running) {
      running = false;
    } else {
      if (stage >= 3) stage = 0;
      running = true;
      hold = 0.8;
      updateTime();
    }
    labelMotion();
    wake();
  }
  const badge = new Image();
  badge.src = "protector.webp";
  async function saveCard() {
    await document.fonts.ready;
    await badge.decode();
    if (!complete || !active()) return;
    const out = document.createElement("canvas");
    out.width = 1440;
    out.height = 1080;
    const pen = out.getContext("2d");
    meadow.render(pen, 1440, 668, 0.94, {
      coverage: meadowModel(mask).plots.map(Number),
      stage: 3,
      pollen: true,
    });
    const grad = pen.createLinearGradient(0, 535, 0, 668);
    grad.addColorStop(0, "#09242700");
    grad.addColorStop(1, "#092427");
    pen.fillStyle = grad;
    pen.fillRect(0, 535, 1440, 133);
    pen.fillStyle = "#092427";
    pen.fillRect(0, 667, 1440, 413);
    pen.drawImage(badge, ar ? 68 : 1052, 510, 320, 320);
    pen.textAlign = ar ? "right" : "left";
    pen.direction = ar ? "rtl" : "ltr";
    const print = (s, y, size, width, col = "#fff4de", serif = false) => {
      pen.font =
        (serif ? "" : "bold ") +
        size +
        "px " +
        (ar ? "Ar" : serif ? "Georgia" : "DM");
      pen.fillStyle = col;
      pen.fillText(s, ar ? 1352 : 88, y, width);
    };
    print(
      L(
        "AJMAN    /    MASFOUT     •     NATURE LAB",
        "عجمان    /    مصفوت     •     مختبر الطبيعة"
      ),
      677,
      25,
      895,
      "#ffcf79"
    );
    print(
      L("Pollinator Protector", "حامية الملقّحات"),
      767,
      80,
      890,
      "#fff7e9",
      true
    );
    print(
      L(
        "Seedlings in the simulation     •     First trial   ",
        "البادرات في المحاكاة     •     التجربة الأولى   "
      ) +
        num(reference.seedlings) +
        L("      /      My plan   ", "      /      خطّتي   ") +
        num(meadowModel(mask).seedlings),
      861,
      35,
      1224,
      "#ffcf79"
    );
    print(
      L(
        "Keeping flower patches close helped bees move pollen between plants.",
        "ساعد تقارب بقع الأزهار النحل على نقل حبوب اللقاح بين النباتات."
      ),
      925,
      31,
      1240
    );
    const full = photos.size === 3 && finishedLens;
    if (full) {
      [...photos.values()].forEach((photo, i) =>
        pen.drawImage(photo, ar ? 78 + 113 * i : 1260 - i * 113, 945, 103, 68)
      );
    }
    print(
      full
        ? L(
            "Field journal    /    3 wildlife photos    •    3 lens studies",
            "دفتر الملاحظات    /    ٣ صور    •    ٣ دراسات بالعدسة"
          )
        : L(
            "The Butterfly Effect     /     The Missing Flowers",
            "تأثير الفراشة     /     الأزهار المفقودة"
          ),
      994,
      25,
      805,
      "#b6d9cd"
    );
    pen.strokeStyle = "#eac081";
    pen.lineWidth = 2;
    pen.beginPath();
    pen.roundRect(26, 26, 1388, 1028, 24);
    pen.stroke();
    out.toBlob(blob => {
      if (!blob) return;
      const link = document.createElement("a");
      link.download = "Masfout-" + (ar ? "AR" : "EN") + ".png";
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  }
  function labCopy() {
    const butterfly = L("The Butterfly Effect", "تأثير الفراشة");
    const experiment = L("The Missing Flowers", "الأزهار المفقودة");
    const plan = phase === "design",
      comp = phase === "compare",
      intro = phase === "intro";
    field.dataset.phase = phase;
    put("butterfly", icon("wings"));
    put("labPlace", L("AJMAN  /  MASFOUT", "عجمان  /  مصفوت"));
    put("labTitle", intro ? L("Nature Lab", "مختبر الطبيعة") : experiment);
    put("labLang", L("عربي", "EN"));
    attr("labLang", L("العربية", "English"));
    put("labHelp", icon("help"));
    attr("labHelp", L("How to play", "طريقة اللعب"));
    put("labHome", icon("home"));
    attr("labHome", L("Return to camp", "العودة إلى المخيّم"));
    put("labActions", "");
    $("timePanel").hidden = !live();
    $("labReadout").hidden = !(live() || plan);
    $("labReadout").dir = ar ? "rtl" : "ltr";
    put(
      "trialName",
      trial === 1
        ? L("Trial 1 · Gaps", "التجربة ١ · بقع متفرّقة")
        : L("Trial 2 · Your plan", "التجربة ٢ · خطّتكِ")
    );
    put("pollen", icon("pollen") + L("Pollen paths", "مسارات اللقاح"));
    $("pollen").setAttribute("aria-pressed", String(pollen));
    $("splitLine").hidden = split.hidden = $("trialLabels").hidden = !comp;
    put(
      "nooraLens",
      phase === "award" ? '<img alt="" src="' + badge.src + '">' : ""
    );
    labelMotion();
    hoverLabels();
    showJourney(2, complete ? 3 : trial === 2 ? 2 : editing() ? 1 : 0);
    if (intro) {
      copy(
        L("Experiment 01", "التجربة ٠١") + "  /  " + butterfly,
        L("The Missing <em>Flowers</em>", "الأزهار <em>المفقودة</em>"),
        L(
          "Two flower patches will be cleared. Can you keep bees visiting the meadow?",
          "ستُزال بقعتان من الأزهار. هل يمكنكِ إبقاء النحل زائراً للمرج؟"
        )
      );
      action(
        "predict",
        L("Start experiment", "ابدئي التجربة"),
        () => go("predict"),
        "arrow"
      );
      action(
        "openHeat",
        L("02 · The Burning Mountain", "٠٢ · الجبل الملتهب"),
        () => burning.enter(true),
        "",
        false
      );
      action(
        "openNight",
        L("03 · The Stolen Night", "٠٣ · الليل المسروق"),
        () => nightLab.enter(true),
        "",
        false
      );
    } else if (phase === "predict") {
      copy(
        L("01  /  Make a prediction", "٠١  /  ضعي توقّعاً"),
        L("Will the bees come back?", "هل سيعود النحل؟"),
        L(
          "If we clear two patches, how will bee visits to this meadow change?",
          "إذا أزلنا بقعتين، فكيف سيتغيّر عدد زيارات النحل للمرج؟"
        )
      );
      votes().forEach((v, i) =>
        action(
          "vote" + i,
          v,
          () => {
            choice = i;
            go("clear");
          },
          "",
          false
        )
      );
    } else if (editing()) {
      const done = total() === 2,
        amount = num(total()) + " / " + num(2);
      copy(
        (plan
          ? L("03  /  Redesign", "٠٣  /  غيّري التوزيع")
          : L("02  /  Test your idea", "٠٢  /  اختبري توقّعكِ")) +
          "   ·   <bdi>" +
          amount +
          "</bdi>",
        done
          ? L("Ready to run the clock?", "هل أنتِ مستعدّة لتسريع الزمن؟")
          : plan
            ? L("Keep three neighbours together", "اتركي ثلاث بقع متجاورة")
            : L("Clear the two marked patches", "أزيلي البقعتين المحدّدتين"),
        done
          ? plan
            ? L(
                "Tap a cut patch to undo, or run your plan through next season.",
                "اضغطي على بقعة أزلتِها لاستعادتها، أو اختبري الخطة حتى الموسم المقبل."
              )
            : L(
                "Watch the bees, then look for new seedlings next season.",
                "راقبي النحل ثم ابحثي عن البادرات الجديدة في الموسم المقبل."
              )
          : plan
            ? pollen
              ? L(
                  "Clear two patches. Gold lines show where bees can make short flights.",
                  "أزيلي بقعتين. تبيّن الخطوط الذهبية مسارات الرحلات القصيرة."
                )
              : L(
                  "Choose two patches to clear. Switch on Pollen paths to see short flights.",
                  "اختاري بقعتين لإزالتهما. شغّلي مسارات اللقاح لرؤية الرحلات القصيرة."
                )
            : L(
                "Tap or swipe across the scissors to clear flowers in this simulation.",
                "اضغطي على علامتَي المقص أو مرّري إصبعكِ عليهما لإزالة الأزهار في المحاكاة."
              )
      );
      action(
        "simulate",
        L("Run time", "سرّعي الزمن"),
        () => {
          stage = 0;
          running = !still;
          hold = 1.25;
          go("watch");
        },
        "clock"
      ).disabled = !done;
    } else if (live()) {
      put("timeLabels", "");
      steps().forEach((step, i) => {
        const b = document.createElement("button");
        b.textContent = step;
        b.dataset.short = ar
          ? ["يوم ١", "أسبوع ١", "شهر ١", "موسم جديد"][i]
          : ["Day 1", "Week 1", "Month 1", "Next season"][i];
        b.onclick = () => seek(i);
        $("timeLabels").append(b);
      });
      attr("season", L("Move through the season", "تنقّلي عبر الموسم"));
      index = -1;
      updateTime();
    } else if (comp) {
      const names = [
        L("First trial", "التجربة الأولى"),
        L("Your plan", "خطتكِ"),
      ];
      [...$("trialLabels").children].forEach((el, i) => {
        el.textContent =
          names[i] +
          " · " +
          num(i ? meadowModel(mask).seedlings : reference.seedlings) +
          " " +
          L("seedlings", "بادرات");
        el.dir = ar ? "rtl" : "ltr";
      });
      attr(
        "compare",
        L("Drag to compare the trials", "اسحبي للمقارنة بين التجربتين")
      );
      copy(
        L("04  /  Compare", "٠٤  /  قارني"),
        L("Same area. More seedlings.", "المساحة نفسها وبادرات أكثر"),
        L(
          "Drag the divider. Which plan helped pollen travel between flowers?",
          "اسحبي الفاصل. أيّ خطة ساعدت على انتقال حبوب اللقاح بين الأزهار؟"
        )
      );
      action(
        "isolated",
        L("First trial", "التجربة الأولى"),
        () => {
          put(
            "labText",
            L(
              "Look for the gold paths. In the first trial the gaps were wider than our short flights. Try again.",
              "ابحثي عن المسارات الذهبية. في التجربة الأولى كانت الفراغات أوسع من مسافة الرحلات القصيرة. حاولي مجدّداً."
            )
          );
        },
        "",
        false
      );
      action(
        "connected",
        L("My plan", "خطتي"),
        () => {
          complete = true;
          go("award");
        },
        "tick"
      );
    } else {
      copy(
        L("Field badge earned", "حصلتِ على شارة ميدانية"),
        L("Pollinator Protector", "حامية الملقّحات"),
        L(
          "You grew " +
            num(meadowModel(mask).seedlings) +
            " seedlings instead of " +
            num(reference.seedlings) +
            " in our model. Keeping flowers close helped bees carry pollen. Real bees fly different distances.",
          "نمت " +
            num(meadowModel(mask).seedlings) +
            " بادرات بدلاً من " +
            num(reference.seedlings) +
            " في المحاكاة. ساعد تقارب الأزهار النحل على نقل اللقاح. في الطبيعة تختلف مسافات طيران النحل."
        )
      );
      action(
        "nextHeat",
        L("The Burning Mountain", "الجبل الملتهب"),
        () => burning.enter(true),
        "arrow"
      );
      action("replayLab", L("Replay", "إعادة"), reset, "back", false);
      action(
        "saveBadge",
        L("Save field card", "احفظي البطاقة"),
        saveCard,
        "book",
        false
      );
      action("finishLab", L("Camp", "المخيّم"), leave, "home", false);
    }
    resize();
  }
  function go(next) {
    phase = next;
    drag = null;
    labCopy();
    wake();
  }
  function choose(i, undo = true) {
    if (!editing() || i < 0 || i > 4) return;
    if (rewinding > 0) {
      rewinding = 0;
      coverage.fill(1);
    }
    const bit = 1 << i;
    if (
      (phase === "clear" && (!(first & bit) || mask & bit)) ||
      (!undo && mask & bit)
    )
      return;
    if (!(mask & bit) && total() === 2) return;
    soundscape.play("leaves", mask & bit ? .85 : 1.1);
    mask ^= bit;
    if (still) coverage = meadowModel(mask).plots.map(Number);
    labCopy();
    wake();
  }
  function rewind() {
    stage = 0;
    running = false;
    mask = 0;
    trial = 2;
    pollen = true;
    rewinding = still ? 0 : 1;
    if (still) coverage.fill(1);
    soundscape.play("flutter",.8);
    go("design");
  }
  function reset() {
    choice = null;
    mask = 0;
    trial = 1;
    index = -1;
    stage = 0;
    clock = 0.92;
    running = false;
    pollen = false;
    complete = false;
    hold = 0;
    coverage = [1, 1, 1, 1, 1];
    rewinding = 0;
    split.value = 50;
    $("splitLine").style.left = "50%";
    go("intro");
  }
  async function enter(fromJournal = false) {
    if (!(await meadow.ready)) {
      card(
        "retry",
        L("Nature Lab", "مختبر الطبيعة"),
        L("The meadow could not load", "تعذّر تحميل المرج"),
        "<p>" +
          L("Reload to try again.", "أعيدي التحميل للمحاولة مجدّداً.") +
          "</p>",
        [[L("Reload", "أعيدي التحميل"), () => location.reload(), true]]
      );
      return;
    }
    if (fromJournal) finishedLens = true;
    else {
      photos.clear();
      finishedLens = false;
    }
    stopLens();
    cancel();
    cancelAnimationFrame(loopId);
    loopId = 0;
    playing = false;
    modal.close();
    $("home").hidden = $("field").hidden = $("briefing").hidden = true;
    field.hidden = false;
    window.scrollTo(0, 0);
    last = 0;
    reset();
    field.tabIndex = -1;
    field.focus({ preventScroll: true });
  }
  function leave() {
    cancelAnimationFrame(raf);
    raf = 0;
    running = false;
    drag = null;
    last = 0;
    field.hidden = true;
    home();
  }
  function help() {
    card(
      "labHelp",
      L("Nature Lab  /  Masfout", "مختبر الطبيعة  /  مصفوت"),
      L("How the meadow works", "كيف يعمل المرج؟"),
      "<p>" +
        L(
          "Predict, clear the two marked patches and move the clock to next season. Rewind and clear two different patches. Tap a cleared plot to restore it in your own trial.",
          "توقّعي النتيجة، وأزيلي البقعتين المحدّدتين وحرّكي الزمن حتى الموسم المقبل. أعيدي الزمن وأزيلي بقعتين أخريين. اضغطي على بقعة أزلتِها في تجربتك لاستعادتها."
        ) +
        "</p><p>" +
        L(
          "In this model, each remaining patch grows one seedling. A pair of neighbours adds one to each patch because bees carry pollen between them. Real bees can cross gaps. Weather, soil and other pollinators matter too.",
          "في هذا النموذج تنمو بادرة في كل بقعة متبقية. تضيف كل بقعتين متجاورتين بادرة لكلّ منهما بفضل نقل اللقاح. يمكن للنحل في الطبيعة عبور الفراغات، ويؤثر أيضاً الطقس والتربة وملقّحات أخرى."
        ) +
        "</p><p>" +
        L(
          "Use Tab and Enter to choose. Arrow keys move the sliders. P pauses motion. Use Next to advance one observation at a time.",
          "استخدمي مفتاحي Tab وEnter للاختيار، والأسهم لتحريك المؤشر، وP لإيقاف الحركة. اضغطي على التالي للتقدّم خطوة بخطوة."
        ) +
        "</p>",
      [[L("Continue", "متابعة"), dismiss, true]]
    );
  }
  function resize() {
    if (!active()) return;
    W = surface.clientWidth;
    H = surface.clientHeight;
    if (!W || !H) return;
    const ratio = Math.min(
      devicePixelRatio || 1,
      2,
      Math.sqrt(2900000 / (W * H))
    );
    if (
      surface.width !== Math.round(W * ratio) ||
      surface.height !== Math.round(H * ratio)
    ) {
      surface.width = Math.round(W * ratio);
      surface.height = Math.round(H * ratio);
    }
    ctx.setTransform(surface.width / W, 0, 0, surface.height / H, 0, 0);
    position();
    paint();
  }
  function paint() {
    if (!active() || !W || !H) return;
    const comp = phase === "compare";
    meadow.render(ctx, W, H, clock, {
      coverage,
      stage: rewinding > 0 ? rewinding * 3 : stage,
      pollen: pollen || comp,
      dolly: phase === "intro" ? 0.55 - 0.45 * Math.cos(clock * 0.34) : 0,
    });
    if (comp) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, (W * split.value) / 100, H);
      ctx.clip();
      meadow.render(ctx, W, H, clock, {
        coverage: reference.plots.map(Number),
        stage: 3,
      });
      ctx.restore();
    }
  }
  function tick(now) {
    raf = 0;
    if (!active() || document.hidden || modal.open) {
      last = 0;
      return;
    }
    if (last && now - last < 29) {
      wake();
      return;
    }
    const dt = last ? Math.min(0.095, (now - last) * 0.001) : 0;
    last = now;
    if (!still) clock += dt;
    if (running) {
      if (hold > 0) hold -= dt;
      else {
        stage = Math.min(3, stage + dt * (stage >= 2 ? 0.41 : 0.56));
        if (Math.floor(stage) > index) {
          if (index === 0) soundscape.play("bee",1,.74);
          if (index === 2) soundscape.play("leaves",.82,.65);
          hold = 1.72;
        }
        if (stage === 3) {
          running = false;
          labelMotion();
        }
        updateTime();
      }
    }
    rewinding = Math.max(0, rewinding - dt * 1.14);
    coverage = coverage.map((v, i) =>
      clamp(
        v +
          ((mask >> i) & 1 ? -1 : 1) *
            (still ? 1 : dt * (rewinding ? 1.24 : 2.46)),
        0,
        1
      )
    );
    paint();
    if (!still || running) wake();
    else last = 0;
  }
  function wake() {
    if (!raf && active() && !document.hidden && !modal.open)
      raf = requestAnimationFrame(tick);
  }
  for (let i = 0; i < 5; i++) {
    const b = document.createElement("button");
    b.id = "patch" + i;
    b.className = "bed";
    b.dataset.i = i;
    b.onclick = e => {
      if (e.detail === 0) choose(i);
    };
    beds.append(b);
    targets.push(b);
  }
  beds.onpointerdown = e => {
    if (!editing() || !e.isPrimary || e.button !== 0) return;
    drag = { id: e.pointerId, seen: new Set() };
    beds.setPointerCapture(e.pointerId);
    brush(e);
  };
  function brush(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const p = targets.findIndex(b => {
      if (b.hidden) return false;
      const r = b.getBoundingClientRect();
      return (
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom
      );
    });
    if (p < 0 || drag.seen.has(p)) return;
    choose(p, !drag.seen.size);
    drag.seen.add(p);
  }
  beds.onpointermove = brush;
  beds.onpointerup =
    beds.onpointercancel =
    beds.onlostpointercapture =
      () => {
        drag = null;
      };
  slider.oninput = () => seek(+slider.value / 100);
  split.oninput = () => {
    $("splitLine").style.left = split.value + "%";
    paint();
  };
  $("runTime").onclick = play;
  $("labLang").onclick = () => {
    ar = !ar;
    sync();
    labCopy();
  };
  $("labHelp").onclick = help;
  $("pollen").onclick = () => {
    pollen = !pollen;
    if (editing()) labCopy();
    $("pollen").setAttribute("aria-pressed", String(pollen));
    paint();
  };
  $("labMotion").onclick = () => {
    still = !still;
    if (still) {
      running = false;
      rewinding = 0;
    }
    motionLabel();
    labelMotion();
    wake();
  };
  $("labHome").onclick = () => {
    if ((phase === "intro" && !photos.size) || complete) return leave();
    card(
      "labExit",
      L("Nature Lab", "مختبر الطبيعة"),
      L("Return to camp?", "العودة إلى المخيّم؟"),
      "<p>" +
        L(
          "This clears the experiment and field journal.",
          "سيؤدي هذا إلى مسح التجربة ودفتر الملاحظات."
        ) +
        "</p>",
      [
        [L("Stay here", "البقاء هنا"), dismiss, true],
        [L("Back to camp", "العودة إلى المخيّم"), leave],
      ]
    );
  };
  document.addEventListener("keydown", e => {
    if (
      !active() ||
      modal.open ||
      e.repeat ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey
    )
      return;
    if (e.key === "Escape") $("labHome").click();
    if (e.key.toLowerCase() === "p") $("labMotion").click();
  });
  document.addEventListener("visibilitychange", () => {
    last = 0;
    wake();
  });
  motionPref.addEventListener("change", () => {
    if (active()) {
      running = false;
      labelMotion();
      wake();
    }
  });
  modal.addEventListener("close", () => {
    last = 0;
    wake();
  });
  new ResizeObserver(resize).observe(surface);
  $("balance").onclick = () => enter();
  meadow.ready.then(() => {
    $("balance").disabled = false;
    if (location.hash === "#flowers" || document.body.hasAttribute("data-lab"))
      enter();
  });
  return { enter };
})();
