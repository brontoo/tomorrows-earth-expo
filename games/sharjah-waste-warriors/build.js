import { build } from "esbuild";
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  readdirSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const dir = "../../client/public/games/sharjah-waste-warriors/",
  fonts = "../troubled-waters/assets/";
const text = f => read(f, "utf8");
for (const offline of [false, true]) {
  const assets = 'photos/';
  if (!offline) {
    mkdirSync(dir + 'rich', { recursive: true });
    for (const file of readdirSync(assets)) write(dir + 'rich/' + file, read(assets + file));
  }
  const js = (await build({
    entryPoints: ["main.js"], bundle: true, minify: true, write: false,
    format: "iife", target: "es2020", loader: { ".webp": "dataurl" },
    define: {'process.env.NODE_ENV':'"production"'},
    plugins: offline ? [] : [{
      name: 'relative-workshop-media',
      setup(build) {
        build.onResolve({filter: /^\.\/photos\/.*\.webp$/}, ({path}) => ({path:path.split('/').pop(),namespace:'workshop-media'}));
        build.onLoad({filter: /.*/, namespace:'workshop-media'}, ({path}) => ({contents:'export default '+JSON.stringify('./rich/'+path)}));
      }
    }],
  })).outputFiles[0].text;
  const url = file =>
    offline
      ? "data:" +
        (file.endsWith("ttf") ? "font/ttf" : file.endsWith("mp3") ? "audio/mpeg" : "image/webp") +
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
    .replace("/*STYLE*/", () => faces + text("style.css") + text("rich.css"))
    .replace("/*CODE*/", () => js)
    .replaceAll("goods.webp", () => url("goods.webp"))
    .replaceAll("noora.webp", () => url("noora.webp"))
    .replaceAll("plant.webp", () => url("plant.webp"))
    .replaceAll("materials.webp", () => url("materials.webp"))
    .replaceAll("music.mp3", () => url("music.mp3"))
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
