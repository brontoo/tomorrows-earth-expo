// Usage: node controls.cjs with Playwright and its Chromium browser installed.
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {join}=require('node:path');
const url=pathToFileURL(join(__dirname,'The-Hidden-World.html')).href;
async function run(b,width,height,ar=false,reduce=false){
 const p=await b.newPage({viewport:{width,height},hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(9000);
 const ev=fn=>p.evaluate(fn);

 const touch=width<1000;
 await p.setViewportSize({width,height});
 await p.emulateMedia({reducedMotion:reduce?'reduce':'no-preference'});
 await p.goto(url);
 await p.waitForSelector('#start:enabled');
 const press=sel=>touch?p.tap(sel):p.click(sel);
 if(ar)await press('#lang');
 await press('#kit');await press('#close');await press('#start');
 await p.waitForFunction(()=>playing&&view);
 assert.equal(await ev(()=>still),reduce);
 assert.equal(await ev(()=>document.documentElement.scrollWidth<=innerWidth),true);
 if(!reduce){
  await p.waitForFunction(()=>sceneTime>.1);await p.keyboard.press('p');
  const paused=await ev(()=>sceneTime);await p.waitForTimeout(220);assert.equal(paused,await ev(()=>sceneTime));await press("#motion");
 }
 await press('#plus');await press('#minus');
 for(const i of [0,1,2]){
  await p.keyboard.press('h');await p.waitForFunction(()=>!moveId);
  const xy=await p.evaluate(i=>{const v=view,t=subjects[i],r=canvas.getBoundingClientRect();return [r.left+v.left+v.W*t.x,r.top+v.top+v.H*t.y]},i);
  if(touch)await p.touchscreen.tap(...xy);else await p.mouse.click(...xy);
  await p.waitForFunction(()=>!moveId);
  assert.equal(await ev(()=>readyIn(view)),i,'tap-to-focus '+width+' '+i+' '+xy);
  if(touch)await press('#shoot');else await p.keyboard.press('Space');
  assert.equal(await ev(()=>modal.dataset.type),'quiz');
  assert.equal(await ev(()=>$('content').querySelector('canvas').width),640);
  const time=await ev(()=>sceneTime);
  const option=n=>press('.choices button:nth-child('+(n+1)+')');
  let correct=i===1?1:0;await option(1-correct);assert.equal(await ev(()=>sceneTime),time);
  await option(correct);assert.equal(await ev(()=>photos.size),i+1);
  await option(0);await p.waitForFunction(()=>!moveId);
 }
 assert.equal(await ev(()=>modal.dataset.type),'journal');
 assert.equal(await ev(()=>document.querySelectorAll('#book canvas').length),3);
 await press('.choices button:first-child');assert.equal(await ev(()=>photos.size),0);
 await press('#exit');await press('.choices button:nth-child(2)');assert.equal(await ev(()=>playing),false);
 assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,ar?'ar':'en',reduce?'reduced':'live');
}

(async()=>{
 const b=await chromium.launch();
 try{
  await run(b,1366,768,false,false);
  await run(b,390,844,true,false);
  await run(b,844,390,false,true);
  await run(b,320,568,true,true);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
