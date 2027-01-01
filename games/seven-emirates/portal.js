// Map-first presentation. A normal atlas or a deep link from the full book keeps its original flow.
const chapterMedia = @chaptermedia@;
const chapterStories = [
 [79,84,"What’s polluting the mangrove channels?","ما الذي يلوّث قنوات القرم؟"],
 [25,78,"Why is a Dubai office using so much power?","لماذا يستهلك أحد مكاتب دبي كل هذه الطاقة؟"],
 [72,84,"Can yesterday’s waste become something new?","هل يمكن تحويل نفايات الأمس إلى شيء جديد؟"],
 [77,70,"What happens when the mountain flowers disappear?","ماذا يحدث عندما تختفي زهور الجبل؟"],
 [70,56,"Can you bring a silent oyster bed back to life?","هل يمكنك إعادة الحياة إلى مغاص اللؤلؤ؟"],
 [37,79,"Can you reach the campers before the flood?","هل يمكنك الوصول إلى المخيّمين قبل السيل؟"],
 [68,81,"Can a growing city protect its coast and save water?","هل يمكن لمدينة تنمو أن تحمي ساحلها وتوفّر المياه؟"]
];
const paper=$('paper'), clip=$('paperFilm');
let showTimer, endTimer, revealTimer, targetButton, chapterRun=0;
function visit(i,user){
 pick(i,user);
 if(combined) openChapter()
}
function openChapter(){
 if(game||paper.open||document.querySelector('dialog[open]')) return;
 const run=++chapterRun;
 pauseScene();
 const [x,y,en,arabic]=chapterStories[sel], [movie,still]=chapterMedia[sel];
 const pin=buttons[sel].getBoundingClientRect();
 const origin=pin.width ? (pin.left+pin.width/2)+'px '+(pin.top+pin.height/2)+'px' : '50% 50%';
 clearAim();zoomGap=0;
 $('paperIndex').textContent=t('Chapter ','الفصل ')+fmt('0'+(sel+1)+' / 07');
 $('paperName').textContent=reg[sel][ar?1:0];
 $('paperQuestion').textContent=t(en,arabic);
 $('paperSkip').textContent=t('Skip to mission','تخطّي إلى المهمة');
 $('paperBack').textContent=t('Back to map','العودة إلى الخريطة');
 $('paperStill').src=still;
 const seal=$('paperSeal');
 seal.style.left=x+'%';seal.style.top=y+'%';
 seal.querySelector('span').textContent=t('Enter mission','ابدئي المهمة');
 seal.setAttribute('aria-label',t('Enter mission','ابدئي المهمة')+' · '+reg[sel][ar?3:2]);
 seal.hidden=true;
 paper.showModal();
 const reveal=()=>{
  if(!paper.open || !seal.hidden)return;
  clearTimeout(revealTimer);seal.hidden=false;paper.classList.add('read');
  $('paperSkip').hidden=true;
  if(document.activeElement!==$('paperBack'))seal.focus({preventScroll:true})
 };
 $('paperSkip').hidden=false;
 $('paperSkip').focus({preventScroll:true});
 if(reduce.matches){reveal();return}
 paper.animate([{clipPath:'circle(0 at '+origin+')'},{clipPath:'circle(150vmax at '+origin+')'}],{duration:840,easing:'cubic-bezier(.55,.08,.28,1)'});
 // Let the page settle before placing the compass. Stay here until the student is ready.
 const fallback=()=>{clip.pause();clip.hidden=true;reveal()};
 clip.hidden=false;clip.muted=true;clip.poster=still;
 clip.onended=reveal;clip.onerror=fallback;
 clip.src=movie;clip.playbackRate=.65;
 revealTimer=setTimeout(fallback,5300);
 showTimer=setTimeout(()=>clip.play().catch(()=>{if(run===chapterRun && paper.open)fallback()}),390)
}
function closeChapter(){
 clearTimeout(revealTimer);clearTimeout(showTimer);
 clip.onended=clip.onerror=null;
 if(!paper.open)return;
 paper.close();paper.classList.remove('read');cancelEffects(paper);
 clip.pause();clip.hidden=true;clip.removeAttribute('src');clip.load();
 $('paperSkip').hidden=false;
}
function enterStory(e){
 if(!paper.open)return;
 e.preventDefault();
 const rect=$('paperSeal').getBoundingClientRect();
 closeChapter();launch(e,true);
 if(!reduce.matches){
  const at=rect.width?(rect.left+rect.width/2)+'px '+(rect.top+rect.height/2)+'px':'50% 50%';
  $('journey').animate([{transform:'scale(1.16)',transformOrigin:at,filter:'brightness(1.6)'},{transform:'none',transformOrigin:at,filter:'brightness(1)'}],{duration:900,easing:'ease-out'})
 }
}
function portalLabels(){
 $('intro').textContent=t('Choose an emirate to open its story.','اختاري إمارة لفتح قصّتها.');
 $('play').querySelector('span').textContent=t('Open chapter','افتحي الفصل');
 $('heritage').querySelector('span').textContent=t('Full book','الكتاب الكامل');
 label('heritage',t('Explore UAE heritage in the full book','استكشفي تراث الإمارات في الكتاب الكامل'));
 $('guideText').textContent=t('Select an emirate to open the pop-up book. Follow its compass to play. With the camera on, point and pinch to choose, or spread two hands to zoom. Use 1–7 to browse, then open a chapter.','اختاري إمارة لفتح الكتاب المجسّم، ثم اتبعي البوصلة لبدء المهمة. مع الكاميرا، أشيري ثم ضمّي الإبهام والسبابة للاختيار أو باعدي بين يديك للتكبير. استخدمي الأرقام ١–٧ لتصفّح الإمارات.');
 handLabels()
}
function invitationLabels(){
 $('welcome').innerHTML=t('Seven Emirates.<br><em>One future.</em>','سبع إمارات.<br><em>مستقبل واحد.</em>');
 $('purpose').textContent=t('Light up the UAE. Choose an emirate, open its story and take on a mission to protect it.','أضيئي خريطة الإمارات. اختاري إمارة وافتحي قصّتها وانطلقي في مهمة لحمايتها.');
 $('startAtlas').innerHTML=t('Light up the map','أضيئي الخريطة')+arrow;
 handLabels()
}
function initPortal(){
 document.body.classList.add('combined');
 $('mapHands').hidden=$('openingHands').hidden=false;
 $('heritage').hidden=!localGames;
 $('heritage').onclick=()=>{stopHands();window.top.location.href='/eco-journey?heritage=1'};
 $('paperSeal').onclick=$('paperSkip').onclick=enterStory;
 $('paperBack').onclick=()=>{closeChapter();syncHavens();buttons[sel].focus({preventScroll:true})};
 paper.oncancel=e=>{e.preventDefault();$('paperBack').click()};
 $('startAtlas').onclick=ignite;
 $('openingHands').onclick=$('mapHands').onclick=toggleHands;
 window.addEventListener('pagehide',stopHands);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHands()});
}

