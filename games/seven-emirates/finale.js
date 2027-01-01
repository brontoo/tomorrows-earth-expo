// Reuse the habitat renderer and the same SVG projection as the seven missions.
const film=$('finale'),complete=()=>passportState.length===7&&passportState.every(Boolean);
const filmScore=new Audio();filmScore.preload='none';
const shotTime=4100,fadeTime=520;
let finalStep=false,filmIndex=-1,filmStart=0,filmElapsed=0,filmRunning=false,filmFrame=0,filmMuted=false;
function filmControls(){
 $('filmPause').textContent=filmRunning?t('Pause','إيقاف مؤقت'):t('Resume','متابعة');
 $('filmPause').hidden=reduce.matches||filmIndex===7;
 $('filmSound').textContent=filmMuted?t('Sound off','الصوت مغلق'):t('Sound on','الصوت مفعّل');
 $('filmSound').setAttribute('aria-pressed',String(!filmMuted));
 filmScore.muted=filmMuted
}
function music(){
 if(filmMuted||!film.open||document.hidden)return;
 if(!filmScore.getAttribute('src'))filmScore.src='@skyline@';
 filmScore.volume=.32;
 filmScore.play().catch(()=>{if(film.open&&filmScore.paused&&filmRunning){filmMuted=true;filmControls()}})
}
function buildLights(){
 if($('litMap').children.length)return;
 makeProjection();
 const globe=projection.cloneNode(true);globe.id='nation';globe.removeAttribute('style');
 $('litMap').append(globe);
 const pins=globe.querySelectorAll('.capital');
 pins.forEach((pin,i)=>{pin.style.animationDelay=i*.14+'s'})
}
function cutTo(i){
 filmIndex=i;filmControls();
 const end=i===7;
 film.classList.toggle('complete',end);
 $('filmAgain').hidden=!end||reduce.matches;
 $('getAward').textContent=end?t('Get my certificate','احصلي على شهادتكِ'):t('Skip to certificate','الانتقال إلى الشهادة');
 $('filmTimeline').children[i].classList.add('lit');
 if(end){
   pauseScene();buildLights();$('filmWorld').hidden=true;
   $('filmPlace').textContent=t('Seven badges earned','سبع شارات مكتسبة');
   $('filmTitle').textContent=t('The UAE You Shaped','الإمارات التي صنعتِها');
   $('filmText').textContent=t('From mangrove roots to mountain valleys, your choices helped protect all seven emirates.','من جذور القرم إلى أودية الجبال، ساعدت قراراتكِ في حماية الإمارات السبع.');
   filmRunning=false;filmControls();return
 }
 $('filmWorld').hidden=false;film.dataset.city=i;
 $('filmWorld').style.setProperty('--aim',aims[i]*100+'%');
 $('filmImage').src=landscapes[i];
 $('filmPlace').textContent=fmt('0'+(i+1)+' / 07')+'   ·   '+reg[i][ar?1:0];
 $('filmTitle').textContent=t(...rewards[i].slice(0,2));
 $('filmText').textContent=t(...badges[i]);
 animateHaven(i,$('filmCanvas'),true);
 // Only the next panorama is prepared in advance, keeping the initial map light.
 if(i<6){const next=new Image();next.src=landscapes[i+1]}
}
function frameFilm(now){
 if(!filmRunning)return;
 const elapsed=filmElapsed+Math.max(0,now-filmStart);
 const index=Math.min(7,Math.floor(elapsed/shotTime));
 if(index!==filmIndex)cutTo(index);
 const phase=elapsed%shotTime;
 const opacity=index===7?1:Math.min(1,phase/fadeTime,(shotTime-phase)/fadeTime);
 $('filmWorld').style.opacity=opacity;$('filmCopy').style.opacity=Math.min(1,opacity*1.75);
 if(index===7)return;
 filmFrame=requestAnimationFrame(frameFilm)
}
function pauseFilm(){
 if(!filmRunning)return;
 filmRunning=false;filmElapsed+=performance.now()-filmStart;
 cancelAnimationFrame(filmFrame);filmScore.pause();pauseScene();filmControls();
 $('filmWorld').style.opacity=$('filmCopy').style.opacity=1
}
function resumeFilm(){
 filmRunning=true;filmStart=performance.now();filmControls();music();
 if(filmIndex>=0)animateHaven(filmIndex,$('filmCanvas'),true,filmElapsed%shotTime/1000);
 filmFrame=requestAnimationFrame(frameFilm)
}
function restartFilm(){
 cancelAnimationFrame(filmFrame);pauseScene();filmScore.pause();filmScore.currentTime=0;
 filmElapsed=0;filmIndex=-1;
 $('filmTimeline').innerHTML='<i></i>'.repeat(8);
 $('filmCopy').style.opacity=1;
 if(reduce.matches){cutTo(7);music()}else resumeFilm()
}
function openFilm(){
 if(!complete())return;
 if($('collection').open)$('collection').close();
 $('filmBrand').textContent=t('Tomorrow’s Earth','أرض الغد');
 $('filmAgain').textContent=t('Replay','إعادة العرض');
 label('filmExit',t('Back to map','العودة إلى الخريطة'));
 filmMuted=false;
 try{filmMuted=localStorage.getItem('sevenEmirates:atlas:filmMuted')==='1'}catch{}
 film.showModal();restartFilm()
}
function closeFilm(){
 if(!film.open)return;
 filmRunning=false;cancelAnimationFrame(filmFrame);filmScore.pause();pauseScene();
 film.close();syncHavens();wake()
}
$('watchFilm').onclick=openFilm;
$('filmPause').onclick=()=>filmRunning?pauseFilm():resumeFilm();
$('filmAgain').onclick=restartFilm;
$('filmExit').onclick=closeFilm;
film.oncancel=e=>{e.preventDefault();closeFilm()};
$('filmSound').onclick=()=>{
 filmMuted=!filmMuted;filmControls();
 if(!filmMuted&&(filmRunning||filmIndex===7)){if(filmScore.ended)filmScore.currentTime=0;music()}
 try{localStorage.setItem('sevenEmirates:atlas:filmMuted',filmMuted?'1':'0')}catch{}
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&film.open){pauseFilm();filmScore.pause()}
});
