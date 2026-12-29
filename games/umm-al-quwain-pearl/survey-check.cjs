const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL;
async function check(width, height, arabic, quiet, fallback, from) {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: fallback ? ["--disable-webgl"] : ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: true,
      reducedMotion: quiet ? "reduce" : "no-preference",
      offline: !url,
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 130)));
    p.on("response", r => {
      if (r.status() >= 400) errors.push(r.url().slice(0, 180));
    });
    p.setDefaultTimeout(24000);
    const tap = id => p.tap("#" + id),
      see = id => p.waitForSelector("#" + id);
    async function fits() {
      const fail = await p.evaluate(() => {
        const box = document.querySelector("#display"),
          out = [];
        for (const e of document.querySelectorAll(
          "#survey,#display,#instrument,#options"
        ))
          if (e.scrollWidth > e.clientWidth + 2)
            out.push(e.id + " width " + e.scrollWidth + "/" + e.clientWidth);
        for (const e of box.querySelectorAll("td,th,button")) {
          const r = e.getBoundingClientRect(),
            s = box.getBoundingClientRect();
          if (r.bottom > s.bottom + 1 || r.top < s.top - 1)
            out.push(e.textContent + " out of frame");
        }
        return out;
      });
      assert.deepEqual(fail, []);
    }
    if (url) await p.goto(url + (from === "direct" ? "#survey" : ""));
    else
      await p.setContent(
        fs.readFileSync(
          process.argv[2] || "The-Pearl-Divers-Secret.html",
          "utf8"
        )
      );
    await p.evaluate(() => document.fonts.ready);
    if (from === "direct" && url) {
      await see("compareReef");
      if (arabic) await tap("labLang");
    } else {
      if (arabic) await tap("lang");
      if (from === "past") {
        for (const id of [
          "jump",
          "route0",
          "clue1",
          "record",
          "route1",
          "clue1",
          "record",
          "route2",
          "dim",
          "take",
          "record",
          "toPresent",
        ])
          await tap(id);
      } else await tap("today");
    }
    await see("compareReef");
    assert.equal(await p.locator("#noora").isVisible(), !fallback);
    assert.equal(await p.getAttribute("html", "lang"), arabic ? "ar" : "en");
    await fits();
    await tap("compareReef");
    await tap("then");
    assert.equal(await p.inputValue("#era"), "100");
    await tap("now");
    assert.equal(await p.inputValue("#era"), "0");
    await p.locator("#era").fill("47");
    await tap("freeSwim");
    await tap("dPause");
    await tap("resumeDive");
    await tap("route0");
    await see("depth3");
    await fits();
    await tap("sample");
    assert(await p.innerText("#advice"));
    await tap("depth4");
    await tap("sample");
    assert(await p.innerText("#advice"));
    await tap("depth3");
    await tap("labLang");
    assert.equal(await p.getAttribute("#depth3", "aria-pressed"), "true");
    await tap("labLang");
    if (!quiet) {
      await tap("sample");
      await p.keyboard.press("Escape");
      await p.waitForTimeout(1090);
      assert(!(await p.isVisible("#survey[open]")));
      await tap("route0");
      await tap("depth3");
    }
    await tap("sample");
    await see("saveReading");
    await fits();
    assert((await p.innerText("#display")).includes("35.2"));
    await tap("viewData");
    await fits();
    await tap("visit1");
    await see("calibrate");
    await tap("less");
    await tap("calibrate");
    assert(await p.innerText("#advice"));
    for (let i = 0; i < 3; i++) await tap("more");
    await tap("calibrate");
    await tap("sample");
    await see("saveReading");
    assert((await p.innerText("#display")).includes("40.2"));
    await tap("saveReading");

    await see("point3");
    await tap("point0");
    await tap("sample");
    assert(await p.innerText("#advice"));
    await tap("point3");
    await fits();
    await tap("sample");
    await see("saveReading");
    assert((await p.innerText("#display")).includes("3.1"));
    await tap("saveReading");
    await fits();
    assert.equal(await p.locator("#signals button").count(), 3);
    assert(!(await p.isVisible("#toRestore")));
    await tap("signal1");
    assert(await p.innerText("#advice"));
    assert.equal(await p.getAttribute("#signal1", "aria-pressed"), "false");
    await tap("signal0");
    await tap("labLang");
    assert.equal(await p.getAttribute("#signal0", "aria-pressed"), "true");
    await tap("labLang");
    await tap("signal0");
    assert(!(await p.isVisible("#toRestore")));
    await tap("signal2");
    await see("stamped");
    await fits();
    await tap("restartSurvey");
    assert(/0|٠/.test(await p.innerText("#dLog")));
    await tap("dLog");
    await see("visit0");
    await tap("backSwim");
    await tap("dHome");
    await tap("exitDive");
    await see("cover");
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      width,
      height,
      arabic ? "AR" : "EN",
      quiet ? "reduced" : "animation",
      from,
      fallback ? "fallback" : "WebGL"
    );
  } finally {
    await b.close();
  }
}
(async () => {
  await check(390, 844, true, true, false, "past");
  await check(320, 568, false, true, true, "cover");
  await check(844, 390, true, true, true, "direct");
  await check(1366, 768, false, false, false, "direct");
})().catch(e => {
  console.error(e.stack.slice(0, 900));
  process.exitCode = 1;
});
