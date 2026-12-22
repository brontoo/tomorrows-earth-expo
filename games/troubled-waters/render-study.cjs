const fs = require("fs"),
  utf = (f) => fs.readFileSync(f, "utf8"),
  base = (f) => fs.readFileSync(f).toString("base64");
const scene = process.argv[2] || "sheet";
if (!["sheet", "motion", "gear", "sequence"].includes(scene))
  throw new Error("Expected sheet, gear, motion or sequence");
const appended = utf("main.js") + "\n" + utf("review/" + scene + ".js");
const js = require("esbuild").buildSync({
  stdin: { contents: appended, resolveDir: process.cwd() },
  bundle: true,
  loader: { ".mp3": "base64" },
  format: "iife",
  target: "es2020",
  write: false,
  minify: true,
  legalComments: "none",
}).outputFiles[0].text;
let fonts = [
  "DM Sans:400:1",
  "DM Sans:700:4",
  "Fraunces:500:5",
  "Noto Sans Arabic:400:6",
  "Noto Sans Arabic:700:8",
]
  .map((row) => {
    let [f, w, n] = row.split(":");
    return (
      "@font-face{font-family:'" +
      f +
      "';font-weight:" +
      w +
      ";src:url(data:font/ttf;base64," +
      base("assets/" + n + ".ttf") +
      ")}"
    );
  })
  .join("");
let file = utf("shell.html")
  .replace("NOURAMAP", () => base("assets/noura.png"))
  .replace("CROWNS", () => base("assets/crowns.png"))
  .replace("/*FONTS*/", () => fonts)
  .replace("ARRIVAL", () => base("assets/arrival.png"))
  .replace("/*GAME*/", () => js.replace(/<\/script/gi, "<\\/script"))
  .replace(
    "</html>",
    () =>
      "<!--\n" +
      [
        "assets/dmsans.txt",
        "assets/fraunces.txt",
        "assets/notosansarabic.txt",
        "node_modules/three/LICENSE",
      ]
        .map(utf)
        .join("\n") +
      "\n--></html>",
  );

const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--enable-unsafe-swiftshader", "--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1024, height: 576 },
    });
    page.on("pageerror", (err) => console.error(err));
    page.on("console", (e) => {
      if (e.type() === "error") console.error(e.text().slice(-1200));
    });
    await page.setContent(file);
    await page.evaluate(() => window.ready);
    const save = (name, data) =>
      fs.writeFileSync(name, Buffer.from(data.split(",")[1], "base64"));
    if (scene === "sequence") {
      fs.mkdirSync("sequence", { recursive: true });
      const checks = [0, 50, 252, 359, 504, 611, 721, 790, 863, 363, 493, 677];
      for (let i of process.argv[3] === "check"
        ? checks
        : Array.from({ length: 864 }, (_, j) => j)) {
        let out = "sequence/" + String(i).padStart(4, "0") + ".jpg";
        if (i >= 72 && i < 252) {
          fs.copyFileSync(
            "frames/" + String(i - 72).padStart(4, "0") + ".jpg",
            out,
          );
          continue;
        }
        if (process.argv[3] === "update" && fs.existsSync(out) && i < 720)
          continue;
        save(out, await page.evaluate((i) => window.movie(i), i));
        if (i % 24 === 0 || process.argv[3] === "check")
          console.log(i, new Date().toISOString());
      }
    } else if (scene === "gear")
      save("Kayak-and-Paddle.jpg", await page.evaluate(() => window.shot()));
    else if (scene === "sheet")
      save("Noura-Model-Sheet.jpg", await page.evaluate(() => window.shot()));
    else {
      fs.mkdirSync("frames", { recursive: true });
      for (let i = 0; i < 180; i++) {
        const data = await page.evaluate((j) => window.movie(j), i);
        save("frames/" + String(i).padStart(4, "0") + ".jpg", data);
        if (i % 12 === 0) console.log("Frame", i, "of 180");
      }
    }
  } finally {
    await browser.close();
  }
})();
