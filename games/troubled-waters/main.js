import { defaults, cueFor, decodeMusic, mixer } from "./audio.js";
import { subsurface } from "./dive.js";
import { cinema } from "./cinema.js";
let paint;
import * as T from "three";
import {
  V,
  PI,
  min,
  max,
  clamp,
  sin,
  cos,
  abs,
  smooth,
  mix,
  sky,
  grow,
  portX,
  portZ,
  sites,
  limit,
} from "./world.js";
import { sea, ecology } from "./water.js";
import { craft } from "./kayak.js";
import { dynamics, angle } from "./simulation.js";
const $ = (s) => document.querySelector(s);
let renderer,
  scene,
  camera,
  rig,
  sim,
  fx,
  reflect,
  wind,
  elapsed = 0,
  last = 0,
  auto = false,
  idx = 0,
  viewYaw = 0,
  low = false,
  inspect = 0,
  recovery = 0,
  frozen = false,
  started = false,
  paused = false,
  targetInspect = false;
const keys = new Set();
function resize() {
  const w = innerWidth,
    h = innerHeight;
  camera.aspect = w / h;
  camera.fov = w / h < 0.82 ? 64 : 48;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(
    min(devicePixelRatio, Math.sqrt((low ? 288000 : 1700000) / (w * h)), 1.8),
  );
  renderer.setSize(w, h, false);
}
function init() {
  const check = document.createElement("canvas").getContext("webgl2");
  let info = check?.getExtension("WEBGL_debug_renderer_info");
  low = !!(
    info &&
    /swiftshader|llvmpipe/i.test(
      check.getParameter(info.UNMASKED_RENDERER_WEBGL),
    )
  );
  check?.getExtension("WEBGL_lose_context")?.loseContext();
  renderer = new T.WebGLRenderer({
    antialias: !low && devicePixelRatio < 1.5,
    alpha: false,
    powerPreference: "high-performance",
    canvas: $("#sea"),
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(48, 1, 0.05, 230);
  camera.layers.enable(1);
  paint = cinema(renderer, scene, camera);
  sky(scene);
  wind = grow(scene, low);
  rig = craft(scene);
  fx = ecology(scene);
  showShore = shoreline(scene, rig.hull);
  sim = dynamics(rig, fx, shorelinePoints);
  reflect = sea(scene, camera, renderer);

  defaultLow = low;
  resize();
  window.addEventListener("resize", resize);
}
const aft = V(),
  look = V(),
  tracking = V(),
  aimPoint = V();
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let orbit = false,
  yawTarget = 0,
  yawNow = 0,
  viewMix = 0,
  zoomTarget = 0,
  zoomNow = 0,
  drag = null,
  orbitTime = 0,
  spin = true;
let subject = "kayak",
  heron = null,
  dive = null,
  waterSite = 0,
  lastTrack = -5,
  sampleMix = 0,
  station = 0,
  cutTimer = 0,
  pending = null;
function lensMode(enabled) {
  if (enabled === orbit) return;
  orbit = enabled;
  $("#lens").hidden = !enabled;
  game.classList.toggle("looking", enabled);
  drag = null;
  clearTimeout(cutTimer);
  pending = null;
  canvas.classList.remove("cut");
  if (enabled) {
    orbitTime = 0;
    spin = false;
    subject = "kayak";
    yawTarget = -2.64;
    zoomTarget = 1;
    if (reduceMotion.matches) {
      yawNow = yawTarget;
      viewMix = zoomNow = 1;
    }
    $("#notice").hidden = true;
    resetControls();
    lensButtons();
  } else {
    if (subject !== "kayak") {
      viewMix = yawNow = zoomNow = 0;
      lastTrack = -5;
    }
    subject = "kayak";
    yawNow = angle(yawNow);
    yawTarget = zoomTarget = 0;
    if (reduceMotion.matches) viewMix = yawNow = zoomNow = 0;
  }
}
function chooseView(key) {
  if (!orbit || key === (pending ?? subject)) return;
  clearTimeout(cutTimer);
  pending = key;
  spin = false;
  drag = null;
  const cut = () => {
    subject = key;
    pending = null;
    lastTrack = -5;
    zoomNow = zoomTarget = 1;
    if (key === "heron")
      heron = scene.userData.herons
        .slice()
        .sort(
          (a, b) =>
            a.bird.position.distanceTo(sim.p) -
            b.bird.position.distanceTo(sim.p),
        )[0];
    if (key === "below") {
      if (!dive) dive = subsurface(renderer);
      waterSite = sim.p.distanceTo(sites[1]) < 6.6 ? 1 : 0;
    }
    if (key === "kayak") {
      yawNow = yawTarget = -2.64;
      viewMix = 1;
    }
    lensButtons();
    canvas.classList.remove("cut");
  };
  if (reduceMotion.matches) {
    cut();
    return;
  }
  canvas.classList.add("cut");
  cutTimer = setTimeout(cut, 185);
}
function lensButtons() {
  const tabs = [
    ["kayak", t("Kayak", "القارب")],
    ["heron", t("Heron", "البلشون")],
    ["below", t("Underwater", "تحت الماء")],
  ];
  const text =
    subject === "heron"
      ? t(
          "Heron  ·  Watch how it hunts in the shallows.",
          "البلشون  ·  راقب كيف يصطاد في المياه الضحلة.",
        )
      : subject === "below"
        ? waterSite
          ? recovery
            ? t(
                "Inlet after treatment  ·  How far can you see now?",
                "المدخل بعد المعالجة  ·  إلى أي مدى ترى الآن؟",
              )
            : t(
                "Inlet  ·  Look for suspended particles.",
                "المدخل  ·  ابحث عن الجسيمات العالقة.",
              )
          : t(
              "Open channel  ·  Look for fish among the roots.",
              "المجرى المفتوح  ·  ابحث عن الأسماك بين الجذور.",
            )
        : "";
  $("#lens").innerHTML =
    '<div class="subjects" role="group" aria-label="' +
    t("Camera", "الكاميرا") +
    '">' +
    tabs
      .map(
        ([key, label]) =>
          '<button data-do="' +
          key +
          '" aria-pressed="' +
          (subject === key) +
          '">' +
          label +
          "</button>",
      )
      .join("") +
    "</div>" +
    (text ? '<div class="fieldTip" role="status">' + text + "</div>" : "") +
    button("returnView", t("Back to kayak", "العودة للقارب"), "back") +
    (subject === "kayak"
      ? button(
          "spin",
          spin ? t("Hold view", "ثبّت المشهد") : t("Orbit", "دوران"),
          spin ? "pause" : "eye",
        )
      : "") +
    button(
      "focus",
      zoomTarget ? t("Wide", "بعيد") : t("Close up", "تقريب"),
      "camera",
    );
}
function animateView(dt) {
  if (orbit && subject === "kayak" && spin && !drag) {
    orbitTime += dt;
    yawTarget +=
      dt *
      (0.255 +
        0.46 * Math.exp(-((orbitTime - 1.65) * (orbitTime - 1.65)) * 0.66));
  }
  viewMix = mix(viewMix, orbit ? 1 : 0, smooth(3.25, dt));
  yawNow = mix(yawNow, yawTarget, smooth(drag ? 14 : 3.6, dt));
  zoomNow = mix(zoomNow, zoomTarget, reduceMotion.matches ? 1 : smooth(4, dt));
  const observing = [
    "sample",
    "compare",
    "done",
    "zoom",
    "solve",
    "fix",
  ].includes(panelId);
  sampleMix = mix(
    sampleMix,
    +observing,
    reduceMotion.matches ? 1 : smooth(3.45, dt),
  );
  if (!observing && sampleMix < 0.001) sampleMix = 0;
}
const canvas = $("#sea");
canvas.addEventListener("pointerdown", (e) => {
  if (!orbit || subject !== "kayak" || drag) return;
  drag = { x: e.clientX, a: yawTarget, id: e.pointerId };
  canvas.setPointerCapture(e.pointerId);
  spin = false;
  lensButtons();
});
canvas.addEventListener("pointermove", (e) => {
  if (e.pointerId === drag?.id)
    yawTarget = drag.a + ((e.clientX - drag.x) * 5.4) / innerWidth;
});
canvas.addEventListener("lostpointercapture", () => (drag = null));
function render() {
  let t = sim.time,
    b = sim.p,
    x = sin(viewYaw + yawNow),
    z = -cos(viewYaw + yawNow),
    mobile = camera.aspect < 0.82;
  if (subject === "below") {
    dive(
      t,
      camera.aspect,
      zoomNow,
      waterSite ? (recovery ? 0.17 : 1) : 0,
      reduceMotion.matches,
    );
    return;
  }
  const dt = t - lastTrack;
  lastTrack = t;
  const damp =
    dt > 0.36 || reduceMotion.matches ? 1 : smooth(drag ? 19 : 12, dt);
  const speed = reduceMotion.matches ? 0 : clamp(sim.speed, -0.9, 1.95);
  let offset = mix(
    (mobile ? 5.54 : 4.91) + speed * 0.115,
    (mobile ? 3.7 : 3.06) - zoomNow * (mobile ? 1.15 : 0.59),
    viewMix,
  );
  let desiredFov = mix(
    (mobile ? 64 : 48) + speed * 1.15,
    mobile ? 33 : 20,
    zoomNow * viewMix,
  );
  aft.set(
    b.x - x * offset,
    mix(
      mobile ? 3.24 : 2.85,
      1.34 + 0.26 * cos(yawNow) - 0.06 * zoomNow,
      viewMix,
    ),
    b.z - z * offset,
  );
  const corrected = limit(aft.clone(), 0.77);
  const amount = clamp((aft.distanceTo(corrected) - 0.12) * 0.55, 0, 1);
  aft.lerp(
    V(b.x - x * 1.33, 5.85, b.z - z * 1.33),
    amount * amount * (3 - 2 * amount),
  );
  let ahead = mix(1.63 + 0.27 * speed, 0, viewMix);
  look.set(
    b.x + x * ahead + sin(viewYaw) * viewMix * zoomNow * 0.092,
    mix(0.32, 0.51 + (mobile ? 0.105 : 0.197) * zoomNow, viewMix),
    b.z + z * ahead - cos(viewYaw) * viewMix * zoomNow * 0.092,
  );
  const portrait =
    innerWidth <= 670 && innerWidth <= innerHeight && innerHeight > 570;
  if (sampleMix) {
    const site = sites[station],
      normal = b.clone().sub(site).setY(0).normalize(),
      right = V(normal.z, 0, -normal.x);
    const eye = site
      .clone()
      .addScaledVector(normal, 1.65)
      .addScaledVector(right, 1.62)
      .setY(1.29);
    let center = site.clone().setY(portrait ? -0.35 : 0.47);
    if (!portrait)
      center.addScaledVector(
        V(eye.z - site.z, 0, site.x - eye.x).normalize(),
        clamp(camera.aspect * 0.29, 0.46, 0.65),
      );
    aft.lerp(eye, sampleMix);
    look.lerp(center, sampleMix);
    desiredFov = mix(desiredFov, portrait ? 68 : 39, sampleMix);
  }
  if (inspect > 0.001) {
    aft.lerp(V(portX - 3.94, 1.41, portZ + 0.54), inspect);
    look.lerp(
      V(portX, portrait ? -0.69 : 0.55, portZ - (portrait ? 0.1 : 1.24)),
      inspect,
    );
    desiredFov = mix(desiredFov, portrait ? 67 : 47, inspect);
  }
  if (subject === "heron") {
    const { bird, side, scale } = heron,
      q = bird.position,
      arc = reduceMotion.matches ? 0 : sin(t * 0.27) * 0.12;
    aft.set(
      q.x - side * (1.6 + arc) * scale,
      0.67 * scale,
      q.z + (1.88 - arc) * scale,
    );
    look.set(q.x - side * 0.097, 0.51 * scale, q.z);
    desiredFov = (mobile ? 49 : 36) + 15 * (1 - zoomNow);
  }
  const closeUp = panelId === "field";
  if (closeUp) {
    // Place the optical centre in the uncovered portion of the viewport.
    const site = field.site;
    const tall = field.step === 1 || field.step === 2;
    const rise = field.step === 3 ? 2.22 : tall ? 1.02 : 1.62;
    aft.copy(site.point).setY(site.height + rise);
    aft.x += sin(site.yaw) * (field.step === 3 ? 1.38 : 2.33);
    look.copy(site.point).setY(site.height);
    const available = portrait
      ? innerWidth
      : panel.getBoundingClientRect().left;
    let span = Math.max(
      ((tall ? 2.6 : 2.48) * innerHeight) / available,
      (tall ? 2.15 : 1.85) / (portrait ? 0.43 : 1),
    );
    if (field.step === 1) {
      const n = field.hits.length;
      const detail =
        n === 2
          ? Math.min(1, field.motion * 1.35)
          : n === 3
            ? 1 - field.motion
            : 0;
      const reveal = n === 4 ? clamp((field.motion - 0.27) * 1.75, 0, 1) : 0;
      const close = detail * detail * (3 - 2 * detail);
      const flow = reveal * reveal * (3 - 2 * reveal);
      const width = 2.04 - 0.87 * close + 0.5 * flow;
      const height = 1.65 - 0.62 * close + 0.56 * flow;
      span = Math.max(
        (width * innerHeight) / available,
        height / (portrait ? 0.43 : 1),
      );
      const aim = V(
        0.035 + 0.145 * close - 0.09 * flow,
        1.043 + 0.174 * close - 0.187 * flow,
        0.453 + 0.155 * close + 0.135 * flow,
      );
      const eye = aim
        .clone()
        .add(
          V(
            -0.72 + 0.6 * close - 0.25 * flow,
            0.53 - 0.39 * close + 0.35 * flow,
            2.54 - 0.94 * close,
          ),
        );
      aft.copy(eye.applyAxisAngle(V(0, 1, 0), site.yaw).add(site.point));
      look.copy(aim.applyAxisAngle(V(0, 1, 0), site.yaw).add(site.point));
    }
    desiredFov = (2 * Math.atan(span / (2 * aft.distanceTo(look))) * 180) / PI;
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      (innerWidth - available) / 2,
      portrait ? innerHeight * 0.28 : 0,
      innerWidth,
      innerHeight,
    );
  } else if (camera.view?.enabled) camera.clearViewOffset();
  if (Math.abs(camera.fov - desiredFov) > 0.005) {
    camera.fov = desiredFov;
    camera.updateProjectionMatrix();
  }
  tracking.lerp(aft, damp);
  aimPoint.lerp(look, damp);
  camera.position.copy(tracking);
  camera.lookAt(aimPoint);
  camera.updateMatrixWorld();
  const beacon = $("#beacon");
  beacon.hidden = !field.active || closeUp || orbit;
  if (!beacon.hidden) {
    const goal = field.site.point
      .clone()
      .setY([0.72, 1.61, 1.35, 0.57, 1, 0.71, 1.17, 1.03][field.step]);
    const pixel = goal.project(camera);
    beacon.hidden = pixel.z > 1;
    beacon.style.left = clamp((pixel.x + 1) * 50, 7, 93) + "%";
    beacon.style.top = clamp((1 - pixel.y) * 50, 29, 69) + "%";
    beacon.style.color = field.step % 2 ? "#ffd17b" : "#85ecff";
  }
  if (closeUp) {
    const site = field.site;
    for (const pin of document.querySelectorAll(
      "#pins [data-pin], #pins [data-arc]",
    )) {
      const screen = (
        pin.dataset.arc !== undefined
          ? pointOnTool(
              pin.dataset.arc === "handle" ? field.turn : +pin.dataset.arc,
              0.34,
            )
          : V(...site.pins[+pin.dataset.pin])
      )
        .applyAxisAngle(V(0, 1, 0), site.yaw)
        .add(site.point)
        .project(camera);
      pin.style.left = (screen.x + 1) * 50 + "%";
      pin.style.top = (1 - screen.y) * 50 + "%";
    }
  }
  showShore(
    field,
    t,
    closeUp || subject !== "kayak" || orbit,
    reduceMotion.matches,
    closeUp,
  );
  scene.userData.focusDistance.value = max(
    0,
    tracking.distanceTo(
      closeUp || subject === "heron" || sampleMix > 0.45 ? aimPoint : b,
    ) - 0.49,
  );
  rig.boat.visible = rig.ao.visible =
    !closeUp && inspect < 0.45 && subject !== "heron";
  for (let f of scene.userData.buoys) {
    f.g.visible = !closeUp && inspect < 0.45 && subject !== "heron";
    const a = Math.atan2(
      tracking.x - f.g.position.x,
      tracking.z - f.g.position.z,
    );
    f.sign.rotation.y = a;
    f.sign.position.set(0.045 * sin(a), 0.84, 0.045 * cos(a));
  }
  wind(t, recovery > 0.35, b);
  reflect(t, b, sim.heading, sim.speed, recovery, low);
  paint(low);
}
let lastPaint = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  let dt = last ? clamp((ms - last) / 1000, 0, 0.18) : 0.016;
  last = ms;
  if (!started || paused || document.hidden) return;
  let drive = +keys.has("w") - keys.has("s"),
    steer = +keys.has("d") - keys.has("a");
  let n = Math.ceil(dt * 90);
  for (let i = 0; i < n; i++)
    sim.step(
      dt / n,
      drive,
      steer,
      auto,
      idx,
      frozen || subject !== "kayak",
      goal(),
    );
  animateView(dt);
  viewYaw += angle(sim.heading - viewYaw) * smooth(5, dt);
  inspect = mix(
    inspect,
    +targetInspect,
    reduceMotion.matches ? 1 : smooth(2.85, dt),
  );
  if (
    !low ||
    !frozen ||
    panelId === "field" ||
    (sampleMix > 0 && sampleMix < 0.998) ||
    targetInspect ||
    abs(sim.speed) > 0.05 ||
    inspect > 0.001 ||
    ms - lastPaint > 500
  ) {
    render();
    lastPaint = ms;
  }
  update(dt);
  scoreUpdate();
}
import { expedition, fieldText, shorelinePoints } from "./fieldwork.js";
import { pointOnTool } from "./solar.js";
import { shoreline } from "./shoreline.js";
const field = expedition();
let showShore;
const goal = () => field.site?.point ?? sites[idx];
import { icon } from "./icons.js";
let defaultLow = false,
  ar = false,
  loading = false,
  story = 0,
  readings = [],
  menu = "",
  nextTime = 0,
  toastTime = 0,
  status = "",
  moving = false,
  actionTimer = 0,
  panelId = "",
  distance = 0,
  quality = "auto",
  measured = 0,
  dispatch = 0;
