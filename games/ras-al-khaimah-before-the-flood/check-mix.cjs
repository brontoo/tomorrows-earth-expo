// Test the shipped audio graph in Chromium without requiring a speaker.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
(async () => {
  const b = await chromium.launch({
    args: ["--disable-webgl"],
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const p = await b.newPage({
      hasTouch: true,
      viewport: { width: 1366, height: 768 },
      reducedMotion: "no-preference",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.setDefaultTimeout(16000);
    function meterAudio() {
      window.clips = [];
      window.musicBus = null;
      window.running = new Set();
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        const d = this.buffer.duration;
        window.clips.push({ d, loop: this.loop, offset: this.loopStart });
        if (this.loop && d > 3) {
          window.running.add(this);
          this.addEventListener("ended", () => window.running.delete(this));
        }
        return start.apply(this, args);
      };
      const connect = AudioNode.prototype.connect;
      AudioNode.prototype.connect = function (dst, ...args) {
        if (dst === window.bus && this instanceof GainNode && !window.musicBus)
          window.musicBus = this;
        if (dst === this.context.destination && this instanceof GainNode) {
          window.bus = this;
          window.meter = this.context.createAnalyser();
          connect.call(this, window.meter);
        }
        return connect.call(this, dst, ...args);
      };
      window.peak = () => {
        let x = new Float32Array(window.meter.fftSize);
        window.meter.getFloatTimeDomainData(x);
        return Math.max(...x.map(Math.abs));
      };
    }
    const click = async (...ids) => {
      for (const id of ids) await p.tap("#" + id);
    };
    const audible = async () =>
      p.waitForFunction(() => window.meter && peak() > 0.0008);
    const silent = async () =>
      p.waitForFunction(() => window.bus.gain.value < 0.001 && peak() < 0.0001);
    const track = async (sec, loop = true) => {
      await p.waitForFunction(
        ({ sec, loop }) =>
          clips.some(c => c.loop === loop && Math.abs(c.d - sec) < 0.075),
        { sec, loop }
      );
      console.log("decoded and started", sec);
    };
    const shot = async name => {
      if (process.env.SHOTS)
        await p.screenshot({ path: process.env.SHOTS + "/" + name + ".jpg" });
    };
    if (process.env.GAME_URL) {
      await p.addInitScript(meterAudio);
      await p.goto(process.env.GAME_URL);
    } else {
      await p.context().setOffline(true);
      await p.evaluate(meterAudio);
      await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    }
    assert.equal(await p.evaluate(() => clips.length), 0);
    await click("start");
    await track(26.5);
    assert(await p.evaluate(() => clips.some(c => c.loop && c.offset === 2.5)));
    await track(19);
    await audible();
    await click("sound");
    await silent();
    await click("sound", "guided");
    await track(45.714);
    await audible();
    await click("help");
    await silent();
    await click("resume");
    await audible();
    const scan = async () => {
      await p.waitForFunction(() =>
        document.getElementById("operate").textContent.includes("Scan")
      );
      await click("operate");
    };
    await p.emulateMedia({ reducedMotion: "reduce" });
    await click("beacon");
    await scan();
    await p.waitForSelector("#mm30");
    await p.waitForFunction(() => musicBus.gain.value < 0.57);
    await click("mm30", "nextSite");
    await scan();
    await click("stream0", "stream1", "stream2", "nextSite");
    await scan();
    await click("zoom", "tents");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await click("alertCamp");
    await track(24);
    await track(0.944, false);
    await click("order1");
    await p.waitForFunction(() => current.currentTime > 2.47);
    await p.waitForFunction(() => musicBus.gain.value > 0.96);
    await shot("cloud");
    await click("hold");
    await silent();
    assert(await p.evaluate(() => current.paused));
    await click("hold");
    await audible();
    await p.waitForFunction(() => current.currentTime > 6);
    await shot("rise");
    await click("order0");
    await track(6, false);
    await shot("rain");
    await p.waitForSelector("#person0");
    await p.waitForFunction(() => musicBus.gain.value < 0.57);
    await click("person0", "person1", "person2", "person3", "transmit");
    await track(45);
    await p.waitForFunction(() => musicBus.gain.value > 0.96);
    await click("placeCamp", "plot1", "toGate");
    await p.locator("#trigger").fill("6");
    await click("tryStorm", "holdStorm");
    await silent();
    await click("holdStorm");
    await audible();
    await click("endStorm", "sendPlan");
    await track(22, false);
    await track(0.58, false);
    await audible();
    await p.waitForTimeout(1450);
    await shot("win");
    assert.equal(await p.evaluate(() => running.size), 0);
    await click("sound");
    await silent();
    await click("home", "sound");
    await p.waitForFunction(() => running.size === 2);
    await audible();
    assert.deepEqual(errors, []);
    console.log(
      "PASS real-time rescue, mute, resume, all five scores, weather, thunder, radio, stamp and replay"
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 900));
  process.exitCode = 1;
});
