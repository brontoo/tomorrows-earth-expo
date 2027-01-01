const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-gpu']});
 try{
 const p=await b.newPage({reducedMotion:'reduce',viewport:{width:1280,height:800}});
 p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,155)));
 const url=process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html';
 await p.goto(url);
 await p.click('#skip');
 const keys=['inletSurvey:complete:v1','powerUnderPressure:best:v1','wasteWarriors:best:v2','natureLab:awards:v1','pearlDiver:best:v1','beforeTheFlood:best:v1','fujairah2050:best:v1'].map(k=>'sevenEmirates:'+k);
 const start=async i=>{await p.keyboard.press(String(i+1));await p.click('#play')};

 const count=()=>p.locator('#markers .done').count();
 assert.equal(await count(),0);
 // Test fixture records only in this new, disposable browser context.
 await p.evaluate(keys=>{
   for (const i of [1,2,5,6])localStorage.setItem(keys[i],'0');
   localStorage.setItem(keys[4],JSON.stringify({history:true,survey:false,score:12}));
   localStorage.setItem(keys[2],'1');localStorage.setItem(keys[3],'5');
 },keys);await p.reload();
 assert.equal(await count(),0);
 await p.evaluate(keys=>{
   for(const i of [1,2,5,6]) localStorage.setItem(keys[i],i===2?'2':'1');
   localStorage.setItem(keys[4],JSON.stringify({history:true,survey:true,score:9}));
 },keys);await p.reload();
 assert.equal(await count(),5);
 await p.evaluate(key=>localStorage.removeItem(key),keys[3]);await start(3);
 await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 assert.equal(await count(),5);
 for(const [id,expected] of [['night',5],['eco',5],['eco',5],['burn',6]]){
   await p.evaluate(id=>document.querySelector('#screen iframe').contentDocument.getElementById(id).dataset.phase='award',id);
   assert.equal(await count(),expected);
 }
 await p.click('#back');
 assert.equal(await p.locator('#newTitle').textContent(),'The valley blooms');
 await p.click('#continueTrip');await start(0);
 await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 assert.equal(await count(),6);
 await p.evaluate(()=>{const doc=document.querySelector('#screen iframe').contentDocument,button=doc.createElement('button');button.dataset.do='free';doc.body.append(button)});
 assert.equal(await count(),7);
 await p.click('#back');
 assert(await p.locator('#memory').isVisible());assert.equal(await p.locator('#newTitle').textContent(),'Life in the mangroves');
 await p.click('#continueTrip');await p.reload();
 assert.equal(await count(),7);
 await p.click('#passport');assert.equal(await p.locator('#shelf .done').count(),7);
 console.log('PASS fresh profile, partial/malformed records, award screen fixtures, duplicate Ajman awards, return, persisted stamp shelf');
 }finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,350));process.exit(1)})