const t = (en, arab) => (ar ? arab : en),
  modal = $("#modal"),
  panel = $(".panel"),
  game = $("#game"),
  home = $("#home"),
  cover = $("#cover");
function button(a, txt = "", key = "", cls = "") {
  let label = txt || t("Open", "افتح");
  return (
    '<button data-do="' +
    a +
    '" class="' +
    cls +
    '" aria-label="' +
    label +
    '">' +
    (key ? icon(key) : "") +
    (cls === "icon" ? "" : txt) +
    "</button>"
  );
}
const tag = (s) => '<div class="k">' + s + "</div>",
  h = (s) => "<h2>" + s + "</h2>",
  p = (s) => "<p>" + s + "</p>",
  row = (a, b) =>
    '<div class="line"><span>' + a + '</span><b dir="ltr">' + b + "</b></div>",
  gold = (a, s, n = "") => button(a, s, n, "gold"),
  textButton = (a, s) => button(a, s, "", "choice");
const language = () => button("lang", t("العربية", "English"));
const chapter = () =>
  location.pathname.includes("/games/troubled-waters/")
    ? '<a target="_top" href="/eco-journey?chapter=abu-dhabi">' +
      icon("book") +
      t("Travel book", "كتاب الرحلة") +
      "</a>"
    : "";
