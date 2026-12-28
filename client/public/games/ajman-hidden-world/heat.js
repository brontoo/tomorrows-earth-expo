const burning = (() => {
  const { sites, names, dawn, model, smooth, mix } = sunLab;
  Object.assign(paths, {
    thermal:
      "M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M10 13V8a2 2 0 0 1 4 0v5a3 3 0 1 1-4 0M12 12v3",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",
    turn: "M21 4v6h-6m6 0a9 9 0 1 0-3 9M9 9h6v6H9z",
  });
  const root = $("burn"),
    screen = $("ledge"),
    c = screen.getContext("2d", { alpha: false });
  const pins = [],
    tools = [],
    empty = () => [-1, -1, -1, -1],
    right = Math.PI / 2;
  let arrivals = [],
    phase,
    time = 0,
    frame = 0,
    last = 0,
    w = 0,
    h = 0,
    thermal = false,
    heat = 0,
    plan,
    active,
    angle,
    target,
    day,
    playingDay,
    back,
    drag,
    notice,
    bad,
    fromFlowers = false;
  const showing = () => !root.hidden;
  const labels = () => [
    L("Rock", "صخرة"),
    L("Shrub", "شجيرة"),
    L("Shade sail", "مظلّة"),
  ];
  const site = i => (i === 3 ? L("Sun rock", "صخرة التشمّس") : names[i]);
  const temp = t => '<bdi dir="ltr">' + num(t) + "°C</bdi>";
  const step = () =>
    phase === "survey" || phase === "scan" || phase === "found";
  const go = s => {
    if (s === "found" || s === "check") soundscape.play("confirm");
    phase = s;
    notice = "";
    bad = false;
    drag = null;
    refresh();
    wake();
  };
  const nowData = () => {
    const run = phase === "day";
    const hour = run ? 9 + day * 5 : step() ? 9 : 14;
    const loss = run ? smooth((day - 0.05) / 0.32) : 0;
    const layout = run || step() ? dawn : plan;
    const data = model(layout, angle, hour, loss);
    return {
      hour,
      loss,
      plan: layout,
      angle,
      data,
      phase,
      heat,
      arrival:
        phase === "build" && !still
          ? arrivals.map(start => smooth((time - start) / 0.29))
          : [],
      escape: run ? (day - 0.32) / 0.62 : step() ? 0 : 1,
      back,
      hover: drag?.hover,
      bad,
      draft: (run && playingDay) || angle !== target,
    };
  };
  function resize() {
    if (!showing()) return;
    w = screen.clientWidth;
    h = screen.clientHeight;
    if (!w || !h) return;
    const d = Math.min(2, devicePixelRatio || 1, Math.sqrt(2900000 / (w * h)));
    if (
      screen.width !== Math.round(w * d) ||
      screen.height !== Math.round(h * d)
    ) {
      screen.width = Math.round(w * d);
      screen.height = Math.round(h * d);
    }
    c.setTransform(screen.width / w, 0, 0, screen.height / h, 0, 0);
    paint();
  }
  function paint() {
    if (!showing() || !w || !h) return;
    const data = nowData();
    mountainArt.draw(c, w, h, time, data);
    if (phase === "day" || angle !== target || phase === "build")
      readings(data.data);
  }
  function readings(data = nowData().data) {
    pins.forEach((p, i) => {
      const t = data.readings[i],
        cool = t <= 35,
        occupied = phase === "build" && plan[i] >= 0;
      const inner =
        "<bdi>" + (i === 3 ? icon("sun") : site(i)) + "</bdi> " + temp(t);
      if (p.dataset.t !== String(t)) {
        p.innerHTML = inner;
        p.dataset.t = t;
      }
      const label =
        site(i) +
        " · " +
        num(t) +
        "°C" +
        (occupied ? " · " + labels()[plan[i]] : "");
      if (p.getAttribute("aria-label") !== label)
        p.setAttribute("aria-label", label);
      p.classList.toggle("cold", cool);
      p.classList.toggle("filled", occupied);
      p.classList.toggle("picked", occupied && active === plan[i]);
    });
    if (phase === "day") {
      const min = Math.round(day * 300);
      $("sunTime").textContent =
        String(9 + Math.floor(min / 60)).padStart(2, "0") +
        ":" +
        String(min % 60).padStart(2, "0");
      $("sunRange").value = min;
      $("sunRange").setAttribute("aria-valuetext", $("sunTime").textContent);
      $("sunRange").style.setProperty("--f", day * 100 + "%");
    }
  }
  function modeLabels() {
    put("heatMotion", icon(still ? "resume" : "pause"));
    attr(
      "heatMotion",
      still
        ? L("Resume motion", "استئناف الحركة")
        : L("Pause motion", "إيقاف الحركة مؤقتاً")
    );
    put(
      "infra",
      icon(thermal ? "sun" : "thermal") +
        (thermal
          ? L("Natural view", "رؤية طبيعية")
          : L("Thermal vision", "رؤية حرارية"))
    );
    $("infra").setAttribute("aria-pressed", String(thermal));
    $("scaleHeat").hidden = !thermal;
    put("dayPlay", icon(playingDay ? "pause" : day === 1 ? "back" : "resume"));
    attr(
      "dayPlay",
      playingDay
        ? L("Pause clock", "أوقفي الزمن")
        : L("Play clock", "شغّلي الزمن")
    );
    root.classList.toggle("quiet", still);
  }
  function say(k, title, detail) {
    put("heatStep", k);
    put("heatHeading", title);
    put("heatDetail", detail);
  }
  function button(id, label, click, svg = "", main = true) {
    const b = document.createElement("button");
    b.id = id;
    if (main) b.className = "gold";
    b.innerHTML =
      (svg && svg !== "arrow" ? icon(svg) : "") +
      "<span>" +
      label +
      "</span>" +
      (svg === "arrow" ? icon("arrow") : "");
    b.onclick = click;
    $("heatActions").append(b);
    return b;
  }
  function dayWords() {
    const hot = day === 1;
    say(
      L("02  /  Time lapse", "٠٢  /  تسريع الزمن"),
      hot
        ? L("Too hot to cross", "الأرض حارّة جداً للعبور")
        : L("Where did the shade go?", "أين اختفى الظل؟"),
      hot
        ? L(
            "Without cover, the beetle retreats and the lizard leaves the open rock. Build a cooler crossing.",
            "دون غطاء تتراجع الخنفساء وتغادر السحلية الصخر المكشوف. صمّمي ممراً أبرد."
          )
        : L(
            "A simulated building project removes the rock and shrub. Move the clock to 14:00 and watch the animals.",
            "يزيل مشروع بناء افتراضي الصخرة والشجيرة. حرّكي الساعة إلى ١٤:٠٠ وراقبي الحيوانين."
          )
    );
    $("buildShade").disabled = !hot;
  }
  function hint() {
    const count = plan.filter(k => k >= 0).length;
    if (plan[3] !== -1)
      return L(
        "The sun rock needs light. Move its shelter to a lettered site.",
        "تحتاج صخرة التشمّس إلى الضوء. انقلي الغطاء إلى موقع يحمل حرفاً."
      );
    if (count < 3)
      return L(
        "Tap a tool, then a letter. Cool A, B and C to 35°C or less. Leave the sun rock warm.",
        "اختاري أداة ثم اضغطي على حرف. برّدي المواقع A وB وC إلى ٣٥°م أو أقل واتركي صخرة التشمّس دافئة."
      );
    if (!bad)
      return L(
        "Test the whole crossing for hot gaps. Tap a tool and another site to swap shelters.",
        "اختبري الممرّ بحثاً عن فجوات حارّة. اضغطي على أداة ثم موقع آخر لتبديل المأويين."
      );
    if (plan[1] !== 2)
      return L(
        "The gaps are too wide. Move the long shade sail to B to reach both sides.",
        "الفجوات واسعة. انقلي المظلّة الطويلة إلى B لتصل إلى الجانبين."
      );
    if (target === right)
      return L(
        "The sail shades the sun rock. Rotate it to connect the two cool spots instead.",
        "تظلّل المظلّة صخرة التشمّس. أديريها لربط البقعتين الباردتين."
      );
    return L(
      "Test the whole crossing. Even a short hot gap can separate two cool shelters.",
      "اختبري الممرّ بأكمله. قد تفصل فجوة حارّة قصيرة بين مأويين باردين."
    );
  }
  function refresh() {
    root.dataset.phase = phase;
    if (still) heat = +thermal;
    const intro = phase === "intro",
      build = phase === "build",
      run = phase === "day",
      result = phase === "award";
    put("heatEmblem", icon("crest"));
    put("heatPlace", L("AJMAN  /  MASFOUT", "عجمان  /  مصفوت"));
    put(
      "heatTitle",
      intro
        ? L("Nature Lab", "مختبر الطبيعة")
        : L("The Burning Mountain", "الجبل الملتهب")
    );
    put("heatLang", L("عربي", "EN"));
    attr("heatLang", L("العربية", "English"));
    put("heatHome", icon("home"));
    attr("heatHome", L("Back to camp", "العودة إلى المخيّم"));
    put("heatHelp", icon("help"));
    attr("heatHelp", L("How to play", "طريقة اللعب"));
    $("heatDay").hidden = !run;
    $("heatKit").hidden = !build;
    $("heatHud").hidden = intro;
    $("heatStatus").hidden = intro;
    $("heatHud").dir = $("heatStatus").dir = ar ? "rtl" : "ltr";
    $("sites").hidden =
      intro || phase === "survey" || phase === "return" || result;
    put("heatActions", "");
    put(
      "heatPortrait",
      result ? '<img alt="" src="' + mountainArt.badge.src + '">' : ""
    );
    const data = nowData().data;
    pins.forEach((p, i) => {
      p.disabled = !(phase === "scan" || build);
      p.dataset.t = "";
      p.classList.toggle("sunspot", i === 3);
      p.classList.toggle("pinHint", phase === "found" && i === 0);
    });
    put(
      "heatStatus",
      icon("clock") +
        "<span>" +
        (run
          ? L("Surface heat", "حرارة السطح")
          : step()
            ? L("09:00 · Morning", "٠٩:٠٠ · صباحاً")
            : L("14:00 · Afternoon", "١٤:٠٠ · ظهراً")) +
        "</span>"
    );
    modeLabels();
    if (intro) {
      say(
        L(
          "Experiment 02  /  The Butterfly Effect",
          "التجربة ٠٢  /  تأثير الفراشة"
        ),
        L("The Burning <em>Mountain</em>", "الجبل <em>الملتهب</em>"),
        L(
          "The rocks are heating up. Can you keep a beetle and a lizard safe through the afternoon?",
          "تزداد الصخور سخونة. هل يمكنكِ حماية خنفساء وسحلية من حرارة الظهيرة؟"
        )
      );
      button(
        "startHeat",
        L("Start experiment", "ابدئي التجربة"),
        () => go("survey"),
        "arrow"
      );
    } else if (phase === "survey") {
      say(
        L("01  /  Scan the ledge", "٠١  /  افحصي الصخور"),
        L("Find the coolest shelter", "ابحثي عن أبرد مأوى"),
        L(
          "A beetle needs a cool hiding place. Switch on thermal vision to compare surface temperatures.",
          "تحتاج الخنفساء إلى مخبأ بارد. شغّلي الرؤية الحرارية لمقارنة درجات حرارة السطح."
        )
      );
      button(
        "scanHeat",
        L("Thermal vision", "رؤية حرارية"),
        toggleView,
        "thermal"
      );
    } else if (phase === "scan") {
      say(
        L("01  /  Surface temperatures", "٠١  /  درجات حرارة السطح"),
        L("Where should the beetle shelter?", "أين تختبئ الخنفساء؟"),
        notice ||
          L(
            "Tap the lowest temperature. Blue marks cooler ground. Red and yellow mark hotter ground.",
            "اضغطي على أقل درجة حرارة. الأزرق للأرض الأبرد والأحمر والأصفر للأرض الأكثر حرارة."
          )
      );
    } else if (phase === "found") {
      say(
        L("Cool shelter found", "وجدتِ مأوى بارداً"),
        L("Shade slows heating", "الظلّ يبطئ التسخين"),
        L(
          "The rock blocks sunlight. What happens if construction removes both shelters?",
          "تحجب الصخرة أشعة الشمس. ماذا يحدث إذا أزالت أعمال البناء المأويين؟"
        )
      );
      button(
        "heatForward",
        L("Advance time", "سرّعي الزمن"),
        () => {
          thermal = true;
          playingDay = !still;
          go("day");
        },
        "clock"
      );
    } else if (run) {
      attr("sunRange", L("Simulated time of day", "الوقت في المحاكاة"));
      put("skipDay", L("Skip to 14:00", "إلى ١٤:٠٠"));
      button(
        "buildShade",
        L("Restore shade", "أعيدي الظلّ"),
        () => {
          playingDay = false;
          thermal = false;
          go("build");
        },
        "arrow"
      );
      dayWords();
    } else if (build) {
      const n = plan.filter(k => k >= 0).length;
      say(
        L("03  /  Habitat design", "٠٣  /  تصميم الموطن") +
          " · <bdi>" +
          num(n) +
          " / " +
          num(3) +
          "</bdi>",
        bad
          ? L("There’s still a hot gap", "لا تزال هناك فجوة حارّة")
          : L("Connect the shade", "صِلي بين مناطق الظلّ"),
        notice || hint()
      );
      tools.forEach((b, k) => {
        b.querySelector("span").textContent = labels()[k];
        b.classList.toggle("used", plan.includes(k));
        b.setAttribute("aria-pressed", String(k === active));
        attr(
          b.id,
          labels()[k] + (plan.includes(k) ? " · " + site(plan.indexOf(k)) : "")
        );
      });
      put(
        "turn",
        icon("turn") + "<span>" + L("Rotate sail", "أديري المظلّة") + "</span>"
      );
      attr("turn", L("Rotate shade sail 90°", "أديري المظلّة ٩٠ درجة"));
      $("turn").disabled = !plan.includes(2);
      put("heatReset", icon("back"));
      attr("heatReset", L("Reset shelters", "إعادة ضبط المآوي"));
      button(
        "testShade",
        L("Test shade", "اختبري الظلّ"),
        test,
        "thermal"
      ).disabled = n < 3;
    } else if (phase === "check") {
      say(
        L("04  /  Afternoon test", "٠٤  /  اختبار الظهيرة"),
        L("A continuous cool crossing", "ممرّ بارد متّصل"),
        L(
          "The hottest point along the crossing is " +
            temp(data.peak) +
            ". The sun rock stays at " +
            temp(data.readings[3]) +
            " so the lizard can warm up when needed.",
          "أعلى درجة على الممرّ " +
            temp(data.peak) +
            "، وتبقى صخرة التشمّس عند " +
            temp(data.readings[3]) +
            " لتتدفّأ السحلية عند الحاجة."
        )
      );
      button(
        "watchReturn",
        L("Watch wildlife", "راقبي الحيوانين"),
        () => {
          thermal = false;
          back = still ? 1 : 0;
          go(still ? "award" : "return");
        },
        "arrow"
      );
    } else if (phase === "return") {
      say(
        L("04  /  Wildlife watch", "٠٤  /  مراقبة الحياة البرية"),
        L("The animals return", "عودة الحيوانين"),
        L(
          "The beetle heads for cover. The lizard can move between shade and sun.",
          "تتجه الخنفساء إلى المأوى، ويمكن للسحلية التنقّل بين الظل والشمس."
        )
      );
      button("skipReturn", L("See results", "النتائج"), finish, "arrow");
    } else {
      say(
        L("Field badge earned", "حصلتِ على شارة ميدانية"),
        L("Habitat Engineer", "مهندسة الموائل"),
        L(
          "Peak crossing temperature fell from " +
            temp(model(empty(), 0).peak) +
            " to " +
            temp(data.peak) +
            " in this model. You kept a sunny spot for basking.",
          "انخفضت أعلى حرارة على الممرّ من " +
            temp(model(empty(), 0).peak) +
            " إلى " +
            temp(data.peak) +
            " في المحاكاة. وأبقيتِ بقعة مشمسة للتدفئة."
        )
      );
      button(
        "nextNight",
        L("The Stolen Night", "الليل المسروق"),
        () => nightLab.enter(true),
        "arrow"
      );
      button(
        "heatCard",
        L("Save field card", "احفظي البطاقة"),
        saveCard,
        "book",
        false
      );
      button("heatReplay", L("Replay", "إعادة"), reset, "back", false);
      button("heatFinish", L("Camp", "المخيّم"), leave, "home", false);
    }
    readings(data);
    resize();
    wake();
  }
  function finish() {
    back = 1;
    go("award");
  }
  function test() {
    if (plan.filter(k => k >= 0).length < 3) return;
    angle = target;
    const data = model(plan, angle);
    thermal = true;
    if (data.pass) {
      go("check");
      return;
    }
    bad = true;
    notice = hint();
    refresh();
  }
  function chooseSite(i) {
    if (phase === "scan") {
      const a = nowData().data.readings;
      if (a[i] === Math.min(...a)) go("found");
      else {
        notice = L(
          site(i) +
            " reads " +
            temp(a[i]) +
            ". Look for a lower number under cover.",
          "تبلغ الحرارة في " +
            site(i) +
            " " +
            temp(a[i]) +
            ". ابحثي عن رقم أقل تحت غطاء."
        );
        refresh();
      }
      return;
    }
    if (phase !== "build") return;
    if (active < 0) {
      if (plan[i] >= 0) {
        active = plan[i];
        notice = L(
          "Tap another site to move or swap this shelter.",
          "اضغطي على موقع آخر لنقل المأوى أو تبديله."
        );
      } else
        notice = L(
          "Choose a shelter below, then tap a site.",
          "اختاري مأوى في الأسفل، ثم اضغطي على موقع."
        );
    } else {
      const before = plan.indexOf(active);
      if (before === i) {
        active = -1;
      } else {
        if (before !== -1) {
          plan[before] = plan[i];
          arrivals[before] = time;
        }
        arrivals[i] = time;
        soundscape.play(["stone","leaves","flutter"][active]);
        plan[i] = active;
        active = tools.findIndex((_, k) => !plan.includes(k));
      }
      notice = "";
    }
    bad = false;
    refresh();
  }
  function toggleView() {
    soundscape.play(thermal ? "switch" : "thermal");
    thermal = !thermal;
    if (phase === "survey") {
      thermal = true;
      go("scan");
    }
    if (still) heat = +thermal;
    modeLabels();
    paint();
    wake();
  }
  function seek(n) {
    day = n;
    playingDay = false;
    modeLabels();
    dayWords();
    paint();
  }
  function reset() {
    arrivals = [];
    time = day = heat = back = last = 0;
    plan = empty();
    angle = target = right;
    thermal = playingDay = false;
    active = 0;
    go("intro");
  }
  async function enter(keep = false) {
    if (!(await mountainArt.ready)) {
      card(
        "heatError",
        L("Nature Lab", "مختبر الطبيعة"),
        L("The mountain did not load", "تعذّر تحميل الجبل"),
        "<p>" +
          L("Reload and try again.", "أعيدي التحميل ثم حاولي مجدّداً.") +
          "</p>",
        [[L("Reload", "إعادة التحميل"), () => location.reload(), true]]
      );
      return;
    }
    fromFlowers = keep;
    if (!keep) {
      photos.clear();
      finishedLens = false;
    }
    stopLens();
    cancel();
    cancelAnimationFrame(loopId);
    loopId = 0;
    playing = false;
    modal.close();
    for (const id of ["home", "field", "briefing", "eco"]) $(id).hidden = true;
    root.hidden = false;
    window.scrollTo(0, 0);
    reset();
    root.focus({ preventScroll: true });
  }
  function leave() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    drag = null;
    root.hidden = true;
    home();
  }
  function help() {
    card(
      "thermalHelp",
      L("Nature Lab  /  Masfout", "مختبر الطبيعة  /  مصفوت"),
      L("A place to cool down", "مكان للتبريد"),
      "<p>" +
        L(
          "Find the lowest surface temperature. Move the clock to 14:00, then drag shelters or tap a tool and a site. To swap two shelters, select the tool already in use and tap another site. Rotate the sail to change its shadow.",
          "اعثري على أدنى حرارة للسطح. حرّكي الساعة إلى ١٤:٠٠. اسحبي المأوى أو اضغطي على أداة ثم موقع. للتبديل، اختاري أداة مستخدمة ثم اضغطي على موقع آخر. أديري المظلّة لتغيير ظلّها."
        ) +
        "</p><p>" +
        L(
          "Keep the entire A–B–C crossing at or below 35°C and the sun rock at or above 40°C. The numbers are game targets for simulated surface temperatures. Real animals have different needs. Never move rocks or handle wildlife at the site.",
          "أبقي الممرّ A–B–C بأكمله عند ٣٥ درجة أو أقل وصخرة التشمّس عند ٤٠ درجة أو أكثر. هذه أهداف لحرارة السطح في المحاكاة وتختلف احتياجات الحيوانات في الطبيعة. لا تحرّكي الصخور ولا تلمسي الحيوانات البرية."
        ) +
        "</p><p>" +
        L(
          "Use Tab and Enter to select, arrows for time and P for motion.",
          "استخدمي Tab وEnter للاختيار، والأسهم للوقت، وP للحركة."
        ) +
        "</p>",
      [[L("Continue", "متابعة"), dismiss, true]]
    );
  }
  function animateMountain(now) {
    frame = 0;
    if (!showing() || modal.open || document.hidden) {
      last = 0;
      return;
    }
    if (last && now - last < 29) {
      wake();
      return;
    }
    const dt = last ? Math.min(0.09, (now - last) / 1000) : 0;
    last = now;
    if (!still) time += dt;
    if (phase === "day" && playingDay) {
      day = Math.min(1, day + dt / 7.6);
      if (day === 1) {
        playingDay = false;
        modeLabels();
        dayWords();
      }
    }
    if (phase === "return" && !still) {
      back = Math.min(1, back + dt / 3.9);
      if (back === 1) {
        finish();
        return;
      }
    }
    const delta = still ? 1 : dt * 2.3;
    heat += clamp(+thermal - heat, -delta, delta);
    const turn = still ? right : dt * 3.3;
    angle += clamp(target - angle, -turn, turn);
    paint();
    if (!still || playingDay) wake();
    else last = 0;
  }
  function wake() {
    if (!frame && showing() && !modal.open && !document.hidden)
      frame = requestAnimationFrame(animateMountain);
  }
  for (let i = 0; i < 4; i++) {
    const b = document.createElement("button");
    b.id = "site" + i;
    b.style.left = sites[i][0] / 10 + "%";
    b.style.top = sites[i][1] / 6 + "%";
    b.onclick = () => chooseSite(i);
    $("sites").append(b);
    pins.push(b);
  }
  function aim(e) {
    const r = screen.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    let nearest = -1,
      distance = 1;
    pins.forEach((p, i) => {
      const dx = (x - (w * sites[i][0]) / 1000) / (w * 0.142),
        dy = (y - (h * sites[i][1]) / 600) / (h * 0.169);
      const d = dx * dx + dy * dy;
      if (d < distance) {
        distance = d;
        nearest = i;
      }
    });
    drag.hover = { x, y, k: active };
    pins.forEach((p, i) => p.classList.toggle("over", i === nearest));
    paint();
    return nearest;
  }
  for (let k = 0; k < 3; k++) {
    const b = document.createElement("button");
    b.id = "tool" + k;
    b.innerHTML = '<canvas width="120" height="98"></canvas><span></span>';
    tools.push(b);
    $("supply").append(b);
    mountainArt.ready.then(ok => {
      if (ok) mountainArt.thumbnail(b.firstChild, k);
    });
    function select() {
      active = k;
      notice = "";
      bad = false;
      refresh();
    }
    b.onclick = e => {
      if (!e.detail) select();
    };
    b.onpointerdown = e => {
      if (e.button !== 0 || !e.isPrimary) return;
      select();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      b.setPointerCapture(e.pointerId);
    };
    b.onpointermove = e => {
      if (
        drag &&
        drag.id === e.pointerId &&
        Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7
      )
        aim(e);
    };
    b.onpointerup = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const pick = drag.hover ? aim(e) : -1;
      drag = null;
      pins.forEach(p => p.classList.remove("over"));
      if (pick >= 0) chooseSite(pick);
      else paint();
    };
    b.onlostpointercapture = b.onpointercancel = () => {
      if (drag) {
        drag = null;
        pins.forEach(p => p.classList.remove("over"));
        paint();
      }
    };
  }
  $("turn").onclick = () => {
    soundscape.play("flutter", .85);
    target = target === 0 ? right : 0;
    bad = false;
    notice = "";
    if (still) angle = target;
    refresh();
  };
  $("heatReset").onclick = () => {
    plan = empty();
    active = 0;
    angle = target = right;
    go("build");
  };
  $("sunRange").oninput = e => seek(+e.target.value / 300);
  $("skipDay").onclick = () => seek(1);
  $("dayPlay").onclick = () => {
    if (day >= 1) day = 0;
    playingDay = !playingDay;
    dayWords();
    modeLabels();
    wake();
  };
  $("infra").onclick = toggleView;
  $("heatLang").onclick = () => {
    ar = !ar;
    notice = "";
    sync();
    refresh();
  };
  $("heatMotion").onclick = () => {
    still = !still;
    if (still) playingDay = false;
    motionLabel();
    modeLabels();
    wake();
  };
  $("heatHelp").onclick = help;
  $("heatHome").onclick = () => {
    if (phase === "award" || (phase === "intro" && !fromFlowers))
      return leave();
    card(
      "exitHeat",
      L("Nature Lab", "مختبر الطبيعة"),
      L("Return to camp?", "العودة إلى المخيّم؟"),
      "<p>" +
        L(
          "This clears your experiment and journal.",
          "سيؤدي هذا إلى مسح التجربة ودفتر الملاحظات."
        ) +
        "</p>",
      [
        [L("Keep playing", "تابعي اللعب"), dismiss, true],
        [L("Camp", "المخيّم"), leave],
      ]
    );
  };
  document.addEventListener("keydown", e => {
    if (
      !showing() ||
      modal.open ||
      e.repeat ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey
    )
      return;
    if (e.key === "Escape") $("heatHome").click();
    if (e.key.toLowerCase() === "p") $("heatMotion").click();
  });
  document.addEventListener("visibilitychange", () => {
    last = 0;
    wake();
  });
  modal.addEventListener("close", () => {
    last = 0;
    wake();
  });
  motionPref.addEventListener("change", () => {
    if (showing()) {
      playingDay = false;
      modeLabels();
      wake();
    }
  });
  new ResizeObserver(resize).observe(screen);
  if (location.hash === "#heat" || document.body.hasAttribute("data-heat"))
    enter();
  async function saveCard() {
    await document.fonts.ready;
    if (!showing() || phase !== "award") return;
    const out = document.createElement("canvas");
    out.width = 1440;
    out.height = 1080;
    const p = out.getContext("2d");
    const s = nowData();
    mountainArt.draw(p, 1440, 665, time, { ...s, heat: 0 });
    const g = p.createLinearGradient(0, 560, 0, 665);
    g.addColorStop(0, "#09242600");
    g.addColorStop(1, "#092426");
    p.fillStyle = g;
    p.fillRect(0, 560, 1440, 105);
    p.fillStyle = "#092426";
    p.fillRect(0, 664, 1440, 416);
    p.drawImage(mountainArt.badge, ar ? 68 : 1052, 494, 320, 320);
    p.textAlign = ar ? "right" : "left";
    p.direction = ar ? "rtl" : "ltr";
    function line(str, y, size, width, color = "#fff7e6", serif = false) {
      p.font =
        (serif ? "" : "bold ") +
        size +
        "px " +
        (ar ? "Ar" : serif ? "Georgia" : "DM");
      p.fillStyle = color;
      p.fillText(str, ar ? 1352 : 88, y, width);
    }
    line(
      L(
        "AJMAN   /   MASFOUT     •     NATURE LAB",
        "عجمان   /   مصفوت     •     مختبر الطبيعة"
      ),
      678,
      25,
      890,
      "#ffcf79"
    );
    line(
      L("Habitat Engineer", "مهندسة الموائل"),
      770,
      86,
      890,
      "#fff7e6",
      true
    );
    const peak = model(empty(), 0).peak;
    line(
      L(
        "Hottest point on the crossing     •     " +
          peak +
          "°C before     /     " +
          s.data.peak +
          "°C after",
        "أعلى حرارة على الممرّ     •     قبل التظليل " +
          num(peak) +
          "°م     /     بعده " +
          num(s.data.peak) +
          "°م"
      ),
      865,
      35,
      1250,
      "#ffcd76"
    );
    line(
      L(
        "A shaded crossing lets wildlife cool down while a sunny rock offers warmth.",
        "يتيح الممرّ المظلّل للحيوانات أن تبرد، وتوفّر الصخرة المشمسة مكاناً للتدفئة."
      ),
      928,
      30,
      1250
    );
    line(
      L(
        "The Burning Mountain     /     Simulated surface temperatures",
        "الجبل الملتهب     /     درجات حرارة السطح في المحاكاة"
      ),
      995,
      24,
      1160,
      "#b6d9cd"
    );
    p.strokeStyle = "#eac081";
    p.lineWidth = 2;
    p.beginPath();
    p.roundRect(26, 26, 1388, 1028, 24);
    p.stroke();
    out.toBlob(blob => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Habitat-Engineer-" + (ar ? "AR" : "EN") + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    });
  }
  return { enter };
})();
