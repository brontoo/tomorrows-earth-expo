// Shared display settings stay separate from the seven mission records.
const booth=$('expoSettings'),idle=$('idle'),expoKey='sevenEmirates:atlas:expo:v1';
const idleAfter=120000,warningFor=20000;
let exhibiting=false,returning=false,lastInput=Date.now(),warnedAt=0;
function fullscreenElement(){return document.fullscreenElement||document.webkitFullscreenElement}
function labelWelcome(){
 const resume=exhibiting&&passportState.some(Boolean);
 $('startAtlas').innerHTML=(resume?t('Continue journey','تابعي الرحلة'):t('Explore the map','استكشفي الخريطة'))+arrow
}
function updateExpo(){
 const mark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v13H3zM12 17v4m-5 0h10M8 8h8m-8 4h5"/></svg>';
 const name=t('Expo','المعرض');
 for(const id of ['expo','welcomeExpo']){
   const b=$(id);
   if(!b.firstChild)b.innerHTML=mark+'<span></span>';
   b.lastChild.textContent=name;b.setAttribute('aria-pressed',String(exhibiting));label(id,t('Expo settings','إعدادات المعرض'))
 }
 $('expoKicker').textContent=t('Tomorrow’s Earth','أرض الغد');
 $('expoTitle').textContent=t('Expo mode','وضع المعرض');
 $('expoDetails').textContent=t('After two minutes without input, a 20-second warning appears. Returning to the welcome screen ends the current round and keeps earned badges.','بعد دقيقتين من عدم النشاط يظهر تنبيه لمدة ٢٠ ثانية. تنتهي الجولة عند العودة إلى شاشة الترحيب وتبقى الشارات المكتسبة.');
 $('toggleExpo').textContent=exhibiting?t('Turn off Expo mode','إيقاف وضع المعرض'):t('Start Expo mode','بدء وضع المعرض');
 $('fullscreen').textContent=fullscreenElement()?t('Exit full screen','الخروج من ملء الشاشة'):t('Full screen','ملء الشاشة');
 $('newStudent').textContent=$('welcomeReset').textContent=t('New student','طالب جديد');
 $('welcomeReset').hidden=!exhibiting;
 if(introLayer.open){labelWelcome();if(combined)invitationLabels()}
 $('resetTitle').textContent=t('Start a new passport?','بدء جواز جديد؟');
 $('resetInfo').textContent=t('This clears all seven mission scores, badges and partial awards on this browser. Download your certificate first. This cannot be undone.','سيُحذف تقدّم المهمات السبع ونتائجها وشاراتها من هذا المتصفح. نزّلي شهادتك أولاً. لا يمكن التراجع عن الحذف.');
 $('cancelReset').textContent=t('Keep progress','الاحتفاظ بالتقدّم');
 $('confirmReset').textContent=t('Clear progress and start','مسح التقدّم والبدء');
 label('exitSettings',t('Close','إغلاق'))
}
async function toggleFull(){
 const doc=document,root=doc.documentElement;
 try{
   if(fullscreenElement())await (doc.exitFullscreen||doc.webkitExitFullscreen).call(doc);
   else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
   updateExpo()
 }catch{
   $('expoNotice').textContent=t('Full screen is unavailable here. Expo mode still works in this window.','ملء الشاشة غير متاح هنا. يمكنك استخدام وضع المعرض في هذه النافذة.')
 }
}
function noteActivity(){if(!idle.open)lastInput=Date.now()}
function watchActivity(doc){
 for(const name of ['pointerdown','pointermove','keydown','touchstart','wheel','input']){
   doc.addEventListener(name,noteActivity,{capture:true,passive:true})
 }
}
function goHome(clear){
 if(combined){stopHands();closeChapter();stopThread()}
 returning=true;
 if(game)leaveMission();
 if(memory.open)leaveHaven();
 closeAward();closeFilm();stopAmbience();pauseScene();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 if(clear){
   cache={};
   for(const key of keys)try{localStorage.removeItem(key)}catch{available=false}
 }
 pick(0,false);setView('all',true);window.scrollTo(0,0);
 openIntro();returning=false;lastInput=Date.now()
}
function checkIdle(){
 if(!exhibiting||returning)return;
 const now=Date.now();
 if(idle.open){
   const left=Math.ceil((warningFor-(now-warnedAt))/1000);
   if(left<=0){goHome(false);return}
   $('idleCount').textContent=fmt(String(left))+t(' seconds',' ثانية');return
 }
 if(introLayer.open&&!booth.open&&!$('resetCheck').open)return;
 if(now-lastInput<idleAfter)return;
 if(now-lastInput>=idleAfter+warningFor){goHome(false);return}
 if($('finale').open&&filmRunning)pauseFilm();
 if(fullscreenElement()===game&&game)document.exitFullscreen?.().catch(()=>{});
 warnedAt=now;
 $('idleTitle').textContent=t('Still playing?','هل ما زلتِ تلعبين؟');
 $('idleInfo').textContent=t('The welcome screen will return soon. Your earned badges will stay here.','ستعود شاشة الترحيب قريباً. ستبقى شاراتكِ المكتسبة محفوظة.');
 $('stay').textContent=t('Keep playing','متابعة اللعب');
 $('returnNow').textContent=t('Return now','العودة الآن');
 idle.showModal();checkIdle()
}
function initExpo(){
 try{exhibiting=localStorage.getItem(expoKey)==='on'}catch{}
 updateExpo();watchActivity(document);
 $('expo').onclick=$('welcomeExpo').onclick=()=>{$('expoNotice').textContent='';updateExpo();booth.showModal()};
 $('fullscreen').onclick=toggleFull;
 $('exitSettings').onclick=()=>booth.close();
 $('toggleExpo').onclick=async()=>{
   exhibiting=!exhibiting;lastInput=Date.now();
   try{localStorage.setItem(expoKey,exhibiting?'on':'off')}catch{}
   $('expoNotice').textContent='';updateExpo();
   if(!!fullscreenElement()!==exhibiting)await toggleFull();
   if(!$('expoNotice').textContent)booth.close()
 };
 $('newStudent').onclick=$('welcomeReset').onclick=()=>$('resetCheck').showModal();
 $('cancelReset').onclick=()=>$('resetCheck').close();
 $('confirmReset').onclick=()=>goHome(true);
 $('stay').onclick=()=>{idle.close();noteActivity()};
 idle.oncancel=e=>{e.preventDefault();$('stay').click()};
 $('returnNow').onclick=()=>goHome(false);
 document.addEventListener('fullscreenchange',updateExpo);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkIdle()});
 setInterval(checkIdle,1000)
}
