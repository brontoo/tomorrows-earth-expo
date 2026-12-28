const fs = require("node:fs");
const base = __dirname + "/../../client/public/games/ajman-hidden-world/";
const data = name => fs.readFileSync(base + name).toString("base64");
const license = name =>
  fs.readFileSync(
    __dirname + "/../troubled-waters/assets/" + name + ".txt",
    "utf8"
  );
const read = file => fs.readFileSync(base + file, "utf8");
const portable = fs
  .readFileSync(base + "index.html", "utf8")
  .replace(
    '<link rel="stylesheet" href="lens.css">',
    () => "<style>" + read("lens.css") + "</style>"
  )
  .replace(
    '<script src="lens.js"></script>',
    () => "<script>" + read("lens.js") + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="balance.css">',
    () => "<style>" + read("balance.css") + "</style>"
  )
  .replace(
    '<script src="balance.js"></script>',
    () => "<script>" + read("balance.js") + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="mission.css">',
    () => "<style>" + read("mission.css") + "</style>"
  )
  .replace(
    '<script src="mission.js"></script>',
    () => "<script>" + read("mission.js") + "</script>"
  )
  .replace(
    /(briefing|trail|noora|flowers|seeds|stone|insects)\.webp/g,
    file => "data:image/webp;base64," + data(file)
  )
  .replace(
    /\.\.\/sharjah-waste-warriors\/([1468])\.ttf/g,
    (_, n) =>
      "data:font/ttf;base64," + data("../sharjah-waste-warriors/" + n + ".ttf")
  )
  .replace(
    "</head>",
    () =>
      "<!--\n" +
      license("dmsans") +
      "\n" +
      license("notosansarabic") +
      "\n-->\n</head>"
  )
  .replace(
    /(kit|ridge|rig)\.png/g,
    file => "data:image/png;base64," + data(file)
  );
fs.writeFileSync(__dirname + "/The-Hidden-World.html", portable);
