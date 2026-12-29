// Shared across the classic prologue and the bundled dive and field lab.
const tides = (() => {
  const files = /* soundtrack */ {};
  const box = $("soundPanel"),
    storage = "pearl.mix.1";
  const text = (a, b) => (ar ? b : a);
  const Audio = window.AudioContext || window.webkitAudioContext;
  const cache = new Map(),
    voices = new Set(),
    recent = new Map();
  const cues = {
    latch: [0, 0.55, 0.74],
    shutter: [1, 0.41, 0.67],
    paper: [2, 1.52, 0.74],
    dive: [4, 3.62, 0.5],
    breath: [8, 1.38, 0.43],
    trail: [10, 1.6, 0.43],
    shells: [12, 0.51, 0.85],
    fin: [13, 0.89, 0.22],
    ripple: [14, 1, 0.43],
    wake: [16, 1.55, 0.52],
  };
  const tracks = {
    cover: ["journal", "shore"],
    journal: ["journal", "shore"],
    bank: ["bank", "water"],
    research: ["research", "water"],
    bloom: ["bloom", "water"],
    pearl: ["pearl", "water"],
  };
  let ctx,
    out,
    score,
    bed,
    effects,
    chapter = "cover",
    version = 0,
    playing = [],
    failed = false;
  const prefs = { music: 74, fx: 80, muted: false };
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    for (const k of ["music", "fx"])
      if (Number.isFinite(saved?.[k]))
        prefs[k] = Math.max(0, Math.min(100, saved[k]));
    prefs.muted = saved?.muted === true;
  } catch {}
  function gain(to, level = 1) {
    const g = ctx.createGain();
    g.gain.value = level;
    g.connect(to);
    return g;
  }
  function ease(node, v, time = 0.08) {
    const t = ctx.currentTime,
      p = node.gain;
    p.cancelScheduledValues(t);
    p.setTargetAtTime(v, t, time);
  }
  function balance() {
    if (!ctx) return;
    const reading = $("lens").open || $("survey").open || $("slate").open;
    const pause =
      $("guide").open ||
      ($("slate").open && $("slate").dataset.paused === "true");
    ease(out, prefs.muted || (pause && !box.open) ? 0 : 0.94, 0.024);
    ease(
      score,
      (prefs.music / 100) ** 1.5 *
        (reading ? 0.46 : chapter === "cover" ? 0.69 : 0.89),
      0.17
    );
    ease(effects, (prefs.fx / 100) ** 1.5);
    ease(bed, reading ? 0.28 : chapter === "journal" ? 0.32 : 0.56, 0.25);
  }
  async function load(name) {
    if (!cache.has(name)) {
      const task = fetch(files[name])
        .then(r => {
          if (!r.ok) throw Error(name);
          return r.arrayBuffer();
        })
        .then(bytes => ctx.decodeAudioData(bytes));
      cache.set(name, task);
      task.catch(() => {
        cache.delete(name);
        failed = true;
        labels();
      });
    }
    return cache.get(name);
  }
  function route() {
    const ticket = ++version;
    if (!ctx) return;
    tracks[chapter].forEach(async (name, i) => {
      if (playing[i]?.name === name) return;
      let buffer;
      try {
        buffer = await load(name);
      } catch {
        return;
      }
      if (ticket !== version) return;
      const from = playing[i],
        src = ctx.createBufferSource(),
        vol = gain(i ? bed : score, 0);
      src.buffer = buffer;
      src.loop = name !== "pearl";
      src.connect(vol);
      const t = ctx.currentTime,
        fade = from ? (name === "pearl" ? 0.48 : 1.67) : 0.42;
      if (from) {
        ease(from.vol, 0, fade / 4);
        from.src.stop(t + fade * 1.7);
      }
      src.start(t);
      ease(vol, 1, name === "pearl" ? 0.026 : fade / 3);
      playing[i] = { name, src, vol };
      src.onended = () => {
        vol.disconnect();
        src.disconnect();
      };
      if (name === "pearl") {
        // Return to a low bed of strings after the journal flourish.
        src.onended = () => {
          vol.disconnect();
          src.disconnect();
          if (playing[i]?.src === src && chapter === "pearl") scene("bank");
        };
      }
    });
  }
  function unlock() {
    if (!Audio || document.hidden) return;
    if (!ctx) {
      try {
        ctx = new Audio();
        out = gain(ctx.destination, 0);
        score = gain(out);
        effects = gain(out);
        bed = gain(effects);
        balance();
        // Let the player's first selection win over a speculative cover download.
        if (chapter === "cover")
          setTimeout(() => {
            if (chapter === "cover") route();
          }, 120);
        else route();
        load("touch").catch(() => {});
      } catch {
        failed = true;
        labels();
        return;
      }
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  }
  function scene(name) {
    if (chapter === name) return;
    chapter = name;
    recent.clear();
    for (const v of voices) {
      ease(v, 0, 0.035);
    }
    balance();
    route();
  }
  function emit(src, level, pan) {
    const vol = gain(effects, level);
    voices.add(vol);
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.min(0.72, Math.max(-0.72, pan));
      p.connect(vol);
      src.connect(p);
    } else src.connect(vol);
    src.onended = () => {
      voices.delete(vol);
      vol.disconnect();
      src.disconnect();
    };
    return vol;
  }
  function allow(id, ms = 85) {
    if (!ctx || document.hidden || prefs.muted || !prefs.fx || voices.size > 10)
      return false;
    const now = performance.now();
    if (now - (recent.get(id) ?? -1e5) < ms) return false;
    recent.set(id, now);
    return true;
  }
  async function fx(id, pan = 0, rate = 1, volume = 1) {
    if (!allow(id, id === "breath" || id === "trail" ? 1500 : 110)) return;
    const start = performance.now(),
      here = chapter;
    let buffer;
    try {
      buffer = await load("touch");
    } catch {
      return;
    }
    if (
      here !== chapter ||
      document.hidden ||
      performance.now() - start > (id === "dive" ? 1350 : 450)
    )
      return;
    const [at, length, level] = cues[id];
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    emit(src, level * volume, pan);
    src.start(0, at, length);
  }
  // Short nonmusical instrument transients. Pitch tracks the chosen control.
  function ping(
    frequency = 800,
    length = 0.22,
    level = 0.09,
    pan = 0,
    end = frequency
  ) {
    if (!allow("ping", 60)) return;
    const src = ctx.createOscillator(),
      t = ctx.currentTime;
    src.frequency.setValueAtTime(frequency, t);
    src.frequency.exponentialRampToValueAtTime(end, t + length * 0.82);
    const envelope = emit(src, 0, pan).gain;
    envelope.linearRampToValueAtTime(level, t + 0.012);
    envelope.exponentialRampToValueAtTime(0.0001, t + length);
    src.start(t);
    src.stop(t + length + 0.02);
  }
  function labels() {
    const off = prefs.muted || (!prefs.music && !prefs.fx);
    const label = text("Audio settings", "إعدادات الصوت");
    for (const button of document.querySelectorAll(".mixKey")) {
      button.title = label;
      button.setAttribute("aria-label", label);
      button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM${off ? "16 9l6 6m0-6l-6 6" : "16 8q4 4 0 8m3-11q7 7 0 14"}"/></svg>`;
    }
    $("soundTitle").textContent = label;
    $("musicText").textContent = text("Music", "الموسيقى");
    $("fxText").textContent = text(
      "Effects & ambience",
      "المؤثرات وأصوات البيئة"
    );
    for (const k of ["music", "fx"]) {
      $(k + "Level").value = prefs[k];
      $(k + "Value").textContent = prefs[k] + "%";
    }
    $("soundMute").textContent = prefs.muted
      ? text("Unmute", "تشغيل الصوت")
      : text("Mute all", "كتم الكل");
    $("soundMute").setAttribute("aria-pressed", prefs.muted);
    $("soundDone").textContent = text("Done", "تمّ");
    $("soundNotice").hidden = !!Audio && !failed;
    $("soundNotice").textContent = text(
      "Some audio is unavailable. You can keep playing.",
      "بعض الأصوات غير متاحة. يمكنكِ مواصلة اللعب."
    );
  }
  function change() {
    try {
      localStorage.setItem(storage, JSON.stringify(prefs));
    } catch {}
    labels();
    balance();
  }
  function mount(before) {
    const b = document.createElement("button");
    b.className = "circle mixKey";
    b.setAttribute("aria-haspopup", "dialog");
    b.onclick = () => {
      unlock();
      labels();
      box.showModal();
      balance();
    };
    $(before).before(b);
    labels();
  }
  $("soundDone").onclick = () => box.close();
  box.onclose = balance;
  $("soundMute").onclick = () => {
    prefs.muted = !prefs.muted;
    change();
  };
  for (const k of ["music", "fx"]) {
    $(k + "Level").oninput = e => {
      prefs[k] = Number(e.target.value);
      if (prefs[k]) prefs.muted = false;
      change();
    };
  }
  $("fxLevel").onchange = () => fx("trail", 0, 1.25);
  for (const key of ["lang", "pause", "dPause", "dClose"]) mount(key);
  const observer = new MutationObserver(balance);
  for (const id of ["slate", "survey", "lens", "guide"])
    observer.observe($(id), { attributes: true, attributeFilter: ["open"] });
  new MutationObserver(labels).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  function visibility() {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else ctx.resume().catch(() => {});
  }
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("pagehide", () => ctx?.suspend().catch(() => {}));
  window.addEventListener("pageshow", visibility);
  for (const event of ["pointerdown", "touchend", "click", "keydown"])
    document.addEventListener(event, unlock, { capture: true, passive: true });
  document.addEventListener(
    "keydown",
    e => {
      if (box.open) {
        e.stopImmediatePropagation();
        return;
      }
      if (
        e.code === "KeyM" &&
        !e.repeat &&
        !e.altKey &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        prefs.muted = !prefs.muted;
        change();
      }
    },
    true
  );
  return { scene, fx, ping, mount };
})();
