import { floodBest, saveFloodWin } from "../../shared/floodPassport.ts";

// A scored run starts with the flight and ends on submission of a safe plan.
// Rendering the report (including after film replay) never writes progress.
export function createRewards($, tr) {
  let run = null,
    result = null;
  $("rewards").onclick = () => $("rules").showModal();
  const criteria = () => [
    tr(
      "Complete the flight, rescue and flood lab.",
      "أكملي الطيران والإنقاذ ومختبر السيول."
    ),
    tr(
      "Warn immediately and choose both safe routes on your first try.",
      "حذّري المخيّمين فوراً واختاري المسارين الآمنين من المحاولة الأولى."
    ),
    tr(
      "Keep the camp and village dry in your first storm test.",
      "احمي المخيّم والقرية من المياه في أول اختبار للعاصفة."
    ),
  ];
  function menu() {
    const best = floodBest();
    $("rewards").hidden = false;
    $("rewards").textContent =
      "★ " + tr("Rewards", "المكافآت") + (best ? " · " + best + "/3" : "");
    $("best").textContent = best
      ? tr("Best on this browser · ", "أفضل نتيجة على هذا المتصفّح · ") +
        best +
        "/3"
      : tr("Ras Al Khaimah · Game stamp", "رأس الخيمة · ختم اللعبة");
    $("rulesTitle").textContent = tr("Earn three stars", "اجمعي ثلاث نجوم");
    $("rulesText").textContent = tr(
      "Start with “Fly the drone” to earn Noora’s rescue badge and a passport stamp. Guided flight counts too. The rescue and lab shortcuts are for practice.",
      "ابدئي باختيار «حلّقي بالمسيّرة» لتكسبي شارة نورة للإنقاذ وختم الجواز. الطيران الموجّه مقبول أيضاً. الدخول مباشرة إلى الإنقاذ أو المختبر للتدريب فقط."
    );
    $("criteria").innerHTML = criteria()
      .map(rule => "<li>" + rule + "</li>")
      .join("");
    $("gotIt").textContent = tr("Got it", "فهمت");
  }
  function finish(firstTestPassed) {
    if (!run) return;
    const earned = [true, run.safe, firstTestPassed];
    const stars = earned.filter(Boolean).length;
    result = { earned, stars, best: saveFloodWin(stars) };
    run = null;
  }
  function show(report) {
    const complete = !!result;
    $("end").classList.toggle("complete", complete);
    $("award").hidden = $("sunset").hidden = !complete;
    $("valley").hidden = complete;
    $("practice").hidden = !report || complete;
    $("passport").hidden = !complete || $("exit").hidden;
    if (!complete) {
      $("practice").textContent = tr(
        "Practice complete. Start with “Fly the drone” to earn the stamp.",
        "اكتمل التدريب. ابدئي باختيار «حلّقي بالمسيّرة» لتكسبي الختم."
      );
      return;
    }
    const { earned, stars, best } = result;
    $("passport").textContent = tr("View travel book", "كتاب الرحلة");
    $("result").textContent = tr("Everyone is safe.", "الجميع بأمان.");
    $("badge").textContent = tr(
      "Noora’s mountain rescue badge",
      "شارة نورة للإنقاذ الجبلي"
    );
    $("saved").textContent =
      tr("Ras Al Khaimah stamp · ", "ختم رأس الخيمة · ") +
      (best
        ? tr("Browser best ", "أفضل نتيجة على المتصفح ") + best + "/3"
        : tr("This session only", "لهذه الجلسة فقط"));
    $("lesson").textContent = tr(
      "The basin held " +
        report.stored +
        " water units. Peak flow at the village fell from 10 to " +
        report.peak +
        ". In a real flood, follow official warnings and never cross floodwater.",
      "احتفظ الحوض بـ " +
        report.stored +
        " وحدة ماء. انخفضت ذروة التدفّق عند القرية من 10 إلى " +
        report.peak +
        ". عند حدوث سيل اتّبعوا التحذيرات الرسمية ولا تعبروا مياهه."
    );
    const wins = [
      tr(
        "All four campers rescued and both sites protected.",
        "أنقذتِ المخيّمين الأربعة وحميتِ الموقعين."
      ),
      tr(
        "Immediate warning and two safe routes on the first try.",
        "أرسلتِ التحذير فوراً واخترتِ المسارين الآمنين من أول محاولة."
      ),
      tr(
        "Camp and village dry on the first storm test.",
        "بقي المخيّم والقرية جافّين في الاختبار الأول."
      ),
    ];
    const tips = [
      "",
      tr(
        "Next time, warn immediately and take both uphill routes on the first try.",
        "في المرّة القادمة، حذّري المخيّمين فوراً واختاري المسارين الصاعدين من المحاولة الأولى."
      ),
      tr(
        "Next time, choose the high terrace and keep peak flow at 6 or less on the first test.",
        "في المرّة القادمة، اختاري المسطّح المرتفع واجعلي ذروة التدفّق 6 أو أقلّ في الاختبار الأول."
      ),
    ];
    $("score").setAttribute(
      "aria-label",
      tr("Stars earned ", "النجوم المكتسبة ") + stars + "/3"
    );
    const list = $("score");
    if (!list.children.length) {
      list.innerHTML =
        '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1 3.3 7 7.7 1-5.6 5.4 1.4 7.6-6.8-3.7L5.2 22l1.4-7.6L1 9l7.7-1z"/></svg><span></span></li>'.repeat(
          3
        );
    }
    earned.forEach((won, i) => {
      const item = list.children[i];
      item.className = won ? "won" : "missed";
      item.querySelector("span").textContent = won ? wins[i] : tips[i];
    });
    $("badge").textContent += " · " + stars + "/3";
  }
  return {
    menu,
    show,
    finish,
    start() {
      run = { safe: true };
      result = null;
    },
    practice() {
      run = null;
      result = null;
    },
    miss() {
      if (run) run.safe = false;
    },
  };
}
