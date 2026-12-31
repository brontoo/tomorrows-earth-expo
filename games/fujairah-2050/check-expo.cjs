const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const base = process.argv[2],
    shots = process.env.SHOTS;
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [process.env.GL ? "--enable-unsafe-swiftshader" : "--disable-webgl"],
  });
  try {
    const p = await b.newPage({
        hasTouch: true,
        reducedMotion: "reduce",
        viewport: { width: 1366, height: 768 },
      }),
      errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 180)));
    p.on("response", r => {
      if (r.url().includes("/fujairah-2050/") && r.status() >= 400)
        errors.push(r.url().slice(0, 140));
    });
    p.setDefaultTimeout(25000);
    const shot = async name => {
      if (shots)
        await p.screenshot({
          path: shots + "/" + name + ".jpg",
          quality: 94,
          fullPage: true,
        });
    };
    const tap = async (...ids) => {
      for (const id of ids) await p.tap("#" + id);
    };
    const best = () =>
      p.evaluate(() =>
        localStorage.getItem("sevenEmirates:fujairah2050:best:v1")
      );
    const apply = (id, site, design) =>
      tap(
        "project" + id,
        "pin" + site,
        "build",
        "option" + design,
        "apply",
        "next"
      );
    const playing = id =>
      p.waitForFunction(id => {
        const el = document.getElementById(id + "Audio");
        return el.currentTime > 0 && !el.paused;
      }, id);
    await p.goto(base + "/games/uae-eco-missions/index.html", {
      waitUntil: "domcontentloaded",
    });
    assert.equal(await p.locator(".mission-card").count(), 7);
    await p.click('a[href*="fujairah-2050"]');
    await p.waitForURL("**/fujairah-2050/index.html");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await best(), null);
    await shot("opening");
    await tap("rewards");
    await shot("stars");
    await tap("closeRules", "go");
    await playing("coastscore");
    await tap("audioToggle");
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll("audio")].every(el => el.paused)
      )
    );
    await tap("begin");
    if (process.env.GL) await p.waitForSelector("#scene.live");
    await apply(0, 1, 1);
    await apply(1, 3, 2);
    await apply(2, 4, 0);
    await tap("heatTest", "audioToggle");
    await playing("grid");
    await tap("runDay");
    assert.equal(await best(), null);
    await tap("move0", "move2", "runDay");
    assert.equal(await best(), "2");
    await tap("runDay");
    assert.equal(await best(), "2");
    await playing("reward");
    await shot("two");
    await tap("schoolBonus", "pin0", "pin1", "pin2", "back");
    assert.equal(await best(), "3");
    assert.equal(await p.locator("#earned .awarded").count(), 3);
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
      [320, 568],
      [844, 390],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      for (const lang of ["en", "ar"]) {
        await p.waitForTimeout(120);
        assert(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth + 1 &&
              document.getElementById("certificate").scrollWidth <=
                document.getElementById("certificate").clientWidth + 1
          ),
          "width " + width + " " + lang
        );
        await shot("final-" + width + lang);
        await tap("lang");
      }
    }
    await p.setViewportSize({ width: 1366, height: 768 });
    await tap("playAgain");
    assert.equal(await best(), "3");
    await apply(2, 3, 1);
    await apply(1, 4, 2);
    await apply(0, 1, 0);
    await tap("heatTest", "move0", "move2", "runDay", "runDay");
    assert.equal(await p.innerText("#grade"), "1/3");
    assert.equal(await best(), "3");
    console.log(
      "PASS hub, music, mute, school visit, 1/2/3 stars and best retained"
    );
    await tap("passport");
    await p.waitForURL("**/eco-journey?chapter=fujairah");
    await p
      .getByText(/Fujairah game stamp · 3\/3 on this browser/)
      .first()
      .waitFor();
    await shot("chapter");
    await p.locator('a[href*="fujairah-2050"]').click();
    await p.waitForURL("**/fujairah-2050/index.html?from=book");
    assert.match(await p.innerText("#rewards"), /3\/3/);
    await tap("rewards");
    assert.equal(
      await p.getAttribute("#returnLink", "href"),
      "/eco-journey?chapter=fujairah"
    );
    assert.deepEqual(errors, []);
    console.log("PASS travel book chapter, stamp and relaunch");
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 600));
  process.exitCode = 1;
});
