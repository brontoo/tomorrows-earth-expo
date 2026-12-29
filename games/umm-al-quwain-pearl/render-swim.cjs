const { chromium } = require("playwright"),
  fs = require("fs");
process.chdir(__dirname);
const script = require("esbuild").buildSync({
  entryPoints: ["swimmer.js"],
  write: false,
  bundle: true,
  globalName: "rig",
}).outputFiles[0].text;
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage();
    await p.addScriptTag({ content: script });
    const { sheet, points } = await p.evaluate(() => {
      const c = document.createElement("canvas"),
        s = rig.swimmer(c),
        sheet = document.createElement("canvas");
      // Eight columns stay within 4096 px while preserving small face details.
      s.resize(512);
      const W = c.width,
        H = c.height;
      sheet.width = W * 8;
      sheet.height = H * 6;
      const ctx = sheet.getContext("2d"),
        points = [];
      for (let i = 0; i < 48; i++) {
        points.push(
          s
            .draw(
              i / 24,
              i < 32 ? ((i % 16) * Math.PI) / 8 : 1.3,
              i < 16 ? 1 : i < 32 ? 0.14 : 0.5,
              i < 32 ? -0.42 : -0.42 - ((i - 32) * (Math.PI - 0.84)) / 15,
              0
            )
            .map(pair => pair.map(n => Number(n.toFixed(4))))
        );
        ctx.drawImage(c, (i % 8) * W, Math.floor(i / 8) * H);
      }
      return { sheet: sheet.toDataURL("image/png").split(",")[1], points };
    });
    fs.writeFileSync("art/swim.png", Buffer.from(sheet, "base64"));
    fs.writeFileSync("anchors.json", JSON.stringify(points));
  } finally {
    await b.close();
  }
})();
