// One continuous background track. Game events change the ambience independently.
import jungleAdventure from "./music/Jungle-Adventure-quiet.mp3";

export const defaults = { music: 56, effects: 74, muted: false };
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
  const raw = atob(jungleAdventure);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const buffer = await ctx.decodeAudioData(bytes.buffer);

  // The recording resolves at 2:40, leaving a 12 s reverb tail. Mix the
  // next intro into that tail in memory. Start the first pass at zero,
  // then skip just the intro that was already heard at the end of each pass.
  const overlap = Math.min(
    12 * buffer.sampleRate,
    Math.floor(buffer.length / 2),
  );
  const end = buffer.length - overlap;
  const rise = Math.min(overlap, Math.round(1.6 * buffer.sampleRate));
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const samples = buffer.getChannelData(ch);
    for (let i = 0; i < overlap; i++) {
      const intro = Math.sin(Math.PI * 0.5 * Math.min(1, i / rise));
      const tail = Math.cos((Math.PI * 0.5 * i) / overlap);
      samples[end + i] = samples[end + i] * tail + samples[i] * intro;
    }
  }
  return { buffer, loopStart: overlap / buffer.sampleRate };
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
  const ambientTone = filter(waterPedal, "lowpass", 12000);
  let music = null,
    phase = "";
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
    if (phase === next) return;
    phase = next;
    fade(ambientTone.frequency, next === "dive" ? 430 : 12000, time, 0.12);
    fade(under.gain, next === "dive" ? 0.19 : 0, time, 0.18);
    fade(current.gain, next === "inlet" ? 0.052 : 0, time, 0.23);
  }
  function begin({ buffer, loopStart }, t = ctx.currentTime + 0.04) {
    if (music) return;
    music = ctx.createBufferSource();
    music.buffer = buffer;
    music.loop = true;
    music.loopStart = loopStart;
    music.loopEnd = buffer.duration;
    music.connect(musicPedal);
    music.start(t);
    if (!phase) cue("opening", t);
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
      return !!music;
    },
    get loops() {
      return music ? 1 : 0;
    },
  };
}
