const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    args: ["--disable-webgl"],
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const p = await b.newPage({
      offline: true,
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    await p.evaluate(() => document.fonts.ready);
    p.setDefaultTimeout(2400);
    const test = async stage => {
      assert((await p.locator("#town").evaluate(el => el.className)) === stage);
      const checks = await p.evaluate(() =>
        Array.from(document.querySelectorAll("button"))
          .filter(el => el.clientWidth > 0)
          .filter(el => {
            const r = el.getBoundingClientRect(),
              y = r.y + r.height / 2,
              x = r.x + r.width / 2;
            return (
              x < 0 ||
              x > innerWidth ||
              y < 0 ||
              y > innerHeight ||
              !el.contains(document.elementFromPoint(x, y))
            );
          })
          .map(el => el.id || el.innerText)
      );
      assert.deepEqual(checks, [], stage + " controls " + checks);
    };
    const tap = id => p.tap("#" + id);
    const shot = async name => {
      if (process.env.SHOTS)
        await p.screenshot({
          path:
            process.env.SHOTS + "/" + p.viewportSize().width + name + ".jpg",
          quality: 95,
        });
    };
    for (let [width, height] of [
      [1440, 810],
      [390, 844],
      [844, 390],
      [768, 1024],
      [1920, 1080],
      [320, 568],
      [1280, 720],
      [1366, 768],
      [375, 667],
      [568, 320],
    ]) {
      console.log(width, height);
      await p.setViewportSize({ width, height });
      await test("intro");
      await shot("hero");
      await tap("go");
      await test("plan");
      await shot("plan");
      await p.tap("#actions button");
      assert(await p.locator("#flow.on").count());
      await tap("pin0");
      await test("plan");
      await shot("rain");
      await tap("pin2");
      assert.equal(await p.locator("#area2.on").count(), 1);
      await tap("pin1");
      await test("plan");
      await shot("site");
      await p.tap("#actions .gold");
      await test("built");
      await shot("built");
      await p.tap("#actions .gold");
      await test("walk");
      await shot("walk");
      await tap("pin1");
      await tap("pin1");
      assert.equal(await p.locator(".seen").count(), 1);
      await p.keyboard.press("1");
      await tap("pin2");
      await test("walk");
      await shot("finish");
      await p.tap("#actions .gold");
      await test("end");
      await p.tap("#actions .gold");
      assert.equal(await p.locator(".pin[aria-pressed=true]").count(), 0);
      await tap("home");
      await tap("lang");
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS offline views, touch targets, site choices, keyboard, replay, EN and AR"
    );
  } finally {
    await b.close();
  }
})();
