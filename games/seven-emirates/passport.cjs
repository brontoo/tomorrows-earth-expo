const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html';
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--disable-gpu']});
 try{
 const p=await browser.newPage({viewport:{width:1280,height:760},reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message.slice(0,130)));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,140))});
 p.setDefaultTimeout(22000);
 await p.goto(url);await p.click('#skip');await p.click('#passport');
 assert.equal(await p.locator('#shelf button').count(),7);assert.equal(await p.locator('#shelf .done').count(),0);
 await p.locator('#shelf button').nth(3).click();assert(await p.locator('#viewChange').isHidden());
 await p.evaluate(()=>{
   const names=['inletSurvey:complete:v1','powerUnderPressure:best:v1','wasteWarriors:best:v2','natureLab:awards:v1','pearlDiver:best:v1','beforeTheFlood:best:v1','fujairah2050:best:v1'];
   names.forEach((s,i)=>localStorage.setItem('sevenEmirates:'+s,['done','1','2','7','{"history":true,"survey":true,"score":9}','2','3'][i]))
 });
 const shot=async name=>{if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+name+'.jpg',quality:85})};
 await p.reload();await p.click('#passport');assert.equal(await p.locator('#shelf .done').count(),7);
 await shot('badges');await p.click('#leaveBook');
 for(const [width,height,ar] of [[1280,760,false],[375,740,true]]){
   await p.setViewportSize({width,height});
   if(ar)await p.click('#lang');
   for(let i=0;i<7;i++){
     await p.click('#passport');await p.locator('#shelf button').nth(i).click();
     await p.waitForSelector('#memory[open]');await p.evaluate(()=>document.getElementById('panorama').decode());
     await p.waitForTimeout(200);
     assert.equal(await p.locator('#memory').getAttribute('data-city'),String(i));
     assert(await p.evaluate(()=>{const b=document.querySelector('#continueTrip').getBoundingClientRect();return b.bottom<=innerHeight&&b.left>=0&&document.querySelector('#newTitle').textContent.length>1}));
     if(i>=2)await shot((ar?'ar':'en')+i);
     await p.click('#continueTrip')
   }
 }
 await p.emulateMedia({reducedMotion:'no-preference'});
 await p.click('#viewChange');await p.click('#revisit');await p.waitForTimeout(550);await p.click('#continueTrip');
 assert.deepEqual(errors,[]);console.log('PASS seven badges, earned and unearned actions, 14 scene opens, saved progress, replay, English and Arabic')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,600));process.exit(1)})
