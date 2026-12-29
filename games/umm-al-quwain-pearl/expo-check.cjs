const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const url = process.env.GAME_URL,
  key = "sevenEmirates:pearlDiver:best:v1";
const history = [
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
];
const survey = [
  "compareReef",
  "startSurvey",
  "depth3",
  "sample",
  "saveReading",
  "more",
  "more",
  "calibrate",
  "sample",
  "saveReading",
  "point3",
  "sample",
  "saveReading",
  "signal0",
  "signal2",
  "toRestore",
];
const trial = [
  "rSite1",
  "rBuild",
  "rSpot0",
  "rSpot4",
  "rSpot5",
  "rStart",
  "rSkip",
  "rFinish",
];
async function run(browser, width, height, mode) {
  const p = await browser.newPage({
    viewport: { width, height },
    offline: !url,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(24000);
  const errors = [];
  p.on("pageerror", e => errors.push(e.message.slice(0, 200)));
  const tap = async (...ids) => {
    for (const id of ids) await p.tap("#" + id);
  };
  const visible = async id => p.isVisible("#" + id);
  const read = () =>
    p.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  const disabled = !url || mode === "private";
  if (url) {
    if (disabled)
      await p.addInitScript(() =>
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new DOMException("Disabled", "SecurityError");
          },
        })
      );
    else
      await p.addInitScript(k => {
        if (!localStorage.getItem(k))
          localStorage.setItem(k, '{"score":8,"history":true,"survey":true}');
      }, key);
    await p.goto(url + "?from=book");
    assert.match(
      await p.getAttribute("#expoReturn", "href"),
      /eco-journey.*umm-al-quwain/
    );
  } else
    await p.setContent(
      fs.readFileSync(process.argv[2] || "The-Pearl-Divers-Secret.html", "utf8")
    );
  assert.equal(await visible("expoReturn"), !!url);
  assert(!(await visible("pearlCase")));
  // Catch even a single synchronous flash of the cover between scenes.
  const watchCover = () =>
    p.evaluate(() => {
      const cover = document.getElementById("book");
      window.coverReturns = 0;
      new MutationObserver(records => {
        records.forEach((r, i) => {
          const after = records[i + 1];
          if (
            r.oldValue !== null &&
            (after ? after.oldValue === null : !cover.hidden)
          )
            window.coverReturns++;
        });
      }).observe(cover, {
        attributes: true,
        attributeFilter: ["hidden"],
        attributeOldValue: true,
      });
    });
  const checkCover = async () =>
    assert.equal(
      await p.evaluate(() => window.coverReturns),
      0,
      "Cover appeared between missions"
    );
  await watchCover();
  const early = mode === "shortcut";
  if (early) {
    await tap(
      "bring",
      "rSite0",
      "rBuild",
      "rSpot0",
      "rSpot1",
      "rSpot4",
      "rStart",
      "rSkip"
    );
    assert(!(await visible("rFinish")));
    await tap("rRevise", "rSite1", "rBuild", "rStart", "rSkip", "rFinish");
    assert(!(await visible("rPass")));
    assert.equal(await p.locator(".rFinding.complete").count(), 1);
    assert.deepEqual(await read(), { history: false, survey: false, score: 9 });
    await checkCover();
    await p.reload();
    await watchCover();
    await tap("pearlCase", "rContinue", ...history, ...survey);
  } else if (mode === "private") {
    await tap("today", ...survey, ...trial, "rContinue", ...history);
  } else
    await tap(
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
      ...history,
      ...survey,
      ...trial
    );
  const score = early ? 9 : 12;
  await p.waitForSelector("#rSave");
  assert.equal(await p.innerText("#rHeading"), "Reef guardian");
  assert.equal(await p.locator(".rFinding.complete").count(), 3);
  const summary = await p.innerText("#rDetails");
  for (const word of ["lifeline", "35.2", "40.2", "3.1", score + " of 12"])
    assert(summary.includes(word), word);
  assert.equal(await visible("rPass"), !disabled);
  assert(!(await visible("rContinue")));
  assert.equal(
    await p.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1
    ),
    true
  );
  if (width >= 1920)
    assert(
      await p.evaluate(
        () =>
          document.querySelector("#rDone").getBoundingClientRect().bottom <=
          innerHeight
      )
    );
  await tap("rLang");
  assert.match(await p.innerText("#rHeading"), /حارسة/);
  const download = p.waitForEvent("download");
  await tap("rSave");
  const file = await download;
  assert.match(file.suggestedFilename(), /AR.png/);
  assert.equal(fs.readFileSync(await file.path()).readUInt32BE(20), 1580);
  await tap("rLang");
  if (disabled)
    assert.match(await p.innerText("#rFoot"), /Storage unavailable/);
  await checkCover();
  await tap("rDone");
  assert.equal(await visible("pearlCase"), !disabled);
  if (!disabled) {
    await tap("bring", ...trial);
    assert(await visible("rContinue"));
    assert(!(await visible("rPass")));
    assert.deepEqual(await read(), { history: true, survey: true, score });
    await p.reload();
    await tap("pearlCase");
    await p.waitForSelector("#rPass");
    assert((await p.innerText("#rDetails")).includes(score + " of 12"));
  }
  assert.deepEqual(errors, []);
  console.log("PASS", mode, width, height, url ? "web" : "standalone");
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
    await run(b, 1920, 1080, "complete");
    if (url) {
      await run(b, 3840, 2160, "shortcut");
      await run(b, 390, 844, "private");
    }
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 1000));
  process.exitCode = 1;
});
