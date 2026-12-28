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
    '<link rel="stylesheet" href="sound.css">',
    () => "<style>" + read("sound.css") + "</style>"
  )
  .replace(
    '<script src="sound.js"></script>',
    () => "<script>" + read("sound.js").replace(
      /sound\/aj-[a-z]+\.mp3/g,
      file => "data:audio/mpeg;base64," + data(file)
    ) + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="lens.css">',
    () => "<style>" + read("lens.css") + "</style>"
  )
  .replace(
    '<script src="lens.js"></script>',
    () => "<script>" + read("lens.js") + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="nature.css">',
    () => "<style>" + read("nature.css") + "</style>"
  )
  .replace(
    '<script src="meadow.js"></script>',
    () => "<script>" + read("meadow.js") + "</script>"
  )
  .replace(
    '<script src="nature.js"></script>',
    () => "<script>" + read("nature.js") + "</script>"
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
    '<link rel="stylesheet" href="heat.css">',
    () => "<style>" + read("heat.css") + "</style>"
  )
  .replace(
    '<script src="mountain.js"></script>',
    () => "<script>" + read("mountain.js") + "</script>"
  )
  .replace(
    '<script src="heat.js"></script>',
    () => "<script>" + read("heat.js") + "</script>"
  )
  .replace(
    '<link rel="stylesheet" href="night.css">',
    () => "<style>" + read("night.css") + "</style>"
  )
  .replace(
    '<script src="moonlight.js"></script>',
    () => "<script>" + read("moonlight.js") + "</script>"
  )
  .replace(
    '<script src="night.js"></script>',
    () => "<script>" + read("night.js") + "</script>"
  )
  .replace(
    /(night-portrait|night-cover|moonrise|moonflower|guardian|heat-cover|engineer|shelters|ledge|protector|briefing|meadow|asters|noora|flowers|seeds|stone|insects)\.webp/g,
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
if (process.argv[2]) {
  fs.writeFileSync(
    process.argv[2],
    portable.replace(
      "<body>",
      process.argv[3] === "night"
        ? "<body data-night>"
        : process.argv[3] === "heat"
          ? "<body data-heat>"
          : "<body data-lab>"
    )
  );
} else {
  fs.writeFileSync(__dirname + "/The-Hidden-World.html", portable);
}
