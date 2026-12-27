import { stations } from "./workshop.js";

// Correct routes are counted per game item, not as a real diversion rate.
export const quota = 7,
  total = 9,
  duration = 105;
export const bottle = 0,
  dirtyBottle = 16,
  rejectTray = 6;
export const hazards = [5, 11];
// Keep the original key: the chapter stamp reads it.
export const stampKey = "sevenEmirates:wasteWarriors:best:v2";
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
    "Check for food or grease. This plant takes the clean, dry lid as paper. The greasy base goes to general waste.",
    "تحققي من بقايا الطعام أو الدهون. يقبل هذا المصنع الغطاء النظيف والجاف في حاوية الورق. أما القاعدة الدهنية فتذهب إلى النفايات العامة.",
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
    "Clean sheets can be turned into new paper, even if they are crumpled.",
    "يمكن تحويل الورق النظيف إلى ورق جديد حتى لو كان مجعداً.",
  ],
  [
    4,
    "Orange peel",
    "قشر برتقال",
    "The rind is a food scrap. This facility composts citrus peels.",
    "القشرة من بقايا الطعام. يحول هذا المركز قشور الحمضيات إلى سماد.",
  ],
  [
    rejectTray,
    "Food-soiled plastic bottle",
    "قارورة بلاستيكية عليها بقايا طعام",
    "Check for food or grease. In this plant, this dirty bottle goes to the reject tray, not the clean plastic bin.",
    "تحققي من بقايا الطعام أو الدهون. في هذا المصنع تذهب القارورة المتسخة إلى صينية الاستبعاد، لا إلى حاوية البلاستيك النظيف.",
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
    [
      "Separate the clean lid; send the greasy base to general waste",
      "افصلي الغطاء النظيف وضعي القاعدة الدهنية في النفايات العامة",
    ],
  ],
};
export const answers = { 5: 1, 11: 0, 12: 1 };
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
    bottle,
    ...shuffle([3, 2, 14, 4], random),
    ...shuffle([dirtyBottle, 12, ...hazards], random),
  ];
  return {
    practice,
    deck,
    time: duration,
    pos: 0,
    counts: [0, 0, 0, 0, 0, 0],
    sorted: [],
    missed: [],
    slips: 0,
    corrected: false,
    cleared: false,
    streak: 0,
    phase: "feed",
    stage: 0,
    workshop: null,
  };
}
export const item = s => s.deck[s.pos];
export const target = s => materials[item(s)]?.[0];
export const recovered = s => s.sorted.length;
export const passed = s =>
  s.pos === total &&
  recovered(s) >= quota &&
  hazards.every(id => s.sorted.includes(id));
export function clock(s, dt) {
  if (s.practice || s.phase !== "ready") return;
  s.time = Math.max(0, s.time - dt);
  if (s.time === 0) s.phase = "expired";
}
export function inspect(s) {
  if (s.phase === "ready") s.phase = "scan";
}
function wrong(s, unsafe) {
  s.streak = 0;
  s.slips++;
  s.phase = unsafe ? "interlock" : "reject";
}
export function protocol(s, index) {
  if (s.phase !== "report" || !checks[item(s)] || s.cleared) return;
  if (answers[item(s)] !== index) {
    wrong(s, target(s) === 5);
    if (s.phase === "reject") s.phase = "choiceMiss";
    return false;
  }
  s.cleared = true;
  return true;
}
export function route(s, bin) {
  if (
    s.phase !== "ready" ||
    !Number.isInteger(bin) ||
    (!streams[bin] && bin !== rejectTray)
  )
    return;
  if (bin !== target(s)) {
    // Never animate sending a hazard into a mixed stream.
    wrong(s, target(s) === 5 || bin === 5);
    return;
  }
  if (checks[item(s)] && !s.cleared) {
    inspect(s);
    return;
  }
  s.phase = bin === rejectTray ? "divert" : "lift";
}
export function settle(s) {
  if (["reject", "interlock", "choiceMiss"].includes(s.phase)) {
    s.unsafeMiss = s.phase === "interlock";
    s.phase = "review";
    return;
  }
  if (!["lift", "divert"].includes(s.phase)) return;
  s.sorted.push(item(s));
  if (target(s) < rejectTray) s.counts[target(s)]++;
  s.streak++;
  advance(s);
}
export const canCorrect = s =>
  s.phase === "review" && s.practice && !s.corrected;
