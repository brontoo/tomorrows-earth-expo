// Render Noura's rig to a transparent atlas for the side-view mission.
// Requires the phase2 dependencies, Playwright and Chromium.
const fs = require("node:fs"),
  { chromium } = require("playwright");
const code = require("esbuild").buildSync({
  stdin: {
    contents: `
import * as T from "three";
import { investigator } from "./noura.js";
import { poseAt, lobbyRoute, stairRoute, ease } from "./motion.js";
const scene=new T.Scene(),actor=investigator(scene);
const cam=new T.OrthographicCamera(-.755,.755,1.76,-.254,.01,12);
cam.position.set(0,0,5);
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
// Render at twice the atlas resolution to preserve cloth and facial detail.
renderer.setSize(384,512);
const light=(color,int,x,y,z)=>{const l=new T.DirectionalLight(color,int);l.position.set(x,y,z);scene.add(l)};
scene.add(new T.HemisphereLight(0xfff8eb,0xcdddfa,1.32));
light(0xffebd3,2.1,4,5,4);light(0xffc582,3,-3,4,-3);light(0xb1e2ff,1.1,-4,1,2);
const walk=lobbyRoute(),stairs=stairRoute();
window.pose=(mode,k,clock)=>{
 const step=2*k, idx=Math.floor(step), u=step-idx;
 const moving=['walk','up','down'].includes(mode);
 const climb=mode==='up'||mode==='down';
 let p=moving?poseAt(climb?stairs:walk,(climb?16:2)+idx,u):poseAt(walk,0,0);
 const center=climb?stairs[16+idx].y+.17*(u-.5):0;
 if(mode==='down'){
 // Mirror an ascent in time and space. The knees keep bending forward.
 for(const f of p.feet){f.z=2*p.body.z-f.z;f.pitch=-(f.pitch||0)}
 p.lean=.15;
 }
 const right=-Math.PI/2, rest=-2.32;
 let yaw=rest,reach=0,hold=0,target=null,look=0;
 if(moving)yaw=right-.06;
 if(mode==='turn')yaw=rest-(Math.PI+rest)*k;
 if(mode==='start')yaw=rest+(right-.06-rest)*k;
 if(mode==='idle')look=-.13+.12*Math.cos(Math.PI*2*k);
 if(mode==='tap'||mode==='low'){
   reach=ease(k);yaw=rest+.88*reach;
   if(mode==='low')p.body.y-=.16*reach;
   target=new T.Vector3(p.body.x+.155,mode==='low'?.75:1.13,p.body.z-(mode==='low'?.48:.54));
 }
 if(mode==='scan'){hold=k;yaw=rest+.4*ease(k)}
 actor.update(p,clock,reach,target,hold,look);
 actor.root.position.set(0,p.body.y-.753-center,0);
 actor.root.rotation.y=yaw;
 actor.root.updateMatrixWorld(true);
 renderer.render(scene,cam);
 return renderer.domElement.toDataURL();
};
`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: "iife",
  minify: true,
}).outputFiles[0].text;
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    await page.setContent(
      '<img id="noura" src="data:image/png;base64,' +
        fs
          .readFileSync("../../troubled-waters/assets/noura.png")
          .toString("base64") +
        '">'
    );
    await page.evaluate(() => document.querySelector("img").decode());
    await page.addScriptTag({ content: code });
    const meta = await page.evaluate(async () => {
      const sheet = document.createElement("canvas");
      sheet.width = 192 * 12;
      sheet.height = 256 * 16;
      const ctx = sheet.getContext("2d"),
        parts = {};
      ctx.imageSmoothingQuality = "high";
      let frame = 0;
      for (const [name, n] of Object.entries({
        idle: 20,
        walk: 36,
        up: 28,
        down: 28,
        turn: 9,
        start: 9,
        tap: 18,
        low: 18,
        scan: 22,
      })) {
        parts[name] = [frame, n];
        for (let i = 0; i < n; i++) {
          const img = new Image();
          const t = i / (n > 24 || name === "idle" ? n : n - 1);
          img.src = window.pose(
            name,
            name === "down" ? (1 - t) % 1 : t,
            frame * 0.04
          );
          await img.decode();
          ctx.drawImage(
            img,
            (frame % 12) * 192,
            Math.floor(frame / 12) * 256,
            192,
            256
          );
          frame++;
        }
      }
      return [parts, sheet.toDataURL("image/webp", 0.99).split(",")[1]];
    });
    fs.writeFileSync(
      "../tower/assets/noura.webp",
      Buffer.from(meta[1], "base64")
    );
    fs.writeFileSync(
      "../tower/atlas.js",
      "export const atlas = " + JSON.stringify(meta[0]) + ";\n"
    );
    console.log(meta[0]);
  } finally {
    await browser.close();
  }
})();
