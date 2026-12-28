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
    await p.waitForSelector('#burn[data-phase="' + name + '"]:visible');
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth + 1 &&
          $("heatDock").getBoundingClientRect().bottom <= innerHeight + 1
      ),
      name + " overflow"
    );
  };
  await press("balance");
  await press("openHeat");
  await state("intro");
  await press("heatHelp");
  await press("close");
  await press("heatLang");
  if (!arabic) await press("heatLang");
  assert.equal(await p.evaluate(() => ar), arabic);
  await press("startHeat");
  await state("survey");
  await press("scanHeat");
  await state("scan");
  await press("site1");
  await state("scan");
  await press("site0");
  await state("found");
  await press("heatForward");
  await state("day");
  await press("infra");
  await press("infra");
  if (!reduce) {
    await p.waitForFunction(() => +$("sunRange").value > 10);
    await press("dayPlay");
    let now = await p.inputValue("#sunRange");
    await p.waitForTimeout(180);
    assert.equal(await p.inputValue("#sunRange"), now);
    await press("dayPlay");
    await p.waitForFunction(() => $("sunRange").value === "300");
  }
  await p.locator("#sunRange").press("Home");
  assert(await p.isDisabled("#buildShade"));
  await press("skipDay");
  await press("buildShade");
  await state("build");
  assert(await p.isDisabled("#testShade"));
  assert(await p.isDisabled("#turn"));
  await press("site3");
  await press("site1");
  await press("site2");
  await press("testShade");
  await state("build");
  await press("heatReset");
  assert(await p.isDisabled("#testShade"));
  if (width > 1000) await p.dragAndDrop("#tool0", "#site0");
  else {
    await press("tool0");
    await press("site0");
  }
  await press("tool1");
  await press("site1");
  await press("tool2");
  await press("site2");
  await press("testShade");
  await state("build");
  await p.locator("#tool2").press("Enter");
  await p.locator("#site1").press("Enter");
  await press("testShade");
  await state("build");
  await press("turn");
  await press("testShade");
  await state("check");
  await press("watchReturn");
  await state("award");
  const [dl] = await Promise.all([
    p.waitForEvent("download"),
    press("heatCard"),
  ]);
  assert.equal(
    dl.suggestedFilename(),
    "Habitat-Engineer-" + (arabic ? "AR" : "EN") + ".png"
  );
  assert(fs.statSync(await dl.path()).size > 100000);
  await press("heatReplay");
  await state("intro");
  await press("startHeat");
  await press("scanHeat");
  await press("site0");
  await press("heatForward");
  await press("skipDay");
  await press("buildShade");
  assert(await p.isDisabled("#testShade"));
  await press("heatHome");
  await p.click(".choices button:nth-child(2)");
  await p.waitForSelector("#home:visible");
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS heat",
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
