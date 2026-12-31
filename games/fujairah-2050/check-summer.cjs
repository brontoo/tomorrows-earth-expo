const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-webgl"],
  });
  try {
    const online = /^https?:/.test(process.argv[2]);
    const p = await b.newPage({
      offline: !online,
      hasTouch: true,
      reducedMotion: "reduce",
      viewport: { width: 1280, height: 720 },
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.on("response", r => {
      if (r.status() >= 400) errors.push(r.url().slice(0, 150));
    });
    p.setDefaultTimeout(8000);
    if (online) await p.goto(process.argv[2]);
    else await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    await p.evaluate(() => document.fonts.ready);
    const tap = id => p.tap("#" + id);
    const outcome = () => p.getAttribute("#town", "data-outcome");
    const readings = () => p.locator("#daySlots b").allTextContents();
    const chosen = () => p.locator("#moves [aria-pressed=true]").count();
    const apply = async (i, site, design) => {
      for (const key of [
        "project" + i,
        "pin" + site,
        "build",
        "option" + design,
        "apply",
        "next",
      ])
        await tap(key);
    };
    await tap("go");
    await tap("begin");
    await apply(0, 1, 1);
    await apply(1, 3, 2);
    await apply(2, 4, 0);
    assert.equal(await outcome(), "balanced");
    await tap("heatTest");
    assert.deepEqual(await readings(), ["50", "71", "69"]);
    for (const [width, height] of [
      [1440, 810],
      [390, 844],
      [320, 568],
      [844, 390],
      [568, 320],
      [768, 1024],
      [1920, 1080],
      [1024, 640],
    ]) {
      await p.setViewportSize({ width, height });
      for (const lang of ["en", "ar"]) {
        assert.equal(await p.getAttribute("html", "lang"), lang);
        assert(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              document.getElementById("summer").scrollWidth <=
                document.getElementById("summer").clientWidth + 1
          ),
          "Width " + width + " " + lang
        );
        await tap("hour0");
        assert.equal(await p.getAttribute("#town", "data-hour"), "0");
        await tap("move0");
        await tap("move1");
        await tap("move2");
        assert.equal(await chosen(), 2);
        assert(await p.isVisible("#dayAdvice.warn"));
        await tap("runDay");
        assert.equal(await outcome(), "retry");
        await tap("move1");
        await tap("move0");
        await tap("lang");
      }
      console.log(width, height);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await p.keyboard.press("1");
    await p.keyboard.press("3");
    assert.deepEqual(await readings(), ["58", "57", "59"]);
    await p.keyboard.press("Escape");
    assert.equal(await outcome(), "balanced");
    await tap("heatTest");
    assert.equal(await chosen(), 2);
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await tap("runDay");
    assert.equal(await outcome(), "running");
    await tap("leaveDay");
    assert.equal(await outcome(), "balanced");
    await tap("heatTest");
    assert.equal(await outcome(), "plan");
    await tap("runDay");
    await tap("lang");
    await p.waitForSelector('#town[data-hour="1"][data-outcome="running"]');
    await p.waitForSelector('#town[data-hour="2"][data-outcome="running"]');
    await p.waitForSelector('#town[data-outcome="won"]');
    assert.equal(await chosen(), 2);
    await tap("runDay");
    assert.equal(await outcome(), "passed");
    await tap("lang");
    assert.match(await p.innerText("#recap"), /71 to 59/);
    await tap("testAgain");
    assert.equal(await chosen(), 0);
    await tap("runDay");
    await tap("runDay");
    assert.equal(await outcome(), "retry");
    await tap("leaveDay");
    await tap("replay");
    await apply(2, 3, 1);
    await apply(1, 4, 2);
    await apply(0, 1, 0);
    assert.equal(await outcome(), "balanced");
    await tap("heatTest");
    assert.equal(await chosen(), 0);
    assert.deepEqual(await readings(), ["49", "74", "63"]);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await tap("move0");
    await tap("move2");
    await tap("runDay");
    assert.equal(await outcome(), "won");
    assert.deepEqual(await readings(), ["57", "60", "53"]);
    await tap("runDay");
    await tap("playAgain");
    assert.equal(await p.locator(".complete").count(), 0);
    await apply(0, 1, 0);
    await apply(1, 3, 0);
    await apply(2, 4, 0);
    assert.equal(await outcome(), "revise");
    assert.equal(await p.locator("#heatTest").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      "PASS summer challenge, layouts, languages, time changes, retry, skip, replay and entry gate"
    );
  } finally {
    await b.close();
  }
})();
