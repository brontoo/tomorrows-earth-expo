const fs = require("node:fs"),
  cp = require("node:child_process");
const target = process.argv[2] || "Before-the-Flood.html";
let page = fs.readFileSync("index.html", "utf8");
const files = new Set(
  [...page.matchAll(/(?:url\(|src="|poster=")([^")]+\.(?:ttf|mp4|png))/g)].map(
    m => m[1]
  )
);
for (const key of files) {
  const png = key.endsWith(".png");
  const data = png
    ? cp.execFileSync("convert", [key, "-quality", "94", "webp:-"], {
        maxBuffer: 5000000,
      })
    : fs.readFileSync(key);
  page = page.replaceAll(
    key,
    "data:" +
      (png ? "image/webp" : key.endsWith("ttf") ? "font/ttf" : "video/mp4") +
      ";base64," +
      data.toString("base64")
  );
}
const licenses = ["dmsans", "fraunces", "notosansarabic"]
  .map(f => fs.readFileSync("../troubled-waters/assets/" + f + ".txt", "utf8"))
  .join("\n");
page = page.replace(
  '<script src="watch.js"></script>',
  () =>
    "<script>" +
    fs.readFileSync("watch.js", "utf8") +
    "</script>\n<!--\n" +
    licenses +
    "\n-->"
);
fs.writeFileSync(target, page);
