const fs = require("node:fs"),
  { chromium } = require("playwright");
process.chdir(__dirname);
const script = require("esbuild").buildSync({
  entryPoints: ["expedition.js"],
  write: false,
  globalName: "rig",
  bundle: true,
}).outputFiles[0].text;
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage();
    p.on("pageerror", e => console.log(e.message));
    await p.addScriptTag({ content: script });
    await p.evaluate(() => {
      window.sheet = document.createElement("canvas");
      sheet.width = 24 * 96;
      sheet.height = 20 * 144;
      window.c = sheet.getContext("2d");
      c.imageSmoothingQuality = "high";
    });
    const preview = process.argv[2];
    if (preview) {
      const jpg = await p.evaluate(() => {
        sheet.width = 768;
        sheet.height = 288 * 5;
        c.fillStyle = "#b0a28a";
        c.fillRect(0, 0, sheet.width, sheet.height);
        [0, 55, 136, 237, 450].forEach((n, i) =>
          c.drawImage(rig.render(n), 0, i * 288)
        );
        return sheet.toDataURL("image/jpeg", 0.95).split(",")[1];
      });
      fs.writeFileSync(preview, Buffer.from(jpg, "base64"));
      return;
    }
    for (let k = 0; k < 4; k++) {
      const data = await p.evaluate(k => {
        c.clearRect(0, 0, sheet.width, sheet.height);
        for (let n = 0; n < 120 && 120 * k + n <= 450; n++) {
          const frame = rig.render(120 * k + n);
          c.drawImage(frame, (n % 6) * 384, Math.floor(n / 6) * 144, 384, 144);
        }
        return sheet.toDataURL("image/webp", 0.91).split(",")[1];
      }, k);
      fs.writeFileSync(
        "../art/climb" + k + ".webp",
        Buffer.from(data, "base64")
      );
      console.log("rendered", k);
    }
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
