// Render Noura's rig to a transparent atlas for the side-view mission.
// Requires the phase2 dependencies, Playwright and Chromium.
const fs = require("node:fs"),
  { chromium } = require("playwright");
const code = require("esbuild").buildSync({
  stdin: {
    contents: `
import * as T from "three";
import { investigator } from "./noura.js";
import { poseAt, lobbyRoute, ease } from "./motion.js";
import { onStairs, onFloor, rest } from "./tower-poses.js";
const scene=new T.Scene(),actor=investigator(scene);
const cam=new T.OrthographicCamera(-.755,.755,1.76,-.254,.01,12);
cam.position.set(0,0,5);
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
// Render at twice the atlas resolution to preserve cloth and facial detail.
renderer.setSize(384,512);
const light=(color,int,x,y,z)=>{const l=new T.DirectionalLight(color,int);l.position.set(x,y,z);scene.add(l)};
scene.add(new T.HemisphereLight(0xfff8eb,0xcdddfa,1.32));
light(0xffebd3,2.1,4,5,4);light(0xffc582,3,-3,4,-3);light(0xb1e2ff,1.1,-4,1,2);
const walk=lobbyRoute();
window.pose=(mode,k,clock)=>{
 const weight = {walk:1,brake:.73,launch:.42,settle:.18}[mode];
 const stride = mode==='up'||mode==='down' ? onStairs(k,mode==='up')
   : weight ? onFloor(k,weight) : {p:poseAt(walk,0,0),yaw:rest};
 const {p,center=0}=stride;
 let yaw=stride.yaw,reach=0,hold=0,target=null,look=0;
 if(mode==='turn'){
   const progress=ease(k);
   yaw=rest-2*(Math.PI+rest)*progress;
   p.turn=-.38*Math.sin(Math.PI*k);
   p.body.y-=.022*Math.sin(Math.PI*k)**2;
   for(const [i,f] of p.feet.entries()){
     const lift=Math.max(0,Math.sin((2*k-i)*Math.PI));
     f.y=.048*lift*lift;
     f.z+=.057*lift;
     f.yaw=.32*Math.sin(k*2*Math.PI);
   }
 }
 if(mode==='idle')look=-.13+.12*Math.cos(Math.PI*2*k);
 if(['tap','low','high','panel'].includes(mode)){
   reach=ease(k);yaw=rest+.88*reach;
   if(mode==='low')p.body.y-=.28*reach;
   target=new T.Vector3(p.body.x+.155,({low:.42,high:1.39,panel:1.04,tap:1.15})[mode],p.body.z-(mode==='low'?.48:.54));
 }
 if(mode==='scan'){hold=k;yaw=rest+.4*ease(k)}
 actor.update(p,clock,reach,target,hold,look);
 actor.root.position.set(0,p.body.y-.753-center,0);
 actor.root.rotation.y=yaw;
 actor.root.updateMatrixWorld(true);
 renderer.render(scene,cam);
 return renderer.domElement;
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
      const clips = {
        idle: 32,
        walk: 48,
        brake: 32,
        launch: 28,
        settle: 24,
        up: 157,
        down: 157,
        turn: 20,
        tap: 18,
        low: 18,
        high: 18,
        panel: 18,
        scan: 22,
      };
      const frames = Object.values(clips).reduce((sum, n) => sum + n, 0);
      // Crop only transparent margins and keep each atlas axis under 8192.
      sheet.width = 144 * 20;
      sheet.height = 224 * Math.ceil(frames / 20);
      const ctx = sheet.getContext("2d"),
        parts = {};
      ctx.imageSmoothingQuality = "high";
      let frame = 0;
      for (const [name, n] of Object.entries(clips)) {
        parts[name] = [frame, n];
        const loop = ["walk", "brake", "launch", "settle", "idle"].includes(
          name
        );
        for (let i = 0; i < n; i++) {
          const t = i / (loop ? n : n - 1);
          const img = window.pose(name, t, frame * 0.02);
          ctx.drawImage(
            img,
            64,
            52,
            288,
            448,
            (frame % 20) * 144,
            Math.floor(frame / 20) * 224,
            144,
            224
          );
          frame++;
        }
      }
      return [parts, sheet.toDataURL("image/webp", 0.965).split(",")[1]];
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
