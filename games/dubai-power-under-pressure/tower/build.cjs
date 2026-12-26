const fs = require("node:fs"),
  esbuild = require("../phase2/node_modules/esbuild");
const web = process.argv.includes("--web");
const output = web ? "dist/web" : "dist";
fs.mkdirSync(output, { recursive: true });
function publish(path) {
  const name = path.split("/").pop();
  fs.copyFileSync(path, output + "/" + name);
  return name;
}
const text = f => fs.readFileSync(f, "utf8"),
  data = f =>
    web
      ? publish("assets/" + f)
      : "data:image/" +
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
      ";src:url(" +
      (web
        ? publish(shared + i + ".ttf")
        : "data:font/ttf;base64," +
          fs.readFileSync(shared + i + ".ttf").toString("base64")) +
      ")}"
  )
  .join("");
const music = Object.fromEntries(
  ["notebook", "courses", "silt", "arrival"].map(name => {
    const path = "../../troubled-waters/music/" + name + ".mp3";
    return [
      name,
      web
        ? publish(path)
        : "data:audio/mpeg;base64," + fs.readFileSync(path).toString("base64"),
    ];
  })
);
const js = esbuild.buildSync({
  entryPoints: ["game.js"],
  minify: true,
  format: "iife",
  bundle: true,
  write: false,
  target: "es2020",
  define: {
    BUILDING: JSON.stringify(data("building.png")),
    SCORE: JSON.stringify(music),
    STAFF: JSON.stringify(data("staff.webp")),
    NOURA: JSON.stringify(data("noura.webp")),
  },
}).outputFiles[0].text;
const outline = text("../../../client/public/new uae.svg");
const map = outline
  .slice(outline.indexOf("<svg"))
  .replace(/ style="[^"]*"/g, "");
const html = text("index.html")
  .replace("<!--EMIRATES-->", () => map)
  .replace("/*AWARD_STYLE*/", () => text("finale.css"))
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
fs.writeFileSync(output + "/index.html", html);
