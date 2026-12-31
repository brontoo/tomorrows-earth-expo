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
 const run=f=>p.evaluate(f);
 assert(await run(()=>introLayer.open));
 await p.tap('#openingLang');assert(await run(()=>ar&&introLayer.open));await p.tap('#skip');
 await p.reload();assert(await run(()=>!introLayer.open));
 await p.tap('#info');await p.tap('#again');assert(await run(()=>introLayer.open));
 await p.keyboard.press('Escape');
 assert(await run(()=>!introLayer.open&&!passportState[1]&&$('viewChange').hidden));
 const launchDubai=async()=>{
   await run(()=>{pick(1,true);$('play').click()});
   await p.waitForSelector('#curtain[hidden]',{state:'attached'});
   assert(await run(()=>game.contentDocument.querySelector('button')!=null))
 };
 await launchDubai();await p.tap('#back');
 assert(await run(()=>!memory.open&&$('viewChange').hidden));
 await launchDubai();
 await run(()=>{game.contentWindow.localStorage.setItem(keys[1],'2')});
 await p.tap('#back');assert(await run(()=>memory.open&&sceneId===1&&$('revisit').hidden));
 await p.keyboard.press('Escape');await p.reload();
 await run(()=>pick(1,false));
 assert(await run(()=>!memory.open&&passportState[1]&&!$('viewChange').hidden&&$('photo').src===landscapes[1]));
 await launchDubai();await p.tap('#back');assert(await run(()=>!memory.open));
 await run(()=>{save(0,'done');refreshBook()});
 await p.emulateMedia({reducedMotion:'no-preference'});
 await p.tap('#viewChange');await p.tap('#revisit');
 assert(await run(()=>memory.open&&sceneId===1&&!$('revisit').hidden));
 await p.tap('#continueTrip');
 await run(()=>document.fonts.ready);
 for(const [width,height] of [[320,568],[390,844],[640,360],[812,375],[768,1024],[800,600],[960,960],[1280,720],[1440,840],[2560,1080]]){
   await p.setViewportSize({width,height});
   const issues=await run(()=>{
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
     for(const lang of [true,false]){
       ar=lang;language();openIntro();introLayer.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=8000});
       check('mark','trail','welcome','purpose','startAtlas');check('skip');endIntro();
       for(const i of [0,1]){
         pick(i,false);showHaven(i,false);memory.getAnimations({subtree:true}).forEach(a=>a.finish());
         check('locationTag','accomplishment','newTitle','newLesson','memoryActions');check('continueTrip','revisit');
         leaveHaven()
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
