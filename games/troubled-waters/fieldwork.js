import { V } from "./world.js";

// Pairs follow Mangrove Guardians' journal. Each location faces into the channel.
// Local coordinates also anchor the interaction buttons in the close-up camera.
export const stops = [
  [
    -5.58,
    -0.45,
    0.31,
    [
      [-0.53, 0.33, 0],
      [0.12, 0.43, 0.26],
      [0.53, 0.33, 0],
    ],
  ],
  [
    -9.1,
    5.1,
    0.72,
    [
      [-0.047, 1.116, 0.695],
      [0.268, 1.416, 0.44],
    ],
  ],
  [
    4.64,
    2.7,
    0.56,
    [
      [-0.5, 0.61, 0.06],
      [0, 0.98, 0],
      [0.5, 0.24, 0.06],
    ],
  ],
  [
    2.48,
    -3,
    0.19,
    [
      [-0.59, 0.24, 0.03],
      [0, 0.31, 0],
      [0.59, 0.24, 0.03],
    ],
  ],
  [
    -2.91,
    -6.25,
    0.42,
    [
      [-0.49, 0.48, 0.07],
      [0, 0.54, 0.17],
      [0.49, 0.48, 0.07],
    ],
  ],
  [
    6.97,
    -9.25,
    0.25,
    [
      [-0.57, 0.25, 0.12],
      [0, 0.32, 0],
      [0.57, 0.27, 0.12],
    ],
  ],
  [
    9.38,
    -14,
    0.47,
    [
      [-0.55, 0.5, 0],
      [0, 0.5, 0],
      [0.55, 0.5, 0],
    ],
  ],
  [
    9.12,
    -19.45,
    0.23,
    [
      [-0.6, 0.21, 0.02],
      [0, 0.23, 0.04],
      [0.6, 0.21, 0.02],
    ],
  ],
].map(([x, z, height, pins]) => ({
  point: V(x, 0, z),
  yaw: x < 0 ? Math.PI / 2 : -Math.PI / 2,
  height,
  pins,
}));

