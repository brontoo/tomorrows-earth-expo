const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.BOOK_URL || "http://127.0.0.1:8237/eco-journey";
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1440, height: 880 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.setDefaultTimeout(15000);
    p.on("pageerror", err => {
      console.log(err.message.slice(0, 120));
      errors.push(err.message);
    });
    await p.goto(base, { waitUntil: "domcontentloaded" });
    const a = p.frameLocator("iframe#main-content");
    const capture = async name => {
      if (process.env.CAPTURE)
        await p.screenshot({
          path: process.env.CAPTURE + name + ".jpg",
          quality: 94,
        });
    };
    await a.locator("#startAtlas").click();
    const ids = [
      "abu-dhabi",
      "dubai",
      "sharjah",
      "ajman",
      "umm-al-quwain",
      "ras-al-khaimah",
      "fujairah",
    ];
    const games = require("fs")
      .readFileSync(__dirname + "/urls", "utf8")
      .trim()
      .split("\n");
    for (let i = 0; i < 7; i++) {
      if (i === 2) await p.setViewportSize({ width: 390, height: 844 });
      if (i === 4) await p.setViewportSize({ width: 1280, height: 720 });
      if (i === 5) await a.locator("#lang").click();
      if (i === 6) await p.setViewportSize({ width: 320, height: 640 });
      await a.locator("#markers button").nth(i).click();
      await a.locator("#paperSeal").waitFor();
      assert(
        (await a.locator("#paperStill").getAttribute("src")).includes(
          ids[i] + "-rest"
        )
      );
      await a.locator("#paperStill").evaluate(img => img.decode());
      await capture("spread" + i);
      await a.locator("#paperSeal").click();
      await a
        .locator("#curtain[hidden]")
        .waitFor({ state: "attached", timeout: 28000 });
      const path = await a.locator("#screen iframe").getAttribute("src");
      assert.equal(new URL(path).pathname, new URL(games[i]).pathname);
      assert.equal(new URL(path).search, i >= 5 ? "?lang=ar" : "");
      if (i === 0) {
        // Simulate the existing completion signal in this isolated browser only.
        await a.locator("#screen iframe").evaluate(f => {
          const d = f.contentDocument;
          const b = d.createElement("button");
          b.dataset.do = "free";
          d.body.appendChild(b);
        });
        await a.locator("#markers button.done").waitFor({ state: "attached" });
      }
      await a.locator("#back").click();
      if (!i) await a.locator("#continueTrip").click();
      assert.equal(
        await a.locator("#markers button").nth(i).getAttribute("aria-pressed"),
        "true"
      );
      assert.equal(await a.locator("#markers button.done").count(), 1);
      console.log("OK", ids[i]);
    }
    await p.setViewportSize({ width: 1360, height: 810 });
    await a.locator("#play").click();
    await p.keyboard.press("Escape");
    await a.locator("#paper").waitFor({ state: "hidden" });
    await a.locator("#heritage").click();
    await p.waitForURL(/heritage=1/);
    await p.locator(".reader-map").waitFor();
    assert.deepEqual(errors, []);
    console.log("Combined flow passed");
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 650));
  process.exitCode = 1;
});
