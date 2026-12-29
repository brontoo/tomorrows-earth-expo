// Invented observations for the exercise. Reference intervals describe these
// fictional stations only, never species tolerance limits or a field survey.
const tr = (en, arabic) => (ar ? arabic : en);
Object.assign(path, {
  heat: "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 10v8m6-12h3m-3 4h2",
  salt: "M12 2C9 7 5 11 5 15a7 7 0 1 0 14 0c0-4-4-8-7-13ZM8 15q.5 3.5 4 4",
  air: "M14 16a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM21 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm0 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  minus: "M5 12h14",
  plus: "M5 12h14M12 5v14",
});
export const stations = [
  {
    name: ["Temperature", "الحرارة"],
    brief: ["Temperature at the ledge", "حرارة الماء عند الحافّة"],
    symbol: "heat",
    x: 318,
    y: 437,
    px: 470,
    py: 306,
    result: 35.2,
    unit: "°C",
    range: [31, 33],
    note: [
      "Warmer water can hold less dissolved oxygen. One warm morning cannot tell us how the oysters changed over time.",
      "تقلّ قدرة الماء على الاحتفاظ بالأكسجين الذائب كلما ارتفعت حرارته. ولا تكفي قراءة صباح واحد لمعرفة كيف تغيّر المحار عبر الزمن.",
    ],
  },
  {
    name: ["Salinity", "الملوحة"],
    brief: ["Salinity in the channel", "الملوحة في الممرّ الرملي"],
    symbol: "salt",
    x: 1100,
    y: 470,
    px: 950,
    py: 296,
    result: 40.2,
    unit: "g/kg",
    range: [39, 41],
    note: [
      "The salt content falls inside the recent range for this channel. Today’s sample gives us no evidence of a salinity spike.",
      "كمية الملح ضمن النطاق الأخير لهذا الممرّ. لا تدلّ عيّنة اليوم على ارتفاع مفاجئ في الملوحة.",
    ],
  },
  {
    name: ["Oxygen", "الأكسجين"],
    brief: ["Dissolved oxygen at the hollow", "الأكسجين الذائب عند التجويف"],
    symbol: "air",
    x: 1846,
    y: 463,
    px: 1670,
    py: 310,
    result: 3.1,
    unit: "mg/L",
    range: [5.4, 6.2],
    note: [
      "Oysters need oxygen to breathe. A low reading at dawn could mean stress. Check whether the dip repeats.",
      "يحتاج المحار إلى الأكسجين للتنفّس. قد يتعرّض للإجهاد عند انخفاضه فجراً. تحقّقي من تكرار الانخفاض.",
    ],
  },
];
const depths = [36.4, 35.7, stations[0].result, 34.9];
const oxygen = [
  ["18:00", 6.4],
  ["22:00", 5.9],
  ["02:00", 4.6],
  ["06:00", stations[2].result],
  ["10:00", 5.1],
];
const metric = (s, value) =>
  '<bdi dir="ltr">' + value + " " + s.unit + "</bdi>";
const value = s => metric(s, s.result.toFixed(1));
const range = s => metric(s, s.range.join(" – "));
const status = s =>
  s.result > s.range[1]
    ? tr("Above recent range", "أعلى من النطاق الأخير")
    : s.result < s.range[0]
      ? tr("Below recent range", "أقلّ من النطاق الأخير")
      : tr("Within recent range", "ضمن النطاق الأخير");
const nameOf = i =>
  i === 2 ? tr("Dissolved oxygen", "الأكسجين الذائب") : L(stations[i].name);
const svg = (body, w = 600, h = 400) =>
  '<svg class="viz" viewBox="0 0 ' +
  w +
  " " +
  h +
  '" aria-hidden="true">' +
  body +
  "</svg>";
const base = () => tr("Simulated survey", "مسح افتراضي");
const known = () => tr("4 Sep · 06:00 · 3 m", "٤ سبتمبر · ٦ صباحاً · عمق ٣ م");
const reference = () =>
  tr(
    "Compare with the previous seven mornings at each site, at the same depth and time.",
    "قارني النتائج بقراءات الصباح في الأيام السبعة السابقة لكل موقع عند العمق والتوقيت نفسيهما."
  );
