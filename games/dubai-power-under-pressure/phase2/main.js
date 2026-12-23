import { extension } from "./audit.js";
import * as T from "three";
import { V } from "../../troubled-waters/world.js";
import { building } from "./building.js";
import { investigator } from "./noura.js";
import {
  lobbyRoute,
  stairRoute,
  turnAtPanel,
  roomRoute,
  poseAt,
  roomStart,
  start,
  dock,
  panel,
  ease,
  mix,
  clamp,
  evolve,
} from "./motion.js";
import { audio, ambience, cue, footfall } from "./sounds.js";
const $ = s => document.querySelector(s),
  view = $("canvas"),
  hud = $("#guide"),
  tools = $("#tools"),
  head = $("header"),
  pins = $("#targets"),
  values = $("#values"),
  splash = $("#splash");
const pending = [];
let audit;
let armLift = 0,
  handPoint = null,
  doorOpened = false;
let ar = false,
  mute = false,
  stage = "intro",
  ready = false,
  loading = false,
  time = 0,
  elapsed = 0,
  state,
  renderer,
  scene,
  cam,
  world,
  noura,
  pose,
  route,
  index,
  stepTime,
  press,
  previous = 0,
  frame = 0,
  thermal = false,
  found = new Set(),
  note = "",
  introCam = true;
const L = (en, arabic) => (ar ? arabic : en);
const icons = {
  arr: "M4 12h16m-7-7 7 7-7 7",
  aim: "M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6m9-7v8m-4-4h8",
  ok: "M4 13l5 5L20 6",
  sound: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",
  mute: "M3 9h4l5-4v14l-5-4H3zM17 10l5 5m-5 0 5-5",
  again: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  tower: "M3 21h18M6 21V9l5-3v15m3-17 4-2v19M8 12v1m0 3v1m8-9v1m0 3v1m0 3v1",
  up: "M5 12h14M12 5v14",
  down: "M5 12h14",
  walk: "M7 19l4-6 3 2 3 6M5 11l4-3h5l5 5M13 9l-2 4M14 4a1.5 1.5 0 1 0 0 .01",
};
const svg = id =>
  '<svg class="' +
  id +
  '" aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[id] +
  '"/></svg>';
const button = (id, label, inner = label, css = "primary") =>
  '<button class="' +
  css +
  '" data-cmd="' +
  id +
  '" aria-label="' +
  label +
  '" title="' +
  label +
  '">' +
  inner +
  "</button>";
