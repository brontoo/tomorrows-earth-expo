const fs = require("node:fs"),
  esbuild = require("../phase2/node_modules/esbuild");
const text = f => fs.readFileSync(f, "utf8"),
  data = f =>
    "data:image/" +
    (f.endsWith(".png") ? "png" : "webp") +
    ";base64," +
    fs.readFileSync("assets/" + f).toString("base64");
const shared = "../../troubled-waters/assets/";
const fonts = [1, 4, 6, 8]
  .map(
    i =>
      "@font-face{font-family:'" +
      (i < 6 ? "DM Sans" : "Noto Sans Arabic") +
      "';font-weight:" +
      (i === 1 || i === 6 ? 400 : 700) +
      ";src:url(data:font/ttf;base64," +
      fs.readFileSync(shared + i + ".ttf").toString("base64") +
      ")}"
  )
  .join("");
const js = esbuild.buildSync({
  entryPoints: ["game.js"],
  minify: true,
  format: "iife",
  bundle: true,
  write: false,
  target: "es2020",
  define: {
    BUILDING: JSON.stringify(data("building.png")),
    NOURA: JSON.stringify(data("noura.webp")),
  },
}).outputFiles[0].text;
const html = text("index.html")
  .replace("PORTRAIT", () => data("engineer.webp"))
  .replace("/*FONTS*/", () => fonts)
  .replace("/*STYLE*/", () =>
    text("style.css").replace("SKYURL", data("street.png"))
  )
  .replace("/*GAME*/", () => js.replace(/<\/script/gi, "<\\/script"))
  .replace(
    "</html>",
    () =>
      "<!--\n" +
      [
        shared + "dmsans.txt",
        shared + "notosansarabic.txt",
        "../phase2/assets/mocap.txt",
        "../phase2/node_modules/three/LICENSE",
      ]
        .map(text)
        .join("\n") +
      "\n--></html>"
  );
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", html);
