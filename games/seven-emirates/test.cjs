const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--disable-gpu']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:"reduce",viewport:{width:1536,height:900}});
 p.on("pageerror",e=>console.log("ERROR",e.message.slice(0,210)));
 p.setDefaultTimeout(12000);
 await p.setContent(require('fs').readFileSync(process.env.ATLAS_FILE||'Atlas.html','utf8'));await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>endIntro());
 const coords=require('fs').readFileSync('qa.txt','utf8').split('\n').slice(1,21).map(s=>s.split(' ').slice(-3).map(Number));
 const urls=require('fs').readFileSync('urls','utf8').trim().split('\n');
 for(const [x,y,id] of coords)assert.equal(await p.evaluate(([x,y])=>hit(...P(x,y)),[x,y]),id);
 console.log('20 locations passed');
 const land=await p.evaluate(()=>P(0,80));await p.keyboard.press('2');await p.mouse.click(...land);assert.equal(await p.evaluate(()=>sel),0);
 await p.tap('#info');await p.tap('#list button:nth-child(4)');assert.equal(await p.evaluate(()=>sel),3);
 await p.tap('#next');assert.equal(await p.evaluate(()=>sel),4);await p.tap('#prev');assert.equal(await p.evaluate(()=>sel),3);
 await p.tap('#plus');assert(await p.evaluate(()=>zoom>1));await p.mouse.move(920,430);await p.mouse.down();await p.mouse.move(855,410,{steps:4});await p.mouse.up();assert(await p.evaluate(()=>cx>0));
 await p.tap('#all');await p.tap('#east');assert.equal(await p.evaluate(()=>mode),'east');await p.tap('#all');
 console.log('Region click, map guide, next, previous, zoom, pan, reset passed');
 for (let [width,height] of [[1536,900],[1920,1080],[1280,720],[1024,768],[1366,768],[1440,900],[2560,1080],[1220,640],[820,1040],[800,600],[600,800],[390,844],[320,568],[450,900]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(95);
  for(let lang of ['en','ar']){
    const result=await p.evaluate((urls)=>{
      let errors=[],r=e=>e.getBoundingClientRect(),over=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
      setView('all',true);
      for(let [i,b] of buttons.entries()){
        let o=r(b);
        if(!o.width||!b.contains(document.elementFromPoint(o.x+o.width/2,o.y+o.height/2)))errors.push('covered'+i);
        if(over(o,r($('heading'))))errors.push('title'+i);
        for (let j=0;j<i;j++)if(over(o,r(buttons[j])))errors.push('clash'+i+j);
        b.click();if(sel!==i||$('play').href!==urls[i])errors.push("url"+i);
        if(over(r($('mission')),r($('source')))&&!compact())errors.push('src'+i+':'+Math.round(r($('mission')).bottom-r($('source')).top));
        if(over(r($('mission')),r($('heading'))))errors.push('titlemission'+i);
        if(r($('play')).bottom>r($('mission')).bottom||r($('mission')).bottom>r($('atlas')).bottom)errors.push('over'+i);
      }
      setView('east',true);
      for(let [i,b] of buttons.entries()){
        let o=r(b);if(!o.width)continue;
        if(!b.contains(document.elementFromPoint(o.x+o.width/2,o.y+o.height/2)))errors.push('eastcovered'+i);
        if(over(o,r($('heading'))))errors.push('easttitle'+i);
        for (let j=0;j<i;j++)if(over(o,r(buttons[j])))errors.push('eastclash'+i+j);
      }
      setView('all',true);$('lang').click();
      return errors
    },urls);
    assert.deepEqual(result,[],[width,height,lang,result].join(' '));
  }
 }
 console.log('layout checks complete')
 }finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,350));process.exit(1)})
