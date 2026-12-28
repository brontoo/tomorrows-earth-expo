// Exercise the browser's decoded buffers and the signal reaching the speakers.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.on("console", m => {
      if (m.text().includes("Could not load Ajman audio"))
        errors.push(m.text());
    });
    const url = process.env.GAME_URL || "http://localhost:8117/";
    if (!process.env.GAME_URL)
      await p.route(url, r =>
        r.fulfill({
          path: __dirname + "/The-Hidden-World.html",
          contentType: "text/html",
        })
      );
    await p.addInitScript(() => {
      window.plays = [];
      const connect = AudioNode.prototype.connect;
      const start = AudioBufferSourceNode.prototype.start;
      AudioNode.prototype.connect = function (dest, ...rest) {
        if (dest === this.context.destination) {
          window.meter = this.context.createAnalyser();
          meter.fftSize = 4096;
          connect.call(this, meter);
        }
        return connect.call(this, dest, ...rest);
      };
      AudioBufferSourceNode.prototype.start = function (...args) {
        plays.push([+this.buffer.duration.toFixed(1), this.loop, args[1] || 0]);
        return start.apply(this, args);
      };
      window.peak = () => {
        const data = new Float32Array(meter.fftSize);
        meter.getFloatTimeDomainData(data);
        return Math.max(...data.map(Math.abs));
      };
    });
    await p.goto(url);
    if (!process.env.GAME_URL) await p.context().setOffline(true);
    p.setDefaultTimeout(7500);
    const tap = id => p.tap("#" + id);
    const audible = async () =>
      p.waitForFunction(() => window.meter && peak() > 0.004);
    const silent = async () => {
      await p.waitForTimeout(900);
      assert((await p.evaluate(() => peak())) < 0.00001);
    };
    const expectTrack = async d =>
      p.waitForFunction(d => plays.some(s => s[0] === d), d);
    await tap("missionStart");
    await audible();
    await expectTrack(25.2);
    await tap("filmMotion");
    await silent();
    await tap("filmMotion");
    await audible();
    await tap("filmNext");
    await p.waitForFunction(() =>
      plays.some(s => s[2] >= 6.4 && s[0] === 25.2)
    );
    await tap("filmBack");
    await tap("skipFilm");
    await expectTrack(40);
    await audible();
    await p.tap("#field .soundToggle");
    await tap("muteAll");
    await silent();
    await tap("audioDone");
    await tap("language");
    await p.tap("#field .soundToggle");
    assert.equal(await p.innerText("#audioTitle"), "الصوت");
    await tap("muteAll");
    await audible();
    await p.locator("#musicRange").fill("0");
    await p.locator("#effectsRange").fill("0");
    await silent();
    await p.locator("#musicRange").fill("66");
    await audible();
    await p.locator("#effectsRange").fill("74");
    await tap("audioDone");
    await tap("exit");
    await p.tap(".choices button:nth-child(2)");
    await silent();
    await tap("tiny");
    await expectTrack(32);
    await audible();
    await tap("camp");
    await p.tap(".choices button:nth-child(2)");
    await tap("balance");
    await expectTrack(36);
    await tap("openHeat");
    await expectTrack(37.5);
    await tap("startHeat");
    await tap("scanHeat");
    await tap("site0");
    await p.waitForFunction(() => plays.some(s => s[2] === 9.23));
    await tap("heatHome");
    await p.tap(".choices button:nth-child(2)");
    await tap("balance");
    await tap("openNight");
    await expectTrack(45);
    await expectTrack(16);
    await tap("startNight");
    await tap("lightOn");
    await tap("skipFlight");
    await tap("atLamp");
    await p.locator("#beamAim").fill("75");
    await tap("hood");
    await p.locator("#beamPower").fill("55");
    await tap("testLight");
    await tap("skipFlight");
    await tap("badgeNight");
    await expectTrack(8.1);
    await audible();
    const played = await p.evaluate(() => plays);
    console.log(played);
    assert(played.some(s => s[2] === 6.2));
    assert(played.some(s => s[2] === 7.31));
    assert.deepEqual(errors, []);
    console.log("PASS Ajman sound");
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
