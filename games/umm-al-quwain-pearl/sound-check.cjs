// Exercise the real Web Audio graph including file-only offline playback.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
const file = process.argv[2],
  url = process.env.GAME_URL;
async function run(b, width, height, arabic) {
  const p = await b.newPage({
    hasTouch: true,
    viewport: { width, height },
    offline: !!file,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message.slice(0, 150)));
  p.on("response", r => {
    if (r.status() >= 400) errors.push(r.url().slice(0, 120));
  });
  const probe = () => {
    window.decoded = [];
    window.loops = [];
    const orig = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to, ...rest) {
      if (to instanceof AudioDestinationNode && !window.meter) {
        window.context = this.context;
        window.meter = context.createAnalyser();
        meter.fftSize = 4096;
        orig.call(this, meter);
      }
      return orig.call(this, to, ...rest);
    };
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = async function (bytes) {
      const buf = await decode.call(this, bytes);
      decoded.push(Math.round(buf.duration));
      return buf;
    };
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop) loops.push(Math.round(this.buffer.duration));
      return start.apply(this, args);
    };
    window.peak = () => {
      if (!window.meter) return 0;
      const a = new Float32Array(meter.fftSize);
      meter.getFloatTimeDomainData(a);
      return Math.max(...a.map(Math.abs));
    };
  };
  p.setDefaultTimeout(24000);
  if (file) {
    await p.evaluate(probe);
    await p.setContent(fs.readFileSync(file, "utf8"));
  } else {
    await p.addInitScript(probe);
    await p.goto(url);
  }
  const tap = async (...ids) => {
    for (const id of ids) await p.tap("#" + id);
  };
  const snap = async stage => {
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1
      )
    );
    if (process.env.CAPTURES)
      await p.screenshot({
        path: process.env.CAPTURES + "/" + width + "-" + stage + ".jpg",
        quality: 87,
      });
  };
  const audible = () => p.waitForFunction(() => peak() > 0.001);
  const silent = async () => {
    await p.waitForTimeout(620);
    assert(await p.evaluate(() => peak() < 0.00015));
  };
  assert.equal(await p.evaluate(() => window.context === undefined), true);
  if (arabic) await tap("lang");
  await p.tap("#book .mixKey");
  await audible();
  await p.waitForFunction(() => decoded.length >= 3);
  assert.equal(
    await p.innerText("#soundTitle"),
    arabic ? "إعدادات الصوت" : "Audio settings"
  );
  await snap("mix");
  await tap("soundMute");
  await silent();
  await tap("soundMute");
  await p.locator("#musicLevel").fill("51");
  await p.locator("#fxLevel").fill("0");
  await audible();
  await p.locator("#musicLevel").fill("0");
  await p.waitForTimeout(1700);
  await silent();
  await p.locator("#fxLevel").fill("78");
  await audible();
  await p.locator("#musicLevel").fill("64");
  await tap("soundDone", "jump", "route1");
  await p.waitForSelector("#clue1");
  await snap("lens");
  await p.tap("#lens .mixKey");
  assert.equal(await p.inputValue("#musicLevel"), "64");
  await p.keyboard.press("Escape");
  assert(await p.isVisible("#lens"));
  await tap("clue1", "record", "dPause");
  await silent();
  await tap("resumeDive");
  await audible();
  await tap("dHome", "exitDive", "today");
  await p.waitForSelector("#labLang");
  await snap("survey");
  await p.tap("#survey .mixKey");
  await tap(
    "soundDone",
    "labLang",
    "labClose",
    "dHome",
    "exitDive",
    "bring",
    "rSite1",
    "rBuild",
    "rSpot0",
    "rSpot4",
    "rSpot5",
    "rStart",
    "rSkip",
    "rFinish"
  );
  await p.waitForFunction(() => decoded.includes(11));
  await audible();
  await snap("last");
  const status = await p.evaluate(() => ({
    decoded,
    loops,
    ok: $("soundNotice").hidden,
  }));
  assert(status.ok);
  assert.deepEqual(
    status.decoded.sort((a, b) => a - b),
    [11, 15, 18, 18, 33, 33, 33, 39]
  );
  await p.keyboard.press("m");
  await silent();
  await tap("rDone");
  if (!file) {
    await p.reload();
    await p.tap("#book .mixKey");
    assert.equal(await p.getAttribute("#soundMute", "aria-pressed"), "true");
    assert.equal(await p.inputValue("#musicLevel"), "64");
    await silent();
  }
  assert.deepEqual(errors, []);
  console.log("PASS", file ? "offline" : "web", width, status);
  await p.close();
}
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--disable-webgl"],
  });
  try {
    await run(b, 320, 568, true);
    await run(b, 1280, 720, false);
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 680));
  process.exitCode = 1;
});
