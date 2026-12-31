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
    const swap = !!process.env.SWAP;
    const online = /^https?:/.test(process.argv[2]);
    const p = await browser.newPage({
      offline: !online,
      hasTouch: true,
      reducedMotion: "reduce",
      viewport: { width: 1366, height: 768 },
    });
    const errors = [];
    p.on("pageerror", e => {
      console.error(e.message.slice(0, 130));
      errors.push(e.message.slice(0, 130));
    });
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
              const lab = document.querySelector("#film");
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
    assert.equal(await p.isVisible("#watchCity"), false);
    const sequence = swap
      ? "project2 pin3 build option1 apply next project1 pin4 build option2 apply next project0 pin1 build option0 apply next"
      : "project0 pin1 build option1 apply next project1 pin3 build option2 apply next project2 pin4 build option0 apply next";
    const grade = swap ? "1/3" : "2/3";
    for (const id of (
      "go begin " +
      sequence +
      " heatTest move0 move2 runDay runDay"
    ).split(" "))
      await tap(id);
    assert.equal(await p.innerText("#grade"), grade);
    const earned = () =>
      p.evaluate(() => JSON.stringify({ ...localStorage })).catch(() => null);
    const before = await earned();
    await shot(gl ? "report-gl" : "report");
    await tap("watchCity");
    await layout("school");
    for (const key of ["market", "hub", "sunset"]) {
      await tap("filmNext");
      await shot(key + (gl ? "-gl" : ""));
    }
    await tap("filmFinish");
    assert.deepEqual(
      await p.locator(".saving strong").allTextContents(),
      swap
        ? ["10 saved", "8 saved", "6 saved", "6 left"]
        : ["9 saved", "8 saved", "5 saved", "6 left"]
    );
    await layout("impact");
    const rect = await p.locator("#reveal").boundingBox();
    await p.touchscreen.tap(
      rect.x + rect.width * 0.78,
      rect.y + rect.height * 0.6
    );
    assert(
      Math.abs(Number(await p.inputValue("#reveal")) - 78) < 3,
      "Touch divider"
    );
    await p.focus("#reveal");
    await p.keyboard.press("End");
    assert.equal(await p.inputValue("#reveal"), "100");
    await shot(gl ? "before-gl" : "before");
    await p.keyboard.press("Home");
    assert.equal(await p.inputValue("#reveal"), "0");
    await shot(gl ? "after-gl" : "after");
    if (gl) {
      const ctx = await p
        .locator("#beforeView")
        .evaluate(
          c =>
            c.getContext("2d").getImageData(c.width / 2, c.height / 2, 1, 1)
              .data[3]
        );
      assert.equal(ctx, 255);
    }
    await tap("filmReplay");
    await p.keyboard.press("Escape");
    assert.equal(await p.innerText("#grade"), grade);
    assert.equal(await earned(), before);
    if (!gl) {
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await tap("watchCity");
      await p.waitForFunction(
        () => document.querySelector("#skylineAudio").currentTime > 0.05
      );
      await tap("filmPause");
      const progress = () => p.getAttribute("#filmProgress i", "style");
      const at = await progress();
      await p.waitForTimeout(350);
      assert.equal(at, await progress());
      await tap("lang");
      await tap("filmPause");
      await tap("filmNext");
      await tap("audioToggle");
      assert(
        await p.evaluate(() => document.querySelector("#skylineAudio").paused)
      );
      await tap("audioToggle");
      await tap("lang");
      await tap("filmFinish");
      await tap("filmReport");
      assert.equal(await p.innerText("#grade"), grade);
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS tour, report, reveal, replay, stars",
      gl ? "3D" : "EN/AR layouts, pause, audio"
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
