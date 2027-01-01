// The map can run either next to the seven games, or as a standalone preview.
const offline=document.documentElement.hasAttribute("data-offline");
const localGames=offline||/^https?:$/.test(location.protocol)&&/\/games\/seven-emirates\/(index\.html)?$/.test(location.pathname);
const keys=["inletSurvey:complete:v1","powerUnderPressure:best:v1","wasteWarriors:best:v2","natureLab:awards:v1","pearlDiver:best:v1","beforeTheFlood:best:v1","fujairah2050:best:v1"].map(key=>"sevenEmirates:"+key);
let assetScript=null, game=null, available=localGames, passportState=[], cache={},txn=0,flight,ride,watch,timeout,readyTimer,screenScroll=0;
function read(i){
 if(!localGames)return null;
 if(!available)return cache[i];
 try{return localStorage.getItem(keys[i])}catch{available=false;return cache[i]}
}
function save(i,value){
 cache[i]=value;
 try{localStorage.setItem(keys[i],value)}catch{available=false}
}
function stamped(i){
 const v=read(i);
 if(i===0)return v==='done';
 if(i===3)return v==='7';
 if(i===2)return /^[23]$/.test(v);
 if(i===4){
   try{const data=JSON.parse(v);return data?.history===true&&data.survey===true&&[9,12].includes(data.score)}catch{return false}
 }
 return /^[123]$/.test(v);
}
let unlockedAtStart=false;
function refreshBook(){
 passportState=reg.map((r,i)=>stamped(i));
 const count=passportState.filter(Boolean).length;
 updateExpo();
 if(count!==7){closeFilm();closeAward()}
 $('passport').querySelector('span').textContent=t('Passport','جوازي');
 $('passport').querySelector('b').textContent=localGames?fmt(count+'/7'):'';
 label('passport',t('Environmental Passport','جواز السفر البيئي'));
 $('passportTitle').textContent=t('Environmental Passport','جواز السفر البيئي');
 $('progressNote').textContent=!localGames?t('This preview opens the games online. Open the complete edition to collect stamps on this map.','تفتح المعاينة الألعاب عبر الإنترنت. افتحي النسخة الكاملة لجمع الأختام على الخريطة.'):
 !available?t('Storage is unavailable. New map stamps may only last for this visit.','التخزين غير متاح. قد تبقى الأختام الجديدة لهذه الزيارة فقط.'):
 count===7?t('All seven missions complete on this browser!','أكملتِ المهمات السبع في هذا المتصفّح!'):
 t('Complete a mission to earn its badge. Select an earned badge to see your impact.','أكملي مهمة لتحصلي على شارتها. اختاري شارةً حصلتِ عليها لتشاهدي أثر قراراتكِ.');
 label('leaveBook',t('Close','إغلاق'));
 syncHavens();tint();
 if($('collection').open)renderPassport();
 const win=t('Badge earned','حصلتِ على شارة');
 $('seal').textContent='✓ '+win;$('seal').hidden=!passportState[sel];
 buttons.forEach((b,i)=>{
   b.classList.toggle('done',passportState[i]);
   b.setAttribute('aria-label',reg[i][ar?1:0]+(passportState[i]?' · '+win:''));
 });
 if(game){
   const first=passportState[sel]&&!$('status').textContent;
   $('status').textContent=passportState[sel]?'✓ '+win:'';
   if(first&&!reduce.matches&&$('curtain').hidden)$('status').animate([{opacity:0,transform:'scale(1.18)'},{opacity:1,transform:'scale(1)'}],{duration:360,easing:'ease-out'});
 }
}
$('passport').onclick=openBook;$('leaveBook').onclick=()=>$('collection').close();
window.addEventListener('storage',refreshBook);window.addEventListener('pageshow',refreshBook);
function watchAwards(doc){
 // Only actual result screens count. No visit, replay, or launch produces a stamp.
 if(sel!==0&&sel!==3)return;
 const check=()=>{
   if(sel===0&&doc.querySelector('[data-do="free"]')&&!stamped(0)){save(0,'done');refreshBook()}
   if(sel===3){
     const saved=read(3),mask=/^[0-7]$/.test(saved)?Number(saved):0;
     const total=['eco','burn','night'].reduce((v,id,i)=>doc.getElementById(id)?.dataset.phase==='award'?v|(1<<i):v,mask);
     if(total!==mask){save(3,String(total));refreshBook()}
   }
 };
 watch=new MutationObserver(check);
 if(sel===0)watch.observe(doc.body,{childList:true,subtree:true});
 else for(const id of ['eco','burn','night']){
   const el=doc.getElementById(id);if(el)watch.observe(el,{attributes:true,attributeFilter:['data-phase']});
 }
 check();
}
const textForFlight=[
 ['Following the mangrove channels','نحلّق فوق قنوات القرم'],
 ['Approaching the office tower','نقترب من برج المكاتب'],
 ['Entering the recycling plant','ندخل مصنع إعادة التدوير'],
 ['Climbing into the hills of Masfout','نصعد إلى جبال مصفوت'],
 ['Sailing towards the oyster beds','نبحر نحو مغاصات اللؤلؤ'],
 ['Following the wadi into the mountains','نتبع مجرى الوادي بين الجبال'],
 ['Arriving on the Gulf of Oman','نصل إلى ساحل خليج عُمان']
];
const focusPoints=[[38.242,5.052],[128.038,-78.635],[139.897,-93.724],[211.628,-36.484],[156.731,-118.271],[205,-149],[234.588,-71.628]];
const cameraMoves=[[53,58],[52,35],[66,46],[39,56],[57,67],[70,53],[60,62]];
function failLaunch(){
 if(!game)return;
 $('direct').hidden=false;$('glow').hidden=true;
 $('wait').textContent=t('Taking longer than expected. You can open the mission directly.','يستغرق التحميل وقتاً أطول. يمكنك فتح المهمة مباشرة.');
}
function leaveMission(){
 if(!game)return;
 ++txn;clearTimeout(timeout);clearTimeout(readyTimer);watch?.disconnect();watch=null;
 assetScript?.remove();assetScript=null;game.remove();game=null;
 for(const el of document.querySelectorAll('#markers,#wires,#topos,#heading,#compass,#scale,#tools,#mission,#atlas header,#source'))cancelEffects(el);
 ride?.cancel();flight?.cancel();
 cancelEffects($('journey'));
 $('journey').hidden=true;$('screen').inert=false;$('atlas').inert=false;document.body.classList.remove('travel');
 window.scrollTo(0,screenScroll);
 if(!reduce.matches)$('atlas').animate([{opacity:.4,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:460,easing:'cubic-bezier(.22,.7,.3,1)'});
 refreshBook();wake();$('play').focus({preventScroll:true});
 if(!returning&&!unlockedAtStart&&passportState[sel])showHaven(sel,true);
}
function launch(e,fromChapter=false){
 if(!fromChapter&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
 e.preventDefault();if(game)return;
 if(combined)stopHands();
 const ticket=++txn, index=sel, r=reg[index], url=localGames&&!offline?new URL('../'+r[6]+'/index.html',location.href).href:$('play').href;
 const langURL=url+(ar?'?lang=ar':'');
 unlockedAtStart=passportState[index];pauseScene();screenScroll=scrollY;
 if(compact()&&scrollY>0)window.scrollTo(0,0);
 travelLight(index);
 const hold=reduce.matches?0:2180;
 const created=performance.now();
 const frame=document.createElement('iframe');game=frame;frame.title=r[ar?3:2];
 frame.allow="autoplay; fullscreen";frame.allowFullscreen=true;
 const curtain=$('curtain'),trip=$('journey');
 $('back').querySelector('span').textContent=t('Map','الخريطة');
 $('barTitle').textContent=r[ar?1:0]+'  ·  '+r[ar?3:2];
 $('status').textContent='';label('standalone',t('Open mission in a new tab','فتح المهمة في علامة تبويب جديدة'));
 $('standalone').href=$('direct').href=langURL;$('direct').hidden=true;$('direct').textContent=t('Open mission','افتحي المهمة');
 $('glow').hidden=false;
 $('region').innerHTML=icon(index)+r[ar?1:0];$('arrival').textContent=r[ar?3:2];$('wait').textContent=textForFlight[index][ar?1:0];
 $('vista').src=photos[index];$('vista').style.transformOrigin=cameraMoves[index].map(x=>x+'%').join(' ');
 $('atlas').inert=true;$('screen').inert=true;
 document.body.classList.add('travel');trip.hidden=false;curtain.hidden=false;
 $('back').focus({preventScroll:true});refreshBook();
 if(!reduce.matches){
   if(!fromChapter){
   const [x,y]=P(...focusPoints[index]);
   const h=$('map').clientHeight;
   const focusX=clamp(x,0,W),focusY=clamp(y,0,h);
   const origin=focusX+'px '+focusY+'px';
   const zoomTo='translate('+((W*.5-focusX)*.83)+'px,'+((h*.5-focusY)*.83)+'px) scale(2.7)';
   for(const el of document.querySelectorAll('#markers,#wires,#topos,#heading,#compass,#scale,#tools,#mission,#atlas header,#source')){
    el.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-in',fill:'both'});
   }
   flight=$('map').animate([{transformOrigin:origin,transform:'scale(1)'},{transformOrigin:origin,transform:zoomTo}],{duration:1100,easing:'cubic-bezier(.52,0,.23,1)',fill:'both'});
   trip.animate([{opacity:0},{opacity:1}],{delay:250,duration:730,fill:'both',easing:'ease-in-out'});
   }
   ride=$('vista').animate([{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:4500,easing:'cubic-bezier(.24,.62,.36,1)',fill:'both'});
   $('entry').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{delay:490,duration:610,easing:'ease-out',fill:'both'});
 }
 timeout=setTimeout(failLaunch,11000);
 frame.onerror=failLaunch;
 frame.onload=async()=>{
   if(ticket!==txn)return;
   if(localGames){
     let doc;
     try{doc=frame.contentDocument}catch{}
     if(!doc||!doc.querySelector('button'))return failLaunch();
     if(!offline&&!doc.location.pathname.endsWith('/'+r[6]+'/index.html'))return;
     if(ar&&doc.documentElement.lang!=='ar')doc.querySelector(index===0?'[data-do="lang"]':'#lang')?.click();
     watch?.disconnect();watchAwards(doc);watchActivity(doc);
     await Promise.race([doc.fonts.ready,new Promise(resolve=>setTimeout(resolve,1800))]);
   }
   if(ticket!==txn)return;
   clearTimeout(timeout);clearTimeout(readyTimer);
   readyTimer=setTimeout(async()=>{
     if(ticket!==txn)return;
     if(!reduce.matches){
      // Clear the atlas title before the game's own opening text appears.
      $('entry').animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-12px)'}],{duration:205,fill:'both',easing:'ease-out'});
      const fade=curtain.animate([{opacity:1},{opacity:0}],{delay:105,duration:530,fill:'both',easing:'ease-in-out'});
      try{await fade.finished}catch{return}
     }
     if(ticket!==txn)return;
     curtain.hidden=true;$('ambience').replaceChildren();$('screen').inert=false;flight?.cancel();ride?.cancel();
     frame.focus({preventScroll:true});
   },Math.max(0,hold-(performance.now()-created)))
 };
 function mount(){if(ticket===txn)$('screen').replaceChildren(frame)}
 if(offline){
   assetScript=document.createElement('script');
   assetScript.src='games/'+index+'.js';
   assetScript.onerror=failLaunch;
   assetScript.onload=()=>{
     const html=window['atlasGame'+index];delete window['atlasGame'+index];
     if(ticket!==txn)return;
     if(!html)return failLaunch();
     frame.srcdoc=html;mount()
   };
   document.head.append(assetScript);
 }else{frame.src=langURL;mount()}
}
$('play').addEventListener('click',e=>{
 if(!combined||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return launch(e);
 e.preventDefault();openChapter()
});$('back').onclick=leaveMission;
window.addEventListener('focus',refreshBook);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&game&&!$('curtain').hidden)leaveMission()});
// Only accept one of the seven known slugs, never an arbitrary return URL.
const bookPages=['abu-dhabi','dubai','sharjah','ajman','umm-al-quwain','ras-al-khaimah','fujairah'];
const fromPage=localGames&&!offline?bookPages.indexOf(new URLSearchParams(location.search).get('book')):-1;
const query=new URLSearchParams(location.search);
const combined=@preview@ || (localGames&&!offline&&fromPage<0&&query.get('journey')==='1');
if(combined){ar=query.get('lang')==='ar';initPortal()}
if(fromPage>=0){
 sel=fromPage;
 document.getElementById("atlas").classList.add("book-atlas");
 $('bookReturn').hidden=false;
 $('bookReturn').onclick=()=>{
   if(parent===window)location.assign('/eco-journey?chapter='+bookPages[sel]);
   else parent.postMessage({type:'atlas:book',chapter:bookPages[sel]},location.origin)
 };
}
language();resize();
if(document.fonts)document.fonts.ready.then(resize);
observeSize(resize).observe($('map'));
if(combined)openIntro();else if(fromPage<0)beginAtlas();else wake();
initExpo();
document.documentElement.classList.add('atlas-ready');
$('missionLinks').hidden=true;

if(fromPage>=0){
 $('atlas').classList.add('from-page');
 setTimeout(()=>$('atlas').classList.remove('from-page'),2300);
 if(parent!==window)parent.postMessage({type:'atlas:ready'},location.origin)
}
