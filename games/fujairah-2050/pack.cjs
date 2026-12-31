const fs = require("node:fs");
const web = process.argv[2] === "--web";
const output = require("node:path").resolve(
  process.argv[2] || "Fujairah-2050-3D.html"
);
process.chdir(__dirname);
const read = f => fs.readFileSync(f, "utf8");
const js = require("esbuild").buildSync({
  entryPoints: ["city.js"],
  bundle: true,
  write: false,
  minify: true,
  target: "es2020",
  legalComments: "inline",
}).outputFiles[0].text;
let html = read("index.html").replace(
  /<link rel="stylesheet" href="city.css" *\/?>/,
  () => "<style>" + read("city.css") + "</style>"
);
const dir = "../../client/public/games/fujairah-2050";
if (web) {
  fs.cpSync("sound", dir + "/sound", { recursive: true });
  fs.mkdirSync(dir + "/art", { recursive: true });
  fs.mkdirSync(dir + "/fonts", { recursive: true });
  for (const name of fs.readdirSync("art")) {
    const src = "art/" + name;
    if (name.endsWith(".webp")) fs.copyFileSync(src, dir + "/" + src);
    if (name.endsWith(".png")) {
      require("node:child_process").execFileSync("convert", [
        src,
        "-quality",
        "95",
        dir + "/" + src.replace(".png", ".webp"),
      ]);
    }
  }
  html = html
    .replace(/(art\/[a-z]+)\.png/g, "$1.webp")
    .replace(/\.\.\/troubled-waters\/assets\/(\d\.ttf)/g, (src, name) => {
      fs.copyFileSync(src, dir + "/fonts/" + name);
      return "fonts/" + name;
    });
  fs.writeFileSync(
    dir + "/city.bundle.js",
    js.replace(/[ \t]+$/gm, "").replace(/^ +(?=\t)/gm, "")
  );
} else {
  html = html.replace(
    /sound\/[a-z]+\.mp3/g,
    file => "data:audio/mpeg;base64," + fs.readFileSync(file).toString("base64")
  );
  html = html.replace(
    '<script src="city.bundle.js"></script>',
    () => "<script>" + js + "</script>"
  );
  html = html.replace(
    /(art\/[a-z]+\.(?:png|webp)|\.\.\/troubled-waters\/assets\/\d\.ttf)/g,
    f =>
      "data:" +
      (f.endsWith(".png")
        ? "image/png"
        : f.endsWith(".webp")
          ? "image/webp"
          : "font/ttf") +
      ";base64," +
      fs.readFileSync(f).toString("base64")
  );
}
html = html.replace(
  "</body>",
  () =>
    "<!-- " +
    ["dmsans", "fraunces", "notosansarabic"]
      .map(k => read("../troubled-waters/assets/" + k + ".txt"))
      .join("\n") +
    read("three-LICENSE.txt") +
    " -->\n</body>"
);
if (
  (!web && html.includes('src="city.bundle.js"')) ||
  html.includes('href="city.css"')
)
  throw new Error("Template does not match bundler");
if (web) fs.writeFileSync(dir + "/index.html", html.replace(/[\r \t]+$/gm, ""));
else fs.writeFileSync(output, html);
