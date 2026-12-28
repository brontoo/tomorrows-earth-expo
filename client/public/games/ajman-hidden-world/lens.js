// Masfout microhabitat trail. All scene locations use the original 1672 x 941 artwork.
const studies = [
  {
    title: ["Pollen express", "رحلة اللقاح"],
    place: ["Flower patch", "رقعة الأزهار"],
    prompts: [
      [
        "Tap the bee with your lens. Look for gold dust on its hairs.",
        "اضغطي على النحلة بالعدسة. ابحثي عن غبار ذهبي على شعيراتها.",
      ],
      [
        "Watch the pollen travel with the bee.",
        "راقبي كيف ينتقل اللقاح مع النحلة.",
      ],
      [
        "Where can the pollen land? Tap the centre of the second flower.",
        "أين يمكن أن يستقر اللقاح؟ اضغطي على وسط الزهرة الثانية.",
      ],
    ],
    hints: [
      [
        "Look just above the yellow centre on the left.",
        "انظري فوق مركز الزهرة الأصفر على اليسار.",
      ],
      [
        "The pollen travels on the bee’s hairs.",
        "ينتقل اللقاح على شعيرات النحلة.",
      ],
      ["Look under the bee on the right.", "انظري تحت النحلة على اليمين."],
    ],
    note: [
      "Bees carry pollen between flowers. When pollen reaches the right part of a flower of the same species, seeds can form.",
      "ينقل النحل اللقاح بين الأزهار. وعندما يصل اللقاح إلى الجزء المناسب من زهرة من النوع نفسه، يمكن أن تتكوّن البذور.",
    ],
  },
  {
    title: ["The seed trail", "درب البذور"],
    place: ["Under the acacia", "تحت شجرة السمر"],
    prompts: [
      [
        "Find the open seed pod where the ants collect food.",
        "ابحثي عن قرن البذور المفتوح حيث يجمع النمل طعامه.",
      ],
      [
        "Use the lens to spot a seed on the move. Tap a carrying ant.",
        "استخدمي العدسة لرصد بذرة متحركة. اضغطي على نملة تحمل بذرة.",
      ],
      [
        "Follow the ants. Tap the nest entrance from a distance.",
        "تتبّعي النمل. اضغطي على مدخل العش من بعيد.",
      ],
    ],
    hints: [
      [
        "Look for a brown, boat-shaped pod on the left.",
        "ابحثي على اليسار عن قرن بني يشبه القارب.",
      ],
      [
        "Look for a small gold seed in front of an ant heading right.",
        "ابحثي عن بذرة ذهبية أمام نملة متجهة إلى اليمين.",
      ],
      [
        "Find the dark opening in the mound on the right. Leave it undisturbed.",
        "ابحثي عن فتحة داكنة في كومة الرمل على اليمين. لا تلمسي العش.",
      ],
    ],
    note: [
      "Harvester ants take seeds into underground chambers for food. Look for the trail and watch from outside the nest.",
      "يحمل النمل الحصّاد البذور إلى حجرات تحت الأرض ليتغذّى عليها. راقبي المسار من خارج العش.",
    ],
  },
  {
    title: ["A cooler refuge", "ملجأ أبرد"],
    place: ["Rock ledge", "الحافة الصخرية"],
    prompts: [
      [
        "Use the virtual sensor. Tap the sunlit stone to measure its surface temperature.",
        "استخدمي المستشعر الافتراضي. اضغطي على الصخرة المشمسة لقياس حرارة سطحها.",
      ],
      [
        "Now measure the stone in the shade.",
        "الآن قيسي حرارة الصخرة في الظل.",
      ],
      [
        "Compare the readings. Tap the cooler spot where the beetle could shelter.",
        "قارني القراءتين. اختاري المكان الأبرد الذي يمكن أن تحتمي فيه الخنفساء.",
      ],
      ["Watch the beetle reach the shade.", "راقبي وصول الخنفساء إلى الظل."],
    ],
    hints: [
      [
        "Try the bright stone below the grasses on the left.",
        "جرّبي الصخرة المضيئة تحت الأعشاب على اليسار.",
      ],
      [
        "Measure below the overhang on the right.",
        "قيسي تحت الحافة البارزة على اليمين.",
      ],
      ["Which surface has the lower temperature?", "أي السطحين أقل حرارة؟"],
      ["Shade blocks direct sunlight.", "يحجب الظل أشعة الشمس المباشرة."],
    ],
    note: [
      "In this simulation the shaded stone was 15°C cooler. A small beetle can escape the hottest part of the day under a rock.",
      "في هذه المحاكاة كان سطح الصخرة المظللة أبرد بمقدار ١٥ درجة مئوية. يمكن للخنفساء الاحتماء تحت صخرة في أشد ساعات النهار حرّاً.",
    ],
  },
];
const lens = $("lens"),
  glass = lens.getContext("2d"),
  micro = $("micro"),
  fieldWidth = 1672,
  fieldHeight = 941;
