import { Box3, Raycaster } from "three";
import { V } from "../../troubled-waters/world.js";
import { ease, route, poseAt, mix, lobbyRoute } from "./motion.js";
import { cue, footfall } from "./sounds.js";
import { environments, station, target } from "./audit-world.js";
import {
  model,
  circuits,
  daylight,
  desks,
  loads,
  done,
  decide,
  report,
  adjust,
  calibrate,
  sync,
} from "./audit-model.js";

const at = (x, z) => ({ x, y: 0, z, yaw: 0 });
const kW = n => (n / 1000).toFixed(3) + " kW";
const bdi = value => '<bdi dir="ltr">' + value + "</bdi>";
export function extension({
  scene,
  world,
  noura,
  cam,
  guide,
  L,
  button,
  arrow,
  svg,
  hudText,
  hud,
  head,
  pins,
  values,
  positionPins,
}) {
  const { hall, floor3 } = environments(scene);
  let s,
    area,
    mode,
    phase,
    elapsed,
    path,
    index,
    stepTime,
    pose,
    feedback,
    first,
    cloud,
    fade,
    wasHere,
    reading;
  const curtain = document.querySelector("#curtain");
  const directory = world.directory.screen.material.map;
  const original = directory.image
    .getContext("2d")
    .getImageData(0, 0, directory.image.width, directory.image.height);
  const eye = V(),
    focus = V();
  function reset() {
    hall.room.visible = floor3.room.visible = false;
    world.sun.intensity = 3.27;
    directory.image.getContext("2d").putImageData(original, 0, 0);
    directory.needsUpdate = true;
    hud.classList.remove("audit");
    pins.classList.remove("auditPins");
    values.classList.remove("readout");
    curtain.style.opacity = 0;
    s = null;
  }
  function begin(roomPower) {
    reset();
    s = model(roomPower);
    cloud = 0;
    reading = null;
    hud.classList.add("audit");
    pins.classList.add("auditPins");
    values.classList.add("readout");
    transition(0);
  }
  function enter(next, info = "") {
    mode = next;
    elapsed = 0;
    feedback = info;
    guide();
  }
  function transition(destination) {
    phase = destination;
    fade = true;
    wasHere = false;
    enter("fade");
  }
  function startWalk(steps) {
    path = steps;
    index = stepTime = 0;
    pose = poseAt(path, 0, 0);
    enter("walking");
  }
  function spawn() {
    area = phase;
    first = true;
    arm = 0;
    world.room.visible = false;
    world.lobby.visible = area === 4;
    hall.room.visible = area === 0;
    floor3.room.visible = area > 0 && area < 4;
    world.sun.intensity = area === 4 ? 3.27 : 2.85;
    s.choice = -1;
    if (area === 4) {
      world.directory.open(0);
      world.polish[0].visible = true;
      lobbyReadout(0);
      startWalk(lobbyRoute());
    } else if (area === 0) startWalk(route(at(0.637, 4.43), at(0.637, 0.631)));
    else startWalk(route(at(-5.33, 4.375), at(-5.33, 1.87)));
  }
  function nextStation() {
    const x = station(area);
    area++;
    s.choice = -1;
    startWalk(route(at(x - 0.33, 1.87), at(station(area) - 0.33, 1.87)));
  }
  function arrive() {
    if (area === 0) enter("meter");
    else if (area === 4) enter("sync");
    else enter("approach");
  }
  function walk(dt) {
    stepTime += dt;
    const duration = () => path[index + 1].duration ?? 0.418;
    while (stepTime >= duration()) {
      stepTime -= duration();
      if (++index === path.length - 1) {
        pose = poseAt(path, index - 1, 1);
        arrive();
        return;
      }
      footfall(false, index % 2);
    }
    pose = poseAt(path, index, stepTime / duration());
  }
  const copy = () => ({
    fixed: L(
      "At full power, the corridor would reach 580 lux now and 820 lux in sunshine. Which setting responds to daylight?",
      "السطوع الكامل سيعطي ٥٨٠ لوكس الآن و٨٢٠ لوكس عند عودة الشمس. أيّ وضع يستجيب لضوء النهار؟"
    ),
    dim: L(
      "Too dim. Increase the LEDs until the meter reaches 500 lx.",
      "الإضاءة خافتة. ارفع السطوع حتى يبلغ القياس ٥٠٠ لوكس."
    ),
    bright: L(
      "Still too bright. Lower the LED output and check again.",
      "الإضاءة شديدة. اخفض سطوع المصابيح وتحقّق مجددًا."
    ),
    busy: L(
      "File transfer in progress. Sleeping this computer would interrupt the upload.",
      "رفع الملف جارٍ. سيؤدي السكون إلى مقاطعة الرفع."
    ),
    idle: L(
      "No tasks are running. Sleep keeps the session ready and uses just 5 W.",
      "لا توجد مهام جارية. يحفظ السكون الجلسة ويستهلك ٥ واط فقط."
    ),
    measure: L(
      "Measure all three devices first. Compare their readings and activity.",
      "قِس استهلاك الأجهزة الثلاثة أولاً وقارن القراءات والنشاط."
    ),
    network: L(
      "The network is carrying the upload. Keep the router online.",
      "ينقل الموجّه بيانات الملف. أبقه قيد التشغيل."
    ),
    backup: L(
      "The backup drive is writing data. Leave it powered and check another device.",
      "يكتب القرص نسخة احتياطية. أبقه قيد التشغيل وافحص جهازًا آخر."
    ),
    denied: L(
      "Safety interlock active. This circuit must stay powered.",
      "نظام الحماية نشط. يجب أن تستمر تغذية هذه الدائرة بالكهرباء."
    ),
    protect: L(
      "Protect both essential circuits before switching off the decorative lights.",
      "احمِ الدائرتين الأساسيتين قبل إطفاء إضاءة الزينة."
    ),
    feature: L(
      "The art lights are decorative. Reserve protection for safety and cooling.",
      "هذه إضاءة للزينة. خصّص الحماية للسلامة والتبريد."
    ),
  });
  const titles = () => [
    L("Daylight control", "التحكم بالإضاءة"),
    L("Design studio", "استوديو التصميم"),
    L("Power meter", "مقياس القدرة"),
    L("Critical systems", "الأنظمة الحيوية"),
    L("Lobby", "الردهة"),
  ];
  const items = () => [
    [],
    [
      L("Computer A", "الحاسوب A"),
      L("Computer B", "الحاسوب B"),
      L("Computer C", "الحاسوب C"),
    ],
    [
      L("Router", "الموجّه"),
      L("Printer", "الطابعة"),
      L("Backup drive", "قرص النسخ الاحتياطي"),
    ],
    [
      L("Exit lighting", "إضاءة المخارج"),
      L("Light sculpture", "منحوتة ضوئية"),
      L("Server cooling", "تبريد الخوادم"),
    ],
  ];
  function render() {
    hud.hidden = [
      "fade",
      "walking",
      "sample",
      "syncing",
      "approach",
      "depart",
    ].includes(mode);
    head.hidden = mode === "fade";
    pins.replaceChildren();
    values.hidden = true;
    if (mode === "fade") return;
    const loc = titles()[area];
    head.innerHTML =
      svg("tower") +
      "<div><small>" +
      L("Dubai", "دبي") +
      " / " +
      (area === 4 ? "01" : area === 0 ? "02" : "03") +
      "</small>" +
      loc +
      "</div>";
    if (hud.hidden) return;
    const show = (title, text, actions, sub = loc) =>
      hudText(7 + area, sub, title, text, actions);
    const action = (id, label, primary = true) =>
      button(id, label, label, primary ? "primary" : "");
    if (area === 0) {
      values.hidden = mode === "meter";
      updateLux();
      if (mode === "meter")
        show(
          L("Sun and ceiling lights", "الشمس ومصابيح السقف"),
          L(
            "Measure the light at the sensor. These LEDs are running at full power beside the windows.",
            "قِس الإضاءة عند المستشعر. تعمل المصابيح بكامل قدرتها بجوار النوافذ."
          ),
          action("sample", L("Read sensor", "اقرأ المستشعر"))
        );
      if (mode === "dimmer")
        show(
          L("Aim for 500–530 lux", "استهدف من ٥٠٠ إلى ٥٣٠ لوكس"),
          copy()[feedback] ||
            L(
              "Daylight supplies 420 lux. Dim the LEDs to reach the target with less power.",
              "يوفّر ضوء النهار ٤٢٠ لوكس. خفّض سطوع المصابيح للوصول إلى الهدف بقدرة أقل."
            ),
          '<div class="dimmer" dir="ltr">' +
            button("less", L("Dim lights", "خفّض الإضاءة"), svg("down"), "") +
            '<input aria-label="' +
            L("LED output (%)", "سطوع المصابيح (%)") +
            '" type="range" step="10" min="0" max="100" value="' +
            s.level +
            '"><strong>' +
            s.level +
            "%</strong>" +
            button(
              "more",
              L("Brighten lights", "ارفع الإضاءة"),
              svg("up"),
              ""
            ) +
            "</div>" +
            action("test", L("Check", "تحقّق"))
        );
      if (mode === "dimmer") {
        const slider = hud.querySelector("input");
        slider.oninput = () => {
          adjust(s, slider.valueAsNumber);
          hud.querySelector("strong").textContent = s.level + "%";
          if (feedback) {
            feedback = "";
            hud.querySelector("p").textContent = L(
              "Check the total light on the sensor.",
              "تحقّق من شدة الإضاءة على المستشعر."
            );
          }
        };
        slider.onchange = () => cue(330 + s.level * 3, 0.09);
      }
      if (mode === "cloud")
        show(
          L("A cloud is passing", "سحابة تعبر السماء"),
          L(
            "Watch what happens to the lux reading at the same LED setting.",
            "راقب تغيّر قراءة الإضاءة مع ثبات سطوع المصابيح."
          ),
          ""
        );
      if (mode === "auto")
        show(
          L("Daylight dropped to 180 lux", "انخفض ضوء النهار إلى ١٨٠ لوكس"),
          copy()[feedback] ||
            L(
              "The corridor is too dim. How can you keep it near 500 lux as the sun comes and goes?",
              "الإضاءة خافتة الآن. كيف تحافظ على نحو ٥٠٠ لوكس مع تغيّر ضوء الشمس؟"
            ),
          action("fixed", L("Full power", "سطوع كامل"), false) +
            action("auto", L("Auto dimming", "ضبط تلقائي"))
        );
      if (mode === "track")
        show(
          L("Keeping the light steady", "تثبيت مستوى الإضاءة"),
          L(
            "As the sun returns, the controller can reduce LED power while keeping 500 lux.",
            "مع عودة الشمس، يقلّل المتحكّم قدرة المصابيح ويحافظ على ٥٠٠ لوكس."
          ),
          ""
        );
      if (mode === "clear")
        show(
          L("500 lux restored", "عادت الإضاءة إلى ٥٠٠ لوكس"),
          L(
            "In this daylight, automatic lighting needs 48 W instead of 240 W. Now check the third floor.",
            "في ضوء النهار الحالي تستهلك الإضاءة التلقائية ٤٨ واط بدلًا من ٢٤٠. افحص الطابق الثالث."
          ),
          arrow("next", L("Visit studio", "اذهب للاستوديو"))
        );
      return;
    }
    if (area === 4) {
      return finishGuide(show);
    }
    const idx = s.choice;
    const list = area === 1 ? s.checked : area === 2 ? s.metered : s.locks;
    const initial = [
      null,
      [
        L("Two desks are idle", "مكتبان غير مستخدمين"),
        L(
          "Inspect A, B and C. Put idle computers to sleep and keep the upload running.",
          "افحص الحواسيب الثلاثة. فعّل السكون للخاملة وحافظ على استمرار رفع الملف."
        ),
      ],
      [
        L("Trace the hidden load", "تتبّع الاستهلاك الخفي"),
        L(
          "Tap each meter to measure power. Find the device drawing standby power with no work queued.",
          "اضغط على كل عدّاد. حدّد الجهاز الذي يسحب قدرة في وضع الانتظار دون مهام معلّقة."
        ),
      ],
      [
        L("Protect two essential circuits", "احمِ دائرتين أساسيتين"),
        L(
          "Inspect all three circuits. Lock essential power on, then turn off the decorative lighting.",
          "افحص الدوائر الثلاث. ثبّت تغذية الدوائر الأساسية ثم أطفئ إضاءة الزينة."
        ),
      ],
    ][area];
    const complete = [
      null,
      [
        L("Upload protected", "تمت حماية رفع الملف"),
        L(
          "Two computers are asleep. Computer demand fell from 325 W to 155 W.",
          "دخل حاسوبان في السكون. انخفضت قدرة الحواسيب من ٣٢٥ إلى ١٥٥ واط."
        ),
        L("Find standby loads", "افحص وضع الانتظار"),
      ],
      [
        L("Printer in eco mode", "الطابعة في وضع التوفير"),
        L(
          "The printer now draws 2 W. The network and backup are still running.",
          "تستهلك الطابعة الآن واطين. لا تزال الشبكة والنسخة الاحتياطية تعملان."
        ),
        L("Check essential power", "افحص الأنظمة الحيوية"),
      ],
      [
        L("Essential power secured", "تم تأمين الأنظمة الحيوية"),
        L(
          "Exit lighting and server cooling remain on. The sculpture is off, saving 120 W.",
          "بقيت إضاءة المخارج وتبريد الخوادم قيد التشغيل. وفّر إطفاء المنحوتة ١٢٠ واط."
        ),
        L("Return to lobby", "عُد إلى الردهة"),
      ],
    ][area];
    if (done(s, area))
      return show(complete[0], complete[1], arrow("next", complete[2]));
    const names = items()[area];
    for (let i = 0; i < 3; i++) {
      const checked = list[i],
        active = idx === i;
      const label =
        checked && area !== 2
          ? svg("ok")
          : area === 1
            ? "ABC"[i]
            : area === 2 && checked
              ? bdi(loads[i].watts + " W")
              : svg("aim");
      pins.insertAdjacentHTML(
        "beforeend",
        button(
          "pick" + i,
          names[i],
          label,
          "pin" +
            (checked ? " log" : "") +
            (active ? " selected" : "") +
            (area === 2 ? " wide" : "")
        )
      );
      const pin = pins.lastElementChild;
      pin.point = target(area, i);
      pin.point.y = area === 3 ? 1.71 : 1.86;
      pin.setAttribute("aria-pressed", String(active));
    }
    const progress =
      loc +
      " &nbsp; " +
      bdi(list.filter(Boolean).length + " / " + (area === 3 ? 2 : 3));
    if (idx < 0) return show(initial[0], initial[1], "", progress);
    let title = names[idx],
      desc,
      controls = "";
    if (area === 1) {
      title += " · " + bdi((s.asleep[idx] ? 5 : desks[idx].watts) + " W");
      desc =
        idx === 1
          ? L(
              "An upload is 68% complete. The workstation is processing files.",
              "اكتمل رفع ٦٨٪ من الملف. لا يزال الحاسوب يعالج البيانات."
            )
          : L(
              "Idle for " + desks[idx].idle + " minutes. No background tasks.",
              "خامل منذ " + desks[idx].idle + " دقيقة. لا مهام في الخلفية."
            );
      if (!list[idx])
        controls =
          action("sleep", L("Sleep", "سكون")) +
          action("keep", L("Keep on", "أبقه يعمل"), false);
      else
        desc = s.asleep[idx]
          ? L(
              "Sleeping. Inspect another desk.",
              "في وضع السكون. افحص مكتبًا آخر."
            )
          : L(
              "Upload running. Check another desk.",
              "رفع الملف مستمر. افحص مكتبًا آخر."
            );
    } else if (area === 2) {
      title += " · " + bdi(loads[idx].watts + " W");
      desc = [
        L(
          "Live network traffic. The studio upload uses this router.",
          "ينقل الموجّه بيانات الرفع من الاستوديو."
        ),
        L(
          "Standby. The print queue is empty. Eco mode keeps wake-on-print enabled.",
          "في وضع الانتظار وقائمة الطباعة فارغة. يستيقظ الجهاز تلقائيًا عند طلب الطباعة."
        ),
        L(
          "Writing files. The scheduled backup is active.",
          "تُكتب الملفات الآن. النسخ الاحتياطي المجدول جارٍ."
        ),
      ][idx];
      controls = action("eco", L("Set eco mode", "فعّل التوفير"));
    } else {
      title += " · " + bdi(circuits[idx].watts + " W");
      desc = [
        L(
          "Marks the evacuation route during an emergency.",
          "تدلّ على مسار الإخلاء في حالات الطوارئ."
        ),
        L(
          "The coloured rings decorate the gallery. Separate fixtures light the route.",
          "تزيّن الحلقات الملوّنة المعرض. تضيء مصابيح مستقلة مسار الحركة."
        ),
        L(
          "Removes heat from equipment that runs continuously.",
          "يزيل الحرارة عن الأجهزة التي تعمل باستمرار."
        ),
      ][idx];
      if (list[idx])
        desc = L(
          "Power locked on. Inspect the next circuit.",
          "تم تثبيت التغذية. افحص الدائرة التالية."
        );
      else
        controls =
          action("lock", L("Protect", "احمِ الدائرة")) +
          action("off", L("Switch off", "إيقاف"), false);
    }
    show(title, copy()[feedback] || desc, controls, progress);
  }
  function finishGuide(show) {
    const r = report(s);
    if (mode === "sync") {
      show(
        L("Commit the new settings", "اعتمد الإعدادات الجديدة"),
        L(
          "Review the five changes on the lobby display. Both protected circuits must stay on.",
          "راجع التغييرات الخمسة على شاشة الردهة. يجب أن تظل الدائرتان المحميتان قيد التشغيل."
        ),
        arrow("sync", L("Sync building", "زامن المبنى"))
      );
    } else if (mode === "finished") {
      show(
        L("Mission complete", "اكتملت المهمة"),
        L(
          "Power for the monitored equipment fell by ",
          "انخفضت قدرة الأجهزة التي فحصتها بمقدار "
        ) +
          bdi(kW(r.saved)) +
          " · " +
          bdi(r.percent + "%") +
          ". " +
          L(
            "Both critical systems stayed on.",
            "بقي النظامان الحيويان قيد التشغيل."
          ),
        actionButtons(),
        L("Dubai · Simulated results", "دبي · نتائج المحاكاة")
      );
    }
    const labels = [
      L("Meeting room", "قاعة الاجتماعات"),
      L("Lighting", "الإضاءة"),
      L("Computers", "الحواسيب"),
      L("Devices", "الأجهزة"),
      L("Circuits", "الدوائر"),
    ];
    const rows = r.rows
      .map(
        ([a, b], i) =>
          "<div><span>" +
          labels[i] +
          '</span><b dir="ltr">' +
          a +
          " → " +
          b +
          " W</b></div>"
      )
      .join("");
    values.hidden = false;
    values.innerHTML =
      '<div class="ledger"><small>' +
      L("Monitored power · Before and after", "القدرة المراقبة · قبل وبعد") +
      "</small>" +
      rows +
      '<div class="total"><span>' +
      L("Total", "المجموع") +
      '</span><b dir="ltr">' +
      kW(r.before) +
      " → " +
      kW(r.after) +
      "</b></div></div>";
  }
  function actionButtons() {
    return button("restart", L("Play again", "العب مجددًا"));
  }
  function updateLux() {
    if (area !== 0 || mode === "meter" || !reading || values.hidden) return;
    const html = [
      [
        L("Daylight", "ضوء النهار"),
        Math.round(mix(daylight, 180, cloud)) + " lx",
      ],
      [L("Total light", "شدة الإضاءة"), reading.lux + " lx"],
      [L("LED power", "قدرة الإضاءة"), reading.power + " W"],
    ]
      .map(
        ([name, v]) =>
          "<div><small>" + name + '</small><b dir="ltr">' + v + "</b></div>"
      )
      .join("");
    if (values.innerHTML !== html) values.innerHTML = html;
  }
  function sound(ok) {
    cue(ok ? 622 : 231, 0.21, 0.16, ok ? 883 : 175);
  }
  function tap(id) {
    if (["walking", "approach", "depart", "fade"].includes(mode)) return;
    if (id === "sample" && mode === "meter") {
      enter("sample");
      cue(517, 0.22, 0.13, 864);
    }
    if (mode === "dimmer") {
      if (["more", "less"].includes(id)) {
        adjust(s, s.level + (id === "more" ? 10 : -10));
        feedback = "";
        cue(330 + s.level * 3, 0.09);
        guide();
      }
      if (id === "test") {
        const f = calibrate(s);
        sound(f === "match");
        if (f === "match") enter("cloud");
        else {
          feedback = f;
          guide();
        }
      }
    }
    if (id === "fixed" && mode === "auto") {
      feedback = "fixed";
      sound(false);
      guide();
    }
    if (id === "auto" && mode === "auto") {
      s.automatic = true;
      enter("track");
      sound(true);
    }
    if (mode === "inspect" && area > 0 && area < 4) {
      const pick = /^pick[0-2]$/.test(id);
      const result = decide(
        s,
        area,
        pick ? Number(id[4]) : s.choice,
        pick ? "inspect" : id
      );
      if (result !== "blocked") {
        feedback = result;
        if (result === "read") cue(510 + 110 * s.choice, 0.105);
        else sound(result === "complete" || result === "saved");
        guide();
      }
    }
    if (id === "next" && done(s, area)) {
      if (area === 0 && mode === "clear") transition(1);
      else if (area === 3) transition(4);
      else if (mode === "inspect" && (area === 1 || area === 2))
        enter("depart");
    }
    if (id === "sync" && mode === "sync" && sync(s)) enter("syncing");
  }
  function key(key) {
    if (document.activeElement.tagName === "INPUT" && key.startsWith("Arrow"))
      return;
    if (mode === "inspect" && /^[123]$/.test(key))
      tap("pick" + (Number(key) - 1));
    if (
      mode === "dimmer" &&
      ["ArrowLeft", "ArrowDown", "ArrowUp", "ArrowRight"].includes(key)
    )
      tap(key === "ArrowLeft" || key === "ArrowDown" ? "less" : "more");
    if (key === "Enter" || key.toLowerCase() === "e") {
      if (mode === "auto" || (mode === "inspect" && !done(s, area))) return;
      tap(
        {
          meter: "sample",
          dimmer: "test",
          clear: "next",
          inspect: "next",
          sync: "sync",
        }[mode]
      );
    }
  }
  function lobbyReadout(progress) {
    const c = directory.image.getContext("2d"),
      r = report(s);
    c.fillStyle = "#092d34";
    c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    c.fillStyle = "#a4edda";
    c.textAlign = "center";
    c.font = "bold 52px sans-serif";
    c.fillText(kW(r.before) + "  →  " + kW(r.after), 380, 95);
    for (let i = 0; i < 2; i++) {
      c.fillStyle = "#21505a";
      c.fillRect(80, 160 + i * 77, 605, 42);
      c.fillStyle = i ? "#86e6ca" : "#ffcd76";
      c.fillRect(
        80,
        160 + i * 77,
        i ? 605 * (1 - (progress * r.saved) / r.before) : 605,
        42
      );
    }
    c.fillStyle = "#f7f2dc";
    c.fillText(
      (progress === 1 ? "✓  " : "") + Math.round(progress * r.percent) + "%",
      380,
      366
    );
    directory.needsUpdate = true;
  }
  let arm = 0;
  function update(dt, time) {
    elapsed += dt;
    if (fade) {
      if (!wasHere) {
        curtain.style.opacity = ease(elapsed / 0.36);
        if (elapsed < 0.36) return;
        wasHere = true;
        spawn();
      }
      curtain.style.opacity = 1 - ease(elapsed / 0.42);
      if (elapsed >= 0.42) fade = false;
    }
    if (mode === "approach" || mode === "depart") {
      curtain.style.opacity = ease(elapsed / 0.19);
      if (elapsed >= 0.19) {
        first = true;
        fade = true;
        wasHere = true;
        if (mode === "approach") enter("inspect");
        else nextStation();
      }
    }
    if (mode === "walking") walk(dt);
    if (mode === "sample" && elapsed > 0.92) enter("dimmer");
    if (mode === "cloud") {
      cloud = ease(elapsed / 2.3);
      if (elapsed >= 2.3) enter("auto");
    }
    if (mode === "track") {
      cloud = 1 - ease((elapsed - 0.54) / 2.68);
      if (elapsed > 3.32) enter("clear");
    }
    if (mode === "syncing") {
      if (elapsed >= 0.47 && elapsed - dt < 0.47) cue(852);
      lobbyReadout(ease((elapsed - 0.49) / 1.91));
      if (elapsed > 2.52) {
        cue(480, 0.64, 0.2, 968);
        enter("finished");
      }
    }
    if (area === 0) {
      reading = hall.update(
        s,
        cloud,
        mode === "track" ? ease(elapsed / 0.5) : 1
      );
      updateLux();
      world.sun.intensity = 2.87 - 1.8 * cloud;
    } else if (area < 4) floor3.update(s, time);
    hall.trim.userData.settled = mode === "clear" || mode === "meter";
    floor3.trim.userData.settled = mode !== "walking" && elapsed > 1.6;
    hall.trim.visible =
      mode !== "dimmer" &&
      mode !== "cloud" &&
      mode !== "track" &&
      mode !== "auto" &&
      mode !== "clear";
    const touching = mode === "sample" || mode === "syncing";
    arm = touching ? ease(elapsed / 0.44) * ease((0.91 - elapsed) / 0.35) : 0;
    const inspect = mode === "inspect" || mode === "depart";
    noura.update(
      pose,
      time,
      arm,
      area === 4 ? world.directory.touch : V(0.82, 0.993, 0.121),
      0,
      inspect ? -0.16 : 0
    );
    noura.root.visible = !inspect;
    camera(dt);
  }
  function camera(dt) {
    const a = cam.aspect,
      portrait = a < 0.89,
      k = pose.cameraCentre;
    let from,
      to,
      fov = portrait ? 62 : 48;
    if (mode === "walking" || mode === "approach") {
      from = V(k.x + (portrait ? 0.38 : 0.86), 1.55, k.z + 3.07);
      to = V(k.x + 0.53, 1.01, k.z - 1.86);
    } else if (area === 0) {
      from = V(portrait ? 1.92 : 1.63, 1.63, portrait ? 2.66 : 1.92);
      to = V(0.736, 1.14, 0.07);
      fov = portrait ? 55 : 45;
      if (mode === "meter") {
        from = V(1.6, 1.42, 4.09);
        to = V(0.55, 1.07, -0.79);
      }
    } else if (area < 4) {
      const x = station(area);
      fov = portrait ? 56 : 44;
      const dist = Math.max(
        area === 3 ? 5.54 : innerHeight < 530 ? 4.8 : 4.19,
        2.11 / (Math.tan((fov * PI) / 360) * a)
      );
      from = V(x, 1.72, dist + (area === 3 ? -0.91 : 0));
      to = V(x, area === 3 ? 1.37 : 1.13, 0);
    } else {
      from = V(0.32, 1.9, 2.51);
      to = V(-0.93, 1.15, 0.96);
      if (portrait) {
        from = V(0.55, 2.22, 3.71);
        to = V(-0.8, 1.31, 0.99);
      }
      if (mode === "finished") {
        from = V(0.38, 1.83, portrait ? 5.33 : 4.43);
        to = V(portrait ? -1.2 : -1.49, 1.22, -0.63);
      }
    }
    const alpha = first ? 1 : 1 - Math.exp(-dt * 6);
    first = false;
    eye.lerp(from, alpha);
    focus.lerp(to, alpha);
    cam.position.copy(eye);
    cam.lookAt(focus);
    cam.fov = mix(cam.fov, fov, alpha);
    cam.setViewOffset(
      innerWidth,
      innerHeight,
      0,
      (portrait ? 0.082 : 0.054) * innerHeight,
      innerWidth,
      innerHeight
    );
    cam.updateMatrixWorld();
    positionPins();
  }
  // Each device and its external meter share a hit volume. The projected
  // buttons provide the same actions for keyboard and touch users.
  const ray = new Raycaster(),
    bounds = new Box3();
  function point(x, y) {
    if (mode !== "inspect" || done(s, area)) return;
    ray.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      cam
    );
    for (let i = 0; i < 3; i++) {
      const center = target(area, i);
      if (area === 3) center.set(center.x, 1.33, -0.79);
      if (area === 2) center.set(center.x, 1.16, 0.19);
      bounds.setFromCenterAndSize(
        center,
        area === 3 ? V(1.27, 2.66, 0.36) : V(1.22, 0.99, 1)
      );
      if (ray.ray.intersectsBox(bounds)) {
        tap("pick" + i);
        return;
      }
    }
  }
  return { begin, reset, render, tap, update, key, point };
}
const PI = Math.PI;
