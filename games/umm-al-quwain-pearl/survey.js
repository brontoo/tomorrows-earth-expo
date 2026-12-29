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
      "The ledge is warmer than usual. Too much heat can stress young oysters.",
      "الماء عند الحافّة أدفأ من المعتاد. قد تؤذي الحرارة الزائدة صغار المحار.",
    ],
  },
  {
    name: ["Salt", "الملوحة"],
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
      "The amount of salt is called salinity. This sample is in the usual range for the channel.",
      "الملوحة هي كمية الملح في الماء. ملوحة العيّنة ضمن المعتاد في الممرّ.",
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
      "Oysters need oxygen to breathe. At sunrise, the hollow had less oxygen than usual.",
      "يحتاج المحار إلى الأكسجين للتنفّس. عند الشروق كان الأكسجين في التجويف أقلّ من المعتاد.",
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
    ? tr("Higher than usual", "أعلى من المعتاد")
    : s.result < s.range[0]
      ? tr("Lower than usual", "أقلّ من المعتاد")
      : tr("As usual", "ضمن المعتاد");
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
const base = () => tr("Mission 2 of 3", "المهمة ٢ من ٣");
const known = () => tr("4 Sep · 06:00 · 3 m", "٤ سبتمبر · ٦ صباحاً · عمق ٣ م");
const unusual = s => s.result < s.range[0] || s.result > s.range[1];
const sites = () => [
  tr("Ledge", "الحافّة"),
  tr("Channel", "الممرّ"),
  tr("Hollow", "التجويف"),
];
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
  flags,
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
    leave();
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
    if (["depth", "gauge", "trace", "result"].includes(kind)) {
      const tally = marks.filter(Boolean).length;
      el.querySelector(".tools small").textContent =
        tr("Water tests", "فحوص الماء") +
        " · " +
        tally +
        "/3 " +
        tr("saved", "محفوظة");
    }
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
    if (!quiet)
      $("surveyTitle").animate(
        [
          { opacity: 0.4, transform: "translateY(5px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 245, easing: "ease-out" }
      );
  }
  function go(next) {
    page = next;
    show();
  }
  function brief() {
    frame(
      tr("Test the Water", "افحصي الماء"),
      tr(
        "Where could 12 young oysters live? Help Noora test three places. Find two warning signs before you choose their new home.",
        "أين يمكن أن تعيش ١٢ محارة صغيرة؟ ساعدي نورة في فحص ثلاثة مواقع. اكتشفي علامتَي خطر قبل اختيار موطن المحار."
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
      tr("See what changed", "اكتشفي ما تغيّر") + icon("next"),
      () => go("compare"),
      true
    );
  }
  function compare() {
    frame(
      tr("Where are the oysters?", "أين المحار؟"),
      tr(
        "Slide the line or tap Today. Look near the split rock. Fewer oysters are visible now. Let’s check the water.",
        "حرّكي الخط أو اضغطي «اليوم». انظري قرب الصخرة المشقوقة. نرى محاراً أقلّ الآن. لنفحص الماء."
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
      `<div class="divider"></div><input type="range" id="era" min="0" max="100" value="${state.split}" aria-label="${tr("Compare the journal with today", "مقارنة مشهد الدفتر بالحاضر")}"><div class="eras"><button id="then">${tr("Then", "الماضي")}</button><button id="now">${tr("Today", "اليوم")}</button></div>`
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
      tr("Swim to the thermometer", "اسْبحي إلى مقياس الحرارة") + icon("next"),
      () => {
        tides.fx("trail");
        leave(() => navigate(0));
      },
      true
    );
    button("freeSwim", tr("Explore on my own", "أستكشف بنفسي"), () => leave());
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
      tr("How warm is the water?", "كم تبلغ حرارة الماء؟"),
      tr(
        "Tap 3 m to lower the thermometer to the same depth as last week. Then record the temperature.",
        "اضغطي على 3 m لإنزال مقياس الحرارة إلى عمق الأسبوع الماضي نفسه، ثم سجّلي الحرارة."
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
      put(
        "advice",
        k === 3
          ? tr(
              "✓ At 3 m. Ready to record.",
              "✓ وصل المقياس إلى ٣ أمتار. سجّلي الحرارة."
            )
          : ""
      );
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
        : tr("Match the salt meter", "اضبطي مقياس الملوحة"),
      ready
        ? tr(
            "Ready! Now test how much salt is in the water from the channel.",
            "الجهاز جاهز! افحصي الآن كمية الملح في ماء الممرّ."
          )
        : tr(
            "This practice sample has 35 g of salt per kg. Tap + or − until the meter reads 35.0. Then lock it in.",
            "تحتوي عيّنة التدريب على ٣٥ غراماً من الملح في كل كيلوغرام. استخدمي + أو − للوصول إلى 35.0 ثم ثبّتي الرقم."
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
      put(
        "advice",
        !ready && state.offset === 35
          ? tr(
              "✓ The numbers match. Lock it in.",
              "✓ تطابق الرقمان. ثبّتي القراءة."
            )
          : ""
      );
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
        tr("Lock in 35.0", "ثبّتي الرقم 35.0"),
        () => {
          if (state.offset !== 35)
            return feedback(
              state.offset < 35
                ? tr(
                    "Tap + until you reach 35.0.",
                    "اضغطي + حتى تصلي إلى 35.0."
                  )
                : tr(
                    "Tap − until you reach 35.0.",
                    "اضغطي − حتى تصلي إلى 35.0."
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
      tr("When was oxygen lowest?", "متى قلّ الأكسجين أكثر؟"),
      tr(
        "Oysters breathe oxygen in the water. Tap the lowest dot on the line or its time below, then save it.",
        "يتنفّس المحار الأكسجين الموجود في الماء. اضغطي على أدنى نقطة في الخط أو على وقتها بالأسفل، ثم سجّلي القراءة."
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
      put(
        "advice",
        j < 0
          ? ""
          : (j === 3 ? tr("✓ Lowest reading · ", "✓ أدنى قراءة · ") : "") +
              metric(stations[2], oxygen[j][1].toFixed(1))
      );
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
    frame(sites()[i] + " · " + nameOf(i), L(s.note), "result", "silent");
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
        tr("Usual range · last 7 mornings", "المعتاد في آخر ٧ صباحات") +
        " &nbsp; " +
        range(s) +
        "</p></div>"
    );
    const next = marks.indexOf(false);
    const actions = [
      tr("Check temperature", "افحصي الحرارة"),
      tr("Check salt", "افحصي الملوحة"),
      tr("Check oxygen", "افحصي الأكسجين"),
    ];
    button(
      "saveReading",
      (all()
        ? tr("Find the two warnings", "اكتشفي علامتَي الخطر")
        : tr("Next · ", "التالي · ") + actions[next]) + icon("next"),
      () => (all() ? go("log") : leave(() => navigate(next))),
      true
    );
    if (!all())
      button("viewData", tr("View log", "عرض السجلّ"), () => go("log"));
  }
  function data() {
    const ready = all();
    if (ready) return investigate();
    frame(
      tr("Water tests", "فحوص الماء"),
      tr(
        "Choose the next test. Noora will swim there.",
        "اختاري الفحص التالي لتسبح نورة إلى موقعه."
      ),
      "report",
      "field"
    );
    put(
      "display",
      `<div class="sheet"><small>${known()}</small><table><thead><tr><th>${tr("Sensor", "الجهاز")}</th><th>${tr("Today", "اليوم")}</th><th>${tr("Past 7 days", "آخر ٧ أيام")}</th></tr></thead><tbody>${stations.map((s, i) => `<tr><th>${icon(s.symbol)}${L(s.name)}</th><td>${marks[i] ? value(s) : "—"}</td><td>${range(s)}</td></tr>`).join("")}</tbody></table></div>`
    );
    stations.forEach((s, i) => {
      if (!marks[i])
        button("visit" + i, L(s.name), () => leave(() => navigate(i)), true);
    });
    button("backSwim", tr("Back to reef", "عودي إلى الهير"), () => leave());
  }

  function investigate() {
    frame(
      tr("Spot two warning signs", "اكتشفي علامتَي خطر"),
      tr(
        "Tap the two readings outside the green band. Green shows what was usual here over the last seven mornings.",
        "اضغطي على القراءتين خارج الشريط الأخضر. يبيّن الأخضر القيم المعتادة هنا في آخر سبعة صباحات."
      ),
      "investigate"
    );
    const panel = document.createElement("div");
    panel.id = "signals";
    panel.dir = ar ? "rtl" : "ltr";
    $("display").append(panel);
    const flagged = () => stations.every((s, i) => !unusual(s) || flags.has(i));
    function update() {
      stations.forEach((s, i) => {
        const b = $("signal" + i),
          found = flags.has(i);
        b.setAttribute("aria-pressed", String(found));
        b.querySelector(".signalMark").innerHTML = found
          ? icon("tick")
          : icon(s.symbol);
        b.querySelector(".readingTrack").classList.toggle("marked", found);
      });
      if (flagged()) {
        put("advice", "");
        put("surveyTitle", tr("Two warnings found!", "اكتشفتِ علامتَي الخطر!"));
        put(
          "task",
          tr(
            "The ledge was hot and the hollow had little oxygen. One morning is only a clue.",
            "كانت الحافّة حارّة والأكسجين قليلاً في التجويف. لا يكفي فحص صباح واحد للحكم."
          )
        );
        put(
          "instrument",
          '<div id="stamped">' +
            icon("tick") +
            tr("2 of 2 found", "٢ من ٢") +
            "</div><p>" +
            tr(
              "Noora’s team repeated all three tests at each site. Use their results to choose a home for the oysters.",
              "كرّر فريق نورة الفحوص الثلاثة في كلّ موقع. استخدمي النتائج لاختيار موطن للمحار."
            ) +
            "</p>"
        );
        const next = button(
          "toRestore",
          (returning
            ? tr("See my rewards", "اعرضي مكافآتي")
            : tr("Next · Save the oysters", "التالي · أنقذي المحار")) +
            icon("next"),
          restore,
          true
        );
        button("restartSurvey", tr("Retry tests", "أعيدي الفحوص"), () => {
          flags.clear();
          leave(replay);
        });
        next.focus({ preventScroll: true });
      } else {
        put(
          "instrument",
          '<div class="progressNote" role="status">' +
            tr("Warnings found", "علامات الخطر المكتشفة") +
            " <bdi>" +
            flags.size +
            " / 2</bdi></div>"
        );
      }
    }
    stations.forEach((s, i) => {
      const [lo, hi] = s.range;
      const margin =
        Math.max(hi - lo, Math.abs(s.result - lo), Math.abs(s.result - hi)) *
        0.38;
      const start = Math.min(lo, s.result) - margin,
        stop = Math.max(hi, s.result) + margin;
      const pos = x => (100 * (x - start)) / (stop - start) + "%";
      const b = button(
        "signal" + i,
        '<span class="signalMark"></span><span class="signalName">' +
          sites()[i] +
          " · " +
          L(s.name) +
          "</span><strong>" +
          value(s) +
          '</strong><span class="readingTrack" dir="ltr" aria-hidden="true"><i style="left:' +
          pos(lo) +
          ";right:calc(100% - " +
          pos(hi) +
          ')"></i><em style="left:' +
          pos(s.result) +
          '"></em></span><span class="normal">' +
          tr("Usual", "المعتاد") +
          " " +
          range(s) +
          "</span>",
        () => {
          if (flags.has(i) || flagged()) return;
          if (!unusual(s))
            return feedback(
              tr(
                "40.2 is between 39 and 41. Salt looks normal. Try a dot outside the green band.",
                "تقع 40.2 بين 39 و41. الملوحة معتادة. اختاري نقطة خارج الشريط الأخضر."
              )
            );
          flags.add(i);
          tides.ping(flagged() ? 980 : 730, 0.4, 0.072);
          put("advice", L(s.note));
          update();
        },
        false,
        "signals"
      );
      b.className = "signal";
    });
    update();
  }
  function show() {
    if (typeof page === "number") {
      if (marks[page]) finding(page);
      else [temperature, salt, air][page]();
    } else ({ brief, compare, log: data })[page]();
  }
  el.oncancel = e => {
    e.preventDefault();
    close();
  };
  show();
}