const tiles = ["flowers.webp", "seeds.webp", "stone.webp", "insects.webp"].map(
  file => {
    const img = new Image();
    img.src = file;
    return img;
  }
);
let lensReady = false,
  study,
  windowBox,
  frame = 0,
  lastTick = 0,
  dragId = null,
  locked = false;
const inLens = () => !micro.hidden;
const easeLens = t => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};
function pauseLabel() {
  put("freeze", icon(still ? "resume" : "pause"));
  attr(
    "freeze",
    still
      ? L("Resume movement", "استئناف الحركة")
      : L("Pause movement", "إيقاف الحركة")
  );
  $("freeze").setAttribute("aria-pressed", String(still));
}
function lensLabels() {
  showJourney(1);
  const { i, step, done, tip, error } = study,
    s = studies[i];
  put("locale", L("عربي", "EN"));
  attr("locale", L("العربية", "English"));
  put("tips", icon("help"));
  attr("tips", L("Help", "مساعدة"));
  put("camp", icon("home"));
  attr("camp", L("Back to camp", "العودة إلى المخيم"));
  pauseLabel();
  put("habitat", L("Masfout", "مصفوت") + "  /  " + T(s.place));
  put("survey", T(s.title));
  put("glassLabel", icon("glass") + "2.5×");
  put(
    "step",
    (done ? "✓ " : "") +
      L("Field study ", "دراسة ") +
      num(i + 1) +
      " / " +
      num(3) +
      " · " +
      (done
        ? L("Recorded", "سُجّلت")
        : i === 2
          ? L("Simulated readings", "قراءات محاكاة")
          : L("Hand lens", "عدسة مكبّرة"))
  );
  put("task", T(done ? s.note : s.prompts[step]));
  $("clue").hidden = done;
  $("clue").disabled = locked;
  put("clue", icon("clue") + "<span>" + L("Hint", "تلميح") + "</span>");
  attr("clue", L("Show a clue", "عرض تلميح"));
  const next = $("nextStudy");
  next.hidden = !done;
  put(
    "nextStudy",
    (i === 2
      ? L("See results", "النتائج")
      : L("Next study", "الدراسة التالية")) + icon("arrow")
  );
  put(
    "notes",
    icon("book") +
      "<span>" +
      L("Journal", "الدفتر") +
      '</span><bdi dir="ltr">' +
      num(study.records.length) +
      "/" +
      num(3) +
      "</bdi>"
  );
  attr("notes", L("Field journal", "دفتر الملاحظات"));
  attr(
    "lens",
    L(
      "Move the lens with the arrows, then press Enter to inspect.",
      "حرّكي العدسة بالأسهم واضغطي على مفتاح الإدخال للفحص."
    )
  );
  $("hintTag").hidden = !error && !tip;
  if (error || tip) put("hintTag", T(error || s.hints[step]));
}
function openStudy(i) {
  study = {
    i,
    step: 0,
    done: false,
    t: 0,
    since: 0,
    x: 836,
    y: 460,
    tip: false,
    error: null,
    records: study?.records || [],
  };
  locked = false;
  dragId = null;
  lastTick = 0;
  $("lensBox").style.setProperty("--location", 'url("' + tiles[i].src + '")');
  lensLabels();
  fitLens();
  resumeLens();
  lens.focus({ preventScroll: true });
}
function beginLens(fromCamera = false) {
  if (!lensReady) {
    card(
      "retry",
      L("Hand lens", "العدسة المكبّرة"),
      L("The pictures have not loaded", "لم تُحمّل الصور بعد"),
      "<p>" +
        L(
          "Check your connection. Reloading clears this journal.",
          "تحقّقي من الاتصال. إعادة التحميل ستمسح هذا الدفتر."
        ) +
        "</p>",
      [
        [L("Go back", "رجوع"), dismiss, true],
        [L("Reload", "إعادة التحميل"), () => location.reload()],
      ]
    );
    return;
  }
  finishedLens = false;
  cancel();
  cancelAnimationFrame(loopId);
  loopId = 0;
  playing = false;
  resetInput();
  modal.close();
  stopLens();
  if (!fromCamera) photos.clear();
  $("home").hidden = true;
  $("field").hidden = true;
  micro.hidden = false;
  openStudy(0);
}
function stopLens() {
  cancelAnimationFrame(frame);
  frame = 0;
  lastTick = 0;
  dragId = null;
  study = null;
  locked = false;
  micro.hidden = true;
}
function fitLens() {
  if (!inLens()) return;
  const w = lens.clientWidth,
    h = lens.clientHeight;
  if (!w || !h) return;
  const d = Math.min(2, devicePixelRatio || 1, Math.sqrt(3000000 / (w * h)));
  lens.width = Math.round(w * d);
  lens.height = Math.round(h * d);
  glass.setTransform(d, 0, 0, d, 0, 0);
  const split = h > w * 0.98;
  const scale = split
    ? w / fieldWidth
    : Math.min(
        w / fieldWidth,
        Math.max(h / fieldHeight, (w / fieldWidth) * 0.79)
      );
  const sw = scale * fieldWidth,
    sh = scale * fieldHeight;
  windowBox = {
    w,
    h,
    d,
    scale,
    split,
    ox: (w - sw) / 2,
    oy: split ? h - sh : (h - sh) / 2,
  };
  paintLens();
}
function point(u) {
  return {
    x: windowBox.ox + u.x * windowBox.scale,
    y: windowBox.oy + u.y * windowBox.scale,
  };
}
function trail(u, side = 0) {
  return {
    x: 454 + 851 * u,
    y: 633 - 261 * u - 81 * Math.sin(TAU * u) + side * Math.sin(Math.PI * u),
  };
}
function carriers() {
  return [0, 0.25, 0.5, 0.75].map(v =>
    trail((study.t * 0.068 + v + 0.12) % 1, -17)
  );
}
function shortest(x, y, pts) {
  return pts.reduce((best, t) =>
    Math.hypot(t.x - x, t.y - y) < Math.hypot(best.x - x, best.y - y) ? t : best
  );
}
function targetLens() {
  const { i, step } = study;
  if (i === 0) return step === 0 ? { x: 329, y: 375 } : { x: 1246, y: 601 };
  if (i === 1)
    return step === 0
      ? { x: 308, y: 607 }
      : step === 1
        ? carriers()[1]
        : { x: 1305, y: 372 };
  return step === 0 ? { x: 423, y: 621 } : { x: 1245, y: 591 };
}
function setStep(step, lock = false) {
  if (study.i === 0 && step === 1) soundscape.play("bee");
  else if (study.i === 2 && step < 3) soundscape.play("thermal",step === 1 ? 1 : .75,.65);
  else if (study.i !== 0) soundscape.play("leaves",1.3,.45);
  study.step = step;
  study.since = study.t;
  study.tip = false;
  study.error = null;
  locked = lock;
  if (lock && still) {
    finishAction();
    return;
  }
  lensLabels();
  paintLens();
}
function finishAction() {
  if (study.i === 0) {
    study.x = 1246;
    study.y = 583;
    setStep(2);
  } else completeStudy();
}
function completeStudy() {
  const s = study;
  if (s.done) return;
  s.done = true;
  s.tip = false;
  s.error = null;
  locked = false;
  soundscape.play("confirm");
  s.records.push(s.i);
  s.since = s.t;
  if (s.i === 2) {
    finishedLens = true;
    s.x = 1210;
    s.y = 567;
  }
  lensLabels();
  paintLens();
}
function inspectAt(x, y) {
  const s = study;
  if (!s || s.done || locked || modal.open) return;
  const tol = clamp(22 / windowBox.scale, 54, 126);
  const near = (p, rx, ry) =>
    Math.hypot((x - p.x) / (rx + tol), (y - p.y) / (ry + tol)) <= 1;
  if (s.i === 0) {
    if (s.step === 0 && near(targetLens(), 123, 95)) return setStep(1, true);
    if (s.step === 2 && near(targetLens(), 95, 90)) return completeStudy();
  } else if (s.i === 1) {
    if (s.step === 0 && near(targetLens(), 143, 70)) return setStep(1);
    if (s.step === 1 && near(shortest(x, y, carriers()), 29, 24))
      return setStep(2);
    if (s.step === 2 && near(targetLens(), 67, 64)) return completeStudy();
  } else {
    const sun = x < 720 && y > 455,
      shade = x > 1030 && y > 367 && y < 751;
    if (s.step === 0 && sun) return setStep(1);
    if (s.step === 1 && shade) return setStep(2);
    if (s.step === 2 && shade) return setStep(3, true);
  }
  s.error =
    s.i === 2 && s.step === 2
      ? [
          "The sunlit surface is hotter. Check both numbers.",
          "السطح المشمس أسخن. قارني الرقمين.",
        ]
      : studies[s.i].hints[s.step];
  lensLabels();
  paintLens();
}
function hintLens() {
  if (locked || study.done) return;
  study.error = null;
  study.tip = true;
  const target = targetLens();
  study.x = target.x;
  study.y = target.y;
  lensLabels();
  paintLens();
  lens.focus({ preventScroll: true });
}
function moveLens(e) {
  const r = lens.getBoundingClientRect(),
    { scale, ox, oy, split } = windowBox;
  if (split && e.clientY - r.top < oy - 10) return false;
  study.x = clamp((e.clientX - r.left - ox) / scale, 0, 1672);
  study.y = clamp((e.clientY - r.top - oy) / scale, 0, 941);
  if (study.error || study.tip) {
    study.error = null;
    study.tip = false;
    lensLabels();
  }
  paintLens();
  return true;
}
lens.onpointerdown = e => {
  if (!study || e.button !== 0 || !e.isPrimary || !moveLens(e)) return;
  dragId = e.pointerId;
  lens.setPointerCapture(dragId);
};
lens.onpointermove = e => {
  if (study && dragId === e.pointerId) moveLens(e);
};
lens.onpointerup = e => {
  if (!study || dragId !== e.pointerId) return;
  dragId = null;
  if (moveLens(e)) inspectAt(study.x, study.y);
};
lens.onpointercancel = lens.onlostpointercapture = () => {
  dragId = null;
};
function motionLens() {
  still = !still;
  motionLabel();
  if (still && locked) finishAction();
  pauseLabel();
  resumeLens();
}
function guideLens() {
  card(
    "help",
    L("Noora’s field kit", "أدوات نورة"),
    L("Using the hand lens", "استخدام العدسة المكبّرة"),
    "<p>" +
      L(
        "Tap a detail to inspect it, or drag the lens and release. On a phone, move the marker in the lower picture and look at the magnified view above.",
        "اضغطي على تفصيل لفحصه أو اسحبي العدسة ثم ارفعي إصبعك. على الهاتف حرّكي المؤشر في الصورة السفلية وراقبي المشهد المكبّر أعلاها."
      ) +
      "</p><p>" +
      L(
        "Use the arrows and Enter, H for a hint or P to pause motion. There is no timer. Watch from a distance and never disturb a nest.",
        "استخدمي الأسهم ومفتاح الإدخال، وH للتلميح وP لإيقاف الحركة. لا يوجد مؤقت. راقبي عن بُعد دون إزعاج العش."
      ) +
      "</p>",
    [[L("Resume", "متابعة"), dismiss, true]]
  );
}
function lensJournal(inCamera = false) {
  const n = inCamera ? 3 : study.records.length,
    finished = n === 3 && (!inCamera || photos.size === 3);
  const entries = studies
    .slice(0, n)
    .map(
      (s, i) =>
        '<div class="record"><img alt="" src="' +
        tiles[i].src +
        '"><div><b>' +
        T(s.title) +
        "</b><small>" +
        T(s.note) +
        "</small></div></div>"
    )
    .join("");
  const both = photos.size === 3;
  const summary = finished
    ? both
      ? L("Six discoveries in Masfout", "ستة اكتشافات في مصفوت")
      : L("Three tiny worlds", "ثلاثة عوالم صغيرة")
    : L("Your discoveries", "اكتشافاتك");
  const count =
    L("Wildlife photos", "صور الحياة البرية") +
    " " +
    num(photos.size) +
    "/" +
    num(3) +
    " · " +
    L("Lens studies", "دراسات العدسة") +
    " " +
    num(n) +
    "/" +
    num(3);
  const buttons = finished
    ? [
        [
          both
            ? L("Explore Nature Lab", "استكشفي مختبر الطبيعة")
            : L("Explore with the camera", "استكشفي بالكاميرا"),
          () => (both ? natureLab.enter(true) : start(true)),
          true,
        ],
        ...(both
          ? [[L("Restart photography", "إعادة التصوير"), () => start()]]
          : []),
        [L("Replay the hand lens", "إعادة مسار العدسة"), () => beginLens(true)],
        [L("Back to camp", "عودة إلى المخيم"), home],
      ]
    : [[L("Keep exploring", "واصلي الاستكشاف"), dismiss, true]];
  card(
    "log",
    L("Field journal  /  Ajman", "دفتر الملاحظات  /  عجمان"),
    summary,
    "<p>" +
      count +
      '</p><div id="album"></div>' +
      '<section id="observations">' +
      entries +
      "</section>" +
      (!n
        ? "<p>" +
          L(
            "Finish a study to add your first observation.",
            "أكملي دراسة لإضافة أول ملاحظة."
          ) +
          "</p>"
        : "") +
      (finished
        ? "<p>" +
          (both
            ? L(
                "Remember the pollen you saw on the bee? Try clearing two patches in Nature Lab and see what changes by next season.",
                "هل تذكرين حبوب اللقاح على جسم النحلة؟ جرّبي إزالة بقعتين في مختبر الطبيعة وشاهدي ما يتغيّر بحلول الموسم المقبل."
              )
            : L(
                "You found three tiny habitats. Pick up your camera to discover which larger animals live nearby.",
                "اكتشفتِ ثلاثة مواطن صغيرة. خذي الكاميرا لاكتشاف الحيوانات الأكبر التي تعيش بالقرب منها."
              )) +
          "</p>"
        : ""),
    buttons
  );
  for (const [i, p] of photos) {
    p.className = "";
    p.setAttribute("aria-label", T(subjects[i].name));
    $("album").appendChild(p);
  }
}
$("camp").onclick = () => $("exit").click();
$("locale").onclick = () => {
  ar = !ar;
  sync();
  lensLabels();
  paintLens();
};
$("notes").onclick = () => lensJournal();
$("clue").onclick = hintLens;
$("tips").onclick = guideLens;
$("freeze").onclick = motionLens;
$("nextStudy").onclick = () => {
  if (study.done) {
    if (study.i === 2) lensJournal();
    else openStudy(study.i + 1);
  }
};
document.addEventListener("keydown", e => {
  if (!study || modal.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "Escape") {
    e.preventDefault();
    guideLens();
    return;
  }
  const dir = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
  }[e.key];
  if (dir) {
    e.preventDefault();
    lens.focus({ preventScroll: true });
    const k = e.shiftKey ? 88 : 28;
    study.x = clamp(study.x + dir[0] * k, 40, 1632);
    study.y = clamp(study.y + dir[1] * k, 38, 894);
    study.tip = false;
    study.error = null;
    lensLabels();
    paintLens();
  } else if (e.key.toLowerCase() === "h") hintLens();
  else if (e.key.toLowerCase() === "p" && !e.repeat) motionLens();
  else if ((e.key === "Enter" || e.key === " ") && e.target === lens) {
    e.preventDefault();
    if (!e.repeat) {
      if (study.done) $("nextStudy").click();
      else inspectAt(study.x, study.y);
    }
  }
});
function resumeLens() {
  cancelAnimationFrame(frame);
  frame = 0;
  lastTick = 0;
  if (!study || !inLens() || document.hidden || modal.open) return;
  if (still && locked) finishAction();
  paintLens();
  if (!still) frame = requestAnimationFrame(tickLens);
}
function tickLens(now) {
  frame = 0;
  if (!study || still || document.hidden || modal.open) return;
  const elapsed = now - lastTick;
  if (elapsed >= 31) {
    if (lastTick) study.t += Math.min(0.095, elapsed / 1000);
    lastTick = now;
    if (locked && study.t - study.since >= (study.i === 0 ? 2.55 : 3.5))
      finishAction();
    if (locked && study.i === 0) {
      const { x, y } = beePose();
      study.x = x;
      study.y = y;
    }
    if (study.tip && study.i === 1 && study.step === 1) {
      const p = targetLens();
      study.x = p.x;
      study.y = p.y;
    }
    paintLens();
  }
  frame = requestAnimationFrame(tickLens);
}
document.addEventListener("visibilitychange", resumeLens);
new ResizeObserver(fitLens).observe(lens);
// World-space movement is shared between the wide view and the optical inset.
function bodyShadow(c, x, y, w, h, strength = 0.65) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  shade.addColorStop(0, "rgba(39,15,9," + strength + ")");
  shade.addColorStop(1, "rgba(40,15,12,0)");
  c.fillStyle = shade;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}
