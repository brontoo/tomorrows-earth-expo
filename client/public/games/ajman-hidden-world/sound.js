// All recordings are local. The portable build embeds the same files.
const soundscape = (() => {
  const files = {
    dawn: "sound/aj-dawn.mp3",
    field: "sound/aj-camera.mp3",
    micro: "sound/aj-lens.mp3",
    eco: "sound/aj-flowers.mp3",
    burn: "sound/aj-heat.mp3",
    night: "sound/aj-night.mp3",
    award: "sound/aj-award.mp3",
    wadi: "sound/aj-wadi.mp3",
    dark: "sound/aj-dark.mp3",
    foley: "sound/aj-foley.mp3",
  };
  // Start, length, gain and rate within a single file of isolated sounds.
  const cues = {
    shutter: [0, 0.32, 1, 0.94],
    switch: [0.42, 0.31, 0.59, 1],
    pencil: [0.83, 0.87, 0.46, 1],
    bird: [1.8, 0.98, 0.66, 1],
    bee: [2.88, 1.59, 0.51, 1],
    leaves: [4.57, 0.59, 0.72, 0.93],
    stone: [5.26, 0.84, 0.8, 1],
    flutter: [6.2, 1.01, 0.68, 0.82],
    confirm: [7.31, 1.82, 0.44, 1],
    thermal: [9.23, 0.22, 0.34, 0.49],
  };
  const key = "ajman-sound-v1";
  const prefs = { music: 70, effects: 76, mute: false };
  try {
    const old = JSON.parse(localStorage.getItem(key));
    for (const k of ["music", "effects"])
      if (Number.isFinite(old?.[k])) prefs[k] = clamp(old[k], 0, 100);
    prefs.mute = old?.mute === true;
  } catch {}
  let ctx,
    music,
    effects,
    master,
    score,
    air,
    filmTime = 0,
    filmPaused = true;
  const cache = new Map(),
    voices = new Set(),
    recent = new Map();
  const pages = [...document.querySelectorAll("main")];
  const page = () => pages.find(x => !x.hidden);
  const panel = $("soundPanel");
  function decoded(id) {
    if (!cache.has(id)) {
      const data = files[id];
      const bytes = data.startsWith("data:")
        ? Promise.resolve(
            Uint8Array.from(atob(data.split(",")[1]), c => c.charCodeAt(0))
              .buffer
          )
        : fetch(data).then(r => {
            if (!r.ok) throw Error(r.status);
            return r.arrayBuffer();
          });
      cache.set(
        id,
        bytes
          .then(b => ctx.decodeAudioData(b))
          .catch(() => {
            cache.delete(id);
            console.warn("Could not load Ajman audio", id);
            return null;
          })
      );
    }
    return cache.get(id);
  }
  function gain(parent, level = 1) {
    const node = ctx.createGain();
    node.gain.value = level;
    node.connect(parent);
    return node;
  }
  function fade(node, value, duration) {
    const t = ctx.currentTime;
    const param = node.gain;
    const start = param.value;
    param.cancelScheduledValues(t);
    param.setValueAtTime(start, t);
    param.linearRampToValueAtTime(value, t + duration);
  }
  function levels() {
    if (!ctx) return;
    fade(master, prefs.mute ? 0 : 1, 0.035);
    fade(music, (prefs.music / 100) * (modal.open ? 0.53 : 1), 0.18);
    fade(effects, prefs.effects / 100, 0.045);
  }
  function unlock(event) {
    if (!ctx) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        ctx = new Audio();
      } catch {
        return;
      }
      master = gain(ctx.destination, prefs.mute ? 0 : 1);
      music = gain(master, 0);
      effects = gain(master, 0);
      levels();
      decoded("foley");
      syncScene();
    }
    if (event.target.closest?.("#missionStart")) decoded("dawn");
    if (ctx.state !== "running" && !document.hidden)
      ctx.resume().catch(() => {});
  }
  function retire(track, seconds) {
    if (!track?.source) return;
    fade(track.vol, 0, seconds);
    track.source.stop(ctx.currentTime + seconds + 0.01);
  }
  function bed(old, id, isAir = false, seek = false) {
    if (old?.id === id && !seek) return old;
    const film = id === "dawn" || old?.id === "dawn";
    retire(old, film ? 0.055 : 0.58);
    if (!id) return null;
    const next = { id };
    decoded(id).then(buffer => {
      if (!buffer || (isAir ? air : score) !== next) return;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = id !== "dawn" && id !== "award";
      const level = isAir
        ? id === "dark"
          ? 0.11
          : 0.145
        : id === "dawn"
          ? 1
          : id === "award"
            ? 0.91
            : 0.56;
      next.source = src;
      next.vol = gain(isAir ? effects : music, 0);
      src.connect(next.vol);
      fade(
        next.vol,
        level,
        id === "dawn" ? 0.055 : id === "award" ? 0.22 : 0.65
      );
      // Preserve the very first oud attack during brief decode delays.
      const offset = id === "dawn" && filmTime > 0.3 ? filmTime : 0;
      next.zero = ctx.currentTime - offset;
      src.start(0, offset);
    });
    return next;
  }
  function syncScene(seek = false) {
    if (!ctx) return;
    const main = page(),
      id = main?.id;
    const film = id === "briefing",
      quiet = !main || id === "home" || (film && filmPaused);
    const tune = quiet
      ? null
      : film
        ? "dawn"
        : main.dataset.phase === "award"
          ? "award"
          : id;
    const ambience = quiet ? null : id === "night" ? "dark" : "wadi";
    score = bed(score, tune, false, film && seek);
    air = bed(air, ambience, true);
    for (const name of cache.keys())
      if (!["foley", tune, ambience].includes(name)) cache.delete(name);
    levels();
  }
  function stopCues() {
    if (!ctx) return;
    for (const v of voices) retire(v, 0.035);
    voices.clear();
    recent.clear();
  }
  function play(name, rate = 1, volume = 1) {
    if (!ctx || document.hidden || prefs.mute || !prefs.effects) return;
    const at = ctx.currentTime;
    if (at - (recent.get(name) ?? -1) < 0.17) return;
    recent.set(name, at);
    const v = {};
    voices.add(v);
    decoded("foley").then(buffer => {
      if (
        !buffer ||
        !voices.has(v) ||
        ctx.currentTime - at > 0.35 ||
        document.hidden
      ) {
        voices.delete(v);
        return;
      }
      const [start, length, level, speed] = cues[name];
      v.source = ctx.createBufferSource();
      v.source.buffer = buffer;
      v.source.playbackRate.value = speed * rate;
      v.vol = gain(effects, level * volume);
      v.source.connect(v.vol);
      v.source.onended = () => voices.delete(v);
      v.source.start(0, start, length);
    });
  }
  function film(t, paused, jump = false) {
    filmTime = t;
    filmPaused = paused;
    if (jump || paused) stopCues();
    syncScene(jump);
  }
  function clock(seconds) {
    filmTime = seconds;
    // Catch up if rendering falls well behind the audio clock.
    if (
      score?.id === "dawn" &&
      score.source &&
      Math.abs(ctx.currentTime - score.zero - seconds) > 0.4
    )
      syncScene(true);
  }
  let previous = page();
  const observer = new MutationObserver(() => {
    if (page() !== previous) {
      stopCues();
      previous = page();
      if (panel.open) panel.close();
    }
    syncScene();
  });
  for (const main of pages)
    observer.observe(main, {
      attributes: true,
      attributeFilter: ["hidden", "data-phase"],
    });
  new MutationObserver(levels).observe(modal, {
    attributes: true,
    attributeFilter: ["open"],
  });
  for (const event of ["pointerdown", "keydown", "click"])
    document.addEventListener(event, unlock, true);
  function visible() {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else ctx.resume().catch(() => {});
  }
  document.addEventListener("visibilitychange", visible);
  window.addEventListener("pagehide", () => ctx?.suspend().catch(() => {}));
  window.addEventListener("pageshow", visible);

  paths.speaker =
    "M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14";
  paths.muted = "M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5";
  const buttons = [
    ...document.querySelectorAll("#home .nav, header .nav, #reelNav"),
  ].map(nav => {
    const b = document.createElement("button");
    b.className = "round soundToggle";
    b.setAttribute("aria-haspopup", "dialog");
    b.onclick = () => panel.showModal();
    nav.insertBefore(
      b,
      nav.id === "reelNav" ? $("filmLang") : nav.firstElementChild
    );
    return b;
  });
  function labels() {
    const silent = prefs.mute || (!prefs.music && !prefs.effects);
    for (const b of buttons) {
      b.innerHTML = icon(silent ? "muted" : "speaker");
      b.title = L("Sound settings", "إعدادات الصوت");
      b.setAttribute(
        "aria-label",
        b.title + (silent ? L(" · muted", " · مكتوم") : "")
      );
    }
    put("audioTitle", L("Sound", "الصوت"));
    put("musicLabel", L("Music", "الموسيقى"));
    put("effectsLabel", L("Nature & effects", "أصوات الطبيعة والمؤثرات"));
    put(
      "muteAll",
      icon(silent ? "speaker" : "muted") +
        (silent ? L("Unmute", "تشغيل الصوت") : L("Mute all", "كتم الكل"))
    );
    put("audioDone", L("Done", "تمّ"));
    for (const k of ["music", "effects"]) {
      $(k + "Range").value = prefs[k];
      $(k + "Level").textContent = num(prefs[k]) + "%";
    }
  }
  function change() {
    levels();
    labels();
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch {}
  }
  for (const k of ["music", "effects"]) {
    $(k + "Range").oninput = e => {
      prefs[k] = +e.target.value;
      prefs.mute = false;
      change();
    };
  }
  $("effectsRange").onchange = () => play("confirm");
  $("muteAll").onclick = () => {
    if (!prefs.music && !prefs.effects) {
      prefs.music = 70;
      prefs.effects = 76;
      prefs.mute = false;
    } else prefs.mute = !prefs.mute;
    change();
  };
  $("audioDone").onclick = () => panel.close();
  panel.addEventListener("keydown", e => e.stopPropagation());
  panel.onclick = e => {
    if (e.target === panel) panel.close();
  };
  new MutationObserver(labels).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  labels();
  return { play, film, clock };
})();
