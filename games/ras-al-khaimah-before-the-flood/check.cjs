const { chromium } = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = process.env.GAME_URL,
  flat = !process.env.WEBGL;
(async () => {
  const b = await chromium.launch({
    args: [flat ? "--disable-webgl" : "--enable-unsafe-swiftshader"],
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const p = await b.newPage({
      offline: !url,
      hasTouch: true,
      viewport: { width: 1440, height: 810 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 160)));
    p.on("requestfailed", r => {
      const reason = r.failure()?.errorText;
      // Chromium cancels earlier range reads when seeking, pausing preloading or leaving the page.
      if (
        r.resourceType() === "media" &&
        /\/(wadi|surge)\.mp4$/.test(r.url()) &&
        reason === "net::ERR_ABORTED" &&
        r.headers().range
      )
        return;
      errors.push(reason + " " + r.url().slice(0, 90));
    });
    p.on("response", r => {
      if (r.status() >= 400)
        errors.push(r.status() + " " + r.url().slice(0, 90));
    });
    if (url) await p.goto(url + "?from=book");
    else
      await p.setContent(
        fs.readFileSync(process.argv[2] || "Before-the-Flood.html", "utf8")
      );
    await p.evaluate(() => document.fonts.ready);
    const tap = async (...ids) => {
      for (const id of ids) await p.tap("#" + id);
    };
    const ready = async () =>
      p.waitForFunction(
        () => film.readyState >= 2 && !film.paused && film.currentTime > 0.2
      );
    const check = async id => {
      assert(await p.isVisible("#" + id), id);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1
        )
      );
    };
    await check("menu");
    await p.evaluate(() => {
      film.addEventListener("error", () =>
        console.error("Video decode error", film.error?.message)
      );
    });
    await tap("kit", "tab1", "tab2", "tab3", "lang");
    assert.match(await p.innerText("#itemName"), /إنذار/);
    await tap("home", "lang", "sound", "quick");
    await ready();
    assert(await p.evaluate(() => film.muted));
    await tap("play", "speed");
    assert(await p.evaluate(() => film.paused && film.playbackRate === 0.5));
    await p.locator("#seek").fill("13");
    await p.waitForFunction(() => !film.seeking);
    assert(Math.abs((await p.evaluate(() => film.currentTime)) - 13) < 0.3);
    await tap("speed", "sound", "lang", "skip", "again");
    assert(!(await p.evaluate(() => film.muted)));
    await check("guided");
    await p.waitForSelector("#loading", { state: "hidden" });
    assert.equal(
      await p.getAttribute("#flycam", "data-mode"),
      flat ? "map" : "3d"
    );
    await tap("manual", "up");
    await p.waitForFunction(
      () => parseInt(document.querySelector("#height").textContent) >= 36
    );
    await tap("down");
    const before = await p.innerText("#targetDist");
    await p.keyboard.down("ArrowUp");
    await p.waitForTimeout(flat ? 500 : 1300);
    await p.keyboard.up("ArrowUp");
    await p.waitForFunction(
      v => document.querySelector("#targetDist").textContent !== v,
      before
    );
    await tap("help", "resume");
    const joystick = await p.locator("#stick").boundingBox();
    await p.mouse.move(
      joystick.x + joystick.width / 2,
      joystick.y + joystick.height / 2
    );
    await p.mouse.down();
    await p.mouse.move(
      joystick.x + joystick.width,
      joystick.y + joystick.height / 2
    );
    assert(
      (await p.locator("#stick i").getAttribute("style")).includes("translate")
    );
    await p.mouse.up();
    await tap("home");
    if (url)
      assert.match(
        await p.getAttribute("#exit", "href"),
        /eco-journey.*ras-al-khaimah/
      );
    else assert(!(await p.isVisible("#exit")));
    const snap = async id => {
      if (process.env.SHOTS)
        await p.screenshot({
          path:
            process.env.SHOTS +
            "/" +
            p.viewportSize().width +
            "-" +
            id +
            ".jpg",
          quality: 90,
        });
    };
    const scan = async () => {
      await p.waitForFunction(() =>
        /Scan|افحصي/.test(document.getElementById("operate").textContent)
      );
      await check("operate");
      await tap("operate");
      await p.waitForSelector("#labTitle");
    };
    for (const [width, height] of process.env.SHORT
      ? [
          [390, 844],
          [1280, 720],
        ]
      : [
          [320, 568],
          [390, 844],
          [844, 390],
          [1024, 768],
          [1366, 768],
          [1920, 1080],
        ]) {
      await p.setViewportSize({ width, height });
      if (!(await p.isVisible("#menu"))) await tap("home");
      await tap("start");
      await snap("brief");
      await tap("guided");
      await snap("flying");
      await scan();
      await tap("mm20");
      assert(await p.innerText("#advice"));
      await tap("mm40", "lang");
      assert(await p.innerText("#advice"));
      await snap("gauge");
      await tap("mm30", "nextSite");
      await scan();
      await tap("stream1", "lang");
      assert(await p.isDisabled("#stream1"));
      await tap("stream2", "stream0");
      await snap("flow");
      if (width === 390) {
        await p.keyboard.press("Escape");
        await scan();
        await check("nextSite");
      }
      await tap("nextSite");
      await scan();
      await tap("zoom");
      await p.locator("#feed").tap({ position: { x: 10, y: 10 } });
      assert(await p.innerText("#advice"));
      await tap("tents", "lang", "delay");
      assert(await p.innerText("#advice"));
      await snap("warning");
      if (width === 390) {
        await p.keyboard.press("Escape");
        await scan();
      }
      await check("alertCamp");
      await tap("alertCamp");
      await check("rescue");
      await snap("camp");
      await tap("pin0", "order2");
      assert(await p.isVisible("#guidance.correction"));
      await tap("pin1");
      await p.waitForFunction(
        () => window.current.currentTime > 0.15 && !window.current.paused
      );
      await tap("hold", "lang");
      assert(await p.evaluate(() => window.current.paused));
      await tap("sound");
      assert(await p.evaluate(() => window.current.muted));
      await tap("sound", "hold", "advance");
      await check("order0");
      await tap("pin1", "order2");
      assert(await p.isVisible("#guidance.correction"));
      await snap("junction");
      await tap("order0", "advance");
      await check("person2");
      assert(!(await p.isVisible("#transmit")));
      await snap("terrace");
      await tap("person0", "person2", "lang");
      assert(await p.isDisabled("#person0"));
      await tap("person1");
      assert(!(await p.isVisible("#transmit")));
      await tap("person3");
      await check("transmit");
      await tap("transmit");
      await check("planning");
      await snap("original");
      await tap("placeCamp", "plot2", "toGate", "tryStorm");
      await check("editGate");
      assert.equal(await p.locator("#desk .lost").count(), 3);
      assert(!(await p.isVisible("#sendPlan")));
      await tap("editPlan", "spot1", "toGate");
      await p.locator("#trigger").fill("9");
      await tap("tryStorm");
      assert.equal(await p.locator("#desk .lost").count(), 2);
      await tap("editGate", "lang");
      assert.equal(await p.inputValue("#trigger"), "9");
      const graph = await p.locator(".stormGraph").boundingBox();
      await p.touchscreen.tap(
        graph.x + graph.width * 0.5,
        graph.y + graph.height * 0.4
      );
      assert.equal(await p.inputValue("#trigger"), "6");
      await tap("lang");
      assert.equal(await p.inputValue("#trigger"), "6");
      await snap("basin");
      await tap("tryStorm", "beforeTest");
      assert.equal(await p.locator("#desk .lost").count(), 3);
      await tap("afterTest");
      assert.equal(await p.locator("#desk .kept").count(), 3);
      await snap("plan");
      await tap("sendPlan");
      await check("end");
      assert.equal(await p.locator("#score .won").count(), 1);
      await snap("report");
      assert.match(await p.innerText("#lesson"), /10.+6/);
      assert.match(await p.innerText("#status"), /أُرسل|warning sent/i);
      console.log("PASS", width, height, await p.getAttribute("html", "lang"));
    }
    await tap("review");
    await ready();
    await p.evaluate(() => {
      film.currentTime = 17.8;
    });
    await p.waitForSelector("#review", { timeout: 5200 });
    await tap("repeatRescue");
    await check("pin0");
    assert(!(await p.isVisible("#transmit")));
    await tap("order1", "advance", "order0", "advance");
    assert(!(await p.isDisabled("#person0")));
    await tap("home", "rescueNow");
    await check("order1");
    await tap("home", "planNow", "placeCamp");
    assert.equal(await p.getAttribute("#spot0", "aria-pressed"), "true");
    await tap("toGate");
    assert.equal(await p.inputValue("#trigger"), "3");
    await p.locator("#trigger").fill("5");
    await tap("tryStorm");
    assert.equal(await p.locator("#desk .lost").count(), 1);
    await tap("editPlan", "plot1", "toGate", "tryStorm", "sendPlan");
    assert.doesNotMatch(await p.innerText("#status"), /أُرسل|warning sent/i);
    assert(await p.isVisible("#practice"));
    assert(!(await p.isVisible("#award")));
    await tap("retryPlan", "home", "quick");
    await ready();
    await p.keyboard.press("Escape");
    await check("menu");
    assert(await p.evaluate(() => film.paused && !film.error));
    if (url) {
      await p.goto(new URL("/games/uae-eco-missions/index.html", url).href);
      await p.locator('a[href*="ras-al-khaimah"]').click();
      await check("start");
      await tap("exit");
      await p.waitForURL("**/games/uae-eco-missions/index.html");
    }
    assert.deepEqual(
      errors.filter(x => !x.includes("https://fonts.")),
      []
    );
    console.log(
      "PASS flight, equipment, warning, route choices, roll call, flood planning, retry, replay, language, video and sound controls"
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 700));
  process.exitCode = 1;
});
