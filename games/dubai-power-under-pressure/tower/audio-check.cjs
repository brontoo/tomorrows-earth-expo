// Play the actual build, observe Web Audio output, and count new sources.
// No debug hooks required in the game.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
async function check(b) {
  const page = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => {
    if (m.text().startsWith("Dubai audio unavailable")) errors.push(m.text());
  });
  await page.addInitScript(() => {
    let cb,
      now = 0;
    window.requestAnimationFrame = f => (cb = f);
    window.tick = t => {
      for (let i = 0; i < t * 12; i++) cb((now += 1000 / 12));
    };
    window.starts = [];
    for (const type of [AudioBufferSourceNode, OscillatorNode]) {
      const start = type.prototype.start;
      type.prototype.start = function (...args) {
        starts.push({
          duration: this.buffer?.duration,
          loop: this.loop,
          at: args[0],
        });
        return start.apply(this, args);
      };
    }
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to, ...args) {
      if (to instanceof AudioDestinationNode) {
        const ac = (window.ac = this.context),
          meter = ac.createAnalyser();
        meter.fftSize = 8192;
        connect.call(this, meter);
        window.rms = () => {
          const a = new Float32Array(meter.fftSize);
          meter.getFloatTimeDomainData(a);
          return Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length);
        };
      }
      return connect.call(this, to, ...args);
    };
  });
  const url = process.env.GAME_URL;
  if (!url)
    await page.route("http://localhost:8789/", r =>
      r.fulfill({
        contentType: "text/html",
        body: fs.readFileSync("dist/index.html"),
      })
    );
  const load = async () => {
    await page.goto(url || "http://localhost:8789/");
    await page.waitForFunction(
      () => !document.querySelector("#start").disabled,
      undefined,
      { polling: 60 }
    );
  };
  const tap = sel => page.locator(sel).tap();
  const key = k => page.keyboard.press(k);
  const tick = t => page.evaluate(t => tick(t), t);
  const wait = f =>
    page.waitForFunction(f, undefined, { polling: 40, timeout: 16000 });
  const shot = name =>
    process.env.SHOTS
      ? page.screenshot({ path: process.env.SHOTS + "/" + name + ".png" })
      : null;
  const set = async (id, v) =>
    page.locator(id).evaluate((el, v) => {
      el.value = v;
      el.dispatchEvent(new Event("input"));
    }, v);
  const rms = async () => {
    await page.waitForTimeout(550);
    return page.evaluate(() => rms());
  };
  await load();
  await tap("#language");
  await tap("#briefMix");
  assert.equal(await page.locator("#mixTitle").innerText(), "الصوت");
  await shot("mix-ar");
  await set("#music", 62);
  await set("#effects", 0);
  await tap("#muteAll");
  await tap("#mixDone");
  await load();
  await tap("#briefMix");
  assert.equal(await page.locator("#music").inputValue(), "62");
  assert.equal(await page.locator("#effects").inputValue(), "0");
  assert.equal(
    await page.locator("#muteAll").getAttribute("aria-pressed"),
    "true"
  );
  await tap("#muteAll");
  await tap("#mixDone");
  assert.equal(await page.evaluate(() => starts.length), 0);
  await tap("#start");
  await tick(0.1);
  await wait(
    () =>
      window.ac?.state === "running" &&
      starts.filter(s => s.duration > 20 && s.loop).length === 3
  );
  const music = await rms();
  assert(music > 0.0005, "music channel silent");
  assert.equal(
    await page.evaluate(
      () =>
        new Set(starts.filter(s => s.duration > 20 && s.loop).map(s => s.at))
          .size
    ),
    1
  );
  await key("m");
  assert((await rms()) < 1e-6, "mute leaked");
  await tap("#sound");
  await tap("#pause");
  await wait(() => ac.state === "suspended");
  const pausedTime = await page.evaluate(() => ac.currentTime);
  await tap("#mixButton");
  await set("#music", 0);
  await set("#effects", 74);
  await shot("mix-en");
  await tap("#mixDone");
  assert.equal(await page.evaluate(() => ac.currentTime), pausedTime);
  await tap("#resume");
  await wait(() => ac.state === "running");
  const office = await rms();
  assert(office > 0.0001, "office channel silent");
  // Simulate backgrounding the tab. Resume must preserve the same music sources.
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await wait(() => ac.state === "suspended");
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  assert.equal(await page.evaluate(() => ac.state), "suspended");
  await tap("#resume");
  await wait(() => ac.state === "running");
  assert.equal(
    await page.evaluate(
      () => starts.filter(s => s.duration > 20 && s.loop).length
    ),
    3
  );
  const before = await page.evaluate(() => starts.length);
  await page.keyboard.down("ArrowLeft");
  await tick(1.2);
  await page.keyboard.up("ArrowLeft");
  await tick(0.5);
  await page.keyboard.down("Shift");
  for (const [k, floor] of [
    ["w", "02"],
    ["w", "03"],
    ["s", "02"],
    ["s", "01"],
  ]) {
    await key(k);
    await tick(10);
    assert.equal(await page.locator(".floorNo.on").textContent(), floor);
  }
  await page.keyboard.up("Shift");
  assert.equal(
    await page.evaluate(() => starts.length),
    before,
    "movement produced a sound"
  );
  await tap("#guide");
  await tick(9);
  const chipSounds = await page.evaluate(() => starts.length);
  await tap("#guide");
  assert.equal(
    await page.evaluate(() => starts.length),
    chipSounds + 3,
    "scanner sounds missing"
  );
  await tap("#pause");
  await tap("#mixButton");
  await set("#effects", 0);
  await tap("#mixDone");
  await tap("#resume");
  await key("f");
  await key("f");
  assert((await rms()) < 1e-6, "both channels at zero leaked sound");
  assert.deepEqual(errors, []);
  console.log(
    "Music RMS",
    music,
    "office RMS",
    office,
    "mute and pause verified. No sources triggered by walking, turning or 4 stair flights. Scan, EN/AR and saved settings passed."
  );
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    await check(b);
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
