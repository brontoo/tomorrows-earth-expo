// Use the same Web Audio graph as the game. No microphone or live server required.
const assert = require("node:assert/strict"),
  fs = require("fs"),
  { chromium } = require("playwright"),
  { buildSync } = require("esbuild");
const renderer = buildSync({
  entryPoints: ["audio.js"],
  bundle: true,
  globalName: "lib",
  format: "iife",
  write: false,
  loader: { ".mp3": "base64" },
  minify: true,
}).outputFiles[0].text;
async function crossings() {
  const { craft } = await import("../kayak.js"),
    { Scene } = await import("three"),
    { dynamics } = await import("../simulation.js");
  const rig = craft(new Scene()),
    events = [];
  for (const [start, n] of [
    [3, 180],
    [30, 144],
  ]) {
    let sim = dynamics(rig, {
      splash(p, force, v, exit) {
        events.push([
          force,
          exit,
          Math.max(-0.69, Math.min(0.69, (p.x - sim.p.x) * 0.62)),
          sim.time + start,
        ]);
      },
      ripple() {},
      tick() {},
    });
    if (start === 30) sim.p.set(-0.26, 0, -21.7);
    for (let i = 0; i < n; i++) {
      const t = i / 24;
      for (let j = 0; j < 4; j++)
        sim.step(
          1 / 96,
          start === 3 ? (t > 0.23 ? 1 : 0) : +(i < 90),
          start !== 3
            ? 0
            : t > 3.35 && t < 4.7
              ? -0.17
              : t > 5.3 && t < 6.27
                ? 0.215
                : 0,
          false,
          0,
        );
    }
  }
  return events;
}
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage({ offline: true });
    await page.addScriptTag({ content: renderer });
    const events = await crossings();
    console.log(events.length, "blade events");
    const modes =
      process.argv.length > 2
        ? process.argv.slice(2)
        : ["film", "suite", "check"];
    for (const mode of modes) {
      const results = await page.evaluate(
        async ({ events, mode }) => {
          const rate = 32000,
            length = { film: 36, suite: 102, check: 14 }[mode];
          const ctx = new OfflineAudioContext(2, rate * length, rate);
          const prefs = lib.defaults,
            engine = lib.mixer(ctx, prefs);
          const clips = await lib.decodeMusic(ctx);
          engine.begin(clips, 0);
          engine.cue("opening", 0);
          if (mode === "film") {
            for (let [sec, key] of [
              [3, "paddle"],
              [10.5, "inlet"],
              [15, "dive"],
              [21, "study"],
              [24, "inlet"],
              [25.5, "dive"],
              [29.45, "surface"],
              [30, "success"],
            ])
              engine.cue(key, sec);
            for (let e of events) engine.splash(...e);
            for (let [time, speed] of [
              [3.4, 0.5],
              [4, 0.89],
              [5.28, 1.41],
              [6.7, 1.54],
              [10.5, 0],
              [30.48, 1],
              [32, 1.47],
              [34.35, 0.72],
            ])
              engine.voyage(speed, time);
            engine.ping(12.1);
            engine.main.gain.setValueAtTime(1, 34.8);
            engine.main.gain.linearRampToValueAtTime(0, 35.99);
          } else if (mode === "suite") {
            engine.fx.gain.value = 0;
            for (let [s, k] of [
              [6, "paddle"],
              [24, "study"],
              [36, "inlet"],
              [48, "dive"],
              [60, "surface"],
              [72, "paddle"],
              [84, "opening"],
              [90, "success"],
            ])
              engine.cue(k, s);
            engine.main.gain.setValueAtTime(1, 100.6);
            engine.main.gain.linearRampToValueAtTime(0, 101.99);
          } else {
            for (let k = 0; k < 12; k++)
              engine.splash(0.87, k % 2 === 1, 0.57, k + 0.23);
            engine.volume({ music: 0, effects: 0, muted: false }, 2);
            engine.volume({ music: 80, effects: 0, muted: false }, 4);
            engine.volume({ music: 0, effects: 80, muted: false }, 6);
            engine.volume({ ...prefs, muted: true }, 8);
            engine.volume(prefs, 10);
            engine.cue("inlet", 10);
            engine.cue("dive", 11);
            engine.cue("study", 12);
            engine.cue("success", 13);
          }
          const audio = await ctx.startRendering();
          let l = audio.getChannelData(0),
            r = audio.getChannelData(1);
          const raw = new Float32Array(l.length * 2),
            rms = [];
          let peak = 0;
          for (let k = 0; k < length; k++) {
            let total = 0;
            for (let j = 0; j < rate; j++) {
              const i = k * rate + j;
              raw[2 * i] = l[i];
              raw[2 * i + 1] = r[i];
              peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]));
              total += l[i] * l[i] + r[i] * r[i];
            }
            rms.push(Math.round(10 * Math.log10(total / (2 * rate) + 1e-12)));
          }
          window.rendered = new Uint8Array(raw.buffer);
          return {
            rms,
            peak,
            size: raw.byteLength,
            clips: Object.values(clips).map((f) => f.length),
            loops: engine.loops,
          };
        },
        { mode, events },
      );
      console.log(mode, results);
      assert.ok(results.peak < 0.97 && results.peak > 0.06);
      assert.equal(results.loops, 5);
      assert.deepEqual(
        results.clips.sort((a, b) => a - b),
        [12, 24, 24, 48, 48, 48],
      );
      if (mode === "check") {
        const r = results.rms;
        assert.ok(
          r[3] < -88 && r[9] < -88 && r[5] > -46 && r[7] > -53 && r[11] > -48,
        );
      } else {
        let fd = fs.openSync(mode + ".pcm", "w");
        const chunk = 2 ** 20;
        for (let start = 0; start < results.size; start += chunk) {
          const b = await page.evaluate(
            ({ start, chunk }) => {
              const data = window.rendered.subarray(start, start + chunk);
              let s = "";
              for (let i = 0; i < data.length; i += 16384)
                s += String.fromCharCode(...data.subarray(i, i + 16384));
              return btoa(s);
            },
            { start, chunk },
          );
          fs.writeSync(fd, Buffer.from(b, "base64"));
        }
        fs.closeSync(fd);
      }
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
