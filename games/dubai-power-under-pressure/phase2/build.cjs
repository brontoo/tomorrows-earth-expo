const fs = require("node:fs"),
  path = require("node:path"),
  esbuild = require("esbuild");
const get = f => fs.readFileSync(f, "utf8"),
  base = f => fs.readFileSync(f).toString("base64"),
  shared = "../../troubled-waters/assets/";
const bundle = esbuild.buildSync({
  entryPoints: ["main.js"],
  bundle: true,
  write: false,
  minify: true,
  tsconfigRaw: {},
  target: "es2020",
  alias: { three: path.resolve("node_modules/three") },
  legalComments: "none",
  format: "iife",
}).outputFiles[0].text;
const fonts = [1, 4, 6, 8]
  .map(
    i =>
      "@font-face{font-family:'" +
      (i < 6 ? "DM Sans" : "Noto Sans Arabic") +
      "';font-weight:" +
      (i === 1 || i === 6 ? 400 : 700) +
      ";src:url(data:font/ttf;base64," +
      base(shared + i + ".ttf") +
      ")}"
  )
  .join("");
const notices = [
  "assets/mocap.txt",
  shared + "dmsans.txt",
  shared + "notosansarabic.txt",
  "node_modules/three/LICENSE",
]
  .map(get)
  .join("\n");
const html = get("shell.html")
  .replace("/*FONTS*/", () => fonts)
  .replace("CITY", () => base("assets/sky.png"))
  .replace("FACE", () => base(shared + "noura.png"))
  .replace("COVER", () => base("../concept/art/exterior.png"))
  .replace("/*GAME*/", () => bundle.replace(/<\/script/gi, "<\\/script"))
  .replace("</html>", () => "<!--\n" + notices + "\n--></html>");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", html);
