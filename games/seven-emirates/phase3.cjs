// Isolated browser records exercise reward eligibility without editing the actual games.
const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
 try{
 const errors=[];
 const p=await b.newPage({hasTouch:true,reducedMotion:'reduce',viewport:{width:1366,height:768}});
 p.on('pageerror',err=>errors.push(err.message.slice(0,120)));
 p.setDefaultTimeout(20000);
 await p.goto(process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html');
 const open=()=>p.locator('#prologue').isVisible();
 const reward=()=>p.locator('#memory').isVisible();
 assert(await open());
 await p.tap('#openingLang');assert.equal(await p.locator('html').getAttribute('lang'),'ar');await p.tap('#skip');
 await p.reload();assert(!await open());
 await p.tap('#info');await p.tap('#again');assert(await open());
 await p.keyboard.press('Escape');
 assert(!await open()&&await p.locator('#viewChange').isHidden());
 const launchDubai=async()=>{
   await p.keyboard.press('2');await p.tap('#play');
   await p.waitForSelector('#curtain[hidden]',{state:'attached'});
   assert(await p.frameLocator('#screen iframe').locator('button').count()>0)
 };
 await launchDubai();await p.tap('#back');
 assert(!await reward()&&await p.locator('#viewChange').isHidden());
 await launchDubai();
 await p.evaluate(()=>document.querySelector('#screen iframe').contentWindow.localStorage.setItem('sevenEmirates:powerUnderPressure:best:v1','2'));
 await p.tap('#back');assert(await reward()&&await p.locator('#revisit').isHidden());
 await p.keyboard.press('Escape');await p.reload();
 await p.keyboard.press('2');
 assert(!await reward()&&await p.locator('#viewChange').isVisible());
 assert.equal(await p.locator('#newTitle').textContent(),'');
 await launchDubai();await p.tap('#back');assert(!await reward());
 await p.evaluate(()=>localStorage.setItem('sevenEmirates:inletSurvey:complete:v1','done'));await p.reload();
 await p.keyboard.press('2');
 await p.emulateMedia({reducedMotion:'no-preference'});
 await p.tap('#viewChange');await p.tap('#revisit');
 assert(await reward()&&await p.locator('#revisit').isVisible());
 assert.equal(await p.locator('#newTitle').textContent(),'A smarter skyline');
 assert.equal(await p.locator('#panorama').getAttribute('src'),await p.locator('#photo').getAttribute('src'));
 await p.tap('#continueTrip');
 await p.evaluate(()=>document.fonts.ready);
 for(const [width,height] of [[320,568],[390,844],[640,360],[812,375],[768,1024],[800,600],[960,960],[1280,720],[1440,840],[2560,1080]]){
   await p.setViewportSize({width,height});
   const issues=await p.evaluate(()=>{
     const $=id=>document.getElementById(id),introLayer=$('prologue'),memory=$('memory');
     const problems=[];
     function check(...ids){
       let previous;
       for(const id of ids){
         const box=$(id).getBoundingClientRect();
         if(box.bottom>innerHeight+1||box.top<0||box.left<0||box.right>innerWidth+1||box.height<1)problems.push([id,ar,'bounds']);
         if(previous&&previous.bottom>box.top+1&&previous.top<box.bottom-1&&previous.right>box.left+1&&previous.left<box.right-1)problems.push([id,ar,'overlap']);
         previous=box
       }
     }
     for(const ar of [true,false]){
       $('lang').click();$('info').click();$('again').click();introLayer.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=8000});
       check('mark','trail','welcome','purpose','startAtlas');check('skip');$('skip').click();
       for(const i of [0,1]){
         $('markers').children[i].click();$('viewChange').click();memory.getAnimations({subtree:true}).forEach(a=>a.finish());
         check('locationTag','accomplishment','newTitle','newLesson','memoryActions');check('continueTrip','revisit');
         $('continueTrip').click()
       }
     }
     return problems
   });
   if(issues.length)errors.push([width,height,...issues])
 }
 console.log(JSON.stringify(errors).slice(0,700));
 assert.equal(errors.length,0);
 console.log('PASS intro, language, skip, replay, Dubai mission launch, early exit, simulated result, earned return, persisted scene, repeat return, reduced motion, EN/AR layout')
 }finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,400));process.exit(1)})
