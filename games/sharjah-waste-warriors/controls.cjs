const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
async function run(
  browser,
  width,
  height,
  ar,
  practice,
  misses = [],
  retryCheck = false
) {
  const { materials, order, box, stampKey } = await import("./model.js");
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
  const panel = type => visible('dialog[open][data-type="' + type + '"]');
  const stored = () => p.evaluate(k => localStorage.getItem(k), stampKey);
  const score = () => el("#score").innerText();
  const num = n => (ar ? n.toLocaleString("ar-EG") : String(n));
  assert((await score()).includes(num(0)));
  for (const [n, id] of order.entries()) {
    const b = materials[id][0];
    const label = await el("#now").innerText();
    assert(label.includes(materials[id][1 + Number(ar)]), label);
    if (!n || id === box) {
      await tap(n ? "#scan" : "#grab");
      await tick(1);
      assert(await panel("report"));
      t = await time();
      await tick(6);
      assert.equal(await time(), t);
      if (n) await shot("lid");
      await tap(action(0));
    }
    if (misses.includes(n) || (practice && n === 7)) {
      for (
        let attempt = 0;
        attempt < (practice && misses.includes(n) ? 2 : 1);
        attempt++
      ) {
        await go((b + 1) % 6);
        assert(await panel("feedback"), "no feedback " + width + " " + n);
        if (n === 7 || n === 8) await shot("blocked");
        await tap(action(0));
      }
    }
    if (!misses.includes(n)) {
      if (!n) {
        const src = await center("#grab"),
          dest = await center(bin(b));
        await down(src);
        if (touch) await finger("touchMove", dest);
        else await p.mouse.move(...dest, { steps: 5 });
        await tick(0.1);
        await up();
      } else await go(b);
    }
    await tick(1.8);
    if (n < 8)
      assert(
        await el("#grab").isEnabled(),
        "stuck " + width + " " + n + " " + errors.join()
      );
  }
  await shot("summary");
  assert(await panel("summary"));
  assert.equal(await stored(), null);
  const count = 9 - misses.length;
  const old = await score();
  assert(old.includes(num(count) + "/" + num(9)), old);
  const pass = count >= 7 && !misses.some(n => n >= 7);
  if (!pass && !ar) {
    const text = await el("#inside").innerText();
    if (count === 6)
      assert(text.includes("You sorted 6/9. You needed one more."), text);
    if (misses.includes(8))
      assert(text.includes("The phone still needs to go to Isolate."), text);
  }
  if (pass || practice) {
    await tap(action(0));
    if (misses.includes(0)) {
      await shot("recover");
      await tap('[data-route="3"]');
      await tap('[data-route="0"]');
    }
    assert.equal(await score(), old);
    await shot("batch");
    await tick(110);
    if (retryCheck) {
      await tap('[data-pick="0"]');
      assert(await visible(".keep"));
    }
    await tap('[data-pick="16"]');
    for (let step = 0; step < 3; step++) {
      assert.equal(await stored(), null);
      await tap("#operate");
      await tick(1.1);
      await shot("machine" + step);
      if (step === 0) {
        await tap("#pause");
        await tick(60);
        await tap(action(0));
        assert(await el("#operate").isDisabled());
      }
      await tick(3);
    }
    await shot("result");
    assert(await panel("won"), "no win " + width + " " + errors.join());
    assert.equal(
      await stored(),
      practice ? null : count === 9 && !retryCheck ? "3" : "2"
    );
    assert.equal(await visible("#stars"), !practice);
  }
  await tap(action(0));
  await tick(1.3);
  assert((await score()).includes(num(0) + "/" + num(9)));
  assert((await el("#safe").innerText()).includes(num(0) + "/" + num(2)));
  assert.equal(await el("#speed").getAttribute("aria-pressed"), "false");
  await tick(107);
  if (!practice) {
    assert(await panel("expired"));
    await shot("timeout");
    await tap(action(0));
  } else assert(await el("#grab").isEnabled());
  assert.deepEqual(errors, []);
  console.log(
    "OK",
    width,
    height,
    ar ? "AR" : "EN",
    practice ? "practice" : "timed",
    count,
    pass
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
        [1920, 1080, false, false],
        [390, 844, true, false, [0, 1], true],
        [844, 390, false, true, [0, 1, 2], true],
      ],
      [
        [320, 568, false, false, [1, 2, 4]],
        [568, 320, true, false, [8]],
        [768, 1024, true, true],
      ],
      [
        [1366, 768, false, false, [8]],
        [375, 667, false, false, [], true],
        [640, 360, true, true, [0, 1, 2]],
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
