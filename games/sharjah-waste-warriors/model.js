// The IDs correspond to cells in the existing two art sheets.
export const bottle = 0,
  batteries = 5,
  phone = 11,
  box = 12,
  cup = 16;
export const order = [bottle, 3, 2, 14, 4, cup, box, batteries, phone];
export const quota = 7,
  total = order.length,
  duration = 105;
export const stampKey = "sevenEmirates:wasteWarriors:best:v2";
export const streams = [
  ["Plastic", "بلاستيك"],
  ["Paper", "ورق"],
  ["Metal", "معادن"],
  ["Glass", "زجاج"],
  ["Organics", "عضوي"],
  ["Isolate", "عزل آمن"],
];
export const materials = {
  0: [
    0,
    "Plastic bottle",
    "قارورة بلاستيكية",
    "The PET mark means plastic. Keep this bottle for Stage 2.",
    "علامة PET تدل على البلاستيك. احتفظي بهذه القارورة للمرحلة الثانية.",
    "This bottle goes in Plastic.",
    "مكان هذه القارورة في حاوية البلاستيك.",
  ],
  3: [
    3,
    "Glass bottle",
    "زجاجة",
    "This green bottle has a thick glass base. Choose Glass.",
    "قاعدة الزجاجة سميكة ومصنوعة من الزجاج. اختاري الزجاج.",
    "Glass goes in Glass.",
    "مكان الزجاجة في حاوية الزجاج.",
  ],
  2: [
    2,
    "Metal can",
    "علبة معدنية",
    "This dented can is aluminium. It can still be recycled.",
    "هذه العلبة من الألمنيوم. يمكن تدويرها حتى لو انبعجت.",
    "The can goes in Metal.",
    "مكان العلبة في حاوية المعادن.",
  ],
  14: [
    1,
    "Clean paper",
    "ورق نظيف",
    "Clean, dry paper can be turned into new paper.",
    "يمكن تحويل الورق النظيف والجاف إلى ورق جديد.",
    "Clean sheets go in Paper.",
    "مكان الورق النظيف في حاوية الورق.",
  ],
  4: [
    4,
    "Banana peel",
    "قشرة موز",
    "The peel can become compost for plants.",
    "يمكن أن تتحول القشرة إلى سماد للنباتات.",
    "Fruit peels go in Organics.",
    "مكان قشور الفاكهة في حاوية المواد العضوية.",
  ],
  16: [
    0,
    "Dirty plastic cup",
    "كوب بلاستيكي متسخ",
    "Check for food or grease. This plant checks dirty cups on the Plastic line before washing.",
    "تحققي من بقايا الطعام أو الدهون. يفحص هذا المركز الأكواب المتسخة على خط البلاستيك قبل الغسل.",
    "Choose Plastic here. We’ll remove the dirty cup before washing the bottle.",
    "اختاري البلاستيك هنا. سنستبعد الكوب المتسخ قبل غسل القارورة.",
  ],
  12: [
    1,
    "Greasy pizza box",
    "علبة بيتزا دهنية",
    "Check for food or grease. Only the clean lid can be turned into new paper. The greasy base stays out.",
    "تحققي من بقايا الطعام أو الدهون. يمكن تحويل الغطاء النظيف فقط إلى ورق جديد. استبعدي القاعدة الدهنية.",
    "Separate the clean lid for Paper. Keep the greasy base out.",
    "افصلي الغطاء النظيف لحاوية الورق واستبعدي القاعدة الدهنية.",
  ],
  5: [
    5,
    "Batteries",
    "بطاريات",
    "Batteries can leak or cause fires. Isolate them for a battery collection service.",
    "قد تتسرب مواد البطاريات أو تسبب حريقاً. اعزليها لتسليمها إلى جهة جمع البطاريات.",
    "Tap Isolate for battery collection. Never crush batteries.",
    "اختاري العزل الآمن لجمع البطاريات. لا تسحقيها أبداً.",
  ],
  11: [
    5,
    "Broken phone",
    "هاتف مكسور",
    "The battery is still inside. Send the whole phone to an electronics collection point.",
    "البطارية ما زالت في الداخل. أرسلي الهاتف كاملاً إلى نقطة جمع الإلكترونيات.",
    "Tap Isolate. Send the phone intact to an electronics specialist.",
    "اختاري العزل الآمن. أرسلي الهاتف كاملاً إلى مختص بالإلكترونيات.",
  ],
};
export function shift(practice = false) {
  return {
    practice,
    deck: order.slice(),
    pos: 0,
    phase: "feed",
    stage: 0,
    elapsed: 0,
    time: duration,
    counts: Array(6).fill(0),
    sorted: [],
    missed: [],
    retried: [],
    streak: 0,
    cleared: false,
    second: false,
    qualityMisses: 0,
    step: 0,
    batch: [],
    correctedBottle: false,
  };
}
export const item = s => s.deck[s.pos];
export const target = s => materials[item(s)]?.[0];
export const hazard = id => id === batteries || id === phone;
export const passed = s =>
  s.sorted.length >= quota &&
  s.sorted.includes(batteries) &&
  s.sorted.includes(phone);
