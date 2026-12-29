// Generate the fallback overhead icon from the same aircraft.
const fs = require("fs"),
  { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await b.newPage();
    const code = require("esbuild").buildSync({
      bundle: true,
      write: false,
      stdin: {
        resolveDir: __dirname,
        contents: `
import * as T from 'three';import {craft} from './valley.js';
const s=new T.Scene(),c=new T.PerspectiveCamera(36,512/400,.01,20),r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
r.setSize(512,400);let {props}=craft(s);for(const [p,k] of props)p.rotation.y=k*.36;
c.position.set(0,1.32,.55);c.lookAt(0,0,0);
const l=new T.DirectionalLight(0xffe1bc,3);l.position.set(7,9,4)
s.add(l,new T.HemisphereLight(0xe0eaff,0xd0b886,2.5));r.render(s,c);window.result=r.domElement.toDataURL()
`,
      },
    }).outputFiles[0].text;
    await page.addScriptTag({ content: code });
    fs.writeFileSync(
      "art/airframe.png",
      Buffer.from(
        (await page.evaluate(() => window.result)).split(",")[1],
        "base64"
      )
    );
  } finally {
    await b.close();
  }
})();
