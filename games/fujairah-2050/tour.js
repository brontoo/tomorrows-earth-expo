import { evaluate, limits } from "./resources.js";
const $ = id => document.getElementById(id);
const starts = [0, 8, 15, 22],
  poses = [5.25, 11.5, 18.5, 29.5];

export function screening({
  t,
  format,
  icon,
  designText,
  mix,
  placement,
  designs,
  motion,
  render,
  exit,
}) {
  const state = { slots: placement, time: 0, paused: false, compare: false };
  let active = false,
    shot = 0,
    frame,
    previous;
  const badge = $("seal").cloneNode(true);
  badge.removeAttribute("id");
  $("impactSeal").append(badge);
  $("skySeal").append(badge.cloneNode(true));
  function stop() {
    active = false;
    cancelAnimationFrame(frame);
    $("beforeView").hidden = $("divider").hidden = true;
    $("town").removeAttribute("data-shot");
  }
  function start() {
    stop();
    active = true;
    shot = 0;
    state.time = motion.matches ? poses[0] : 0;
    state.compare = false;
    state.paused = motion.matches;
    state.shadow = -1;
    $("reveal").value = 34;
    resumeClock();
  }
  function resumeClock() {
    cancelAnimationFrame(frame);
    previous = performance.now();
    mix.playback(state);
    if (!state.paused) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!active || state.paused) return;
    if (!document.hidden) {
      state.time = Math.min(
        32,
        state.time + Math.max(0, now - previous) * 0.001
      );
      if (state.time >= 32) {
        finish();
        return;
      }
      while (state.time >= starts[shot + 1]) {
        shot++;
        story();
      }
      progress();
    }
    previous = now;
    frame = requestAnimationFrame(tick);
  }
  function pause() {
    if (!active || state.compare) return;
    state.paused = !state.paused;
    resumeClock();
    render();
  }
  function finish() {
    state.compare = true;
    state.paused = true;
    state.time = 32;
    cancelAnimationFrame(frame);
    mix.enter("results", motion.matches);
    render();
    $("film").scrollTop = 0;
    window.scrollTo(0, 0);
    $("impactTitle").focus({ preventScroll: true });
  }
  function next() {
    if (shot === 3) return finish();
    if (shot === 2) $("filmFinish").focus({ preventScroll: true });
    shot++;
    state.time = state.paused ? poses[shot] : starts[shot] + 1.5;
    resumeClock();
    render();
  }
  function story() {
    $("town").dataset.shot = shot;
    const id = shot < 3 ? shot : 0;
    const options = [
      [
        t("08:00 · School", "٠٨:٠٠ · المدرسة"),
        t("The first bell", "الجرس الأول"),
        t(
          "School buses bring children to the gate.",
          "تُوصل الحافلات الأطفال إلى بوابة المدرسة."
        ),
      ],
      [
        t("12:30 · Fresh market", "١٢:٣٠ · سوق الخضار"),
        t("A market for families", "سوق للعائلات"),
        placement[1] === 3
          ? t(
              "Families can walk here from nearby homes.",
              "تأتي العائلات سيراً من المنازل القريبة."
            )
          : t(
              "Delivery trucks reach the stalls from the main road.",
              "تصل شاحنات التوصيل إلى السوق من الطريق الرئيسي."
            ),
      ],
      [
        t("17:00 · Solar charging", "١٧:٠٠ · الشحن الشمسي"),
        t("Powered by sunshine", "طاقة من الشمس"),
        t(
          "Solar canopies shade cars while they charge.",
          "تُظلّل الألواح الشمسية السيارات أثناء شحنها."
        ),
      ],
      [
        t("19:00 · Gulf of Oman", "١٩:٠٠ · خليج عُمان"),
        t("Fujairah lights up", "تضيء الفجيرة"),
        t(
          "Your plan kept the lights on through the heatwave.",
          "بفضل خطتكِ، بقيت الأنوار مضاءة خلال موجة الحرّ."
        ),
      ],
    ][shot];
    const slot = placement[id];
    $("scene").style.setProperty("--stop-x", [0, 26.5, 0, 29, 48][slot] + "%");
    $("scene").style.setProperty(
      "--stop-y",
      [0, 61.5, 0, 82.6, 27][slot] + "%"
    );
    $("filmTime").textContent = options[0];
    $("filmTitle").textContent = options[1];
    $("filmDetail").textContent =
      shot === 3
        ? options[2]
        : designText(id, designs[id])[0] + " · " + options[2];
    $("filmNext").hidden = shot === 3;
    $("filmNext").innerHTML = t("Next stop", "المحطة التالية") + icon("arrow");
    $("filmFinish").textContent = t("Your impact", "أثر خطتكِ");
    $("filmPause").innerHTML =
      icon(state.paused ? "play" : "pause") +
      (state.paused ? t("Play", "تشغيل") : t("Pause", "إيقاف مؤقت"));
    $("filmPause").hidden = motion.matches;
    $("filmPause").disabled = motion.matches;
    progress();
  }
  function progress() {
    $("skySeal").hidden = state.time < 26;

    $("filmProgress").firstElementChild.style.transform =
      "scaleX(" + state.time / 32 + ")";
  }
  function reveal() {
    const n = $("reveal").value;
    $("scene").style.setProperty("--split", n + "%");
    $("reveal").setAttribute(
      "aria-valuetext",
      format(n) + t("% before construction", "٪ قبل البناء")
    );
  }
  function impact() {
    const base = evaluate(placement, [0, 0, 0]).totals;
    const city = evaluate(placement, designs).totals;
    $("impactTag").textContent = t(
      "Fujairah stamp earned",
      "حصلتِ على ختم الفجيرة"
    );
    $("impactTitle").textContent = t("Your city’s impact", "أثر مدينتكِ");
    $("oldLabel").textContent = t("Before", "قبل البناء");
    $("newLabel").textContent = t("Your city", "مدينتكِ");
    $("compareNote").textContent = t(
      "Slide the divider to see the three sites before and after construction.",
      "حرّكي الفاصل لرؤية المواقع الثلاثة قبل البناء وبعده."
    );
    $("reveal").setAttribute("aria-label", $("compareNote").textContent);
    const labels = [
      t("Grid power", "كهرباء الشبكة"),
      t("Water", "المياه"),
      t("Emissions", "الانبعاثات"),
      t("Budget", "الميزانية"),
    ];
    $("savings").innerHTML = [1, 2, 3, 0]
      .map((k, i) => {
        const reference = k ? base[k] : limits[k],
          value = city[k],
          saving = reference - value;
        return (
          '<div class="saving">' +
          icon(["power", "water", "leaf", "budget"][i]) +
          "<span>" +
          labels[i] +
          '</span><b dir="ltr">' +
          format(reference) +
          " → " +
          format(value) +
          "</b><strong>" +
          format(saving) +
          (k ? t(" saved", " توفير") : t(" left", " متبقية")) +
          '</strong><div><i style="width:' +
          (100 * value) / reference +
          '%"></i></div></div>'
        );
      })
      .join("");
    $("scoreNote").textContent = t(
      "Game points compared with basic designs on the same sites. Budget shows what remains of your 100 points.",
      "نقاط اللعبة مقارنةً بالتصاميم الأساسية في المواقع نفسها. تعرض الميزانية المتبقّي من أصل ١٠٠ نقطة."
    );
    $("filmReplay").innerHTML = icon("redo") + t("Tour again", "جولة أخرى");
    $("filmReport").innerHTML = t("Results", "النتائج") + icon("arrow");
    reveal();
  }
  function show(live) {
    $("chapter").textContent = t(
      "The city comes alive",
      "المدينة تنبض بالحياة"
    );
    $("film").hidden = false;
    $("divider").hidden = $("impact").hidden = !state.compare;
    $("beforeView").hidden = !state.compare || !live;
    $("screening").hidden = state.compare;
    if (state.compare) impact();
    else story();
  }
  document.addEventListener("visibilitychange", () => {
    previous = performance.now();
  });
  motion.addEventListener("change", () => {
    if (!active || state.compare) return;
    if (motion.matches) {
      state.paused = true;
      state.time = poses[shot];
      resumeClock();
    }
    render();
  });
  $("reveal").oninput = reveal;
  $("filmPause").onclick = pause;
  $("filmNext").onclick = next;
  $("filmFinish").onclick = finish;
  $("filmReport").onclick = exit;
  $("filmReplay").onclick = () => {
    start();
    mix.enter("film");
    render();
    $("filmTitle").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  return { start, stop, show, state };
}
