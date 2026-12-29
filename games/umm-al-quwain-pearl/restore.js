import { finale, findings, saveCard } from "./keepsake.js";
import { keepPearl, readPearl } from "../../shared/pearlPassport";
import { fish, water, halo } from "./sea.js";
import { stations } from "./survey.js";

const tr = (en, arabic) => (ar ? arabic : en);
const names = [
  ["Sunlit ledge", "الحافّة المشمسة"],
  ["Channel edge", "طرف الممرّ"],
  ["Hollow", "التجويف"],
];
const reports = [
  [
    "The ledge stayed warmer than usual on repeat visits. Prolonged heat can stress young oysters.",
    "بقيت الحافّة أدفأ من المعتاد في الزيارات المتكرّرة. قد تُجهد الحرارة المستمرّة صغار المحار.",
  ],
  [
    "Salinity stayed in its usual range. Follow-up checks found steady temperatures and enough oxygen.",
    "بقيت الملوحة ضمن نطاقها المعتاد. وأكّدت المتابعة استقرار الحرارة وتوافر ما يكفي من الأكسجين.",
  ],
  [
    "Oxygen fell again at dawn. Oysters need dissolved oxygen to breathe.",
    "انخفض الأكسجين مجدّداً عند الفجر. يحتاج المحار إلى الأكسجين الذائب للتنفّس.",
  ],
];
const places = [
  [20, 38],
  [50, 40],
  [80, 38],
  [19, 73],
  [49, 69],
  [81, 72],
];
const sandy = i => i === 1 || i === 3;
const base = i => (sandy(i) ? tr("Sand", "رمل") : tr("Rock", "صخر"));
const target = 9,
  months = 6;
// Simplified classroom model. Sediment arrives before the recurring water
// stresses, so the timeline accounts for each individual loss only once.
function census(site, spots, month) {
  let buried = 0,
    stressed = 0;
  const live = spots.map(i => {
    const sand = sandy(i) ? [0, 2, 3][Math.min(2, month)] : 0;
    const waterLoss = Math.min(
      4 - sand,
      site === 1
        ? 0
        : Number(month >= 3) + (month >= 5 ? (site === 0 ? 1 : 2) : 0)
    );
    buried += sand;
    stressed += waterLoss;
    return 4 - sand - waterLoss;
  });
  return { live, buried, stressed, total: live.reduce((a, b) => a + b, 0) };
}
function cluster(c, img, index, count, growth, drop) {
  const [x, y] = places[index];
  c.save();
  c.translate(x * 16.72, y * 9.41 + 14);
  const depth = index > 2 ? 1.18 : 1;
  c.scale(depth, depth);
  if (drop < 0.8) {
    c.save();
    c.globalAlpha = (1 - drop) * 0.67;
    halo(c, 0, 0, 125, 29, "#32250fbe");
    c.restore();
  }
  if (count >= 3 && drop < 0.08) halo(c, 0, 6, 145, 35, "#120d04ec");
  const arrangement = [
    [-22, -9, -0.22, 1],
    [43, -2, 0.31, 0.93],
    [-78, 6, -0.61, 0.77],
    [4, 17, 0.14, 0.87],
  ];
  const size = img.naturalWidth / 2;
  for (let j = 0; j < count; j++) {
    const [dx, dy, angle, s] = arrangement[j],
      k = (j + index) % 4;
    c.save();
    c.translate(dx + 7 * Math.sin(index * 8 + j * 3), dy);
    const width = (120 + growth * 34) * s;
    const fall = drop * drop * (100 + 12 * j);
    c.translate(fall * 0.12, -fall);
    if (drop > 0) c.globalAlpha *= Math.min(1, (1 - drop) * 4);
    if (count - j < 1) c.globalAlpha *= count - j;
    c.save();
    c.translate(0, fall);
    c.globalAlpha *= Math.max(0, 1 - drop * 2);
    halo(c, 0, 0, 85, 18, "#170d04ef");
    halo(c, 0, -3, 39, 10, "#0b0702");
    c.restore();
    c.rotate(
      0.17 * Math.sin(drop * 4 + j) * drop +
        angle +
        0.16 * Math.cos(index * 4 + j * 7)
    );
    c.drawImage(
      img,
      (k % 2) * size,
      Math.floor(k / 2) * size,
      size,
      size,
      -width / 2,
      -width * 0.9,
      width,
      width
    );
    c.restore();
  }
  c.restore();
}

