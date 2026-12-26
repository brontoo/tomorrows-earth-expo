// Each load is a group of 15 objects, not a citywide diversion rate by mass.
export const quota = 12,
  total = 15,
  duration = 105;
export const stampKey = "sevenEmirates:wasteWarriors:best:v1";
export const streams = [
  ["Plastic", "بلاستيك"],
  ["Paper", "ورق"],
  ["Metal", "معادن"],
  ["Glass", "زجاج"],
  ["Organics", "عضوي"],
  ["Isolate", "عزل آمن"],
];
export const materials = [
  [
    0,
    "Water bottle",
    "قارورة مياه",
    "The raised PET mark identifies a plastic bottle. It is empty and clean.",
    "علامة PET تعني أن القارورة بلاستيكية. وهي فارغة ونظيفة.",
  ],
  [
    1,
    "Shipping box",
    "صندوق شحن",
    "The wavy layer between two sheets is corrugated cardboard. Keep it dry.",
    "الطبقة المموجة بين ورقتين من الكرتون. حافظي عليه جافاً.",
  ],
  [
    2,
    "Drink can",
    "علبة مشروب",
    "This lightweight can is aluminium. A dent does not stop it from being recycled.",
    "هذه العلبة الخفيفة من الألمنيوم. يمكن تدويرها حتى لو انبعجت.",
  ],
  [
    3,
    "Juice bottle",
    "زجاجة عصير",
    "The thick green base is glass. The bottle is empty and unbroken.",
    "القاعدة الخضراء السميكة من الزجاج. الزجاجة فارغة وسليمة.",
  ],
  [
    4,
    "Banana peel",
    "قشرة موز",
    "This fruit peel can break down into compost for plants.",
    "تتحلل قشرة الفاكهة وتتحول إلى سماد للنباتات.",
  ],
  [
    5,
    "Used batteries",
    "بطاريات مستعملة",
    "These cells can leak or short out. Keep them away from the compactor.",
    "قد تتسرب مواد البطاريات أو يحدث تماس كهربائي. أبقيها بعيدة عن المكبس.",
  ],
  [
    1,
    "Newspapers",
    "صحف",
    "Dry newsprint can be pulped to make fresh paper. The line removes the string.",
    "يمكن تحويل الصحف الجافة إلى عجينة ورق. يزيل الخط الخيط.",
  ],
  [
    0,
    "Detergent jug",
    "عبوة منظف",
    "This empty rinsed container is marked HDPE, a rigid plastic.",
    "العبوة فارغة ومغسولة. علامة HDPE تدل على بلاستيك صلب.",
  ],
  [
    3,
    "Jam jar",
    "مرطبان مربى",
    "This is clean, thick container glass. The metal lid has been removed.",
    "هذا المرطبان من زجاج العبوات النظيف. أزيل غطاؤه المعدني.",
  ],
  [
    2,
    "Food tin",
    "علبة طعام",
    "The magnet detects steel. The tin is empty and free of food.",
    "كشف المغناطيس وجود الفولاذ. العلبة فارغة ونظيفة.",
  ],
  [
    4,
    "Apple core",
    "بقايا تفاحة",
    "Fruit scraps decompose into compost. Keep them away from dry paper.",
    "تتحول بقايا الفاكهة إلى سماد. أبعديها عن الورق الجاف.",
  ],
  [
    5,
    "Broken phone",
    "هاتف مكسور",
    "The phone contains a rechargeable battery. Crushing it can cause a fire.",
    "يحتوي الهاتف على بطارية قابلة للشحن. قد يؤدي سحقه إلى حريق.",
  ],
  [
    1,
    "Pizza box",
    "علبة بيتزا",
    "Oil and food cover the base. This line only accepts the clean, dry lid as cardboard.",
    "قاعدة العلبة ملوثة بالزيت والطعام. يقبل هذا الخط الغطاء الكرتوني الجاف النظيف فقط.",
  ],
  [
    2,
    "Lime soda can",
    "علبة صودا",
    "Under the bright paint is aluminium, a recyclable metal.",
    "تحت الطلاء يوجد ألمنيوم قابل لإعادة التدوير.",
  ],
  [
    1,
    "Crumpled sheet",
    "ورقة مجعدة",
    "Clean paper fibres can be reused even if the sheet is crumpled.",
    "يمكن إعادة استخدام ألياف الورق النظيف حتى لو كان مجعداً.",
  ],
  [
    4,
    "Orange peel",
    "قشر برتقال",
    "The rind is a food scrap. This facility composts citrus peels.",
    "القشرة من بقايا الطعام. يحول هذا المركز قشور الحمضيات إلى سماد.",
  ],
];
export const checks = {
  5: [
    ["Crush with cans", "السحق مع العلب"],
    ["Use the battery collection unit", "استخدام وحدة جمع البطاريات"],
  ],
  11: [
    [
      "Send intact to an e-waste specialist",
      "إرسال الهاتف كاملاً لمختص بالإلكترونيات",
    ],
    ["Remove the battery by hand", "إزالة البطارية يدوياً"],
  ],
  12: [
    ["Recycle the whole box", "تدوير العلبة كاملة"],
    ["Separate the clean lid", "فصل الغطاء النظيف"],
  ],
};
export const answers = { 5: 1, 11: 0, 12: 1 };
export const products = [
  [
    "Plastic pellets",
    "حبيبات بلاستيك",
    "Sorted plastic is washed, shredded and remelted into pellets.",
    "يُغسل البلاستيك ويُفرم ويُصهر لتشكيل حبيبات.",
  ],
  [
    "New cartons",
    "صناديق جديدة",
    "Clean fibres are pulped, pressed and dried to form new board.",
    "تُعجن الألياف النظيفة وتُضغط وتُجفف لتكوين كرتون جديد.",
  ],
  [
    "Metal sheets",
    "صفائح معدنية",
    "The plant separates metals by type before melting and rolling them into sheets.",
    "تُفصل المعادن حسب النوع ثم تُصهر وتُدرفل لتكوين صفائح.",
  ],
  [
    "Glass jars",
    "مرطبانات زجاجية",
    "Sorted container glass is crushed and melted to form new jars.",
    "يُسحق زجاج العبوات بعد فرزه ويُصهر لصنع مرطبانات جديدة.",
  ],
  [
    "Compost",
    "سماد عضوي",
    "Microbes break down food scraps over weeks to create compost.",
    "تحلل الكائنات الدقيقة بقايا الطعام خلال أسابيع لإنتاج السماد.",
  ],
];
export function shuffle(list, random = Math.random) {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function shift(practice = false, random = Math.random) {
  const deck = [
    0,
    ...shuffle([1, 2, 4, 3], random),
    ...shuffle([5, 6, 7, 8, 12], random),
    ...shuffle(
      [9, 10, 11, ...shuffle([13, 14, 15], random).slice(0, 2)],
      random
    ),
  ];
  return {
    priority: shuffle([0, 1, 2, 3, 4], random),
    practice,
    deck,
    time: duration,
    pos: 0,
    counts: [0, 0, 0, 0, 0, 0],
    missed: [],
    slips: 0,
    cleared: false,
    streak: 0,
    phase: "feed",
    stage: 0,
    product: null,
  };
}
export const item = s => s.deck[s.pos];
export const target = s => materials[item(s)]?.[0];
export const recovered = s => s.pos - s.missed.length;
export function clock(s, dt) {
  if (s.practice || s.phase !== "ready") return;
  s.time = Math.max(0, s.time - dt);
  if (s.time === 0) s.phase = "expired";
}
export function inspect(s) {
  if (s.phase === "ready") s.phase = "scan";
}
export function protocol(s, index) {
  if (s.phase !== "report" || !checks[item(s)] || s.cleared) return;
  if (answers[item(s)] !== index) {
    s.slips++;
    return false;
  }
  s.cleared = true;
  return true;
}
export function route(s, bin) {
  if (s.phase !== "ready" || !Number.isInteger(bin) || !streams[bin]) return;
  if (checks[item(s)] && !s.cleared) {
    inspect(s);
    return;
  }
  if (bin === target(s)) {
    s.phase = "lift";
    return;
  }
  s.streak = 0;
  // A hardware interlock blocks any unsafe route. Never animate crushing cells.
  if (target(s) === 5 || bin === 5) {
    s.slips++;
    s.phase = "interlock";
    return;
  }
  s.phase = "reject";
}
export function settle(s) {
  if (!["reject", "lift"].includes(s.phase)) return;
  const missed = s.phase === "reject";
  if (missed) s.missed.push(item(s));
  else {
    s.counts[target(s)]++;
    s.streak++;
  }
  s.pos++;
  s.cleared = false;
  s.phase = missed ? "review" : next(s);
}
export function next(s) {
  if (s.pos < total) return "feed";
  if (recovered(s) < quota || s.counts[5] !== 2) return "short";
  s.product = s.priority.find(i => s.counts[i] >= 2);
  return "process";
}
export function finish(s) {
  if (s.phase === "press") s.phase = "won";
}
export function stars(s) {
  return s.phase === "won"
    ? 1 + Number(!s.missed.length) + Number(!s.slips)
    : 0;
}
