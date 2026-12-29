const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
process.chdir(__dirname);

const web = process.argv[2] === "--web";
const folder = "../../client/public/games/umm-al-quwain-pearl";
if (web) fs.mkdirSync(folder + "/art", { recursive: true });

const dive = require("esbuild")
  .buildSync({
    entryPoints: ["dive.js"],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "pearlDive",
    minify: true,
    target: "es2020",
    legalComments: "inline",
  })
  .outputFiles[0].text.replace(/[ \t]+$/gm, "")
  .replace(/^ +(?=\t)/gm, "");
if (web) fs.writeFileSync(folder + "/dive.bundle.js", dive);
const assets = {};
for (const name of fs.readdirSync("art").filter(f => f.endsWith(".png"))) {
  const cached = folder + "/art/" + name.slice(0, -4) + ".webp";
  const data =
    process.env.PEARL_CACHE &&
    fs.existsSync(cached) &&
    fs.statSync(cached).mtimeMs >= fs.statSync("art/" + name).mtimeMs
      ? fs.readFileSync(cached)
      : execFileSync("convert", ["art/" + name, "-quality", "94", "webp:-"], {
          maxBuffer: 8000000,
        });
  const key = name.slice(0, -4);
  if (web) {
    assets[key] = "art/" + key + ".webp";
    fs.writeFileSync(folder + "/" + assets[key], data);
  } else {
    assets[key] = "data:image/webp;base64," + data.toString("base64");
  }
}
const sounds = {};
if (web) fs.mkdirSync(folder + "/sound", { recursive: true });
for (const file of fs
  .readdirSync("sound")
  .filter(name => name.endsWith(".mp3"))
  .sort()) {
  const path = "sound/" + file;
  if (web) fs.copyFileSync(path, folder + "/" + path);
  sounds[file.slice(0, -4)] = web
    ? path
    : "data:audio/mpeg;base64," + fs.readFileSync(path).toString("base64");
}
const licenses =
  fs.readFileSync("three-LICENSE.txt", "utf8") +
  "\n" +
  ["fraunces", "dmsans", "notosansarabic"]
    .map(name =>
      fs.readFileSync("../troubled-waters/assets/" + name + ".txt", "utf8")
    )
    .join("\n");
const html = fs
  .readFileSync("index.html", "utf8")
  .replace(
    '<link rel="stylesheet" href="opening.css">',
    () => "<style>" + fs.readFileSync("opening.css", "utf8") + "</style>"
  )
  .replace(
    '<link rel="stylesheet" href="sound.css">',
    () => "<style>" + fs.readFileSync("sound.css", "utf8") + "</style>"
  )
  .replace(
    '<script src="sound.js"></script>',
    () =>
      "<script>" +
      fs
        .readFileSync("sound.js", "utf8")
        .replace(/\/\* soundtrack \*\/\s*\{\}/, () => JSON.stringify(sounds)) +
      "</script>"
  )
  .replace(
    '<script src="opening.js"></script>',
    () => "<script>" + fs.readFileSync("opening.js", "utf8") + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="dive.css">',
    () => "<style>" + fs.readFileSync("dive.css", "utf8") + "</style>"
  )
  .replace(
    '<link rel="stylesheet" href="survey.css">',
    () => "<style>" + fs.readFileSync("survey.css", "utf8") + "</style>"
  )
  .replace(
    '<link rel="stylesheet" href="restore.css">',
    () => "<style>" + fs.readFileSync("restore.css", "utf8") + "</style>"
  )
  .replace('<script src="dive.bundle.js"></script>', tag =>
    web ? tag : "<script>" + dive + "</script>"
  )
  .replace(/url\(([^)]+\.ttf)\)/g, (_, file) => {
    if (!web)
      return (
        "url(data:font/ttf;base64," +
        fs.readFileSync(file).toString("base64") +
        ")"
      );
    const name = file.split("/").pop();
    if (name === "5.ttf") {
      fs.copyFileSync(file, folder + "/fraunces.ttf");
      return "url(fraunces.ttf)";
    }
    return "url(../sharjah-waste-warriors/" + name + ")";
  })
  .replace("/* assets */{}", () => JSON.stringify(assets))
  .replace("</html>", () => "<!--\n" + licenses + "\n-->\n</html>");
const output = web ? html.replace(/[ \t\r]+(?=\n)/g, "") : html;
fs.writeFileSync(
  web
    ? folder + "/index.html"
    : process.argv[2] || "The-Pearl-Divers-Secret.html",
  output
);