function pollen(c, x, y, count, r) {
  for (let k = 0; k < count; k++) {
    c.fillStyle = ["#ffc635", "#ffeb82", "#d2830a"][k % 3];
    c.beginPath();
    c.arc(
      x + r * Math.sin(k * 13) * Math.cos(k * 0.42),
      y + r * Math.cos(k * 4) * 0.7,
      1.5 + (k % 3) * 0.74,
      0,
      TAU
    );
    c.fill();
  }
}
function beePose(state = study) {
  const { t, since, step } = state;
  const u = step === 0 ? 0 : step === 1 ? easeLens((t - since) / 2.55) : 1;
  const flight = Math.sin(Math.PI * u);
  const x = 324 + u * 895 + Math.sin(3 * t) * 3,
    y =
      362 +
      u * 172 -
      228 * flight +
      Math.sin(10 * t) * 6 * flight +
      3 * Math.cos(2.2 * t);
  return { x, y, flight };
}
function drawBee(c, state = study) {
  const { t, since, done } = state;
  const { x, y, flight } = beePose(state);
  bodyShadow(c, x + 8, y + 68, 126, 31, 0.65 * (1 - flight));
  c.save();
  c.translate(x, y);
  c.rotate(0.14 - 0.28 * flight + 0.055 * Math.sin(t * 3.4));
  c.scale(0.38, 0.38);
  const wing = far => {
    c.save();
    c.translate(28, -80);
    const beat =
      flight > 0.03
        ? 0.76 + 0.64 * Math.sin(t * 53)
        : 0.27 + 0.08 * Math.sin(t * 3.9);
    c.rotate(beat + (far ? 0.32 : 0));
    c.globalAlpha = far ? 0.6 : 0.86;
    c.drawImage(tiles[3], 628, 186, 626, 260, -492, -103, 500, 208);
    c.restore();
  };
  wing(true);
  c.drawImage(tiles[3], 0, 92, 627, 435, -325, -176, 627, 435);
  wing(false);
  pollen(c, -54, 65, 19, 28);
  pollen(c, -161, 136, 20, 29);
  pollen(c, 89, 14, 7, 17);
  c.restore();
  if (done) {
    const f = still ? 1 : clamp((t - since) * 1.65, 0, 1);
    pollen(c, 1218 + 41 * f, 553 + 48 * f * f, 30, 16 + f * 17);
  }
}
// Alternating tripods. Each foot rests on the ground during the stance half of its stride.
function legPair(c, phase, x, y, side, index, beetle = false) {
  const f = (phase + ((index + (side === 1 ? 1 : 0)) % 2) * 0.5) % 1;
  const travel = f < 0.5 ? 1 - 4 * f : -Math.cos((f - 0.5) * TAU);
  const lift = f < 0.5 ? 0 : -Math.sin(TAU * f);
  const a = index - 1;
  const kneeX = x + a * (beetle ? 17 : 7) + travel * (beetle ? 5 : 1.4);
  const kneeY = y + (beetle ? 2 - lift * 5 : side * (11 - 1.7 * lift));
  const ankleX = x + a * (beetle ? 40 : 11) + travel * (beetle ? 11 : 3);
  const ankleY = y + (beetle ? 33 - 12 * lift : side * (19 - 4 * lift));
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const [color, thick, offset] of beetle
    ? [
        ["#181723", 5, 0],
        ["#887860", 1.2, -1.4],
      ]
    : [
        ["#491e11", 1.95, 0],
        ["#d98843", 0.45, -0.52],
      ]) {
    c.strokeStyle = color;
    c.lineWidth = thick;
    c.beginPath();
    c.moveTo(x, y + offset);
    c.lineTo(kneeX, kneeY + offset);
    c.lineTo(ankleX, ankleY + offset);
    c.lineTo(
      ankleX + (a === -1 ? -1 : 1) * (beetle ? 8 : 4),
      ankleY + offset + (beetle ? 1 : side)
    );
    c.stroke();
  }
}
function ant(c, u, carrying, state = study) {
  const p = trail(u, carrying ? -17 : 19);
  const phase = (carrying ? u : 1 - u) * 77,
    theta = Math.atan2(-261 - 81 * TAU * Math.cos(TAU * u), 851);
  const fade = clamp(Math.min(u, 1 - u) * 30, 0, 1);
  if (fade < 0.01) return;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(theta + (carrying ? 0 : Math.PI) + 0.045 * Math.sin(phase * TAU));
  c.scale(fade, fade);
  bodyShadow(c, 0, 3, 36, 10, 0.45);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      legPair(c, phase, -7 + 6 * i, side * 1.8, side, i);
    c.beginPath();
    c.moveTo(20, 2 * side);
    c.lineTo(29, side * 9);
    c.lineTo(35, side * (9 + 2 * Math.cos(state.t * 6)));
    c.lineWidth = 1.1;
    c.strokeStyle = "#612b16";
    c.stroke();
  }
  c.save();
  c.beginPath();
  c.moveTo(-32, -13);
  c.lineTo(-12, -12);
  c.lineTo(-9, -4);
  c.lineTo(6, -4);
  c.lineTo(14, -10);
  c.lineTo(24, -9);
  c.lineTo(25, 9);
  c.lineTo(9, 9);
  c.lineTo(4, 4);
  c.lineTo(-8, 4);
  c.lineTo(-12, 12);
  c.lineTo(-32, 13);
  c.closePath();
  c.clip();
  c.drawImage(tiles[3], 12, 813, 522, 256, -31, -13, 58, 27);
  c.restore();
  if (carrying) {
    const g = c.createLinearGradient(25, -7, 30, 7);
    g.addColorStop(0, "#ffed99");
    g.addColorStop(0.5, "#f2ae31");
    g.addColorStop(1, "#97501b");
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(31, 0, 9, 5, 0.3, 0, TAU);
    c.fill();
    c.strokeStyle = "#88501b";
    c.stroke();
  }
  c.restore();
}
function drawBeetle(c, state = study) {
  const u = state.done
    ? 1
    : state.step === 3
      ? easeLens((state.t - state.since) / 3.5)
      : 0;
  const x = 598 + u * 607,
    y = 633 - 63 * u - 15 * Math.sin(Math.PI * u),
    phase = u * 14;
  c.save();
  c.translate(x, y);
  c.rotate(-0.1);
  bodyShadow(c, -4, 35, 92, 14, 0.72);
  for (let i = 0; i < 3; i++) legPair(c, phase, -17 + 24 * i, 0, -1, i, true);
  c.save();
  c.translate(0, Math.sin(phase * TAU) * 1.6 + 0.46 * Math.cos(state.t * 3));
  // The body sits over the animated legs. Trace its underside at the joints.
  c.beginPath();
  c.moveTo(-85, 9);
  c.lineTo(-65, 5);
  c.lineTo(-45, 6);
  c.lineTo(-17, 7);
  c.lineTo(5, 1);
  c.lineTo(21, 0);
  c.lineTo(38, 2);
  c.lineTo(61, 14);
  c.lineTo(88, -1);
  c.lineTo(89, -63);
  c.lineTo(-88, -63);
  c.closePath();
  c.clip();
  c.drawImage(tiles[3], 635, 718, 619, 282, -83, -61, 168, 77);
  c.restore();
  for (let i = 0; i < 3; i++) legPair(c, phase, -27 + 28 * i, 0, 1, i, true);
  c.restore();
}
function drawHabitat(c) {
  c.drawImage(tiles[study.i], 0, 0, 1672, 941);
  if (study.i === 0) drawBee(c);
  if (study.i === 1) {
    for (const v of [0, 0.25, 0.5, 0.75]) {
      ant(c, (study.t * 0.068 + v + 0.12) % 1, true);
      ant(c, 1 - ((study.t * 0.077 + v + 0.04) % 1), false);
    }
  }
  if (study.i === 2) drawBeetle(c);
}
function drawReading(x, y, value, colour) {
  const p = point({ x, y });
  const c = glass;
  c.save();
  c.translate(p.x, p.y);
  c.strokeStyle = colour;
  c.fillStyle = "#0b2327ef";
  c.lineWidth = 1.8;
  c.beginPath();
  c.roundRect(-37, -17, 74, 34, 12);
  c.fill();
  c.stroke();
  c.textAlign = "center";
  c.fillStyle = colour;
  c.direction = "ltr";
  c.font = "bold 16px DM,Ar,sans-serif";
  c.fillText(num(value) + "°C", 0, 6);
  c.restore();
}
function paintLens() {
  if (!study || !windowBox) return;
  const c = glass,
    { w, h, ox, oy, split, scale } = windowBox;
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(ox, oy);
  c.scale(scale, scale);
  drawHabitat(c);
  c.restore();
  const p = point(study),
    r = split
      ? Math.max(32, Math.min(oy * 0.42, w * 0.33))
      : Math.min(w * 0.185, h * 0.264, 178);
  const cx = split ? w / 2 : clamp(p.x, r + 4, w - r - 4);
  const cy = split ? oy * 0.5 : clamp(p.y, r + 4, h - r - 4);
  const sample = scale * 2.5;
  c.save();
  c.translate(cx, cy);
  // The brass rim and leather grip stay in screen space.
  c.save();
  c.rotate(-0.71);
  c.shadowColor = "#150b084f";
  c.shadowBlur = 9;
  const grip = c.createLinearGradient(-14, 0, 14, 0);
  ["#061d22", "#357674", "#1e4743", "#071b1e"].forEach((col, i) =>
    grip.addColorStop(i / 3, col)
  );
  c.fillStyle = grip;
  c.beginPath();
  c.roundRect(-r * 0.104, r, r * 0.208, r * 0.54, 6);
  c.fill();
  c.fillStyle = "#cd9651";
  c.fillRect(-r * 0.11, r + 0.04 * r, r * 0.22, r * 0.076);
  c.restore();
  const rim = c.createLinearGradient(-r, -r, r, r);
  ["#7b4723", "#ffdfa1", "#b77b36", "#fff0b7", "#633619", "#c09258"].forEach(
    (col, i) => rim.addColorStop(i / 5, col)
  );
  c.fillStyle = rim;
  c.shadowColor = "#1a0f0b77";
  c.shadowBlur = 16;
  c.beginPath();
  c.arc(0, 0, r, 0, TAU);
  c.fill();
  c.shadowBlur = 0;
  c.fillStyle = "#192c2c";
  c.beginPath();
  c.arc(0, 0, r * 0.957, 0, TAU);
  c.fill();
  c.beginPath();
  c.arc(0, 0, r * 0.921, 0, TAU);
  c.clip();
  c.save();
  c.scale(sample, sample);
  c.translate(
    -clamp(study.x, r / sample, 1672 - r / sample),
    -clamp(study.y, r / sample, 941 - r / sample)
  );
  drawHabitat(c);
  c.restore();
  const glassEdge = c.createRadialGradient(0, 0, r * 0.52, 0, 0, r);
  glassEdge.addColorStop(0, "#ffffff00");
  glassEdge.addColorStop(0.75, "#061d3133");
  glassEdge.addColorStop(1, "#00101caa");
  c.fillStyle = glassEdge;
  c.fillRect(-r, -r, 2 * r, 2 * r);
  c.strokeStyle = "#fffbe8ad";
  c.lineWidth = 2.6;
  c.beginPath();
  c.arc(0, 0, r * 0.86, 3.66, 4.42);
  c.stroke();
  c.restore();
  if (split || Math.abs(cx - p.x) > r * 0.32 || Math.abs(cy - p.y) > r * 0.32) {
    c.save();
    c.shadowBlur = 4;
    c.shadowColor = "#0a191a";
    c.strokeStyle = "#fff1b0";
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(p.x, p.y, 14, 0, TAU);
    c.stroke();
    c.restore();
  }
  if (study.i === 2 && study.step > 0) {
    drawReading(395, 584, 47, "#ffc381");
    if (study.step > 1) drawReading(1225, 420, 32, "#88e6d3");
  }
}
Promise.all(tiles.map(a => a.decode()))
  .then(() => {
    lensReady = true;
    $("tiny").disabled = false;
    $("tiny").onclick = () => beginLens(false);
  })
  .catch(() => {
    $("tiny").disabled = false;
    $("tiny").onclick = () => location.reload();
    put("tiny", L("Reload the lens", "أعيدي تحميل العدسة"));
  });
