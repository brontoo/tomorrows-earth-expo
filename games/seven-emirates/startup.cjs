// Check the actual, isolated production script with and without optional browser features.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});
 try{
 for(const mode of ['normal','restricted','no-js','blocked-script']){
   const p=await browser.newPage({viewport:{width:1557,height:867},javaScriptEnabled:mode!=='no-js'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message.slice(0,140)));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,140))});
   if(mode==='restricted')await p.addInitScript(()=>{
     HTMLCanvasElement.prototype.getContext=()=>null;
     delete window.ResizeObserver;delete window.Path2D;
     MediaQueryList.prototype.addEventListener=undefined;
     Object.defineProperty(window,'memory',{value:{},configurable:false});
     Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}});
   });
   if(mode==='blocked-script')await p.route('**/atlas-v6.js',route=>route.abort());
   await p.goto(url,{timeout:45000});
   if(mode==='no-js'||mode==='blocked-script'){
     assert(await p.locator('#atlas').isHidden());
     const urls=require('fs').readFileSync('urls','utf8').trim().split('\n');
     for(const selector of ['#baseBorders a','.basePin']){
       const links=p.locator(selector);
       assert.deepEqual(await links.evaluateAll(els=>els.map(a=>a.getAttribute('href'))),urls)
     }
     assert.equal(await p.locator('.basePin:visible').count(),7);
     assert.equal(await p.locator('#baseBorders path:visible').count(),7);
     await p.evaluate(()=>document.fonts.ready);
     if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+mode+'.jpg',quality:94});
     await p.click('.baseLang');
     assert.equal(await p.locator('.basePin .ar:visible').count(),7);
     await p.setViewportSize({width:390,height:844});
     for(const link of await p.locator('.basePin').all())await link.click({trial:true});
     await p.locator('.basePin').nth(1).click();
     await p.waitForURL(urls[1],{waitUntil:'commit'});
   }else{
     assert(await p.locator('#prologue').isVisible());
     assert.equal(await p.locator('#projection path').count(),7);
     await p.click('#startAtlas');
     assert.equal(await p.locator('#markers button:visible').count(),7);
     assert(await p.locator('#missionLinks').isHidden());
     assert.equal(await p.locator('#missionTitle').textContent(),'Troubled Waters');
     await p.click('#next');
     assert.equal(await p.locator('#missionTitle').textContent(),'Power Under Pressure');
     await p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('#terrain,#photo,#markers img'),el=>el.decode())));
     if(process.env.CAPTURE){await p.waitForTimeout(950);await p.screenshot({path:process.env.CAPTURE+mode+'.jpg',quality:93})}
     await p.click('#lang');
     assert.equal(await p.locator('html').getAttribute('lang'),'ar');
   }
   assert.deepEqual(errors,[]);console.log(mode,'passed');await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,500));process.exit(1)})