export function correct(s) {
  if (!canCorrect(s)) return;
  s.corrected = true;
  s.phase = "ready";
}
export function skip(s) {
  if (s.phase !== "review") return;
  s.missed.push(item(s));
  advance(s);
}
function advance(s) {
  s.pos++;
  s.cleared = s.corrected = false;
  s.phase = s.pos < total ? "feed" : passed(s) ? "passed" : "short";
}
export function beginRecycling(s) {
  if (!["passed", "short", "expired"].includes(s.phase)) return;
  s.workshop = {
    scored: passed(s) && !s.practice,
    active: null,
    misses: 0,
    lines: stations.map((station, id) => ({
      status: "ready",
      step: 0,
      repetitions: 0,
      setting: 0,
      input:
        id === 1 && !s.sorted.includes(station.input) && s.sorted.includes(12)
          ? 12
          : station.input,
      source:
        s.sorted.includes(station.input) || (id === 1 && s.sorted.includes(12))
          ? "saved"
          : "sample",
    })),
  };
  s.phase = "workshop";
}
export const workshopDone = s =>
  s.workshop?.lines.filter(line => line.status === "done").length ?? 0;
export const completedWorkshop = s => workshopDone(s) === stations.length;
export function selectStation(s, id) {
  if (s.phase !== "workshop" || !s.workshop.lines[id]) return false;
  s.workshop.active = id;
  s.phase = "station";
  return true;
}
export function leaveStation(s) {
  if (s.phase !== "station") return;
  s.phase = "workshop";
  s.workshop.active = null;
}
export function setStationRange(s, val) {
  if (s.phase !== "station") return false;
  const id = s.workshop.active,
    line = s.workshop.lines[id];
  const step = stations[id].steps[line.step];
  if (
    step?.kind !== "range" ||
    !Number.isInteger(val) ||
    val < 0 ||
    val > step.max
  )
    return false;
  line.setting = val;
  return true;
}
export function stationAction(s, value) {
  if (s.phase !== "station") return;
  const id = s.workshop.active,
    line = s.workshop.lines[id];
  const step = stations[id].steps[line.step];
  if (!step) return;
  if (step.kind === "pick" && !step.options.some(([v]) => v === value)) return;
  if (step.kind === "pick" && step.answer !== value) {
    s.workshop.misses++;
    return false;
  }
  if (step.kind === "range" && line.setting !== step.max) return;
  if (step.kind === "repeat") line.repetitions++;
  s.phase = "workMotion";
  return true;
}
export function advanceStation(s) {
  if (s.phase !== "workMotion") return;
  const id = s.workshop.active,
    line = s.workshop.lines[id];
  const step = stations[id].steps[line.step];
  s.phase = "station";
  if (step.kind === "repeat" && line.repetitions < step.repeats) return;
  line.step++;
  line.setting = line.repetitions = 0;
  if (line.step === stations[id].steps.length) line.status = "done";
}
// Rich station reveals mark only the currently open line. Sorting data stays intact.
export function completeRichStation(s, id) {
  if (s.phase !== "station" || s.workshop?.active !== id) return false;
  const line = s.workshop.lines[id];
  if (!line || line.status === "done") return false;
  line.status = "done";
  line.step = stations[id].steps.length;
  return true;
}
export function finishWorkshop(s) {
  if (s.phase !== "workshop" || !completedWorkshop(s)) return false;
  s.phase = "won";
  return true;
}
export const earnedStamp = s => s.phase === "won" && s.workshop.scored;
export function stars(s) {
  if (s.practice || !passed(s)) return 0;
  const done = s.phase === "won";
  return (
    1 +
    Number(done) +
    Number(done && recovered(s) === total && !s.slips && !s.workshop.misses)
  );
}
