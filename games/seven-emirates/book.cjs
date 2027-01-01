const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 880 } }),
      errors = [];
    p.on("pageerror", e => {
      console.log("error", e.message.slice(0, 160));
      errors.push(e.message);
    });
    const shot = async name => {
      if (process.env.CAPTURE) {
        await p.waitForTimeout(850);
        await p.screenshot({
          path: process.env.CAPTURE + name + ".jpg",
          quality: 90,
        });
      }
    };
    const url = process.env.BOOK_URL || "http://127.0.0.1:8237/eco-journey?heritage=1";
    p.setDefaultTimeout(11500);
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await p.waitForSelector(".reader-start:enabled");
    await shot("cover");
    await p.click(".reader-start");
    await p.waitForSelector(".page-compass");
    const names = [
      "Abu Dhabi",
      "Dubai",
      "Sharjah",
      "Ajman",
      "Umm Al Quwain",
      "Ras Al Khaimah",
      "Fujairah",
    ];
    const titles = [
      "Troubled Waters",
      "Power Under Pressure",
      "Waste Warriors",
      "The Hidden World",
      "The Pearl Diver’s Secret",
      "Before the Flood",
      "Fujairah 2050",
    ];
    const a = p.frameLocator(".atlas-journey iframe");
    for (let i = 0; i < 7; i++) {
      if (i === 2) await p.setViewportSize({ width: 390, height: 844 });
      if (i === 4) await p.setViewportSize({ width: 1280, height: 740 });
      if (i === 6) await p.setViewportSize({ width: 320, height: 660 });
      if (i === 2) await p.emulateMedia({ reducedMotion: "reduce" });
      if (i) await p.locator(".book-compact-chapters button").nth(i).click();
      await p
        .getByRole("button", {
          name: "Explore " + names[i] + " on the UAE map",
        })
        .waitFor();
      await shot("page" + i);
      await p.click(".page-compass");
      await p.waitForSelector(".atlas-journey.ready");
      assert.equal(await a.locator("#missionTitle").textContent(), titles[i]);
      if (!i || i === 2 || i === 6) await shot("atlas" + i);
      if (i === 2 || i === 6) {
        const bounds = await a.locator("#play").boundingBox();
        assert(bounds.y + bounds.height <= p.viewportSize().height);
      }
      await a.locator("#play").click();
      await a
        .locator("#curtain[hidden]")
        .waitFor({ state: "attached", timeout: 26000 });
      console.log(
        names[i],
        await a.locator("#screen iframe").getAttribute("src")
      );
      if (!i) {
        await shot("game0");
        await a.locator("#screen iframe").evaluate(f => {
          const d = f.contentDocument;
          const b = d.createElement("button");
          b.dataset.do = "free";
          d.body.appendChild(b);
        });
      }
      await a.locator("#back").click();
      if (!i) {
        await a.locator("#continueTrip").click();
      }
      await a.locator("#bookReturn").click();
      await p.waitForSelector(".atlas-journey", { state: "detached" });
      if (!i) await p.waitForSelector(".page-compass.stamped");
      assert.equal(await p.locator(".reader-copy h1").innerText(), names[i]);
    }
    await p.click(".reader-map");
    await a.locator("#prev").click();
    await a.locator("#bookReturn").click();
    await p
      .getByRole("button", { name: "Explore Ras Al Khaimah on the UAE map" })
      .waitFor();
    await p.click('[aria-controls="reader-tools"]');
    await p.waitForSelector("input[type=range]");
    await p.keyboard.press("Escape");
    assert.deepEqual(errors, []);
    console.log("PASS");
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 600));
  process.exit(1);
});
