// Equipment model. Fans and typing run on the audio clock, independent of
// game frames. Only repairs and task controls can change their sound.
export function officeSound(ctx, effects, gain, fade) {
  const ambience = gain(effects),
    keys = gain(ambience, 0.7);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  function filter(output, freq, q) {
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = q;
    f.connect(output);
    return f;
  }
  function continuous(buffer, node) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(node);
    src.start();
  }
  const air = gain(ambience, 0.045),
    servers = gain(ambience, 0.013);
  continuous(noise, filter(air, 320, 0.68));
  continuous(noise, filter(servers, 920, 1.9));
  // A soft, drifting midrange wash behind the meeting room glass.
  const meeting = gain(ambience, 0.012);
  for (const [center, drift] of [
    [428, 0.57],
    [740, 0.36],
    [1230, 0.22],
  ]) {
    const f = filter(meeting, center, 7);
    const wobble = ctx.createOscillator();
    wobble.frequency.value = drift;
    wobble.connect(gain(f.frequency, center * 0.19));
    wobble.start();
    continuous(noise, f);
  }
  // Short, irregular key clusters from the upstairs workstations.
  const typing = ctx.createBuffer(
    1,
    Math.round(ctx.sampleRate * 17.3),
    ctx.sampleRate
  );
  const data = typing.getChannelData(0);
  for (let t = 0.8; t < 16.8; ) {
    const n = 3 + Math.floor(Math.random() * 7);
    for (let k = 0; k < n; k++) {
      const start = Math.floor(t * ctx.sampleRate);
      const level = 0.016 + Math.random() * 0.029;
      const hz = 1500 + Math.random() * 1200;
      for (
        let i = 0;
        i < ctx.sampleRate * 0.034 && start + i < data.length;
        i++
      ) {
        const dt = i / ctx.sampleRate;
        data[start + i] =
          level *
          (samples[(start + i) % samples.length] +
            0.45 * Math.sin(dt * hz * 6.283)) *
          Math.exp(-dt * 157);
      }
      t += 0.054 + Math.random() * 0.095;
    }
    t += 1.3 + Math.random() * 2.7;
  }
  continuous(typing, filter(keys, 2100, 0.82));
  const charge = gain(effects, 0),
    control = ctx.createOscillator();
  control.type = "sine";
  control.connect(charge);
  control.start();
  let previous = "",
    holding = false;
  function update(done, choice, cal, end) {
    const state = [
      !!end,
      !!choice,
      done.has("ac"),
      done.has("screens"),
      done.has("strip"),
    ].join("/");
    if (previous !== state) {
      previous = state;
      fade(ambience.gain, end ? 0 : choice ? 0.35 : 1, 0.18);
      fade(air.gain, done.has("ac") ? 0.012 : 0.045, 0.44);
      fade(keys.gain, done.has("screens") ? 0.32 : 0.7, 0.25);
      // Essential servers remain online after the standby strip is cut.
      fade(servers.gain, done.has("strip") ? 0.008 : 0.013, 0.3);
    }
    const active = !!(cal?.pressing && cal.node.duration && !end);
    if (active !== holding) {
      holding = active;
      fade(charge.gain, active ? 0.024 : 0, 0.013);
    }
    if (active) {
      const base = { ac: 280, blinds: 214, sync: 346 }[cal.node.id];
      fade(
        control.frequency,
        base * (1 + (1.45 * cal.elapsed) / cal.node.duration),
        0.03
      );
    }
  }
  function sweep(hz, to, seconds, level, delay = 0) {
    const osc = ctx.createOscillator(),
      amp = gain(effects, 0),
      t = ctx.currentTime + delay;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + seconds);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.00001, t + seconds);
    osc.connect(amp);
    osc.start(t);
    osc.stop(t + seconds + 0.005);
  }
  function relay(frequency, seconds, delay = 0) {
    const t = ctx.currentTime + delay,
      source = ctx.createBufferSource(),
      amp = gain(effects, 0);
    source.buffer = noise;
    source.connect(filter(amp, frequency, 1.3));
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(0.16, t + 0.003);
    amp.gain.exponentialRampToValueAtTime(0.00001, t + seconds);
    source.start(t, 0.6, seconds);
  }
  function cue(key, id) {
    switch (key) {
      case "scan":
        sweep(360, 1640, 0.49, 0.061);
        sweep(1110, 1070, 0.21, 0.042, 0.32);
        sweep(1460, 1400, 0.22, 0.038, 0.45);
        break;
      case "inspect":
        sweep(490, 650, 0.18, 0.053);
        break;
      case "reconsider":
        sweep(410, 285, 0.24, 0.072);
        break;
      case "calibrate":
        sweep(510, 535, 0.14, 0.06);
        break;
      case "hit":
        relay(
          {
            lights: 2800,
            screens: 1710,
            strip: 1150,
            blinds: 630,
            ac: 1260,
            sync: 2010,
          }[id],
          id === "blinds" ? 0.47 : 0.096
        );
        if (id === "strip" || id === "lights") relay(1800, 0.06, 0.065);
        break;
      case "chip":
        sweep(790, 1300, 0.34, 0.071);
        break;
      case "protected":
      case "fixed":
        sweep(630, 820, 0.29, 0.077);
        sweep(1080, 1130, 0.42, 0.036, 0.12);
        break;
      case "miss":
      case "strike":
        sweep(253, 102, 0.33, 0.11);
        break;
      case "relapse":
        sweep(518, 199, 0.42, 0.092, 0.42);
        break;
      case "safety":
      case "expired":
      case "overload":
        sweep(342, 97, 0.74, 0.12, 0.12);
        break;
    }
  }
  return { cue, update };
}
