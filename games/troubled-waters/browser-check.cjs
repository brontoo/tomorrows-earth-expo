const { chromium } = require("playwright"),
  fs = require("fs"),
  http = require("http"),
  assert = require("assert");
const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.end(fs.readFileSync("index.html"));
});
server.listen(0, "127.0.0.1");
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--enable-unsafe-swiftshader", "--disable-dev-shm-usage"],
  });
  const mobile = !!process.argv[2],
    prefix = mobile ? "finalAr" : "finalEn";
  let p = await b.newPage({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1180, height: 700 },
    hasTouch: mobile,
  });
  p.setDefaultTimeout(240000);
  let errs = [];
  p.on("pageerror", (e) => {
    console.log("pageerror", e.message);
    errs.push(e.message);
  });
  p.on("console", (e) => {
    if (e.type() === "error") {
      errs.push(e.text());
      console.log(e.text().slice(0, 300));
    }
  });
  const loc = (a) => p.locator('[data-do="' + a + '"]:visible').first();
  async function click(a) {
    console.log(a, new Date().toISOString().slice(11, 19));
    await loc(a).click();
  }
  async function shot(a) {
    await p.screenshot({ path: prefix + a + ".jpg", quality: 89 });
  }
  try {
    await p.goto("http://127.0.0.1:" + server.address().port);
    if (mobile) await click("lang");
    await shot("home");
    await click("help");
    await click("close");
    await click("play");
    await loc("guide").waitFor();
    if (mobile) {
      let box = await p.locator("[data-key=w]").boundingBox();
      await p.touchscreen.tap(box.x + 10, box.y + 10);
    }
    await shot("start");
    await click("view");
    await p.waitForTimeout(4500);
    await shot("portrait");
    await click("focus");
    await click("spin");
    await p.mouse.move(180, 260);
    await p.mouse.down();
    await p.mouse.move(mobile ? 341 : 530, 250, { steps: 3 });
    await p.mouse.up();
    await p.waitForTimeout(1400);
    await shot("orbit");
    async function study(button, name) {
      await click(button);
      await p
        .locator('[data-do="' + button + '"][aria-pressed="true"]')
        .waitFor();
      await p.waitForTimeout(930);
      await shot(name);
    }
    await study("heron", "bird");
    await study("below", "channel");
    await click("focus");
    await study("kayak", "portrait2");
    await click("returnView");
    await p.waitForTimeout(1200);
    await p.keyboard.press("v");
    await loc("focus").waitFor();
    await p.keyboard.press("Escape");
    await loc("guide").waitFor();
    if (!mobile) {
      await p.keyboard.down("w");
      await p.waitForTimeout(900);
      await p.keyboard.up("w");
      await click("pause");
      await click("restart");
    }
    for (const [i, steps] of [
      [1],
      [1, 0, 1],
      [0],
      [0, 2],
      [1],
      [0, 2],
      [0, 1],
      [1, 2],
    ].entries()) {
      if (!(await loc("interact").count())) await click("guide");
      await click("interact");
      if (i === 3) await click("rescue");
      await shot("field" + i);
      for (const [k, pin] of steps.entries()) {
        if (i === 1 && k === 2) {
          await loc("crank").waitFor();
          await shot("wrench");
          if (mobile) {
            for (let turn = 0; turn < 4; turn++)
              await p.locator("#handle").tap();
          } else {
            const handle = await p.locator("#handle").boundingBox();
            const end = await p.locator('[data-arc="1"]').boundingBox();
            await p.mouse.move(handle.x + 24, handle.y + 24);
            await p.mouse.down();
            await p.mouse.move(end.x + 9, end.y + 12, { steps: 12 });
            await p.mouse.up();
          }
        }
        await p.locator('#pins [data-pin="' + pin + '"]').click();
      }
      if (i === 1) await click("verifyFlow");
      await click("sail");
    }
    for (let j = 0; j < 2; j++) {
      await click("guide");
      await loc("sample").waitFor();
      await shot("near" + j);
      if (j) {
        await click("view");
        await study("below", "plume");
        await click("returnView");
      }
      await click("sample");
      await click("test");
      await loc("logged").waitFor();
      await shot("meter" + j);
      await click("logged");
      if (!j) {
        await click("journal");
        await shot("journal");
        await click("close");
      }
    }
    await click("unsafe");
    await shot("quiz");
    await click("inspect");
    await loc("solve").waitFor();
    await shot("source");
    await click("plug");
    await click("solve");
    await click("revisit");
    await p.waitForTimeout(3000);
    await shot("after");
    await click("view");
    await study("below", "recovered");
    await click("returnView");
    await click("sample");
    await click("test");
    await click("logged");
    await loc("free").waitFor();
    await shot("end");
    console.log((await p.locator("article").innerText()).slice(0, 350));
    assert.match(await p.locator("article").innerText(), /6 NTU/);
    await click("free");
    await click("pause");
    await click("home");
    await loc("play").waitFor();
    assert.equal(errs.length, 0);
  } catch (e) {
    await shot("error");
    throw e;
  } finally {
    await b.close();
    server.close();
  }
})();