export const shorelinePoints = stops.map((stop) => stop.point);
export function fieldText(t) {
  const bank = t("Filtration Bank", "ضفة الترشيح"),
    creek = t("Eastern Creek", "الخور الشرقي"),
    nursery = t("Nursery Point", "المشتل");
  return [
    {
      place: t("Tidal Sandbar", "الحاجز الرملي"),
      title: t("Search the roots", "فتّش بين الجذور"),
      tool: t("Waterproof wrench", "مفتاح ربط مقاوم للماء"),
      clue: t(
        "A ranger left a tool among the roots. Look for the silver handle with a yellow grip.",
        "ترك الحارس أداة بين الجذور. ابحث عن المقبض الفضي ذي الطرف الأصفر.",
      ),
      labels: t(
        ["Driftwood", "Yellow grip", "Leaf litter"],
        ["غصن", "مقبض أصفر", "أوراق"],
      ),
      miss: t(
        "Leave natural debris in place. Look for a flash of metal.",
        "اترك البقايا الطبيعية مكانها وابحث عن بريق المعدن.",
      ),
      result: t("Wrench recovered", "عثرت على مفتاح الربط"),
      fact: t(
        "The pump on Filtration Bank has a loose pipe fitting. Take the wrench to the solar station.",
        "وصلة أنبوب المضخة مفكوكة. خذ المفتاح إلى محطة الطاقة الشمسية على ضفة الترشيح.",
      ),
    },
    {
      place: bank,
      title: t("Repair the solar filter", "أصلح محطة الترشيح"),
      clue: t(
        "Water is leaking at the coupling. Which control makes it safe to work on the pipe?",
        "يتسرّب الماء عند الوصلة. أي مفتاح يتيح لك إصلاح الأنبوب بأمان؟",
      ),
      labels: t(
        ["Seat coupling", "Power switch"],
        ["ثبّت الوصلة", "مفتاح التشغيل"],
      ),
      miss: t(
        "Turn the pump off before touching the coupling.",
        "تأكّد من توقف المضخة قبل ثبّت الوصلة بالمفتاح.",
      ),
      result: t("Flow restored", "عاد تدفّق الماء"),
      fact: t(
        "Water is circulating again here. Mangrove roots also slow the current, giving suspended particles time to settle.",
        "عادت المياه للدوران هنا. تبطئ جذور القرم التيار أيضاً فتتيح للجسيمات العالقة وقتاً لتترسّب.",
      ),
    },
    {
      place: creek,
      title: t("Search the wooden post", "فتّش عند العمود الخشبي"),
      tool: t("Wire cutters", "قطّاعة أسلاك"),
      clue: t(
        "The rescue team stores its cutters in a red case on the post. Check the case without disturbing the mooring.",
        "يحفظ فريق الإنقاذ القطّاعة في علبة حمراء على العمود. افحص العلبة دون تحريك حبل الربط.",
      ),
      labels: t(
        ["Red case", "Post cap", "Rope"],
        ["علبة حمراء", "غطاء العمود", "الحبل"],
      ),
      miss: t(
        "The rope secures the mooring. Check the red case.",
        "الحبل يثبّت المرسى. افحص العلبة الحمراء.",
      ),
      result: t("Cutters recovered", "عثرت على القطّاعة"),
      fact: t(
        "A green turtle is caught in a lost fishing net in the channel. Bring the cutters to the wildlife team.",
        "علقت سلحفاة خضراء في شبكة صيد مفقودة في القناة. خذ القطّاعة إلى فريق إنقاذ الحياة البرية.",
      ),
    },
    {
      place: t("The Channel", "القناة"),
      title: t("Free the turtle", "حرّر السلحفاة"),
      clue: t(
        "Call trained rescuers and stay back. In real life, never cut a net off a wild turtle yourself.",
        "اتصل بفريق إنقاذ مختص وابتعد. لا تحاول في الواقع قطع الشباك عن سلحفاة برية بنفسك.",
      ),
      assist: t(
        "Guide the rescue team to the two outer net loops. Keep the cutters away from the turtle.",
        "أرشد فريق الإنقاذ إلى حلقتَي الشبكة الخارجيتين. أبقِ القطّاعة بعيداً عن السلحفاة.",
      ),
      labels: t(
        ["Left loop", "Shell", "Right loop"],
        ["الحلقة اليسرى", "الصدفة", "الحلقة اليمنى"],
      ),
      miss: t(
        "Too close to the shell. Pick a loop outside the flippers.",
        "هنا قريب جداً من الصدفة. اختر حلقة خارج الزعانف.",
      ),
      result: t("Turtle released", "تحرّرت السلحفاة"),
      fact: t(
        "The team removed the net and collected every piece. Lost fishing gear can keep trapping animals long after it is discarded.",
        "أزال الفريق الشبكة وجمع كل أجزائها. قد تظلّ معدات الصيد المفقودة تصطاد الحيوانات لوقت طويل.",
      ),
    },
    {
      place: bank,
      title: t("Search the old crate", "فتّش الصندوق القديم"),
      tool: t("Scoop net", "شبكة جمع المخلفات"),
      clue: t(
        "The cleanup kit is inside the wooden crate. Find the brass latch to lift the lid.",
        "أدوات التنظيف داخل الصندوق الخشبي. ابحث عن المزلاج النحاسي لفتح الغطاء.",
      ),
      labels: t(
        ["Left strap", "Brass latch", "Right strap"],
        ["الحزام الأيسر", "مزلاج نحاسي", "الحزام الأيمن"],
      ),
      miss: t(
        "The latch is in the middle of the lid.",
        "المزلاج في منتصف الغطاء.",
      ),
      result: t("Scoop net recovered", "عثرت على شبكة الجمع"),
      fact: t(
        "Plastic is tangled among the breathing roots at Eastern Creek. Use the net to lift it clear.",
        "علقت مخلفات بلاستيكية بين الجذور التنفسية في الخور الشرقي. استخدم الشبكة لرفعها.",
      ),
    },
    {
      place: creek,
      title: t("Clear the breathing roots", "نظّف الجذور التنفسية"),
      clue: t(
        "Scoop out two pieces of plastic. Leave the pencil-shaped roots undisturbed.",
        "ارفع قطعتَي البلاستيك بالشبكة دون المساس بالجذور الشبيهة بأقلام الرصاص.",
      ),
      labels: t(
        ["Bottle", "Root tips", "Cup"],
        ["زجاجة", "أطراف الجذور", "كوب"],
      ),
      miss: t(
        "Those points are living roots. They take in air at low tide.",
        "هذه الأطراف جذور حيّة تمتصّ الهواء عند الجزر.",
      ),
      result: t("Roots uncovered", "انكشفت الجذور"),
      fact: t(
        "Grey mangroves exchange gases through these roots in oxygen-poor mud. Plastic can block that exchange.",
        "تتبادل أشجار القرم الغازات عبر هذه الجذور في الطين الفقير بالأكسجين. قد يعيق البلاستيك هذا التبادل.",
      ),
    },
    {
      place: nursery,
      title: t("Select healthy saplings", "اختر الشتلات السليمة"),
      tool: t("Two saplings", "شتلتان"),
      clue: t(
        "Collect two nursery plants with upright stems and green leaves. Leave the wilted one for the ranger.",
        "اختر شتلتين بسيقان مستقيمة وأوراق خضراء. اترك الذابلة للحارس.",
      ),
      labels: t(
        ["Left pot", "Middle pot", "Right pot"],
        ["الوعاء الأيسر", "الوعاء الأوسط", "الوعاء الأيمن"],
      ),
      miss: t(
        "The yellow leaves and bent stem suggest stress. Look for fresh green growth.",
        "تشير الأوراق الصفراء والساق المنحنية إلى ضعف الشتلة. ابحث عن أوراق خضراء نضرة.",
      ),
      result: t("Saplings ready", "الشتلتان جاهزتان"),
      fact: t(
        "The nursery raised these grey mangroves for a surveyed plot. Follow the ranger’s markers to the planting area.",
        "نمت شتلتا القرم في المشتل لزراعتهما في موقع مدروس. اتبع علامات الحارس إلى منطقة الغرس.",
      ),
    },
    {
      place: nursery,
      title: t("Plant in tidal mud", "اغرس في طين المدّ"),
      clue: t(
        "Choose two soft, dark mud pockets marked by the rangers. Avoid the rocky patch.",
        "اختر حفرتين في الطين الداكن الليّن عند علامات الحرّاس وتجنّب البقعة الصخرية.",
      ),
      labels: t(
        ["Rocky patch", "Middle pocket", "Far pocket"],
        ["صخور", "الحفرة الوسطى", "الحفرة الطرفية"],
      ),
      miss: t(
        "Roots need suitable sediment and tidal flow. Try the marked mud.",
        "تحتاج الجذور إلى رواسب مناسبة وتدفّق المدّ. جرّب الطين المحدّد.",
      ),
      result: t("Two saplings planted", "غُرست شتلتان"),
      fact: t(
        "The rangers will track their survival. The inlet still looks cloudy after rain. Compare water from the open channel and the inlet to investigate why.",
        "سيتابع الحرّاس نموّهما. ما زالت مياه المدخل عكرة بعد المطر. قارن مياه القناة المفتوحة بمياه المدخل للتحقّق من السبب.",
      ),
    },
  ];
}

