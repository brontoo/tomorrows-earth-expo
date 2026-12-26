const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
async function run(browser, width, height, ar, practice) {
  const { materials, checks, answers, streams, products, stampKey } =
    await import("./model.js");
  const touch = width < 1000,
    errors = [];
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
  });
  p.on("pageerror", e => errors.push(e.message.slice(0, 200)));
  await p.addInitScript(() => {
    let frame,
      now = 100;
    window.requestAnimationFrame = f => (frame = f);
    window.tick = n => {
      for (let i = 0; i < Math.ceil(n * 10); i++) frame((now += 100));
    };
  });
  const tick = n => p.evaluate(n => tick(n), n);
  if (!process.env.GAME_URL)
    await p.route("http://localhost:8811/", r =>
      r.fulfill({
        body: fs.readFileSync("dist/index.html"),
        contentType: "text/html",
      })
    );
  await p.goto(process.env.GAME_URL || "http://localhost:8811/");
  await p.waitForFunction(
    () => !document.getElementById("start").disabled,
    null,
    { polling: 50 }
  );
  const el = sel => p.locator(sel),
    visible = sel => el(sel).isVisible();
  const center = async sel => {
    const b = await el(sel).boundingBox();
    assert(b, sel + " missing " + width);
    const x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    assert(
      await el(sel).evaluate(
        (e, { x, y }) => e.contains(document.elementFromPoint(x, y)),
        { x, y }
      ),
      sel + " blocked at " + [x, y, width]
    );
    return [x, y];
  };
  const tap = async sel => {
    let xy = await center(sel);
    if (touch) await p.touchscreen.tap(...xy);
    else await p.mouse.click(...xy);
  };
  const shot = async name => {
    if (process.env.SHOTS)
      await p.screenshot({
        path: process.env.SHOTS + "/" + width + name + ".jpg",
        quality: 94,
      });
  };
  const action = n => ".actions button:nth-child(" + (n + 1) + ")";
  const bin = n => ".bin:nth-child(" + (n + 1) + ")";
  const time = () => el("#clock strong").innerText();
  const go = async n => {
    if (touch) await tap(bin(n));
    else await p.keyboard.press(String(n + 1));
  };
  if (ar) await tap("#lang");
  await p.evaluate(() => document.fonts.ready);
  await shot("intro");
  await tap(practice ? "#practice" : "#start");
  await tick(1.2);
  await tap("#sound");
  await tap("#sound");
  await shot("line");
  await tap("#pause");
  let t = await time();
  await tick(30);
  assert.equal(await time(), t);
  await tap(action(0));
  await tap("#speed");
  await tick(0.1);
  const input = await p.context().newCDPSession(p);
  const finger = (type, xy) =>
    input.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: xy ? [{ x: xy[0], y: xy[1] }] : [],
    });
  const down = async xy => {
    if (touch) await finger("touchStart", xy);
    else {
      await p.mouse.move(...xy);
      await p.mouse.down();
    }
  };
  const up = async () => (touch ? finger("touchEnd") : p.mouse.up());
  for (let n = 0; n < 15; n++) {
    const label = await el("#now").innerText();
    const id = materials.findIndex(m => label.includes(m[1 + Number(ar)]));
    assert(id >= 0, label);
    const b = materials[id][0];
    if (n === 0 || checks[id]) {
      await tap(n === 0 ? "#grab" : "#scan");
      await tick(1.1);
      assert(await visible("dialog[open]"), "report missing " + n);
      const paused = await time();
      await tick(5);
      assert.equal(await time(), paused);
      if (id === 12 || id === 11) await shot("check" + id);
      if (touch && id === 5) {
        await tap(action(1 - answers[id]));
        assert(await visible(".hint"));
      }
      await tap(action(answers[id] ?? 0));
      if (touch && id === 5) {
        await go(1);
        assert(await visible("dialog[open]"));
        await tap(action(0));
      }
    }
    if (n === 0) {
      const src = await center("#grab"),
        dest = await center(bin(b));
      await down(src);
      if (touch) await finger("touchMove", dest);
      else await p.mouse.move(...dest, { steps: 5 });
      await tick(0.1);
      await up();
      await tick(0.3);
      await shot("grip");
    } else if (n === 1 && touch) {
      await go((b + 1) % 5);
      await tick(0.9);
      await tap(action(0));
    } else await go(b);
    await tick(1.8);
    if (n !== 14)
      assert(
        await el("#grab").isEnabled(),
        "stuck " +
          [
            n,
            width,
            await el("#inside")
              .innerText()
              .catch(() => ""),
          ]
      );
  }
  await shot("process");
  const prompt = await el("#inside p").innerText();
  const idx = streams.findIndex(m => prompt.includes(m[Number(ar)]));
  assert(idx >= 0, prompt);
  const opts = await el(".actions button").allTextContents();
  const pick = opts.indexOf(products[idx][Number(ar)]);
  assert(pick >= 0, opts);
  await tap(action(pick));
  assert(await visible("#press"));
  const button = await center("#press");
  await down(button);
  await tick(0.7);
  await up();
  const part = await el("#press").innerText();
  await tick(5);
  assert.equal(await el("#press").innerText(), part);
  await shot("hold");
  await down(button);
  await tick(1.6);
  await up();
  await tick(0.2);
  await shot("win");
  assert(await visible("dialog[open]"));
  assert.equal(await el(".medal").innerText(), touch ? "★☆☆" : "★★★");
  const saved = await p.evaluate(key => localStorage.getItem(key), stampKey);
  assert.equal(saved, practice ? null : touch ? "1" : "3");
  await tap(action(0));
  await tick(1.3);
  assert(await el("#grab").isEnabled());
  if (!practice) {
    await tick(108);
    assert(await visible("dialog[open]"));
    await shot("timeout");
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS",
    width,
    ar ? "Arabic" : "English",
    practice ? "practice" : "timed",
    part
  );
  await p.close();
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    for (const group of [
      [
        [1440, 900, false, false],
        [390, 844, true, false],
        [844, 390, false, true],
      ],
      [
        [320, 568, false, false],
        [568, 320, true, true],
        [768, 1024, true, false],
      ],
    ])
      await Promise.all(group.map(args => run(b, ...args)));
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 750));
  process.exitCode = 1;
});