function probe() {
  return svg(
    `<defs><linearGradient id="inox"><stop stop-color="#35515c"/><stop offset=".23" stop-color="#ffffec"/><stop offset=".48" stop-color="#aabbbe"/><stop offset=".82" stop-color="#41575b"/><stop offset="1" stop-color="#c0dbd5"/></linearGradient>
 <linearGradient id="collar"><stop stop-color="#905d1f"/><stop offset=".28" stop-color="#ffdb7c"/><stop offset=".75" stop-color="#9f6b22"/><stop offset="1" stop-color="#ffcf73"/></linearGradient></defs>
 <path d="M50 -1200V35" stroke="#031924" stroke-width="10"/><path d="M48 -1200V30" stroke="#6c8785" stroke-width="2"/>
 <rect x="38" width="24" height="44" rx="6" fill="#0a2931"/><path d="M39 6h22M39 13h22M39 20h22" stroke="#628185" stroke-width="3"/>
 <rect x="32" y="36" width="36" height="110" rx="12" fill="url(#inox)"/>
 <rect x="30" y="31" width="40" height="17" rx="3" fill="url(#collar)"/>
 <path d="M32 56h36M32 109h36M32 112h36" stroke="#0b2931" stroke-width="3"/>
 ${Array.from({ length: 12 }, (_, i) => `<circle cx="${40 + (i % 3) * 10}" cy="${69 + Math.floor(i / 3) * 10}" r="3.2" fill="#001722"/>`).join("")}
 <rect x="35" y="122" width="30" height="7" rx="3" fill="#8df7df"/>`,
    100,
    150
  );
}
function dial(v, standard) {
  const angle = -132 + ((v - 30) / 15) * 264;
  let strokes = "";
  for (let i = 0; i <= 60; i++) {
    const a = i * 4.4 - 132;
    strokes += `<path transform="rotate(${a} 300 218)" d="M300 39v${i % 4 ? 8 : 16}" stroke="${a <= angle ? "#7ff6d6" : "#477073"}" stroke-width="${i % 4 ? 2 : 4}"/>`;
  }
  return svg(
    `<defs><radialGradient id="face"><stop stop-color="#13383b"/><stop offset="1" stop-color="#05171d"/></radialGradient><linearGradient id="edge" x2=".65" y2="1"><stop stop-color="#d7d9bf"/><stop offset=".32" stop-color="#435350"/><stop offset=".65" stop-color="#111e23"/><stop offset="1" stop-color="#859d96"/></linearGradient></defs>
 <circle cx="300" cy="218" r="199" stroke="#00151c" stroke-width="12" fill="url(#edge)"/>
 <circle cx="300" cy="218" r="187" stroke="#00151c" stroke-width="6" fill="url(#face)"/>
 ${strokes}
 <g class="needle" transform="rotate(${angle} 300 218)"><path d="M289 60h22l-11 17z" fill="#ffe2a0"/></g>
 <g text-anchor="middle"><text x="300" y="148" font-size="23" fill="#a5d6ca">${standard ? tr("Standard", "المحلول المعياري") : tr("Water sample", "عيّنة الماء")}</text>
 <text x="300" y="248" font-size="96" font-weight="bold" fill="#fff7e5">${v.toFixed(1)}</text><text x="300" y="295" font-size="30" fill="#add8d1">g/kg</text>
 <circle cx="300" cy="337" r="8" fill="${standard && v !== 35 ? "#f9c06a" : "#80f3cb"}"/></g>`,
    600,
    440
  );
}
function trace(selected) {
  const points = oxygen.map(([, v], i) => [73 + i * 114, 309 - (v - 2) * 49]);
  const coords = points.map(p => p.join(",")).join(" ");
  return svg(
    `<defs><linearGradient id="curve" x2="0" y2="1"><stop stop-color="#56e1bf" stop-opacity=".52"/><stop offset="1" stop-color="#56e1bf" stop-opacity="0"/></linearGradient></defs>
 <rect x="10" y="8" width="580" height="374" rx="28" fill="#031c23ee" stroke="#6e9d99" stroke-width="2"/>
 <text x="460" y="51" fill="#abeed9" font-size="24">O₂ · mg/L</text>
 ${[2, 3, 4, 5, 6].map(v => `<path stroke="#254851" d="M58 ${309 - (v - 2) * 49}h492"/><text x="32" y="${317 - (v - 2) * 49}" font-size="20" fill="#b2d0cc">${v}</text>`).join("")}
 <polygon fill="url(#curve)" points="73,309 ${coords} 529,309"/><polyline stroke="#8bf9dc" stroke-width="5" fill="none" points="${coords}"/>
 ${points.map(([x, y], i) => `<g fill="${i === selected ? "#ffda97" : "#d8f8ee"}"><circle cx="${x}" cy="${y}" r="${i === selected ? 12 : 8}" stroke="#072e32" stroke-width="3"/><text text-anchor="middle" x="${x}" y="${y - 21}" font-size="26" font-weight="bold">${oxygen[i][1].toFixed(1)}</text><text text-anchor="middle" x="${x}" y="349" font-size="23">${oxygen[i][0]}</text></g>`).join("")}`,
    600,
    390
  );
}
export function survey({
  page,
  images,
  quiet,
  marks,
  resume,
  complete,
  replay,
  navigate,
  exit,
  restore,
  returning,
  language,
}) {
  const el = $("survey");
  const state = {
    offset: 33,
    depth: 1,
    calibrated: false,
    selected: -1,
    split: 52,
  };
  const all = () => marks.every(Boolean);
  let timer = 0;
  function stop() {
    clearTimeout(timer);
    timer = 0;
  }
  function leave(fn = resume) {
    stop();
    el.close();
    el.replaceChildren();
    fn();
  }
  function close() {
    leave(page === "brief" || page === "compare" ? exit : resume);
  }
  function put(id, html) {
    $(id).innerHTML = html;
  }
  function button(id, text, fn, main = false, box = "options") {
    const b = document.createElement("button");
    b.type = "button";
    b.id = id;
    b.innerHTML = text;
    if (main) b.className = "gold";
    b.onclick = fn;
    $(box).append(b);
    return b;
  }
  function feedback(text) {
    tides.ping(280, 0.19, 0.055, 0, 220);
    const node = $("advice");
    node.textContent = text;
    node.scrollIntoView({ block: "nearest" });
  }
  function frame(title, explain, kind, pic) {
    stop();
    el.className = "lab " + kind + (quiet ? " calm" : "");
    el.innerHTML = `<div class="display" id="display" dir="ltr"><img id="labPhoto" alt="" /></div><section class="readout"><div class="tools"><small>${base()}</small><button id="labLang">${ar ? "EN" : "عربي"}</button><button id="labClose" class="circle" aria-label="${tr("Close", "إغلاق")}">${icon("close")}</button></div><h2 tabindex="-1" id="surveyTitle">${title}</h2><p id="task">${explain}</p><div id="instrument"></div><div id="options"></div><p id="advice" role="status"></p></section>`;
    if (pic) $("labPhoto").src = images[pic].src;
    else $("labPhoto").hidden = true;
    tides.mount("labLang");
    $("labLang").onclick = () => {
      language();
      show();
    };
    $("labClose").onclick = close;
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    $("surveyTitle").focus({ preventScroll: true });
  }
  function go(next) {
    page = next;
    show();
  }
  function brief() {
    frame(
      tr("The Silent Oyster Bed", "هير المحار الصامت"),
      tr(
        "The journal led you back to the split rock. Now you’re Noora on a present-day dive. Fewer oysters are visible. Which water conditions deserve a closer look?",
        "قادكِ الدفتر إلى الصخرة المشقوقة. أنتِ الآن نورة في غوصة في الحاضر. يبدو المحار أقلّ عدداً. أيّ خصائص الماء تستحقّ دراسة أدقّ؟"
      ),
      "storyLab",
      "field"
    );
    put(
      "instrument",
      '<div class="gear">' +
        stations
          .map(s => "<span>" + icon(s.symbol) + L(s.name) + "</span>")
          .join("") +
        "</div>"
    );
    button(
      "compareReef",
      tr("Compare the reef", "قارني المشهدين") + icon("next"),
      () => go("compare"),
      true
    );
  }
  function compare() {
    frame(
      tr("One rock, two eras", "صخرة واحدة وزمنان"),
      tr(
        "Slide across the notch to see the same place today. The pictures show a difference. Use the three sensors to investigate it.",
        "حرّكي الفاصل عبر الشقّ لرؤية المكان نفسه اليوم. توضح الصورتان اختلافاً. استخدمي الأجهزة الثلاثة للتحقّق منه."
      ),
      "match",
      "survey"
    );
    const stage = $("display");
    const past = new Image();
    past.src = images["old-bank"].src;
    past.id = "oldPhoto";
    past.alt = "";
    stage.append(past);
    stage.insertAdjacentHTML(
      "beforeend",
      `<div class="divider"></div><input type="range" id="era" min="0" max="100" value="${state.split}" aria-label="${tr("Compare the journal with today", "مقارنة مشهد الدفتر بالحاضر")}"><div class="eras"><button id="then">${tr("Journal", "الدفتر")}</button><button id="now">${tr("Today", "اليوم")}</button></div>`
    );
    const slide = () => {
      state.split = +$("era").value;
      stage.style.setProperty("--split", state.split + "%");
      $("era").setAttribute(
        "aria-valuetext",
        state.split + "% " + $("then").textContent
      );
    };
    $("era").oninput = slide;
    slide();
    $("then").onclick = () => {
      $("era").value = 100;
      slide();
    };
    $("now").onclick = () => {
      $("era").value = 0;
      slide();
    };
    button(
      "startSurvey",
      tr("Start survey", "ابدئي المسح") + icon("next"),
      () => {
        tides.fx("trail");
        leave();
      },
      true
    );
    button("toBrief", tr("Back", "رجوع"), () => go("brief"));
  }
  function read(i, caption) {
    tides.ping(455, quiet ? 0.11 : 0.84, 0.058, 0, 795);
    const b = $("sample");
    b.disabled = true;
    b.textContent = caption;
    $("labLang").disabled = true;
    el.querySelectorAll("#instrument button,#display button").forEach(
      e => (e.disabled = true)
    );
    el.classList.add("sampling");
    const done = () => {
      tides.ping(1080, 0.51, 0.079);
      complete(i);
      go(i);
    };
    if (quiet) done();
    else timer = setTimeout(done, 1050);
  }
  function temperature() {
    frame(
      tr("Lower the probe", "أنزلي المسبار"),
      tr(
        "The reference sensor was at 3 metres. Tap a depth to move your probe to the same level, then take a reading.",
        "كان المستشعر المرجعي على عمق ٣ أمتار. اختاري العمق نفسه لإنزال المسبار ثم خذي القراءة."
      ),
      "depth",
      "silent"
    );
    $("display").insertAdjacentHTML(
      "beforeend",
      `<div id="lead">${probe()}</div><div class="depthLine"></div><div id="depthStops"></div><output id="tempDisplay" dir="ltr" aria-live="polite"></output>`
    );
    function setDepth(k) {
      if (state.depth !== k) tides.fx("ripple", 0, 1.45 - 0.13 * k);
      state.depth = k;
      $("display").style.setProperty("--depth", 12 + (k - 1) * 22 + "%");
      $("tempDisplay").textContent = depths[k - 1].toFixed(1) + " °C";
      for (let i = 1; i <= 4; i++)
        $("depth" + i).setAttribute("aria-pressed", String(k === i));
      put("advice", "");
    }
    for (let i = 1; i <= 4; i++)
      button("depth" + i, i + " m", () => setDepth(i), false, "depthStops");
    setDepth(state.depth);
    button(
      "sample",
      tr("Record temperature", "سجّلي الحرارة"),
      () => {
        if (state.depth !== 3)
          return feedback(
            state.depth < 3
              ? tr(
                  "Too shallow. Lower the probe to 3 m.",
                  "المسبار قريب من السطح. أنزليه إلى ٣ أمتار."
                )
              : tr(
                  "Too deep. Raise the probe to 3 m.",
                  "المسبار عميق جداً. ارفعيه إلى ٣ أمتار."
                )
          );
        read(0, tr("Stabilising…", "تثبيت القراءة…"));
      },
      true
    );
  }
  function salt() {
    const ready = state.calibrated;
    frame(
      ready
        ? tr("Test the channel water", "افحصي ماء الممرّ")
        : tr("Calibrate the meter", "عايري جهاز الملوحة"),
      ready
        ? tr(
            "The probe has been rinsed. Test the water sample collected at 3 m in the sandy channel.",
            "تمّ شطف المسبار. افحصي عيّنة الماء المأخوذة من الممرّ الرملي على عمق ٣ أمتار."
          )
        : tr(
            "The standard contains 35 g of salts per kilogram. Adjust the meter to 35.0 g/kg before testing the sample.",
            "يحتوي المحلول المعياري على ٣٥ غراماً من الأملاح لكلّ كيلوغرام. اضبطي الجهاز على 35.0 g/kg قبل فحص العيّنة."
          ),
      "gauge",
      "silent"
    );
    $("display").insertAdjacentHTML(
      "beforeend",
      '<div id="dial" dir="ltr"></div>'
    );
    function setDial(value, standard, from, ms) {
      put("dial", dial(value, standard));
      const needle = $("dial").querySelector(".needle");
      if (!quiet && from !== value) {
        const deg = v => -132 + (v - 30) * 17.6;
        needle.style.transformOrigin = "300px 218px";
        needle.style.transform = "rotate(" + deg(value) + "deg)";
        needle.animate(
          [
            { transform: "rotate(" + deg(from) + "deg)" },
            { transform: needle.style.transform },
          ],
          { duration: ms, easing: "cubic-bezier(.2,.8,.23,1)" }
        );
      }
    }
    const refresh = (from = state.offset) => {
      setDial(state.offset, !ready, from, 275);
      if (!ready) {
        $("adjusted").textContent = state.offset.toFixed(1);
        $("less").disabled = state.offset === 30;
        $("more").disabled = state.offset === 40;
      }
      put("advice", "");
    };
    if (!ready) {
      put(
        "instrument",
        '<div id="adjust" dir="ltr"><output id="adjusted" aria-live="polite"></output></div>'
      );
      for (const [id, delta, sym, txt] of [
        ["less", -1, "minus", tr("Decrease", "إنقاص")],
        ["more", 1, "plus", tr("Increase", "زيادة")],
      ]) {
        const b = button(
          id,
          icon(sym),
          () => {
            tides.ping(450 + 12 * state.offset, 0.087, 0.052);
            state.offset += delta;
            refresh(state.offset - delta);
          },
          false,
          "adjust"
        );
        b.setAttribute("aria-label", txt);
      }
      button(
        "calibrate",
        tr("Confirm calibration", "ثبّتي المعايرة"),
        () => {
          if (state.offset !== 35)
            return feedback(
              state.offset < 35
                ? tr(
                    "Raise the reading to match the standard.",
                    "ارفعي القراءة لتطابق المحلول المعياري."
                  )
                : tr(
                    "Lower the reading to match the standard.",
                    "خفّضي القراءة لتطابق المحلول المعياري."
                  )
            );
          tides.ping(945, 0.37, 0.077);
          state.calibrated = true;
          salt();
        },
        true
      );
    } else {
      button(
        "sample",
        tr("Test sample", "افحصي العيّنة"),
        () => {
          setDial(stations[1].result, false, 35, 820);
          read(1, tr("Measuring…", "جارٍ القياس…"));
        },
        true
      );
    }
    refresh();
    if (ready)
      put(
        "dial",
        '<div class="waiting">' +
          icon("salt") +
          "<bdi>– – . – &nbsp; g/kg</bdi></div>"
      );
  }
  function air() {
    frame(
      tr("Find the oxygen dip", "اكتشفي انخفاض الأكسجين"),
      tr(
        "A logger recorded dissolved oxygen at 3 m from evening to morning. Select the time with the lowest reading.",
        "سجّل الجهاز الأكسجين الذائب على عمق ٣ أمتار من المساء إلى الصباح. حدّدي وقت أدنى قراءة."
      ),
      "trace",
      "silent"
    );
    $("display").insertAdjacentHTML("beforeend", '<div id="graph"></div>');
    function select(j) {
      const changed = j !== state.selected;
      if (j >= 0 && changed)
        tides.ping(370 + 68 * oxygen[j][1], 0.24, 0.076, (j - 2) * 0.25);
      state.selected = j;
      put("graph", trace(j));
      if (changed && j >= 0 && !quiet) {
        const dot = $("graph").querySelectorAll("circle")[j];
        dot.animate([{ r: "8px" }, { r: "15px" }, { r: "12px" }], {
          duration: 345,
          easing: "ease-out",
        });
      }
      for (let i = 0; i < 5; i++)
        $("point" + i).setAttribute("aria-pressed", String(i === j));
      put("advice", j < 0 ? "" : metric(stations[2], oxygen[j][1].toFixed(1)));
    }
    put("instrument", '<div id="timeseries" dir="ltr"></div>');
    oxygen.forEach(([time, v], i) =>
      button(
        "point" + i,
        time,
        () => select(i),
        false,
        "timeseries"
      ).setAttribute("aria-label", time + " · " + v + " mg/L")
    );
    $("graph").onclick = e => {
      const r = $("graph").getBoundingClientRect();
      select(
        Math.max(
          0,
          Math.min(
            4,
            Math.round((((e.clientX - r.left) / r.width) * 600 - 73) / 114)
          )
        )
      );
    };
    select(state.selected);
    button(
      "sample",
      tr("Save lowest reading", "سجّلي أدنى قراءة"),
      () => {
        if (state.selected !== 3)
          return feedback(
            state.selected < 0
              ? tr("Choose a time first.", "اختاري وقتاً أولاً.")
              : tr(
                  "Another point sits lower on the graph. Follow the line to its lowest point.",
                  "توجد نقطة أدنى على الرسم. تتبّعي الخطّ حتى أدنى نقطة."
                )
          );
        read(2, tr("Saving…", "جارٍ الحفظ…"));
      },
      true
    );
  }
  function finding(i) {
    const s = stations[i];
    frame(nameOf(i), L(s.note), "result", "silent");
    $("display").insertAdjacentHTML(
      "beforeend",
      '<div class="reading">' +
        icon(s.symbol) +
        "<strong>" +
        value(s) +
        "</strong><span>" +
        status(s) +
        "</span></div>"
    );
    put(
      "instrument",
      '<div class="reference"><small>' +
        known() +
        "</small><p>" +
        tr("Previous 7 mornings", "الصباحات السبعة السابقة") +
        " &nbsp; " +
        range(s) +
        "</p></div>"
    );
    button(
      "saveReading",
      all()
        ? tr("Analyse results", "حلّلي النتائج")
        : tr("Continue survey", "واصلي المسح"),
      () => (all() ? go("log") : leave()),
      true
    );
    if (!all())
      button("viewData", tr("View log", "عرض السجلّ"), () => go("log"));
  }
  function data() {
    const ready = all();
    frame(
      ready
        ? tr("Which conditions stand out?", "ما القراءات اللافتة؟")
        : tr("Survey log", "سجلّ المسح"),
      ready
        ? reference()
        : tr(
            "Choose an untested sensor to swim to it.",
            "اختاري جهازاً لم يُستخدم بعد للسباحة إليه."
          ),
      "report",
      "field"
    );
    put(
      "display",
      `<div class="sheet"><small>${known()}</small><table><thead><tr><th>${tr("Sensor", "الجهاز")}</th><th>${tr("Today", "اليوم")}</th><th>${tr("Past 7 days", "آخر ٧ أيام")}</th></tr></thead><tbody>${stations.map((s, i) => `<tr><th>${icon(s.symbol)}${L(s.name)}</th><td>${marks[i] ? value(s) : "—"}</td><td>${range(s)}</td></tr>`).join("")}</tbody></table></div>`
    );
    if (!ready) {
      stations.forEach((s, i) => {
        if (!marks[i])
          button("visit" + i, L(s.name), () => leave(() => navigate(i)), true);
      });
      button("backSwim", tr("Back to reef", "عودي إلى الهير"), () => leave());
      return;
    }
    el.classList.add("answers");
    const results = [
      [
        tr(
          "Only salinity is above its range.",
          "الملوحة وحدها أعلى من نطاقها."
        ),
        tr(
          "40.2 falls between 39 and 41. Check the other two rows.",
          "تقع 40.2 بين 39 و41. راجعي الصفّين الآخرين."
        ),
      ],
      [
        tr(
          "Water is warmer and oxygen is lower.",
          "الماء أدفأ والأكسجين أقلّ."
        ),
      ],
      [
        tr(
          "All three readings are within range.",
          "جميع القراءات ضمن نطاقاتها."
        ),
        tr(
          "Compare 3.1 mg/L with the lower end of the oxygen range.",
          "قارني 3.1 mg/L بأدنى قيمة في نطاق الأكسجين."
        ),
      ],
    ];
    results.forEach(([txt, hint], i) =>
      button("answer" + i, txt, () => (hint ? feedback(hint) : go("plan")))
    );
  }
  function plan() {
    frame(
      tr("What should Noora do next?", "ماذا تفعل نورة الآن؟"),
      tr(
        "Warm water and low oxygen can stress oysters. Today’s readings cover one morning at three different spots.",
        "قد يُجهد الماء الدافئ ونقص الأكسجين المحار. قراءات اليوم تخصّ صباحاً واحداً في ثلاثة مواقع مختلفة."
      ),
      "answers",
      "survey"
    );
    button(
      "plan0",
      tr(
        "Repeat all tests at each site and compare oyster counts.",
        "تكرار الفحوص في كل موقع ومقارنة أعداد المحار."
      ),
      () => go("end")
    );
    button(
      "plan1",
      tr(
        "Conclude that heat alone caused the loss.",
        "الجزم بأنّ الحرارة وحدها سبّبت تراجع المحار."
      ),
      () =>
        feedback(
          tr(
            "One morning cannot establish a cause. Look for a repeated pattern.",
            "لا تكفي قراءات صباح واحد لتحديد السبب. ابحثي عن نمط متكرّر."
          )
        )
    );
    button(
      "plan2",
      tr(
        "Begin moving oysters into the hollow now.",
        "البدء بنقل المحار إلى التجويف فوراً."
      ),
      () =>
        feedback(
          tr(
            "Oxygen was low there. Check whether that happens often before choosing a site.",
            "كان الأكسجين منخفضاً هناك. تحقّقي من تكرار ذلك قبل اختيار الموقع."
          )
        )
    );
  }
  function end() {
    frame(
      tr("Survey complete", "اكتمل المسح"),
      tr(
        "You found warmer water at the ledge and less oxygen at the hollow. Salinity stayed within its recent range in the channel.",
        "وجدتِ ماءً أدفأ عند الحافّة وأكسجيناً أقلّ عند التجويف. وبقيت ملوحة الممرّ ضمن نطاقها الأخير."
      ),
      "finish",
      "field"
    );
    put(
      "instrument",
      '<div class="reference"><small>' +
        tr("Follow-up visits", "زيارات المتابعة") +
        "</small><p>" +
        tr(
          "Noora’s team repeated the dawn tests and counted oysters at all three sites. Use their findings to plan a restoration trial.",
          "كرّر فريق نورة القياسات عند الفجر وعدّ المحار في المواقع الثلاثة. استخدمي النتائج لتصميم تجربة لاستعادة الهير."
        ) +
        "</p></div>"
    );
    $("display").insertAdjacentHTML(
      "beforeend",
      '<div id="stamped">' +
        icon("tick") +
        tr("3 / 3 readings verified", "تمّ التحقّق من القراءات الثلاث") +
        "</div>"
    );
    button(
      "toRestore",
      (returning
        ? tr("See my rewards", "اعرضي مكافآتي")
        : tr("Bring Life Back", "أعيدي الحياة")) + icon("next"),
      () => leave(restore),
      true
    );
    button("finishSurvey", tr("Return home", "العودة للرئيسية"), () =>
      leave(exit)
    );
    button("restartSurvey", tr("Replay survey", "إعادة المسح"), () =>
      leave(replay)
    );
    button("review", tr("Review data", "مراجعة البيانات"), () => go("log"));
  }
  function show() {
    if (typeof page === "number") {
      if (marks[page]) finding(page);
      else [temperature, salt, air][page]();
    } else ({ brief, compare, log: data, plan, end })[page]();
  }
  el.oncancel = e => {
    e.preventDefault();
    close();
  };
  show();
}
