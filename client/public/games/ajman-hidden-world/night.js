const nightLab = (() => {
  const { initial, measure, mix, smooth } = nightModel;
  const root = $("night"),
    canvas = $("moon"),
    ctx = canvas.getContext("2d", { alpha: false });
  const aim = $("beamAim"),
    power = $("beamPower"),
    hood = $("hood");
  const shown = () => !root.hidden;
  let phase = "intro",
    setting = { ...initial },
    frame = 0,
    last = 0,
    time = 0,
    elapsed = 0,
    slow = false,
    wrong = false,
    fromLab = false,
    drag = null;
  const moving = () => phase === "distract" || phase === "trial";
  const adjusted = () =>
    ["trial", "revise", "compare", "award"].includes(phase);
  const dim = { ...initial, power: 0 };
  const choices = () => measure(setting);
  const q = () => +$("compareNight").value / 100;
  function snapshot() {
    let lamp = dim,
      flight = [0, 0, 0];
    if (phase === "adjust") {
      lamp = setting;
      flight = null;
    } else if (phase === "distract" || phase === "question") {
      lamp = { ...initial, power: 100 * smooth(elapsed / 0.42) };
      flight = flight.map((_, i) => smooth((elapsed - 0.46 - 0.46 * i) / 2.8));
    } else if (adjusted()) {
      const ratio =
        phase === "compare" ? q() : phase === "trial" ? elapsed / 5 : 1;
      const progress = smooth(ratio * 3);
      lamp = { ...setting };
      for (const key of Object.keys(setting))
        lamp[key] = mix(initial[key], setting[key], progress);
      const result = choices();
      flight = flight.map((_, i) =>
        i >= result.visitors ? 1 : 1 - smooth((ratio - 0.16 - i * 0.105) / 0.56)
      );
      flight.inbound = true;
    }
    return { lamp, flight, time, intro: phase === "intro" };
  }
  function paint() {
    if (!shown()) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3000000 / (w * h)));
    if (
      canvas.width !== Math.round(w * d) ||
      canvas.height !== Math.round(h * d)
    ) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
    }
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    const s = snapshot();
    moonlight.draw(ctx, w, h, s);
    if (!$("visitCount").hidden) {
      const n = s.flight.filter(f => f < 0.035).length;
      const key = n + ":" + ar;
      if ($("visitCount").dataset.value !== key) {
        $("visitCount").dataset.value = key;
        put(
          "visitCount",
          L("At flowers", "عند الأزهار") +
            ' <b dir="ltr">' +
            num(n) +
            " / " +
            num(3) +
            "</b>"
        );
      }
    }
  }
  function wake() {
    if (!frame && shown() && !modal.open && !document.hidden)
      frame = requestAnimationFrame(flyNight);
  }
  function flyNight(now) {
    frame = 0;
    if (!shown() || modal.open || document.hidden) {
      last = 0;
      return;
    }
    if (last && now - last < 29) {
      wake();
      return;
    }
    const dt = last
      ? Math.min(0.08, (now - last) / 1000) * (slow ? 0.42 : 1)
      : 0;
    last = now;
    if (!still) {
      time += dt;
      if (moving()) {
        elapsed += dt;
        if (elapsed >= 5) {
          complete();
          return;
        }
      }
    }
    paint();
    if (!still) wake();
    else last = 0;
  }
  function go(to) {
    if (to === "distract") soundscape.play("switch");
    if (to === "trial" || to === "distract") soundscape.play("flutter",1.05,.75);
    if (to === "compare") soundscape.play("confirm");
    phase = to;
    elapsed = to === "question" ? 5 : 0;
    wrong = false;
    last = 0;
    if (to === "compare") $("compareNight").value = 100;
    render();
    root.focus({ preventScroll: true });
  }
  function complete() {
    go(
      phase === "distract" ? "question" : choices().pass ? "compare" : "revise"
    );
  }
  function play(to) {
    go(to);
    if (still) complete();
  }
  function reset() {
    setting = { ...initial };
    time = 0;
    slow = false;
    drag = null;
    go("intro");
  }
  function button(id, text, run, gold = true, glyph = "") {
    const b = document.createElement("button");
    b.id = id;
    b.innerHTML = text + (glyph ? icon(glyph) : "");
    b.classList.toggle("gold", gold);
    b.onclick = run;
    $("nightActions").append(b);
    return b;
  }
  function copy(step, title, text) {
    put("nightStep", step);
    put("nightHeading", title);
    put("nightDetail", text);
  }
  function sensor(id, name, value, path) {
    const ok = path ? value >= 30 : value <= 12;
    const bound = path
      ? L("30 or more", "٣٠ أو أكثر")
      : L("12 or less", "١٢ أو أقل");
    $(id).classList.toggle("ok", ok);
    put(
      id,
      "<span>" +
        name +
        "</span><small>" +
        bound +
        "</small><strong>" +
        num(value) +
        (ok ? " ✓" : "") +
        "</strong>"
    );
  }
  function readings() {
    const { path, spill } = choices();
    sensor("stoneMeter", L("Path light", "ضوء الدرب"), path, true);
    sensor("bloomMeter", L("Flower light", "ضوء الأزهار"), spill, false);
    for (const [control, key, id, label] of [
      [aim, "aim", "aimName", L("Aim", "الاتّجاه")],
      [power, "power", "powerName", L("Power", "السطوع")],
    ]) {
      const v = setting[key];
      control.value = v;
      control.style.setProperty("--v", v + "%");
      attr(control.id, label);
      put(
        id,
        label +
          ' <b dir="ltr">' +
          num(v) +
          (key === "power" ? "%" : "") +
          "</b>"
      );
    }
    hood.setAttribute("aria-pressed", String(!!setting.hood));
    put(
      "hood",
      icon("clue") + L("Shield", "حاجب") + (setting.hood ? " ✓" : " +")
    );
    attr("hood", L("Lamp shield", "حاجب المصباح"));
    paint();
  }
  function hint() {
    const { path, spill } = choices();
    if (setting.power < 30)
      return L(
        "The stones are too dark. Increase the power, then check the flowers.",
        "الحجارة مظلمة جداً. ارفعي السطوع ثم تحقّقي من الأزهار."
      );
    if (Math.abs(setting.aim - 75) > 10)
      return L(
        "Aim the brightest part of the beam at the middle stepping stone.",
        "وجّهي أقوى جزء من الضوء نحو حجر العبور الأوسط."
      );
    if (!setting.hood)
      return L(
        "Light is spilling sideways. Fit the shield to narrow the beam.",
        "يتسرّب الضوء إلى الجانبين. ركّبي الحاجب لتضييق الحزمة."
      );
    if (
      Math.abs(setting.aim - 75) > 0 &&
      (path < 30 || (spill > 12 && setting.power <= 55))
    )
      return L(
        "One end of the path is dark. Centre the light on the middle stone.",
        "أحد طرفي الدرب مظلم. ركّزي الضوء على الحجر الأوسط."
      );
    if (path < 30)
      return L(
        "The path needs more light. Raise the power a little.",
        "يحتاج الدرب إلى مزيد من الضوء. ارفعي السطوع قليلاً."
      );
    if (spill > 12)
      return L(
        "Too much light reaches the flowers. Lower the power a little.",
        "يصل ضوء كثير إلى الأزهار. خفّضي السطوع قليلاً."
      );
    return L(
      "Both readings meet the targets. Test your design.",
      "حقّقتِ الهدفين. اختبري تصميمك."
    );
  }
  function motion() {
    root.classList.toggle("quiet", still);
    put("nightMotion", icon(still ? "resume" : "pause"));
    attr(
      "nightMotion",
      still
        ? L("Resume motion", "استئناف الحركة")
        : L("Pause motion", "إيقاف الحركة مؤقتاً")
    );
    $("slowNight").hidden =
      still || ["intro", "award", "adjust"].includes(phase);
    $("slowNight").setAttribute("aria-pressed", String(slow));
    put("slowNight", icon("clock") + L("Slow motion", "حركة بطيئة"));
    last = 0;
    wake();
  }
  function compare() {
    const v = q();
    $("compareNight").style.setProperty("--v", 100 * v + "%");
    $("compareNight").setAttribute(
      "aria-valuetext",
      v === 1
        ? L("Your design", "تصميمك")
        : v === 0
          ? L("Original lamp", "المصباح الأصلي")
          : num(Math.round(v * 100)) + "%"
    );
    paint();
  }
  function render() {
    root.dataset.phase = phase;
    put("nightEmblem", icon("crest"));
    put("nightPlace", L("AJMAN  /  MASFOUT", "عجمان  /  مصفوت"));
    put(
      "nightTitle",
      phase === "intro"
        ? L("Nature Lab", "مختبر الطبيعة")
        : L("The Stolen Night", "الليل المسروق")
    );
    put("nightLang", L("عربي", "EN"));
    attr("nightLang", L("العربية", "English"));
    put("nightHome", icon("home"));
    attr("nightHome", L("Back to camp", "العودة إلى المخيم"));
    put("nightHelp", icon("help"));
    attr("nightHelp", L("How to play", "طريقة اللعب"));
    $("visitCount").hidden = ["intro", "adjust", "award"].includes(phase);
    $("visitCount").dir = ar ? "rtl" : "ltr";
    $("slowNight").dir = ar ? "rtl" : "ltr";
    $("consoleNight").hidden = !["adjust", "revise"].includes(phase);
    $("nightTools").hidden = phase !== "adjust";
    canvas.classList.toggle("adjust", phase === "adjust");
    $("nightCompare").hidden = phase !== "compare";
    put(
      "nightPortrait",
      phase === "award" ? '<img alt="" src="' + moonlight.badge.src + '">' : ""
    );
    put("nightActions", "");
    motion();
    const result = choices(),
      first = measure(initial);
    if (phase === "intro") {
      copy(
        L(
          "Experiment 03  /  The Butterfly Effect",
          "التجربة ٠٣  /  تأثير الفراشة"
        ),
        L("The Stolen <em>Night</em>", "الليل <em>المسروق</em>"),
        L(
          "A new trail lamp is about to switch on. Can you light the path and keep moths visiting the flowers?",
          "سيُضاء مصباح جديد على الدرب. هل يمكنكِ إنارة الدرب والحفاظ على زيارات العثّ للأزهار؟"
        )
      );
      button(
        "startNight",
        L("Start experiment", "ابدئي التجربة"),
        () => go("observe"),
        true,
        "arrow"
      );
    } else if (phase === "observe") {
      copy(
        L("01  /  Night watch", "٠١  /  مراقبة ليلية"),
        L("Three moths are feeding", "ثلاث عثّات تتغذّى"),
        L(
          "Moths can carry pollen between flowers as they drink nectar. Switch on the lamp and follow their flight.",
          "قد ينقل العثّ حبوب اللقاح بين الأزهار أثناء شرب الرحيق. شغّلي المصباح وتتبّعي حركته."
        )
      );
      button(
        "lightOn",
        L("Switch on lamp", "شغّلي المصباح"),
        () => play("distract"),
        true,
        "clue"
      );
    } else if (moving()) {
      copy(
        phase === "trial"
          ? L("03  /  Field test", "٠٣  /  اختبار ميداني")
          : L("01  /  Night watch", "٠١  /  مراقبة ليلية"),
        L("Follow the moths", "تتبّعي العثّ"),
        L(
          "Watch the flower count change as the moths move.",
          "راقبي تغيّر عدد العثّات عند الأزهار أثناء طيرانها."
        )
      );
      button("skipFlight", L("See result", "النتيجة"), complete, false);
    } else if (phase === "question") {
      copy(
        L("01  /  Night watch", "٠١  /  مراقبة ليلية"),
        L("Where did the moths gather?", "أين تجمّعت العثّات؟"),
        wrong
          ? L(
              "The flower count fell to zero. Look at the bright lamp, or replay the flight.",
              "انخفض العدد عند الأزهار إلى الصفر. انظري إلى المصباح الساطع أو أعيدي المشاهدة."
            )
          : L(
              "Look for three pairs of wings. Choose where they are now.",
              "ابحثي عن ثلاثة أزواج من الأجنحة. اختاري مكانها الآن."
            )
      );
      button(
        "atFlowers",
        L("Flowers", "الأزهار"),
        () => {
          wrong = true;
          render();
        },
        false
      );
      button("atLamp", L("Lamp", "المصباح"), () => go("adjust"), false);
      button(
        "reobserve",
        L("Replay", "إعادة"),
        () => go("observe"),
        false,
        "back"
      );
    } else if (phase === "adjust") {
      copy(
        L("02  /  Lighting design", "٠٢  /  تصميم الإضاءة"),
        L("Light the stones, spare the flowers", "أنيري الحجارة واحمي الأزهار"),
        L(
          "Drag the beam onto the three stones. Try a shield and lower power until both readings show ✓.",
          "اسحبي الضوء نحو الحجارة الثلاثة. جرّبي الحاجب وخفّضي السطوع حتى تظهر علامتا ✓."
        )
      );
      button(
        "testLight",
        L("Test light", "اختبري الضوء"),
        () => {
          slow = false;
          play("trial");
        },
        true,
        "arrow"
      );
      button(
        "lightHint",
        L("Hint", "تلميح"),
        () => put("nightDetail", hint()),
        false
      );
      readings();
    } else if (phase === "revise") {
      copy(
        L("03  /  Field test", "٠٣  /  اختبار ميداني"),
        result.path < 30
          ? L("Part of the path is dark", "جزء من الدرب مظلم")
          : L("Light reaches the flowers", "الضوء يصل إلى الأزهار"),
        hint()
      );
      button(
        "retryNight",
        L("Adjust light", "عدّلي الإضاءة"),
        () => go("adjust"),
        true,
        "back"
      );
      readings();
    } else if (phase === "compare") {
      copy(
        L("04  /  Compare", "٠٤  /  المقارنة"),
        L("All three moths returned", "عادت العثّات الثلاث"),
        L(
          "Drag back to the original lamp. Your design cut flower light from " +
            first.spill +
            " to " +
            result.spill +
            " and kept the path lit.",
          "اسحبي للمقارنة مع المصباح الأصلي. خفّض تصميمك ضوء الأزهار من " +
            num(first.spill) +
            " إلى " +
            num(result.spill) +
            " مع بقاء الدرب مضاءً."
        )
      );
      put("oldLight", L("Original", "الأصلي"));
      put("newLight", L("Your design", "تصميمك"));
      attr("compareNight", L("Compare the two lights", "قارني الإضاءتين"));
      button(
        "badgeNight",
        L("Collect badge", "احصلي على الشارة"),
        () => go("award"),
        true,
        "arrow"
      );
      compare();
    } else {
      copy(
        L("Field badge earned", "حصلتِ على شارة ميدانية"),
        L("Night Guardian", "حارسة الليل"),
        L(
          "You kept the path lit and the flowers dark. Fewer distractions give moths more chances to carry pollen.",
          "أبقيتِ الدرب مضاءً والأزهار في الظلام. تقليل الضوء المشتّت يمنح العثّ فرصاً أكثر لنقل حبوب اللقاح."
        )
      );
      button(
        "saveNight",
        L("Save field card", "احفظي البطاقة"),
        save,
        true,
        "book"
      );
      button("replayNight", L("Replay", "إعادة"), reset, false);
      button("finishNight", L("Camp", "المخيّم"), leave, false, "home");
    }
    paint();
    wake();
  }
  function change() {
    setting.aim = +aim.value;
    setting.power = +power.value;
    readings();
    put(
      "nightDetail",
      choices().pass
        ? hint()
        : L(
            "Keep the path at 30 or more and flowers at 12 or less. Test to see which moths return.",
            "أبقي ضوء الدرب عند ٣٠ أو أكثر وضوء الأزهار عند ١٢ أو أقل. اختبري عودة العثّ."
          )
    );
  }
  aim.oninput = power.oninput = change;
  hood.onclick = () => {
    soundscape.play("switch",setting.hood ? 1 : .82);
    setting.hood = 1 - setting.hood;
    change();
  };
  function steer(e) {
    const r = canvas.getBoundingClientRect();
    aim.value = 5 * Math.round(((e.clientX - r.left) / r.width - 0.1) / 0.04);
    change();
  }
  // The drawn fixture and the flowers are tappable as well as the labelled controls.
  canvas.onclick = e => {
    if (phase !== "observe" && phase !== "question") return;
    const r = canvas.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    if (x > 0.575 && x < 0.963 && y > 0.18 && y < 0.67)
      $(phase === "observe" ? "lightOn" : "atLamp").click();
    else if (phase === "question" && x < 0.525 && y > 0.4)
      $("atFlowers").click();
  };
  canvas.onpointerdown = e => {
    if (phase !== "adjust" || !e.isPrimary || e.button !== 0) return;
    drag = e.pointerId;
    canvas.setPointerCapture(drag);
    steer(e);
  };
  canvas.onpointermove = e => {
    if (drag === e.pointerId && phase === "adjust") steer(e);
  };
  canvas.onlostpointercapture =
    canvas.onpointercancel =
    canvas.onpointerup =
      () => (drag = null);
  $("compareNight").oninput = compare;
  for (const id of ["oldLight", "newLight"])
    $(id).onclick = () => {
      $("compareNight").value = id === "oldLight" ? 0 : 100;
      compare();
    };
  $("slowNight").onclick = () => {
    slow = !slow;
    motion();
  };
  $("nightLang").onclick = () => {
    ar = !ar;
    sync();
    render();
  };
  $("nightMotion").onclick = () => {
    still = !still;
    motionLabel();
    motion();
  };
  $("nightHelp").onclick = () =>
    card(
      "nightHelpDialog",
      L("Nature Lab  /  Masfout", "مختبر الطبيعة  /  مصفوت"),
      L("Keep the night dark", "حافظي على ظلمة الليل"),
      "<p>" +
        L(
          "Some moths lose their bearings near artificial lights. Watch the moths and identify where they gather. Use slow motion for a closer look.",
          "قد يفقد بعض العثّ اتجاهه قرب الأضواء الاصطناعية. راقبي مكان تجمّعه. استخدمي الحركة البطيئة للتدقيق."
        ) +
        "</p><p>" +
        L(
          "Drag the beam or use Aim. Light all three stones, fit the shield and adjust power. The path reading is the dimmest stone. Flower light is the brightest bloom. Aim for at least 30 on the path and at most 12 on the flowers.",
          "اسحبي الحزمة أو استخدمي منزلق الاتّجاه. أنيري الحجارة الثلاثة وركّبي الحاجب وعدّلي السطوع. نعرض قراءة أخفت حجر وأشدّ زهرة إضاءة. الهدف ٣٠ على الأقل للدرب و١٢ على الأكثر للأزهار."
        ) +
        "</p><p>" +
        L(
          "These light scores and flights are simulated. Moth species respond differently. Use Tab, Enter and the arrow keys. P pauses motion.",
          "القراءات وحركة العثّ محاكاة تعليمية. تختلف الاستجابة بين الأنواع. استخدمي Tab وEnter والأسهم، وP لإيقاف الحركة مؤقتاً."
        ) +
        "</p>",
      [[L("Continue", "متابعة"), dismiss, true]]
    );
  function leave() {
    cancelAnimationFrame(frame);
    frame = 0;
    root.hidden = true;
    home();
  }
  $("nightHome").onclick = () => {
    if (phase === "award" || (phase === "intro" && !fromLab)) return leave();
    card(
      "leaveNight",
      L("Nature Lab", "مختبر الطبيعة"),
      L("Return to camp?", "العودة إلى المخيّم؟"),
      "<p>" +
        L(
          "This clears the experiment and journal.",
          "ستُمسح التجربة ودفتر الملاحظات."
        ) +
        "</p>",
      [
        [L("Stay here", "البقاء هنا"), dismiss, true],
        [L("Camp", "المخيّم"), leave],
      ]
    );
  };
  async function enter(keep = false) {
    if (!(await moonlight.ready)) {
      card(
        "nightError",
        L("Nature Lab", "مختبر الطبيعة"),
        L("The valley could not load", "تعذّر تحميل الوادي"),
        "",
        [[L("Reload", "إعادة التحميل"), () => location.reload(), true]]
      );
      return;
    }
    fromLab = keep;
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
    for (const id of ["home", "field", "briefing", "eco", "burn"])
      $(id).hidden = true;
    root.hidden = false;
    window.scrollTo(0, 0);
    reset();
  }
  document.addEventListener("keydown", e => {
    if (
      !shown() ||
      e.repeat ||
      modal.open ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey
    )
      return;
    if (e.key === "Escape") $("nightHome").click();
    if (e.key.toLowerCase() === "p") $("nightMotion").click();
  });
  motionPref.addEventListener("change", () => {
    if (shown()) {
      motion();
      if (still && moving()) complete();
    }
  });
  modal.addEventListener("close", () => {
    last = 0;
    wake();
  });
  document.addEventListener("visibilitychange", () => {
    last = 0;
    wake();
  });
  new ResizeObserver(paint).observe(canvas);
  if (location.hash === "#night" || document.body.hasAttribute("data-night"))
    enter();
  async function save() {
    await document.fonts.ready;
    if (!shown() || phase !== "award") return;
    const out = document.createElement("canvas");
    out.width = 1440;
    out.height = 1080;
    const c = out.getContext("2d");
    c.fillStyle = "#09192b";
    c.fillRect(0, 0, 1440, 1080);
    moonlight.draw(c, 1440, 642, snapshot());
    const shade = c.createLinearGradient(0, 574, 0, 642);
    shade.addColorStop(0, "#09192b00");
    shade.addColorStop(1, "#09192b");
    c.fillStyle = shade;
    c.fillRect(0, 574, 1440, 68);
    c.drawImage(moonlight.badge, ar ? 64 : 1096, 628, 275, 275);
    c.direction = ar ? "rtl" : "ltr";
    c.textAlign = ar ? "right" : "left";
    function line(s, y, font, col, width = 980) {
      c.fillStyle = col;
      c.font = font;
      c.fillText(s, ar ? 1350 : 90, y, width);
    }
    line(
      L(
        "AJMAN   /   MASFOUT      •      THE STOLEN NIGHT",
        "عجمان   /   مصفوت      •      الليل المسروق"
      ),
      696,
      "bold 29px DM, Ar",
      "#ffcf83"
    );
    line(
      L("Night Guardian", "حارسة الليل"),
      796,
      "88px Georgia, Ar",
      "#fff8ea"
    );
    line(
      L(
        "3 moths feeding     •     Path light " +
          choices().path +
          "     •     Flower light " +
          choices().spill,
        "٣ عثّات تتغذّى     •     ضوء الدرب " +
          num(choices().path) +
          "     •     ضوء الأزهار " +
          num(choices().spill)
      ),
      870,
      "bold 34px DM, Ar",
      "#ffcf83"
    );
    line(
      L(
        "Shield outdoor lights and aim them only where you need them.",
        "ضعي حاجباً للأضواء الخارجية ووجّهيها فقط إلى حيث تحتاجين إليها."
      ),
      947,
      "34px DM, Ar",
      "#fff8ea",
      1250
    );
    line(
      L(
        "The Butterfly Effect      /      Simulated light readings",
        "تأثير الفراشة      /      قراءات الإضاءة في المحاكاة"
      ),
      1008,
      "26px DM, Ar",
      "#a2cbd6"
    );
    c.strokeStyle = "#ffd383";
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(25, 25, 1390, 1030, 26);
    c.stroke();
    out.toBlob(blob => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Night-Guardian-" + (ar ? "AR" : "EN") + ".png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  }
  return { enter };
})();
