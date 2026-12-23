const { chromium } = require("playwright");
const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  http = require("node:http");
const server = http.createServer((req, res) => {
  if (req.url === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }
  res.setHeader("Content-Type", "text/html");
  res.end(fs.readFileSync("index.html"));
});
server.listen(0, "127.0.0.1");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--disable-dev-shm-usage"],
  });
  try {
    for (const mobile of [false, true]) {
      const page = await b.newPage({
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1224, height: 732 },
        hasTouch: mobile,
      });
      page.setDefaultTimeout(90000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error")
          errors.push(
            m.location().url.slice(0, 128) + " " + m.text().slice(-350),
          );
      });
      await page.addInitScript(() => {
        window.audioSources = [];
        const original = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (this.loop && this.buffer.duration >= 23) {
            window.audioSources.push({
              duration: this.buffer.duration,
              at: args[0],
              loopStart: this.loopStart,
              loopEnd: this.loopEnd,
              channels: this.buffer.numberOfChannels,
            });
            window.ctx = this.context;
          }
          return original.apply(this, args);
        };
      });
      const url = "http://127.0.0.1:" + server.address().port;
      await page.goto(url);
      await page.context().setOffline(true);
      const loc = (k) => page.locator('[data-do="' + k + '"]:visible').last();
      const tap = async (k) => {
        console.log("input", k);
        if (mobile) await loc(k).tap();
        else await loc(k).click();
      };
      const saved = () =>
        page.evaluate(() =>
          JSON.parse(localStorage.getItem("troubled-waters.mix.v1")),
        );
      if (mobile) await tap("lang");
      await tap("sound");
      await page.waitForFunction(
        () => audioSources.length === 1 && ctx.state === "running",
      );
      const started = await page.evaluate(() => audioSources);
      console.log(mobile ? "Arabic" : "English", started);
      assert.equal(started.length, 1);
      const [track] = started;
      assert.ok(Math.abs(track.duration - 172) < 0.2);
      assert.equal(track.channels, 2);
      assert.equal(track.loopStart, 12);
      assert.equal(track.loopEnd, track.duration);
      assert.equal(
        await page.locator(".track strong").innerText(),
        mobile ? "مغامرة في الأدغال" : "Jungle Adventure",
      );
      await page.screenshot({
        path: mobile ? "ar-mixer.jpg" : "en-mixer.jpg",
        quality: 92,
      });
      const fits = await page.evaluate(() => {
        const d = document.querySelector("dialog");
        return (
          d.scrollWidth <= d.clientWidth + 1 &&
          d.scrollHeight <= d.clientHeight + 1
        );
      });
      assert(fits);
      await page.locator("#mix-music").press("Home");
      assert.deepEqual(await saved(), { music: 0, effects: 74, muted: false });
      await page.locator("#mix-effects").press("End");
      assert.equal((await saved()).effects, 100);
      await page.locator("#mix-music").press("End");
      await tap("muteAll");
      assert((await saved()).muted);
      await tap("mixDone");
      await page.keyboard.press("m");
      assert.equal((await saved()).muted, false);
      await tap("sound");
      await page.keyboard.press("Escape");
      await page.waitForFunction(() => !document.querySelector("#modal").open);
      assert.equal(await page.evaluate(() => audioSources.length), 1);
      if (!mobile && !process.argv.includes("--menus")) {
        await tap("play");
        await loc("guide").waitFor();
        await tap("pause");
        await tap("sound");
        await page.locator("#mix-music").press("Home");
        await tap("mixDone");
        await tap("close");
        await loc("guide").waitFor();
        assert.equal(await page.evaluate(() => audioSources.length), 1);
        assert.equal((await saved()).music, 0);
        console.log("In-game pause and resume passed");
      }
      await page.context().setOffline(false);
      await page.reload();
      await tap("sound");
      assert.equal(await page.locator("#mix-effects").inputValue(), "100");
      assert.equal(
        await page.locator("#mix-music").inputValue(),
        !mobile && !process.argv.includes("--menus") ? "0" : "100",
      );
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await b.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