const savedKey = "troubled-waters.mix.v1";
function preferences() {
  const v = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(savedKey));
    for (let k of ["effects", "music"])
      if (Number.isFinite(saved?.[k]))
        v[k] = Math.round(clamp(saved[k], 0, 100));
    v.muted = saved?.muted === true;
  } catch {}
  return v;
}
const prefs = preferences();
let audioContext = null,
  engine = null,
  loadPromise = null,
  audioIssue = false,
  leavingHome = false,
  atInlet = false;
function silent() {
  return prefs.muted || (!prefs.music && !prefs.effects);
}
const soundButton = () =>
  button(
    "sound",
    t("Audio settings", "إعدادات الصوت"),
    silent() ? "mute" : "sound",
    "icon",
  );
const measure = (n) => '<bdi dir="ltr">' + n + " NTU</bdi>";
function cueNow() {
  return cueFor({
    started,
    subject,
    panelId,
    story,
    away: leavingHome,
    atInlet,
    menu,
    shade,
  });
}
function scoreUpdate() {
  if (!engine) return;
  if (started && sim) {
    if (Math.abs(sim.speed) > 0.09) leavingHome = true;
    const gap = sim.p.distanceTo(sites[1]);
    atInlet = gap < (atInlet ? 7.7 : 6.6);
    engine.voyage(sim.speed);
  }
  engine.cue(cueNow());
  engine.duck(paused && menu !== "audio");
}
function unavailable() {
  audioIssue = true;
  const el = $("#musicMessage");
  if (el)
    el.textContent = t(
      "Music unavailable in this browser.",
      "الموسيقى غير متاحة في هذا المتصفح.",
    );
}
function unlock() {
  try {
    if (!audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      try {
        audioContext = new Context({ sampleRate: 32000 });
      } catch {
        audioContext = new Context();
      }
      engine = mixer(audioContext, prefs);
    }
    if (audioContext.state !== "running")
      audioContext.resume().catch(unavailable);
    scoreUpdate();
    if (!loadPromise && !prefs.muted && prefs.music) {
      loadPromise = decodeMusic(audioContext)
        .then((track) => {
          engine.begin(track);
          scoreUpdate();
        })
        .catch(() => {
          loadPromise = null;
          unavailable();
        });
    }
  } catch {
    unavailable();
  }
}
function ping() {
  engine?.ping();
}
function splashSound(point, force, velocity, leaving) {
  if (!engine) return;
  const pos =
    (point.x - sim.p.x) * cos(viewYaw + yawNow) +
    (point.z - sim.p.z) * sin(viewYaw + yawNow);
  engine.splash(force, leaving, pos * 0.66);
}
function audioForm() {
  const slider = (name, label, ic) =>
    '<label class="mixrow" for="mix-' +
    name +
    '"><span>' +
    icon(ic) +
    label +
    '<output dir="ltr" id="value-' +
    name +
    '">' +
    prefs[name] +
    '%</output></span><input type="range" min="0" max="100" step="1" id="mix-' +
    name +
    '" data-volume="' +
    name +
    '" value="' +
    prefs[name] +
    '" /></label>';
  return (
    '<div class="track">' +
    icon("music") +
    "<div><strong>" +
    t("Jungle Adventure", "مغامرة في الأدغال") +
    '</strong><div id="musicMessage">' +
    (audioIssue
      ? t(
          "Music unavailable in this browser.",
          "الموسيقى غير متاحة في هذا المتصفح.",
        )
      : t(
          "Quiet version  ·  Loops throughout the mission",
          "نسخة هادئة تتكرّر طوال المهمة",
        )) +
    "</div></div></div>" +
    slider("music", t("Background music", "الموسيقى الخلفية"), "music") +
    slider(
      "effects",
      t("Environment & effects", "أصوات البيئة والمؤثرات"),
      "water",
    ) +
    '<div class="mixActions">' +
    button(
      "muteAll",
      prefs.muted ? t("Unmute all", "تشغيل الصوت") : t("Mute all", "كتم الكل"),
      prefs.muted ? "sound" : "mute",
    ) +
    gold("mixDone", t("Done", "تم"), "check") +
    "</div>"
  );
}
function applyMix() {
  try {
    localStorage.setItem(savedKey, JSON.stringify(prefs));
  } catch {}
  unlock();
  engine?.volume(prefs);
  for (const el of document.querySelectorAll('[data-do="sound"]'))
    el.innerHTML = icon(silent() ? "mute" : "sound");
  const mute = $("[data-do=muteAll]");
  if (mute) {
    const label = prefs.muted
      ? t("Unmute all", "تشغيل الصوت")
      : t("Mute all", "كتم الكل");
    mute.setAttribute("aria-label", label);
    mute.innerHTML = icon(prefs.muted ? "sound" : "mute") + label;
  }
}
modal.addEventListener("input", ({ target }) => {
  const k = target.dataset.volume;
  if (k !== "effects" && k !== "music") return;
  prefs[k] = Number(target.value);
  $("#value-" + k).textContent = prefs[k] + "%";
  if (prefs.muted && prefs[k] > 0) prefs.muted = false;
  applyMix();
});
let fromPause = false;
function openMix() {
  fromPause = menu === "pause";
  showMenu("audio");
  unlock();
}
function mixDone() {
  if (fromPause) {
    fromPause = false;
    showMenu("pause");
    return;
  }
  closeMenu();
}
function face() {
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.documentElement.lang = ar ? "ar" : "en";
  home.innerHTML =
    '<div class="bar"><div class="brand">' +
    icon("seal") +
    t("The Seven Emirates", "الإمارات السبع") +
    '</div><div class="row">' +
    soundButton() +
    language() +
    '</div></div><div class="title">' +
    tag(t("Abu Dhabi   /   Mission 01", "أبوظبي   /   المهمة الأولى")) +
    "<h1>" +
    t("Troubled<br>Waters", "مياه عكرة") +
    "</h1>" +
    p(
      t(
        "Restore the mangroves with Noura, rescue a turtle and discover why the inlet is cloudy.",
        "رافق نورة لترميم موطن القرم وإنقاذ سلحفاة واكتشاف سبب عكارة المياه عند المدخل.",
      ),
    ) +
    '<div class="row">' +
    gold("play", t("Launch kayak", "انطلق بالقارب"), "water") +
    button("help", t("How to play", "طريقة اللعب")) +
    chapter() +
    "</div></div>";
  $("#pad").innerHTML = ["w", "a", "s", "d"]
    .map(
      (k, j) =>
        '<button data-key="' +
        k +
        '" aria-label="' +
        t(
          ["Paddle forward", "Turn left", "Reverse", "Turn right"][j],
          ["جدّف للأمام", "استدر لليسار", "ارجع للخلف", "استدر لليمين"][j],
        ) +
        '"><span style="transform:rotate(' +
        [0, -90, 180, 90][j] +
        'deg)">' +
        icon("up") +
        "</span></button>",
    )
    .join("");
  hud();
}
function hud() {
  $("#beacon").textContent = String(field.step + 1);
  let label = idx
    ? t("B   /   Inlet", "B   /   المدخل")
    : t("A   /   Open channel", "A   /   المجرى المفتوح");
  $("#game .bar").innerHTML =
    '<div class="glass objective">' +
    icon("seal") +
    "<div>" +
    tag(field.active ? stageLabel() : t("Mangrove Guardians", "حرّاس القرم")) +
    "<b>" +
    (field.active
      ? fieldText(t)[field.step].title
      : story === 3
        ? t("Explore freely", "استكشف بحرية")
        : story === 2
          ? t("Recheck the inlet", "أعد فحص المدخل")
          : t("Sample", "خذ عيّنة") + " · " + label) +
    '</b></div></div><div class="row">' +
    button("view", t("Look around", "انظر حولك"), "camera", "icon") +
    button("journal", t("Field journal", "دفتر الملاحظات"), "book", "icon") +
    soundButton() +
    button("pause", t("Pause", "إيقاف مؤقت"), "pause", "icon") +
    "</div>";
  status = "";
}
function notice(s, seconds = 4) {
  $("#notice").textContent = s;
  $("#notice").hidden = false;
  toastTime = seconds;
}
function showMenu(which) {
  lensMode(false);
  menu = which;
  paused = true;
  resetControls();
  let body = "",
    name = t("Paused", "توقف مؤقت");
  if (which === "audio") {
    name = t("Audio settings", "إعدادات الصوت");
    body = audioForm();
  } else if (which === "pause") {
    body =
      gold("close", t("Resume", "متابعة")) +
      button("help", t("Controls and mission", "التحكم والمهمة")) +
      button("sound", t("Audio settings", "إعدادات الصوت"), "music") +
      language() +
      button(
        "quality",
        t("Graphics · ", "الرسومات · ") +
          {
            auto: t("Auto", "تلقائي"),
            light: t("Light", "خفيفة"),
            full: t("Full", "عالية"),
          }[quality],
      ) +
      button("restart", t("Restart mission", "إعادة المهمة")) +
      button("home", t("Title screen", "شاشة البداية")) +
      chapter();
  } else if (which === "help") {
    name = t("How to play", "طريقة اللعب");
    body =
      p(
        t(
          "Follow the arrow to each blue tool search and gold restoration site. Select numbered spots. Drag the wrench or press E to turn it. After four restorations, compare samples from A and B at the same tide.",
          "اتبع السهم إلى حلقات الأدوات الزرقاء ومواقع الترميم الذهبية. اختر الأرقام واسحب المفتاح أو اضغط E لإدارته. بعد أربع مهام قارن عينتَي A وB في حالة المدّ نفسها.",
        ),
      ) +
      row(t("Paddle or reverse", "التجديف أو الرجوع"), "W / S · ↑ ↓") +
      row(t("Turn", "الاستدارة"), "A / D · ← →") +
      row(t("Interact nearby", "تفاعل عن قرب"), "E") +
      row(t("Select a spot", "اختر نقطة"), "1 / 2 / 3") +
      row(t("Guide / Journal", "التوجيه / الدفتر"), "G / J") +
      row(
        t("Kayak · Heron · Underwater", "القارب · البلشون · تحت الماء"),
        "V",
      ) +
      row(t("Pause", "إيقاف مؤقت"), "Esc") +
      p(
        t(
          "Drag to orbit the kayak in camera view. Hold the on-screen arrows to move. Guided paddle steers to the next objective. Take over with any direction. All samples are simulated.",
          "اسحب لتدوير الكاميرا حول القارب. اضغط مطولاً على الأسهم للحركة. التجديف الموجّه يقودك إلى الهدف التالي. استعد التحكم بأي اتجاه. جميع القراءات افتراضية.",
        ),
      ) +
      gold("close", t("Got it", "فهمت"));
  } else if (which === "journal") {
    name = t("Field journal", "دفتر الملاحظات");
    body =
      p(t("Abu Dhabi · Grey mangrove channel", "أبوظبي · قناة أشجار القرم")) +
      fieldLog() +
      summary() +
      p(
        t(
          "NTU is a measure of turbidity. Higher numbers mean cloudier water. The readings in this mission are simulated.",
          "وحدة NTU تقيس العكارة. كلما ارتفع الرقم كان الماء أقل صفاءً. القراءات في هذه المهمة افتراضية.",
        ),
      ) +
      gold("close", t("Return", "عودة"));
  }
  modal.innerHTML =
    '<div class="between">' +
    tag(t("Abu Dhabi  /  01", "أبوظبي  /  01")) +
    button("close", t("Close", "إغلاق"), "cross", "icon") +
    "</div>" +
    h(name) +
    body;
  if (!modal.open) modal.showModal();
  scoreUpdate();
}
function closeMenu() {
  modal.close();
  menu = "";
  paused = false;
  last = 0;
  scoreUpdate();
}
function stageLabel() {
  return (
    t("Restoration ", "ترميم ") +
    (1 + Math.floor(field.step / 2)) +
    "/4 · " +
    fieldText(t)[field.step].place
  );
}
function fieldLog() {
  const tasks = fieldText(t);
  return (
    tasks
      .map((task, i) =>
        i % 2
          ? ""
          : row(
              tasks[i + 1].title,
              i + 1 < field.step
                ? "✓"
                : field.step === i + 1
                  ? task.tool
                  : field.step === i
                    ? t("Searching", "بحث")
                    : "—",
            ),
      )
      .join("") +
    (field.step > 1
      ? p(
          t(
            "Solar filter · Flow restored, no visible leak. The gauge measures flow only.",
            "المرشّح الشمسي · عاد التدفّق ولا تسرّب ظاهر. المؤشر يقيس التدفّق فقط.",
          ),
        )
      : "") +
    (field.active
      ? p(tasks[field.step].place + " · " + tasks[field.step].title)
      : "")
  );
}
function summary() {
  return (
    row(
      t("A  ·  Open channel", "A  ·  المجرى المفتوح"),
      readings[0] ? measure(4) : "—",
    ) +
    row(t("B  ·  Inlet", "B  ·  المدخل"), readings[1] ? measure(16) : "—") +
    (story > 1
      ? row(
          t("B  ·  Follow-up", "B  ·  المتابعة"),
          readings[2] ? measure(6) : "—",
        )
      : "")
  );
}
function desk(
  id,
  title,
  body,
  k = t("Field study", "بحث ميداني"),
  left = false,
) {
  lensMode(false);
  panelId = id;
  resetControls();
  auto = false;
  frozen = true;
  toastTime = 0;
  $("#notice").hidden = true;
  game.classList.add("study");
  panel.className = "panel" + (left ? " left" : "");
  panel.innerHTML =
    tag(k) + h(title) + body + '<div role="status" id="hint"></div>';
  panel.hidden = false;
  panel.scrollTop = 0;
}
function leaveDesk() {
  frozen = false;
  panelId = "";
  panel.hidden = true;
  game.classList.remove("study");
  targetInspect = false;
  hud();
}
let dragTurn = null;
const turnButton = () => t("Turn wrench 15°", "أدر المفتاح ١٥ درجة");
function crank() {
  if (panelId === "field" && field.turning) field.wind(field.requested + 0.25);
}
function repairDesk(task, pins) {
  const n = field.hits.length;
  const steps = t(
    [
      "Isolate power",
      "Seat the coupling",
      "Tighten the collar",
      "Restart the pump",
    ],
    ["افصل الطاقة", "ثبّت الوصلة", "أحكم حلقة الربط", "أعد تشغيل المضخة"],
  );
  const copy = [
    task.clue,
    t(
      "The pump is off. Push the loose coupling back against the seal and fit the wrench.",
      "المضخة متوقفة. ادفع الوصلة نحو مانع التسرّب وثبّت المفتاح عليها.",
    ),
    t(
      "Drag the gold handle down to the green mark. You can also turn it in 15° steps.",
      "اسحب المقبض الذهبي للأسفل حتى العلامة الخضراء. يمكنك أيضاً إدارته بخطوات مقدارها ١٥ درجة.",
    ),
    t(
      "The wrench is clear. Restore power and check that the gauge reaches the green band.",
      "أُبعد المفتاح عن الوصلة. أعد تشغيل المضخة وتحقّق من وصول المؤشر إلى النطاق الأخضر.",
    ),
  ];
  const waiting = t(
    [
      "",
      "Switching off…",
      "Fitting the wrench…",
      "Removing the wrench…",
      "Checking the flow…",
    ],
    [
      "",
      "جارٍ فصل الطاقة…",
      "جارٍ تثبيت المفتاح…",
      "جارٍ رفع المفتاح…",
      "جارٍ فحص التدفّق…",
    ],
  );
  let body =
    '<div class="segments">' +
    steps
      .map(
        (_, i) =>
          '<i class="' +
          (i < n ? "filled" : i === n ? "current" : "") +
          '"></i>',
      )
      .join("") +
    "</div>";
  if (field.busy) {
    body += p(waiting[n]);
  } else if (field.testing) {
    body +=
      p(
        t(
          "Look at the gauge and the outlet. What can you record in the field journal?",
          "انظر إلى المؤشر ومخرج الماء. ماذا يمكنك تدوينه في دفتر الملاحظات؟",
        ),
      ) +
      textButton(
        "safeWater",
        t("The water is safe to drink.", "المياه صالحة للشرب."),
      ) +
      textButton(
        "verifyFlow",
        t(
          "Flow has returned and the joint is dry.",
          "عاد التدفّق وتوقّف التسرّب عند الوصلة.",
        ),
      ) +
      button("depart", t("Back to kayak", "عُد إلى القارب"));
  } else if (field.complete) {
    body +=
      '<div class="gear">✓ ' +
      t("Steady flow · No visible leak", "تدفّق منتظم · لا تسرّب ظاهر") +
      "</div>" +
      p(
        t(
          "Observation saved. Later, compare samples from the channel and inlet to see how cloudy the water is.",
          "حُفظت الملاحظة. قارن لاحقاً بين عيّنتَي القناة والمدخل لمعرفة درجة عكارة المياه.",
        ),
      ) +
      gold("sail", t("Continue paddling", "تابع التجديف"), "nav");
  } else {
    body += p(copy[n]);
    if (field.turning) {
      pins.innerHTML =
        Array.from(
          { length: 13 },
          (_, j) => '<i data-arc="' + j / 12 + '"></i>',
        ).join("") +
        '<button id="handle" data-arc="handle" aria-label="' +
        turnButton() +
        '">↓</button>';
      body +=
        '<div class="between gear"><span>' +
        t("Wrench angle", "زاوية المفتاح") +
        '</span><bdi id="degrees" dir="ltr"></bdi></div><div class="progress" dir="ltr"><i></i></div>' +
        gold("crank", turnButton());
    } else {
      const labels =
        n === 3
          ? [
              t("Inspect joint", "افحص الوصلة"),
              t("Restart pump", "شغّل المضخة"),
            ]
          : task.labels;
      body +=
        '<div class="spots">' +
        labels
          .map((label, i) => {
            pins.insertAdjacentHTML(
              "beforeend",
              '<button class="pin" data-pin="' +
                i +
                '" aria-label="' +
                label +
                '">' +
                (i + 1) +
                "</button>",
            );
            return (
              '<button data-pin="' +
              i +
              '"><b>' +
              (i + 1) +
              "</b>" +
              label +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }
    body += button("depart", t("Back to kayak", "عُد إلى القارب"));
  }
  const title = field.complete
    ? task.result
    : field.testing
      ? t("Check the flow", "تحقّق من التدفّق")
      : steps[field.busy ? n - 1 : n];
  desk(
    "field",
    title,
    body,
    t("Solar filter", "المرشّح الشمسي") +
      "   /   " +
      (field.complete
        ? "✓"
        : '<bdi dir="ltr">' +
          Math.min(4, field.busy ? n : n + 1) +
          " / 4</bdi>"),
  );
  panel.classList.add("field", "service");
  if (field.turning) updateDegrees();
}
function updateDegrees() {
  $("#degrees").textContent = Math.round(field.turn * 60) + "° / 60°";
  $(".service .progress i").style.width = 100 * field.turn + "%";
}
function repairTick(dt) {
  const previous = field.turn,
    phase = field.motion,
    n = field.hits.length;
  const refresh = field.tick(dt, reduceMotion.matches);
  if (Math.floor(previous * 12) !== Math.floor(field.turn * 12))
    engine?.tool("turn");
  if (phase < 0.22 && field.motion >= 0.22 && (n === 1 || n === 4))
    engine?.tool("click");
  if (phase < 0.85 && field.motion >= 0.85 && n === 2) engine?.tool("seat");
  if (phase < 0.48 && field.motion >= 0.48 && n === 4)
    engine?.splash(0.67, false, -0.5);
  if (refresh) {
    if (field.complete) ping();
    shoreDesk();
  } else if (field.turning && previous !== field.turn) updateDegrees();
}
function shoreDesk() {
  const tasks = fieldText(t),
    task = tasks[field.step];
  const pins = $("#pins");
  pins.replaceChildren();
  dragTurn = null;
  if (field.step === 1) return repairDesk(task, pins);
  const rescue = field.step === 3 && !field.called;
  const completed = field.complete;
  const gear = field.step % 2 ? tasks[field.step - 1].tool : "";
  let body;
  if (completed) {
    const progress = Math.floor((field.step + 1) / 2);
    body =
      p(task.fact) +
      (field.step % 2
        ? tag(
            t("Restoration tasks", "مهام الترميم") + " · " + progress + "/4",
          ) +
          '<div class="progress"><i style="width:' +
          progress * 25 +
          '%"></i></div>'
        : "") +
      gold(
        "sail",
        field.step === 7
          ? t("Investigate buoy A", "افحص العوامة A")
          : t("Continue paddling", "تابع التجديف"),
        "nav",
      );
  } else {
    body = p(field.step === 3 && field.called ? task.assist : task.clue);
    if (rescue)
      body += gold("rescue", t("Call the rescue team", "اتصل بفريق الإنقاذ"));
    else {
      if (gear)
        body +=
          '<div class="gear">' +
          gear +
          " · " +
          (field.hits.length + " / 2") +
          "</div>";
      body +=
        '<div class="spots">' +
        task.labels
          .map((label, i) => {
            const used = field.hits.includes(i);
            if (!used)
              pins.insertAdjacentHTML(
                "beforeend",
                '<button class="pin" data-pin="' +
                  i +
                  '" aria-label="' +
                  label +
                  '">' +
                  (i + 1) +
                  "</button>",
              );
            return (
              '<button data-pin="' +
              i +
              '" ' +
              (used ? "disabled" : "") +
              "><b>" +
              (used ? "✓" : i + 1) +
              "</b>" +
              label +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }
    body += button("depart", t("Back to kayak", "عُد إلى القارب"));
  }
  desk("field", completed ? task.result : task.title, body, stageLabel());
  panel.classList.add("field");
}
function pickSpot(i) {
  if (panelId !== "field" || field.complete || paused || shade) return;
  if (field.busy || field.turning || field.testing) return;
  if (!field.select(i)) {
    if (field.step === 1 && field.hits.length === 3)
      hint(
        t(
          "The joint is secure. Use the red switch to test the pump.",
          "الوصلة محكمة. استخدم المفتاح الأحمر لاختبار المضخة.",
        ),
      );
    else if (field.step === 1 && field.hits.length === 1)
      hint(
        t(
          "The coupling is still loose. Seat it before restarting.",
          "الوصلة لا تزال مفكوكة. ثبّتها قبل إعادة التشغيل.",
        ),
      );
    else hint(fieldText(t)[field.step].miss);
    return;
  }
  if (field.step !== 1) ping();
  shoreDesk();
}
function depart() {
  if (panelId !== "field" || field.busy) return;
  dragTurn = null;
  $("#pins").replaceChildren();
  if (field.complete) field.advance();
  lastTrack = -5;
  leaveDesk();
  update(0);
}
function distanceNow() {
  return Math.hypot(sim.p.x - goal().x, sim.p.z - goal().z);
}
let measuring = false,
  shade = false;
function collect() {
  if (
    frozen ||
    story === 3 ||
    !started ||
    paused ||
    shade ||
    subject !== "kayak"
  )
    return;
  if (field.active) {
    if (distanceNow() >= 4.1) {
      notice(
        t("Move within 4 m of the marker.", "اقترب لمسافة ٤ أمتار من العلامة."),
      );
      return;
    }
    lastTrack = -5;
    shoreDesk();
    return;
  }
  if (distanceNow() > 4.1) {
    notice(
      t("Move within 4 m of buoy ", "اقترب لمسافة ٤ أمتار من العوامة ") +
        "AB"[idx],
    );
    return;
  }
  const point =
    story === 2
      ? t("B  /  Follow-up", "B  /  متابعة")
      : idx
        ? t("B  /  Inlet", "B  /  المدخل")
        : t("A  /  Open channel", "A  /  المجرى المفتوح");
  station = idx;
  actionTimer = 0;
  measuring = false;
  desk(
    "sample",
    point,
    p(
      t(
        "Let the kayak settle. A fresh vial takes a sample at the same depth each time.",
        "انتظر حتى يستقر القارب. نجمع كل عيّنة في قارورة نظيفة وعلى العمق نفسه.",
      ),
    ) +
      '<div class="meter"><div class="vial"><div class="liquid" style="--water:' +
      ["#7fc6bb", "#b68a59", "#83b4a3"][story] +
      '"></div></div><div><span id="phase" class="small">' +
      t("Settling…", "استقرار القارب…") +
      '</span><div class="value" dir="ltr">— NTU</div></div></div><div class="progress"><i></i></div><div id="meterAction">' +
      gold("test", t("Take sample", "اجمع العيّنة"), "sample") +
      "</div>",
    t("Turbidity meter   /   Simulation", "مقياس العكارة   /   محاكاة"),
  );
  $("[data-do=test]").disabled = true;
}
function meterTick(dt) {
  let test = $("[data-do=test]");
  if (!measuring) {
    if (test && test.disabled && abs(sim.speed) < 0.16) {
      test.disabled = false;
      $("#phase").textContent = t("Ready", "جاهز");
    }
    return;
  }
  actionTimer += dt;
  let a = actionTimer;
  $(".liquid").style.setProperty("--fill", min(1, a / 1.32) * 77 + "%");
  $(".progress i").style.width = min(100, (a / 2.65) * 100) + "%";
  $("#phase").textContent =
    a < 1.32 ? t("Collecting…", "جمع العينة…") : t("Reading…", "القياس…");
  if (a >= 2.65) {
    measuring = false;
    readings[story] = [4, 16, 6][story];
    $(".value").textContent = readings[story] + " NTU";
    $("#phase").textContent = t("Sample saved", "حُفظت العيّنة");
    $("#meterAction").innerHTML = gold(
      "logged",
      story === 0
        ? t("Continue to B", "تابع إلى B")
        : t("Compare samples", "قارن العيّنات"),
      "book",
    );
    ping();
  }
}
function next() {
  if (story === 0) {
    idx = story = 1;
    leaveDesk();
    notice(
      t(
        "Follow the bearing to the amber buoy.",
        "اتبع المؤشر إلى العوامة البرتقالية.",
      ),
    );
    return;
  }
  if (story === 2) {
    done();
    return;
  }
  desk(
    "compare",
    t("What do we know?", "ماذا نعرف؟"),
    summary() +
      p(
        t(
          "Higher turbidity means cloudier water. Which claim do the two readings support?",
          "ارتفاع العكارة يعني انخفاض صفاء الماء. أي استنتاج تؤيده القراءتان؟",
        ),
      ) +
      textButton(
        "unsafe",
        t("The inlet water is toxic.", "مياه المدخل سامة."),
      ) +
      textButton(
        "inspect",
        t(
          "The inlet is cloudier. We need to check why.",
          "المدخل أكثر عكارة. علينا التحقق من السبب.",
        ),
      ) +
      textButton(
        "fish",
        t("Fish disturbed the sediment.", "حرّكت الأسماك الرواسب."),
      ),
    t("Evidence  /  02", "الأدلة  /  02"),
  );
}
function investigate() {
  targetInspect = true;
  dispatch = reduceMotion.matches ? 0.1 : 1.52;
  panel.hidden = true;
  panelId = "zoom";
}
function decision() {
  desk(
    "solve",
    t("Trace the plume", "تتبّع مصدر العكارة"),
    p(
      t(
        "After rain, brown water is flowing from the drain below a pile of loose soil. What should the site team try first?",
        "بعد المطر، يتدفّق ماء بني من مصرف أسفل كومة تراب مفكّك. ماذا تقترح على فريق الموقع؟",
      ),
    ) +
      textButton(
        "sweep",
        t(
          "Stir the channel to spread the sediment.",
          "تحريك المياه لتوزيع الرواسب.",
        ),
      ) +
      textButton(
        "plug",
        t("Block the storm drain completely.", "إغلاق مصرف الأمطار تماماً."),
      ) +
      textButton(
        "solve",
        t(
          "Cover exposed soil and divert runoff through a settling basin.",
          "تغطية التربة المكشوفة وتوجيه الجريان إلى حوض ترسيب.",
        ),
      ),
    t("Drain SW 01   /   Ranger report", "مصرف SW 01   /   بلاغ للمحمية"),
    true,
  );
}
function fix() {
  desk(
    "fix",
    t("A plan for the inlet", "خطة لمعالجة الجريان"),
    p(
      t(
        "The site team secures the soil and installs a settling basin. The water slows there, allowing particles to settle before it reaches the inlet.",
        "يثبّت الفريق التربة وينشئ حوضاً يبطئ حركة المياه لتترسّب الجسيمات قبل وصولها إلى المدخل.",
      ),
    ) +
      p(
        t(
          "Check buoy B again at the same tide after the next rain.",
          "أعد فحص العوامة B في حالة المد نفسها بعد المطر المقبل.",
        ),
      ) +
      gold("revisit", t("Return in two weeks", "عُد بعد أسبوعين")),
    t("Report received", "تم استلام البلاغ"),
    true,
  );
}
function revisit() {
  shade = true;
  cover.innerHTML =
    "<div>" +
    tag(t("Abu Dhabi   /   Follow-up", "أبوظبي   /   متابعة")) +
    h(t("Two weeks later", "بعد أسبوعين")) +
    "</div>";
  cover.classList.add("up");
  setTimeout(() => {
    story = 2;
    recovery = 1;
    lastTrack = -5;
    sampleMix = 0;
    targetInspect = false;
    inspect = 0;
    sim.p.set(
      sites[1].x - sin(sim.heading) * 2.95,
      0,
      sites[1].z + cos(sim.heading) * 2.95,
    );
    limit(sim.p);
    leaveDesk();
    notice(
      t(
        "Same tide. Test buoy B once more.",
        "حالة المد نفسها. افحص العوامة B مجدداً.",
      ),
      7,
    );
  }, 900);
  setTimeout(() => {
    shade = false;
    cover.classList.remove("up");
  }, 2450);
}
function done() {
  story = 3;
  ping();
  desk(
    "done",
    t("Inlet survey complete", "اكتمل مسح المدخل"),
    summary() +
      p(
        t(
          "Turbidity fell by 10 NTU at the inlet. The water is clearer, though still above the open channel reading. More visits would show whether the improvement lasts.",
          "انخفضت العكارة في المدخل بمقدار ١٠ وحدات. المياه أصفى، لكن عكارتها ما زالت أعلى من المجرى المفتوح. تكشف المتابعة إن كان التحسّن مستمراً.",
        ),
      ) +
      gold("free", t("Explore freely", "استكشف بحرية"), "nav") +
      button("restart", t("Play again", "العب مجدداً")) +
      chapter(),
    t("Mangrove Guardians   /   01 ✓", "حرّاس القرم   /   01 ✓"),
  );
}
function update(dt) {
  if (toastTime > 0) {
    toastTime -= dt;
    if (toastTime <= 0) $("#notice").hidden = true;
  }
  if (panelId === "field" && field.step === 1) repairTick(dt);
  if (panelId === "sample") meterTick(dt);
  if (panelId === "zoom" && (dispatch -= dt) <= 0) decision();
  if (frozen || subject !== "kayak") return;
  distance = distanceNow();
  if (auto && distance < 2.98 && abs(sim.speed) < 0.45) {
    auto = false;
    ping();
  }
  let near = distance < 4.1;
  let key = [near, auto, idx, ar, story, field.step].join("/");
  if (status !== key) {
    status = key;
    $("#bearing").innerHTML =
      story === 3
        ? ""
        : '<div id="target"><span id="arrow">' +
          icon("nav") +
          '</span><bdi id="range"></bdi></div>' +
          (near
            ? field.active
              ? gold(
                  "interact",
                  field.step % 2 ? t("Restore", "رمّم") : t("Search", "ابحث"),
                  "nav",
                )
              : gold(
                  "sample",
                  t("Sample", "عيّنة") + " · " + "AB"[idx],
                  "sample",
                )
            : button(
                "guide",
                auto
                  ? t("Take control", "تحكّم يدوي")
                  : t("Guided paddle", "تجديف موجّه"),
                "nav",
                auto ? "on" : "",
              ));
  }
  if (story !== 3) {
    let offset = angle(
      Math.atan2(goal().x - sim.p.x, sim.p.z - goal().z) - viewYaw,
    );
    $("#arrow").style.transform = "rotate(" + offset + "rad)";
    $("#range").textContent =
      (field.active ? field.step + 1 + "/8" : "AB"[idx]) +
      "  ·  " +
      Math.round(distance) +
      t(" m", " م");
  }
}
function guide() {
  if (
    story === 3 ||
    frozen ||
    shade ||
    paused ||
    subject !== "kayak" ||
    distanceNow() < 4.1
  )
    return;
  auto = !auto;
  resetControls();
  notice(
    auto
      ? t(
          "Guided paddle on. Steer to take control.",
          "التجديف الموجّه نشط. استخدم الأسهم للتحكم.",
        )
      : t("Manual steering", "تحكم يدوي"),
    3,
  );
}
function restart() {
  lensMode(false);
  viewMix = yawNow = zoomNow = sampleMix = 0;
  lastTrack = -5;
  closeMenu();
  auto = false;
  keys.clear();
  sim.reset();
  leavingHome = atInlet = false;
  viewYaw = 0;
  inspect = 0;
  targetInspect = false;
  actionTimer = 0;
  dispatch = 0;
  readings = [];
  idx = story = recovery = 0;
  field.reset();
  $("#pins").replaceChildren();
  started = true;
  scoreUpdate();
  game.hidden = false;
  home.hidden = true;
  leaveDesk();
  notice(
    t(
      "Hold ↑ or W to paddle, or choose Guided paddle.",
      "اضغط مطولاً على ↑ للتجديف أو اختر التجديف الموجّه.",
    ),
    5,
  );
}
async function play() {
  if (loading) return;
  unlock();
  if (sim) {
    restart();
    return;
  }
  loading = true;
  let launch = $("[data-do=play]");
  launch.disabled = true;
  launch.textContent = t("Preparing the lagoon…", "جارٍ تجهيز القناة…");
  await new Promise((r) => setTimeout(r, 60));
  try {
    await Promise.all([$("#crowns").decode(), $("#noura").decode()]);
    init();
    let spl = fx.splash;
    fx.splash = (...args) => {
      spl(...args);
      splashSound(...args);
    };
    restart();
    frame(performance.now());
  } catch (e) {
    console.error(e);
    started = false;
    game.hidden = true;
    home.hidden = false;
    launch.textContent = t(
      "WebGL 2 required. Open in Chrome or Edge.",
      "تتطلب اللعبة WebGL 2. افتحها في كروم أو إيدج.",
    );
  }
  loading = false;
}
function hint(s) {
  $("#hint").textContent = s;
  panel.scrollTop = panel.scrollHeight;
}
const actions = {
  kayak: () => chooseView("kayak"),
  heron: () => chooseView("heron"),
  below: () => chooseView("below"),
  view: () => lensMode(true),
  returnView: () => lensMode(false),
  focus() {
    zoomTarget = 1 - zoomTarget;
    lensButtons();
  },
  spin() {
    spin = !spin;
    lensButtons();
  },
  play,
  lang() {
    ar = !ar;
    face();
    if (menu) showMenu(menu);
    $("#notice").hidden = true;
  },
  sound: openMix,
  mixDone,
  muteAll() {
    prefs.muted = !prefs.muted;
    applyMix();
  },
  help: () => showMenu("help"),
  journal: () => showMenu("journal"),
  pause: () => showMenu("pause"),
  close: () => (menu === "audio" ? mixDone() : closeMenu()),
  quality() {
    quality = { auto: "light", light: "full", full: "auto" }[quality];
    low = quality === "light" || (quality === "auto" && defaultLow);
    resize();
    showMenu("pause");
  },
  restart,
  home() {
    closeMenu();
    started = false;
    game.hidden = true;
    home.hidden = false;
    face();
    scoreUpdate();
  },
  guide,
  interact: collect,
  crank,
  safeWater() {
    hint(
      t(
        "The gauge measures flow. Testing for germs or chemicals requires other equipment.",
        "يقيس المؤشر التدفّق. يتطلّب فحص الجراثيم والمواد الكيميائية أجهزة أخرى.",
      ),
    );
  },
  verifyFlow() {
    if (panelId !== "field" || !field.testing) return;
    field.verify();
    ping();
    shoreDesk();
  },
  depart,
  sail: depart,
  rescue() {
    field.call();
    shoreDesk();
  },
  sample: collect,
  test() {
    measuring = true;
    $("#meterAction").innerHTML =
      '<div class="small">' +
      t("Meter active · Keep the vial still", "القياس جارٍ · ثبّت العيّنة") +
      "</div>";
  },
  logged: next,
  inspect: investigate,
  solve: fix,
  revisit,
  free: leaveDesk,
  unsafe() {
    hint(
      t(
        "The meter measures cloudiness. It cannot detect toxins.",
        "يقيس الجهاز العكارة ولا يكشف السموم.",
      ),
    );
  },
  fish() {
    hint(
      t(
        "We have no evidence about fish stirring sediment. Compare the numbers.",
        "لا دليل على أن الأسماك حرّكت الرواسب. قارن الأرقام.",
      ),
    );
  },
  sweep() {
    hint(
      t(
        "Stirring puts more particles into the water. Look upstream.",
        "التحريك يزيد الجسيمات العالقة. ابحث عن المصدر.",
      ),
    );
  },
  plug() {
    hint(
      t(
        "A blocked drain could flood the site. Slow the runoff and trap the soil.",
        "قد يسبّب الانسداد فيضاناً. أبطئ الجريان واحتجز التراب.",
      ),
    );
  },
};
const overlay = $("#pins");
overlay.addEventListener("pointerdown", (ev) => {
  if (ev.target.id !== "handle" || dragTurn || !field.turning) return;
  const y = (key) =>
    overlay.querySelector('[data-arc="' + key + '"]').getBoundingClientRect()
      .top;
  dragTurn = {
    id: ev.pointerId,
    from: ev.clientY,
    range: Math.max(48, y("1") - y("0")),
    start: field.turn,
    moved: false,
  };
  overlay.setPointerCapture(ev.pointerId);
  ev.preventDefault();
});
overlay.addEventListener("pointermove", (ev) => {
  if (ev.pointerId !== dragTurn?.id) return;
  const dy = ev.clientY - dragTurn.from;
  if (Math.abs(dy) > 4) dragTurn.moved = true;
  if (dragTurn.moved) field.wind(dragTurn.start + dy / (dragTurn.range * 0.94));
});
overlay.addEventListener("pointerup", (ev) => {
  if (ev.pointerId !== dragTurn?.id) return;
  if (!dragTurn.moved) crank();
  dragTurn = null;
});
overlay.addEventListener("lostpointercapture", () => (dragTurn = null));
document.addEventListener("click", (ev) => {
  if (ev.target.id === "handle" && ev.detail === 0) crank();
  const pin = ev.target.closest("[data-pin]");
  if (pin) {
    pickSpot(+pin.dataset.pin);
    return;
  }
  const a = ev.target.closest("[data-do]")?.dataset.do;
  if (a && !shade) {
    if (!started && a !== "sound" && !engine) unlock();
    actions[a]?.();
    scoreUpdate();
  }
});
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  if (menu === "audio") mixDone();
  else closeMenu();
});
const map = { arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" };
function key(k, down) {
  if (!"wasd".split("").includes(k)) return;
  if (down) {
    if (!started || paused || frozen || shade) return;
    lensMode(false);
    auto = false;
    keys.add(k);
  } else keys.delete(k);
  $('[data-key="' + k + '"]')?.classList.toggle("held", down);
}
function resetControls() {
  for (let k of "wasd") key(k, false);
}
window.addEventListener("blur", resetControls);
window.addEventListener("pagehide", () => audioContext?.suspend());
window.addEventListener("pageshow", () => {
  if (audioContext && !document.hidden) audioContext.resume().catch(() => {});
});
document.addEventListener("visibilitychange", () => {
  resetControls();
  if (document.hidden) audioContext?.suspend();
  else audioContext?.resume().catch(() => {});
});
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || shade) return;
  if (!e.repeat && e.key.toLowerCase() === "m") {
    prefs.muted = !prefs.muted;
    applyMix();
    return;
  }
  if (!started || paused) return;
  let a = e.key.toLowerCase(),
    k = map[a] || a;
  if (map[a]) e.preventDefault();
  if (e.repeat) return;
  if (panelId === "field") {
    if (field.testing && ["1", "2"].includes(k)) {
      if (k === "1") actions.safeWater();
      else actions.verifyFlow();
      return;
    }
    if (field.turning && ["e", "arrowdown"].includes(a)) {
      crank();
      return;
    }
    if (
      ["1", "2", "3"].includes(k) &&
      !field.complete &&
      !$("[data-do=rescue]")
    )
      pickSpot(Number(k) - 1);
    if (k === "escape") depart();
    if (k === "e") {
      if (field.complete) depart();
      else if ($("[data-do=rescue]")) actions.rescue();
    }
    return;
  }
  if (frozen) return;
  if (k === "v" || (k === "escape" && orbit)) lensMode(!orbit);
  else if (k === "escape") showMenu("pause");
  else if (k === "e") collect();
  else if (k === "j") showMenu("journal");
  else if (k === "g") guide();
  else key(k, true);
});
window.addEventListener("keyup", (e) => {
  let a = e.key.toLowerCase();
  key(map[a] || a, false);
});
$("#pad").addEventListener("pointerdown", (e) => {
  let b = e.target.closest("button");
  if (!b) return;
  e.preventDefault();
  b.setPointerCapture(e.pointerId);
  key(b.dataset.key, true);
});
for (let name of ["pointerup", "lostpointercapture", "pointercancel"])
  $("#pad").addEventListener(name, (e) => {
    let b = e.target.closest("button");
    if (b) key(b.dataset.key, false);
  });
$("#pad").oncontextmenu = (e) => e.preventDefault();
face();
