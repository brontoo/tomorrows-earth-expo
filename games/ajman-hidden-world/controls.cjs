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
    const animal = id => '[data-animal="' + id + '"]';
    const pick = async (...ids) => {
      for (const id of ids) await press(animal(id));
    };
    const stage = async n =>
      assert.equal(await ev(() => $("eco").dataset.stage), String(n));
    await stage(0);
    assert.equal(
      await p.locator("#eco .journey .achieved").count(),
      full ? 2 : 0
    );
    await press("#eco .journey");
    await press("#close");
    assert.equal(await p.locator("#routes > g").count(), 2);
    await press("#ecoMotion");
    await press("#ecoMotion");
    await press("#ecoNotes");
    await press("#close");
    await press("#ecoGuide");
    await press(first);
    await pick("ant");
    assert(await p.locator("#ecoTask.caution").count());
    await press("#ecoHint");
    if (!touch)
      await p.dragAndDrop(animal("plant"), animal("bee"), { steps: 16 });
    else await pick("plant", "bee");
    assert.equal(await p.locator("#routes > g").count(), 3);
    await pick("ant", "lizard");
    await press("#ecoLang");
    await press("#ecoLang");
    await pick(
      "beetle",
      ar ? "roller" : "lizard",
      "beetle",
      ar ? "lizard" : "roller",
      "lizard",
      "fox"
    );
    assert.equal(await p.locator("#routes > g").count(), 7);
    await press("#ecoNext");
    await stage(1);
    await pick("fox", "lizard");
    await press("#ecoNext");
    await stage(1);
    assert.equal(await p.locator(".chosen").count(), 0);
    await pick("roller", "lizard");
    await press("#ecoNext");
    assert.equal(await ev(() => modal.dataset.type), "impact");
    await press(first);
    await stage(2);
    await press("#ecoNext");
    await stage(2);
    assert.equal(await p.locator("#ecoTask.caution").count(), 1);
    const position = async (i, f) => {
      const r = await p.locator("#terrain").boundingBox(),
        u = [0.2, 0.49, 0.76][i];
      const xy =
        r.height > r.width
          ? [r.x + r.width * (1 - f), r.y + r.height * u]
          : [r.x + r.width * u, r.y + r.height * f];
      if (touch) await p.touchscreen.tap(...xy);
      else {
        const pin = p.locator('[data-pin="' + i + '"]');
        await pin.hover();
        await p.mouse.down();
        await p.mouse.move(...xy, { steps: 9 });
        await p.mouse.up();
      }
    };
    // Endpoints outside the rings may still cut through the protected areas.
    for (const [i, n] of [
      [0, 0.44],
      [1, 0.82],
      [2, 0.41],
    ])
      await position(i, n);
    await press("#ecoNext");
    await stage(2);
    await press("#ecoHint");
    for (const i of [0, 1, 2]) {
      if (width === 844)
        await p
          .locator('[data-pin="' + i + '"]')
          .press(i === 1 ? "Home" : "End");
      else await position(i, i === 1 ? 0.82 : 0.18);
    }
    assert.equal(await p.locator(".stake.safe").count(), 3);
    await press("#ecoNext");
    await stage(3);
    await press("#ecoNext");
    assert.equal(await ev(() => modal.dataset.type), "fieldReport");
    assert.equal(await p.locator("#album canvas").count(), full ? 3 : 0);
    assert.equal(await p.locator("#findings details").count(), 3);
    const saving = p.waitForEvent("download");
    await press(first);
    const file = await saving;
    assert.equal(
      file.suggestedFilename(),
      full ? "Masfout-Ranger.png" : "Masfout-Trail.png"
    );
    const png = fs.readFileSync(await file.path());
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), full ? 1500 : 1170);
    if (process.env.CARD_DIR)
      await file.saveAs(
        join(
          process.env.CARD_DIR,
          "card-" + width + "-" + Number(full) + ".png"
        )
      );
    await press(".choices button:nth-child(3)");
    await stage(2);
    assert.equal(await p.locator(".stake.safe").count(), 0);
    for (const i of [0, 1, 2])
      await p.locator('[data-pin="' + i + '"]').press(i === 1 ? "Home" : "End");
    await press("#ecoNext");
    await press("#ecoNext");
    await press(".choices button:nth-child(2)");
    assert(
      await ev(
        () =>
          !playing &&
          !study &&
          !finishedLens &&
          photos.size === 0 &&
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
