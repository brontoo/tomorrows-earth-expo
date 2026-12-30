import {
  capacity,
  pulses,
  sites,
  limit,
  route,
  read,
  original,
  inundated,
  createValley,
} from "./storm.js";

export function createPlanner({
  $,
  tr,
  icon,
  motion,
  tapTone,
  mix,
  muted,
  finish,
}) {
  const marks = $("markers"),
    desk = $("desk"),
    actions = $("planActions"),
    plate = $("basinPlate");
  let mode = "off",
    saved = false,
    site = 0,
    setting = 3,
    plan,
    attempt = 0,
    firstTestPassed = false,
    baseline = false,
    frame = 0,
    paused = false,
    last = 0,
    raf = 0,
    draw,
    noise;
  const names = () => [
    tr("Old campsite", "المخيّم القديم"),
    tr("High terrace", "المسطّح المرتفع"),
    tr("Low bend", "المنعطف المنخفض"),
  ];
  const letter = i => tr("ABC"[i], "أبج"[i]);
  function start(afterRescue) {
    stop();
    saved = afterRescue;
    site = 0;
    setting = 3;
    attempt = 0;
    plan = null;
    mode = "brief";
    baseline = false;
    draw ??= createValley($("watershed"), plate);
  }
  function stop() {
    mode = "off";
    clearClock();
    paused = false;
  }
  function clearClock() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (noise) {
      const { src, gain, ctx } = noise;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.045);
      src.stop(ctx.currentTime + 0.28);
      noise = null;
    }
  }
  // Filtered noise tracks the simulated discharge and honours the mission mute.
  function sound() {
    const ctx = mix.ctx;
    if (
      !ctx ||
      !ctx.createBuffer ||
      muted() ||
      paused ||
      motion.matches ||
      mode !== "run"
    )
      return;
    if (!noise) {
      const src = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter(),
        gain = ctx.createGain();
      const sample = ctx.createBuffer(2, 2 * ctx.sampleRate, ctx.sampleRate);
      for (let k = 0; k < 2; k++) {
        const a = sample.getChannelData(k);
        for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
      }
      src.buffer = sample;
      src.loop = true;
      gain.gain.value = 0;
      filter.type = "lowpass";
      filter.Q.value = 0.42;
      src.connect(filter).connect(gain).connect(mix.output);
      src.start();
      noise = { src, gain, filter, ctx };
    }
    const f = read(plan, frame, "input");
    noise.gain.gain.setTargetAtTime(0.03 + 0.033 * f, ctx.currentTime, 0.12);
    noise.filter.frequency.setTargetAtTime(350 + f * 150, ctx.currentTime, 0.1);
  }
  function go(next) {
    clearClock();
    mode = next;
    baseline = false;
    paused = false;
    if (mode === "run") {
      frame = 0;
      attempt++;
      plan = route(setting);
      if (attempt === 1)
        firstTestPassed = !inundated(site, plan.peak) && plan.peak <= limit;
      if (motion.matches) mode = "compare";
    }
    render();
    $("planTitle").focus({ preventScroll: true });
    $("board").scrollTop = 0;
    if (!motion.matches && mode === "compare")
      $("atlas").animate([{ opacity: 0.42 }, { opacity: 1 }], {
        duration: 420,
      });
    if (!motion.matches)
      $("board").animate([{ opacity: 0.48 }, { opacity: 1 }], {
        duration: 260,
      });
  }
  function pause() {
    if (mode !== "run" || paused) return false;
    paused = true;
    render();
    return true;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  function tick(now) {
    if (mode !== "run" || paused) return;
    if (now - last >= 1000 / 30) {
      frame += Math.min(0.15, (now - last) / 780);
      last = now;
      if (frame >= 11.8) {
        tapTone(700);
        go("compare");
        return;
      }
      draw(plan, site, frame, frame * 0.78);
      stats();
      sound();
    }
    raf = requestAnimationFrame(tick);
  }
  function paint() {
    if (mode === "off") return;
    if (mode === "brief" || baseline)
      draw(original, 0, original.peakAt, 4, true);
    else if (mode === "compare") draw(plan, site, plan.peakAt, 4, true);
    else if (mode === "run") draw(plan, site, frame, frame * 0.78);
    else draw(mode === "gate" ? route(setting) : original, site, 0, 0, true);
  }
  plate.addEventListener("load", paint);
  function button(id, html, act, cls = "", parent = actions) {
    const b = document.createElement("button");
    b.id = id;
    b.className = cls;
    b.type = "button";
    b.innerHTML = html;
    b.onclick = () => {
      tapTone(660);
      act();
    };
    parent.append(b);
    return b;
  }
  function position(el, x, y) {
    el.style.left = x / 16.72 + "%";
    el.style.top = y / 9.4 + "%";
  }
  function tag(id, name, x, y, status = "") {
    const el = document.createElement("span");
    el.id = id;
    el.className = "terrainTag " + status;
    el.textContent = name;
    el.dir = "auto";
    marks.append(el);
    position(el, x, y);
  }
  function indicators() {
    marks.replaceChildren();
    if (mode === "site") {
      sites.forEach(([x, y], i) => {
        const pin = button(
          "plot" + i,
          letter(i),
          () => select(i),
          "plot",
          marks
        );
        pin.setAttribute("aria-label", names()[i]);
        pin.setAttribute("aria-pressed", String(i === site));
        position(pin, x, y - 143);
      });
      return;
    }
    const before = mode === "brief" || baseline;
    const result = mode === "brief" || mode === "compare";
    const p = before ? original : plan,
      n = before ? 0 : site;
    const state = unsafe => (result ? (unsafe ? "lost" : "kept") : "");
    tag(
      "townTag",
      tr("Village", "القرية"),
      393,
      491,
      state(p && p.peak > limit)
    );
    tag(
      "pondTag",
      tr("Basin", "الحوض"),
      448,
      156,
      mode === "gate" ? "focus" : ""
    );
    tag(
      "campTag",
      tr("Camp", "المخيّم"),
      sites[n][0],
      sites[n][1] - 117,
      state(p && inundated(n, p.peak))
    );
  }
  function select(i) {
    site = i;
    for (let k = 0; k < 3; k++) {
      for (const id of ["plot", "spot"])
        $(id + k).setAttribute("aria-pressed", String(k === site));
    }
    paint();
    if (!motion.matches)
      $("plot" + i).animate([{ scale: 1.22 }, { scale: 1 }], { duration: 320 });
  }
  function chart() {
    const graph = document.createElement("div");
    graph.className = "stormGraph";
    graph.dir = "ltr";
    graph.setAttribute("role", "img");
    graph.setAttribute(
      "aria-label",
      tr(
        "Incoming storm. Peak flow 10. Village limit 6.",
        "ذروة التدفّق 10. الحدّ عند القرية 6."
      )
    );
    graph.innerHTML =
      pulses.map(n => '<i style="height:' + n * 10 + '%"></i>').join("") +
      "<em></em><b></b>";
    const pick = e => {
      const r = graph.getBoundingClientRect();
      setting = Math.min(
        10,
        Math.max(0, Math.round((10 * (r.bottom - e.clientY)) / r.height))
      );
      adjust();
    };
    graph.onpointerdown = e => {
      graph.setPointerCapture(e.pointerId);
      pick(e);
    };
    graph.onpointermove = e => {
      if (graph.hasPointerCapture(e.pointerId)) pick(e);
    };
    desk.append(graph);
  }
  function adjust() {
    $("markValue").textContent = setting;
    $("trigger").value = setting;
    desk.style.setProperty("--threshold", setting * 10 + "%");
    const preview = route(setting);
    const bars = desk.querySelectorAll(".stormGraph i");
    preview.waves.forEach(({ input, diverted }, i) =>
      bars[i].style.setProperty("--stored", (100 * diverted) / input + "%")
    );
    $("trigger").setAttribute(
      "aria-valuetext",
      tr(
        "Above " + setting + ". Peak flow " + preview.peak,
        "فوق " + setting + ". ذروة التدفّق " + preview.peak
      )
    );
    $("forecast").textContent = tr(
      "Peak " + preview.peak + " · limit 6",
      "الذروة " + preview.peak + " · الحدّ 6"
    );
    $("forecast").className = preview.peak > limit ? "lost" : "kept";
  }
  function meter() {
    desk.innerHTML =
      '<div class="storage"><strong id="basinLevel"></strong><progress id="supply" max="' +
      capacity +
      '"></progress></div><div class="storage"><strong id="villageLevel"></strong><progress id="streamLevel" max="10"></progress></div>';
    stats();
  }
  function stats() {
    const stored = Math.round(read(plan, frame, "stored")),
      flow = Math.round(read(plan, frame - 0.55, "out"));
    $("basinLevel").textContent = tr(
      "Basin · " + stored + " of 14 units",
      "الحوض · " + stored + " من 14 وحدة"
    );
    $("supply").value = stored;
    $("streamLevel").value = flow;
    $("streamLevel").classList.toggle("over", flow > limit);
    $("villageLevel").textContent = tr(
      "Village flow · " + flow + " / limit 6",
      "التدفّق عند القرية · " + flow + " والحدّ 6"
    );
    $("supply").setAttribute("aria-label", $("basinLevel").textContent);
    $("streamLevel").setAttribute("aria-label", $("villageLevel").textContent);
  }
  function impact(p, n) {
    const wet = inundated(n, p.peak),
      high = p.peak > limit;
    const row = (what, value, risk) =>
      '<div class="resultLine"><span>' +
      what +
      '</span><strong class="' +
      (risk ? "lost" : "kept") +
      '">' +
      value +
      "</strong></div>";
    desk.innerHTML =
      row(
        tr("Campsite", "المخيّم"),
        wet ? tr("Flooded", "غمرته المياه") : tr("Dry", "جافّ"),
        wet
      ) +
      row(
        tr("Village edge", "طرف القرية"),
        high ? tr("Flooded", "غمرته المياه") : tr("Dry", "جافّ"),
        high
      ) +
      row(
        tr("Peak flow", "ذروة التدفّق"),
        tr(p.peak + " · limit 6", p.peak + " · الحدّ 6"),
        high
      );
  }
  function render() {
    if (mode === "off") return;
    mix.pause(paused);
    const focus = document.activeElement?.id;
    clearClock();
    desk.replaceChildren();
    actions.replaceChildren();
    $("planning").dataset.stage = mode;
    const headline = (step, title, message, caption) => {
      $("planStep").textContent = step;
      $("planTitle").textContent = title;
      $("planInfo").textContent = message;
      $("mapMode").textContent = caption;
    };
    const mapTitle = tr("Planning model", "نموذج التخطيط");
    const first = tr("Original flood", "السيل الأصلي");
    if (mode === "brief") {
      headline(
        saved
          ? tr("4/4 safe · After the rescue", "الأربعة بأمان · بعد الإنقاذ")
          : tr("Noora’s flood lab", "مختبر نورة للسيول"),
        tr("The next storm", "العاصفة القادمة"),
        tr(
          "The flood reached the empty camp and the village. Move the tents and store some water in the basin. Can you keep both sites dry?",
          "وصل السيل إلى المخيّم الخالي والقرية. انقلي الخيام وخزّني بعض المياه في الحوض. هل يمكنكِ حماية الموقعين؟"
        ),
        first
      );
      impact(original, 0);
      button(
        "placeCamp",
        tr("Plan a new camp", "خطّطي لمخيّم جديد") + icon("arrow"),
        () => go("site"),
        "gold"
      );
    } else if (mode === "site") {
      headline(
        tr("01 / Camp location", "٠١ / موقع المخيّم"),
        tr("Where can we camp?", "أين نخيّم؟"),
        tr(
          "Tap a letter to move the tents. Look for flat ground above the reach of the flood.",
          "اضغطي على حرف لنقل الخيام. ابحثي عن أرض مستوية ومرتفعة بعيداً عن مياه السيل."
        ),
        mapTitle
      );
      names().forEach((name, i) => {
        const b = button(
          "spot" + i,
          "<b>" + letter(i) + "</b>" + name,
          () => select(i),
          "siteRow",
          desk
        );
        b.setAttribute("aria-pressed", String(i === site));
      });
      button(
        "toGate",
        tr("Set up the basin", "اضبطي الحوض") + icon("arrow"),
        () => go("gate"),
        "gold"
      );
    } else if (mode === "gate") {
      headline(
        tr("02 / Flood storage", "٠٢ / تخزين مياه السيل"),
        tr("When should it fill?", "متى يمتلئ الحوض؟"),
        tr(
          "Drag the gold line. Water above it can fill the basin (14 units). Green shows what it holds. Keep the blue flow at 6 or less.",
          "اسحبي الخط الذهبي. تدخل المياه فوقه إلى الحوض الذي يتّسع لـ 14 وحدة. الأخضر للماء المخزّن. أبقي التدفّق الأزرق عند 6 أو أقلّ."
        ),
        mapTitle
      );
      desk.innerHTML =
        '<div class="levelHeading"><label for="trigger">' +
        tr("Start storing above", "ابدئي التخزين فوق") +
        '</label><output id="markValue" for="trigger"></output></div>';
      chart();
      const range = document.createElement("input");
      range.id = "trigger";
      range.dir = "ltr";
      range.type = "range";
      range.min = 0;
      range.max = 10;
      range.step = 1;
      range.oninput = () => {
        setting = +range.value;
        adjust();
      };
      desk.append(range);
      const key = document.createElement("div");
      key.className = "rangeKey";
      key.dir = "ltr";
      key.innerHTML =
        '<span>0</span><strong id="forecast" dir="auto"></strong><span>10</span>';
      desk.append(key);
      adjust();
      button("backSite", tr("Move camp", "نقل المخيّم"), () => go("site"));
      button(
        "tryStorm",
        tr("Test storm", "اختبري العاصفة") + icon("play"),
        () => go("run"),
        "gold"
      );
    } else if (mode === "run") {
      headline(
        tr("03 / Storm test", "٠٣ / اختبار العاصفة"),
        paused
          ? tr("Test paused", "توقّف الاختبار مؤقّتاً")
          : tr("Follow the flood", "تتبّعي السيل"),
        tr(
          "Watch the basin as the water rises. Once it fills, all new runoff flows towards the village.",
          "راقبي الحوض مع ارتفاع المياه. بعد امتلائه تتّجه كلّ المياه الجديدة نحو القرية."
        ),
        tr("Simulation", "محاكاة")
      );
      meter();
      button(
        "holdStorm",
        icon(paused ? "play" : "pause") +
          (paused ? tr("Resume", "متابعة") : tr("Pause", "إيقاف مؤقّت")),
        () => {
          paused = !paused;
          render();
        }
      );
      button("endStorm", tr("See results", "عرض النتائج"), () => go("compare"));
      if (!paused) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
        sound();
      }
    } else {
      const wet = inundated(site, plan.peak),
        high = plan.peak > limit,
        passed = !wet && !high;
      const hint = high
        ? setting < 5
          ? tr(
              "The basin filled too soon. Raise the gold line to save space for the peak.",
              "امتلأ الحوض مبكّراً. ارفعي الخط الذهبي لترك مساحة لذروة السيل."
            )
          : tr(
              "Too much water passed the basin. Lower the line so it starts storing sooner.",
              "تجاوزت مياه كثيرة الحوض. اخفضي الخط ليبدأ التخزين مبكّراً."
            )
        : "";
      const campHint = wet
        ? tr(
            "Move the tents to the high terrace.",
            "انقلي الخيام إلى المسطّح المرتفع."
          )
        : "";
      headline(
        tr(
          "Storm test " + attempt + " / Peak flow",
          "اختبار العاصفة " + attempt + " / ذروة التدفّق"
        ),
        baseline
          ? tr("Before your changes", "قبل التعديل")
          : passed
            ? tr("Both sites stayed dry", "بقي الموقعان جافّين")
            : tr("Refine your plan", "عدّلي خطّتك"),
        baseline
          ? tr(
              "The original camp was on low ground. All the runoff flowed towards the village, with a peak of 10.",
              "كان المخيّم القديم في أرض منخفضة. تدفّقت المياه كلّها نحو القرية وبلغت الذروة 10."
            )
          : passed
            ? tr(
                "The basin held " +
                  plan.stored +
                  " units. Compare the two flood maps to see how much less water reached the village.",
                "احتفظ الحوض بـ " +
                  plan.stored +
                  " وحدة. قارني الخريطتين لتري كيف انخفض تدفّق المياه نحو القرية."
              )
            : campHint + " " + hint,
        baseline ? first : tr("Your plan", "خطّتك")
      );
      impact(baseline ? original : plan, baseline ? 0 : site);
      const swap = document.createElement("div");
      swap.className = "planSwap";
      desk.append(swap);
      for (const old of [true, false]) {
        const b = button(
          old ? "beforeTest" : "afterTest",
          old ? tr("Original", "قبل التعديل") : tr("Your plan", "خطّتك"),
          () => {
            baseline = old;
            render();
          },
          "",
          swap
        );
        b.setAttribute("aria-pressed", String(baseline === old));
      }
      if (passed) {
        button("editPlan", tr("Experiment again", "تجربة أخرى"), () =>
          go("site")
        );
        button(
          "sendPlan",
          tr("Field report", "التقرير") + icon("arrow"),
          () => finish(plan, firstTestPassed),
          "gold"
        );
      } else {
        button(
          "editPlan",
          tr("Move camp", "نقل المخيّم"),
          () => go("site"),
          wet ? "gold" : ""
        );
        button(
          "editGate",
          tr("Adjust basin", "تعديل الحوض"),
          () => go("gate"),
          wet ? "" : "gold"
        );
      }
    }
    indicators();
    paint();
    if (focus && $(focus) && $("planning").contains($(focus)))
      $(focus).focus({ preventScroll: true });
  }
  return { start, stop, render, pause };
}
