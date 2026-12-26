// The office conditions and the answer key are shared by both languages.
// Crop boxes are source coordinates for the live detail view of each room.
import { staffAt } from "./routine.js";
export const cases = {
  ac: {
    rect: [225, 419, 492, 222],
    title: ["Meeting room", "غرفة الاجتماعات"],
    question: ["Balance the cooling", "وازني التبريد"],
    clue: [
      "The team is cold at 18°C. Set the dial halfway between 23°C and 25°C, their comfort limits.",
      "يشعر الفريق بالبرد عند ١٨°م. اضبطي المؤشر في منتصف نطاق الراحة بين ٢٣ و٢٥°م.",
    ],
  },
  blinds: {
    rect: [98, 420, 494, 223],
    title: ["Meeting room", "غرفة الاجتماعات"],
    question: ["How can you keep the room cooler?", "كيف تقلّلين حرارة الشمس؟"],
    clue: [
      "Sunlight is heating the meeting table. The team still needs daylight to read.",
      "تسخّن الشمس طاولة الاجتماع، ويحتاج الفريق إلى ضوء النهار للقراءة.",
    ],
    options: [
      ["Block direct sun", "ظلّلي الطاولة"],
      ["Open the blinds", "ارفعي الستائر"],
      ["Cool the room more", "زيدي التبريد"],
    ],
    answer: 0,
    why: [
      null,
      [
        "More direct sun adds heat and glare. Block the direct rays.",
        "تزيد الشمس المباشرة الحرارة والوهج. احجبي الأشعة المباشرة.",
      ],
      [
        "More cooling uses extra power. Stop the heat at the window.",
        "التبريد الإضافي يستهلك طاقة أكبر. امنعي دخول الحرارة من النافذة.",
      ],
    ],
  },
  lights: {
    rect: [724, 420, 491, 221],
    title: ["Shared corridor", "الممر المشترك"],
    question: ["How should the lights respond?", "كيف تعمل إنارة الممر؟"],
    clue: [
      "The corridor gets daylight. Its lights stay bright even when no one is there.",
      "يمرّ الموظفون عبر ممرّ مضاء نهاراً. تبقى المصابيح بأقصى سطوع حتى حين يخلو الممر.",
    ],
    options: [
      ["Always bright", "سطوع كامل دائماً"],
      ["Always off", "إطفاء دائم"],
      ["Dim when empty", "تعتيم عند الخلوّ"],
    ],
    answer: 2,
    why: [
      [
        "Full brightness wastes power when nobody is here.",
        "يهدر السطوع الكامل الطاقة حين يخلو الممر.",
      ],
      [
        "People still need a lit path. Let a sensor adjust the light.",
        "يحتاج المارّة إلى طريق مضاء. دعي المستشعر يضبط الضوء.",
      ],
      null,
    ],
  },
  screens: {
    rect: [369, 173, 493, 222],
    title: ["Workstations", "محطات العمل"],
    question: [
      "Which screens can sleep?",
      "أيّ الشاشات يمكن وضعها في وضع السكون؟",
    ],
    clue: [
      "Keep the screen with the live chart on. Which two screens show only wallpaper?",
      "أبقي الرسم البياني المباشر قيد التشغيل حتى عند انتقال الموظفة. أيّ شاشتين تعرضان الخلفية فقط؟",
    ],
    options: [
      ["1 + 2", "١ + ٢"],
      ["All three", "الثلاث معاً"],
      ["2 + 3", "٢ + ٣"],
    ],
    answer: s => (staffAt(s).desk === 1 ? 2 : 0),
    why: [
      [
        "The live chart is on screen 1. Choose the other two.",
        "تعرض الشاشة ١ الرسم البياني. اختاري الشاشتين الأخريين.",
      ],
      [
        "One screen is still in use. Look for the chart.",
        "هناك شاشة قيد الاستخدام. ابحثي عن الرسم البياني.",
      ],
      [
        "The live chart is on screen 3. Choose the other two.",
        "تعرض الشاشة ٣ الرسم البياني. اختاري الشاشتين الأخريين.",
      ],
    ],
  },
  strip: {
    rect: [711, 175, 482, 217],
    title: ["Standby power", "طاقة الاستعداد"],
    question: ["What can you switch off?", "أيّ دائرة يمكنكِ فصلها؟"],
    clue: [
      "No one is using these chargers. The server next to them is sharing files.",
      "تتصل شواحن غير مستخدمة بمشترك كهربائي منفصل. يعمل الخادم المجاور على مشاركة الملفات الآن.",
    ],
    options: [
      ["Server rack", "الخوادم"],
      ["Spare strip", "مشترك الشواحن"],
      ["Entire floor", "الطابق بأكمله"],
    ],
    answer: 1,
    why: [
      [
        "The file server is essential. Look for equipment that nobody is using.",
        "خادم الملفات ضروري. ابحثي عن جهاز لا يستخدمه أحد.",
      ],
      null,
      [
        "That would disconnect the active desk and server too.",
        "سينقطع التيار عن المكتب المشغول والخادم أيضاً.",
      ],
    ],
  },
  server: {
    rect: [897, 167, 492, 222],
    title: ["Protected system", "نظام محمي"],
    question: ["Can the servers shut down?", "هل يمكن إيقاف الخوادم؟"],
    clue: [
      "A team is saving work to this rack. Disconnecting it costs a safety shield.",
      "يحفظ الفريق ملفاته على هذه الخوادم. فصل التيار يكلّفكِ درع أمان.",
    ],
    options: [
      ["Keep online", "أبقيها تعمل"],
      ["Cut power", "افصلي التيار"],
    ],
    answer: 0,
  },
  exit: {
    rect: [72, 676, 505, 228],
    title: ["Protected system", "نظام محمي"],
    question: ["What about the emergency exit?", "ماذا عن مخرج الطوارئ؟"],
    clue: [
      "The exit must be visible during an evacuation. Switching it off costs a safety shield.",
      "يجب أن يظهر المخرج بوضوح أثناء الإخلاء. إطفاء الضوء يكلّفكِ درع أمان.",
    ],
    options: [
      ["Turn it off", "أطفئي الضوء"],
      ["Keep it lit", "أبقيه مضاءً"],
    ],
    answer: 1,
  },
};
export function answer(s, id) {
  const key = cases[id].answer;
  return typeof key === "function" ? key(s) : key;
}
