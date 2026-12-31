// Start only from a user gesture. A gain ramp lets the planning theme and
// grid loop overlap briefly, even when the player switches scenes rapidly.
export function createMix(button, t, icon) {
  const tracks = ["coastscore", "grid", "build", "reward", "skyline"].map(id =>
    document.getElementById(id + "Audio")
  );
  const contextClass = window.AudioContext || window.webkitAudioContext;
  let filmClock,
    held = false,
    muted = false,
    active = false,
    stage = "intro",
    ctx;
  try {
    muted = localStorage.getItem("fujairah2050:mute") === "1";
  } catch {}
  function label() {
    const name = muted
      ? t("Turn sound on", "تشغيل الصوت")
      : t("Mute sound", "كتم الصوت");
    button.title = name;
    button.setAttribute("aria-label", name);
    button.innerHTML = icon(muted ? "quiet" : "sound");
  }
  function unlock() {
    if (active) return;
    active = true;
    try {
      if (contextClass) ctx = new contextClass();
    } catch {}
    for (const el of tracks) {
      el.src = el.dataset.src;
      if (ctx) {
        el.level = ctx.createGain();
        el.level.gain.value = 0;
        ctx
          .createMediaElementSource(el)
          .connect(el.level)
          .connect(ctx.destination);
      }
    }
  }
  function level(el, volume, seconds) {
    if (!ctx) {
      el.volume = volume;
      return;
    }
    const gain = el.level.gain,
      now = ctx.currentTime;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.linearRampToValueAtTime(volume, now + seconds);
  }
  function update(cue = false) {
    if (!active) return;
    const silent = muted || document.hidden;
    if (ctx && !silent && ctx.state !== "running") ctx.resume().catch(() => {});
    const challenge = stage === "heat" || stage === "leak";
    tracks.forEach((el, i) => {
      clearTimeout(el.stopTimer);
      const loop = i < 2 || i === 4;
      const volume = silent
        ? 0
        : [
            challenge || stage === "film"
              ? 0
              : stage === "results"
                ? 0.23
                : 0.45,
            challenge ? 0.52 : 0,
            stage === "construct" ? 0.36 : 0,
            stage === "results" && cue ? 0.65 : 0,
            stage === "film" && !held ? 0.63 : 0,
          ][i];
      if (volume) {
        if (!loop) el.currentTime = 0;
        if (
          i === 4 &&
          el.paused &&
          filmClock &&
          Math.abs(el.currentTime - filmClock.time) > 0.15
        )
          el.currentTime = filmClock.time;
        level(el, volume, loop ? 0.6 : 0.015);
        if (el.paused) el.play().catch(() => {});
      } else if (!el.paused) {
        if (silent || !loop || (i === 4 && held)) {
          el.pause();
          level(el, 0, 0);
        } else {
          level(el, 0, 0.48);
          el.stopTimer = setTimeout(() => el.pause(), 510);
        }
      }
    });
  }
  button.onclick = () => {
    muted = !muted;
    try {
      localStorage.setItem("fujairah2050:mute", muted ? "1" : "0");
    } catch {}
    if (!muted) unlock();
    update();
    label();
  };
  document.addEventListener("visibilitychange", () => update());
  window.addEventListener("pagehide", () =>
    tracks.forEach(el => {
      clearTimeout(el.stopTimer);
      el.pause();
    })
  );
  window.addEventListener("pageshow", () => update());
  return {
    label,
    playback(clock) {
      filmClock = clock;
      held = clock.paused;
      const cue = tracks[4];
      if (active && cue.readyState > 0) cue.currentTime = clock.time;
      if (stage === "film") update();
    },
    enter(next, award) {
      stage = next;
      if (!muted && stage === "mission") unlock();
      update(award);
    },
  };
}