const arrow = (id, text) => button(id, text, text + svg("arr"));
const words = () => ({
  sound: mute ? L("Enable sound", "تشغيل الصوت") : L("Mute", "كتم الصوت"),
  restart: L("Restart mission", "إعادة المهمة"),
  enter: L("Enter the lobby", "ادخل الردهة"),
  walk: L("Walk to the display", "اذهب إلى الشاشة"),
  touch: L("Select floor 2", "اختر الطابق الثاني"),
  climb: L("Take the stairs", "اصعد الدرج"),
  scan: L("Raise scanner", "ارفع الكاميرا"),
  table: L("Scan tabletop", "افحص الطاولة"),
  vent: L("Scan vent", "افحص فتحة التكييف"),
  panel: L("Go to controls", "اتجه إلى لوحة التحكم"),
  up: L("Raise target", "ارفع درجة الضبط"),
  down: L("Lower target", "اخفض درجة الضبط"),
  shade: L("Lower shades", "اخفض الستائر"),
  review: L("View results", "اعرض النتيجة"),
});
function hudText(n, kicker, title, copy = "", actions = "") {
  hud.innerHTML =
    '<div class="step">' +
    Array.from({ length: 11 }, (_, i) => i + 1)
      .map(k => '<i class="' + (k <= n ? "on" : "") + '"></i>')
      .join("") +
    '</div><div class="pane"><div><div class="micro">' +
    kicker +
    "</div><h2>" +
    title +
    "</h2><p>" +
    copy +
    "</p></div>" +
    (actions ? '<div class="row">' + actions + "</div>" : "") +
    "</div>";
}
function guide() {
  renderGuide();
  if (ready) positionPins();
  ambience(stage !== "intro", stage === "rolling", mute);
}
function renderGuide() {
  document.documentElement.lang = L("en", "ar");
  document.documentElement.dir = L("ltr", "rtl");
  const w = words(),
    first = stage === "intro";
  tools.innerHTML =
    button("lang", L("العربية", "English"), undefined, "") +
    button("mute", w.sound, svg(mute ? "mute" : "sound"), "") +
    (first ? "" : button("restart", w.restart, svg("again"), ""));
  splash.hidden = !first;
  head.hidden = first;
  hud.hidden =
    first ||
    ["approach", "climb", "landing", "walkPanel", "lower", "raise"].includes(
      stage
    );
  pins.replaceChildren();
  values.hidden = ![
    "thermo",
    "blinds",
    "rolling",
    "observe",
    "result",
  ].includes(stage);
  if (stage === "audit") {
    audit.render();
    return;
  }
  if (first) {
    $("#coverCopy").innerHTML =
      '<div class="micro">' +
      L(
        "Dubai &nbsp; / &nbsp; Mission 02",
        "دبي &nbsp; / &nbsp; المهمة الثانية"
      ) +
      "</div><h1>" +
      L("Power Under<br><em>Pressure</em>", "الطاقة تحت<br><em>الضغط</em>") +
      "</h1><p>" +
      L(
        "The office is nearly empty, yet power demand is climbing. Help Noura find the cause before the next meeting.",
        "المكاتب شبه خالية، لكن الطلب على الكهرباء يزداد. ساعد نورة على اكتشاف السبب قبل الاجتماع القادم."
      ) +
      "</p>" +
      arrow(
        "enter",
        loading ? L("Preparing the lobby…", "جارٍ تجهيز الردهة…") : w.enter
      );
    $("[data-cmd=enter]").id = "launch";
    $("#launch").disabled = loading;
    return;
  }
  const lobby = world.lobby.visible;
  head.innerHTML =
    svg("tower") +
    "<div><small>" +
    L("Dubai", "دبي") +
    " &nbsp; / &nbsp; " +
    (lobby ? "01" : "02") +
    "</small>" +
    (lobby ? L("Lobby", "الردهة") : L("Meeting room", "قاعة الاجتماعات")) +
    "</div>";
  const floor = L("Energy display", "شاشة الطاقة"),
    clue = L("Surface scans", "فحص الأسطح"),
    cool = L("Cooling", "التبريد"),
    sun = L("Solar heat", "حرارة الشمس");
  const pin = (id, p, logged = false) => {
    pins.insertAdjacentHTML(
      "beforeend",
      button(
        id,
        w[id],
        svg(logged ? "ok" : "aim"),
        "pin" + (logged ? " log" : "")
      )
    );
    pins.lastElementChild.point = p;
  };
  const hot = L(
    "Sunlight is warming the table. The shades can block direct sun.",
    "تسخّن الشمس سطح الطاولة. يمكن للستائر حجب أشعتها المباشرة."
  );
  const cold = L(
    "The air vent is cold. Check the thermostat to find the cooling target.",
    "فتحة التكييف باردة. افحص منظّم الحرارة لمعرفة درجة الضبط."
  );
  switch (stage) {
    case "arrival":
      hudText(
        1,
        floor,
        L("Which floor needs help?", "أي طابق يحتاج إلى المساعدة؟"),
        L(
          "Check the lobby display for a spike in power demand.",
          "تفقّد شاشة الردهة لمعرفة أين ارتفع الطلب على الكهرباء."
        ),
        arrow("walk", w.walk)
      );
      pin("walk", world.directory.touch);
      break;
    case "approach":
      hudText(1, floor, L("Approaching the display", "التوجّه إلى الشاشة"));
      break;
    case "display":
      hudText(
        1,
        floor,
        L("Where is demand highest?", "أين يبلغ الطلب أعلى مستوى؟"),
        L(
          "Compare the three readings. Choose the floor closest to its power limit.",
          "قارن القراءات الثلاث واختر الطابق الأقرب إلى حدّ قدرته الكهربائية."
        ),
        [1, 2, 3]
          .map(n =>
            button(
              n === 2 ? "touch" : "floor" + n,
              L("Floor ", "الطابق ") + n,
              "0" + n,
              ""
            )
          )
          .join("")
      );
      break;
    case "stairs":
      hudText(
        2,
        L("Route confirmed", "تم تحديد المسار"),
        L("Investigate the meeting room", "استكشف قاعة الاجتماعات"),
        L(
          "Floor 2 is at 91% of capacity, even with nobody in the meeting room.",
          "بلغ الحمل في الطابق الثاني ٩١٪ رغم أن قاعة الاجتماعات خالية."
        ),
        arrow("climb", w.climb)
      );
      break;
    case "climb":
      hudText(
        2,
        L("Floor 2", "الطابق الثاني"),
        L("On the way to the meeting room", "في الطريق إلى قاعة الاجتماعات")
      );
      break;
    case "room":
      hudText(
        3,
        clue,
        L("Sunlight and cold air", "ضوء الشمس والهواء البارد"),
        L(
          "Use the thermal camera to compare surface temperatures.",
          "استخدم الكاميرا الحرارية لمقارنة درجات حرارة الأسطح."
        ),
        arrow("scan", w.scan)
      );
      break;
    case "raise":
      hudText(3, clue, L("Focusing the camera", "ضبط الكاميرا"));
      break;
    case "scan": {
      let actions = button(
        "mode",
        thermal ? L("Normal view", "عرض عادي") : L("Thermal view", "عرض حراري"),
        undefined,
        ""
      );
      if (thermal) {
        pin("table", V(-1, 0.818, 0.17), found.has("table"));
        pin("vent", V(-0.43, 2.9, -2.43), found.has("vent"));
      }
      if (found.size === 2) actions += arrow("panel", w.panel);
      hudText(
        3,
        clue + ' &nbsp; <bdi dir="ltr">' + found.size + " / 2</bdi>",
        thermal
          ? L("Thermal camera", "الكاميرا الحرارية")
          : L("Visible light", "الضوء المرئي"),
        !thermal
          ? L(
              "Compare the sunlight on the table. Return to thermal view to scan.",
              "لاحظ موضع ضوء الشمس ثم عُد إلى العرض الحراري للفحص."
            )
          : note === "table"
            ? hot
            : note === "vent"
              ? cold
              : L(
                  "Tap the table and the vent. Yellow shows warmth, blue shows cold.",
                  "اضغط على الطاولة وفتحة التكييف. الأصفر دافئ والأزرق بارد."
                ),
        actions
      );
      break;
    }
    case "walkPanel":
      hudText(
        4,
        cool,
        L("Approaching the controls", "التوجّه إلى لوحة التحكم")
      );
      break;
    case "thermo":
      hudText(
        4,
        cool,
        L("Set the target for the meeting", "اضبط الحرارة للاجتماع"),
        L(
          "The room is booked for 24°C. Adjust the wall thermostat.",
          "درجة الحرارة المطلوبة هي ٢٤ مئوية. اضبط المنظّم على الحائط."
        ),
        button("down", w.down, svg("down"), "") +
          '<strong dir="ltr">' +
          state.set +
          "°C</strong>" +
          button("up", w.up, svg("up"))
      );
      break;
    case "blinds":
      hudText(
        5,
        sun,
        L("Keep daylight, cut glare", "خفّف الوهج واحتفظ بضوء النهار"),
        L(
          "The setpoint is 24°C. Lower the translucent shades to limit solar heat.",
          "ضبطت الحرارة على ٢٤ درجة. اخفض الستائر الشفافة للحد من حرارة الشمس."
        ),
        button("shade", w.shade)
      );
      break;
    case "rolling":
      hudText(5, sun, L("Watch the sunlight recede", "راقب انحسار أشعة الشمس"));
      break;
    case "observe":
      hudText(
        6,
        L("Simulation  ·  30×", "محاكاة  ·  ٣٠×"),
        L("Check the power meter", "راقب عدّاد القدرة"),
        L(
          "The starting demand was 2.60 kW. The room temperature changes gradually.",
          "بدأت القدرة عند ٢٫٦٠ كيلوواط. تتغيّر حرارة الغرفة تدريجيًا."
        ),
        elapsed >= 3 ? arrow("review", w.review) : ""
      );
      break;
    case "result":
      hudText(
        6,
        L("Room check complete", "اكتمل فحص القاعة"),
        L("Less cooling, less glare", "تبريد أقل ووهج أقل"),
        L(
          "Simulated demand fell from 2.60 to ",
          "انخفضت القدرة في المحاكاة من ٢٫٦٠ إلى "
        ) +
          "<bdi>" +
          state.power.toFixed(2) +
          " kW</bdi>. " +
          L(
            "The shades blocked direct sun and the AC now has a higher target.",
            "حجبت الستائر الشمس المباشرة وارتفعت درجة ضبط المكيّف."
          ),
        arrow("corridor", L("Check lighting", "افحص الإضاءة"))
      );
      break;
  }
}
function goto(s) {
  stage = s;
  elapsed = 0;
  guide();
}
let resolution = 1;
function resize() {
  if (!renderer) return;
  const w = innerWidth,
    h = innerHeight;
  renderer.setPixelRatio(
    Math.min(1.6, devicePixelRatio, Math.sqrt(1600000 / (w * h)) * resolution)
  );
  renderer.setSize(w, h, false);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
}
function begin() {
  audit?.reset();
  world.lobby.visible = true;
  world.room.visible = false;
  setHeat(false);
  introCam = true;
  armLift = 0;
  handPoint = null;
  doorOpened = false;
  world.directory.open(0);
  state = { shade: 0, set: 18, power: 2.6, air: 21 };
  world.office.updateSet(18);
  world.office.controls.forEach(b => (b.position.z = 0.101));
  world.office.rocker.rotation.x = 0;
  found.clear();
  note = "";
  pending.length = 0;
  press = route = null;
  pose = rest(start);
  $("#curtain").style.opacity = 0;
  $("#message").hidden = true;
  goto("arrival");
  cue(390, 0.28, 0.16, 530);
}
async function launch() {
  if (loading) return;
  loading = true;
  guide();
  try {
    await Promise.all([
      $("#sky").decode(),
      $("#noura").decode(),
      document.fonts.ready,
    ]);
    if (!ready) {
      renderer = new T.WebGLRenderer({
        canvas: view,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      const gl = renderer.getContext(),
        dbg = gl.getExtension("WEBGL_debug_renderer_info");
      if (
        dbg &&
        /swiftshader|llvmpipe|software/i.test(
          gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
        )
      )
        resolution = 0.52;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      scene = new T.Scene();
      cam = new T.PerspectiveCamera(48, 1, 0.035, 85);
      resize();
      world = building(scene);
      if (resolution < 1) world.sun.shadow.mapSize.set(768, 768);
      noura = investigator(scene);
      ready = true;
    }
    begin();
    previous = performance.now();
    frame = requestAnimationFrame(loop);
  } catch (e) {
    console.error(e);
    $("#message").style.zIndex = 6;
    msg(
      L(
        "Unable to start 3D. Enable WebGL 2 and try again.",
        "تعذّر تشغيل العرض ثلاثي الأبعاد. فعّل WebGL 2 وأعِد المحاولة."
      ),
      10000
    );
  } finally {
    loading = false;
    guide();
  }
}
function rest(center) {
  const p = poseAt([center, center], 0, 0);
  p.swing = 0;
  return p;
}
function move(r, s) {
  route = r;
  index = stepTime = 0;
  goto(s);
}
function walk(dt) {
  stepTime += dt;
  const duration = () => route[index + 1].duration ?? 0.418;
  while (stepTime >= duration()) {
    stepTime -= duration();
    index++;
    if (index === route.length - 1) {
      pose = rest(route.at(-1));
      route = null;
      if (stage === "observe") return;
      if (stage === "climb") {
        goto("landing");
        hud.hidden = true;
      } else goto(stage === "approach" ? "display" : "thermo");
      return;
    }
    footfall(route[index].y > 0 && route[index].y < 3.4, index % 2);
  }
  pose = poseAt(route, index, stepTime / duration());
}
function setHeat(enabled) {
  thermal = enabled;
  world.office.thermal(enabled);
}
let toast;
function msg(s, ms = 1450) {
  clearTimeout(toast);
  $("#message").textContent = s;
  $("#message").hidden = false;
  toast = setTimeout(() => ($("#message").hidden = true), ms);
}
function tap(id) {
  if (id === "lang") {
    ar = !ar;
    guide();
    return;
  }
  if (id === "mute") {
    mute = !mute;
    audio();
    ambience(stage !== "intro", stage === "rolling", mute);
    guide();
    return;
  }
  if (id === "enter") {
    audio();
    ambience(false, false, mute);
    launch();
    return;
  }
  if (id === "restart") {
    begin();
    return;
  }
  if (stage === "audit") {
    audit.tap(id);
    return;
  }
  if (stage === "result" && id === "corridor") {
    audit ??= extension({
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
    });
    stage = "audit";
    audit.begin(state.power);
    return;
  }
  if (press) {
    if (stage === "thermo" && ["up", "down"].includes(id) && pending.length < 5)
      pending.push(id);
    return;
  }
  if (id === "walk" && stage === "arrival") move(lobbyRoute(), "approach");
  if (stage === "display" && ["floor1", "floor3"].includes(id))
    msg(
      (id === "floor1" ? "22%" : "32%") +
        " · " +
        L(
          "Another floor is closer to its limit.",
          "هناك طابق آخر أقرب إلى الحدّ الأقصى."
        )
    );
  if (id === "touch" && stage === "display")
    press = { id, t: 0, target: world.directory.touch };
  if (id === "climb" && stage === "stairs") move(stairRoute(), "climb");
  if (id === "scan" && stage === "room") {
    goto("raise");
    cue(480, 0.25, 0.11, 860);
  }
  if (stage === "scan") {
    if (id === "mode") {
      setHeat(!thermal);
      guide();
      cue(522);
      return;
    }
    if (thermal && ["table", "vent"].includes(id)) {
      found.add(id);
      note = id;
      guide();
      cue(760, 0.22, 0.16, 1120);
    }
    if (id === "panel" && found.size === 2) {
      setHeat(false);
      goto("lower");
    }
  }
  if (stage === "thermo" && ["up", "down"].includes(id)) {
    if (id === "down" && state.set === 18) {
      msg(L("Already at the lowest setting", "أدنى درجة ضبط"));
      return;
    }
    press = { id, t: 0, target: V(id === "up" ? 2.276 : 2.124, 1.175, 1.598) };
  }
  if (id === "shade" && stage === "blinds")
    press = { id, t: 0, target: V(2.2, 0.972, 1.557) };
  if (id === "review" && stage === "observe" && elapsed >= 3) {
    goto("result");
    cue(523, 0.52, 0.19, 784);
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) tap(b.dataset.cmd);
});
view.addEventListener("pointerup", e => {
  if (!ready) return;
  if (stage === "audit") {
    audit.point(e.clientX, e.clientY);
    return;
  }
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (2 * e.clientY) / innerHeight
    ),
    cam
  );
  const intersects = (center, size) =>
    !!ray.ray.intersectBox(
      new T.Box3().setFromCenterAndSize(center, size),
      V()
    );
  if (stage === "display") {
    const screen = world.directory.screen;
    const hit = ray.intersectObject(screen, false)[0];
    if (hit)
      tap(hit.uv.y > 0.65 ? "floor3" : hit.uv.y < 0.35 ? "floor1" : "touch");
  }
  if (
    stage === "thermo" &&
    intersects(V(2.2, 1.175, 1.596), V(0.346, 0.128, 0.09))
  )
    tap(
      ray.ray.intersectPlane(new T.Plane(V(0, 0, 1), -1.59), V()).x > 2.2
        ? "up"
        : "down"
    );
  if (stage === "blinds" && intersects(V(2.2, 0.972, 1.56), V(0.26, 0.17, 0.1)))
    tap("shade");
  if (stage === "scan" && thermal) {
    if (intersects(V(-0.43, 2.9, -2.48), V(2.7, 0.33, 0.24))) tap("vent");
    else if (intersects(V(-0.7, 0.76, 0), V(4, 0.15, 1.65))) tap("table");
    else
      msg(
        L(
          "Aim at the table or the ceiling vent",
          "وجّه الكاميرا إلى الطاولة أو فتحة التكييف"
        )
      );
  }
});
addEventListener("keydown", e => {
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "Enter" && document.activeElement.tagName === "BUTTON") return;
  if (stage === "audit") {
    audit.key(e.key);
    return;
  }
  const ids = {
    intro: "enter",
    arrival: "walk",
    display: "touch",
    stairs: "climb",
    room: "scan",
    scan: found.size === 2 ? "panel" : !found.has("table") ? "table" : "vent",
    thermo: "up",
    blinds: "shade",
    observe: "review",
    result: "corridor",
  };
  if (["Enter", "e", "E"].includes(e.key) && ids[stage]) tap(ids[stage]);
  if (stage === "thermo" && ["ArrowUp", "ArrowDown"].includes(e.key))
    tap(e.key === "ArrowUp" ? "up" : "down");
  if (stage === "scan" && e.key.toLowerCase() === "f") tap("mode");
});
function animatePress(dt) {
  if (!press) return 0;
  const key = press.id;
  press.t += dt / (key === "touch" ? 0.83 : 0.5);
  const p = press.t,
    r = ease(p / 0.47) * ease((1 - p) / 0.38);
  if (key === "shade") world.office.rocker.rotation.x = 0.11 * r;
  if (key === "up" || key === "down")
    world.office.controls[key === "up" ? 1 : 0].position.z = 0.101 - 0.004 * r;
  if (p >= 0.47 && !press.fired) {
    press.fired = true;
    cue(770, 0.112, 0.16, 410);
    if (key === "up" || key === "down") {
      state.set += key === "up" ? 1 : -1;
      world.office.updateSet(state.set);
      guide();
    }
  }
  if (p >= 1) {
    press = null;
    if (key === "touch") goto("stairs");
    if (key === "shade") goto("rolling");
    if (key === "up" && state.set === 24) {
      pending.length = 0;
      goto("blinds");
    }
    while (pending.length && !press) tap(pending.shift());
  }
  return r;
}
const eye = V(),
  focus = V();
