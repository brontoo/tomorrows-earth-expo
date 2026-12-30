// One context for the score, interface, rotor and reservoir. The two video
// soundtracks stay on their own media clocks for seeking and half speed.
export function createMix() {
  let ctx,
    master,
    score,
    reading = false,
    muted = false,
    paused = false,
    music,
    zone = "",
    room,
    lastEffect,
    epoch = 0;
  const buffers = new Map();
  const levels = {
    summit: 0.57,
    flight: 0.44,
    rescue: 0.62,
    basin: 0.46,
    safe: 0.68,
    weather: 0.275,
    ridgeWeather: 0.095,
    radio: 0.64,
    seal: 0.84,
    thunder: 0.62,
  };
  const repeats = ["summit", "flight", "rescue", "basin", "weather"];
  function load(name) {
    if (buffers.has(name)) return buffers.get(name);
    // Keep just the current and adjacent score in decoded PCM on phones.
    if (name !== "weather" && (repeats.includes(name) || name === "safe")) {
      const scores = [...buffers.keys()].filter(
        k => k !== "weather" && (repeats.includes(k) || k === "safe")
      );
      if (scores.length >= 2) buffers.delete(scores[0]);
    }
    const pending = fetch(document.getElementById("cue-" + name).dataset.src)
      .then(r => {
        if (!r.ok) throw Error("Audio unavailable");
        return r.arrayBuffer();
      })
      .then(data => ctx.decodeAudioData(data))
      .catch(() => {
        buffers.delete(name);
        return null;
      });
    buffers.set(name, pending);
    return pending;
  }
  function fade(track, target, seconds) {
    if (!track) return;
    const p = track.gain.gain,
      now = ctx.currentTime;
    p.cancelScheduledValues(now);
    p.setValueAtTime(p.value, now);
    p.linearRampToValueAtTime(target, now + seconds);
    if (!target) track.src.stop(now + seconds + 0.01);
  }
  function play(name, buffer, volume, rise, delay = 0) {
    const src = ctx.createBufferSource(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = repeats.includes(name);
    if (name === "summit") src.loopStart = 2.5; // Play the atmospheric pickup once.
    const isMusic = (src.loop && name !== "weather") || name === "safe";
    src.connect(gain).connect(isMusic ? score : master);
    gain.gain.value = 0;
    src.onended = () => {
      src.disconnect();
      gain.disconnect();
    };
    const track = { src, gain, name };
    fade(track, volume, rise);
    src.start(ctx.currentTime + delay);
    return track;
  }
  function silent() {
    return muted || paused || document.hidden;
  }
  // The opening already contains ridge wind. Bring the rain forward
  // when the drone takes off without restarting the weather loop.
  const weatherLevel = () =>
    zone === "summit" ? levels.ridgeWeather : levels.weather;
  function update() {
    if (!ctx) return;
    master.gain.setTargetAtTime(silent() ? 0 : 1, ctx.currentTime, 0.012);
    if (silent() || !zone) return;
    const token = epoch;
    if (!music)
      load(zone).then(buffer => {
        if (buffer && !music && token === epoch && !silent())
          music = play(
            zone,
            buffer,
            levels[zone],
            zone === "safe" ? 0.27 : 1.1
          );
      });
    if (["summit", "flight", "rescue"].includes(zone) && !room)
      load("weather").then(buffer => {
        if (buffer && !room && token === epoch && !silent())
          room = play("weather", buffer, weatherLevel(), 1.5);
      });
  }
  function unlock() {
    if (muted || document.hidden) return;
    try {
      if (!ctx) {
        ctx = new AudioContext();
        master = ctx.createGain();
        master.connect(ctx.destination);
        score = ctx.createGain();
        score.gain.value = reading ? 0.52 : 1;
        score.connect(master);
        update();
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
    } catch {
      /* The game also runs without Web Audio. */
    }
  }
  // Leave effects and the weather audible while students read or choose.
  function soften(value) {
    if (reading === value) return;
    reading = value;
    if (score)
      score.gain.setTargetAtTime(
        value ? 0.52 : 1,
        ctx.currentTime,
        value ? 0.09 : 0.22
      );
  }
  function scene(next) {
    if (zone === next && !paused) return;
    paused = false;
    if (zone !== next) {
      epoch++;
      zone = next;
      soften(false);
      fade(music, 0, 0.84);
      music = null;
      if (room && !["summit", "flight", "rescue"].includes(zone)) {
        fade(room, 0, 0.85);
        room = null;
      } else if (room) fade(room, weatherLevel(), 1.5);
      if (lastEffect) fade(lastEffect, 0, 0.12);
      lastEffect = null;
    }
    update();
  }
  function effect(name, delay = 0) {
    if (!ctx || silent()) return;
    const token = epoch;
    load(name).then(buffer => {
      if (!buffer || token !== epoch || silent()) return;
      fade(lastEffect, 0, 0.05);
      lastEffect = play(name, buffer, levels[name], 0.014, delay);
    });
  }
  function pause(value) {
    if (value === paused) return;
    paused = value;
    update();
  }
  function mute(value) {
    muted = value;
    if (!value) unlock();
    update();
  }
  document.addEventListener("visibilitychange", update);
  // Respect autoplay policy. The first click or key is enough on touch kiosks.
  document.addEventListener("click", unlock, true);
  document.addEventListener("keydown", unlock, true);
  return {
    scene,
    soften,
    effect,
    pause,
    mute,
    unlock,
    get ctx() {
      return ctx;
    },
    get output() {
      return master;
    },
  };
}