export function restoration(quiet, notes, resume) {
  let entry = null,
    saved = false,
    revealedAt = 0;
  const stamped = () => entry.history && entry.survey;
  const reopening = !!notes.score;
  const fresh = () => ({ history: !!notes.history, survey: !!notes.survey });
  function reward(score) {
    entry = { ...fresh(), score };
    saved = keepPearl(entry);
    revealedAt = clock;
    tides.scene("pearl");
  }
  const root = $("restore"),
    images = {};
  let scene = "choose",
    site = -1,
    spots = [],
    history = [],
    month = 0,
    elapsed = 0,
    paused = false,
    clock = 0,
    last = 0,
    frame = 0,
    loaded = false;
  const placed = new Map();
  let arrived = 0;
  const report = () => census(site, spots, month);
  const siteLabel = () => L(names[site]);
  const goal = () =>
    tr(
      "Keep at least 9 of 12 young oysters alive for six simulated months.",
      "حافظي على حياة 9 محارات على الأقل من أصل 12 على مدى ستة أشهر افتراضية."
    );
  const heat = () =>
    site === 0 ? tr("Heat", "الحرارة") : tr("Low oxygen", "نقص الأكسجين");
  const previous = () => history[history.length - 1];
  if (!reopening) tides.scene("bloom");
  $("book").hidden = true;
  root.hidden = false;
  root.innerHTML = `<div class="reefWrap">
 <div class="reefNav"><button id="rHome" class="circle">${icon("home")}</button><div><small id="rOrigin"></small><h2 id="rTitle"></h2></div>
 <button id="rMotion" class="circle"></button><button id="rLang"></button></div>
 <div id="rLoad" role="status">${tr("Preparing the dive…", "جارٍ تجهيز الغوص…")}</div>
 <div id="rPlay" hidden>
 <div id="rView"><canvas width="1672" height="941" id="rWater" aria-hidden="true"></canvas><div id="rMarks" dir="ltr"></div><div id="rRead"></div></div>
 <section id="rPanel" aria-labelledby="rHeading"></section></div>
 <div id="rFoot"></div></div>`;
  const c = $("rWater").getContext("2d", { alpha: false });
  function nav() {
    $("rOrigin").textContent = tr(
      "Umm Al Quwain  /  Restoration",
      "أم القيوين  /  استعادة الهير"
    );
    $("rTitle").textContent = tr("Bring Life Back", "أعيدي الحياة");
    $("rLang").textContent = ar ? "EN" : "عربي";
    label("rLang", ar ? "English" : "العربية");
    label("rHome", tr("Home", "الرئيسية"));
    $("rMotion").innerHTML = icon(quiet ? "resume" : "pause");
    label(
      "rMotion",
      quiet
        ? tr("Enable water animation", "تشغيل حركة الماء")
        : tr("Reduce motion", "تقليل الحركة")
    );
    $("rFoot").textContent = tr(
      "Classroom simulation · Results are fictional. Real restoration needs permits and expert monitoring.",
      "محاكاة تعليمية بنتائج افتراضية. تتطلّب الاستعادة الفعلية تصاريح ومتابعة من المختصّين."
    );
  }
  tides.mount("rMotion");
  $("rHome").onclick = () => {
    tides.scene("cover");
    cancelAnimationFrame(frame);
    root.hidden = true;
    root.replaceChildren();
    $("book").hidden = false;
    go(0);
    $("pearlCase").hidden = !readPearl();
    (entry && saved ? $("pearlCase") : $("bring")).focus({
      preventScroll: true,
    });
  };
  $("rLang").onclick = () => {
    ar = !ar;
    draw();
    nav();
    if (loaded) render();
  };
  $("rMotion").onclick = () => {
    quiet = !quiet;
    nav();
    if (loaded) {
      if (scene === "trial") paused = quiet;
      render();
    }
  };
  nav();
  const ownsView = () => root.contains(c.canvas);
  async function load() {
    try {
      await Promise.all(
        ["silent", "nursery", "spat", "return"].map(async key => {
          const img = (images[key] = new Image());
          img.src = source(key);
          await img.decode();
        })
      );
    } catch (error) {
      if (!ownsView()) return;
      $("rLoad").innerHTML =
        `<button id="rRetry">${tr("Couldn’t load the reef. Retry", "تعذّر تحميل المشهد. حاولي مجدّداً")}</button>`;
      $("rRetry").onclick = load;
      return;
    }
    if (!ownsView()) return;
    loaded = true;
    $("rLoad").hidden = true;
    $("rPlay").hidden = false;
    if (reopening) {
      site = 1;
      reward(notes.score);
      scene = "finish";
    }
    render();
    window.scrollTo(0, 0);
  }
  load();

  function paint() {
    const map = scene === "choose",
      end = scene === "finish";
    const img = images[map ? "silent" : end ? "return" : "nursery"];
    const width = (941 * img.naturalWidth) / img.naturalHeight;
    const shift = (1672 - width) / 2;
    c.drawImage(img, shift, 0, width, 941);
    c.save();
    c.translate(shift, 0);
    c.scale(width / 2172, 941 / 724);
    water(c, clock, 0, 2172, true, true);
    c.restore();
    if (end) {
      finale(c, clock - revealedAt, stamped(), quiet);
      return;
    }
    if (!map) {
      c.fillStyle = ["#fa9c3020", "#007d8a0c", "#063e5860"][site];
      c.fillRect(0, 0, 1672, 941);
      const growth =
        (month + (scene === "trial" && !quiet ? elapsed / 1.55 : 0)) / months;
      const { live } = report();
      spots.forEach((id, j) => {
        const age = clock - (placed.get(id) ?? -10);
        const drop =
          quiet || scene !== "build" ? 0 : Math.max(0, 1 - age / 0.49);
        let visible = live[j];
        if (scene === "trial" && !quiet && month < months) {
          const next = census(site, spots, month + 1).live[j];
          const transition = Math.max(0, (elapsed - 1.07) / 0.48);
          visible += (next - visible) * transition * transition;
        }
        cluster(c, images.spat, id, visible, growth, drop);
        if (!quiet && age < 1.28 && age > 0.28) {
          const [x, y] = places[id];
          c.save();
          for (let n = 0; n < 17; n++) {
            const t = age - 0.28 - (n % 5) * 0.045;
            if (t <= 0) continue;
            c.globalAlpha = 0.78 * (1 - t);
            const px = x * 16.72 + Math.sin(n * 37.41) * (22 + 90 * t),
              py = y * 9.41 - (((n * 31) % 100) + 42) * t * t;
            halo(c, px, py, 4, 4, "#e2fff9");
          }
          c.restore();
        }
        if ((month || (scene === "trial" && elapsed > 0.6)) && sandy(id)) {
          c.save();
          c.globalAlpha =
            month === 0 ? 0.85 * (elapsed - 0.6) : month === 1 ? 0.85 : 0.47;
          const [x, y] = places[id];
          for (let i = 0; i < 9; i++)
            halo(
              c,
              16.72 * x - 105 + ((i * 27 + clock * 48) % 247),
              9.41 * y + 15 * Math.sin(clock + i * 7),
              96,
              39,
              "#e2c58a9f"
            );
          c.restore();
        }
      });
    }
    const school = map ? 4 : month >= 5 && report().total >= target ? 7 : 2;
    for (let i = 0; i < school; i++) {
      const speed = map ? 68 : 76;
      const x = ((clock * speed + 1580 - i * 101) % 2140) - 175;
      const y =
        (map ? 290 : 127) +
        Math.sin(clock * 0.9 + i * 3.3) * 15 +
        36 * Math.cos(i * 4.65);
      c.save();
      if (i >= 2 && !map && !quiet)
        c.globalAlpha = Math.min(
          1,
          Math.max(0, (clock - arrived - (i - 2) * 0.15) * 1.3)
        );
      fish(
        c,
        x,
        y + 9 * Math.sin(x * 0.012 + i),
        80 + 13 * Math.cos(i),
        clock * (4.6 + 0.26 * Math.sin(i)) + i,
        1,
        true
      );
      c.restore();
    }
  }
  function loop(now) {
    frame = 0;
    const dt =
      last && !document.hidden
        ? Math.max(0, Math.min(0.1, (now - last) / 1000))
        : 0;
    last = now;
    if ($("soundPanel").open) {
      last = 0;
      schedule();
      return;
    }
    if (!quiet) clock += dt;
    if (scene === "trial" && !paused) {
      elapsed += dt;
      if (elapsed >= 1.55) {
        elapsed -= 1.55;
        advance();
        return;
      }
    }
    paint();
    schedule();
  }
  function schedule() {
    if (!frame && (!quiet || (scene === "trial" && !paused)))
      frame = requestAnimationFrame(loop);
  }
  function show(next) {
    if (next === "trial") {
      placed.clear();
      tides.fx("ripple", 0, 0.76);
    }
    if (next === "review") {
      if (months === month && elapsed === 0) arrived = clock;
      const success = report().total >= target;
      tides.ping(success ? 820 : 385, 0.61, 0.081, 0, success ? 1010 : 310);
    }
    if (next === "finish") {
      reward(report().total);
      window.scrollTo(0, 0);
    }
    if (next === "choose") {
      nav();
      tides.scene("bloom");
    }
    if (
      !quiet &&
      next !== scene &&
      ["build", "finish", "choose"].includes(next)
    ) {
      $("rView").animate([{ opacity: 0.36 }, { opacity: 1 }], {
        duration: 530,
        easing: "ease-out",
      });
    }
    scene = next;
    render();
    $("rHeading").focus({ preventScroll: true });
  }
  function advance() {
    if (month === 4) arrived = clock;
    if (month === 0 && spots.some(sandy)) tides.fx("ripple", 0, 0.7);
    if (++month === months) show("review");
    else render();
  }
  function heading(kicker, title, body) {
    $("rPanel").innerHTML =
      `<small>${kicker}</small><h2 tabindex="-1" id="rHeading">${title}</h2><p>${body}</p><div id="rDetails" aria-live="polite"></div><div id="rActions"></div>`;
  }
  function button(id, txt, action, main = false, parent = "rActions") {
    const b = document.createElement("button");
    b.id = id;
    b.innerHTML = txt;
    if (main) b.className = "gold";
    b.onclick = action;
    $(parent).append(b);
    return b;
  }
  function mark(id, x, y, txt, fn) {
    const b = button(id, txt, fn, false, "rMarks");
    b.style.left = x + "%";
    b.style.top = y + "%";
    b.dir = ar ? "rtl" : "ltr";
    return b;
  }

  function choose() {
    heading(
      tr("01 / Site survey", "01 / مسح المواقع"),
      tr("Choose a site", "اختاري موقعاً"),
      goal()
    );
    names.forEach((pair, i) => {
      const id = "rSite" + i;
      const b = mark(
        id,
        [16.5, 50, 83.5][i],
        i === 1 ? 65 : 49,
        icon(stations[i].symbol) + L(pair),
        () => {
          tides.ping(620 + i * 110, 0.34, 0.082, (i - 1) * 0.5);
          site = i;
          render();
        }
      );
      b.className = "rPin";
      b.setAttribute("aria-pressed", site === i);
    });
    const data = stations[site];
    $("rDetails").innerHTML =
      site < 0
        ? `<div class="rNote">${icon("journal")}${tr("Tap a site to read Noora’s follow-up notes. Compare the water conditions before you build.", "المسي موقعاً لقراءة ملاحظات نورة. قارني ظروف المياه قبل البدء.")}</div>`
        : `<div class="rNote"><b>${icon(data.symbol)}${L(data.name)} <bdi dir="ltr">${data.result} ${data.unit}</bdi></b>${L(reports[site])}</div>`;
    if (previous())
      $("rDetails").insertAdjacentHTML(
        "beforeend",
        `<p class="rSmall">${tr("Last trial", "التجربة السابقة")} · ${L(names[previous().site])} · <bdi>${previous().score}/12</bdi></p>`
      );
    button(
      "rBuild",
      tr("Set up the plot", "جهّزي الموقع") + icon("next"),
      () => show("build"),
      true
    ).disabled = site < 0;
  }
  function build() {
    heading(
      tr("02 / ", "02 / ") + siteLabel(),
      tr("Place three clusters", "وزّعي ثلاث مجموعات"),
      tr(
        "Tap three spots. Each gets four young oysters. Tap again to remove a cluster.",
        "المسي ثلاثة مواضع لوضع أربع محارات صغيرة في كلّ منها. المسِي المجموعة مجدّداً لإزالتها."
      )
    );
    places.forEach(([x, y], i) => {
      const used = spots.includes(i),
        id = "rSpot" + i;
      const b = mark(id, x, y, used ? icon("minus") : icon("plus"), () => {
        const pan = (x - 50) / 74;
        if (used) {
          spots = spots.filter(n => n !== i);
          placed.delete(i);
          tides.fx("ripple", pan, 1.28);
        } else if (spots.length < 3) {
          spots.push(i);
          placed.set(i, clock);
          tides.fx("shells", pan, 0.76 + i * 0.043);
          tides.fx("trail", pan, 1.4, 0.48);
        }
        render();
      });
      b.className = "rPlace" + (used ? " occupied" : "");
      b.setAttribute("aria-pressed", used);
      b.disabled = !used && spots.length === 3;
      label(
        id,
        (used ? tr("Remove from ", "إزالة من ") : tr("Place on ", "وضع على ")) +
          base(i) +
          " " +
          (i + 1)
      );
    });
    $("rDetails").innerHTML =
      `<div class="rNote"><b>${icon("oyster")}${tr("Clusters placed", "المجموعات الموضوعة")} <bdi>${spots.length}/3</bdi></b>${spots.some(sandy) ? tr("Shifting sand can bury oysters. Try moving a cluster to exposed rock.", "قد يدفن الرمل المتحرّك المحار. جرّبي نقل مجموعة إلى صخر مكشوف.") : tr("Young oysters attach to firm surfaces. Look for exposed rock above the sand.", "تلتصق صغار المحار بأسطح صلبة. ابحثي عن الصخر البارز فوق الرمل.")}</div>`;
    button(
      "rStart",
      tr("Test six months", "اختبري ستة أشهر") + icon("next"),
      () => {
        month = 0;
        elapsed = last = 0;
        paused = quiet;
        show("trial");
      },
      true
    ).disabled = spots.length !== 3;
    button("rChange", tr("Change site", "تغيير الموقع"), () => show("choose"));
  }
  function observe() {
    const review = scene === "review";
    const { live, total, buried, stressed } = report();
    const ok = total >= target;
    const tip =
      buried && (!stressed || month < 3)
        ? tr(
            "Sand buried some of the young oysters. Exposed rock offers a firmer hold.",
            "دفن الرمل بعض صغار المحار. يمنحها الصخر المكشوف سطحاً أكثر ثباتاً."
          )
        : stressed
          ? site === 0
            ? tr(
                "Repeated heat stressed the oysters, even on rock. Compare temperatures at another site.",
                "أجهدت الحرارة المتكرّرة المحار حتى على الصخر. قارني حرارة موقع آخر."
              )
            : tr(
                "Oxygen kept falling at dawn. Look for a site with enough oxygen through the night.",
                "استمرّ انخفاض الأكسجين فجراً. ابحثي عن موقع يتوافر فيه الأكسجين طوال الليل."
              )
          : month === 0
            ? tr(
                "The trial begins with four young oysters in each cluster.",
                "تبدأ التجربة بأربع محارات صغيرة في كلّ مجموعة."
              )
            : month < 3
              ? tr(
                  "The clusters held firm as the current moved sand across the plot.",
                  "ثبتت المجموعات في مكانها بينما حرّك التيّار الرمل."
                )
              : tr(
                  "The water stayed within its usual range. The young oysters kept growing.",
                  "بقيت خصائص المياه ضمن نطاقها المعتاد وواصلت صغار المحار النموّ."
                );
    heading(
      tr("03 / ", "03 / ") + siteLabel(),
      review
        ? ok
          ? tr("Goal reached", "تحقّق الهدف")
          : tr("Try a new plan", "جرّبي خطة أخرى")
        : tr("Watch the reef", "راقبي الهير"),
      tip
    );
    spots.forEach((i, j) => {
      const [x, y] = places[i];
      $("rMarks").insertAdjacentHTML(
        "beforeend",
        `<span class="rCount" style="left:${x}%;top:${y + 12}%">${live[j]}/4</span>`
      );
    });
    const diff = previous() ? total - previous().score : 0;
    const change =
      previous() && review
        ? `<div class="rSmall">${tr("Last trial", "التجربة السابقة")} <bdi>${previous().score}/12</bdi> · ${tr("Change", "التغيّر")} <bdi dir="ltr">${diff > 0 ? "+" : ""}${diff}</bdi></div>`
        : "";
    $("rRead").innerHTML =
      `<b>${tr("Month", "الشهر")} <bdi>${month}/6</bdi></b><span>${icon("oyster")} <bdi>${total}/12</bdi> ${tr("alive", "حيّة")}</span>`;
    $("rDetails").innerHTML =
      `<div class="rNote"><b>${tr("Survival", "البقاء")} <bdi>${total}/12</bdi> · ${tr("Goal 9", "الهدف 9")}</b><div class="rMeter" dir="ltr">${Array.from({ length: 12 }, (_, i) => `<i class="${i < total ? "live" : ""}"></i>`).join("")}</div>
  ${tr("Lost to sand", "فقد بسبب الرمل")} ${buried} · ${site === 1 ? tr("Water stress", "إجهاد مائي") : heat()} ${stressed}${change}</div>`;
    if (review) {
      if (ok)
        button(
          "rFinish",
          tr("Collect your pearl", "احصلي على لؤلؤتكِ") + icon("journal"),
          () => show("finish"),
          true
        );
      button(
        "rRevise",
        tr("Revise plan", "عدّلي الخطة"),
        () => {
          history.push({ site, score: total });
          month = 0;
          show("choose");
        },
        !ok
      );
      button("rReview", tr("Review months", "راجعي الأشهر"), () => {
        month = 0;
        elapsed = 0;
        paused = true;
        show("trial");
      });
    } else {
      button(
        "rStep",
        tr("Next month", "الشهر التالي") + icon("next"),
        () => {
          paused = true;
          elapsed = 0;
          advance();
          if (scene === "trial") $("rStep").focus({ preventScroll: true });
        },
        true
      );
      button(
        "rPause",
        paused ? tr("Play", "تشغيل") : tr("Pause", "توقّف مؤقّت"),
        () => {
          paused = !paused;
          last = 0;
          render();
        }
      );
      button("rSkip", tr("See results", "النتائج"), () => {
        month = months;
        show("review");
      });
    }
  }
  function finish() {
    const full = stamped();
    heading(
      tr("Umm Al Quwain  /  Field journal", "أم القيوين  /  دفتر الميدان"),
      full
        ? tr("Reef guardian", "حارسة الهير")
        : tr("Pearl collected", "حصلتِ على لؤلؤة"),
      full
        ? tr(
            "You earned the digital pearl and the Umm Al Quwain passport stamp.",
            "حصلتِ على اللؤلؤة الرقمية وختم أم القيوين في جواز الرحلات."
          )
        : tr(
            "You earned a digital pearl. Finish the remaining activities to unlock the passport stamp.",
            "حصلتِ على لؤلؤة رقمية. أكملي الأنشطة المتبقية للحصول على ختم جواز الرحلات."
          )
    );
    $("rDetails").innerHTML = findings(entry, siteLabel())
      .map(
        ([done, name, copy]) =>
          `<div class="rFinding${done ? " complete" : ""}"><b>${icon(done ? "tick" : "next")}${name}</b>${copy}</div>`
      )
      .join("");
    if (!full) {
      button(
        "rContinue",
        (!entry.history
          ? tr("Dive into History", "الغوص في الماضي")
          : tr("Start survey", "ابدئي المسح")) + icon("next"),
        () => {
          const carry = { ...entry };
          $("rHome").click();
          resume(quiet, carry);
        },
        true
      );
    }
    button(
      "rSave",
      icon("camera") + tr("Save field card", "احفظي بطاقة الميدان"),
      () => saveCard(images.return, entry, siteLabel()),
      full
    );
    if (full && webExpo && saved)
      button("rPass", tr("My travel stamps", "أختام رحلاتي"), () =>
        location.assign("/my-journey")
      );
    button("rAgain", tr("Retry trial", "أعيدي التجربة"), () => {
      site = -1;
      spots = [];
      placed.clear();
      history = [];
      month = 0;
      entry = null;
      show("choose");
    });
    button("rDone", tr("Home", "الرئيسية"), () => $("rHome").click());
    $("rFoot").textContent =
      (saved
        ? tr(
            "Best game reward saved on this browser.",
            "حُفظت أفضل مكافأة للعبة في هذا المتصفّح."
          )
        : tr(
            "Storage unavailable. Save your card before leaving.",
            "التخزين غير متاح. احفظي البطاقة قبل المغادرة."
          )) +
      " " +
      tr(
        "Simulated trial · Recheck survival next season.",
        "تجربة افتراضية · تحقّقي من البقاء في الموسم المقبل."
      );
  }
  function render() {
    const active = document.activeElement;
    $("rMarks").replaceChildren();
    $("rRead").replaceChildren();
    root.dataset.scene = scene;
    ({ choose, build, trial: observe, review: observe, finish })[scene]();
    if (active.id && !active.isConnected)
      $(active.id)?.focus({ preventScroll: true });
    paint();
    schedule();
  }
}
