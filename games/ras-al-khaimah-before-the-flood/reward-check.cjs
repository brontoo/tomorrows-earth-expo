const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
const url = process.env.GAME_URL,
  shots = process.env.SHOTS;
(async () => {
  const b = await chromium.launch({
    args: ["--disable-webgl"],
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const p = await b.newPage({
      hasTouch: true,
      viewport: { width: 1366, height: 768 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", error => errors.push(error.message));
    p.setDefaultTimeout(12000);
    const tap = async (...ids) => {
      for (let id of ids) await p.tap("#" + id);
    };
    const snap = async name => {
      if (shots)
        await p.screenshot({
          path: shots + "/" + name + ".jpg",
          fullPage: true,
        });
    };
    const key = "sevenEmirates:beforeTheFlood:best:v1";
    const read = () => p.evaluate(k => localStorage.getItem(k), key);
    const scan = async () => {
      await p.waitForFunction(() =>
        document.querySelector("#operate")?.textContent.includes("Scan")
      );
      await tap("operate");
    };
    const rescue = async wrong => {
      if (wrong) await tap("order2");
      await tap(
        "order1",
        "advance",
        "order0",
        "advance",
        "person0",
        "person1",
        "person2",
        "person3",
        "transmit"
      );
    };
    const plan = async retest => {
      await tap("placeCamp", "plot1", "toGate");
      await p.locator("#trigger").fill("6");
      await tap("tryStorm");
      if (retest) await tap("editPlan", "toGate", "tryStorm");
      await tap("sendPlan");
    };
    const mission = async (mistake, score) => {
      await tap("start", "guided");
      await scan();
      await tap("mm30", "nextSite");
      await scan();
      await tap("stream0", "stream1", "stream2", "nextSite");
      await scan();
      await tap("zoom", "tents");
      if (mistake === "delay") await tap("delay");
      await tap("alertCamp");
      await rescue(mistake === "route");
      await plan(mistake === "retest");
      assert.equal(await p.locator("#score .won").count(), score);
      console.log("PASS", mistake, score, "stars", await p.innerText("#saved"));
    };
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1024, 768],
      [1920, 1080],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      for (let language = 0; language < 2; language++) {
        await tap("rewards");
        assert(
          await p.isVisible("#rules"),
          "Rewards at " + width + " " + (await p.getAttribute("html", "lang"))
        );
        assert(
          await p.evaluate(
            () =>
              document.getElementById("rules").scrollWidth <=
              document.getElementById("rules").clientWidth + 1
          )
        );
        await tap("gotIt", "lang");
      }
    }
    console.log("PASS touch rewards in both languages at six screen sizes");
    await tap("rewards");
    await snap("rules");
    await tap("gotIt", "rescueNow");
    await rescue();
    await plan();
    assert(await p.isVisible("#practice"));
    assert.equal(await read(), null);
    await tap("home");
    await mission("delay", 2);
    assert.equal(await read(), "2");
    await tap("home");
    await mission("retest", 3);
    assert.equal(await read(), "3");
    await tap("home");
    await mission("route", 2);
    assert.equal(await read(), "3");
    await tap("home");
    await mission("perfect", 3);
    await tap("sound", "lang", "lang");
    assert.equal(await p.locator("#score .won").count(), 3);
    if (shots) {
      await p.emulateMedia({ reducedMotion: "no-preference" });
      for (let [width, height] of [
        [1366, 768],
        [390, 844],
        [320, 568],
        [844, 390],
        [1024, 768],
        [1920, 1080],
      ]) {
        await p.setViewportSize({ width, height });
        for (let lang of ["en", "ar"]) {
          await p.waitForTimeout(1650);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1
            )
          );
          await snap(lang + width);
          await tap("lang");
        }
      }
    }
    await p.setViewportSize({ width: 1366, height: 768 });
    await tap("passport");
    await p
      .getByText(/Ras Al Khaimah game stamp · 3\/3 on this browser/)
      .first()
      .waitFor({ timeout: 22000 });
    await snap("travelbook");
    await p.locator('a[href*="ras-al-khaimah-before-the-flood"]').click();
    await p.locator("#rewards").filter({ hasText: /3\/3/ }).waitFor();
    assert.match(await p.innerText("#rewards"), /3\/3/);
    assert.deepEqual(errors, []);
    console.log(
      "PASS practice exclusion, first successful storm with retest, safe route bonus, warning bonus, best score retention and travel book return"
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 800));
  process.exitCode = 1;
});
