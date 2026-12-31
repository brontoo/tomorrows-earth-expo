const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
(async () => {
  const gl = !!process.env.GL;
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [gl ? "--enable-unsafe-swiftshader" : "--disable-webgl"],
  });
  try {
    const online = /^https?:/.test(process.argv[2]);
    const p = await browser.newPage({
      offline: !online,
      hasTouch: true,
      reducedMotion: "reduce",
      viewport: { width: 1366, height: 768 },
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 300)));
    p.on("console", m => {
      if (m.type() === "error" && m.text().includes("Shader"))
        errors.push(m.text().slice(0, 500));
    });
    p.on("response", r => {
      if (r.status() >= 400) errors.push(r.url().slice(0, 110));
    });
    p.setDefaultTimeout(gl ? 35000 : 12000);
    if (online) await p.goto(process.argv[2]);
    else await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    await p.evaluate(() => document.fonts.ready);
    const tap = id =>
      gl ? p.locator("#" + id).evaluate(el => el.click()) : p.tap("#" + id);
    const shot = async name => {
      if (process.env.SHOTS)
        await p.screenshot({
          path: process.env.SHOTS + "/" + name + ".jpg",
          quality: 86,
          fullPage: true,
        });
    };
    const outcome = () => p.getAttribute("#town", "data-outcome");
    const meters = () =>
      p
        .locator("#meters button b")
        .allTextContents()
        .then(a => a.map(Number));
    const branch = a => [0, 1, 2].find(i => a[i * 2] !== a[i * 2 + 1]);
    const shape = () =>
      p
        .locator("#pipeTiles button")
        .evaluateAll(nodes =>
          nodes.map(el => el.querySelector("path").getAttribute("d"))
        );
    const layout = async name => {
      if (gl) {
        await p.waitForSelector("#scene.live");
        await p.waitForTimeout(700);
        await shot(name + "-gl");
        return;
      }
      for (const [width, height] of [
        [1366, 768],
        [390, 844],
        [320, 568],
        [844, 390],
        [768, 1024],
        [568, 320],
      ]) {
        await p.setViewportSize({ width, height });
        for (const lang of ["en", "ar"]) {
          assert.equal(await p.getAttribute("html", "lang"), lang);
          await shot(name + width + lang);
          assert(
            await p.evaluate(() => {
              const lab = document.querySelector("#leakLab");
              return (
                document.documentElement.scrollWidth <= innerWidth + 1 &&
                lab.scrollWidth <= lab.clientWidth + 1
              );
            }),
            name + " width " + width + lang
          );
          await tap("lang");
        }
      }
      await p.setViewportSize({ width: 390, height: 844 });
    };
    assert.equal(await p.isVisible("#bonusLeak"), false);
    for (const id of "go begin project0 pin1 build option1 apply next project1 pin3 build option2 apply next project2 pin4 build option0 apply next heatTest move0 move2 runDay runDay".split(
      " "
    ))
      await tap(id);
    assert.equal(await p.innerText("#grade"), "2/3");
    const earned = () =>
      p.evaluate(() => JSON.stringify({ ...localStorage })).catch(() => null);
    const before = await earned();
    await shot(gl ? "report-gl" : "report");
    await tap("bonusLeak");
    assert.equal(await outcome(), "scan");
    const readings = await meters(),
      i = branch(readings);
    assert.deepEqual(
      readings.filter((v, j) => !(j % 2)),
      [21, 10, 6]
    );
    await layout("scan");
    await tap("meter" + ((i + 1) % 3));
    assert(await p.isDisabled("#labGo"));
    assert(await p.isVisible("#leakStatus.warn"));
    await tap("meter" + i);
    await tap("labGo");
    const initial = await shape();
    await layout("repair");
    await tap("labGo");
    assert(await p.isVisible("#leakStatus.warn"));
    await p.keyboard.press("1");
    assert.notDeepEqual(await shape(), initial);
    await tap("pipeReset");
    assert.deepEqual(await shape(), initial);
    for (let j = 0; j < 19 && !(await p.isDisabled("#pipeHint")); j++) {
      await tap("pipeHint");
      await tap(await p.locator(".hintPipe").getAttribute("id"));
    }
    assert(await p.isDisabled("#pipeHint"));
    const solved = await shape();
    await p.keyboard.press("Escape");
    assert.equal(await outcome(), "passed");
    await tap("bonusLeak");
    assert.deepEqual(await shape(), solved);
    if (!gl) await p.emulateMedia({ reducedMotion: "no-preference" });
    await tap("labGo");
    if (!gl) {
      assert.equal(await outcome(), "testing");
      await p.waitForSelector('#town[data-outcome="done"]');
    }
    assert.equal(await outcome(), "done");
    assert.equal(branch(await meters()), undefined);
    await layout("done");
    await tap("labRetry");
    assert.notEqual(branch(await meters()), i);
    await tap("labBack");
    assert.equal(await p.innerText("#grade"), "2/3");
    assert.equal(await earned(), before);
    await tap("playAgain");
    assert.equal(await p.isVisible("#bonusLeak"), false);
    assert.deepEqual(errors, []);
    console.log(
      "PASS leak detection, repair, test, hints, reset, return, new leak, stamp, replay",
      gl ? "3D" : "bilingual touch layouts"
    );
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(
    e.message.slice(0, 520),
    e.stack.split("\n").slice(-3).join("\n").slice(-260)
  );
  process.exitCode = 1;
});
