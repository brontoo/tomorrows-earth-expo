const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-webgl"],
  });
  try {
    const p = await browser.newPage({
      offline: true,
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.setDefaultTimeout(6000);
    await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    await p.evaluate(() => document.fonts.ready);
    const tap = id => p.tap("#" + id);
    const totals = (key = "limits") =>
      p.evaluate(
        key =>
          Array.from(document.querySelectorAll("#" + key + " .metric b"), b =>
            Number(
              b.textContent
                .split("/")[0]
                .replace(/[^0-9٠-٩]/g, "")
                .replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c))
            )
          ),
        key
      );
    const order = () =>
      p.locator("#designs button").evaluateAll(els => els.map(el => el.id));
    const outcome = () => p.getAttribute("#town", "data-outcome");
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
      [568, 320],
      [320, 568],
    ]) {
      console.log(width, height);
      await p.setViewportSize({ width, height });
      await tap("go");
      await tap("begin");
      await tap("limits");
      await tap("apply");
      assert.deepEqual(await totals(), [0, 0, 0, 0]);
      const orders = [];
      for (const [project, site] of [
        [0, 1],
        [1, 3],
        [2, 4],
      ]) {
        await tap("project" + project);
        await tap("pin" + site);
        const preview = await totals();
        await tap("build");
        const ids = await order();
        assert.deepEqual(ids.slice().sort(), ["option0", "option1", "option2"]);
        assert(!orders.includes(ids.join()));
        orders.push(ids.join());
        assert.deepEqual(await totals("totals"), preview);
        if (project === 0) {
          assert.equal(await p.locator("#option2 .best").count(), 1);
          await tap("option2");
          assert.deepEqual(await order(), ids);
          assert.deepEqual(await totals("totals"), [39, 26, 13, 8]);
          await p.keyboard.press("Escape");
          assert.equal(await p.locator("dialog[open]").count(), 0);
          assert.deepEqual(await totals(), preview);
          await tap("build");
          assert.deepEqual(await order(), ids);
        }
        await tap("apply");
        await tap("next");
      }
      assert.equal(await outcome(), "revise");
      assert.deepEqual(await totals(), [80, 69, 45, 27]);
      await tap("review");
      await tap("suggest");
      assert.equal(
        await p.locator(".recommended").getAttribute("id"),
        "option1"
      );
      await tap("option1");
      await tap("tab1");
      await tap("option1");
      await tap("tab2");
      await tap("option1");
      assert.deepEqual(await totals("totals"), [103, 43, 43, 17]);
      await tap("dismiss");
      assert.deepEqual(await totals(), [80, 69, 45, 27]);
      await tap("review");
      await tap("suggest");
      await tap("option1");
      await tap("suggest");
      await tap("option2");
      await tap("apply");
      assert.deepEqual(await totals(), [94, 60, 37, 22]);
      assert.equal(await outcome(), "balanced");
      await tap("lang");
      assert.deepEqual(await totals(), [94, 60, 37, 22]);
      await tap("replay");
      assert.deepEqual(await totals(), [0, 0, 0, 0]);
      await tap("project0");
      await tap("pin1");
      await tap("build");
      assert.notEqual((await order()).join(), orders[0]);
      await tap("dismiss");
      await tap("home");
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS preview, cancel, excessive budget, failed plan, sequential hints, recovery, languages, replay"
    );
  } finally {
    await browser.close();
  }
})();
