const paths=@paths@,photos=@cards@;
const $=s=>document.getElementById(s),NS="http://www.w3.org/2000/svg";
const reg=[
 ["Abu Dhabi","أبوظبي","Troubled Waters","مياه عكرة","Paddle through the mangroves, rescue a sea turtle and trace the source of pollution.","جدّفي بين أشجار القرم، وأنقذي سلحفاة بحرية وتتبّعي مصدر التلوّث.","troubled-waters",38.242,5.052,"M12 21V7M12 14Q1 14 3 4Q12 3 12 14M12 11Q13 2 22 3Q22 12 12 11M3 21Q7 16 12 18Q16 16 21 21"],
 ["Dubai","دبي","Power Under Pressure","الطاقة تحت الضغط","Explore the office floors. Find wasted electricity and keep the building running.","استكشفي طوابق المكاتب واكتشفي هدر الكهرباء مع الحفاظ على عمل المبنى.","dubai-power-under-pressure",128.038,-78.635,"M14 2L4 14H11L10 22L20 10H13Z"],
 ["Sharjah","الشارقة","Waste Warriors","أبطال التدوير","Sort waste safely, isolate batteries and turn a used plastic bottle into a new product.","افرزي النفايات واعزلي البطاريات وحوّلي زجاجة بلاستيكية مستعملة إلى منتج جديد.","sharjah-waste-warriors",139.897,-93.724,"M8 7L11 2H13L17 9M12 8L17 9L19 4M18 12L21 17L20 19H12M15 16L12 19L15 22M8 19H3L2 17L6 10M2 11L6 10L8 14"],
 ["Ajman","عجمان","The Hidden World","العالم الخفي","Explore Masfout’s mountain habitats. Discover how flowers, insects and other animals depend on each other.","استكشفي موائل مصفوت الجبلية واكتشفي كيف تعتمد الأزهار والحشرات والحيوانات على بعضها.","ajman-hidden-world",148.479,-100.68,"M12 16C-1 27 1 11 6 12C-4 4 5 -3 12 10C19 -3 28 4 18 12C23 11 25 27 12 16ZM12 10V19M10 3L12 8L14 3"],
 ["Umm Al Quwain","أم القيوين","The Pearl Diver’s Secret","سرّ غوّاص اللؤلؤ","Follow an old diver’s journal to an oyster bed. Test the water and help the reef recover.","اتبعي مذكّرات غوّاص إلى محار اللؤلؤ. افحصي المياه وساعدي في استعادة موطن المحار.","umm-al-quwain-pearl",156.731,-118.271,"M8 20L2 11C1 5 7 2 12 2S23 5 22 11L16 20ZM7 6L10 14M12 5V13M17 6L14 14M9 17A3 3 0 1 1 15 17A3 3 0 1 1 9 17"],
 ["Ras Al Khaimah","رأس الخيمة","Before the Flood","قبل السيل","Read the storm signs, guide campers to high ground and plan a safer route for floodwater.","راقبي مؤشرات العاصفة وأرشدي المخيّمين إلى مكان مرتفع وخطّطي لمسار آمن للسيول.","ras-al-khaimah-before-the-flood",198.162,-144.059,"M1 19L10 4L19 19ZM14 10L17 7L23 19H19M6 12L9 11L11 13L14 11"],
 ["Fujairah","الفجيرة","Fujairah 2050","الفجيرة ٢٠٥٠","Design a coastal neighbourhood, protect its water supply and keep the lights on in a heatwave.","صمّمي حيّاً ساحلياً واحمي إمدادات المياه وحافظي على الكهرباء خلال موجة الحرّ.","fujairah-2050",234.588,-71.628,"M2 21H22M4 21V10L10 7V21M10 21V3L16 6V21M16 21V12H20V21M7 13V16M13 9V11M13 15V17"]
];
const colors=["#ffbe56","#ff9252","#c05a49","#75e3c7","#369ba0","#b38363","#b5c46c"];
let ar=false,sel=0,W,H,k,base,cx,cy,offsetX,offsetY,zoom=1,mode="all",anim,view,hover=-1;
const t=(a,b)=>ar?b:a, fmt=x=>ar?String(x).replace(/[0-9]/g,v=>"٠١٢٣٤٥٦٧٨٩"[v]):x,reduce=!Element.prototype.animate||!Element.prototype.getAnimations?{matches:true}:matchMedia("(prefers-reduced-motion:reduce)");
const compact=()=>matchMedia("(max-width:960px), (orientation:portrait)").matches;
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+reg[i][9]+'"/></svg>';
const nodes=[], areas=[],edges=[],buttons=[],links=[],ctx=context2d(document.createElement('canvas'));
function path(layer,d){let p=document.createElementNS(NS,'path');p.setAttribute('d',d);$(layer).append(p);return p}
reg.forEach((r,i)=>{
  const a=path("fills",paths[i]),e=path("edges",paths[i]);
  e.setAttribute('stroke','#523625');e.setAttribute('stroke-width','2.2');e.setAttribute("opacity",.79);
  areas.push(a);edges.push(path('gold',paths[i]));if(ctx&&typeof Path2D==='function'){
    try{nodes[i]=new Path2D(paths[i])}catch{/* SVG remains interactive below */}
  }
  for(let parent of ['markers','list']){
   const el=document.createElement("button");el.onclick=()=>{if($("guide").open)$("guide").close();visit(i,true)};
   el.onmouseenter=()=>{hover=i;tint()};el.onmouseleave=()=>{hover=-1;tint()};
   $(parent).append(el);(parent==='markers'?buttons:links).push(el);
  }
});
function tint(){
 areas.forEach((a,i)=>{
  a.setAttribute("fill",passportState[i]?"#4adcac":colors[i]);a.setAttribute("fill-opacity",sel===i?(i===0?.26:.64):hover===i?.44:passportState[i]?.36:i===0?0:.21);
  edges[i].setAttribute("stroke",sel===i?"#ffedab":"#fff6dc");
  edges[i].setAttribute("stroke-width",sel===i?(i===0?1.55:2.3):1.05);
  for(const b of [buttons[i],links[i]])b.setAttribute("aria-pressed",String(sel===i));
 })
}
function pick(i,user){
 sel=(i+7)%7;let r=reg[sel];
 $('photo').src=photos[sel];$('place').innerHTML=icon(sel)+r[ar?1:0];$('missionTitle').textContent=r[ar?3:2];$('task').textContent=r[ar?5:4];
 $('count').textContent=fmt("0"+(sel+1)+" / 07");
 $('play').href="https://tomorrows-earth-expo.vercel.app/games/"+r[6]+"/index.html";
 refreshBook();if(user&&!reduce.matches)$(passportState[sel]?'feature':'photo').animate([{opacity:.55,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:500,easing:"ease-out"});
 tint();if(!view)return;
 if(user&&mode!=="all" && (sel===0||mode==="free"))setView(sel===0?"all":"east");
 else draw();
}
function label(el,text){$(el).title=text;$(el).setAttribute("aria-label",text)}
function language(){
 const backLabel=t("Back to book","العودة إلى الكتاب");
 label("bookReturn",backLabel);$("bookReturn").querySelector("span").textContent=backLabel;
 document.documentElement.lang=ar?"ar":"en";document.documentElement.dir=ar?"rtl":"ltr";
 $('markers').dir=ar?"rtl":"ltr";$("topos").dir=ar?"rtl":"ltr";$('brand').textContent=t("Tomorrow’s Earth","أرض الغد");
 $('title').innerHTML=t('Seven <em>Emirates</em>','الإمارات <em>السبع</em>');
 $('intro').textContent=t("Choose an emirate to discover its mission.","اختاري إمارة لاكتشاف مهمّتها.");
 $('lang').textContent=t("عربي","English");$("lang").lang=ar?'en':'ar';
 $('info').querySelector('span').textContent=t("Map guide","دليل الخريطة");label("info",t("Map guide","دليل الخريطة"));
 $('all').querySelector('span').textContent=t("Full map","كل الإمارات");
 $('east').querySelector('span').textContent=t("Northeast","الشمال الشرقي");
 $('play').querySelector('span').textContent=t("Play mission","ابدئي المهمة");
 $('source').textContent=t("Map sources & accuracy","المصادر ودقّة الخريطة");
 label('close',t('Close','إغلاق'));label('prev',t("Previous mission","المهمة السابقة"));label('next',t("Next mission","المهمة التالية"));label('plus',t("Zoom in","تكبير"));label('minus',t("Zoom out","تصغير"));
 $("map").setAttribute("aria-label",t("UAE mission map. Drag to pan or use the arrow keys. Press 1 to 7 to select.","خريطة مهمات الإمارات. اسحبي أو استخدمي الأسهم للتنقّل. اختاري بالأرقام من ١ إلى ٧."));
 $('guideTitle').textContent=t("Explore the UAE","استكشفي الإمارات");
 $('guideText').textContent=t("Select a region or its name. Drag or pinch the map, or use the arrow and + / − keys. Numbers 1–7 select missions. The seven mission buttons point to emirate capitals. Missions can take place elsewhere in the emirate.","اختاري منطقة أو اسمها. اسحبي أو قرّبي بإصبعين أو استخدمي الأسهم وعلامتي + و−. الأرقام ١–٧ تختار المهمات. تشير أزرار المهمات السبع إلى عواصم الإمارات وقد تقع المهمة في موقع آخر داخل الإمارة.");
 $('about').textContent=t("About this map","عن الخريطة");
 $('notes').textContent=t("Educational concept. The seven land boundaries follow an ArcGIS layer credited to MOID, with records dated 2019. Cross-checked against geoBoundaries. Lambert conformal conic projection, north up. The sources differ near Manama. This map follows the MOID layer there. Elevation is shaded and dune patterns are illustrative. Islands and enclaves follow the source depiction. This is not an official boundary or maritime chart. The models illustrate the seven destinations and are not drawn to scale.","تصوّر تعليمي. تعتمد الحدود البرية للإمارات السبع على طبقة منسوبة لوزارة تطوير البنية التحتية بسجلات مؤرّخة عام ٢٠١٩، وقورنت ببيانات geoBoundaries. إسقاط لامبرت المخروطي متطابق الشكل، والشمال إلى الأعلى. يختلف المصدران قرب المنامة، وهنا اتّبعنا طبقة الوزارة. التضاريس مظلّلة ونقوش الكثبان توضيحية. تظهر الجزر والجيوب وفق المصدر. الخريطة غير رسمية ولا تُبيّن الحدود البحرية. المجسّمات توضيحية ولا تخضع لمقياس الرسم.");
 buttons.forEach((b,i)=>{const name=reg[i][ar?1:0];links[i].innerHTML="<i>"+icon(i)+"</i>"+name;
   b.innerHTML='<span class="mini" aria-hidden="true"><img alt="" src="'+models[i]+'"><i></i></span><span>'+name+'</span><span class="earned" aria-hidden="true">✓</span>' });
 if(combined)portalLabels();
 pick(sel,false);
}
const P=(x,y)=>[offsetX+(x-cx)*k,offsetY+(y-cy)*k];
const clamp=(a,l,r)=>Math.max(l,Math.min(a,r));
const inv=(x,y)=>[cx+(x-offsetX)/k,cy+(y-offsetY)/k];
function target(kind){
 const small=compact(),box=kind==="all"?[-251,-210,251,215]:[81,-185,251,-4];
 const l=small?W*.04:W*.323,r=small?.96*W:.949*W,top=small?Math.max(H*.235,W<590?144:174):H*.103,bottom=small?H*.865:H*.896;
 const z=Math.min((r-l)/(box[2]-box[0]),(bottom-top)/(box[3]-box[1]));
 return {x:(box[0]+box[2])/2,y:(box[1]+box[3])/2,k:z,ox:(l+r)*.5,oy:(top+bottom)*.5};
}
function setView(kind,immediate=false,custom=null){
 cancelAnimationFrame(anim);mode=kind;
 $("map").classList.toggle("overview",kind==="all");
 $('all').setAttribute("aria-pressed",kind==="all");$('east').setAttribute("aria-pressed",kind==="east");
 const end=custom||target(kind),origin=view||end;
 let begin=performance.now();
 function step(now){
  let u=immediate||reduce.matches?1:Math.min(1,Math.max(0,(now-begin)/620));
  const f=u*u*(3-2*u);
  view={};for(const a in end)view[a]=origin[a]+(end[a]-origin[a])*f;
  draw(u<1);if(u<1)anim=requestAnimationFrame(step)
 }step(begin)
}
function resize(){
 W=$('map').clientWidth;H=$('map').clientHeight;
 base=target('all').k;setView(mode==="east"?"east":"all",true);
}
function draw(interpolating=false){
 ({x:cx,y:cy,k,ox:offsetX,oy:offsetY}=view);
 zoom=k/base;
 placeWeather();
 const [xx,yy]=P(-540,-310);
 // During a camera move, composite the existing terrain and vector layers together.
 // Repaint at full detail on arrival so the border weights stay constant.
 const layer=$('world');
 if(!interpolating||!layer.dataset.resolution){
   layer.style.width=1080*k+'px';layer.style.height=620*k+'px';layer.dataset.resolution=k;
 }
 layer.style.transform='translate3d('+xx+'px,'+yy+'px,0) scale('+(k/Number(layer.dataset.resolution))+')';
 const small=compact(), north=zoom>1.45,txt=[],wire=[];
 function note(x,y,en,arab,cl='country'){
   const [u,v]=P(x,y);
   if(u>W*(small?.1:.34)&&u<W*.95&&v>H*(small?.17:.1)&&v<H*.88)
   txt.push('<span class="'+cl+'" style="left:'+u+'px;top:'+v+'px">'+t(en,arab)+'</span>');
 }
 const joint=small&&W<590;
 if(!north){
  if(!joint&&(!small||k>1.1))note(-119,-100,'Arabian Gulf','الخليج العربي','water');
  if(!small&&P(262,0)[0]<W*.925)note(262,0,'Gulf of Oman','خليج عُمان','water');
  if(!joint)note(228,42,'OMAN','عُمان');
  if(!joint)note(-219,178,'SAUDI ARABIA','السعودية');
  if(!small)note(-42,123,'RUB’ AL KHALI','الربع الخالي','sand');
 }else if(!joint){
  note(227,-145,'OMAN','عُمان');note(241,-15,'OMAN','عُمان');
  if(P(265,-118)[0]<W*.925)note(265,-118,"Gulf of Oman","خليج عُمان","water")
 }
 const mark=buttons.map((button,i)=>{
   const [x,y]=P(reg[i][7],reg[i][8]);
   const visible=x>(small?0:W*.307)&&x<W-6&&y>H*(small?.14:.065)&&y<H*.925;
   if(button.hidden===visible)button.hidden=!visible;
   const width=button.offsetWidth,height=button.offsetHeight;
   return {x,y,width,height,i,button,visible}
 });
 const gap=(small?1:1.36)*Math.max(...mark.map(b=>b.height))+Math.max(5,Math.min(H*.011,14));
 let last=small?Math.max(180,H*.20):H*.105;
 for(const i of [5,4,3,2,1]){
   const o=mark[i];if(!o.visible)continue;
   const d=[0,.6,.29,.08,-.24,-.3][i];
   let v=joint?Math.max(129,H*.206)+(5-i)*gap:Math.max(last,o.y+d*gap);
   if(!joint&&!north)v=Math.max(last,mark[5].y-gap*.35+(5-i)*gap);
   const u=joint?W*(.45-(5-i)*.06):o.x-(north?.87:1.31)*gap-((5-i)*gap*.29);
   o.v=v;o.u=clamp(u-o.width/2,(small?8:W*.314)+o.width/2,W-o.width/2-10);last=v+gap
 }
 for(const o of mark){
   if(!o.visible)continue;
   const {i,button:b,width:w,height:h,x,y}=o;
   if(i===0){o.u=x-(joint?W*.15:small?-4:8);o.v=y+(joint?55:gap*1.7)}
   if(i===6){o.u=x+(joint?-w/3:gap*1.25);o.v=y+(joint?(north?gap:gap*2):north?0:gap*.76)}
   const u=clamp(o.u,w/2+(small?16:29),W-w/2-(small?13:40)),v=clamp(o.v,h/2+10,H*.91-h/2);
   o.u=u;o.v=v;
   b.style.left=u+"px";b.style.top=v+"px";
   wire.push('<path d="M'+u+' '+v+' L'+x+' '+y+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(joint?2.8:3.7)+'" class="'+(i===sel?'beacon':'')+'"/>');
   if(i===sel)wire.push('<circle class="halo" cx="'+x+'" cy="'+y+'" r="7"/>')
 }
 if(north){
   const size=clamp(.0086*W,10,18);
   const used=mark.filter(m=>m.visible).map(m=>[m.u,m.v,m.width/2+6,m.height/2+6]);
   function town(x,y,dx,dy,en,arab,id){
      const [u,v]=P(x,y),name=t(en,arab),w=(name.length*size*.67+16)/2,h=size+3;
      const minX=small?8:.316*W;
      if(u<minX||u>W-8||v<(small?116:H*.115)||v>H*.90)return;
      let a=clamp(u+Math.sign(dx)*(w+Math.abs(dx)*size),minX+w,W-w-6),b=v+dy*size;
      if(b<(small?125:H*.12)||b>H*(small?.845:.88)||used.some(([X,Y,A,B])=>Math.abs(X-a)<A+w && Math.abs(Y-b)<B+h))return;
      used.push([a,b,w,h]);
      txt.push('<span '+(id>=0?'data-region="'+id+'" ':'')+'class="town '+(sel===id?'active':'')+'" style="left:'+a+'px;top:'+b+'px">'+name+'</span>');
      wire.unshift('<path class="fine" d="M'+u+' '+v+' L'+a+' '+b+'"/><circle cx="'+u+'" cy="'+v+'" r="2.45" class="'+(sel===id?'beacon':'')+'"/>')
   }
   town(211.628,-36.484,-2.3,-1.25,"Masfout","مصفوت",3);
   town(214.879,-35.426,1.5,1.9,"Hatta","حتّا",1);
   town(202.811,-93.502,-2,-1.3,"Manama","المنامة",3);
   town(236.289,-96.135,1.8,-2.3,"Khor Fakkan","خورفكان",2);
   town(229.091,-87.043,-1.6,1.6,"Nahwa","النحوة",2);
   town(237.624,-65.034,1.3,2.1,"Kalba","كلباء",2);
   if(zoom>3.2)town(234.314,-87.905,2,0,"Madha · Oman","مدحاء · عُمان",-1);
 }
 $('wires').innerHTML=wire.join('');$('topos').innerHTML=txt.join('');
 const km=[200,100,50,25,10,5,2,1].find(v=>v*k<(small?64:120))||1;
 $("scale").firstElementChild.textContent=fmt(km)+t(" km"," كم");$("scale").lastElementChild.style.width=(km*k)+"px";
}
function pan(x,y,z=k){
 z=clamp(z,base,base*10);
 const a=(offsetX-(compact()?0:W*.29))/z,b=(W-offsetX)/z,up=offsetY/z,dn=(H-offsetY)/z;
 const bound=(x,min,max)=>min<max?clamp(x,min,max):(max+min)/2;
 setView("free",true,{...view,x:bound(x,-475+a,475-b),y:bound(y,-300+up,300-dn),k:z});
}
function magnify(f,x=offsetX,y=offsetY){
 let z=clamp(k*f,base,base*10);
 const [u,v]=inv(x,y);
 if(z<=base)return setView("all");
 pan(u-(x-offsetX)/z,v-(y-offsetY)/z,z);
}
$("plus").onclick=()=>magnify(1.5);$("minus").onclick=()=>magnify(1/1.5);
$("all").onclick=()=>setView("all");$("east").onclick=()=>setView("east");
$("lang").onclick=()=>{ar=!ar;language()};
$("next").onclick=()=>pick(sel+1,true);$("prev").onclick=()=>pick(sel-1,true);
$("source").onclick=$("info").onclick=()=>{$("guide").showModal();$("guide").scrollTop=0};
$("close").onclick=()=>$("guide").close();
$("guide").onclick=e=>{if(e.target===$("guide") && !e.target.matches(":hover"))$("guide").close()};
function hit(x,y){
 const [u,v]=inv(x,y),point=$('lines').createSVGPoint();point.x=u;point.y=v;
 return areas.findIndex((area,i)=>nodes[i]?ctx.isPointInPath(nodes[i],u,v,'evenodd'):area.isPointInFill&&area.isPointInFill(point))
}
function coord(e){const r=$("map").getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
$("topos").onclick=e=>{if(e.target.hasAttribute("data-region"))visit(+e.target.dataset.region,true)};
const pointers=new Map();let start,drag=false;
function pairs(){const [[x,y],[u,v]]=[...pointers.values()];return [(x+u)/2,(y+v)/2,Math.hypot(x-u,y-v)]}
$("map").onpointerdown=e=>{
 if(e.button!==0||e.target.closest("button,[data-region]"))return;
 cancelAnimationFrame(anim);if($('world').dataset.resolution!=k)draw();
 $("map").setPointerCapture(e.pointerId);start=coord(e);pointers.set(e.pointerId,start);drag=pointers.size>1;
};
$("map").onpointermove=e=>{
 const p=coord(e),old=pointers.get(e.pointerId);
 if(!old){
   if(e.target.closest("[data-region]"))return;
   const i=e.target.closest("button")?buttons.indexOf(e.target.closest("button")):hit(...p);
   if(i!==hover){hover=i;tint();$("map").style.cursor=i<0?"grab":"pointer"}return
 }
 if(Math.hypot(p[0]-start[0],p[1]-start[1])>4)drag=true;
 if(pointers.size===2){
   const [x,y,r]=pairs();pointers.set(e.pointerId,p);
   const [u,v,s]=pairs();const z=clamp(k*s/Math.max(r,1),base,base*10);
   if(z===base)setView("all",true);else pan(cx+(x-offsetX)/k-(u-offsetX)/z,cy+(y-offsetY)/k-(v-offsetY)/z,z)
 }else if(drag){pan(cx-(p[0]-old[0])/k,cy-(p[1]-old[1])/k);pointers.set(e.pointerId,p)}
};
$("map").onpointerup=e=>{
 if(!drag&&pointers.has(e.pointerId)){const i=hit(...coord(e));if(i>=0)visit(i,false)}
 pointers.delete(e.pointerId);
};
$("map").onpointercancel=$("map").onlostpointercapture=e=>pointers.delete(e.pointerId);
$("map").onpointerleave=()=>{hover=-1;tint()};
$("map").addEventListener("wheel",e=>{if(compact()&&!e.ctrlKey)return;e.preventDefault();magnify(Math.exp(-Math.min(100,Math.max(-100,e.deltaY))*.0037),...coord(e))},{passive:false});
document.addEventListener("keydown",e=>{
 if(document.querySelector("dialog[open]")||!$("journey").hidden||e.metaKey||e.ctrlKey||e.altKey)return;
 if(/^[1-7]$/.test(e.key))return pick(+e.key-1,true);
 const keys={ArrowUp:()=>pan(cx,cy-50/k),ArrowDown:()=>pan(cx,cy+50/k),ArrowLeft:()=>pan(cx-50/k,cy),ArrowRight:()=>pan(cx+50/k,cy),"+":$("plus").onclick,"=":$("plus").onclick,"-":$("minus").onclick,"0":$("all").onclick,Escape:$("all").onclick};
 if(Object.prototype.hasOwnProperty.call(keys,e.key)){e.preventDefault();keys[e.key]()}
});
