// A high-resolution local preview is the exact image saved by the student.
// Names are never put in storage, filenames, URLs or network requests.
const award=$('diploma'),student=$('student');
let awardArabic=false,awardAssets=[],awardVersion=0,awardCanvas;
const wording=(en,arabic)=>awardArabic?arabic:en;
function safeName(){return student.value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim()}
function certificateText(){
 return [
  wording('TOMORROW’S EARTH','أرض الغد'),
  wording('CERTIFICATE OF ACHIEVEMENT','شهادة إنجاز'),
  wording('Guardian of Tomorrow’s Earth','حارس أرض الغد'),
  safeName()||wording('Your name','اسمك'),
  wording('Completed all seven environmental missions across the United Arab Emirates.','أتمّ جميع المهمات البيئية السبع في دولة الإمارات العربية المتحدة.'),
  new Date().toLocaleDateString(awardArabic?'ar-AE':'en-GB',{year:'numeric',month:'long',day:'numeric'})
 ]
}
function drawCertificate(){
 if(!award.open)return;
 const lines=certificateText(),c=awardCanvas&&context2d(awardCanvas);
 if(!c){
   const view=$('awardPreview');view.replaceChildren();
   for(const line of lines){const p=document.createElement('p');p.textContent=line;view.append(p)}
   return
 }
 const gold='#b78436',ink='#06353d';
 c.fillStyle='#04242f';c.fillRect(0,0,2400,1600);
 const paper=c.createLinearGradient(0,0,2400,1600);
 paper.addColorStop(0,'#fff2d2');paper.addColorStop(.5,'#fffbef');paper.addColorStop(1,'#f7e6bd');
 c.fillStyle=paper;c.fillRect(65,65,2270,1470);
 for(const [gap,thick] of [[34,4],[100,5],[115,1.8]]){
   c.strokeStyle=gap===34?'#f7d18f':gold;c.lineWidth=thick;c.strokeRect(gap,gap,2400-gap*2,1600-gap*2)
 }
 for(const x of [112,2288])for(const y of [112,1488]){
   c.save();c.translate(x,y);c.scale(x<1200?1:-1,y<800?1:-1);
   c.strokeStyle=gold;c.lineWidth=4;
   for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,72+i*14,0,Math.PI/2);c.stroke()}
   c.fillStyle=ink;c.beginPath();c.moveTo(0,0);c.lineTo(59,0);c.quadraticCurveTo(50,50,0,59);c.fill();c.restore()
 }
 function line(str,y,size,font='DM',color=ink,x=1200,limit=2010){
   c.font=size+'px '+font+',Arab,DM,sans-serif';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';
   c.direction=/[\u0600-\u06ff]/.test(str)?'rtl':'ltr';
   c.fillText(str,x,y,limit)
 }
 line(lines[0],221,52,'DM',ink);
 line(lines[1],348,awardArabic?70:46,'DM','#855819');
 line(lines[2],505,awardArabic?145:134,'Peak');
 c.fillStyle=gold;c.fillRect(995,630,410,4);
 line(lines[3],765,124,'DM','#11675c',1200,1900);
 line(lines[4],925,awardArabic?56:49);
 for(let i=0;i<7;i++){
   const x=1200+(i-3)*(awardArabic?-278:278);
   c.beginPath();c.arc(x,1140,90,0,2*Math.PI);c.fillStyle='#0c3d43';c.fill();c.lineWidth=6;c.strokeStyle=gold;c.stroke();
   const art=awardAssets[i];
   if(ready(art)){
     const ratio=153/Math.max(art.naturalWidth,art.naturalHeight),w=ratio*art.naturalWidth,h=ratio*art.naturalHeight;
     c.drawImage(art,x-w/2,1140-h/2,w,h)
   }else line('✓',1140,78,'DM','#fff0b6',x);
   line(reg[i][awardArabic?1:0],1280,awardArabic?42:34,'DM',ink,x,262)
 }
 line(lines[5],1400,45,'DM','#79511e')
}
function translateAward(){
 award.lang=awardArabic?'ar':'en';award.dir=awardArabic?'rtl':'ltr';
 $('awardBrand').textContent=wording('Seven Emirates','الإمارات السبع');
 $('awardTitle').textContent=wording('Your certificate','شهادتكِ');
 $('nameLabel').textContent=wording('Name on certificate','الاسم على الشهادة');
 $('awardLang').textContent=wording('عربي','English');
 $('privacy').textContent=wording('Your name stays on this device and clears when you close this window.','يبقى الاسم على جهازك ويُمسح عند إغلاق هذه النافذة.');
 $('saveAward').textContent=awardCanvas?wording('Download PNG','تنزيل الصورة'):wording('Print or save PDF','طباعة أو حفظ PDF');
 label('exitAward',wording('Close','إغلاق'));drawCertificate()
}
async function openAward(){
 if(!complete())return;
 closeFilm();if($('collection').open)$('collection').close();pauseScene();
 const version=++awardVersion;
 awardArabic=ar;student.value='';student.setCustomValidity('');
 const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=1600;
 awardCanvas=context2d(canvas)?canvas:null;
 $('awardPreview').replaceChildren();if(awardCanvas)$('awardPreview').append(canvas);
 award.showModal();translateAward();award.scrollTop=0;
 awardAssets=models.map(src=>{const img=new Image();img.src=src;return img});
 $('saveAward').disabled=true;
 await Promise.allSettled([...awardAssets.map(i=>i.decode()),...['DM','Peak','Arab'].map(f=>document.fonts.load('50px '+f))]);
 if(version===awardVersion){drawCertificate();$('saveAward').disabled=false}
}
function closeAward(){
 if(!award.open)return;
 awardVersion++;student.value='';awardAssets=[];awardCanvas=null;$('awardPreview').replaceChildren();
 award.close();syncHavens();wake()
}
$('awardLang').onclick=()=>{awardArabic=!awardArabic;translateAward()};
$('claim').onclick=$('getAward').onclick=openAward;
$('exitAward').onclick=closeAward;
award.oncancel=e=>{e.preventDefault();closeAward()};
student.oninput=()=>{student.setCustomValidity('');drawCertificate()};
$('awardForm').onsubmit=e=>{
 e.preventDefault();
 if(!complete())return closeAward();
 if(!safeName()){student.setCustomValidity(wording('Enter a name','أدخلي الاسم'));student.reportValidity();return}
 drawCertificate();
 if(!awardCanvas)return window.print();
 const version=awardVersion;
 awardCanvas.toBlob(blob=>{
   if(version!==awardVersion)return;
   if(!blob)return window.print();
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Tomorrow-Earth-'+(awardArabic?'AR':'EN')+'.png';
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 },'image/png')
};
window.addEventListener('pagehide',()=>{if(award.open)closeAward()});
