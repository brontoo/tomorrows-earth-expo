// From tower/ run node bake-staff.cjs after installing phase2 dependencies.
const fs = require("node:fs"),
  { chromium } = require("playwright");
const js = require("../phase2/node_modules/esbuild").buildSync({
  entryPoints: ["staff-model.js"],
  bundle: true,
  write: false,
  format: "iife",
}).outputFiles[0].text;
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ content: js });
    const data = await page.evaluate(() => {
      const sheet = document.createElement("canvas");
      sheet.width = 1600;
      sheet.height = 192 * 16;
      const c = sheet.getContext("2d");
      c.imageSmoothingQuality = "high";
      let frame = 0;
      for (const [kind, mode, n] of [
        ["walk", "walk", 30],
        ["walk", "turn", 10],
        ["desk", "type", 20],
        ["suit", "talk", 20],
        ["rose", "talk", 12],
        ["rose", "cold", 8],
        ["desk", "rise", 24],
        ["desk", "transfer", 36],
      ]) {
        for (let i = 0; i < n; i++, frame++) {
          const gl = window.renderStaff(
            kind,
            mode,
            mode === "turn"
              ? i / (n - 1) / 2
              : mode === "rise"
                ? i / (n - 1)
                : i / n
          );
          c.drawImage(
            gl,
            (frame % 10) * 160,
            Math.floor(frame / 10) * 192,
            160,
            192
          );
        }
      }
      return sheet.toDataURL("image/webp", 0.95).split(",")[1];
    });
    fs.writeFileSync("assets/staff.webp", Buffer.from(data, "base64"));
  } finally {
    await browser.close();
  }
})();
