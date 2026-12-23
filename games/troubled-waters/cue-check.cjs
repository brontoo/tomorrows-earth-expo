// Test the mission's cue transitions using the gameplay functions. No GPU required.
// Move the test kayak between the two stations instead of waiting for each paddle.
const { chromium } = require("playwright");
const fs = require("fs"),
  assert = require("assert/strict");
const js = require("esbuild").buildSync({
  stdin: {
    contents:
      fs.readFileSync("main.js", "utf8") +
      `
 const expectPhase=(value)=>{
   scoreUpdate()
   if(engine.scene!==value)throw new Error('Expected '+value+' but got '+engine.scene)
   return engine.scene
 }
 window.runStudy=async()=>{
   let log=[]
   const track=name=>log.push(expectPhase(name))
   await loadPromise
   if(!engine?.running)throw Error('Missing score')
   track('opening')
   closeMenu()
   sim={p:V(0,0,1),speed:1,heading:0,reset(){this.speed=0;this.p.set(0,0,3)}}
   started=true;hud();track('paddle')
   subject='below';track('dive');subject='kayak';track('paddle')
   sim.p.copy(sites[0]);collect()
   if(frozen||panelId||readings.length)throw Error('Water analysis unlocked early')
   const click=(selector)=>{const el=$(selector);if(!el||el.disabled)throw Error('Missing '+selector);el.click()}
   for(const [i,path] of [[1],[1,0,1],[0],[2,0],[1],[0,2],[1,0],[2,1]].entries()){
     sim.p.copy(field.site.point);sim.speed=0;update(.01)
     click('[data-do=interact]');track('study')
     if(i===3){
       pickSpot(0)
       if(field.hits.length)throw Error('Missing rescue team')
       click('[data-do=rescue]')
     }
     pickSpot([0,0,1,1,2,1,2,0][i])
     if(field.hits.length||!$('#hint').textContent)throw Error('Wrong target accepted')
     for(const [j,n] of path.entries()){
       if(i===1&&j===2){
         if(!field.turning)throw Error('Wrench missing')
         click('[data-do=crank]');update(.4)
         click('[data-do=depart]');click('[data-do=interact]')
         if(field.turn!==.25)throw Error('Lost tool progress')
         for(let k=0;k<3;k++)window.dispatchEvent(new KeyboardEvent('keydown',{key:'e'}))
         update(1.2);update(1)
       }
       click('.spots [data-pin="'+n+'"]')
       if(i===1) update(2.6)
       if(j===0&&path.length>1){
        click('[data-do=depart]');click('[data-do=interact]')
        if(field.hits.length!==1)throw Error('Lost partial progress')
       }
     }
     if(i===1){
       click('[data-do=safeWater]')
       if(field.complete||!$('#hint').textContent)throw Error('Gauge certified drinking water')
       click('[data-do=verifyFlow]')
     }
     if(!field.complete)throw Error('Activity '+i+' incomplete')
     click('[data-do=sail]')
   }
   if(field.active||readings.length)throw Error('Bad field transition')
   function sample(){
     sim.speed=0;sim.p.copy(sites[idx])
     collect();track('study')
     meterTick(.1)
     actions.test();meterTick(2.9);next()
   }
   sample();track('paddle')
   sim.p.copy(sites[1]);track('inlet')
   sample();track('study')
   investigate();track('inlet')
   decision();track('inlet')
   fix();track('study')
   revisit()
   await new Promise(resolve=>setTimeout(resolve,1020))
   track('surface')
   await new Promise(resolve=>setTimeout(resolve,1550))
   sample();track('success')
   if(readings.join(',')!=='4,16,6')throw Error('Simulation readings changed')
   leaveDesk();track('surface')
   restart();track('opening');if(field.step||readings.length||field.called)throw Error('Dirty restart')
   return {log,loops:engine.loops}
 }
 `,
    resolveDir: process.cwd(),
  },
  format: "iife",
  write: false,
  bundle: true,
  loader: { ".mp3": "base64" },
  minify: true,
}).outputFiles[0].text;
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  });
  try {
    for (const ar of [false, true]) {
      const p = await b.newPage({ offline: true });
      const errs = [];
      p.on("pageerror", (e) => errs.push(e.message));
      const shell = fs
        .readFileSync("shell.html", "utf8")
        .replace(/<img[^>]*>/g, "")
        .replace(/url\(data:image[^)]*\)/g, "none");
      await p.setContent(shell);
      await p.addScriptTag({ content: js });
      if (ar) await p.click("[data-do=lang]");
      await p.click("[data-do=sound]");
      let result = await p.evaluate(() => window.runStudy());
      console.log(ar ? "ar" : "en", result);
      assert.deepEqual(errs, []);
      assert.equal(result.loops, 5);
      await p.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
