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
// Preflight: build.js joins style.css and rich.css into one <style> block, so a
// single unterminated comment in either file silently comments out the other one
// and every rule after it. Check each input on its own, then check that the rules
// the game needs actually survive the join.
const cssInputs = ["style.css", "rich.css"];
const requiredRules = [
  ".pet-shell", ".pet-head", ".pet-scene", ".pet-console", ".pet-actions",
  ".pet-steps", ".lab-tile", ".lab-card-art", ".lab-shelf",
];
const stripCss = css => css.replace(/\/\*[\s\S]*?\*\//g, "");
const assertBalanced = (name, css) => {
  const open = (css.match(/\/\*/g) || []).length,
    close = (css.match(/\*\//g) || []).length;
  if (open !== close)
    throw new Error(
      `CSS preflight failed: ${name} has ${open} "/*" and ${close} "*/". ` +
        "An unterminated block comment here swallows every stylesheet concatenated after it."
    );
};
const stylesheet = cssInputs.map(f => text(f)).join("");
for (const f of cssInputs) assertBalanced(f, text(f));
assertBalanced("style.css + rich.css", stylesheet);
const liveCss = stripCss(stylesheet);
const dropped = requiredRules.filter(sel => !liveCss.includes(sel));
if (dropped.length)
  throw new Error(
    "CSS preflight failed: these rules are commented out of the joined stylesheet: " +
      dropped.join(", ")
  );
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
    .replace("/*STYLE*/", () => faces + stylesheet)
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
  const styleBlock = doc.match(/<style[^>]*>([\s\S]*?)<\/style>/);
  if (!styleBlock)
    throw new Error("CSS preflight failed: the built page has no <style> block.");
  const builtCss = stripCss(styleBlock[1]);
  const missing = requiredRules.filter(sel => !builtCss.includes(sel));
  if (missing.length)
    throw new Error(
      "CSS preflight failed: the built page lost " +
        missing.join(", ") +
        " from its stylesheet. Something is commenting out part of the CSS."
    );
  if (offline) mkdirSync("dist", { recursive: true });
  write((offline ? "dist/" : dir) + "index.html", doc);
}
