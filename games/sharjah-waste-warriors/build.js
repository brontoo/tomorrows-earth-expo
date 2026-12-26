import { buildSync } from "esbuild";
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const dir = "../../client/public/games/sharjah-waste-warriors/",
  fonts = "../troubled-waters/assets/";
const text = f => read(f, "utf8");
const js = buildSync({
  entryPoints: ["main.js"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
}).outputFiles[0].text;
for (const offline of [false, true]) {
  const url = file =>
    offline
      ? "data:" +
        (file.endsWith("ttf") ? "font/ttf" : "image/webp") +
        ";base64," +
        read(file.endsWith("ttf") ? fonts + file : dir + file).toString(
          "base64"
        )
      : file;
  const faces = [1, 4, 6, 8]
    .map(i => {
      const f = i + ".ttf";
      if (!offline) write(dir + f, read(fonts + f));
      return (
        "@font-face{font-family: " +
        (i < 6 ? "DM" : "Arabic") +
        ";font-weight:" +
        (i === 1 || i === 6 ? 400 : 700) +
        ';src:url("' +
        url(f) +
        '")}'
      );
    })
    .join("");
  const doc = text("shell.html")
    .replace("/*STYLE*/", () => faces + text("style.css"))
    .replace("/*CODE*/", () => js)
    .replaceAll("cycle.webp", () => url("cycle.webp"))
    .replaceAll("goods.webp", () => url("goods.webp"))
    .replaceAll("noora.webp", () => url("noora.webp"))
    .replaceAll("plant.webp", () => url("plant.webp"))
    .replaceAll("materials.webp", () => url("materials.webp"))
    .replace(
      "<!--CREDITS-->",
      () =>
        "<!--\n" +
        text(fonts + "dmsans.txt") +
        text(fonts + "notosansarabic.txt") +
        "\n-->"
    );
  if (offline) mkdirSync("dist", { recursive: true });
  write((offline ? "dist/" : dir) + "index.html", doc);
}
