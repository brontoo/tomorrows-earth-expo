const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const p = await b.newPage({
      offline: true,
      hasTouch: true,
      viewport: { width: 1440, height: 810 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 160)));
    p.on("requestfailed", r => errors.push(r.url().slice(0, 90)));
    await p.setContent(
      fs.readFileSync(process.argv[2] || "Before-the-Flood.html", "utf8")
    );
    await p.evaluate(() => document.fonts.ready);
    const tap = async (...ids) => {
      for (const id of ids) await p.tap("#" + id);
    };
    const ready = async () =>
      p.waitForFunction(
        () => film.readyState >= 2 && !film.paused && film.currentTime > 0.2
      );
    const check = async id => {
      assert(await p.isVisible("#" + id), id);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1
        )
      );
    };
    await check("menu");
    await tap("kit", "tab1", "tab2", "tab3", "lang");
    assert.match(await p.innerText("#itemName"), /إنذار/);
    await tap("home", "lang", "sound", "quick");
    await ready();
    assert(await p.evaluate(() => film.muted));
    await tap("play", "speed");
    assert(await p.evaluate(() => film.paused && film.playbackRate === 0.5));
    await p.locator("#seek").fill("13");
    await p.waitForFunction(() => !film.seeking);
    assert(Math.abs((await p.evaluate(() => film.currentTime)) - 13) < 0.3);
    await tap("speed", "sound", "lang", "skip", "again");
    assert(!(await p.evaluate(() => film.muted)));
    await check("point0");
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1024, 768],
      [1366, 768],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await tap("home", "start", "point2");
      assert(await p.isVisible("#instruction .hint"));
      await tap("point0", "lang");
      assert(await p.isDisabled("#point0"));
      await tap("point1", "point2", "delay");
      assert(await p.isVisible("#instruction .hint"));
      await check("alertCamp");
      await tap("alertCamp");
      await ready();
      await check("cinema");
      await p.evaluate(() => {
        film.currentTime = 17.8;
      });
      await p.waitForSelector("#review", { timeout: 5200 });
      await check("end");
      assert.match(await p.innerText("#status"), /أُرسل|warning sent/i);
      console.log("PASS", width, height, await p.getAttribute("html", "lang"));
    }
    await tap("review");
    await ready();
    await p.keyboard.press("Escape");
    await check("menu");
    assert(await p.evaluate(() => film.paused));
    assert.deepEqual(errors, []);
    console.log(
      "PASS offline, equipment, warning, replay, language, video and sound controls"
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message.slice(0, 700));
  process.exitCode = 1;
});
