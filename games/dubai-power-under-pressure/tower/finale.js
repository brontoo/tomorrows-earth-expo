import { saveDubaiWin } from "../../../shared/dubaiStamp.ts";
import { icon } from "./icons.js";
import { report } from "./rewards.js";
import { initialPower, smooth } from "./shift.js";
const get = id => document.getElementById(id);
const set = (id, val) => {
  get(id).textContent = val;
};

function medal(on, index) {
  const gradient = "metal" + index;
  return `<svg aria-hidden="true" viewBox="0 0 100 100" class="${on ? "earned" : "outline"}" style="--order:${index}">
 <defs><linearGradient id="${gradient}" x2=".3" y2="1">
 <stop stop-color="#fffae6"/><stop offset=".43" stop-color="#f4d998"/><stop offset=".72" stop-color="#d9a259"/><stop offset="1" stop-color="#f5cd83"/>
 </linearGradient></defs>
 <path d="M50 6 64 34 95 39 72.5 61 78 92 50 77 22 92 27.5 61 5 39 36 34Z"
 fill="${on ? "url(#" + gradient + ")" : "#32484b"}" stroke="${on ? "#fff0be" : "#63787a"}" stroke-width="3"/>
 ${on ? '<path fill="#fff8d7" opacity=".52" stroke="none" d="M50 6 50 52 36 34ZM50 52 95 39 64 34ZM50 52 78 92 72.5 61ZM50 52 22 92 50 77ZM50 52 5 39 27.5 61Z"/>' : ""}
 </svg>`;
}

function split(value) {
  get("wipe").style.setProperty("--split", value + "%");
  get("divide").value = value;
  get("oldLabel").hidden = value < 20;
  get("newLabel").hidden = value > 80;
}
let elapsed = null;
const range = get("divide");
range.onpointerdown = () => {
  elapsed = null;
};
range.oninput = () => {
  elapsed = null;
  split(range.valueAsNumber);
};
function selectMap(show) {
  get("mapCard").hidden = !show;
  get("sceneCard").hidden = show;
  get("compareTab").setAttribute("aria-pressed", String(!show));
  get("stampTab").setAttribute("aria-pressed", String(show));
}
get("compareTab").onclick = () => selectMap(false);
get("stampTab").onclick = () => selectMap(true);
export function playComparison(dt) {
  if (elapsed === null) return;
  elapsed += Math.max(0, dt);
  // Reveal the optimized office, then leave a portion of both states visible.
  const at =
    100 -
    100 * smooth((elapsed - 0.25) / 1.6) +
    32 * smooth((elapsed - 2.2) / 0.68);
  split(Math.round(at));
  if (elapsed >= 2.9) elapsed = null;
}

export function showVictory(s, art, L) {
  const r = report(s);
  const best = saveDubaiWin(r.stars);
  get("passport").hidden = !best || location.protocol === "file:";
  set("passport", L("Travel stamps", "أختام الرحلة"));
  set("compareTab", L("Compare offices", "قبل وبعد"));
  set("stampTab", L("Dubai stamp", "ختم دبي"));
  selectMap(false);
  set("oldLabel", L("Before", "قبل"));
  set("newLabel", L("After", "بعد"));
  set(
    "dragHint",
    L("Slide to compare the two office floors", "حرّكي الفاصل لمقارنة الطابقين")
  );
  range.setAttribute(
    "aria-label",
    L("Before and after comparison", "مقارنة قبل الإصلاح وبعده")
  );
  art.capture(s, get("beforeFrame"), get("afterFrame"));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  elapsed = reduced ? null : 0;
  split(reduced ? 32 : 100);
  set("stampPlace", L("DUBAI", "دبي"));
  set(
    "stampStars",
    "★".repeat(best || r.stars) + "☆".repeat(3 - (best || r.stars))
  );
  set(
    "stampNote",
    best
      ? L("Best on this browser", "أفضل نتيجة على هذا المتصفح") +
          "  ·  " +
          best +
          "/3"
      : L(
          "Dubai stamp earned for this shift",
          "حصلتِ على ختم دبي في هذه الجولة"
        )
  );
  set("percent", r.percent + "%");
  set("reduction", L("lower demand", "انخفاض في الطلب"));
  get("powerBars").innerHTML = [
    [L("Before", "قبل"), r.before, 100],
    [L("After", "بعد"), r.after, 100 * (1 - r.watts / initialPower)],
  ]
    .map(
      ([label, val, width]) =>
        "<div><span>" +
        label +
        '</span><b dir="ltr">' +
        val +
        ' kW</b><div class="gaugeBar"><i style="width:' +
        width +
        '%"></i></div></div>'
    )
    .join("");
  set("awardRegion", L("Dubai   /   Mission 02", "دبي   /   المهمة ٠٢"));
  set(
    "awardTitle",
    L(
      "Power down " + r.percent + "%",
      "انخفضت القدرة بنسبة " + r.percent + "٪"
    ) + (r.awards[1] ? L(" · Building safe", " · المبنى آمن") : "")
  );
  set(
    "lesson",
    s.retried.has("ac")
      ? L(
          "Raising the AC setting from 18°C to 24°C cut simulated demand by 640 W.",
          "رفع درجة ضبط المكيّف من ١٨ إلى ٢٤°م خفّض الطلب بمقدار ٦٤٠ واط في المحاكاة."
        )
      : L(
          "Shading the windows helps the AC use less power.",
          "يساعد تظليل النوافذ المكيّف على استهلاك طاقة أقل."
        )
  );
  get("medals").innerHTML = [0, 1, 2].map(i => medal(i < r.stars, i)).join("");
  get("medals").setAttribute(
    "aria-label",
    r.stars + L(" of 3 stars", " من ٣ نجوم")
  );
  const earned = [
    [
      L("All five faults fixed", "أصلحتِ الأعطال الخمسة"),
      L("Simulated demand fell by ", "انخفض الطلب في المحاكاة بمقدار ") +
        '<bdi dir="ltr">' +
        r.watts +
        " W</bdi>",
    ],
    [
      L("Essential systems", "الأنظمة الأساسية"),
      r.awards[1]
        ? L(
            "Servers and exit light stayed on",
            "ظلّت الخوادم وإنارة المخرج تعمل"
          )
        : L(
            "Keep both protected systems on next time",
            "أبقي النظامين المحميين قيد التشغيل في المرة القادمة"
          ),
    ],
    [
      L("First-try decisions", "قرارات من أول محاولة"),
      '<bdi dir="ltr">' +
        r.first +
        "/5</bdi> " +
        (r.awards[2]
          ? L("correct on the first try", "صحيحة من أول محاولة")
          : L(
              "correct. Aim for five to earn this star.",
              "صحيحة. أجيبي عن الخمسة من أول محاولة لكسب النجمة."
            )),
    ],
  ];
  get("merits").innerHTML = earned
    .map(
      ([title, detail], i) =>
        '<li class="' +
        (r.awards[i] ? "met" : "missed") +
        '"><i>' +
        icon(r.awards[i] ? "check" : "sync") +
        "</i><div><strong>" +
        title +
        "</strong><span>" +
        detail +
        "</span></div></li>"
    )
    .join("");
  const seconds = Math.ceil(s.time);
  const remaining =
    String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0");
  get("shiftStats").innerHTML =
    "<span>" +
    icon("clock") +
    "<bdi>" +
    remaining +
    "</bdi> " +
    L("left", "متبقٍ") +
    "</span><span>" +
    icon("shield") +
    "<bdi>" +
    s.shields +
    "/3</bdi> " +
    L("shields", "دروع") +
    "</span>";
}
