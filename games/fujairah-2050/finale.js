import { fujairahBest, saveFujairahWin } from "../../shared/fujairahStamp.ts";
import { capacity } from "./heat.js";

export function finale({ t, format, icon, seen }) {
  const $ = id => document.getElementById(id);
  const web = /^https?:$/.test(location.protocol);
  const book = new URLSearchParams(location.search).get("from") === "book";
  const destination = "/eco-journey?chapter=fujairah";
  const hub = "/games/uae-eco-missions/index.html";
  const fraction = n => "\u2066" + format(n + "/3") + "\u2069";
  const rules = () => [
    t(
      "Build within all four limits and pass the heatwave test.",
      "التزمي بالحدود الأربعة واجتازي اختبار الحرّ."
    ),
    t(
      "Explore all three markers on the school visit.",
      "استكشفي العلامات الثلاث في زيارة المدرسة."
    ),
    t(
      "Keep all three power readings at 59 or less to leave room for extra demand.",
      "وفّري نقطة كهرباء واحدة على الأقل في كل قراءة. اجعلي الحدّ الأقصى ٥٩."
    ),
  ];
  let result;
  function menu() {
    const best = fujairahBest();
    $("rewards").innerHTML =
      icon("star") +
      (best
        ? t("Best · ", "الأفضل · ") + fraction(best)
        : t("Stars", "النجوم"));
    $("rulesTitle").textContent = t(
      "Earn your Fujairah stamp",
      "اكسبي ختم الفجيرة"
    );
    $("rulesIntro").textContent = t(
      "The first star earns your stamp. Try again as often as you like to earn the other two.",
      "تمنحكِ النجمة الأولى الختم. أعيدي المحاولة متى شئتِ لكسب النجمتين الأخريين."
    );
    $("rulesList").innerHTML = rules()
      .map(rule => "<li>" + rule + "</li>")
      .join("");
    $("returnLink").hidden = !web;
    $("returnLink").href = book ? destination : hub;
    $("returnLink").textContent = book
      ? t("Travel book", "كتاب الرحلة")
      : t("All missions", "كل المهمات");
    $("closeRules").textContent = t("Got it", "فهمت");
  }
  $("rewards").onclick = () => $("rules").showModal();
  $("closeRules").onclick = () => $("rules").close();
  function award(report) {
    if (!report?.success) return;
    const earned = [true, seen.size === 3, report.peak < capacity];
    const stars = earned.filter(Boolean).length;
    result = { earned, stars, best: saveFujairahWin(stars) };
  }
  function show(report, totals) {
    const { earned, stars, best } = result;
    $("town").dataset.outcome = "passed";
    $("town").dataset.hour = "2";
    $("chapter").textContent = t("Mission complete", "اكتملت المهمة");
    $("badgeTitle").textContent = t("Fujairah game stamp", "ختم لعبة الفجيرة");
    $("grade").textContent = format(stars + "/3");
    $("stampTitle").textContent = t("City planner", "مخطّطة المدينة");
    $("recap").textContent =
      t("Peak grid demand fell from ", "انخفضت ذروة الطلب على الشبكة من ") +
      format(Math.max(...report.before)) +
      t(" to ", " إلى ") +
      format(report.peak) +
      t(
        " points. All three projects stayed within the city’s limits.",
        " نقطة. بقيت المشاريع الثلاثة ضمن حدود المدينة."
      );
    const wins = [
      t(
        "All four limits met. Power stayed on.",
        "التزمتِ بالحدود الأربعة واستمرّ التيار."
      ),
      t(
        "You explored solar power, shade and the school bus.",
        "اكتشفتِ الطاقة الشمسية والظل والنقل المشترك في المدرسة."
      ),
      t(
        "You left power to spare at every check.",
        "وفّرتِ طاقة إضافية في كل قراءة."
      ),
    ];
    const goals = rules();
    $("earned").innerHTML = earned
      .map(
        (yes, i) =>
          '<li class="' +
          (yes ? "awarded" : "openGoal") +
          '">' +
          icon("star") +
          "<span>" +
          (yes ? wins[i] : goals[i]) +
          "</span></li>"
      )
      .join("");
    $("saved").textContent = best
      ? t("Best on this browser · ", "أفضل نتيجة على هذا المتصفّح · ") +
        fraction(best)
      : t(
          "Stamp earned. This browser couldn’t save it.",
          "حصلتِ على الختم. تعذّر حفظه في هذا المتصفّح."
        );
    $("schoolBonus").hidden = earned[1];
    $("schoolBonus").textContent =
      t("Visit school", "زوري المدرسة") + " · " + fraction(seen.size);
    $("passport").hidden = $("missions").hidden = !web;
    $("passport").href = destination;
    $("missions").href = hub;
    $("passport").innerHTML = t("Travel book", "كتاب الرحلة") + icon("arrow");
    $("missions").textContent = t("All missions", "كل المهمات");
    $("inspect").textContent = t("Review city", "راجعي المدينة");
    $("testAgain").textContent = t("Test again", "أعيدي الاختبار");
    $("playAgain").textContent = t("Replay", "إعادة اللعب");
    $("finalTotals").innerHTML = totals;
  }
  return { menu, award, show };
}
