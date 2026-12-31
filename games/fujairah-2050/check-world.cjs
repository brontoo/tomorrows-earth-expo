const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1024, height: 640 },
      hasTouch: true,
      offline: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.on("console", m => {
      if (m.type() === "error") errors.push(m.text().slice(0, 400));
    });
    p.setDefaultTimeout(20000);
    await p.setContent(fs.readFileSync(process.argv[2], "utf8"));
    await p.evaluate(() => document.fonts.ready);
    const tick = () =>
      p.evaluate(
        () =>
          new Promise(ok =>
            requestAnimationFrame(() => requestAnimationFrame(() => ok()))
          )
      );
    const tap = async selector => {
      await p.tap(selector);
      await tick();
    };
    const pins = () =>
      p.evaluate(() =>
        Array.from(document.querySelectorAll(".pin"), el => [
          el.offsetLeft,
          el.offsetTop,
        ])
      );
    const ui = async stage => {
      await tick();
      assert.equal(await p.locator("#town").getAttribute("class"), stage);
      assert.equal(
        await p.locator("#scene.live").count(),
        +(stage !== "walk" && stage !== "intro")
      );
      const bad = await p.evaluate(() =>
        Array.from(document.querySelectorAll("button"))
          .filter(b => {
            if (!b.clientWidth) return false;
            const r = b.getBoundingClientRect();
            return !b.contains(
              document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
            );
          })
          .map(b => b.id || b.innerText)
      );
      assert.deepEqual(
        bad,
        [],
        stage +
          " " +
          JSON.stringify(p.viewportSize()) +
          " blocked buttons " +
          bad
      );
      assert.deepEqual(errors, []);
    };
    await tap("#go");
    await tap("#begin");
    await ui("choose");
    await tap("#project0");
    await ui("plan");
    const initial = await pins();
    assert.equal(initial.length, 5);
    await p.mouse.move(340, 140);
    await p.mouse.down();
    await p.mouse.move(460, 220);
    await p.mouse.up();
    await tick();
    assert.notDeepEqual(await pins(), initial);
    await tap("#centre");
    assert.deepEqual(await pins(), initial);
    await p.mouse.wheel(0, -100);
    await tick();
    await tick();
    assert.notDeepEqual(await pins(), initial);
    await p.keyboard.press("0");
    await tick();
    assert.deepEqual(await pins(), initial);
    for (const id of ["#east", "#west", "#closer", "#wider"]) {
      await tap(id);
      await ui("plan");
    }
    await p.keyboard.press("ArrowLeft");
    await tick();
    assert.notDeepEqual(await pins(), initial);
    await tap("#centre");
    console.log("PASS drag, wheel, camera buttons, keys and reset");
    const sea = () =>
      p.screenshot({ clip: { x: 930, y: 180, width: 80, height: 100 } });
    const image = await sea();
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.waitForTimeout(780);
    const waves = await sea();
    await p.emulateMedia({ reducedMotion: "reduce" });
    await tick();
    assert(!image.equals(waves));
    assert.deepEqual(await pins(), initial);
    console.log("PASS water animation");
    // Hit the empty part of the B lot through the 3D canvas, clear of the marker.
    const [x, y] = initial[1];
    await p.mouse.click(x + 38, y);
    await tick();
    assert.equal(await p.getAttribute("#pin1", "aria-pressed"), "true");
    for (const size of [
      [390, 844],
      [844, 390],
      [320, 568],
      [568, 320],
      [1366, 768],
      [768, 1024],
    ]) {
      const [width, height] = size;
      await p.setViewportSize({ width, height });
      await ui("plan");
      await tap("#lang");
      await ui("plan");
      console.log("PASS layout", width, height);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await ui("plan");
    const mobile = await pins();
    const cdp = await p.context().newCDPSession(p);
    const touches = (type, dx) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: dx
          ? [
              { x: 195 - dx, y: 175, id: 1 },
              { x: 195 + dx, y: 175, id: 2 },
            ]
          : [],
      });
    await touches("touchStart", 40);
    await touches("touchMove", 115);
    await touches("touchEnd");
    await tick();
    assert.notDeepEqual(await pins(), mobile);
    await ui("plan");
    const far = p.locator(".pin.far").first();
    const id = await far.getAttribute("id");
    await tap("#" + id);
    assert.equal(await p.locator("#" + id + ".far").count(), 0);
    await tap("#centre");
    assert.deepEqual(await pins(), mobile);
    console.log("PASS touch zoom and out-of-view selection");
    await tap("#pin2");
    await tap("#lang");
    assert.equal(await p.getAttribute("#pin2", "aria-pressed"), "true");
    await tap("#pin0");
    assert.equal(
      await p.getAttribute("#actions button", "aria-pressed"),
      "true"
    );
    await tap("#actions button");
    await tap("#pin1");
    await tap("#build");
    await tap("#apply");
    await ui("built");
    await tap("#replan");
    await ui("plan");
    await p.keyboard.press("2");
    await tap("#build");
    await tap("#apply");
    await ui("built");
    await tap("#visit");
    await ui("walk");
    for (const s of ["#pin2", "#pin0", "#pin1"]) await tap(s);
    await tap("#back");
    await tap("#next");
    await ui("choose");
    await tap("#project2");
    await tap("#pin3");
    await tap("#build");
    await tap("#option1");
    await tap("#apply");
    await ui("built");
    await tap("#next");
    await tap("#project1");
    await tap("#pin3");
    assert.equal(await p.locator("#build").count(), 0);
    await tap("#pin4");
    await tap("#build");
    await tap("#option2");
    await tap("#apply");
    await tap("#next");
    await ui("end");
    const result = await p.innerText("#hint");
    await tap("#review");
    await tap("#project2");
    await tap("#replan");
    await tap("#pin4");
    await tap("#build");
    await tap("#apply");
    await tap("#next");
    await ui("end");
    assert.notEqual(await p.innerText("#hint"), result);
    await tap("#replay");
    await tap("#project0");
    await ui("plan");
    assert.equal(await p.locator(".pin[aria-pressed=true]").count(), 0);
    assert.deepEqual(await pins(), mobile);
    await p.evaluate(() =>
      document
        .getElementById("bay")
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context")
        .loseContext()
    );
    await p.waitForSelector("#scene:not(.live)");
    await tap("#pin1");
    await tap("#actions .gold");
    await tap("#apply");
    assert(await p.locator("#town.built").count());
    assert.deepEqual(errors, []);
    console.log(
      "PASS plot selection, Arabic, runoff, building, replan, school visit, replay and WebGL loss"
    );
  } finally {
    await browser.close();
  }
})();
