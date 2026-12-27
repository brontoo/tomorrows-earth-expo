// The order agrees with the six chutes. Isolation is a separate route, never a process station.
export const stations = [
  {
    title: ["Plastic spinner", "آلة غزل البلاستيك"],
    product: ["Polyester fabric", "قماش بوليستر"],
    input: 0,
    color: "#78cdec",
    lesson: [
      "Specialised PET plants can shred and wash bottles, then turn the clean material into fibres for fabric.",
      "يمكن لمصانع تدوير PET المتخصصة فرم القوارير وغسلها ثم تحويل المادة النظيفة إلى ألياف لصنع القماش.",
    ],
    steps: [
      {
        kind: "pick",
        label: ["Check", "افحصي"],
        ask: [
          "Remove the bottle with food residue. Keep the clean PET bottle.",
          "أزيلي القارورة التي عليها بقايا طعام واتركي قارورة PET النظيفة.",
        ],
        options: [
          ["dirty", ["Food-soiled bottle", "قارورة عليها بقايا طعام"]],
          ["clean", ["Clean bottle", "قارورة نظيفة"]],
        ],
        answer: "dirty",
        retry: [
          "Keep the clean bottle. Food residue can contaminate the batch.",
          "اتركي القارورة النظيفة. قد تلوّث بقايا الطعام الدفعة.",
        ],
      },
      {
        kind: "motor",
        label: ["Shred & wash", "افرمي واغسلي"],
        ask: [
          "Run the motor to shred the bottle, wash the flakes and spin fibres.",
          "شغّلي المحرّك لفرم القارورة وغسل الرقائق وغزل الألياف.",
        ],
        control: ["Hold to run motor", "اضغطي باستمرار لتشغيل المحرّك"],
        alt: ["Tap to run motor", "اضغطي مرة لتشغيل المحرّك"],
        motion: 2.8,
      },
      {
        kind: "tap",
        label: ["Weave", "انسجي"],
        ask: [
          "The fibres are ready. Start the loom to weave the fabric.",
          "الألياف جاهزة. شغّلي النول لنسج القماش.",
        ],
        control: ["Start the loom", "شغّلي النول"],
        motion: 1.3,
      },
    ],
  },
  {
    title: ["Paper mill", "مصنع الورق"],
    product: ["New sheet of paper", "ورقة جديدة"],
    input: 14,
    color: "#efc17d",
    lesson: [
      "Water helps separate the old paper into fibres. The new sheet is drained, pressed and dried.",
      "يساعد الماء على تفكيك الورق القديم إلى ألياف. تُصفّى الورقة الجديدة ثم تُضغط وتُجفّف.",
    ],
    steps: [
      {
        kind: "tap",
        label: ["Soak", "انقعي"],
        ask: [
          "Add water so the pieces of paper soften.",
          "أضيفي الماء لتليين قطع الورق.",
        ],
        control: ["Open water valve", "افتحي صمام الماء"],
        motion: 0.95,
      },
      {
        kind: "repeat",
        label: ["Mix", "اخلطي"],
        ask: [
          "Turn the paddle twice to make a soft mixture of fibres called pulp.",
          "أديري المجداف مرتين لصنع خليط لين من الألياف يُسمّى عجينة الورق.",
        ],
        control: ["Turn the paddle", "أديري المجداف"],
        repeats: 2,
        motion: 0.48,
      },
      {
        kind: "tap",
        label: ["Press & dry", "اضغطي وجفّفي"],
        ask: [
          "Spread the pulp onto the screen, then press out the water and dry the sheet.",
          "افرشي العجينة على الشبكة، ثم اضغطيها لإخراج الماء وجفّفي الورقة.",
        ],
        control: ["Lower the screen and press", "أنزلي الشبكة واضغطي"],
        motion: 1.35,
      },
    ],
  },
  {
    title: ["Aluminium rolling line", "خط درفلة الألمنيوم"],
    product: ["New aluminium can", "علبة ألمنيوم جديدة"],
    input: 2,
    color: "#c7d6ec",
    lesson: [
      "A magnet pulls steel away, not aluminium. Recovered aluminium can be melted, rolled into sheet and formed into new cans.",
      "يجذب المغناطيس الفولاذ ولا يجذب الألمنيوم. يُصهر الألمنيوم المسترد ويُدرْفل إلى صفائح تُشكَّل منها علب جديدة.",
    ],
    steps: [
      {
        kind: "pick",
        label: ["Separate", "افرزي"],
        ask: [
          "The aluminium can and a steel sample are on the belt. Which will the magnet pull away?",
          "على الناقل علبة ألمنيوم وعينة فولاذ. أيّهما سيجذبه المغناطيس؟",
        ],
        options: [
          ["steel", ["Steel sample", "عينة الفولاذ"]],
          ["can", ["Aluminium can", "علبة الألمنيوم"]],
        ],
        answer: "steel",
        retry: [
          "The magnet doesn't pull the aluminium can. Use it to lift out the steel.",
          "لا يجذب المغناطيس علبة الألمنيوم. استخدميه لرفع الفولاذ.",
        ],
        motion: 0.94,
      },
      {
        kind: "tap",
        label: ["Melt", "اصهري"],
        ask: [
          "Only aluminium remains. Use the virtual furnace to melt it, then cast it into a slab.",
          "لم يبقَ سوى الألمنيوم. استخدمي الفرن الافتراضي لصهره ثم صبّيه على شكل لوح.",
        ],
        control: ["Melt and cast", "اصهري وصُبّي"],
        motion: 1.15,
      },
      {
        kind: "range",
        label: ["Roll & form", "ادرْفلي وشكّلي"],
        ask: [
          "Move the roller all the way across to flatten the slab into sheet. Then form the can.",
          "حرّكي الأسطوانة حتى النهاية لفرد اللوح إلى صفيحة، ثم شكّلي العلبة.",
        ],
        control: ["Roller position", "موضع الأسطوانة"],
        alt: ["Move roller", "حرّكي الأسطوانة"],
        finish: ["Form the can", "شكّلي العلبة"],
        max: 3,
        motion: 1.15,
      },
    ],
  },
  {
    title: ["Glass moulding line", "خط تشكيل الزجاج"],
    product: ["New glass jar", "مرطبان زجاجي جديد"],
    input: 3,
    color: "#74dbc1",
    lesson: [
      "At a glass plant, clean container glass is crushed into small pieces, melted and shaped into new jars.",
      "في مصنع الزجاج، يُكسَر زجاج العبوات النظيف إلى قطع صغيرة ثم يُصهر ويُشكَّل في مرطبانات جديدة.",
    ],
    steps: [
      {
        kind: "pick",
        label: ["Screen", "نقّي"],
        ask: [
          "Keep the glass bottle. What must be screened out before melting?",
          "اتركي الزجاجة. ما الذي يجب استبعاده قبل الصهر؟",
        ],
        options: [
          ["bottle", ["Glass bottle", "زجاجة"]],
          ["ceramic", ["Ceramic chip", "قطعة خزف"]],
        ],
        answer: "ceramic",
        retry: [
          "The glass bottle belongs here. Ceramic can leave hard bits in new glass.",
          "مكان الزجاجة هنا. قد يترك الخزف قطعاً صلبة في الزجاج الجديد.",
        ],
      },
      {
        kind: "tap",
        label: ["Crush & melt", "كسّري واصهري"],
        ask: [
          "Close the guard. The virtual line crushes the glass into small pieces, then melts them.",
          "أغلقي حاجز الأمان. يكسّر الخط الافتراضي الزجاج إلى قطع صغيرة ثم يصهرها.",
        ],
        control: ["Close guard and start", "أغلقي الحاجز وشغّلي الخط"],
        motion: 1.65,
      },
      {
        kind: "tap",
        label: ["Mould & cool", "شكّلي وبرّدي"],
        ask: [
          "Close the jar mould around the hot glass. Open it after the jar cools.",
          "أغلقي قالب المرطبان حول الزجاج الساخن. سنفتحه بعد أن يبرد المرطبان.",
        ],
        control: ["Close the jar mould", "أغلقي قالب المرطبان"],
        motion: 1.7,
      },
    ],
  },
  {
    title: ["Compost garden", "حديقة التسميد"],
    product: ["Compost for plants", "سماد عضوي للنباتات"],
    input: 4,
    color: "#b2da79",
    lesson: [
      "Microbes break down food scraps and dry leaves with air and moisture. Finished compost feeds the soil.",
      "تحلّل الكائنات الدقيقة بقايا الطعام والأوراق الجافة بوجود الهواء والرطوبة. ويغذّي السماد العضوي التربة.",
    ],
    steps: [
      {
        kind: "pick",
        label: ["Balance", "وازني"],
        ask: [
          "What should you mix with the banana peel: dry leaves or plastic wrap?",
          "ماذا تخلطين مع قشرة الموز: أوراقاً جافة أم غلافاً بلاستيكياً؟",
        ],
        options: [
          ["wrap", ["Plastic wrap", "غلاف بلاستيكي"]],
          ["leaves", ["Dry leaves", "أوراق جافة"]],
        ],
        answer: "leaves",
        retry: [
          "Plastic doesn't belong in this pile. Dry leaves balance the food scraps and help air move through it.",
          "البلاستيك لا ينتمي إلى هذه الكومة. توازن الأوراق الجافة بقايا الطعام وتساعد على مرور الهواء.",
        ],
        motion: 0.85,
      },
      {
        kind: "repeat",
        label: ["Add air", "هوّي"],
        ask: [
          "Turn the pile twice to let oxygen reach the microbes.",
          "قلّبي الكومة مرتين ليصل الأكسجين إلى الكائنات الدقيقة.",
        ],
        control: ["Turn the pile", "قلّبي الكومة"],
        repeats: 2,
        motion: 0.6,
      },
      {
        kind: "range",
        label: ["Let it mature", "اتركيه لينضج"],
        ask: [
          "Move through the time-lapse. In real composting this takes weeks or months, not seconds.",
          "حرّكي شريط الزمن. في الواقع يستغرق التسميد أسابيع أو أشهراً، لا ثواني.",
        ],
        control: ["Time-lapse", "شريط الزمن"],
        alt: ["Advance time", "قدّمي الزمن"],
        finish: ["Add compost to soil", "أضيفي السماد إلى التربة"],
        max: 3,
        motion: 1.25,
      },
    ],
  },
];
