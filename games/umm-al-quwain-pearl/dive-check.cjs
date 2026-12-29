const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL;
async function check(b, width, height, arabic, reduce, story, fallback) {
  const p = await b.newPage({
    hasTouch: true,
    viewport: { width, height },
    offline: !url,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message.slice(0, 160)));
  p.on("response", r => {
    if (r.status() >= 400) errors.push(r.url().slice(0, 190));
  });
  p.setDefaultTimeout(20000);
  if (url) await p.goto(url);
  else
    await p.setContent(
      fs.readFileSync(
        process.argv[2] || __dirname + "/The-Pearl-Divers-Secret.html",
        "utf8"
      )
    );
  const tap = s => p.tap("#" + s);
  if (arabic) await tap("lang");
  if (story) {
    for (const id of [
      "begin",
      "find-clasp",
      "find-clip",
      "act",
      "find-bag",
      "act",
      "find-pearl",
      "act",
      "find-journal",
      "act",
      "find-rock",
      "act",
      "act",
      "find-notch",
      "act",
    ])
      await tap(id);
  } else await tap("jump");
  await p.waitForSelector("#route0");
  await p.waitForSelector("#preparing", { state: "hidden" });
  assert.equal(await p.locator("#noora").isVisible(), !fallback);
  const view = async n => {
    const bounds = await p.evaluate(() => [
      document.documentElement.scrollWidth,
      innerWidth,
      document.documentElement.scrollHeight,
      innerHeight,
    ]);
    assert(bounds[0] <= bounds[1] + 1, "page overflow " + bounds);
    assert(bounds[2] <= bounds[3] + 1, "page scroll " + bounds);
    if (process.env.CAPTURES)
      await p.screenshot({
        path: process.env.CAPTURES + "/" + width + "-" + n + ".jpg",
        quality: 90,
      });
  };
  await view("reef");
  await tap("dPause");
  assert(await p.locator("#slate[open]").isVisible());
  await tap("resumeDive");
  const r = await p.locator("#ocean").boundingBox();
  await p.touchscreen.tap(r.x + 0.58 * r.width, r.y + 0.35 * r.height);
  await p.keyboard.down("ArrowRight");
  await p.waitForTimeout(350);
  await p.keyboard.up("ArrowRight");
  await p.keyboard.press("p");
  await tap("resumeDive");
  await p.keyboard.press("2");
  await p.waitForSelector("#clue2");
  await view("rope");
  const text = await p.innerText("#focusText");
  await tap("clue2");
  assert.notEqual(await p.innerText("#focusText"), text);
  await p.keyboard.press("Escape");
  await tap("route1");
  await tap("clue1");
  await tap("record");
  await tap("dLang");
  assert(
    await p
      .locator("#dLog")
      .innerText()
      .then(txt => /1|١/.test(txt))
  );
  await tap("dLang");
  await tap("route2");
  await tap("dim");
  if (!reduce) {
    await tap("take");
    assert(await p.locator("#take").isVisible());
    await p.waitForTimeout(3950);
  }
  await tap("take");
  await tap("record");
  await tap("dLog");
  assert.equal(await p.locator(".entry").count(), 3);
  assert(
    (
      await p.getAttribute(
        '.entry:last-of-type img, .entry img[alt]:not([alt=""])',
        "src"
      )
    ).startsWith("data:image/jpeg")
  );
  await tap("resumeDive");
  await tap("route0");
  await tap("clue0");
  await tap("clue1");
  await tap("record");
  await p.waitForSelector("#againDive");
  await view("log");
  await tap("againDive");
  assert(/0|٠/.test(await p.innerText("#dLog")));
  await tap("dHome");
  await tap("exitDive");
  assert(await p.locator("#cover").isVisible());
  await tap("jump");
  await tap("dPause");
  await tap("motion");
  await tap("dHome");
  await tap("exitDive");
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS",
    width,
    height,
    arabic ? "AR" : "EN",
    reduce ? "reduced" : "animated",
    story ? "story" : "direct",
    fallback ? "fallback" : "WebGL"
  );
}
(async () => {
  for (const fallback of [false, true]) {
    const b = await chromium.launch({
      executablePath:
        process.env.CHROMIUM ||
        (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: fallback ? ["--disable-webgl"] : ["--enable-unsafe-swiftshader"],
    });
    try {
      if (!fallback) {
        await check(b, 390, 844, true, true, true, false);
        await check(b, 1440, 810, false, false, false, false);
      } else {
        await check(b, 320, 568, false, true, true, true);
        await check(b, 844, 390, true, false, false, true);
      }
    } finally {
      await b.close();
    }
  }
})().catch(e => {
  console.error(e.message.slice(0, 900));
  process.exitCode = 1;
});
