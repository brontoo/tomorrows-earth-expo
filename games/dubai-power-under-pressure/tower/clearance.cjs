const fs = require("fs"),
  { chromium } = require("playwright"),
  assert = require("node:assert/strict");

async function play(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: width < 800,
  });

  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.addInitScript(() => {
    let now = 0,
      cb;
    window.requestAnimationFrame = f => (cb = f);
    window.step = dt => cb((now += 1000 * dt));
    // Read the actual sprite position, ignoring its inverted reflection.
    const draw = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (img, ...args) {
      if (
        this.canvas.id === "scene" &&
        args.length === 8 &&
        args[2] === 160 &&
        args[3] === 224
      ) {
        const { e, f, d } = this.getTransform();
        if (d > 0) window.player = { x: e, y: f };
      }
      return draw.call(this, img, ...args);
    };
    window.check = () => {
      const tower = document.getElementById("scene").getBoundingClientRect();
      const r = tower.width / 1536;
      const { x, y } = window.player;
      // Bounds around her head, torso and feet in cutaway coordinates.
      const p = {
        left: tower.left + (x - 38) * r,
        right: tower.left + (x + 38) * r,
        top: tower.top + (y - 150) * r,
        bottom: tower.top + (y + 3) * r,
      };
      for (const el of document.querySelectorAll(".coin,.tag,.gain,.floorNo")) {
        const rect = el.getBoundingClientRect();
        if (!rect.width) continue;
        if (
          rect.left < p.right &&
          rect.right > p.left &&
          rect.bottom > p.top &&
          rect.top < p.bottom
        )
          throw Error(
            "Occlusion " +
              (el.parentNode.dataset.id || el.className) +
              " " +
              JSON.stringify({ x, y, p, rect: rect.toJSON() })
          );
      }
      return { x, y };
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
    () => !document.getElementById("start").disabled,
    undefined,
    { polling: 50, timeout: 25000 }
  );
  await page.evaluate(ar => {
    if (ar) document.getElementById("language").click();
    document.getElementById("start").click();
    step(0.01);
  }, width < 800);
  const result = await page.evaluate(() => {
    let samples = 0;
    const advance = t => {
      for (let i = 0; i < Math.round(12 * t); i++) {
        step(1 / 12);
        check();
        samples++;
      }
    };
    const key = (key, type = "keydown") =>
      window.dispatchEvent(new KeyboardEvent(type, { key }));
    function press(k) {
      key(k);
      key(k, "keyup");
    }
    document.querySelector("#guide").click();
    advance(4);
    for (let f = 0; f < 3; f++) {
      press("f");
      key("ArrowLeft");
      advance(10);
      key("ArrowLeft", "keyup");
      if (player.x > 128) throw Error("left " + JSON.stringify(player));
      key("ArrowRight");
      advance(10);
      key("ArrowRight", "keyup");
      if (player.x < 1279) throw Error("right");
      if (f < 2) {
        press("w");
        advance(5);
      }
    }
    press("s");
    advance(5);
    press("s");
    advance(5);
    return {
      samples,
      floor: document.querySelector(".floorNo.on").textContent,
    };
  });
  assert.equal(result.floor, "01");
  console.log(width, height, result);
  await page.evaluate(() => {
    document.getElementById("pause").click();
    document.getElementById("again").click();
    step(0.01);
  });
  await page.keyboard.press("w");
  await page.evaluate(() => {
    for (let i = 0; i < 100; i++) step(0.079);
  });
  await page.keyboard.down("ArrowLeft");
  const contact = await page.evaluate(() => {
    for (let i = 0; i < 200; i++) {
      step(1 / 60);
      const p = check();
      if (p.x <= 985) return p;
    }
    throw Error("no crossing");
  });
  assert(Math.abs(contact.x - 984) < 4);
  if (process.env.SHOTS)
    await page.screenshot({
      path: process.env.SHOTS + "/cross" + width + ".jpg",
      quality: 97,
    });
  assert.deepEqual(errors, []);
  await page.close();
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-dev-shm-usage"],
  });
  try {
    for (const [w, h] of [
      [1440, 900],
      [390, 844],
      [844, 390],
      [320, 568],
    ])
      await play(b, w, h);
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 1200));
  process.exitCode = 1;
});
