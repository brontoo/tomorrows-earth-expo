// Run after npm run build. Set SHOTS to an existing directory for screenshots.
const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
async function play(browser, mobile) {
  const page = await browser.newPage({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 },
    hasTouch: mobile,
    reducedMotion: mobile ? "reduce" : "no-preference",
  });
  const input = await page.context().newCDPSession(page);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message.slice(0, 200)));
  await page.addInitScript(() => {
    // Count one-shots on the music channel through a win and replay.
    window.victories = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (!this.loop && Math.abs(this.buffer.duration - 12) < 0.15)
        window.victories++;
      return start.apply(this, args);
    };
    // Keep browser events native and advance only the game clock.
    let cb,
      now = 0;
    window.requestAnimationFrame = f => {
      cb = f;
    };
    window.step = seconds => {
      if (!now) now = performance.now();
      const frames = Math.ceil(seconds * 12);
      for (let i = 0; i < frames; i++) cb((now += (seconds * 1000) / frames));
    };
  });
  const url = process.env.GAME_URL;
  if (!url)
    await page.route("http://localhost:8789/", r =>
      r.fulfill({
        contentType: "text/html",
        body: fs.readFileSync("dist/index.html"),
      })
    );
  await page.goto(url || "http://localhost:8789/");
  await page.waitForFunction(
    () => !document.querySelector("#start").disabled,
    undefined,
    { polling: 40, timeout: 25000 }
  );
  const step = t => page.evaluate(t => step(t), t);
  const el = sel => page.locator(sel);
  const center = async sel => {
    const r = await el(sel).boundingBox();
    assert(r, sel + " missing");
    const x = r.x + r.width / 2,
      y = r.y + r.height / 2;
    assert(
      await el(sel).evaluate(
        (btn, { x, y }) => btn.contains(document.elementFromPoint(x, y)),
        { x, y }
      ),
      sel + " blocked"
    );
    return { x, y };
  };
  const tap = async sel => {
    const { x, y } = await center(sel);
    if (mobile) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  };
  const down = async sel => {
    const { x, y } = await center(sel);
    if (mobile)
      await input.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
    else {
      await page.mouse.move(x, y);
      await page.mouse.down();
    }
  };
  const up = async (cancel = false) => {
    if (mobile)
      await input.send("Input.dispatchTouchEvent", {
        type: cancel ? "touchCancel" : "touchEnd",
        touchPoints: [],
      });
    else await page.mouse.up();
  };
  const shot = async name => {
    if (process.env.SHOTS)
      await page.screenshot({
        path:
          process.env.SHOTS + "/" + (mobile ? "phone" : "desk") + name + ".jpg",
        quality: 94,
      });
  };
  const target = id => '[data-id="' + id + '"]';
  const power = () => el("#power").innerText();
  const progress = () => el("#charge").evaluate(e => parseFloat(e.style.width));
  const timer = () => el("#time").innerText();
  const floor = () => el(".floorNo.on").innerText();
  const press = k => page.keyboard.press(k);
  if (mobile) await tap("#language");
  await step(12);
  assert.equal(await timer(), "04:00");
  assert.equal(await el("html").getAttribute("dir"), mobile ? "rtl" : "ltr");
  await shot("Intro");
  if (mobile) await tap("#assist");
  await tap("#start");
  await step(0.1);
  assert(!(await el("#brief").isVisible()));
  await tap("#sound");
  assert.equal(await el("#sound").getAttribute("aria-pressed"), "false");
  await tap("#sound");
  assert.equal(await el("#sound").getAttribute("aria-pressed"), "true");
  await tap("#help");
  const prev = await timer();
  await step(8);
  assert.equal(await timer(), prev);
  await tap("#resume");
  await tap(target("sync"));
  assert(await el("#toast").isVisible());
  await press("f");
  assert(!(await el(target("blinds")).isVisible()));
  await tap("#guide");
  await step(4);
  assert.equal(await el("#chip").getAttribute("class"), "got");
  await tap("#guide");
  assert(await el(target("blinds")).isVisible());
  await press("f");
  assert.equal(await el("#scan").getAttribute("aria-pressed"), "false");
  await shot("Office");
  const inspected = new Set();
  for (const id of [
    "ac",
    "lights",
    "blinds",
    "ac",
    "screens",
    "strip",
    "sync",
  ]) {
    if (id === "ac" && inspected.has(id)) {
      assert(await el("#surge").isVisible());
      assert.match(await el("#surgeText").innerText(), /640/);
      await tap("#surgeGo");
    } else if (id === "ac") await tap("#guide");
    else if (mobile && id === "screens")
      await tap("#quick button:nth-child(4)");
    else await tap(target(id));
    const timed = ["lights", "screens", "strip"].includes(id);
    if (id !== "sync" && !inspected.has(id)) {
      inspected.add(id);
      await page.evaluate(() => {
        for (let i = 0; i < 300 && !document.querySelector("#audit").open; i++)
          step(1 / 12);
      });
      assert.equal(await el("#audit").getAttribute("data-case"), id);
      await shot("Choice-" + id);
      const time = await timer();
      if (id === "ac") {
        const r = await el("#dial").boundingBox();
        function at(t) {
          const radians = ((t - 23) * 26 * Math.PI) / 180;
          return [
            r.x + (r.width * (110 + 88 * Math.sin(radians))) / 220,
            r.y + (r.height * (103 - 88 * Math.cos(radians))) / 190,
          ];
        }
        if (mobile) {
          await tap("#setAC");
          assert(await el("#reason").isVisible());
          await shot("Retry");
          await tap("#warmer");
          assert.equal(await el("#dial").getAttribute("aria-valuenow"), "19");
          await page.touchscreen.tap(...at(24));
        } else {
          await press("End");
          assert.equal(await el("#dial").getAttribute("aria-valuenow"), "28");
          await press("Home");
          await page.mouse.move(...at(18));
          await page.mouse.down();
          for (let t = 19; t <= 23; t++) await page.mouse.move(...at(t));
          await page.mouse.up();
          await press("ArrowRight");
        }
        await step(10);
        assert.equal(await timer(), time);
        assert.equal(await power(), "4.02 kW");
        assert.equal(await el("#dial").getAttribute("aria-valuenow"), "24");
        assert.equal(await el("#predicted").innerText(), "3.38 kW");
        assert.equal(await el("#savedWatts").innerText(), "640 W");
        await shot("Thermostat");
        if (mobile) await tap("#setAC");
        else await press("Enter");
        assert(!(await el("#audit").isVisible()));
      } else {
        const activeLeft = await page.evaluate(() => {
          const c = document.getElementById("evidence").getContext("2d");
          const pixels = c.getImageData(62, 117, 78, 42).data;
          let navy = 0;
          for (let i = 0; i < pixels.length; i += 4)
            if (pixels[i] < 55 && pixels[i + 2] - pixels[i] > 14) navy++;
          return navy > 700;
        });
        const pick = {
          lights: 3,
          blinds: 1,
          screens: activeLeft ? 3 : 1,
          strip: 2,
        }[id];
        if (id === "lights") {
          await tap("#dismiss");
          assert(!(await el("#audit").isVisible()));
          await tap(target(id));
          await step(0.4);
        }
        const frozen = await timer();
        await step(10);
        assert.equal(await timer(), frozen);
        if (mobile) await tap("#options button:nth-child(" + pick + ")");
        else await press(String(pick));
        assert(!(await el("#audit").isVisible()), id + " wrong choice " + pick);
      }
      if (id === "lights" && !mobile) {
        await press("e");
        assert(await el("#precision").isVisible());
        assert.equal(await el("#shields").getAttribute("data-n"), "3");
      }
    }
    const ready = await page.evaluate(timed => {
      for (let i = 0; i < 320; i++) {
        step(1 / 12);
        if (document.querySelector("#precision").hidden) continue;
        if (
          !timed ||
          document.querySelector("#precision").classList.contains("assisted")
        )
          return true;
        const x = parseFloat(document.querySelector("#needle").style.left);
        if (x > 43 && x < 57) return true;
      }
      return false;
    }, timed);
    assert(ready, "No task " + id);
    const before = await power();
    if (timed) {
      if (mobile || id === "strip") await tap("#use");
      else await press("e");
    } else {
      const key = !mobile && id !== "blinds";
      const start = () => (key ? page.keyboard.down("e") : down("#use"));
      const stop = cancel => (key ? page.keyboard.up("e") : up(cancel));
      await start();
      await step(0.8);
      const pct = await progress();
      assert(pct > 30 && pct < 60, id + " progress " + pct);
      await shot(id);
      await stop(id === "blinds");
      if (id === "ac") {
        await tap("#pause");
        await step(2);
        await tap("#resume");
      }
      await step(0.7);
      assert.equal(await progress(), pct);
      assert.equal(await power(), before);
      await start();
      await step(1.4);
      await stop();
    }
    await step(1.2);
    if (id !== "sync") assert.notEqual(await power(), before, id);
    console.log(mobile ? "Touch" : "Desktop", id, await power());
  }
  assert.equal(await page.evaluate(() => victories), 1, "victory cue");
  assert.match(await el("#modal").innerText(), /1352/);
  assert.equal(await power(), "2.66 kW");
  const stars = mobile ? 2 : 3;
  const best = () =>
    page.evaluate(() =>
      localStorage.getItem("sevenEmirates:powerUnderPressure:best:v1")
    );
  assert.equal(await best(), String(stars));
  assert.equal(await el("#medals .earned").count(), stars);
  assert.equal(await el("#merits .met").count(), stars);
  assert.equal(await el("#percent").innerText(), "34%");
  if (mobile) assert.equal(await el("#divide").inputValue(), "32");
  await step(3.4);
  assert.equal(await el("#divide").inputValue(), "32");
  if (process.env.SHOTS) await page.waitForTimeout(1650);
  await shot("Win");
  await el("#divide").focus();
  await press("End");
  assert.equal(await el("#divide").inputValue(), "100");
  await press("Home");
  assert.equal(await el("#divide").inputValue(), "0");
  await tap("#divide");
  assert(Math.abs(Number(await el("#divide").inputValue()) - 50) <= 2);
  await tap("#stampTab");
  assert(await el("#mapCard").isVisible());
  assert.equal(
    await el("#stampStars").innerText(),
    "★".repeat(stars) + "☆".repeat(3 - stars)
  );
  if (process.env.SHOTS) await page.waitForTimeout(650);
  await shot("Stamp");
  await tap("#compareTab");
  assert(await el("#sceneCard").isVisible());
  await tap("#resume");
  assert.equal(await best(), String(stars));
  await step(0.1);
  assert.equal(await power(), "4.02 kW");
  await down('[data-dir="-1"]');
  await step(2.3);
  await up();
  await press("e");
  await step(1.4);
  assert.equal(await el("#chip").getAttribute("class"), "got");
  await down('[data-dir="1"]');
  await step(1.1);
  await up();
  await tap('[data-floor="1"]');
  await step(10);
  assert.equal(await floor(), "02");
  await tap('[data-floor="-1"]');
  await step(6);
  assert.equal(await floor(), "01");
  await tap("#pause");
  await tap("#again");
  assert(!(await el("#modal").isVisible()));
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowRight");
  await step(1.8);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.up("Shift");
  await press("w");
  await step(5);
  assert.equal(await floor(), "02");
  await press("ArrowDown");
  await step(5);
  assert.equal(await floor(), "01");
  await tap("#guide");
  await press("Escape");
  await step(8);
  assert.equal(await floor(), "01");
  await press("Escape");
  assert(await el("#modal").isVisible());
  await tap("#resume");
  await tap("#lang");
  assert.equal(await el("html").getAttribute("dir"), mobile ? "ltr" : "rtl");
  await tap(target("exit"));
  await step(10);
  assert(await el("#audit").isVisible());
  await tap("#options button:nth-child(2)");
  assert.equal(await el("#shields").getAttribute("data-n"), "3");
  assert.equal(await page.evaluate(() => victories), 1, "victory repeated");
  assert.deepEqual(errors, []);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-dev-shm-usage"],
  });
  try {
    await Promise.all([play(browser, false), play(browser, true)]);
    console.log(
      "Passed keyboard, mouse and touch controls, holds and two complete missions."
    );
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 800));
  process.exitCode = 1;
});
