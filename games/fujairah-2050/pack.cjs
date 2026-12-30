const fs = require("node:fs");
process.chdir(__dirname);
const read = f => fs.readFileSync(f, "utf8");
let html = read("index.html")
  .replace(
    /<link rel="stylesheet" href="city.css" *\/?>/,
    () => "<style>" + read("city.css") + "</style>"
  )
  .replace(
    '<script src="city.js"></script>',
    () => "<script>" + read("city.js") + "</script>"
  );
html = html.replace(
  /(art\/[a-z]+\.png|\.\.\/troubled-waters\/assets\/\d\.ttf)/g,
  f =>
    "data:" +
    (f.endsWith(".png") ? "image/png" : "font/ttf") +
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
    " -->\n</body>"
);
fs.writeFileSync(process.argv[2], html);
