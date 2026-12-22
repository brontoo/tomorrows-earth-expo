const fs = require("fs"),
  utf = (f) => fs.readFileSync(f, "utf8"),
  base = (f) => fs.readFileSync(f).toString("base64");
const js = require("esbuild").buildSync({
  entryPoints: ["main.js"],
  bundle: true,
  tsconfigRaw: {},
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
fs.writeFileSync("index.html", file);

// The expo serves this standalone bundle as a static file alongside the other games.
if (process.argv.includes("--site")) {
  const dir = "../../client/public/games/troubled-waters";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + "/index.html", file);
}