function camera(dt) {
  const narrow = cam.aspect < 0.86,
    k = pose.cameraCentre;
  let from,
    to,
    fov = 47;
  if (stage === "arrival" || stage === "approach") {
    from = V(k.x + 1.09, 1.48, k.z + 3.51);
    to = V(0.05, 0.934, k.z - 1.72);
    fov = 49;
  } else if (stage === "display" || stage === "stairs") {
    if (stage === "display") {
      from = V(0.18, 1.855, 2.042);
      to = V(-0.73, 1.1, 0.96);
      fov = 43;
    } else {
      from = V(-0.52, 1.62, 5.36);
      to = V(1.28, 1.18, -0.73);
      fov = 53;
    }
  } else if (stage === "climb" || stage === "landing") {
    // Keep both feet framed during the lateral walk, then raise the
    // sightline smoothly toward the landing on the approach.
    const approach = ease((1.35 - k.z) / 2.45);
    from = V(
      k.x + 0.61,
      k.y + mix(0.91, 1.12, approach),
      k.z + mix(3.86, 3.29, approach)
    );
    to = V(
      narrow ? k.x + 0.52 : mix(k.x, 2.18, 0.78),
      k.y + mix(0.4, 0.76, approach),
      k.z - 1.59
    );
    fov = 53;
  } else if (
    stage === "room" ||
    stage === "raise" ||
    stage === "lower" ||
    stage === "walkPanel"
  ) {
    from = V(k.x + 0.842, 1.52, k.z + 2.93);
    to = V(k.x + 1.38, 1.018, k.z - 1.69);
    fov = 54;
    if (stage === "walkPanel") {
      from.x = k.x + 0.44;
      to.x = k.x + 0.32;
    }
  } else if (stage === "scan") {
    from = V(-0.44, 1.79, 4.87);
    to = V(-0.44, 1.59, -0.2);
    fov = 48;
  } else if (stage === "thermo" || stage === "blinds") {
    from = V(2.546, 1.434, 2.515);
    to = V(2.21, 1.169, 1.58);
    fov = 46;
  } else {
    if (stage === "result") {
      from = V(1.86, 1.372, 4.445);
      to = V(1.135, 1.124, 2.85);
      fov = 42;
    } else {
      from = V(0.31, 1.51, 5.77);
      to = V(0.096, 1.14, -0.21);
      fov = 49;
    }
  }
  if (narrow) {
    if (["display", "thermo", "blinds"].includes(stage))
      fov = stage === "display" ? 82 : 60;
    else fov = stage === "scan" ? 61 : 66;
    if (["arrival", "approach", "room", "raise", "lower"].includes(stage)) {
      from.x = k.x + 0.41;
      to.x = k.x + 0.57;
    }
    if (stage === "result") {
      from = V(1.725, 1.36, 4.59);
      to = V(1.473, 1.08, 2.85);
      fov = 48;
    }
    if (stage === "display") from.x = 0.16;
    if (stage === "stairs") {
      from.x = -0.44;
      to.x = -0.23;
    }
    if (stage === "display") from.z += 0.48;
  }
  const lerp = introCam ? 1 : 1 - Math.exp(-dt * 6.6);
  introCam = false;
  eye.lerp(from, lerp);
  focus.lerp(to, lerp);
  cam.position.copy(eye);
  cam.lookAt(focus);
  cam.fov = mix(cam.fov, fov, lerp);
  cam.setViewOffset(
    innerWidth,
    innerHeight,
    0,
    (narrow ? 0.062 : 0.045) * innerHeight,
    innerWidth,
    innerHeight
  );
  cam.updateMatrixWorld();
  positionPins();
}
function positionPins() {
  for (const el of pins.children) {
    const v = el.point.clone().project(cam);
    el.style.left = 100 * (0.5 + v.x * 0.5) + "%";
    el.style.top = 100 * (0.5 - v.y * 0.5) + "%";
  }
}
function update(dt) {
  elapsed += dt;
  time += dt;
  if (stage === "audit") {
    audit.update(dt, time);
    return;
  }
  if (route) walk(dt);
  if (stage === "landing") {
    $("#curtain").style.opacity = ease(elapsed / 0.41);
    if (elapsed > 0.45) {
      world.lobby.visible = false;
      world.room.visible = true;
      introCam = true;
      pose = rest(roomStart);
      goto("room");
    }
  }
  if (!world.lobby.visible)
    $("#curtain").style.opacity =
      stage === "room" ? 1 - ease(elapsed / 0.47) : 0;
  if (stage === "raise" && elapsed > 0.8) {
    setHeat(true);
    goto("scan");
    introCam = true;
  }
  if (stage === "lower" && elapsed >= 0.86) move(roomRoute(), "walkPanel");
  const contact = animatePress(dt);
  if (press) {
    if (armLift === 0 || !handPoint) handPoint = press.target.clone();
    else handPoint.lerp(press.target, ease(press.t / 0.4));
  }
  // Keep the arm near the control between rapid taps. Retract only after
  // the final contact, including the last queued thermostat change.
  const nextReach = press ? Math.max(contact, Math.min(armLift, 0.84)) : 0;
  armLift = Math.max(nextReach, armLift - dt * 2.5);
  if (stage === "climb" || stage === "landing") {
    const open = ease((-pose.body.z - 7.68) / 1.35);
    world.directory.open(open);
    if (open > 0 && !doorOpened) {
      doorOpened = true;
      cue(321, 0.36, 0.064, 119);
    }
  }
  if (stage === "rolling") {
    state.shade = ease(elapsed / 3.25);
    if (elapsed >= 3.25) {
      state.shade = 1;
      route = turnAtPanel();
      index = stepTime = 0;
      goto("observe");
    }
  }
  if (stage === "observe" && elapsed >= 3 && elapsed - dt < 3) guide();
  if (
    ["thermo", "blinds", "rolling", "observe"].includes(stage) &&
    state.set > 18
  )
    evolve(state, dt);
  world.office.feed(state.shade);
  for (const floor of world.polish) {
    floor.visible =
      !thermal && !["thermo", "blinds", "display", "result"].includes(stage);
    floor.userData.settled =
      elapsed > 2.45 &&
      !route &&
      !press &&
      !["rolling", "climb", "raise"].includes(stage);
  }
  world.sun.intensity = 3.27 - 1.58 * state.shade;
  world.office.sunshine.value = 1 - ease((state.shade - 0.25) / 0.47);
  // Reach for the belt clip, lift the imager, then reverse the motion
  // on leaving its view before walking to the thermostat.
  const raise =
    stage === "raise"
      ? clamp(elapsed / 0.76)
      : stage === "lower"
        ? 1 - clamp(elapsed / 0.81)
        : 0;
  if (stage === "scan") noura.root.visible = false;
  else
    noura.update(
      pose,
      time,
      armLift,
      handPoint,
      raise,
      stage === "stairs"
        ? -0.59
        : stage === "arrival"
          ? -0.32
          : stage === "result"
            ? 0.365
            : stage === "observe"
              ? -0.255 * ease(elapsed / 1.65)
              : stage === "room"
                ? 0.17
                : 0
    );
  camera(dt);
  if (!values.hidden) {
    const text =
      "<div><small>" +
      L("Room air", "هواء الغرفة") +
      '</small><b dir="ltr">' +
      state.air.toFixed(1) +
      "°C</b></div><div><small>" +
      L("Target", "الضبط") +
      '</small><b dir="ltr">' +
      state.set +
      "°C</b></div><div><small>" +
      L("Model power", "قدرة تقديرية") +
      '</small><b dir="ltr">' +
      state.power.toFixed(2) +
      " kW</b></div>";
    if (values.innerHTML !== text) values.innerHTML = text;
  }
}
function loop(now) {
  const dt = clamp((now - previous) / 1000, 0, 0.38);
  previous = now;
  if (!document.hidden) {
    const steps = Math.max(1, Math.ceil(dt / 0.055));
    for (let i = 0; i < steps; i++) update(dt / steps);
    renderer.render(scene, cam);
  }
  frame = requestAnimationFrame(loop);
}
addEventListener("resize", resize);
document.addEventListener("visibilitychange", () =>
  ambience(stage !== "intro", stage === "rolling", mute || document.hidden)
);

guide();
