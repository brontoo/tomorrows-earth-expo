// Usage: node controls.cjs with Playwright and its Chromium browser installed.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { join } = require("node:path");
const url = process.env.GAME_URL || "http://localhost:8117/";
async function run(b, width, height, ar = false, reduce = false) {
  const p = await b.newPage({ viewport: { width, height }, hasTouch: true });
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  p.setDefaultTimeout(16000);
  const ev = fn => p.evaluate(fn);

  const touch = width < 1000;
  await p.setViewportSize({ width, height });
  await p.emulateMedia({ reducedMotion: reduce ? "reduce" : "no-preference" });
  if (!process.env.GAME_URL)
    await p.route(url, r =>
      r.fulfill({
        path: join(__dirname, "The-Hidden-World.html"),
        contentType: "text/html",
      })
    );
  await p.goto(url);
  await p.waitForSelector("#tiny:enabled");
  assert(
    await ev(() => getComputedStyle($("home")).backgroundImage.includes("url("))
  );
  await p.waitForSelector("#start:enabled");
  const press = sel => (touch ? p.tap(sel) : p.click(sel));
  if (ar) await press("#lang");
  await press("#kit");
  await press("#close");
  await press("#missionStart");
  const shot = () => ev(() => $("briefing").dataset.shot);
  assert.equal(await shot(), "0");
  if (!reduce) await p.keyboard.press("p");
  const progress = () =>
    p.locator("#chapterBar button").first().getAttribute("style");
  const held = await progress();
  await p.waitForTimeout(130);
  assert.equal(await progress(), held);
  await press("#filmNext");
  assert.equal(await shot(), "1");
  await press("#filmLang");
  assert.equal(await ev(() => ar), !ar);
  assert.equal(await shot(), "1");
  await press("#filmLang");
  await press("#filmBack");
  assert.equal(await shot(), "0");
  await press("#chapterBar button:nth-child(3)");
  assert.equal(await shot(), "2");
  await press("#filmNext");
  assert.equal(await shot(), "3");
  await press("#filmNext");
  await press("#field .journey");
  assert.equal(await ev(() => modal.dataset.type), "assignment");
  assert.equal(await p.locator(".guideRow").count(), 3);
  await press("#close");
  await p.waitForFunction(() => playing && view);
  assert.equal(await ev(() => still), reduce);
  assert.equal(
    await ev(() => document.documentElement.scrollWidth <= innerWidth),
    true
  );
  if (!reduce) {
    await p.waitForFunction(() => sceneTime > 0.1);
    await p.keyboard.press("p");
    const paused = await ev(() => sceneTime);
    await p.waitForTimeout(220);
    assert.equal(paused, await ev(() => sceneTime));
    await press("#motion");
  }
  await press("#plus");
  await press("#minus");
  const camera = async () => {
    for (const i of [0, 1, 2]) {
      await p.keyboard.press("h");
      await p.waitForFunction(() => !moveId);
      const xy = await p.evaluate(i => {
        const v = view,
          t = subjects[i],
          r = canvas.getBoundingClientRect();
        return [r.left + v.left + v.W * t.x, r.top + v.top + v.H * t.y];
      }, i);
      if (touch) await p.touchscreen.tap(...xy);
      else await p.mouse.click(...xy);
      await p.waitForFunction(() => !moveId);
      assert.equal(
        await ev(() => readyIn(view)),
        i,
        "tap-to-focus " + width + " " + i + " " + xy
      );
      if (touch) await press("#shoot");
      else await p.keyboard.press("Space");
      assert.equal(await ev(() => modal.dataset.type), "quiz");
      assert.equal(
        await ev(() => $("content").querySelector("canvas").width),
        640
      );
      const time = await ev(() => sceneTime);
      const option = n => press(".choices button:nth-child(" + (n + 1) + ")");
      let correct = i === 1 ? 1 : 0;
      await option(1 - correct);
      assert.equal(await ev(() => sceneTime), time);
      await option(correct);
      assert.equal(await ev(() => photos.size), i + 1);
      await option(0);
      await p.waitForFunction(() => !moveId);
    }
  };
  const inspect = async (x, y) => {
    await p.waitForFunction(
      () =>
        windowBox.w === lens.clientWidth && windowBox.h === lens.clientHeight
    );
    const xy = await p.evaluate(
      ([x, y]) => {
        const q = point({ x, y }),
          r = lens.getBoundingClientRect();
        return [r.left + q.x, r.top + q.y];
      },
      [x, y]
    );
    assert(
      xy[0] > 0 && xy[0] < width && xy[1] > 0 && xy[1] < height,
      "target on screen"
    );
    if (touch) await p.touchscreen.tap(...xy);
    else await p.mouse.click(...xy);
  };
  const first = ".choices button:first-child";
  const log = async () => {
    assert.equal(await ev(() => modal.dataset.type), "log");
    assert.equal(await p.locator(".record").count(), 3);
    assert.equal(await p.locator("#album canvas").count(), 3);
  };
  await camera();
  assert.equal(await ev(() => modal.dataset.type), "journal");
  assert.equal(
    await ev(() => document.querySelectorAll("#book canvas").length),
    3
  );
  await press(first);
  assert.equal(await ev(() => photos.size), 3);
  assert.equal(await ev(() => study.i), 0);
  assert.equal(await p.locator("#micro .journey .achieved").count(), 1);
  await press("#micro .journey");
  await press("#close");
  await press("#freeze");
  assert.equal(await ev(() => still), !reduce);
  await press("#freeze");
  await press("#tips");
  await press("#close");
  await inspect(1200, 500);
  assert(await ev(() => !!study.error && study.step === 0));
  await inspect(329, 375);
  await p.waitForFunction(() => study.step === 2);
  await press("#locale");
  await press("#locale");
  assert.equal(await ev(() => study.step), 2);
  await inspect(1246, 601);
  assert(await ev(() => study.done));
  await press("#nextStudy");
  await inspect(308, 607);
  assert.equal(await ev(() => study.step), 1);
  await p.keyboard.press("h");
  await p.keyboard.press("Enter");
  assert.equal(await ev(() => study.step), 2);
  await inspect(1305, 372);
  assert(await ev(() => study.done));
  await press("#notes");
  assert.equal(await p.locator(".record").count(), 2);
  await press(first);
  await press("#nextStudy");
  await inspect(423, 621);
  await inspect(1245, 591);
  await inspect(423, 621);
  assert(await ev(() => study.step === 2 && !!study.error && !study.done));
  await inspect(1245, 591);
  await p.waitForFunction(() => study.done);
  await press("#nextStudy");
  await log();
  await press(first);
  async function ecosystem(full) {
    const state = async s =>
      p.waitForFunction(s => $("eco").dataset.phase === s, s);
    await state("intro");
    assert.equal(
      await p.locator("#eco .journey .achieved").count(),
      full ? 2 : 0
    );
    await press("#labHelp");
    await press("#close");
    await press("#labMotion");
    await press("#labMotion");
    await press("#predict");
    if (await p.locator("#eco .journey").isVisible()) {
      await press("#eco .journey");
      await press("#close");
    }
    await press("#vote" + (full ? (ar ? 1 : 0) : 2));
    await state("clear");
    assert(await p.locator("#simulate").isDisabled());
    const bed = i => "#patch" + i;
    if (touch) {
      await press(bed(1));
      await press(bed(3));
    } else {
      const centers = await ev(() =>
        [1, 3].map(i => {
          const r = $("patch" + i).getBoundingClientRect();
          return [r.x + r.width / 2, r.y + r.height / 2];
        })
      );
      await p.mouse.move(...centers[0]);
      await p.mouse.down();
      await p.mouse.move(...centers[1], { steps: 10 });
      await p.mouse.up();
    }
    await press("#simulate");
    await state("watch");
    if (!reduce) {
      await p.waitForFunction(() => +$("season").value > 2);
      await press("#runTime");
      const t = await ev(() => $("season").value);
      await p.waitForTimeout(120);
      assert.equal(await ev(() => $("season").value), t);
    }
    await press("#labLang");
    await press("#labLang");
    await press("#pollen");
    await press("#pollen");
    await press("#timeLabels button:nth-child(2)");
    await press("#advance");
    assert.equal(await ev(() => +$("season").value), 200);
    await p.locator("#season").press("End");
    await press("#rewindTrial");
    await state("design");
    await press("#labHome");
    await press("#close");
    await press(bed(1));
    await press(bed(4));
    await press("#simulate");
    await press("#timeLabels button:last-child");
    await press("#rewindTrial");
    await state("design");
    await press(bed(1));
    await press(bed(1));
    const ends = full ? [0, 4] : [0, 1];
    for (const i of ends) await press(bed(i));
    await press("#simulate");
    await press("#timeLabels button:last-child");
    await press("#seeBoth");
    await state("compare");
    await p.locator("#compare").press("Home");
    assert.equal(await ev(() => $("splitLine").style.left), "3%");
    await p.locator("#compare").press("End");
    await press("#isolated");
    await state("compare");
    await press("#connected");
    await state("award");
    assert.equal(
      await p.locator("#eco .journey .achieved").count(),
      full ? 3 : 1
    );
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      press("#saveBadge"),
    ]);
    assert((await download.suggestedFilename()).endsWith(".png"));
    assert(fs.statSync(await download.path()).size > 100000);
    if (width === 1366 && full) {
      await press("#replayLab");
      await state("intro");
      await press("#labHome");
      await press(".choices button:nth-child(2)");
    } else if (width === 390 && full) {
      await press("#nextHeat");
      await p.waitForSelector("#startHeat:visible");
      assert(await ev(() => $("eco").hidden && photos.size === 3));
      await press("#heatHome");
      await press(".choices button:nth-child(2)");
    } else await press("#finishLab");
    assert(
      await ev(
        () =>
          !playing &&
          !study &&
          !finishedLens &&
          !photos.size &&
          !$("home").hidden &&
          $("eco").hidden
      )
    );
  }
  await ecosystem(true);
  if (width === 1366) {
    await press("#balance");
    await ecosystem(false);
  }
  await press("#tiny");
  assert(await ev(() => study.records.length === 0 && photos.size === 0));
  if (width === 844) {
    for (let count of [2, 3, 3]) {
      for (let i = 0; i < count; i++) {
        await press("#clue");
        await p.keyboard.press("Enter");
      }
      assert(await ev(() => study.done));
      await press("#nextStudy");
    }
    await press(first);
    assert(await ev(() => finishedLens && playing));
    await camera();
    await log();
    await press(".choices button:nth-child(2)");
  } else {
    await press("#camp");
    await press(".choices button:nth-child(2)");
    await press("#start");
  }
  await press("#exit");
  await press(".choices button:nth-child(2)");
  assert.equal(await ev(() => playing), false);
  await press("#missionStart");
  await p.keyboard.press("Escape");
  assert(await ev(() => $("briefing").hidden && !$("home").hidden));
  await press("#missionStart");
  await press("#skipFilm");
  await p.waitForFunction(() => playing && view);
  assert.equal(await p.locator("#field .journey .achieved").count(), 0);
  await press("#exit");
  await press(".choices button:nth-child(2)");
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS",
    width,
    height,
    ar ? "ar" : "en",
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
    await run(b, 390, 844, true, false);
    await run(b, 844, 390, false, true);
    await run(b, 320, 568, true, true);
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