// A live filament between fingertips becomes seven arcs ending at the actual map capitals.
let threadFrame=0, litAt=0, tips=null, spreadStart=null, grabTime=0, zoomGap=0;
function startThread(){
 stopThread();
 const canvas=$('thread'),c=context2d(canvas);
 if(!c||reduce.matches)return;
 canvas.hidden=false;
 const dust=Array.from({length:115},(_,i)=>[Math.sin(i*423.1)*.49+.5,Math.cos(i*42.67)*.48+.5,(i%11+3)/10]);
 let last=0;
 function draw(now){
  if(!introLayer.open)return;
  threadFrame=requestAnimationFrame(draw);
  if(now-last<30)return;
  last=now;
  const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio,1.5);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   c.setTransform(dpr,0,0,dpr,0,0)
  }
  c.clearRect(0,0,w,h);
  const box=$('projection').getBoundingClientRect(),sx=box.width/1080, mx=box.left+box.width/2,my=box.top+box.height/2;
  const time=now/1000, age=litAt?now-litAt:0;
  c.globalCompositeOperation='lighter';
  function spark(x,y,r,a){
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,'#fff9d4');g.addColorStop(.11,'#ffcf73');g.addColorStop(.4,'#ff932c48');g.addColorStop(1,'#fe772000');
   c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  for(const [x,y,r] of dust){
   c.globalAlpha=.22+.21*Math.cos(2*time+x*50);
   c.fillStyle='#ffdf95';c.beginPath();c.arc(x*w+9*Math.cos(time*r),((y*h-time*r*5)%h+h)%h,r,0,7);c.fill()
  }
  const half=sx*(142+Math.sin(time*1.9)*13+Math.min(age*.16,77));
  const [a,b]=tips||[{x:mx-half,y:my+sx*100},{x:mx+half,y:my-sx*89}];
  const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  function strand(start,finish,rise,progress,opacity,phase){
   const dx=finish.x-start.x,dy=finish.y-start.y;
   function point(u,v=0){
    const lift=Math.sin(Math.PI*u);
    return [start.x+dx*u+v*lift,start.y+dy*u+lift*(rise+v+4*Math.cos(time*2+u*9+phase))]
   }
   for(let j=0;j<4;j++){
    c.beginPath();
    for(let n=0;n<=52;n++){
     const u=n*progress/52;
     c.lineTo(...point(u,j<2?0:Math.sin(phase+j*3+u*8+time*2)*8))
    }
    c.globalAlpha=opacity*[.14,.92,.46,.35][j];
    c.lineWidth=[7,1.55,.8,.65][j];c.strokeStyle=j===1?'#fff0ab':'#ffa337';c.stroke()
   }
   for(let j=0;j<55;j++){
    const u=(time*.17+j*.618)%1;
    if(u>progress)continue;
    const [x,y]=point(u,Math.cos(83*j+time)*(3+j%17));
    c.globalAlpha=opacity*(.54+.42*Math.sin(time*3+j));
    c.fillStyle='#ffd26f';c.fillRect(x,y,j%3===0?2:1,1.5)
   }
   spark(...point(progress),22,opacity)
  }
  if(age<1300){
   const alpha=clamp((1300-age)/900,0,1);
   strand(a,b,tips?5:-13,1,alpha,0);
   spark(a.x,a.y,38,alpha);spark(b.x,b.y,38,alpha);
   if(tips && !age){
    c.globalAlpha=.9;c.strokeStyle=spreadStart===null?'#ffcb74':'#6affe2';c.lineWidth=2;
    for(const tip of tips){
     c.beginPath();c.arc(tip.x,tip.y,spreadStart===null?19:12,0,Math.PI*2);c.stroke()
    }
   }
  }
  if(age>0){
   reg.forEach((r,i)=>{
    const p=(age-140*i)/950;if(p<0||p>2.7)return;
    const end={x:mx+r[7]*sx,y:my+r[8]*sx};
    const alpha=clamp(2.7-p,0,1);
    strand(mid,end,(i-3)*sx*52,1-Math.pow(1-Math.min(p,1),2),alpha,i);
    if(p>=1)spark(end.x,end.y,54,alpha*.64)
   });
   spark(mid.x,mid.y,Math.min(age*.4,170),clamp(1-age/1450,0,1))
  }
  c.globalAlpha=1
 }
 threadFrame=requestAnimationFrame(draw)
}
function stopThread(){
 clearTimeout(lostPairTimer);lostPairTimer=undefined;handCue='raise';
 cancelAnimationFrame(threadFrame);clearTimeout(endTimer);litAt=0;tips=null;spreadStart=null;grabTime=0;zoomGap=0;
 $('thread').hidden=true;introLayer.classList.remove('lit');
 $('startAtlas').disabled=false;
}
function ignite(){
 if(!introLayer.open||litAt)return;
 waitForRelease=!!tips;
 clearTimeout(lostPairTimer);lostPairTimer=undefined;
 if(reduce.matches||$('thread').hidden){endIntro();return}
 litAt=performance.now();introLayer.classList.add('lit');
 $('startAtlas').disabled=true;endTimer=setTimeout(endIntro,3550)
}