export function stars(s) {
  if (s.practice || !passed(s)) return 0;
  if (s.phase !== "won") return 1;
  return s.sorted.length === total && s.qualityMisses === 0 ? 3 : 2;
}
export const stamp = s => (s.phase === "won" && stars(s) >= 2 ? stars(s) : 0);
export function clock(s, dt) {
  if (s.second || s.phase !== "ready") return;
  s.elapsed += s.practice ? dt : Math.min(dt, s.time);
  if (s.practice) return;
  s.time = Math.max(0, s.time - dt);
  if (!s.time) s.phase = "expired";
}
export function inspect(s) {
  if (s.phase === "ready") {
    s.phase = "scan";
    s.stage = 0;
  }
}
function mistake(s) {
  const id = item(s);
  s.streak = 0;
  s.retry = s.practice && !s.retried.includes(id);
  if (s.retry) s.retried.push(id);
  s.phase = "feedback";
}
export function split(s, cleanOnly) {
  if (s.phase !== "report" || item(s) !== box || s.cleared) return;
  if (!cleanOnly) return mistake(s);
  s.cleared = true;
  s.phase = "ready";
}
export function route(s, bin) {
  if (
    s.phase !== "ready" ||
    s.second ||
    !Number.isInteger(bin) ||
    !streams[bin]
  )
    return;
  if (item(s) === box && !s.cleared) return inspect(s);
  s.stage = 0;
  if (bin !== target(s)) return mistake(s);
  s.bin = bin;
  s.phase = "lift";
}
export function acknowledge(s) {
  if (s.phase !== "feedback") return;
  s.stage = 0;
  if (s.retry) {
    s.phase = "ready";
    return;
  }
  // The interlock diverts missed hazards to a specialist without awarding a point.
  if (hazard(item(s))) {
    s.bin = 5;
    s.override = true;
    s.phase = "lift";
  } else s.phase = "reject";
}
export function settle(s) {
  if (!["lift", "reject"].includes(s.phase)) return;
  const id = item(s);
  if (s.phase === "lift" && !s.override) {
    s.counts[target(s)]++;
    s.sorted.push(id);
    s.streak++;
  } else s.missed.push(id);
  s.override = false;
  s.cleared = false;
  s.retry = false;
  s.stage = 0;
  s.pos++;
  s.phase = s.pos === total ? "summary" : "feed";
}
export function recycle(s, random = Math.random) {
  if (s.phase !== "summary" || !(passed(s) || s.practice)) return;
  s.second = true;
  s.batch = [bottle, 17];
  s.batch.splice(Math.floor(random() * 3), 0, cup);
  s.phase = s.sorted.includes(bottle) ? "quality" : "recover";
}
export function recover(s, bin) {
  if (s.phase !== "recover" || bin !== 0) return false;
  s.correctedBottle = true;
  s.phase = "quality";
  return true;
}
export function quality(s, id) {
  if (s.phase !== "quality" || !s.batch.includes(id)) return;
  if (id !== cup) {
    s.qualityMisses++;
    return false;
  }
  s.batch = s.batch.filter(v => v !== cup);
  s.phase = "station";
  return true;
}
export function operate(s) {
  if (s.phase !== "station") return;
  s.phase = "running";
  s.stage = 0;
}
export function advance(s, dt) {
  if (s.phase !== "running") return;
  s.stage = Math.min(1, s.stage + dt / [2.4, 2.6, 3.4][s.step]);
  if (s.stage === 1) {
    s.stage = 0;
    s.step++;
    s.phase = s.step === 3 ? "won" : "station";
  }
}
