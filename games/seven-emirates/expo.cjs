const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const url=process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const errors=[];
 try{
 const p=await b.newPage({viewport:{width:1440,height:840},reducedMotion:'reduce'});
 p.on('pageerror',e=>{console.log(e.message.slice(0,100));errors.push(e.message.slice(0,130))});
 p.setDefaultTimeout(22000);
 await p.addInitScript(()=>{const real=Date.now;window.advance=0;Date.now=()=>real()+window.advance});
 await p.goto(url,{timeout:45000});
 const click=id=>p.click('#'+id);
 const shot=async id=>{if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+id+'.jpg',quality:90})};
 await click('welcomeExpo');await click('toggleExpo');await shot('welcome');
 assert(await p.evaluate(()=>!!document.fullscreenElement));await click('skip');await click('passport');
 assert(await p.isHidden('#unlocked'));await click('leaveBook');
 console.log('Fullscreen and locked finale passed');
 await p.evaluate(()=>{
   localStorage.setItem('unrelated','keep');
   const keys=['inletSurvey:complete:v1','powerUnderPressure:best:v1','wasteWarriors:best:v2','natureLab:awards:v1','pearlDiver:best:v1','beforeTheFlood:best:v1'];
   keys.forEach((s,i)=>localStorage.setItem('sevenEmirates:'+s,['done','1','2','7','{"history":true,"survey":true,"score":9}','3'][i]))
 });
 await p.reload();await p.keyboard.press('7');await click('play');await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 await p.evaluate(()=>{window.advance+=110000;document.querySelector('iframe').contentDocument.dispatchEvent(new Event('pointerdown'));window.advance+=16000});
 await p.waitForTimeout(1150);assert(!await p.isVisible('#idle'));
 await p.evaluate(()=>document.querySelector('iframe').contentWindow.localStorage.setItem('sevenEmirates:fujairah2050:best:v1','2'));
 await click('back');assert.equal(await p.textContent('#continueTrip'),'Grand finale');
 await click('continueTrip');await p.waitForSelector('#finale.complete');await shot('finish');await click('getAward');
 await p.fill('#student','Sara Al Mansoori');
 for(const language of ['en','ar']){
   if(language==='ar'){await click('awardLang');await p.fill('#student','مريم المنصوري')}
   await p.waitForSelector('#saveAward:enabled');await shot('award'+language);
   const [download]=await Promise.all([p.waitForEvent('download'),click('saveAward')]);
   const data=fs.readFileSync(await download.path());assert.equal(data.readUInt32BE(16),2400);assert.equal(data.readUInt32BE(20),1600);
   assert(!await p.evaluate(()=>JSON.stringify(localStorage).includes(document.querySelector('#student').value)))
 }
 await click('exitAward');assert.equal(await p.inputValue('#student'),'');
 console.log('Seventh award, reduced motion, two certificates and name privacy passed');
 await p.setViewportSize({width:375,height:740});await click('lang');await click('passport');await shot('passport');
 await click('watchFilm');await shot('mobile');await click('filmExit');
 await p.setViewportSize({width:1440,height:840});await click('lang');
 await p.emulateMedia({reducedMotion:'no-preference'});
 await click('passport');await click('watchFilm');
 await p.waitForTimeout(1250);await click('filmPause');await shot('playing');
 assert.equal(await p.textContent('#filmPause'),'Resume');await click('filmPause');
 const places=[];
 for(let i=0;i<7;i++){
  await p.waitForSelector('#finale[data-city="'+i+'"]:not(.complete)',{timeout:9000});
  places.push(await p.textContent('#filmPlace'))
 }
 await p.waitForSelector('#finale.complete',{timeout:7000});assert.equal(new Set(places).size,7);
 await click('filmAgain');await p.waitForTimeout(450);await click('filmExit');console.log('Seven moving scenes and replay passed');
 await p.evaluate(()=>window.advance+=121000);await p.waitForSelector('#idle[open]');await click('stay');
 assert(await p.isHidden('#idle'));await click('passport');await click('claim');await p.fill('#student','Student 7');
 await p.evaluate(()=>window.advance+=121000);await p.waitForSelector('#idle[open]');await p.evaluate(()=>window.advance+=21000);
 await p.waitForSelector('#prologue[open]');assert.equal(await p.inputValue('#student'),'');
 assert.equal(await p.textContent('#startAtlas'),'Continue journey');await click('welcomeReset');await click('cancelReset');assert.equal(await p.textContent('#passport b'),'7/7');
 await click('welcomeReset');await click('confirmReset');assert.equal(await p.textContent('#passport b'),'0/7');
 assert.equal(await p.evaluate(()=>localStorage.getItem('unrelated')),'keep');await click('skip');await p.reload();assert.equal(await p.textContent('#passport b'),'0/7');
 await click('play');await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 await p.evaluate(()=>window.advance+=121000);await p.waitForSelector('#idle[open]');await click('returnNow');
 await p.waitForSelector('#prologue[open]');assert.equal(await p.locator('iframe').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS idle warning, timeout, cancel, scoped reset, reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,490));process.exit(1)})
