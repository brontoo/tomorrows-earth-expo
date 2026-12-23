let ac, master, motor, fan;
export function audio() {
  if (ac) {
    ac.resume();
    return;
  }
  if (!window.AudioContext) return;
  ac = new AudioContext();
  master = ac.createGain();
  master.gain.value = 0.34;
  master.connect(ac.destination);
  const noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
    data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  function loop(freq) {
    const player = ac.createBufferSource(),
      filter = ac.createBiquadFilter(),
      vol = ac.createGain();
    player.buffer = noise;
    player.loop = true;
    filter.type = "bandpass";
    filter.frequency.value = freq;
    vol.gain.value = 0;
    player.connect(filter).connect(vol).connect(master);
    player.start();
    return vol.gain;
  }
  fan = loop(310);
  motor = loop(794);
}
export function ambience(active, rolling, mute) {
  if (!ac) return;
  fan.setTargetAtTime(active ? 0.062 : 0, ac.currentTime, 0.32);
  motor.setTargetAtTime(rolling ? 0.17 : 0, ac.currentTime, 0.09);
  master.gain.setTargetAtTime(mute ? 0 : 0.34, ac.currentTime, 0.035);
}
export function cue(hz = 635, seconds = 0.13, volume = 0.13, end = hz) {
  if (!ac) return;
  const osc = ac.createOscillator(),
    amp = ac.createGain(),
    now = ac.currentTime;
  osc.frequency.setValueAtTime(hz, now);
  osc.frequency.exponentialRampToValueAtTime(end, now + seconds);
  amp.gain.setValueAtTime(0, now);
  amp.gain.linearRampToValueAtTime(volume, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  osc.connect(amp).connect(master);
  osc.start();
  osc.stop(now + seconds);
}
// Two brief impacts approximate heel and sole contact on tile and wood.
export function footfall(stair, side) {
  if (!ac) return;
  const noise = ac.createBuffer(
    1,
    Math.ceil(ac.sampleRate * 0.17),
    ac.sampleRate
  );
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / ac.sampleRate;
    data[i] =
      (Math.random() * 2 - 1) *
      (0.55 * Math.exp(-t * 48) +
        (t > 0.058 ? 0.31 * Math.exp(-65 * (t - 0.058)) : 0));
  }
  const player = ac.createBufferSource(),
    filter = ac.createBiquadFilter();
  player.buffer = noise;
  filter.type = "lowpass";
  filter.frequency.value = (stair ? 1040 : 1710) + side * 112;
  player.connect(filter).connect(master);
  player.start();
  cue((stair ? 188 : 134) + 7 * side, 0.137, 0.094, 63);
}