// Ordered repair interlock. Other tasks accept valid targets in either order.
const targets = [[1], [1, 0, 2, 1], [0], [0, 2], [1], [0, 2], [0, 1], [1, 2]];
export function expedition() {
  let step = 0,
    hits = [],
    checked = false,
    called = false,
    turn = 0,
    request = 0,
    phase = 1;
  // Timings include the reach, contact and release. The turn follows the player.
  const durations = [0, 1.02, 1.28, 0.91, 2.36];
  return {
    get testing() {
      return step === 1 && hits.length === 4 && !this.busy && !checked;
    },
    verify() {
      if (this.testing) checked = true;
    },
    get motion() {
      return phase;
    },
    get busy() {
      return step === 1 && phase < 1;
    },
    get turn() {
      return turn;
    },
    get requested() {
      return request;
    },
    get turning() {
      return step === 1 && hits.length === 2 && !this.busy;
    },
    wind(value) {
      if (this.turning) request = Math.max(request, Math.min(1, value));
    },
    tick(dt, reduced = false) {
      if (step !== 1) return false;
      if (this.busy) {
        phase = reduced ? 1 : Math.min(1, phase + dt / durations[hits.length]);
        return phase === 1;
      }
      if (this.turning) {
        turn = reduced ? request : Math.min(request, turn + dt * 0.95);
        if (turn === 1) {
          hits.push(2);
          phase = 0;
          return true;
        }
      }
      return false;
    },
    get step() {
      return step;
    },
    get hits() {
      return hits;
    },
    get called() {
      return called;
    },
    get active() {
      return step < stops.length;
    },
    get complete() {
      return (
        this.active &&
        !this.busy &&
        !this.testing &&
        hits.length === targets[step].length
      );
    },
    get site() {
      return stops[step];
    },
    reset() {
      checked = false;
      phase = 1;
      turn = request = 0;
      step = 0;
      hits = [];
      called = false;
    },
    call() {
      if (step === 3) called = true;
    },
    select(i) {
      if (!this.active || this.complete || (step === 3 && !called))
        return false;
      if (step === 1 && (this.busy || i === 2)) return false;
      const required = targets[step];
      if (
        step === 1
          ? i !== required[hits.length]
          : !required.includes(i) || hits.includes(i)
      )
        return false;
      if (step === 1) phase = 0;
      hits.push(i);
      return true;
    },
    advance() {
      if (!this.complete) return;
      step++;
      hits = [];
      called = false;
    },
  };
}
