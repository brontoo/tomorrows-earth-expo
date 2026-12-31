const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-gpu']});
 try{
 const p=await b.newPage({reducedMotion:'reduce',viewport:{width:1280,height:800}});
 p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,155)));
 const url=process.env.ATLAS_URL||'http://127.0.0.1:8179/games/seven-emirates/index.html';
 await p.goto(url);
 await p.evaluate(()=>endIntro());
 assert.equal(await p.evaluate(()=>localGames),true);
 const count=()=>p.evaluate(()=>passportState.filter(Boolean).length);
 assert.equal(await count(),0);
 // Test fixture records only in this new, disposable browser context.
 await p.evaluate(()=>{
   for (const i of [1,2,5,6])localStorage.setItem(keys[i],'0');
   localStorage.setItem(keys[4],JSON.stringify({history:true,survey:false,score:12}));
   localStorage.setItem(keys[2],'1');localStorage.setItem(keys[3],'5');refreshBook();
 });
 assert.equal(await count(),0);
 await p.evaluate(()=>{
   for(const i of [1,2,5,6]) localStorage.setItem(keys[i],i===2?'2':'1');
   localStorage.setItem(keys[4],JSON.stringify({history:true,survey:true,score:9}));
   refreshBook()
 });
 assert.equal(await count(),5);
 await p.evaluate(()=>{localStorage.removeItem(keys[3]);pick(3,false);$('play').click()});
 await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 assert.equal(await count(),5);
 for(const [id,expected] of [['night',5],['eco',5],['eco',5],['burn',6]]){
   await p.evaluate(id=>game.contentDocument.getElementById(id).dataset.phase='award',id);
   assert.equal(await count(),expected);
 }
 await p.evaluate(()=>{leaveMission();pick(0,false);$('play').click()});
 await p.waitForSelector('#curtain[hidden]',{state:'attached'});
 assert.equal(await count(),6);
 await p.evaluate(()=>{const doc=game.contentDocument,button=doc.createElement('button');button.dataset.do='free';doc.body.append(button)});
 assert.equal(await count(),7);
 await p.evaluate(()=>leaveMission());
 assert(await p.evaluate(()=>memory.open&&sceneId===0));
 await p.evaluate(()=>leaveHaven());await p.reload();
 assert.equal(await count(),7);
 await p.evaluate(()=>openBook());assert.equal(await p.locator('#shelf .done').count(),7);
 console.log('PASS fresh profile, partial/malformed records, award screen fixtures, duplicate Ajman awards, return, persisted stamp shelf');
 }finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,350));process.exit(1)})
