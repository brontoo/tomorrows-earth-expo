// All cues belong to devices, the building or the mission. There is no
// listener attached to the player and no movement input to the mix.
import { officeSound } from "./office-audio.js";

const preferenceKey = "dubai-office-sound-v1";
const defaults = { music: 48, effects: 66, muted: false };
export function readLevels() {
  const settings = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    for (const channel of ["music", "effects"]) {
      const level = saved?.[channel];
      if (Number.isInteger(level) && level >= 0 && level <= 100)
        settings[channel] = level;
    }
    settings.muted = saved?.muted === true;
  } catch {
    /* Local preferences are optional on classroom devices. */
  }
  return settings;
}
export function saveLevels(settings) {
  try {
    localStorage.setItem(preferenceKey, JSON.stringify(settings));
  } catch {}
}

// The Tidal Light stems share a downbeat. Keep them on one clock, even
// during a fade, so that a repair never restarts a musical phrase.
const durations = { notebook: 48, courses: 48, silt: 24, arrival: 12 };
// Three semitones up from the original 80 bpm to about 95 bpm.
const rate = 2 ** (3 / 12);
async function loadPart(ctx, name, url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(name);
  const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
  const length = Math.round(durations[name] * buffer.sampleRate);
  if (Math.abs(buffer.length - length) > buffer.sampleRate * 0.15)
    throw new Error(name);
  // MP3 decoders differ in whether they remove the 32 kHz encoder delay.
  const excess = buffer.length - length;
  const offset =
    excess > buffer.sampleRate * 0.02
      ? Math.min(excess, Math.round((1105 * buffer.sampleRate) / 32000))
      : 0;
  const end = Math.min(buffer.length, offset + length);
  const feather = Math.round(0.004 * buffer.sampleRate);
  for (let i = 0; i < buffer.numberOfChannels; i++) {
    const data = buffer.getChannelData(i);
    for (let j = 0; j < feather; j++) {
      const scale = 0.5 - 0.5 * Math.cos((Math.PI * j) / feather);
      data[offset + j] *= scale;
      data[end - j - 1] *= scale;
    }
  }
  return {
    buffer,
    offset: offset / buffer.sampleRate,
    end: end / buffer.sampleRate,
  };
}
export function createSound(ctx, settings, files) {
  function gain(parent, value = 1) {
    const g = ctx.createGain();
    g.gain.value = value;
    g.connect(parent);
    return g;
  }
  function fade(param, value, time = 0.02) {
    param.setTargetAtTime(value, ctx.currentTime, time);
  }
  const master = gain(ctx.destination, +!settings.muted);
  const music = gain(master, settings.music / 100);
  const effects = gain(master, settings.effects / 100);
  const room = officeSound(ctx, effects, gain, fade);
  const layers = {
    notebook: gain(music, 0),
    courses: gain(music, 0),
    silt: gain(music, 0),
  };
  const victory = gain(music, 0);
  let ending = null,
    result = null,
    lastMix = "",
    ready = false;
  const parts = {};
  function play(name, destination, time, loop) {
    const { buffer, offset, end } = parts[name];
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.loop = loop;
    source.loopStart = offset;
    source.loopEnd = end;
    source.connect(destination);
    source.start(time, offset);
    return source;
  }
  function finish() {
    if (ending || !parts.arrival) return;
    fade(victory.gain, 0.88, 0.035);
    ending = play("arrival", victory, ctx.currentTime + 0.07, false);
  }
  // Load independently of mission start. A failed asset cannot block play.
  Promise.all(
    Object.entries(files).map(async ([name, url]) => {
      try {
        parts[name] = await loadPart(ctx, name, url);
      } catch {
        console.warn("Dubai audio unavailable", name);
      }
    })
  ).then(() => {
    const start = ctx.currentTime + 0.06;
    for (const [name, out] of Object.entries(layers)) {
      if (parts[name]) play(name, out, start, true);
    }
    ready = true;
    if (result === "won") finish();
  });
  function mix({ pressure, done, choice, cal, end }) {
    const tension = Math.min(1, Math.max(0, (Math.floor(pressure) - 34) / 53));
    const progress =
      ["ac", "blinds", "lights", "screens", "strip"].filter(id => done.has(id))
        .length / 5;
    const key = [tension, progress, !!choice, !!cal, end].join("/");
    if (key !== lastMix) {
      lastMix = key;
      const dim = end ? 0 : choice ? 0.48 : cal ? 0.69 : 1;
      const swell = end ? 0.065 : choice || cal ? 0.16 : 0.52;
      fade(
        layers.notebook.gain,
        dim * (0.61 - 0.32 * tension + 0.1 * progress),
        swell
      );
      fade(
        layers.courses.gain,
        dim * (0.31 + 0.38 * progress) * (1 - 0.5 * tension),
        swell
      );
      fade(layers.silt.gain, dim * (0.19 + 0.65 * tension), swell);
    }
    room.update(done, choice, cal, end);
    if (result === end) return;
    result = end;
    if (end === "won" && ready) finish();
    if (!end && ending) {
      fade(victory.gain, 0);
      ending.stop(ctx.currentTime + 0.14);
      ending = null;
    }
  }
  return {
    mix,
    cue: room.cue,
    levels({ music: m, effects: e, muted }) {
      fade(master.gain, +!muted, 0.006);
      fade(music.gain, m / 100, 0.012);
      fade(effects.gain, e / 100, 0.012);
    },
    pause(paused) {
      // Suspend the context, including pending cues and the loop playheads.
      if (paused) ctx.suspend().catch(() => {});
      else ctx.resume().catch(() => {});
    },
  };
}
