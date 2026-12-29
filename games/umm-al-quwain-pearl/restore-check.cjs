const { chromium } = require("playwright");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL;
async function run(b, width, height, ar, entry) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: true,
    offline: !url,
    reducedMotion: entry === "auto" ? "no-preference" : "reduce",
  });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message.slice(0, 150)));
  p.on("response", r => {
    if (r.status() >= 400) errors.push(r.url().slice(0, 120));
  });
  p.setDefaultTimeout(16000);
  const tap = async (...ids) => {
    for (const id of ids) await p.tap("#" + id);
  };
  const check = async () => {
    const failures = await p.evaluate(() => {
      const result = [];
      if (document.documentElement.scrollWidth > innerWidth + 1)
        result.push("overflow");
      const marks = [
        ...document.querySelectorAll("#rMarks button:enabled"),
      ].map(b => b.getBoundingClientRect());
      const view = document.querySelector("#rView").getBoundingClientRect();
      for (const [idx, r] of marks.entries()) {
        if (
          r.top < view.top ||
          r.bottom > view.bottom ||
          r.left < view.left ||
          r.right > view.right
        )
          result.push("clipped target");
        if (
          marks
            .slice(idx + 1)
            .some(
              b =>
                Math.max(r.left, b.left) < Math.min(r.right, b.right) &&
                Math.max(r.top, b.top) < Math.min(r.bottom, b.bottom)
            )
        )
          result.push("overlap");
      }
      return result;
    });
    assert.deepEqual(failures, []);
  };
  const score = async n => {
    assert.equal(await p.locator(".rMeter .live").count(), n);
    assert.equal(
      (await p.locator(".rCount").allTextContents()).reduce(
        (s, t) => s + parseInt(t),
        0
      ),
      n
    );
  };
  if (url) await p.goto(url + (entry === "auto" ? "#restore" : ""));
  else
    await p.setContent(
      fs.readFileSync(process.argv[2] || "The-Pearl-Divers-Secret.html", "utf8")
    );
  await p.evaluate(() => document.fonts.ready);
  if (entry === "auto" && url) {
    if (ar) await tap("rLang");
  } else {
    if (ar) await tap("lang");
    if (entry === "handoff")
      await tap(
        "today",
        "compareReef",
        "startSurvey",
        "route0",
        "depth3",
        "sample",
        "saveReading",
        "route1",
        "more",
        "more",
        "calibrate",
        "sample",
        "saveReading",
        "route2",
        "point3",
        "sample",
        "saveReading",
        "answer1",
        "plan0",
        "toRestore"
      );
    else await tap("bring");
  }
  await p.waitForSelector("#rSite1");
  assert.equal(await p.getAttribute("html", "lang"), ar ? "ar" : "en");
  assert(await p.isDisabled("#rBuild"));
  await check();
  await tap("rSite0", "rBuild", "rSpot0", "rSpot2");
  assert(await p.isDisabled("#rStart"));
  await check();
  await tap("rSpot4", "rStart");
  if (entry === "auto") await tap("rPause");
  await tap("rStep", "rStep", "rStep");
  await score(9);
  await tap("rLang", "rSkip");
  await score(6);
  assert.equal(await p.locator("#rFinish").count(), 0);
  await tap("rRevise", "rSite2", "rBuild", "rStart", "rSkip");
  await score(3);
  await tap(
    "rRevise",
    "rSite1",
    "rBuild",
    "rChange",
    "rBuild",
    "rSpot0",
    "rSpot1",
    "rSpot2",
    "rSpot3",
    "rStart",
    "rSkip"
  );
  await score(6);
  await tap("rRevise", "rBuild", "rSpot3", "rSpot5", "rStart", "rSkip");
  await score(9);
  assert(await p.isVisible("#rFinish"));
  await tap("rReview");
  await score(12);
  await tap("rStep");
  await score(10);
  await tap("rStep");
  await score(9);
  await tap("rSkip", "rRevise", "rBuild", "rSpot1", "rLang");
  await p.locator("#rSpot0").press("Enter");
  await check();
  await tap("rStart");
  if (entry !== "auto") await tap("rSkip");
  await p.waitForSelector("#rFinish", { timeout: 28000 });
  await score(12);
  assert.match(await p.innerText("#rDetails"), /\+3/);
  await tap("rFinish");
  await check();
  const download = p.waitForEvent("download");
  await tap("rSave");
  const file = await download;
  assert.equal(
    file.suggestedFilename(),
    "Umm-Al-Quwain-" + (ar ? "AR" : "EN") + ".png"
  );
  const png = fs.readFileSync(await file.path());
  assert.equal(png.readUInt32BE(16), 1440);
  assert(png.length > 500000);
  if (process.env.CARD_DIR)
    await file.saveAs(process.env.CARD_DIR + "/" + file.suggestedFilename());
  await tap("rAgain");
  assert(await p.isDisabled("#rBuild"));
  await tap("rSite1", "rBuild");
  assert.equal(await p.locator(".rPlace.occupied").count(), 0);
  await tap("rMotion", "rHome", "bring", "rHome");
  assert(await p.isVisible("#cover"));
  assert.deepEqual(errors, []);
  console.log(
    "PASS",
    entry,
    width,
    height,
    ar ? "AR" : "EN",
    url ? "web" : "standalone"
  );
  await p.close();
}
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--disable-webgl"],
  });
  try {
    for (const test of [
      [390, 844, true, "handoff"],
      [320, 568, false, "cover"],
      [844, 390, true, "cover"],
      [1440, 810, false, "auto"],
    ])
      await run(b, ...test);
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 900));
  process.exitCode = 1;
});
