// Run with GAME_URL for a served gallery or give the packaged HTML path as argv[2].
const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL;
async function check(b, width, height, arabic, reduce) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: true,
    offline: !url,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  p.on("response", r => {
    if (r.status() >= 400) errors.push(r.url());
  });
  p.setDefaultTimeout(12000);
  if (url) await p.goto(url);
  else
    await p.setContent(
      fs.readFileSync(
        process.argv[2] || __dirname + "/The-Pearl-Divers-Secret.html",
        "utf8"
      )
    );
  const tap = s => p.tap("#" + s),
    step = async n => {
      await p.waitForSelector(
        '#stage[data-step="' + n + '"][data-busy="false"]'
      );
      await p.evaluate(async () => {
        await document.fonts.ready;
        await $("still").decode();
      });
      const check = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.scrollHeight,
        innerHeight,
        document.documentElement.lang,
      ]);
      assert(check[0] <= width + 1, "horizontal overflow at step " + n);
      if (check[1] > check[2] + 2) console.log("scroll", width, n, check);
      assert.equal(check[3], arabic ? "ar" : "en");
      if (process.env.CAPTURES)
        await p.screenshot({
          path: process.env.CAPTURES + "/" + width + "-" + n + ".jpg",
          quality: 87,
        });
    };
  if (arabic) await tap("lang");
  await tap("begin");
  await step(0);
  await tap("storyExit");
  await tap("stay");
  await tap("find-clasp");
  if (!reduce && arabic) {
    await p.waitForSelector('#stage[data-busy="true"] #sceneHit', {
      state: "attached",
    });
    await tap("act");
  }
  await step(1);
  await tap("find-bag");
  await tap("holdHelp");
  assert(await p.locator("#find-clip.hinted").isVisible());
  await tap("find-clip");
  await tap("switchLang");
  await tap("switchLang");
  assert(await p.locator(".discovery").isVisible());
  await tap("act");
  await step(2);
  await tap("find-bag");
  await tap("act");
  await step(3);
  await tap("find-pearl");
  await tap("act");
  await step(4);
  await tap("find-journal");
  await step(5);
  const reading = await p.evaluate(() => document.getElementById("still").src);
  assert.equal(await p.evaluate(() => $("still").style.transform), "");
  if (!reduce) {
    await p.waitForFunction(() => !$("surface").hidden);
    await tap("pause");
    assert(await p.isHidden("#surface"));
    await tap("pause");
    await p.waitForFunction(() => !$("surface").hidden);
  } else assert(await p.isHidden("#surface"));
  await tap("act");
  await step(6);
  assert(
    await p.evaluate(src => $("still").src === src, reading),
    "changed journal during close-up"
  );
  assert(
    await p.evaluate(() => !!$("still").style.transform && $("surface").hidden)
  );
  // Check the upper-right landmark using its position on the page, including RTL.
  assert.equal(
    await p.evaluate(() => {
      const r = $("stage").getBoundingClientRect();
      return document
        .elementFromPoint(r.left + 0.735 * r.width, r.top + 0.27 * r.height)
        ?.closest("button")?.id;
    }),
    "find-rock"
  );
  await tap("find-shells");
  assert(await p.locator("#find-rock").isVisible());
  await tap("find-rock");
  await tap("act");
  await step(7);
  await tap("act");
  await step(8);
  await tap("find-fish");
  await tap("find-notch");
  await step(9);
  await tap("replay");
  await step(0);
  await tap("act");
  await p.keyboard.press("Escape");
  await tap("quit");
  assert(await p.locator("#cover").isVisible());
  await tap("browse");
  assert.equal(await p.locator("#grid button").count(), 9);
  await p.tap("#grid button:nth-child(6)");
  await p.locator("#slide").fill("84");
  assert.equal(await p.inputValue("#slide"), "84");
  await tap("brand");
  assert(await p.locator("#cover").isVisible());
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS",
    width,
    height,
    arabic ? "Arabic" : "English",
    reduce ? "reduced" : "animated"
  );
}
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    await Promise.all(
      [
        [1366, 768, false, false],
        [390, 844, true, false],
        [844, 390, false, true],
        [320, 568, true, true],
      ].map(args => check(b, ...args))
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
