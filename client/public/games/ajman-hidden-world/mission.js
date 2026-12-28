// The mission guide uses the game's existing journal. A shortcut never earns
// credit for skipped activities, and the two observation tools work in either order.
const guideSteps = [
  [
    "camera",
    ["Camera", "الكاميرا"],
    [
      "Photograph a bird, a mammal and a reptile. Find out where each hunts, rests or warms up.",
      "صوّري طائراً وثديياً وزاحفاً. اكتشفي أين يصطاد كلّ منها أو يستريح أو يتدفّأ.",
    ],
  ],
  [
    "glass",
    ["Hand lens", "العدسة"],
    [
      "Follow a bee, track an ant and find a cool place for a beetle. Look for food and shelter.",
      "تتبّعي نحلة ونملة وابحثي عن مكان بارد لخنفساء. لاحظي مصادر الغذاء والمأوى.",
    ],
  ],
  [
    "web",
    ["Nature Lab", "مختبر الطبيعة"],
    [
      "Test how flowers, shade and light at night affect the animals of Masfout.",
      "اختبري تأثير الأزهار والظلّ والإضاءة الليلية على حيوانات مصفوت.",
    ],
  ],
];
function cameraPrompt() {
  if (photos.size === 3)
    return L(
      "All three photos saved. Open your journal.",
      "حفظتِ الصور الثلاث. افتحي الدفتر."
    );
  const i = subjects.findIndex((s, j) => !photos.has(j));
  if (!photos.size)
    return L(
      "Tap an animal to focus. Look for blue feathers in the tree.",
      "اضغطي على حيوان لتركيز العدسة. ابحثي عن ريش أزرق على الشجرة."
    );
  return T(subjects[i].clue);
}
function showJourney(active, plan = 0) {
  const host = $(["field", "micro", "eco"][active]).querySelector("header");
  let button = host.querySelector(".journey");
  if (!button) {
    button = document.createElement("button");
    button.className = "journey";
    host.insertBefore(button, host.querySelector(".nav"));
  }
  const counts = [
    photos.size,
    finishedLens ? 3 : study?.records.length || 0,
    plan,
  ];
  const desc = L("Mission progress", "تقدّم المهمة");
  button.setAttribute(
    "aria-label",
    desc +
      " · " +
      T(guideSteps[active][1]) +
      " " +
      num(counts[active]) +
      "/" +
      num(3)
  );
  button.title = desc;
  button.innerHTML = guideSteps
    .map(
      ([key, name], i) =>
        '<span class="' +
        (active === i ? "here " : "") +
        (counts[i] === 3 ? "achieved" : "") +
        '">' +
        (counts[i] === 3 ? "✓" : icon(key)) +
        "<b>" +
        T(name) +
        "</b></span>"
    )
    .join("<i></i>");
  button.onclick = () => {
    const rows = guideSteps.map(([key, name, copy], i) => {
      const count = counts[i],
        state =
          count === 3
            ? L("Complete", "مكتمل")
            : count || i === active
              ? num(count) + " / " + num(3)
              : L("Not started", "لم يبدأ");
      return (
        '<div class="guideRow ' +
        (i === active ? "here" : "") +
        '">' +
        icon(key) +
        "<div><strong>" +
        T(name) +
        "</strong><small>" +
        state +
        "</small><p>" +
        T(copy) +
        "</p></div></div>"
      );
    });
    card(
      "assignment",
      L("Noora’s field plan", "خطّة نورة الميدانية"),
      L("Wildlife of Masfout", "الحياة البرية في مصفوت"),
      rows.join(""),
      [[L("Back to the mission", "العودة إلى المهمة"), dismiss, true]]
    );
  };
}
(() => {
  const movie = $("briefing"),
    surface = $("cinema"),
    c = surface.getContext("2d"),
    opening = new Image();
  opening.src = "briefing.webp";
  const shots = [
    {
      name: ["Masfout  /  Ajman", "مصفوت  /  عجمان"],
      title: ["A mountain of clues", "أسرار الجبل"],
      line: [
        "You’re Noora, a wildlife ranger. Two patches of flowers may be cleared. What could that change for wildlife here?",
        "أنتِ نورة، حارسة الحياة البرية. قد تُزال بقعتان من الأزهار. كيف سيؤثر ذلك في الكائنات هنا؟",
      ],
      seconds: 6.4,
    },
    {
      name: ["01  /  Wildlife camera", "٠١  /  كاميرا الحياة البرية"],
      title: ["Who lives here?", "من يعيش هنا؟"],
      line: [
        "Photograph three animals. Look closely at the places they use to hunt, rest and warm up.",
        "صوّري ثلاثة حيوانات. تأمّلي الأماكن التي تصطاد فيها وتستريح وتتدفّأ.",
      ],
      seconds: 5.7,
    },
    {
      name: ["02  /  Hand lens", "٠٢  /  العدسة المكبّرة"],
      title: ["Look closer", "أمعني النظر"],
      line: [
        "Even a single flower can feed a visitor. Follow three insects to find the food and shelter they need.",
        "قد توفّر زهرة واحدة غذاءً لزائرة صغيرة. تتبّعي ثلاث حشرات واكتشفي ما تحتاج إليه من غذاء ومأوى.",
      ],
      seconds: 5.8,
    },
    {
      name: ["03  /  Nature Lab", "٠٣  /  مختبر الطبيعة"],
      title: ["The Missing Flowers", "الأزهار المفقودة"],
      line: [
        "Test two plans in a virtual meadow. Which one helps bees carry pollen between flowers? Start by picking up your camera.",
        "جرّبي خطّتين في مرج افتراضي. أيّهما تساعد النحل على نقل حبوب اللقاح بين الأزهار؟ ابدئي الآن بالكاميرا.",
      ],
      seconds: 7.3,
    },
  ];
  const offset = () => shots.slice(0, scene).reduce((sum, shot) => sum + shot.seconds, t);
  function scoreShot(jump) {
    soundscape.film(offset(), paused, jump);
    if (!paused && scene === 1) soundscape.play("bird");
    if (!paused && scene === 2) soundscape.play("bee");
  }
  let scene = 0,
    t = 0,
    raf = 0,
    last = 0,
    paused = true,
    ended = false,
    W = 0,
    H = 0;
  const bar = $("chapterBar"),
    next = $("filmNext"),
    motion = $("filmMotion");
  const isOpen = () => !movie.hidden;
  const cover = (img, zoom, x, y) => {
    const scale = Math.max(W / 1672, H / 941) * zoom;
    c.drawImage(
      img,
      (W - 1672 * scale) * x,
      (H - 941 * scale) * y,
      1672 * scale,
      941 * scale
    );
  };
  function viewAt(x, y, scale, u, v) {
    c.translate(
      clamp(W * u - x * scale, W - 1672 * scale, 0),
      clamp(H * v - y * scale, H - 941 * scale, 0)
    );
    c.scale(scale, scale);
  }
  function wildlifeShot(u) {
    // Track the perched roller using the same joints and pose as the camera.
    const scale = Math.max(W / 670, H / 515) * (1 + 0.39 * u);
    c.save();
    viewAt(400, 315, scale, 0.58, 0.37);
    renderLandscape(c, 0, 0, 1672, 941, t + 1.8);
    c.translate(397, 317);
    c.lineWidth = 2.2 / scale;
    c.shadowColor = "#101910";
    c.shadowBlur = 4;
    c.strokeStyle = u > 0.45 ? "#ffdc8b" : "#fff9db";
    c.lineCap = "round";
    for (const dx of [-1, 1])
      for (const dy of [-1, 1]) {
        c.beginPath();
        c.moveTo(dx * 63, dy * 67);
        c.lineTo(dx * 83, dy * 67);
        c.lineTo(dx * 83, dy * 47);
        c.stroke();
      }
    c.restore();
  }
  function insects(u) {
    const state = { t, step: 1, since: 1.38, done: false };
    const pose = beePose(state);
    const zoom =
      Math.max(W / 1590, H / 890) * (1.21 - 0.12 * Math.sin(Math.PI * u));
    c.save();
    viewAt(pose.x, pose.y, zoom, 0.45, 0.39);
    c.drawImage(tiles[0], 0, 0, 1672, 941);
    drawBee(c, state);
    c.restore();
  }
  function drawFrame() {
    if (!isOpen() || !W || !H) return;
    const fraction = t / shots[scene].seconds,
      u = motionPref.matches ? 0.72 : easeLens(fraction);
    c.save();
    c.fillStyle = "#092022";
    c.fillRect(0, 0, W, H);
    if (scene === 0)
      cover(
        opening.complete && opening.naturalWidth ? opening : art,
        1 + 0.068 * u,
        0.68,
        0.19
      );
    if (scene === 1) wildlifeShot(u);
    if (scene === 2) insects(u);
    if (scene === 3) meadow.render(c, W, H, t, { dolly: u, pollen: true });
    // A brief dip in light separates shots without moving the controls.
    if (!paused && !motionPref.matches) {
      const fade = clamp(
        Math.min(
          scene === 0 ? 1 : t,
          scene === 3 ? 1 : shots[scene].seconds - t
        ) / 0.33,
        0,
        1
      );
      c.fillStyle = "rgba(7,25,28," + (1 - fade) * 0.68 + ")";
      c.fillRect(0, 0, W, H);
    }
    c.restore();
    for (let i = 0; i < 4; i++) {
      bar.children[i].style.setProperty(
        "--filled",
        (i < scene ? 100 : i > scene ? 0 : Math.max(6, fraction * 100)) + "%"
      );
    }
  }
  function resizeMovie() {
    if (!isOpen()) return;
    W = surface.clientWidth;
    H = surface.clientHeight;
    if (!W || !H) return;
    const d = Math.min(2, devicePixelRatio || 1, Math.sqrt(3000000 / (W * H)));
    surface.width = Math.round(W * d);
    surface.height = Math.round(H * d);
    c.setTransform(d, 0, 0, d, 0, 0);
    drawFrame();
  }
  function labels() {
    const item = shots[scene];
    put("sceneName", T(item.name));
    put("sceneTitle", T(item.title));
    $("sceneLine").textContent = T(item.line);
    put("reelPlace", L("Ranger briefing", "موجز المهمة"));
    put("filmExit", icon("home"));
    attr("filmExit", L("Return to camp", "العودة إلى المخيم"));
    put("filmLang", L("عربي", "EN"));
    attr("filmLang", L("العربية", "English"));
    put("skipFilm", L("Skip to camera", "تخطّي إلى الكاميرا"));
    $("skipFilm").hidden = scene === 3;
    put("filmBack", icon("arrow"));
    attr("filmBack", L("Previous scene", "المشهد السابق"));
    $("filmBack").disabled = scene === 0;
    put("filmMotion", icon(ended ? "replay" : paused ? "resume" : "pause"));
    attr(
      "filmMotion",
      ended
        ? L("Replay briefing", "إعادة الموجز")
        : paused
          ? L("Play briefing", "تشغيل الموجز")
          : L("Pause briefing", "إيقاف الموجز مؤقتاً")
    );
    put(
      "filmNext",
      (scene === 3
        ? icon("camera") + L("Open camera", "افتحي الكاميرا")
        : L("Next", "التالي")) + icon("arrow")
    );
    for (let i = 0; i < 4; i++) {
      const b = bar.children[i];
      b.setAttribute("aria-label", T(shots[i].title));
      b.setAttribute("aria-current", i === scene ? "step" : "false");
    }
    movie.dataset.shot = scene;
  }
  function schedule() {
    cancelAnimationFrame(raf);
    last = 0;
    raf = 0;
    if (isOpen() && !paused && !document.hidden)
      raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (paused || !isOpen() || document.hidden) return;
    if (!last || now - last >= 31) {
      if (last) t += (now - last) / 1000;
      last = now;
      if (t >= shots[scene].seconds) {
        if (scene === 3) {
          paused = true;
          ended = true;
          t = shots[scene].seconds;
        } else {
          scene++;
          t = 0;
        }
        labels();
        scoreShot(false);
      }
      if (!paused) soundscape.clock(offset());
      drawFrame();
    }
    if (!paused) raf = requestAnimationFrame(tick);
  }
  function go(n) {
    scene = clamp(n, 0, 3);
    ended = false;
    t = 0;
    scoreShot(true);
    labels();
    resizeMovie();
    schedule();
  }
  function leave(camera) {
    movie.hidden = true;
    paused = true;
    schedule();
    window.scrollTo(0, 0);
    if (camera) start();
    else home();
  }
  paths.replay = "M4 9a8.5 8.5 0 1 1 0 6M4 3v6h6";
  for (let i = 0; i < 4; i++) {
    const b = document.createElement("button");
    b.onclick = () => go(i);
    bar.append(b);
  }
  $("missionStart").onclick = async () => {
    if (missing) return location.reload();
    if (!lensReady || !(await meadow.ready)) {
      card(
        "load",
        L("Masfout", "مصفوت"),
        L("The meadow could not load", "تعذّر تحميل المرج"),
        "<p>" +
          L(
            "Try again or choose a single activity from camp.",
            "حاولي مجدداً أو اختاري نشاطاً من المخيم."
          ) +
          "</p>",
        [
          [L("Reload", "إعادة التحميل"), () => location.reload(), true],
          [L("Camp", "المخيّم"), dismiss],
        ]
      );
      return;
    }
    $("home").hidden = true;
    movie.hidden = false;
    window.scrollTo(0, 0);
    paused = still;
    go(0);
    next.focus({ preventScroll: true });
  };
  $("filmExit").onclick = () => leave(false);
  $("skipFilm").onclick = () => leave(true);
  $("filmNext").onclick = () => (scene === 3 ? leave(true) : go(scene + 1));
  $("filmBack").onclick = () => go(scene - 1);
  $("filmMotion").onclick = () => {
    if (ended) {
      paused = false;
      go(0);
      return;
    }
    paused = !paused;
    soundscape.film(offset(), paused, true);
    labels();
    drawFrame();
    schedule();
  };
  $("filmLang").onclick = () => {
    ar = !ar;
    sync();
    labels();
    resizeMovie();
  };
  document.addEventListener("keydown", e => {
    if (!isOpen() || e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
    if (e.key === "Escape") {
      e.preventDefault();
      leave(false);
    }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(scene + ((e.key === "ArrowRight") !== ar ? 1 : -1));
    }
    if (e.key.toLowerCase() === "p") {
      e.preventDefault();
      motion.click();
    }
  });
  document.addEventListener("visibilitychange", schedule);
  motionPref.addEventListener("change", () => {
    if (isOpen() && motionPref.matches) {
      paused = true;
      go(scene);
    }
  });
  new ResizeObserver(resizeMovie).observe(surface);
  Promise.allSettled([
    meadow.ready,
    ...[opening, art, rig, ...tiles].map(img => img.decode()),
  ]).then(() => {
    $("missionStart").disabled = false;
  });
})();