let runtime=null,handState='off',handGeneration=0,noticeTimer;
const handIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v8l2-2a1.8 1.8 0 0 1 3 2l-5 7q-1 2-4 2H9q-4 0-4-5Z"/></svg>';
// Gate the next cue on what the camera can see, including a brief occlusion allowance.
let handCue='raise', lostPairTimer, waitForRelease=false;
function coach(cue,force=false){
 if(!force && cue===handCue)return;
 handCue=cue;
 const steps={
  raise:['Raise both hands in front of the camera.','ارفعي يديك أمام الكاميرا.'],
  one:['One hand in view. Raise your other hand too.','تظهر يد واحدة. ارفعي اليد الأخرى أيضًا.'],
  pinch:['Both hands in view. Touch each thumb to its index finger.','تظهر اليدان. ضمّي الإبهام والسبابة في كل يد.'],
  nearer:['Bring your hands closer together, then pinch.','قرّبي يديك من بعضهما ثم ضمّي الإبهام والسبابة في كل يد.'],
  pull:['You’ve caught the light! Pull your hands apart.','أمسكتِ بالضوء! باعدي بين يديك.']
 };
 $('handHint').textContent=t(...steps[cue]);
 $('handCoach').dataset.cue=cue;
}
function handLabels(){
 const active=handState==='active',waiting=['loading','permission'].includes(handState);
 const name=active?t('Stop camera','أوقفي الكاميرا'):waiting?t('Cancel','إلغاء'):t('Use hands','استخدمي يديك');
 for(const id of ['openingHands','mapHands']){
  const b=$(id);
  b.innerHTML=handIcon+'<span>'+name+'</span>';b.setAttribute('aria-pressed',String(active));
  label(id,active?name:waiting?name:t('Use hand gestures with camera','استخدمي الكاميرا للتحكّم بالإيماءات'))
 }
 const hint=handState==='error'?t('Camera unavailable. You can still tap to play.','الكاميرا غير متاحة. يمكنك المتابعة باللمس.'):
 waiting?t('Preparing camera… Allow access when asked.','جارٍ تجهيز الكاميرا… اسمحي بالوصول عند الطلب.'):
 t('Optional camera · Hand tracking stays on this device.','الكاميرا اختيارية · تتم معالجة الحركات على هذا الجهاز فقط.');
 $('handCoach').hidden=!active;
 if(!active){clearTimeout(lostPairTimer);lostPairTimer=undefined;handCue='raise';waitForRelease=false}
 if(active)coach(handCue,true);else $('handHint').textContent=hint;
 const status=$('handStatus');clearTimeout(noticeTimer);
 status.hidden=handState==='off'||introLayer.open;
 status.textContent=active?t('Point and pinch to choose · Spread hands to zoom','أشيري واضغطي للاختيار · باعدي بين يديك للتكبير'):hint;
 if(!waiting)noticeTimer=setTimeout(()=>status.hidden=true,4200)
}
function clearAim(){
 $('finger').hidden=true;
 targetButton?.classList.remove('aim');targetButton=null;
 if(hover!==-1){hover=-1;tint()}
}
function stopHands(){
 handGeneration++;runtime?.stop();runtime=null;handState='off';tips=null;spreadStart=null;grabTime=0;zoomGap=0;
 clearAim();handLabels()
}
async function toggleHands(){
 if(runtime||handState==='loading'){stopHands();return}
 const id=++handGeneration;
 handState='loading';handLabels();
 try{
  const {camera}=await import('@hands@');
  if(id!==handGeneration)return;
  runtime=camera(onHands,state=>{
   if(id!==handGeneration)return;
   handState=state;
   if(state==='off'||state==='error'){runtime=null;clearAim();tips=null;spreadStart=null;zoomGap=0}
   handLabels()
  });
  await runtime.start($('handInput'))
 }catch{
  if(id===handGeneration){stopHands();handState='error';handLabels()}
 }
}
function onHands(action){
 if(handState!=='active'||game)return;
 const opening=introLayer.open, modal=document.querySelector('dialog[open]:not(#prologue):not(#paper)');
 if(modal||litAt){
  clearAim();zoomGap=0;spreadStart=null;grabTime=0;
  if(litAt && action.type!=='pair')waitForRelease=false;
  return
 }
 if(waitForRelease){
  if(action.type==='pair')return;
  waitForRelease=false
 }
 if(action.type==='pair'){
  clearTimeout(lostPairTimer);lostPairTimer=undefined;
  clearAim();
  const [a,b]=action.points, gap=Math.hypot(a.x-b.x,a.y-b.y);
  if(opening){
   tips=action.points;noteActivity();
   if(spreadStart!==null){
    if(gap>spreadStart+innerWidth*.16)ignite();
   }else if(gap>innerWidth*.72){
    grabTime=0;coach('nearer')
   }else{
    coach('pinch');
    if(!action.held)grabTime=0;
    else if(!grabTime)grabTime=performance.now();
    else if(performance.now()-grabTime>100){spreadStart=gap;coach('pull')}
   }
  }else if(!paper.open && gap>innerWidth*.1){
   if(zoomGap && Math.abs(gap-zoomGap)>innerWidth*.018){
    const r=$('map').getBoundingClientRect();
    magnify(clamp(gap/zoomGap,.82,1.22),(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);noteActivity()
   }else if(zoomGap)return;
   zoomGap=gap
  }else zoomGap=0;
  return
 }
 if(opening){
  const cue=action.type==='point'||action.visible?'one':'raise';
  if(tips){
   // A dropped frame must not cancel the student's pull or press a control.
   if(!lostPairTimer)lostPairTimer=setTimeout(()=>{
    lostPairTimer=undefined;tips=null;spreadStart=null;grabTime=0;
    if(introLayer.open && !litAt && handState==='active')coach(cue)
   },250);
   clearAim();return
  }
  coach(cue)
 }
 tips=null;zoomGap=0;spreadStart=null;grabTime=0;
 if(action.type!=='point'){clearAim();return}
 const {x,y}=action.point, finger=$('finger');
 const layer=opening?introLayer:paper.open?paper:document.body;
 if(finger.parentElement!==layer)layer.append(finger);
 finger.hidden=false;finger.style.left=x+'px';finger.style.top=y+'px';
 const el=document.elementFromPoint(x,y);
 let button=el?.closest('button,#play');
 // Small, non-overlapping tolerance for a shaky fingertip at the edge of a pin.
 if(!button && !opening && (paper.open||el?.closest('#map'))){
  let closest=paper.open?22:11;
  for(const candidate of paper.open?[$('paperSeal')]:buttons){
   if(candidate.hidden)continue;
   const r=candidate.getBoundingClientRect();
   const distance=Math.hypot(x-clamp(x,r.left,r.right),y-clamp(y,r.top,r.bottom));
   if(distance<closest){closest=distance;button=candidate}
  }
 }
 const onMap=!opening&&!paper.open&&el?.closest('#map');
 const town=el?.closest('[data-region]');
 let region=town?Number(town.dataset.region):onMap&&!button?hit(...coord({clientX:x,clientY:y})):-1;
 if(button&&buttons.includes(button))region=buttons.indexOf(button);
 if(targetButton!==button){
  targetButton?.classList.remove('aim');targetButton=button;button?.classList.add('aim')
 }
 if(hover!==region){hover=region;tint();noteActivity()}
 if(action.click){
  noteActivity();clearAim();
  if(button)button.click();else if(region>=0)visit(region,true)
 }
}
