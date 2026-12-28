// A small, illustrative Masfout food web. Arrows go from food to consumer.
const trailArtwork = new Image();
trailArtwork.src = "trail.webp";
const beginBalance = (() => {
  const board = $("terrain"),
    overlay = $("routes"),
    screen = $("eco"),
    bg = $("terrainArt");
  const map = trailArtwork;
  const names = {
    plant: ["Plants", "النباتات"],
    bee: ["Bee", "النحلة"],
    ant: ["Ant", "النملة"],
    beetle: ["Beetle", "الخنفساء"],
    roller: ["Roller", "الشقراق"],
    lizard: ["Lizard", "السحلية"],
    fox: ["Fox", "الثعلب"],
  };
  const locations = {
    plant: [12, 48],
    bee: [36, 15],
    beetle: [36, 48],
    ant: [36, 81],
    roller: [64, 25],
    lizard: [64, 69],
    fox: [86, 48],
  };
  const sources = [
    [
      "plant",
      "bee",
      [
        "Flowers offer nectar. Tap Plants, then the insect that carries pollen.",
        "تقدّم الأزهار الرحيق. اختاري النباتات ثم الحشرة التي تنقل اللقاح.",
      ],
    ],
    [
      "ant",
      "lizard",
      [
        "Tap the ant, then the small reptile that can eat it.",
        "اختاري النملة ثم الزاحف الصغير الذي يمكن أن يأكلها.",
      ],
    ],
    [
      "beetle",
      "roller",
      [
        "Connect the beetle to two hunters, one at a time.",
        "صِلي الخنفساء بصيّادَين، واحداً تلو الآخر.",
      ],
    ],
    [
      "beetle",
      "lizard",
      [
        "Start at the beetle again. Find its other hunter.",
        "ابدئي بالخنفساء مجدداً. ابحثي عن الصيّاد الآخر.",
      ],
    ],
    [
      "lizard",
      "fox",
      [
        "A hunter can also be prey. Connect the lizard to a mammal that can eat it.",
        "قد يصبح الصيّاد فريسة. صِلي السحلية بحيوان ثديي يمكن أن يأكلها.",
      ],
    ],
  ];
  const initialLinks = [
    ["plant", "ant"],
    ["plant", "beetle"],
  ];
  const zones = [
    {
      x: 20,
      y: 62,
      rx: 12.8,
      ry: 17.5,
      title: ["Wildflowers", "الأزهار"],
      note: [
        "Bees can find nectar here and carry pollen between flowers.",
        "تجد النحلات الرحيق هنا وتنقل اللقاح بين الأزهار.",
      ],
    },
    {
      x: 49,
      y: 34,
      rx: 16,
      ry: 18.5,
      title: ["Rock shade", "ظلّ الصخرة"],
      note: [
        "Shade helps beetles shelter from heat. Rollers and lizards can hunt nearby.",
        "يحمي الظل الخنافس من الحرّ. ويمكن للشقراق والسحلية الصيد في الجوار.",
      ],
    },
    {
      x: 76,
      y: 62,
      rx: 15,
      ry: 20,
      title: ["Acacia seeds", "بذور السمر"],
      note: [
        "Ants can still gather fallen seeds beneath the acacia.",
        "يستطيع النمل جمع البذور المتساقطة تحت شجرة السمر.",
      ],
    },
  ];
  const stages = [
    ["Build the food web", "ابني الشبكة الغذائية"],
    ["Predict the impact", "توقّعي الأثر"],
    ["Reroute the trail", "عدّلي مسار المشي"],
    ["Habitat protected", "الموطن محميّ"],
  ];
  const sequence = [
    ["Food links", "روابط غذائية"],
    ["Hunters", "صيّادان"],
    ["Habitats clear", "مواطن آمنة"],
    ["Habitats clear", "مواطن آمنة"],
  ];
  let stage,
    links,
    selected,
    guess,
    warning,
    hint,
    drag,
    positions,
    portrait,
    w,
    h,
    ready = false;
  const pieces = {},
    pins = [];
  const paused = () => still || modal.open || document.hidden;
  const active = () => !screen.hidden;
  const current = () => sources[links.length - initialLinks.length];
  const finished = () => !current();
  const pt = (x, y) =>
    portrait
      ? [(w * (100 - y)) / 100, (h * x) / 100]
      : [(w * x) / 100, (h * y) / 100];
  const node = id => pt(...locations[id]);
  const place = (el, [x, y]) => {
    el.style.left = x + "px";
    el.style.top = y + "px";
  };
  const hunters = () => links.filter(([a]) => a === "beetle").map(([, b]) => b);
  const path = () => [
    [4, 48],
    ...zones.map((z, i) => [z.x, positions[i]]),
    [96, 48],
  ];
  // Scale a protected ellipse to the unit circle and check the nearest point on
  // each segment, including its endpoints. Identical in both orientations.
  function crosses(a, b, z) {
    const x = (a[0] - z.x) / z.rx,
      y = (a[1] - z.y) / z.ry,
      dx = (b[0] - a[0]) / z.rx,
      dy = (b[1] - a[1]) / z.ry;
    const u = clamp(-(x * dx + y * dy) / (dx * dx + dy * dy), 0, 1);
    return Math.hypot(x + u * dx, y + u * dy) <= 1;
  }
  function impacts() {
    const route = path();
    return zones.map(z =>
      route.slice(1).some((b, i) => crosses(route[i], b, z))
    );
  }
  function avatar(id) {
    const face = document.createElement("canvas");
    face.width = face.height = 248;
    const c = face.getContext("2d");
    const state = { t: 0, since: 0, step: 0, done: false };
    const crop = (img, x, y, size) => {
      c.scale(248 / size, 248 / size);
      c.translate(size / 2 - x, size / 2 - y);
      c.drawImage(img, 0, 0, 1672, 941);
    };
    if (id === "plant") crop(tiles[0], 1240, 596, 707);
    else if (id === "bee") {
      crop(tiles[0], 312, 348, 313);
      drawBee(c, state);
    } else if (id === "ant") {
      const p = trail(0.35, -17);
      crop(tiles[1], p.x, p.y, 96);
      ant(c, 0.35, true, state);
    } else if (id === "beetle") {
      crop(tiles[2], 596, 620, 221);
      drawBeetle(c, state);
    } else {
      const area = {
        roller: [404, 308, 78],
        fox: [927, 561, 77],
        lizard: [1329, 666, 101],
      }[id];
      crop(art, ...area);
      wildlife(c, poseAt(0));
    }
    face.setAttribute("aria-hidden", "true");
    return face;
  }
  function controls() {
    for (const id in locations) {
      const el = (pieces[id] = document.createElement("button"));
      el.className = "organism";
      el.dataset.animal = id;
      el.append(avatar(id), document.createElement("span"));
      $("species").append(el);
      el.onclick = () => choose(id);
    }
    zones.forEach((z, i) => {
      const el = document.createElement("button");
      el.className = "stake";
      el.setAttribute("role", "slider");
      el.setAttribute("aria-valuemin", "18");
      el.setAttribute("aria-valuemax", "82");
      el.dataset.pin = i;
      el.onkeydown = e => {
        const delta = {
          ArrowRight: 1,
          ArrowUp: 1,
          ArrowDown: -1,
          ArrowLeft: -1,
        }[e.key];
        if (!delta && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        updatePin(
          i,
          delta
            ? positions[i] - delta * (e.shiftKey ? 10 : 4)
            : e.key === "Home"
              ? 82
              : 18
        );
      };
      pins.push(el);
      $("stakes").append(el);
    });
  }
  function formatButtons() {
    put("ecoLang", L("عربي", "EN"));
    attr("ecoLang", L("العربية", "English"));
    for (const [id, name, label] of [
      [
        "ecoMotion",
        still ? "resume" : "pause",
        still
          ? ["Resume motion", "استئناف الحركة"]
          : ["Pause motion", "إيقاف الحركة"],
      ],
      ["ecoGuide", "help", ["How to play", "طريقة اللعب"]],
      ["ecoCamp", "home", ["Back to camp", "العودة إلى المخيم"]],
      ["ecoHint", "clue", ["Hint", "تلميح"]],
      ["ecoNotes", "book", ["Journal", "الدفتر"]],
    ]) {
      put(
        id,
        icon(name) +
          (id === "ecoHint" || id === "ecoNotes"
            ? "<span>" + T(label) + "</span>"
            : "")
      );
      attr(id, T(label));
    }
    $("ecoMotion").setAttribute("aria-pressed", String(still));
    put(
      "ecoPlace",
      L("Masfout · Step ", "مصفوت · خطوة ") +
        num(Math.min(3, stage + 1)) +
        " / " +
        num(3)
    );
    put("ecoTitle", T(stages[stage]));
    showJourney(2, stage);
    for (const id in pieces) {
      const el = pieces[id];
      el.lastChild.textContent = T(names[id]);
      el.dir = ar ? "rtl" : "ltr";
    }
    pins.forEach((el, i) => {
      el.textContent = num(i + 1);
      el.setAttribute(
        "aria-label",
        L("Trail marker ", "علامة المسار ") +
          num(i + 1) +
          " · " +
          T(zones[i].title)
      );
    });
    const next = [
      ["Test a change", "اختبري التغيير"],
      ["Check", "تحقّقي"],
      ["Test trail", "اختبري المسار"],
      ["Field report", "تقرير الرحلة"],
    ][stage];
    put("ecoNext", T(next) + icon("arrow"));
  }
  function message() {
    let text, count, max;
    if (stage === 0) {
      count = links.length;
      max = 7;
      text = finished()
        ? [
            "Seven links! Follow the arrows from food to eater. What if the beetles lose their shelter?",
            "سبعة روابط! تتبّعي الأسهم من الغذاء إلى من يأكله. ماذا لو فقدت الخنافس مأواها؟",
          ]
        : current()[2];
    } else if (stage === 1) {
      count = guess.size;
      max = 2;
      text = [
        "A proposed trail crosses the shade. If fewer beetles stay here, which two hunters lose prey directly?",
        "يمرّ مسار مقترح في الظلّ. إذا قلّت الخنافس هنا، فأيّ صيّادَين يفقدان فريسة مباشرةً؟",
      ];
    } else {
      count = impacts().filter(x => !x).length;
      max = 3;
      text =
        stage === 3
          ? [
              "All three places are clear. The beetle keeps its shelter and both hunters keep a food source.",
              "المواطن الثلاثة آمنة. بقي مأوى الخنفساء ومصدر غذاء لكلٍّ من الصيّادَين.",
            ]
          : count === 3
            ? [
                "All clear! Test your route from camp to the flag.",
                "المواطن آمنة! اختبري المسار من المخيم إلى العَلَم.",
              ]
            : [
                "Keep walkers outside all three rings. Drag the numbered markers or tap clear sand along their guides.",
                "أبقي مسار المشاة خارج الدوائر الثلاث. اسحبي العلامات المرقّمة أو اضغطي على الرمل على امتداد خطوطها.",
              ];
    }
    if (hint) {
      if (stage === 0) {
        const source = current()[0],
          target = sources.find(([a, b]) => a === source && !linked(a, b))[1];
        text = [
          selected
            ? "Choose the highlighted " + names[target][0].toLowerCase() + "."
            : "Start at " +
              names[source][0].toLowerCase() +
              ". Then choose " +
              names[target][0].toLowerCase() +
              ".",
          selected
            ? "اختاري " + names[target][1] + " المضيئة."
            : "ابدئي باختيار " +
              names[source][1] +
              " ثم اختاري " +
              names[target][1] +
              ".",
        ];
      } else if (stage === 1)
        text = [
          "Follow the two arrows out of the beetle. Tap each animal at the other end.",
          "اتبعي السهمين الخارجين من الخنفساء. اختاري الحيوان عند نهاية كل سهم.",
        ];
      else
        text = portrait
          ? [
              "Move 1 and 3 far right and 2 far left. Check the lines between them.",
              "حرّكي ١ و٣ إلى أقصى اليمين و٢ إلى أقصى اليسار. راقبي الخطوط بينها.",
            ]
          : [
              "Move 1 and 3 near the top and 2 near the bottom. Check the lines between them.",
              "حرّكي ١ و٣ نحو الأعلى و٢ نحو الأسفل. راقبي الخطوط بينها.",
            ];
    }
    if (stage === 0 && selected && !hint) {
      text = {
        plant: [
          "Which insect carries pollen between flowers?",
          "أيّ حشرة تنقل اللقاح بين الأزهار؟",
        ],
        ant: [
          "Which reptile can eat this ant?",
          "أيّ زاحف يمكنه أن يأكل هذه النملة؟",
        ],
        beetle: [
          "Choose a hunter that eats beetles.",
          "اختاري صيّاداً يأكل الخنافس.",
        ],
        lizard: [
          "Which mammal can hunt the lizard?",
          "أيّ حيوان ثديي يمكنه صيد السحلية؟",
        ],
      }[selected];
    }
    const status = warning || text;
    put(
      "ecoCount",
      T(sequence[stage]) +
        " · " +
        num(count) +
        " / " +
        num(max) +
        (stage === 0 && selected ? " · " + T(names[selected]) + " ✓" : "")
    );
    $("ecoTask").textContent = T(status);
    $("ecoTask").classList.toggle("caution", !!warning);
    $("ecoNext").hidden = stage === 0 && !finished();
    $("ecoNext").disabled = stage === 1 && guess.size !== 2;
    $("ecoHint").hidden = stage === 3 || (stage === 0 && finished());
  }
  const linked = (a, b) => links.some(([s, t]) => a === s && b === t);
  function choose(id) {
    if (!active() || stage > 1 || modal.open) return;
    warning = null;
    hint = false;
    if (stage === 0 && !finished()) {
      const source = current()[0];
      if (id === source) selected = selected ? null : id;
      else if (!selected)
        warning = [
          "Tap the gold food source first. Then tap the animal that eats it.",
          "اختاري مصدر الغذاء الذهبي أولاً، ثم الحيوان الذي يأكله.",
        ];
      else if (linked(source, id))
        warning = [
          "That link is already on the map. Try another animal.",
          "هذا الرابط موجود. جرّبي حيواناً آخر.",
        ];
      else if (sources.some(([s, t]) => s === source && t === id)) {
        links.push([source, id]);
        selected = null;
      } else
        warning = [
          "Try again. Follow the clue or open the journal for field evidence.",
          "حاولي مجدداً. اتبعي التلميح أو افتحي الدفتر لمراجعة الملاحظات.",
        ];
    } else if (stage === 1) {
      if (guess.has(id)) guess.delete(id);
      else if (guess.size < 2) guess.add(id);
      else
        warning = [
          "Tap one of your choices again to replace it.",
          "اضغطي على أحد اختيارَيك مجدداً لتغييره.",
        ];
    }
    render();
  }
  function updatePin(i, n) {
    if (stage !== 2) return;
    positions[i] = clamp(Math.round(n), 18, 82);
    hint = false;
    warning = null;
    redraw();
    message();
  }
  function advance() {
    if (!active() || modal.open) return;
    if (stage === 0 && !finished()) return;
    if (stage === 1 && !hunters().every(key => guess.has(key))) {
      guess.clear();
      warning = [
        "Trace only the arrows going directly from beetle to hunter. Choose two and try again.",
        "تتبّعي فقط السهمين من الخنفساء إلى الصيّادَين مباشرةً. اختاري اثنين وحاولي مجدداً.",
      ];
      hint = false;
      render();
      return;
    }
    if (stage === 2 && impacts().some(Boolean)) {
      const obstacles = zones
        .filter((z, i) => impacts()[i])
        .map(z => T(z.title))
        .join(L(", ", "، "));
      warning = [
        "Still crossing " +
          obstacles +
          ". Check the whole line between markers.",
        "ما زال المسار يمرّ عبر " + obstacles + ". افحصي الخط بين العلامات.",
      ];
      hint = false;
      render();
      return;
    }
    if (stage === 3) return report();
    if (stage === 1) {
      warning = null;
      hint = false;
      render();
      return explainImpact();
    }
    stage++;
    warning = null;
    selected = null;
    hint = false;
    drag = null;
    render();
    if (stage === 2) pins[0].focus({ preventScroll: true });
    if (stage === 1) pieces.beetle.focus({ preventScroll: true });
  }
  function explainImpact() {
    info(
      "impact",
      L("Both hunters identified", "تعرّفتِ على الصيّادَين"),
      L("One beetle, two hunters", "خنفساء وصيّادان"),
      '<div id="impactChain"></div><p>' +
        L(
          "The roller and lizard both eat beetles. The lizard can also eat ants. The fox is one step further away because it hunts the lizard.",
          "يتغذّى الشقراق والسحلية على الخنافس. وتأكل السحلية النمل أيضاً. أمّا الثعلب فيتأثّر بصورة غير مباشرة لأنّه يصطاد السحلية."
        ) +
        "</p><p>" +
        L(
          "Reroute the proposed trail around the shaded ledge, flowers and acacia.",
          "أبعدي المسار المقترح عن ظلّ الصخرة والأزهار وشجرة السمر."
        ) +
        "</p>",
      [
        [
          L("Plan my trail", "تخطيط مساري"),
          () => {
            dismiss();
            stage = 2;
            render();
            pins[0].focus({ preventScroll: true });
          },
          true,
        ],
      ]
    );
    for (const id of ["roller", "beetle", "lizard"]) {
      const f = document.createElement("div");
      f.append(avatar(id), T(names[id]));
      $("impactChain").append(f);
    }
  }
  function foodLines() {
    let svg = "";
    const source = stage === 0 && current()?.[0];
    for (const id in pieces) {
      const el = pieces[id];
      place(el, node(id));
      const picked = stage === 1 ? guess.has(id) : id === selected;
      el.classList.toggle("origin", source === id);
      el.classList.toggle("chosen", picked);
      el.classList.toggle("loss", stage === 1 && id === "beetle");
      el.classList.toggle(
        "suggest",
        !!hint &&
          (stage === 1
            ? hunters().includes(id)
            : selected &&
              sources.some(
                ([s, t]) => s === selected && id === t && !linked(s, t)
              ))
      );
      el.setAttribute("aria-pressed", String(picked));
      el.disabled = stage === 0 && finished();
    }
    for (const [a, b] of links) {
      const [x, y] = node(a),
        [ex, ey] = node(b),
        dx = ex - x,
        dy = ey - y;
      const d = "M" + x + "," + y + " L" + ex + "," + ey;
      const risk = stage === 1 && a === "beetle";
      const color = risk ? "#ff956b" : "#ffe1a2";
      const middle = portrait ? 0.572 : 0.54;
      const turn = (Math.atan2(dy, dx) * 180) / Math.PI;
      svg +=
        '<g><path d="' +
        d +
        '" stroke="#112728d6" stroke-width="9"/><path d="' +
        d +
        '" stroke="' +
        color +
        '" stroke-width="3"/>';
      svg +=
        '<path class="flow" d="' +
        d +
        '" stroke="#fffdea" stroke-width="4" stroke-dasharray="2 36"/>';
      svg +=
        '<g transform="translate(' +
        (x + dx * middle) +
        " " +
        (y + dy * middle) +
        ") rotate(" +
        turn +
        ')"><path d="M-6 -7L5 0 -6 7" stroke="#132627" stroke-width="8"/><path d="M-6 -7L5 0 -6 7" stroke="' +
        color +
        '" stroke-width="4"/></g></g>';
    }
    if (drag?.source && drag.move)
      svg +=
        '<path d="M' +
        node(drag.source) +
        "L" +
        drag.point +
        '" stroke="#ffcb68" stroke-width="5" stroke-dasharray="6 7"/>';
    return svg;
  }
  function trailLines() {
    let labels = "";
    const hit = impacts(),
      points = path().map(v => pt(...v));
    const size = clamp(Math.min(w, h) * 0.045, 12, 23),
      line = clamp(size * 0.42, 5, 9);
    let svg = "";
    zones.forEach((z, i) => {
      const [cx, cy] = pt(z.x, z.y),
        rx = (w * (portrait ? z.ry : z.rx)) / 100,
        ry = (h * (portrait ? z.rx : z.ry)) / 100;
      const tint = hit[i] ? "#ff8053" : "#6bf1cb";
      svg +=
        '<ellipse cx="' +
        cx +
        '" cy="' +
        cy +
        '" rx="' +
        rx +
        '" ry="' +
        ry +
        '" stroke="#21201c99" stroke-width="6" fill="' +
        tint +
        '26"/><ellipse cx="' +
        cx +
        '" cy="' +
        cy +
        '" rx="' +
        rx +
        '" ry="' +
        ry +
        '" stroke="' +
        tint +
        '" stroke-width="3" stroke-dasharray="8 5"/>';
      const [sx, sy] = portrait
        ? [w * (i === 1 ? 0.81 : 0.19), cy + (i === 2 ? 1 : -1) * h * 0.113]
        : [cx + w * (i === 2 ? 0.103 : -0.101), h * (i === 1 ? 0.1 : 0.89)];
      const font = clamp(Math.min(w, h) * 0.04, 11, 17);
      const wide = Math.max(82, font * 6.95);
      labels +=
        '<g transform="translate(' +
        sx +
        " " +
        sy +
        ')"><rect x="' +
        -wide / 2 +
        '" y="-14" width="' +
        wide +
        '" height="28" rx="13" fill="#0a2527ed" stroke="' +
        tint +
        '" stroke-width="1.4"/><text text-anchor="middle" y="5" fill="#fff8e7" stroke="none" font-size="' +
        font +
        '" font-weight="bold">' +
        (hit[i] ? "× " : "✓ ") +
        T(z.title) +
        "</text></g>";
      if (stage === 2)
        svg +=
          '<path d="M' +
          pt(z.x, 18) +
          "L" +
          pt(z.x, 82) +
          '" stroke="#fff6d4" stroke-width="2.5" stroke-dasharray="3 6" style="filter:drop-shadow(0 1px 1px #222)"/>';
      const pin = pins[i];
      place(pin, points[i + 1]);
      pin.classList.toggle("safe", !hit[i]);
      pin.setAttribute(
        "aria-orientation",
        portrait ? "horizontal" : "vertical"
      );
      pin.setAttribute("aria-valuenow", 100 - positions[i]);
      pin.setAttribute(
        "aria-valuetext",
        num(100 - positions[i]) +
          " · " +
          (hit[i] ? L("Crossing habitat", "داخل الموطن") : L("Clear", "آمن"))
      );
    });
    const d = "M" + points.join("L");
    svg +=
      '<path d="' +
      d +
      '" stroke="#1a2a25ed" stroke-width="' +
      (line + 6) +
      '"/><path d="' +
      d +
      '" stroke="' +
      (hit.some(Boolean) ? "#ffc45e" : "#51eac0") +
      '" stroke-width="' +
      line +
      '"/>';
    svg +=
      '<path class="flow" d="' +
      d +
      '" stroke="#fff" stroke-width="3" stroke-dasharray="3 16"/>';
    for (const i of [0, 4]) {
      const [x, y] = points[i];
      svg +=
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") scale(" +
        size / 19 +
        ')"><circle r="18" stroke="#ffe199" stroke-width="2" fill="#122d2b"/><path stroke="#ffe199" stroke-width="2" d="' +
        (i ? "M-5 10V-10L8 -5 -5 0" : "M-10 7L0 -8 10 7ZM-3 7L0 1 3 7") +
        '"/></g>';
    }
    return svg + labels;
  }
  function redraw() {
    overlay.innerHTML = stage < 2 ? foodLines() : trailLines();
  }
  function layout() {
    if (!active()) return;
    w = board.clientWidth;
    h = board.clientHeight;
    if (!w || !h) return;
    portrait = h > w;
    overlay.setAttribute("viewBox", "0 0 " + w + " " + h);
    board.style.setProperty(
      "--face",
      clamp(Math.min(w * 0.215, h * (portrait ? 0.162 : 0.202)), 38, 134) + "px"
    );
    bg.style.width = (portrait && stage >= 2 ? h : w) + "px";
    bg.style.height = (portrait && stage >= 2 ? w : h) + "px";
    bg.style.transform =
      "translate(-50%,-50%) rotate(" +
      (portrait && stage >= 2 ? 90 : 0) +
      "deg)";
    redraw();
  }
  function render() {
    screen.dataset.stage = stage;
    $("species").hidden = stage >= 2;
    $("stakes").hidden = stage !== 2;
    if (bg.firstChild !== (stage < 2 ? art : map))
      bg.replaceChildren(stage < 2 ? art : map);
    screen.classList.toggle("frozen", paused());
    formatButtons();
    message();
    layout();
  }
  function local(e) {
    const r = board.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  function movePin(i, [x, y]) {
    updatePin(i, portrait ? 100 - (x * 100) / w : (y * 100) / h);
  }
  board.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || modal.open) return;
    const [x, y] = local(e);
    if (stage === 2) {
      const u = portrait ? y / h : x / w;
      const i = zones.reduce(
        (j, z, k) =>
          Math.abs(z.x - u * 100) < Math.abs(zones[j].x - u * 100) ? k : j,
        0
      );
      if (Math.abs(zones[i].x - u * 100) > 14) return;
      e.preventDefault();
      drag = { i, id: e.pointerId };
      board.setPointerCapture(e.pointerId);
      pins[i].focus({ preventScroll: true });
      if (!e.target.closest(".stake")) movePin(i, [x, y]);
    } else if (stage === 0 && !finished()) {
      const el = e.target.closest(".organism");
      if (el && el.dataset.animal === current()[0]) {
        drag = {
          source: current()[0],
          point: [x, y],
          id: e.pointerId,
          move: false,
        };
        el.setPointerCapture(e.pointerId);
      }
    }
  };
  board.onpointermove = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const p = local(e);
    if (!drag.source) return movePin(drag.i, p);
    if (Math.hypot(p[0] - drag.point[0], p[1] - drag.point[1]) > 6)
      drag.move = true;
    if (drag.move) {
      drag.point = p;
      redraw();
    }
  };
  board.onpointerup = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const stop = drag;
    drag = null;
    if (!stop.move) return;
    const target = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest(".organism");
    const eat = target?.dataset.animal;
    board.addEventListener("click", cancelDragClick, true);
    setTimeout(
      () => board.removeEventListener("click", cancelDragClick, true),
      0
    );
    selected = stop.source;
    if (eat && eat !== selected) choose(eat);
    else render();
  };
  function cancelDragClick(e) {
    e.stopPropagation();
  }
  board.onpointercancel = board.onlostpointercapture = () => {
    if (drag) {
      drag = null;
      redraw();
    }
  };
  function info(...args) {
    screen.classList.add("frozen");
    drag = null;
    card(...args);
  }
  function notebook() {
    const evidence = [
      [
        "Plants provide nectar for bees, seeds for ants and dead leaves for some beetles. Two arrows are already drawn.",
        "توفّر النباتات رحيقاً للنحل وبذوراً للنمل وأوراقاً ميتة تتغذّى عليها بعض الخنافس. رُسم سهمان مسبقاً.",
      ],
      [
        "A roller watches for beetles from its perch. Rock lizards can eat both ants and beetles. Foxes sometimes hunt lizards.",
        "يراقب الشقراق الخنافس من غصنه. تأكل السحالي الصخرية النمل والخنافس، وتصطاد الثعالب السحالي أحياناً.",
      ],
      [
        "A lizard can warm up on a sunny stone. Beetles can shelter from heat beneath it. A trail can disturb this refuge.",
        "تتدفّأ السحلية فوق صخرة مشمسة وتحتمي الخنافس من الحرّ تحتها. قد يزعج الممرّ هذا المأوى.",
      ],
    ];
    info(
      "evidence",
      L("Noora’s field journal", "دفتر نورة"),
      L("Clues from Masfout", "أدلّة من مصفوت"),
      evidence
        .map(
          (v, i) =>
            '<div class="record"><img alt="" src="' +
            tiles[i].src +
            '"><small>' +
            T(v) +
            "</small></div>"
        )
        .join("") +
        "<p>" +
        L(
          "This model shows a few possible feeding links. Animals can have other foods too.",
          "يعرض النموذج بعض العلاقات الغذائية الممكنة. وقد تتغذّى الحيوانات على أطعمة أخرى."
        ) +
        "</p>",
      [[L("Resume", "متابعة"), dismiss, true]]
    );
  }
  function guide() {
    info(
      "ecoGuide",
      L("Noora’s mission", "مهمة نورة"),
      L("Balance the ecosystem", "توازن النظام البيئي"),
      "<p>" +
        L(
          "Plan a walking trail that protects food and shelter for wildlife. This is a fictional model of Masfout.",
          "خطّطي لمسار مشي يحمي غذاء الحيوانات ومأواها في نموذج تخيّلي لمصفوت."
        ) +
        "</p><p>" +
        L(
          "Tap the gold food source and then its eater, or drag from one to the other. Predict who could lose prey. Then tap or drag each trail marker away from the habitat rings.",
          "اضغطي على الغذاء الذهبي ثم الحيوان الذي يأكله أو اسحبي من أحدهما إلى الآخر. توقّعي من قد يفقد فريسة. ثم حرّكي علامات المسار بالضغط أو السحب لتجنّب دوائر الموائل."
        ) +
        "</p><p>" +
        L(
          "Use Tab and Enter to choose. Move markers with the arrow keys. H gives a hint and P pauses motion.",
          "استخدمي Tab وEnter للاختيار والأسهم لتحريك العلامات. اضغطي H لتلميح وP لإيقاف الحركة."
        ) +
        "</p>",
      [[L("Continue", "متابعة"), dismiss, true]]
    );
  }
  // The report is a snapshot of this visit. A direct play earns a trail result
  // without claiming any camera or lens work the visitor skipped.
  function report() {
    const full = finishedLens && photos.size === 3;
    info(
      "fieldReport",
      L("Ajman  /  Masfout", "عجمان  /  مصفوت"),
      full
        ? L("Mountain ranger", "حارسة الجبل")
        : L("Trail protected", "مسار آمن"),
      '<div class="summaryMap"><canvas id="summaryArt" width="1002" height="564"></canvas><b>' +
        icon("crest") +
        L("Ranger Noora", "الحارسة نورة") +
        "</b></div>" +
        '<div id="medals"><strong>' +
        num(7) +
        " " +
        L("food links", "روابط غذائية") +
        "</strong><strong>" +
        num(3) +
        " " +
        L("habitats clear", "مواطن آمنة") +
        "</strong></div>" +
        "<p>" +
        L(
          "Your route keeps visitors away from the beetles’ shelter. Both the roller and the lizard can still hunt beetles here.",
          "أبعد مسارك الزوّار عن مأوى الخنافس، فبإمكان الشقراق والسحلية مواصلة صيدها هنا."
        ) +
        "</p>" +
        (full
          ? '<div id="album"></div><div class="label">' +
            L(
              "3 photos · 3 lens studies · 1 trail plan",
              "٣ صور · ٣ دراسات بالعدسة · مخطّط مسار واحد"
            ) +
            "</div>"
          : "") +
        '<div id="findings">' +
        zones
          .map(
            (z, i) =>
              "<details><summary>" +
              T(z.title) +
              "</summary><p>" +
              T(z.note) +
              "</p></details>"
          )
          .join("") +
        "</div>",
      [
        [L("Save field card", "حفظ بطاقة الرحلة"), saveCard, true],
        [L("Next visitor", "الزائر التالي"), nextVisitor],
        [
          L("Try another route", "جرّبي مساراً آخر"),
          () => {
            dismiss();
            stage = 2;
            positions = [62, 34, 62];
            render();
            pins[0].focus({ preventScroll: true });
          },
        ],
        [L("Review my route", "مراجعة مساري"), dismiss],
      ]
    );
    const recap = document.createElement("section");
    recap.className = "recap";
    const body = $("content");
    const explanation = body.querySelector("p");
    recap.append(explanation, $("findings"), body.querySelector(".choices"));
    body.append(recap);
    if (full)
      for (const [id, photo] of photos) {
        photo.setAttribute("aria-label", T(subjects[id].name));
        $("album").append(photo);
      }
    const out = $("summaryArt"),
      c = out.getContext("2d");
    out.setAttribute(
      "aria-label",
      L(
        "Your route avoids the flowers, shaded ledge and acacia.",
        "يتجنّب مسارك الأزهار وظلّ الصخرة وشجرة السمر."
      )
    );
    c.drawImage(map, 0, 0, out.width, out.height);
    c.lineJoin = c.lineCap = "round";
    const pts = path().map(([x, y]) => [
      (x * out.width) / 100,
      (y * out.height) / 100,
    ]);
    c.beginPath();
    pts.forEach(([x, y]) => c.lineTo(x, y));
    c.strokeStyle = "#0d3029";
    c.lineWidth = 15;
    c.stroke();
    c.strokeStyle = "#78ffce";
    c.lineWidth = 7;
    c.stroke();
    for (const [x, y] of pts) {
      c.beginPath();
      c.arc(x, y, 13, 0, TAU);
      c.fillStyle = "#ffe2a3";
      c.fill();
      c.strokeStyle = "#103532";
      c.lineWidth = 5;
      c.stroke();
    }
  }
  // Draw the exact route and, on full visits, the student's own photos.
  function saveCard() {
    const full = finishedLens && photos.size === 3;
    const page = document.createElement("canvas");
    page.width = 1200;
    page.height = full ? 1500 : 1170;
    const c = page.getContext("2d");
    c.direction = ar ? "rtl" : "ltr";
    const ink = "#092929",
      paper = "#fcf2db",
      gold = "#ffd48a";
    function label(
      str,
      x,
      y,
      px,
      color,
      bold = true,
      align = "center",
      max = 1080
    ) {
      c.fillStyle = color;
      c.textAlign = align;
      c.font = (bold ? "700 " : "400 ") + px + "px DM, Ar, sans-serif";
      c.fillText(str, x, y, max);
    }
    function picture(img, x, y, width, height, r) {
      c.save();
      c.beginPath();
      c.roundRect(x, y, width, height, r);
      c.clip();
      const k = Math.max(width / img.width, height / img.height);
      c.drawImage(
        img,
        x + (width - img.width * k) / 2,
        y + (height - img.height * k) / 2,
        img.width * k,
        img.height * k
      );
      c.restore();
    }
    c.fillStyle = ink;
    c.fillRect(0, 0, page.width, page.height);
    c.drawImage(art, 0, 0, 1672, 515, 0, 0, 1200, 370);
    const g = c.createLinearGradient(0, 0, 0, 370);
    g.addColorStop(0, "#0a232733");
    g.addColorStop(0.52, "#092929ba");
    g.addColorStop(1, ink);
    c.fillStyle = g;
    c.fillRect(0, 0, 1200, 371);
    c.save();
    c.translate(600, 99);
    c.strokeStyle = gold;
    c.fillStyle = ink;
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 64, 0, TAU);
    c.fill();
    c.stroke();
    c.scale(3.75, 3.75);
    c.translate(-12, -12);
    c.lineWidth = 1.3;
    c.stroke(new Path2D(paths.crest));
    c.restore();
    label(
      L(
        "AJMAN    /    MASFOUT    ·    FIELD JOURNAL",
        "عجمان    /    مصفوت    ·    دفتر الملاحظات"
      ),
      600,
      218,
      30,
      gold
    );
    label(
      full
        ? L("Mountain ranger", "حارسة الجبل")
        : L("My wildlife trail", "مساري لحماية الحياة البرية"),
      600,
      307,
      76,
      paper
    );
    picture($("summaryArt"), 64, 355, 1072, 604, 33);
    const features = [
      L("7 food links", "٧ روابط غذائية"),
      L("3 habitats clear", "٣ مواطن آمنة"),
      L("1 trail plan", "مخطّط مسار واحد"),
    ];
    const xpos = i => (ar ? 964 - 364 * i : 236 + 364 * i);
    features.forEach((txt, i) =>
      label(txt, xpos(i), 1024, 34, gold, true, "center", 325)
    );
    if (full) {
      for (const [i, pic] of photos) {
        picture(pic, xpos(i) - 171, 1080, 342, 205, 17);
        label(
          T(subjects[i].name),
          xpos(i),
          1336,
          31,
          paper,
          true,
          "center",
          324
        );
      }
      label(
        L(
          "Hand lens    ·    Pollination    /    Seed gathering    /    Shelter",
          "العدسة المكبّرة    ·    التلقيح    /    جمع البذور    /    المأوى"
        ),
        600,
        1400,
        29,
        gold
      );
    }
    label(
      L(
        "The Hidden World     •     Tomorrow’s Earth Expo",
        "العالم الخفي     •     معرض أرض الغد"
      ),
      600,
      page.height - 40,
      27,
      paper,
      false
    );
    const a = document.createElement("a");
    a.download = full ? "Masfout-Ranger.png" : "Masfout-Trail.png";
    a.href = page.toDataURL("image/png");
    a.click();
  }
  function nextVisitor() {
    still = motionPref.matches;
    ar = false;
    home();
    sync();
    window.scrollTo(0, 0);
    $("content").replaceChildren();
    guess.clear();
    links = [];
    positions = [];
    stage = 0;
    overlay.replaceChildren();
  }
  function play() {
    if (!ready)
      return info(
        "load",
        L("Masfout", "مصفوت"),
        L("Map unavailable", "الخريطة غير متاحة"),
        "<p>" +
          L(
            "Check your connection. Reloading clears your journal.",
            "تحقّقي من الاتصال. إعادة التحميل تمسح دفتر الملاحظات."
          ) +
          "</p>",
        [
          [L("Go back", "رجوع"), dismiss, true],
          [L("Reload", "إعادة التحميل"), () => location.reload()],
        ]
      );
    cancel();
    resetInput();
    cancelAnimationFrame(loopId);
    loopId = 0;
    playing = false;
    stopLens();
    modal.close();
    $("home").hidden = true;
    $("field").hidden = true;
    stage = 0;
    links = initialLinks.slice();
    guess = new Set();
    selected = drag = warning = null;
    hint = false;
    positions = [62, 34, 62];
    screen.hidden = false;
    window.scrollTo(0, 0);
    render();
    pieces.plant.focus({ preventScroll: true });
  }
  $("balance").onclick = play;
  $("ecoLang").onclick = () => {
    ar = !ar;
    sync();
    render();
  };
  $("ecoGuide").onclick = guide;
  $("ecoMotion").onclick = () => {
    still = !still;
    motionLabel();
    render();
  };
  $("ecoCamp").onclick = () => {
    $("exit").click();
    screen.classList.add("frozen");
  };
  $("ecoNotes").onclick = notebook;
  $("ecoNext").onclick = advance;
  $("ecoHint").onclick = () => {
    if (!$("ecoHint").hidden) {
      hint = !hint;
      warning = null;
      render();
    }
  };
  document.addEventListener("keydown", e => {
    if (
      !active() ||
      modal.open ||
      e.repeat ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey
    )
      return;
    if (e.key === "Escape") {
      e.preventDefault();
      guide();
    }
    if (e.key.toLowerCase() === "p") $("ecoMotion").click();
    if (e.key.toLowerCase() === "h") $("ecoHint").click();
  });
  const refresh = () => {
    if (active()) render();
  };
  motionPref.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
  modal.addEventListener("close", refresh);
  new ResizeObserver(layout).observe(board);
  Promise.all([map, art, rig, ...tiles].map(img => img.decode()))
    .then(() => {
      controls();
      ready = true;
    })
    .catch(() => {
      ready = false;
    })
    .finally(() => {
      $("balance").disabled = false;
    });
  return play;
})();
