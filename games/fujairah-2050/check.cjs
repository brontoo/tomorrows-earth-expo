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
    p.setDefaultTimeout(6000);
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
      await p.locator("#briefLandscape").evaluate(img => img.decode());
      await shot("mission");
      assert(await p.isVisible("#mission"));
      assert.equal(await p.locator("#needs article").count(), 3);
      assert.equal(await p.locator("#caps span").count(), 4);
      await tap("begin");
      await test("choose");
      await shot("choose");
      await tap("project0");
      await test("plan");
      await tap("rain");
      assert(await p.locator("#flow.on").count());
      for (const i of [0, 2, 3, 4]) {
        await tap("pin" + i);
        await test("plan");
        assert.equal(await p.locator("#build").count(), 0);
      }
      await tap("pin1");
      await test("plan");
      await tap("build");
      await tap("apply");
      await test("built");
      await tap("visit");
      await test("walk");
      await tap("pin1");
      await tap("pin1");
      assert.equal(await p.locator(".seen").count(), 1);
      await p.keyboard.press("1");
      await tap("pin2");
      await test("walk");
      await tap("back");
      await tap("next");
      const market = width % 3 === 0 ? 3 : 4,
        hub = 7 - market;
      for (const [i, slot] of [
        [1, market],
        [2, hub],
      ]) {
        await tap("project" + i);
        await test("plan");
        await tap("pin1");
        assert.equal(await p.locator("#build").count(), 0);
        if (i === 2) {
          await tap("pin" + market);
          assert.equal(await p.locator("#build").count(), 0);
        }
        await tap("pin" + slot);
        await test("plan");
        await tap("build");
        await tap(i === 1 ? "option2" : "option1");
        await tap("apply");
        await test("built");
        await tap("next");
      }
      await test("end");
      assert.equal(await p.locator("#models img").count(), 2);
      assert.equal(
        await p.locator("#gates").evaluate(el => getComputedStyle(el).opacity),
        "0"
      );
      assert.equal(
        await p.locator("#campus").evaluate(el => getComputedStyle(el).opacity),
        "1"
      );
      const first = await p.innerText("#hint");
      await tap("review");
      await tap("project1");
      await tap("replan");
      await tap("pin" + hub);
      await test("plan");
      await tap("projects");
      await tap("projects");
      assert.equal(await p.innerText("#hint"), first);
      await tap("review");
      await tap("project1");
      await tap("replan");
      await tap("pin" + hub);
      await tap("build");
      await tap("apply");
      await tap("next");
      await test("end");
      assert.notEqual(await p.innerText("#hint"), first);
      await tap("replay");
      await test("choose");
      assert.equal(await p.locator(".complete").count(), 0);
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
