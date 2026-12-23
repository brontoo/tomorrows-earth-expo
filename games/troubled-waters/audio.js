// Tidal Light. Every looping part shares the same downbeat and the same 80 bpm grid.
// Time is measured by AudioContext, independent of rendering and physics updates.
import estuary from "./music/estuary.mp3";
import courses from "./music/courses.mp3";
import notebook from "./music/notebook.mp3";
import pulse from "./music/pulse.mp3";
import silt from "./music/silt.mp3";
import arrival from "./music/arrival.mp3";

const mp3 = { estuary, courses, notebook, pulse, silt, arrival };
export const lengths = {
  estuary: 48,
  courses: 48,
  notebook: 48,
  pulse: 24,
  silt: 24,
  arrival: 12,
};
export const defaults = { music: 56, effects: 74, muted: false };
const parts = ["estuary", "courses", "notebook", "pulse", "silt"];
// Strings, plucked melody, piano & harp, hand percussion, darker ostinato.
const balances = {
  opening: [0.79, 0.77, 0.26, 0, 0],
  paddle: [0.81, 0.85, 0.12, 0.53, 0],
  inlet: [0.67, 0.12, 0.18, 0.22, 0.88],
  study: [0.57, 0.14, 0.77, 0, 0.16],
  dive: [0.79, 0.1, 0.73, 0, 0.16],
  surface: [0.86, 0.71, 0.29, 0.16, 0],
  success: [0, 0, 0, 0, 0],
};
export function cueFor({
  started,
  subject,
  panelId,
  story,
  away,
  atInlet,
  menu,
  shade,
}) {
  if (!started) return "opening";
  if (panelId === "done") return "success";
  if (subject === "below") return "dive";
  if (
    menu === "journal" ||
    ["sample", "compare", "fix", "field"].includes(panelId)
  )
    return "study";
  if (shade || story >= 2) return "surface";
  if (panelId === "solve" || panelId === "zoom" || atInlet) return "inlet";
  if (subject === "heron" || !away) return "opening";
  return "paddle";
}
export async function decodeMusic(ctx) {
  const result = {};
  await Promise.all(
    Object.entries(mp3).map(async ([key, b64]) => {
      const raw = atob(b64);
      const bytes = new Uint8Array(raw.length);
      for (let k = 0; k < raw.length; k++) bytes[k] = raw.charCodeAt(k);
      const b = await ctx.decodeAudioData(bytes.buffer);
      const expected = Math.round(lengths[key] * ctx.sampleRate);
      if (Math.abs(b.length - expected) > 0.15 * ctx.sampleRate)
        throw new Error("Unexpected music duration for " + key);
      // Some MP3 decoders retain encoder priming despite the Xing tag.
      let offset = 0;
      if (b.length - expected > 0.02 * ctx.sampleRate)
        offset = Math.min(
          b.length - expected,
          Math.round((1105 * ctx.sampleRate) / 32000),
        );
      const len = Math.min(expected, b.length - offset);
      for (let i = 0; i < b.numberOfChannels; i++) {
        const data = b.getChannelData(i);
        // Feather a very short boundary to prevent clicks after sample-rate conversion.
        const fade = Math.round(0.004 * ctx.sampleRate);
        for (let j = 0; j < fade; j++) {
          const g = 0.5 - 0.5 * Math.cos((Math.PI * j) / fade);
          data[offset + j] *= g;
          data[offset + len - 1 - j] *= g;
        }
      }
      result[key] = {
        buffer: b,
        offset: offset / ctx.sampleRate,
        length: len / ctx.sampleRate,
      };
    }),
  );
  return result;
}
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
export function mixer(ctx, initial = defaults, destination = ctx.destination) {
  let seed = 70835;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  function gain(parent, v = 1) {
    const node = ctx.createGain();
    node.gain.value = v;
    node.connect(parent);
    return node;
  }
  function filter(parent, type, value, q = 0.707) {
    const node = ctx.createBiquadFilter();
    node.type = type;
    node.frequency.value = value;
    node.Q.value = q;
    node.connect(parent);
    return node;
  }
  function pan(parent, v) {
    if (!ctx.createStereoPanner) return parent;
    const p = ctx.createStereoPanner();
    p.pan.value = v;
    p.connect(parent);
    return p;
  }
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -5;
  limiter.knee.value = 5;
  limiter.ratio.value = 10;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.18;
  limiter.connect(destination);
  const main = gain(limiter, +!initial.muted);
  const level = (v) => (clamp(v, 0, 100) * 0.01) ** 1.31;
  const score = gain(main, level(initial.music)),
    fx = gain(main, level(initial.effects));
  const musicPedal = gain(score),
    waterPedal = gain(fx);
  const musicTone = filter(musicPedal, "lowpass", 13800);
  const ambientTone = filter(waterPedal, "lowpass", 12000);
  const stems = parts.map(() => gain(musicTone, 0));
  const loopNodes = [];
  let bank = null,
    phase = "",
    start = 0,
    finale = null;
  let paused = false;
  const fade = (param, val, time, s = 0.24) =>
    param.setTargetAtTime(val, time, s);
  function volume(values, t = ctx.currentTime) {
    for (let [node, v] of [
      [main, +!values.muted],
      [score, level(values.music)],
      [fx, level(values.effects)],
    ]) {
      fade(node.gain, v, t, 0.009);
    }
  }
  function duck(state, t = ctx.currentTime) {
    if (state === paused) return;
    paused = state;
    fade(musicPedal.gain, state ? 0.38 : 1, t, 0.14);
    fade(waterPedal.gain, state ? 0.38 : 1, t, 0.14);
  }
  function cue(next, time = ctx.currentTime) {
    if (!balances[next] || phase === next) return;
    const former = phase;
    phase = next;
    const when = Math.max(time, start);
    const duration = next === "success" ? 0.097 : next === "dive" ? 0.22 : 0.34;
    const update = balances[next];
    stems.forEach((s, i) => fade(s.gain, update[i], when, duration));
    fade(
      musicTone.frequency,
      next === "dive" ? 1280 : 13750,
      when,
      next === "dive" ? 0.13 : 0.26,
    );
    fade(ambientTone.frequency, next === "dive" ? 430 : 12000, when, 0.12);
    fade(under.gain, next === "dive" ? 0.19 : 0, when, 0.18);
    fade(current.gain, next === "inlet" ? 0.052 : 0, when, 0.23);
    if (former === "success" && finale) {
      fade(finale.gate.gain, 0, when, 0.19);
      finale.source.stop(when + 1.1);
      finale = null;
    }
    if (next === "success" && bank) {
      const gate = gain(musicPedal, 0.94);
      const source = playPart("arrival", gate, when, false);
      finale = { gate, source };
      source.onended = () => {
        if (finale?.source !== source) return;
        // The report may stay open indefinitely. Resolve only once.
        stems.forEach((s, i) =>
          fade(s.gain, balances.surface[i] * 0.77, ctx.currentTime, 0.52),
        );
      };
    }
  }
  function playPart(name, output, time, loop) {
    const { buffer, offset, length } = bank[name];
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = loop;
    source.loopStart = offset;
    source.loopEnd = offset + length;
    source.connect(output);
    source.start(time, offset);
    return source;
  }
  function begin(data, t = ctx.currentTime + 0.04) {
    if (bank) return;
    bank = data;
    start = t;
    for (let i = 0; i < parts.length; i++)
      loopNodes.push(playPart(parts[i], stems[i], start, true));
    const requested = phase || "opening";
    phase = "";
    cue(requested, t);
  }
  // A seeded mono noise source, filtered independently for each ambient layer.
  const noise = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = random() * 2 - 1;
  function surf(destination, hz, level, position, rate) {
    const g = gain(pan(destination, position), level);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rate;
    lfo.connect(gain(g.gain, level * 0.42));
    lfo.start(0);
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    node.connect(filter(g, "bandpass", hz, 0.77));
    node.start(0, random() * 4);
  }
  const sea = gain(ambientTone, 0),
    under = gain(ambientTone, 0),
    current = gain(ambientTone, 0);
  surf(sea, 376, 0.79, -0.47, 0.194);
  surf(sea, 630, 0.41, 0.6, 0.138);
  surf(sea, 2580, 0.078, 0.035, 0.32);
  surf(under, 139, 0.83, 0, 0.123);
  surf(current, 970, 1, 0.15, 0.43);
  let last = -1;
  function voyage(speed, time = ctx.currentTime) {
    const force = clamp(Math.abs(speed), 0, 2.3);
    if (Math.abs(last - force) < 0.09) return;
    last = force;
    fade(sea.gain, 0.049 + 0.018 * force, time, 0.29);
  }
  voyage(0, 0);
  function splash(force, leaving, position = 0, t = ctx.currentTime) {
    const g = gain(pan(ambientTone, clamp(position, -0.83, 0.83)), 0);
    const filterNode = filter(g, "bandpass", 1760, 0.75);
    filterNode.frequency.setValueAtTime(
      (leaving ? 2350 : 1470) + 220 * random(),
      t,
    );
    filterNode.frequency.exponentialRampToValueAtTime(
      leaving ? 1010 : 340,
      t + 0.28,
    );
    const peak = force * (leaving ? 0.113 : 0.278);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.031);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (leaving ? 0.315 : 0.49));
    const n = ctx.createBufferSource();
    n.buffer = noise;
    n.connect(filterNode);
    n.start(t, random() * 3, 0.54);
    if (leaving) {
      for (let i = 0; i < 3; i++) {
        const at = t + 0.085 + random() * 0.055 + 0.085 * i;
        const o = ctx.createOscillator(),
          v = gain(pan(ambientTone, position * 0.6), 0);
        const freq = 630 + random() * 720;
        o.frequency.setValueAtTime(freq, at);
        o.frequency.exponentialRampToValueAtTime(freq * 1.24, at + 0.036);
        v.gain.setValueAtTime(0, at);
        v.gain.linearRampToValueAtTime(0.014 * force, at + 0.004);
        v.gain.exponentialRampToValueAtTime(0.00001, at + 0.086);
        o.connect(v);
        o.start(at);
        o.stop(at + 0.09);
      }
    }
  }
  function tool(kind) {
    const [hz, duration] =
      kind === "click"
        ? [490, 0.045]
        : kind === "seat"
          ? [320, 0.16]
          : [1190, 0.038];
    const at = ctx.currentTime;
    for (const ratio of [1, 2.54, 3.18]) {
      const voice = ctx.createOscillator(),
        v = gain(fx, 0);
      voice.frequency.value = hz * ratio;
      v.gain.setValueAtTime(0.048 / ratio, at);
      v.gain.exponentialRampToValueAtTime(0.00001, at + duration);
      voice.connect(v);
      voice.start(at);
      voice.stop(at + duration + 0.01);
    }
  }
  function ping(t = ctx.currentTime) {
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator(),
        v = gain(fx, 0),
        at = t + 0.147 * i;
      o.frequency.value = [587.33, 880][i];
      v.gain.setValueAtTime(0, at);
      v.gain.linearRampToValueAtTime(0.058, at + 0.016);
      v.gain.exponentialRampToValueAtTime(0.00002, at + 0.66);
      o.connect(v);
      o.start(at);
      o.stop(at + 0.67);
    }
  }
  return {
    begin,
    cue,
    volume,
    splash,
    voyage,
    ping,
    tool,
    duck,
    main,
    score,
    fx,
    get scene() {
      return phase;
    },
    get running() {
      return !!bank;
    },
    get loops() {
      return loopNodes.length;
    },
  };
}
