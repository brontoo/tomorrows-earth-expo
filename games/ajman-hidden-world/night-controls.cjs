// Run after package.cjs or set GAME_URL to the served build.
const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL || "http://localhost:8117/";
async function run(b, width, height, arabic, reduce) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: true,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  p.setDefaultTimeout(20000);
  if (!process.env.GAME_URL)
    await p.route(url, r =>
      r.fulfill({
        path: __dirname + "/The-Hidden-World.html",
        contentType: "text/html",
      })
    );
  await p.goto(url);
  const press = id => (width > 1000 ? p.click("#" + id) : p.tap("#" + id));
  const state = async name => {
    await p.waitForSelector('#night[data-phase="' + name + '"]:visible');
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth + 1 &&
          $("nightDock").getBoundingClientRect().bottom <= innerHeight + 1
      ),
      name + " overflow"
    );
  };
  await press("balance");
  await press("openNight");
  await state("intro");
  await press("nightHelp");
  await press("close");
  if (arabic) await press("nightLang");
  assert.equal(await p.evaluate(() => ar), arabic);
  await press("startNight");
  await state("observe");
  const visits = () =>
    p.evaluate(() => Number($("visitCount").dataset.value.split(":")[0]));
  assert.equal(await visits(), 3);
  if (!reduce) {
    await press("slowNight");
    assert.equal(await p.getAttribute("#slowNight", "aria-pressed"), "true");
    await press("slowNight");
    await press("lightOn");
    await state("distract");
    await p.keyboard.press("p");
    assert(await p.evaluate(() => still));
    await p.keyboard.press("p");
    await state("question");
  } else await press("lightOn");
  await state("question");
  assert.equal(await visits(), 0);
  await press("atFlowers");
  await state("question");
  await press("reobserve");
  await state("observe");
  const area = await p.locator("#moon").boundingBox();
  await p.touchscreen.tap(
    area.x + area.width * 0.78,
    area.y + area.height * 0.36
  );
  if (!reduce) await press("skipFlight");
  await state("question");
  await press("atLamp");
  await state("adjust");
  const test = async (phase, skip = true) => {
    await press("testLight");
    if (!reduce && skip) await press("skipFlight");
    await state(phase);
  };
  await press("lightHint");
  await p.locator("#beamPower").press("Home");
  await test("revise");
  assert.equal(await visits(), 3);
  await press("retryNight");
  await p.locator("#beamPower").press("End");
  const r = await p.locator("#moon").boundingBox();
  if (width > 1000) {
    await p.mouse.move(r.x + 0.3 * r.width, r.y + 0.86 * r.height);
    await p.mouse.down();
    await p.mouse.move(r.x + 0.7 * r.width, r.y + 0.86 * r.height, {
      steps: 13,
    });
    await p.mouse.up();
  } else await p.touchscreen.tap(r.x + 0.7 * r.width, r.y + 0.86 * r.height);
  assert.equal(await p.inputValue("#beamAim"), "75");
  await press("hood");
  await test("revise");
  assert.equal(await visits(), 2);
  await press("retryNight");
  await p.locator("#beamPower").fill("55");
  assert.equal(await p.locator("#nightMeters .ok").count(), 2);
  await press("nightLang");
  assert.equal(await p.inputValue("#beamPower"), "55");
  await press("nightLang");
  await test("compare", false);
  assert.equal(await visits(), 3);
  await press("oldLight");
  assert.equal(await visits(), 0);
  await p.locator("#compareNight").press("End");
  assert.equal(await visits(), 3);
  await p.locator("#compareNight").press("Home");
  await press("newLight");
  assert.equal(await visits(), 3);
  await press("badgeNight");
  await state("award");
  const [download] = await Promise.all([
    p.waitForEvent("download"),
    press("saveNight"),
  ]);
  assert.equal(
    download.suggestedFilename(),
    "Night-Guardian-" + (arabic ? "AR" : "EN") + ".png"
  );
  assert(fs.statSync(await download.path()).size > 100000);
  await press("replayNight");
  await state("intro");
  await press("startNight");
  await press("lightOn");
  if (!reduce) await press("skipFlight");
  await press("atLamp");
  assert.equal(await p.inputValue("#beamAim"), "25");
  assert.equal(await p.inputValue("#beamPower"), "100");
  assert.equal(await p.getAttribute("#hood", "aria-pressed"), "false");
  await press("nightHome");
  await p.click(".choices button:nth-child(2)");
  await p.waitForSelector("#home:visible");
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS night",
    width,
    height,
    arabic ? "ar" : "en",
    reduce ? "reduced" : "live"
  );
}
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    await run(b, 1366, 768, false, false);
    await run(b, 390, 844, true, true);
    await run(b, 844, 390, false, true);
    await run(b, 320, 568, true, true);
  } finally {
    await b.close();
  }
})();
