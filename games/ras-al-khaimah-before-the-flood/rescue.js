import { illuminate, downpour } from "./stormLight.js";
import { drawParty, fork } from "./hikers.js";
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function smooth(x) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}

const roof = 18;
export function createRescue({
  $,
  tr,
  icon,
  motion,
  tapTone,
  mix,
  onUnsafe,
  finish,
}) {
  const river = $("current"),
    canvas = $("camp"),
    ctx = canvas.getContext("2d", { alpha: false });
  const view = $("viewfinder"),
    panel = $("orders"),
    landmarks = $("landmarks"),
    checked = new Set();
  let active = false,
    step = 0,
    moving = false,
    bad = -1,
    paused = false,
    time = 0,
    last = 0,
    raf = 0,
    generation = 0,
    fallback = false,
    pending = false;
  const locations = [
    [
      [125, 813],
      [643, 565],
      [412, 540],
    ],
    [
      [1360, 310],
      [765, 391],
      [655, 605],
    ],
  ];
  function start() {
    generation++;
    active = true;
    step = time = last = 0;
    bad = -1;
    moving = paused = fallback = pending = false;
    checked.clear();
    river.pause();
    // The surge peaks roughly 10 dB above the score before mixing.
    river.volume = 0.17;
    if (river.error) river.load();
    if (river.readyState) river.currentTime = 0;
    if (river.networkState === 0 || river.networkState === 3) river.load();
  }
  function stop() {
    active = false;
    generation++;
    river.pause();
    cancelAnimationFrame(raf);
    raf = 0;
    landmarks.replaceChildren();
    panel.replaceChildren();
    landmarks.style.visibility = "visible";
  }
  function button(id, html, click, parent = panel, cls = "") {
    const b = document.createElement("button");
    b.id = id;
    b.className = cls;
    b.type = "button";
    b.innerHTML = html;
    b.onclick = click;
    parent.append(b);
    return b;
  }
  const letter = i => tr("ABC"[i], ["أ", "ب", "ج"][i]);
  function prompts() {
    return step === 0
      ? [
          [
            tr("Cross the dry wadi", "اعبروا الوادي الجاف"),
            tr(
              "A flood can arrive before they get across. Find a route that stays on this side.",
              "قد يصل السيل قبل أن يعبروا. اختاري طريقاً في الجهة نفسها."
            ),
          ],
          [tr("Take the uphill trail", "اسلكوا الدرب الصاعد")],
          [
            tr("Wait in the SUV", "انتظروا في السيارة"),
            tr(
              "A parked vehicle on low ground can be swept away. Move away from the channel.",
              "قد يجرف السيل سيارة متوقفة في أرض منخفضة. ابتعدوا عن المجرى."
            ),
          ],
        ]
      : [
          [tr("Climb to the terrace", "اصعدوا إلى المسطّح المرتفع")],
          [
            tr("Stop at the cliff edge", "توقّفوا عند الحافة"),
            tr(
              "There’s no room for four by the drop. Find a wide meeting point away from the edge.",
              "الحافة ضيّقة وخطرة. اختاري نقطة تجمّع واسعة بعيداً عن الحافة."
            ),
          ],
          [
            tr("Go back for the car", "عودوا إلى السيارة"),
            tr(
              "The water is rising at camp. Leave the car and keep moving uphill.",
              "يرتفع الماء عند المخيّم. اتركوا السيارة وتابعوا الصعود."
            ),
          ],
        ];
  }
  function play() {
    const id = ++generation;
    paused = false;
    pending = !fallback;
    render();
    if (!fallback)
      river
        .play()
        .then(() => {
          if (id === generation) pending = false;
        })
        .catch(() => {
          if (id !== generation || !moving || paused) return;
          pending = false;
          if (river.error || !river.canPlayType("video/mp4")) {
            fallback = true;
            render();
          } else pause();
        });
  }
  function pause() {
    if (!active || !moving || paused) return false;
    generation++;
    paused = true;
    pending = false;
    river.pause();
    render();
    return true;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  river.addEventListener("error", () => {
    if (active) {
      fallback = true;
      pending = false;
      render();
    }
  });
  function choose(i) {
    if (moving || step > 1) return;
    if (i !== (step === 0 ? 1 : 0)) {
      onUnsafe();
      bad = i;
      tapTone(230);
      render();
      $("order" + i)?.focus({ preventScroll: true });
      return;
    }
    mix.effect("radio");
    bad = -1;
    moving = true;
    play();
    $("hold")?.focus({ preventScroll: true });
  }
  function arrive(skip = false) {
    if (!moving) return;
    generation++;
    time = step === 0 ? fork : roof;
    moving = paused = pending = false;
    river.pause();
    if (!fallback && (skip || Math.abs(river.currentTime - time) > 0.12))
      river.currentTime = Math.min(time, 17.96);
    step++;

    tapTone(700);
    render();
    $("radioTitle").focus({ preventScroll: true });
  }
  function register(i) {
    if (checked.has(i)) return;
    checked.add(i);
    tapTone(600 + 90 * checked.size);
    render();
    if (!motion.matches)
      $("person" + i).firstElementChild.animate(
        [
          { scale: ".78", opacity: 0.5 },
          { scale: "1.17", offset: 0.6 },
          { scale: "1" },
        ],
        { duration: 340, easing: "ease-out" }
      );
    const el =
      $("transmit") || landmarks.querySelector("button:not(:disabled)");
    el?.focus({ preventScroll: true });
  }
  function render() {
    if (!active) return;
    mix.pause(paused);
    mix.soften(!moving);
    const stage = step === 0,
      done = checked.size === 4;
    const title = $("radioTitle"),
      hint = $("guidance");
    view.classList.toggle("roll", step === 2);
    if (step !== 2) view.classList.remove("portraits");
    const selected = document.activeElement?.id;
    landmarks.replaceChildren();
    panel.replaceChildren();
    landmarks.style.visibility = "visible";
    $("liveTag").textContent =
      moving && !paused
        ? tr("Wadi camera", "كاميرا الوادي")
        : step === 2
          ? tr("Rescue photo", "صورة الإنقاذ")
          : tr("Time paused", "الوقت متوقّف");
    $("liveTag").classList.toggle("running", moving && !paused);
    $("stepLabel").textContent = [
      tr("01 / Camp warned", "٠١ / تم تحذير المخيّم"),
      tr("02 / Trail junction", "٠٢ / مفترق الدرب"),
      tr("03 / Roll call", "٠٣ / تفقّد المجموعة"),
    ][step];
    hint.classList.toggle("correction", bad >= 0);
    if (moving) {
      title.textContent = paused
        ? tr("Rescue paused", "توقّف الإنقاذ مؤقتاً")
        : stage
          ? tr("Leaving camp", "مغادرة المخيّم")
          : tr("Climbing to safety", "الصعود إلى الأمان");
      hint.textContent = fallback
        ? tr(
            "Camera feed unavailable. Following the group on the trail.",
            "تعذّر عرض السيل. نتابع المجموعة على الدرب."
          )
        : stage
          ? tr(
              "Watch the dry crossing as the group climbs.",
              "راقبي المعبر الجاف أثناء صعود المجموعة."
            )
          : tr(
              "The water has reached the camp. Keep everyone together.",
              "وصلت المياه إلى المخيّم. أبقي المجموعة معاً."
            );
      button(
        "hold",
        icon(paused ? "play" : "pause") +
          (paused ? tr("Resume", "متابعة") : tr("Pause", "إيقاف مؤقّت")),
        () => {
          if (paused) play();
          else pause();
          $("hold")?.focus({ preventScroll: true });
        }
      );
      button("advance", tr("Skip animation", "تخطّي الحركة"), () =>
        arrive(true)
      );
    } else if (step < 2) {
      title.textContent = stage
        ? tr("Which way out?", "أيّ طريق نسلك؟")
        : tr("Where should they meet?", "أين يجتمعون؟");
      const opts = prompts();
      hint.textContent =
        bad >= 0
          ? opts[bad][1]
          : stage
            ? tr(
                "Four campers need your help. Tap a letter to guide them away from the wadi.",
                "يحتاج أربعة مخيّمين إلى مساعدتك. اختاري حرفاً لإبعادهم عن الوادي."
              )
            : tr(
                "The flood is rising. Choose a wide, high spot away from the cliff edge.",
                "يرتفع السيل. اختاري مكاناً مرتفعاً وواسعاً بعيداً عن الحافة."
              );
      opts.forEach(([name], i) => {
        const cls = bad === i ? "wrong" : "";
        const b = button(
          "order" + i,
          "<b>" + letter(i) + "</b>" + name,
          () => choose(i),
          panel,
          cls
        );
        const pin = button(
          "pin" + i,
          letter(i),
          () => choose(i),
          landmarks,
          cls
        );
        pin.tabIndex = -1;
        pin.setAttribute("aria-label", name);
        for (const n of [b, pin]) {
          n.onpointerenter = () => {
            pin.classList.add("on");
            b.classList.add("on");
          };
          n.onpointerleave = () => {
            pin.classList.remove("on");
            b.classList.remove("on");
          };
          n.onfocus = n.onpointerenter;
          n.onblur = n.onpointerleave;
        }
      });
    } else {
      title.textContent = done
        ? tr("Everyone is here.", "الجميع هنا.")
        : tr("Check each camper", "تفقّدي كل شخص");
      hint.textContent = done
        ? tr(
            "Radio the rescue team. Stay here until officials give the all-clear.",
            "أبلغي فريق الإنقاذ. ابقوا هنا حتى تعلن السلطات زوال الخطر."
          )
        : tr(
            "Tap each camper in the photo to confirm they reached high ground.",
            "اضغطي على كلّ مخيّم في الصورة للتأكّد من وصوله إلى مكان مرتفع."
          );
      for (let i = 3; i >= 0; i--) {
        const safe = checked.has(i);
        const pin = button(
          "person" + i,
          "<span>" + (safe ? icon("check") : "<i></i>") + "</span>",
          () => register(i),
          landmarks,
          "person"
        );
        pin.disabled = safe;
        pin.setAttribute(
          "aria-label",
          tr(
            ["Red", "Green", "Yellow", "Blue"][i] +
              " jacket" +
              (safe ? ", safe" : ""),
            [
              "السترة الحمراء",
              "السترة الخضراء",
              "السترة الصفراء",
              "السترة الزرقاء",
            ][i] + (safe ? "، بأمان" : "")
          )
        );
      }
      const count = document.createElement("strong");
      count.textContent = tr(
        checked.size + " / 4 safe",
        "بأمان " + checked.size + " من 4"
      );
      count.setAttribute("role", "status");
      panel.append(count);
      if (done)
        button(
          "transmit",
          icon("radio") + tr("Radio all safe", "أبلغي عن سلامة الجميع"),
          () => {
            finish();
          },
          panel,
          "gold"
        );
    }
    if (selected && $(selected) && panel.contains($(selected)))
      $(selected).focus({ preventScroll: true });
    paint();
    if (moving && !paused && !raf) raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    if (!active || step === 2) return;
    const dt = last ? clamp((now - last) / 1000, 0, 0.08) : 0;
    last = now;
    if (moving && !paused && !pending) {
      const previous = time;
      if (fallback) time += dt;
      else if (!river.seeking) time = Math.max(time, river.currentTime);
      if (previous < 13.55 && time >= 13.55) mix.effect("thunder");
      if (time >= (step === 0 ? fork : roof - 0.015) || river.ended) {
        arrive();
        return;
      }
      if (!fallback && river.paused && !river.seeking) {
        pause();
        return;
      }
    }
    if (
      !document.hidden &&
      !paused &&
      (!motion.matches || moving || river.seeking || now % 250 < 35)
    )
      paint();
    if (moving && !paused && !raf) raf = requestAnimationFrame(frame);
  }
  function paint() {
    const w = view.clientWidth,
      h = view.clientHeight;
    if (!w || !h) return;
    const ratio = w / h,
      px = Math.min(2, window.devicePixelRatio || 1, 2304 / w);
    if (
      canvas.width !== Math.round(w * px) ||
      canvas.height !== Math.round(h * px)
    ) {
      canvas.width = Math.round(w * px);
      canvas.height = Math.round(h * px);
    }
    const first = smooth(time / fork),
      second = smooth((time - fork) / (roof - fork));
    if (step === 2) {
      drawPhoto(w, h, px);
      return;
    }
    // Camera follows the party, leaving the banks visible during both climbs.
    let cx = 385 + first * 630 + second * 160,
      cy = 566 - first * 44 - second * 22;
    let span =
      800 +
      first * 170 +
      second * 100 +
      200 * sinPi(first) +
      210 * sinPi(second);
    let height = 670 + first * 36 + second * 97;
    if (motion.matches && moving) {
      cx = step === 0 ? 586 : 1065;
      cy = 555;
      height = 753;
      span = step === 0 ? 1050 : 970;
    }
    const sw = Math.min(1672, ratio * 940, Math.max(span, height * ratio)),
      sh = sw / ratio;
    const ox = clamp(cx - sw * 0.5, 0, 1672 - sw),
      oy = clamp(cy - sh * 0.5, 0, 940 - sh);
    const z = canvas.width / sw;
    ctx.setTransform(z, 0, 0, z, -ox * z, -oy * z);
    const bg = $("hills");
    if (!bg.naturalWidth) return;
    ctx.drawImage(bg, 0, 0);
    if (time > 0 && river.readyState >= 2 && !fallback) {
      ctx.drawImage(
        river,
        0,
        0,
        river.videoWidth,
        river.videoHeight,
        0,
        588,
        1672,
        352
      );
    }
    const storm = smooth((time - 1) / 15);
    illuminate(ctx, time, storm, motion.matches);
    drawParty(ctx, time);
    if (!motion.matches) downpour(ctx, time, storm);
    if (moving) return;
    const place = (node, x, y) => {
      node.style.left = clamp(((x - ox) * w) / sw, 23, w - 23) + "px";
      node.style.top = clamp(((y - oy) * h) / sh, 24, h - 24) + "px";
    };
    locations[step].forEach(([x, y], i) => place($("pin" + i), x, y));
  }
  // The horizontal camera image and portrait contact sheet both use
  // the same unmirrored exposure. Place targets on jackets, below faces.
  function drawPhoto(w, h, px) {
    const image = $("terrace"),
      grid = w / h < 1.32;
    ctx.setTransform(px, 0, 0, px, 0, 0);
    ctx.fillStyle = "#091927";
    ctx.fillRect(0, 0, w, h);
    const portrait = [
      [1247, 304],
      [982, 352],
      [659, 282],
      [364, 298],
    ];
    const pad = grid ? Math.min(w < 650 ? 64 : 84, h * 0.19) : 0;
    const wide = Math.min(w, h * 2.92),
      left = (w - wide) / 2;
    const scale = Math.max(wide / 1672, h / 941);
    const top = (h - 941 * scale) * 0.305;
    if (!grid && image.naturalWidth)
      ctx.drawImage(image, left, top, 1672 * scale, 941 * scale);
    view.classList.toggle("portraits", grid);
    portrait.forEach(([x, y], i) => {
      const b = $("person" + i);
      if (grid) {
        const k = 3 - i,
          cw = w / 2,
          ch = (h - pad) / 2,
          l = (k % 2) * cw,
          u = pad + Math.floor(k / 2) * ch;
        const sw = Math.min(292, (605 * cw) / ch),
          sh = (sw * ch) / cw;
        if (image.naturalWidth)
          ctx.drawImage(
            image,
            x - sw / 2,
            y - sh * 0.32,
            sw,
            sh,
            l + 1,
            u + 1,
            cw - 2,
            ch - 2
          );
        b.style.cssText =
          "left:" +
          (l + cw / 2) +
          "px;top:" +
          (u + ch / 2) +
          "px;width:" +
          (cw - 3) +
          "px;height:" +
          (ch - 3) +
          "px";
      } else {
        const cx = left + x * scale,
          head = top + (y - 70) * scale;
        const bottom = Math.min(h - 12, top + (y + 331) * scale);
        b.style.cssText =
          "left:" +
          cx +
          "px;top:" +
          (bottom + head) / 2 +
          "px;height:" +
          (bottom - head) +
          "px;width:" +
          Math.min(247 * scale, w * 0.16) +
          "px";
      }
    });
  }
  for (const name of ["terrace", "climb0", "climb1", "climb2", "climb3"])
    $(name).onload = () => {
      if (active) paint();
    };
  const sinPi = x => Math.sin(x * Math.PI);
  new ResizeObserver(() => {
    if (active) paint();
  }).observe(view);
  river.addEventListener("seeked", () => {
    if (active) paint();
  });
  $("hills").onload = () => {
    if (active) paint();
  };
  return { start, render, stop, pause };
}
