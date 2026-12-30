const fs = require("node:fs"),
  cp = require("node:child_process");
process.chdir(__dirname);
const web = process.argv[2] === "--web",
  dir = "../../client/public/games/ras-al-khaimah-before-the-flood";
const bundle = require("esbuild")
  .buildSync({
    entryPoints: ["watch.js"],
    bundle: true,
    write: false,
    minify: true,
    target: "es2020",
    legalComments: "inline",
  })
  .outputFiles[0].text.replace(/[ \t]+$/gm, "")
  .replace(/^ +(?=\t)/gm, "");
let page = fs
  .readFileSync("index.html", "utf8")
  .replace(
    '<link rel="stylesheet" href="flight.css" />',
    () => "<style>" + fs.readFileSync("flight.css", "utf8") + "</style>"
  );
if (web) {
  fs.mkdirSync(dir + "/audio", { recursive: true });
  fs.mkdirSync(dir + "/art", { recursive: true });
  fs.writeFileSync(dir + "/flight.bundle.js", bundle);
}
const files = new Set(
  [
    ...page.matchAll(
      /(?:url\(|src="|poster=")([^")]+\.(?:ttf|mp4|mp3|webp|png))/g
    ),
  ].map(m => m[1])
);
for (const key of files) {
  const png = key.endsWith(".png"),
    name = key.split("/").pop();
  if (web && key.endsWith("ttf")) {
    page = page.replaceAll(
      key,
      name === "5.ttf"
        ? "../umm-al-quwain-pearl/fraunces.ttf"
        : "../sharjah-waste-warriors/" + name
    );
    continue;
  }
  const cached = dir + "/" + key.replace(".png", ".webp");
  const data = png
    ? fs.existsSync(cached) &&
      fs.statSync(cached).mtimeMs > fs.statSync(key).mtimeMs
      ? fs.readFileSync(cached)
      : cp.execFileSync("convert", [key, "-quality", "95", "webp:-"], {
          maxBuffer: 6000000,
        })
    : fs.readFileSync(key);
  if (web) {
    fs.writeFileSync(cached, data);
    page = page.replaceAll(key, key.replace(".png", ".webp"));
  } else
    page = page.replaceAll(
      key,
      "data:" +
        (png || key.endsWith(".webp")
          ? "image/webp"
          : key.endsWith("ttf")
            ? "font/ttf"
            : key.endsWith("mp3")
              ? "audio/mpeg"
              : "video/mp4") +
        ";base64," +
        data.toString("base64")
    );
}
const licenses =
  ["dmsans", "fraunces", "notosansarabic"]
    .map(f =>
      fs.readFileSync("../troubled-waters/assets/" + f + ".txt", "utf8")
    )
    .join("\n") + fs.readFileSync("three-LICENSE.txt", "utf8");
if (!web)
  page = page.replace(
    '<script src="flight.bundle.js"></script>',
    () => "<script>" + bundle + "</script>"
  );
page = page.replace(
  "</html>",
  () => "<!--\n" + licenses.replace(/[ \r\t]+$/gm, "") + "\n--></html>"
);
fs.writeFileSync(
  web ? dir + "/index.html" : process.argv[2] || "Before-the-Flood.html",
  page
);
