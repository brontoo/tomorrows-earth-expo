const fs = require("node:fs");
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
let html = read("index.html")
  .replace(
    /<link rel="stylesheet" href="city.css" *\/?>/,
    () => "<style>" + read("city.css") + "</style>"
  )
  .replace(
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
if (html.includes('src="city.bundle.js"') || html.includes('href="city.css"'))
  throw new Error("Template does not match bundler");
fs.writeFileSync(output, html);
