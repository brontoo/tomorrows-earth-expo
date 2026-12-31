// Reuse the real atlas projection. Decorative light and clouds never alter the territory paths.
const landscapes=@landscapes@,bank='@cloudbank@',guardian='@guardian@';
const introLayer=$('prologue'),memory=$('memory'),introKey='sevenEmirates:atlas:opening:v3';
const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19"/></svg>';
const replay='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v6h6M5 10a8 8 0 1 1-.1 5"/></svg>';
let projection,seenOnce=false,sceneId=-1,openingRequest;
const isReview=()=>!localGames;
function introLabels(){
 $('mark').innerHTML=document.querySelector('.brand').innerHTML;
 $('mark').querySelector('b').removeAttribute('id');
 $('openingLang').textContent=t('عربي','English');
 $('openingLang').lang=ar?'en':'ar';
 $('trail').textContent=t('The UAE Eco Journey','رحلة الإمارات البيئية');
 $('welcome').innerHTML=t('Seven Emirates.<br>Seven challenges.<br><em>One future.</em>','سبع إمارات.<br>سبعة تحدّيات.<br><em>مستقبل واحد.</em>');
 $('purpose').textContent=t('Follow Noora across the UAE. Protect a mangrove, save energy in a tower and see how your choices change the map.','رافقي نورة عبر الإمارات. احمي أشجار القرم، ووفّري الطاقة في أحد الأبراج، وشاهدي كيف تتغيّر الخريطة بقراراتكِ.');
 $('startAtlas').innerHTML=t('Explore the map','استكشفي الخريطة')+arrow;
 $('skip').innerHTML=t('Skip intro','تخطّي المقدّمة')+arrow;
}
function drawPrologue(){
 if(!introLayer.open)return;
 const w=introLayer.clientWidth,h=introLayer.clientHeight,stack=h>=w*8/7;
 const z=stack?Math.min(w*.89/502,h*.403/425):Math.min(w*.545/502,h*.78/425);
 const x=w*(stack?.5:ar?.32:.68),y=h*(stack?.30:.51);
 const box=$('projection');
 box.style.width=1080*z+'px';box.style.height=620*z+'px';
 box.style.left=x-540*z+'px';box.style.top=y-310*z+'px';
 $('aerial').style.transformOrigin=x+'px '+y+'px';
}
function makeProjection(){
 if(projection)return;
 projection=$('projection');
 const land=$('terrain').cloneNode();land.removeAttribute('id');projection.append(land);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-540 -310 1080 620');
 for(let i=0;i<7;i++){
   const path=document.createElementNS(NS,'path');
   path.setAttribute('d',paths[i]);path.setAttribute('fill-rule','evenodd');
   path.style.setProperty('--n',i);svg.append(path);
 }
 projection.append(svg);
 for(let side of ['left','right']){
   let wisps=new Image();wisps.src=bank;wisps.alt='';wisps.className='wisps '+side;
   $('aerial').append(wisps)
 }
 reg.forEach((r,i)=>{
   const dot=document.createElement('div');dot.className='capital';
   dot.style.cssText='left:'+((r[7]+540)/10.8)+'%;top:'+((r[8]+310)/6.2)+'%;--n:'+i;
   projection.append(dot);
 });
 for(const [l,top,w,dx,dy,delay,flip,z] of [[-24,4,94,-40,32,0,1,.83],[36,-27,105,47,-20,.06,-1,.82],[32,19,99,54,38,.08,1,.92],[-24,-30,95,-58,-23,.18,-1,.9],[-30,28,104,-48,40,.21,1,.9],[18,-3,105,80,-30,.02,-1,.99]]){
    const img=new Image();img.src=bank;img.alt='';
    img.style.cssText='left:'+l+'%;top:'+top+'%;width:'+w+'%;--dx:'+dx+'vw;--dy:'+dy+'vh;--wait:'+delay+'s;--flip:'+flip+';--alpha:'+z;
    $('mist').append(img)
 }
}
function openIntro(){
 makeProjection();introLabels();pauseScene();
 introLayer.showModal();drawPrologue();
 introLayer.classList.add('rolling');introLayer.focus({preventScroll:true});
}
function endIntro(){
 if(!introLayer.open)return;
 seenOnce=true;
 try{localStorage.setItem(introKey,'seen')}catch{}
 introLayer.classList.remove('rolling');introLayer.close();
 // Use the atlas itself as the landing surface so markers become interactive immediately.
 if(!reduce.matches){
  $('atlas').animate([{opacity:.35,transform:'scale(1.055)'},{opacity:1,transform:'none'}],{duration:660,easing:'cubic-bezier(.18,.72,.22,1)'});
  buttons.forEach((b,i)=>b.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:360,delay:100+i*58,fill:'backwards',easing:'ease-out'}))
 }
 wake();syncHavens();
}
$('skip').onclick=$('startAtlas').onclick=endIntro;
$('openingLang').onclick=()=>{ar=!ar;language();introLabels();drawPrologue()};
introLayer.oncancel=e=>{e.preventDefault();endIntro()};
$('again').onclick=()=>{$('guide').close();openIntro()};
new ResizeObserver(drawPrologue).observe(introLayer);
function beginAtlas(){
 try{seenOnce=localStorage.getItem(introKey)==='seen'}catch{}
 if(!seenOnce)openIntro();else wake();
}
const miniSurface=$('smallScene');
function syncHavens(){
 $('again').innerHTML=replay+t('Replay opening','إعادة المقدّمة');
 for(let i=0;i<2;i++){
   const badge=buttons[i].querySelector('.mini');
   if(!badge)continue;
   if(!badge.querySelector('.restored')){
     const living=document.createElement('span');living.className='restored';
     if(i===0)living.innerHTML='<img alt="" src="'+guardian+'">';
     else living.innerHTML='<span></span><span></span><span></span>';
     badge.append(living)
   }
 }
 const earned=sel<2&&passportState[sel],show=sel<2&&(earned||isReview());
 $('viewChange').hidden=!show;
 $('viewChange').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l12 8-12 8z"/></svg>'+(earned?t('See your impact','شاهدي أثر قراراتكِ'):t('Preview transformation','معاينة التحوّل'));
 miniSurface.hidden=!earned;
 if(earned&&$('photo').getAttribute('src')!==landscapes[sel])$('photo').src=landscapes[sel];
 if(!earned&&$('photo').getAttribute('src')!==photos[sel])$('photo').src=photos[sel];
 if(!memory.open&&!introLayer.open&&!game){
   if(earned)animateHaven(sel,miniSurface,false);else pauseScene()
 }
}
$('viewChange').onclick=()=>showHaven(sel,false);
function showHaven(i,fresh){
 if(i>1||(!isReview()&&!passportState[i])||game||introLayer.open)return;
 sceneId=i;
 const earned=passportState[i];
 $('locationTag').innerHTML=icon(i)+reg[i][ar?1:0];
 $('accomplishment').textContent=earned?(fresh?t('New stamp earned','ختم جديد'):t('Your impact','أثر قراراتكِ')):t('Transformation preview','معاينة التحوّل');
 $('newTitle').textContent=i?t('A smarter skyline','أضواء أذكى'):t('Life in the mangroves','الحياة بين أشجار القرم');
 $('newLesson').textContent=i?t('Empty offices go dark. Workspaces still in use stay lit, and the building uses less electricity.','تنطفئ أنوار المكاتب الخالية وتبقى أماكن العمل المشغولة مضاءة، فينخفض استهلاك الكهرباء.'):t('Less soil washes into the inlet. Clearer water lets more sunlight reach the seagrass that green turtles feed on.','تقلّ التربة المنجرفة إلى القناة، فتزداد المياه صفاءً ويصل مزيد من الضوء إلى الأعشاب البحرية التي تتغذّى عليها السلاحف الخضراء.');
 $('closeMemory').innerHTML='<svg viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19"/></svg>';
 label('closeMemory',t('Close','إغلاق'));
 $('continueTrip').innerHTML=t('Back to map','العودة إلى الخريطة')+arrow;
 $('revisit').innerHTML=replay+t('Replay scene','إعادة المشهد');
 $('revisit').hidden=reduce.matches;
 $('panorama').src=landscapes[i];memory.dataset.city=String(i);
 memory.showModal();memory.focus({preventScroll:true});runHaven();
}
function runHaven(){
 animateHaven(sceneId,$('life'),true);
 if(!reduce.matches){
   $('scene').animate([{opacity:.1},{opacity:1}],{duration:650,easing:'ease-out'});
   $('consequence').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:830,delay:450,fill:'backwards',easing:'ease-out'});
 }
}
function leaveHaven(){
 if(!memory.open)return;
 memory.getAnimations({subtree:true}).forEach(a=>a.cancel());memory.close();pauseScene();syncHavens();wake();
 if(!reduce.matches){
   buttons[sceneId].querySelector('.mini').animate([{scale:1},{scale:1.24},{scale:1}],{duration:950,easing:'ease-in-out'});
   $('atlas').animate([{opacity:.44},{opacity:1}],{duration:450})
 }
 sceneId=-1
}
$('continueTrip').onclick=$('closeMemory').onclick=leaveHaven;
$('revisit').onclick=runHaven;
memory.oncancel=e=>{e.preventDefault();leaveHaven()};
