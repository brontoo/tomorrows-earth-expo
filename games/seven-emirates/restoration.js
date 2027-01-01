// Assets are fetched only for the selected, completed emirate.
const props=@props@,aims=[.6,.69,.74,.62,.66,.68,.69];
function loadArt(i,render){
 if(i===5&&!mistBank){mistBank=new Image();mistBank.src=bank}
 return props[i].map(src=>{const img=new Image();img.onload=render;img.src=src;return img})
}
const ready=img=>img?.complete&&img.naturalWidth;
function ease(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
const {sin:wave,cos:arc}=Math;
function drawRestoration(c,i,t,art,brush,full){
 if(i===2)workshop(c,t,art,brush,full);
 if(i===3)garden(c,t,art,brush);
 if(i===4)reef(c,t,art,brush);
 if(i===5)wadi(c,t,brush);
 if(i===6)coast(c,t,art,brush)
}
function workshop(c,t,art,{oval,glow},full){
 const stack=full&&c.canvas.width/c.canvas.height<1.05;
 const right=stack?1120:1190;
 // Show the actual intermediate materials from the sorting line in process order.
 for(let j=0;j<3;j++){
   const x=right+(stack?0:(j-1)*276),y=stack?196+j*215:398;
   const reveal=ease((t-.82*j-.2)/.65),r=stack?86:111;
   c.save();c.translate(x,y);
   if(j){
     const dx=stack?0:-276,dy=stack?-215:0;
     const start=stack?[0,dy+r]:[dx+r,0],end=stack?[0,-r]:[-r,0];
     c.strokeStyle='#fff2c66b';c.lineWidth=5;c.beginPath();c.moveTo(...start);c.lineTo(...end);c.stroke();
     c.strokeStyle='#ffdb8a';c.beginPath();c.moveTo(...start);c.lineTo(start[0]+(end[0]-start[0])*reveal,start[1]+(end[1]-start[1])*reveal);c.stroke()
   }
   glow(c,0,0,r*1.6,'#061827');oval(c,0,0,r,r,'#052635f5');
   c.strokeStyle='#ffdf91';c.lineWidth=4;c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI*(2*reveal-.5));c.stroke();
   if(ready(art[j])){
     const w=r*1.65,h=w*art[j].height/art[j].width;
     c.globalAlpha=.15+.85*reveal;c.drawImage(art[j],-w/2,-h/2+(1-reveal)*16,w,h)
   }
   c.restore()
 }
 const light=(t%6-3)*680;
 if(light>0){const g=c.createLinearGradient(light-170,0,light+160,60);
 g.addColorStop(0,'#fff6bd00');g.addColorStop(.5,'#fff2aa33');g.addColorStop(1,'#fff6bd00');c.fillStyle=g;c.fillRect(0,565,1672,376)}
}
function garden(c,t,[flowers,bee],{oval,noise}){
 if(!ready(flowers))return;
 function flower(k,x,y,w,angle){
   c.save();c.translate(x,y);c.rotate(angle);c.drawImage(flowers,k%3*512,k>2?512:0,512,512,-w/2,-w/2,w,w);c.restore()
 }
 for(let j=0;j<18;j++){
   const x=265+j*81+noise(j)*44, y=558+(j%3)*104+noise(j+20)*83;
   const growth=ease((t-.16*noise(j)*12)/1.5),w=(y-410)*.54;
   const top=y-w*(.38+.63*growth),tilt=wave(t*1.6+j)*.055;
   oval(c,x-w*.29,y,w*.82,.11*w,'#35230b64');
   c.strokeStyle='#688133';c.lineWidth=w*.033;c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo(x-w*.09,y-w*.53,x+tilt*w,top);c.stroke();
   flower(j%3+3,x,y-.27*w,w*1.18,tilt*.25);
   flower(j%3,x+tilt*w,top,w*(.15+growth*.78),tilt)
 }
 for(let j=0;j<3;j++){
   const a=t*.61+2*j,x=1080+310*wave(a),y=392+64*arc(2*a)+j*42+8*wave(t*4);
   c.save();c.translate(x,y);c.scale(arc(a)<0?-1:1,1);c.rotate(.07*wave(4*t));
   if(j&&ready(bee)){
     c.drawImage(bee,0,92,627,435,-43,-25,86,60);
     for(let d=0;d<2;d++){
       c.save();c.rotate(.86+.61*wave(t*40+d*.5));c.drawImage(bee,628,186,626,260,-64,-14,69,28);c.restore()
     }
   }else{
     c.rotate(-.32);oval(c,0,0,20,3,'#291d14');
     for(let d of [-1,1]){
       c.save();c.scale(1,d*(.58+.42*wave(t*15)));
       for(const [u,v,r] of [[-8,19,17],[14,28,21]]){
         oval(c,u,v,r,r*1.22,'#271f20');oval(c,u,v,r*.8,r*.96,'#ed932d');
         oval(c,u+3,v+4,r*.45,r*.62,'#ffc75d');
         for(let k=-1;k<2;k++)oval(c,u+k*7,v+r-2,1.6,1.6,'#fff0cb')
       }
       c.restore()
     }
   }
   c.restore()
 }
 for(let j=0;j<55;j++){c.globalAlpha=.6*noise(j);oval(c,200+noise(73+j)*1400+30*wave(t+j),300+noise(j)*380+26*arc(t*.7+j),2,2,'#fff0ad')}
}
function reef(c,t,[shells],{noise,oval}){
 if(ready(shells)){
   for(let j=0;j<42;j++){
     const x=1165+noise(j)*495,y=588+(x-1165)*.13+noise(j+70)*207;
     const size=26+ease((t-.063*j)/2)*noise(j+25)*97;
     c.save();c.translate(x,y);c.rotate(noise(j+33)*1.1-.57);c.globalAlpha=.84;
     oval(c,0,4,size*.58,size*.27,'#07313599');
     c.drawImage(shells,j%2*627,Math.floor(j/2)%2*627,627,627,-size*.5,-size*.8,size,size);c.restore()
   }
 }
 for(let j=0;j<12;j++){
   let x=1820-((t*94+noise(j+9)*345+100)%2080),y=330+noise(j+88)*214+21*wave(t+j);
   c.save();c.translate(x,y);c.scale(.7+noise(j)*.6,.7+noise(j)*.6);c.rotate(.08*wave(t*1.6+j));c.globalAlpha=.81;
   const fin=31+9*wave(t*9+j);
   c.fillStyle='#ebc760';c.beginPath();c.moveTo(17,0);c.lineTo(fin,-12);c.lineTo(fin-3,0);c.lineTo(fin,12);c.fill();
   let g=c.createLinearGradient(0,-14,0,14);g.addColorStop(0,'#10617a');g.addColorStop(.5,'#d4e6ca');g.addColorStop(1,'#629e9c');
   oval(c,0,0,24,13,g);oval(c,0,1,22,1,'#fce189');oval(c,-15,-3,2,2,'#04363e');c.restore()
 }
 c.globalCompositeOperation='screen';
 for(let j=0;j<5;j++){
   c.save();c.translate(206+j*98,0);c.rotate(-.52-.1*wave(.45*t+j));
   const g=c.createLinearGradient(-100,0,100,0);g.addColorStop(0,'#ffe29600');g.addColorStop(.5,'#ffecaa1f');g.addColorStop(1,'#ffe29600');
   c.fillStyle=g;c.fillRect(-100,0,200,1200);c.restore()
 }
 for(let j=0;j<140;j++){
   const y=920-((t*16+noise(j)*928)%925);c.globalAlpha=noise(j+41)*.62;
   oval(c,noise(j*9)*1660+12*wave(t+j),y,1.65,1.65,'#caffee')
 }
}
function wadi(c,t,{noise,oval,glow}){
 const clear=ease((t-.4)/4.5),level=1-clear;
 c.fillStyle='rgba(3,21,45,'+level*.49+')';c.fillRect(0,0,1672,941);
 // Follow the three bends of the channel. The basin holds water after the crest passes.
 const channel=new Path2D('M915 -25 Q796 39 738 80 T659 179 Q642 232 747 344 T761 530 Q665 579 794 687 T682 984');
 c.save();c.strokeStyle='#49312451';c.lineWidth=116;c.globalAlpha=1-.74*clear;c.stroke(channel);
 c.strokeStyle='#856c4c';c.lineWidth=36+76*level;c.stroke(channel);
 c.strokeStyle='#ccb78d';c.lineWidth=10+32*level;c.setLineDash([31,23,6,28]);c.lineDashOffset=-t*104;c.stroke(channel);c.restore();
 c.save();c.translate(444,304);c.transform(1,-.25,0,.49,0,0);c.scale(.67+.3*ease(t*.7),.67+.3*ease(t*.7));
 const pool=c.createLinearGradient(0,-160,0,160);pool.addColorStop(0,'#594f40');pool.addColorStop(1,'#b19979');
 oval(c,0,0,168,136,pool);
 for(let j=0;j<57;j++){c.globalAlpha=.3*noise(j);oval(c,212*noise(j+9)-102,157*noise(j+18)-80+2*wave(t*2+j),15,2,'#fff9cf')}
 c.restore();
 if(ready(mistBank)){
   c.globalAlpha=.62*level;c.drawImage(mistBank,-370-560*clear,-335,1560,920);c.globalAlpha=1
 }
 if(level>.01){
   c.strokeStyle='#dcf1ff88';c.lineWidth=2;
   for(let j=0;j<390;j++){
     const y=(t*1010+noise(7*j)*1010)%1010,x=noise(j+2)*1950-y*.16;
     c.globalAlpha=level*noise(j);c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+32);c.stroke()
   }
 }
 c.globalAlpha=.56*clear;glow(c,520,140,740,'#ffe2a65e')
}
function coast(c,t,[before],{glow,noise,oval}){
 const built=ease((t-.52)/2.65);
 if(ready(before)&&built<1){c.globalAlpha=1-built;c.drawImage(before,0,0,1672,941);c.globalAlpha=1}
 // The finished campus frame already includes a parked bus at the school gate.
 c.save();c.scale(2,2);
 c.globalCompositeOperation='screen';
 for(let j=0;j<90;j++){
   const y=100+362*noise(j),x=804-.0018*(y-140)**2+80*noise(j+1);
   c.globalAlpha=.46*(.5+.5*wave(t*3+j))**3;
   oval(c,x,y,noise(j)*5,.6,'#fffac9')
 }
 c.globalAlpha=built*.8;
 for(let j=0;j<3;j++){const q=Math.max(0,arc(t*1.45-j*.62))**16;
 glow(c,[181,257,297][j],[263,250,268][j],10+23*q,'rgba(193,237,255,'+q+')')}
 c.restore();
 // A second electric shuttle follows the upper coast road, easing through the bend.
 let p=(t%14)/14,x=1480-250*p,y=184+70*p;
 c.save();c.globalAlpha=Math.min(1,p*12,(1-p)*12);c.translate(x,y);c.rotate(-.28);
 oval(c,-4,8,23,7,'#001b254d');
 c.fillStyle='#036b69';c.fillRect(-20,-8,40,16);c.fillStyle='#112739';c.fillRect(-19,-5,37,8);
 c.fillStyle='#dce8e7';c.fillRect(-18,-10,37,6);
 for(let k=-12;k<17;k+=7){c.fillStyle='#7ba2ab';c.fillRect(k,-4,1,7)}
 for(let k of [-12,12])oval(c,k,8,3,3,'#122032');c.restore()
}
let mistBank;
const clips=[null,null,null,'ajman-hidden-world/sound/aj-foley.mp3','umm-al-quwain-pearl/sound/water.mp3','ras-al-khaimah-before-the-flood/audio/seal.mp3','fujairah-2050/sound/reward.mp3'];
let ambient=null,soundOn=false;
try{soundOn=localStorage.getItem('sevenEmirates:map:ambience')==='on'}catch{}
function stopAmbience(){
 if(!ambient)return;
 ambient();ambient=null
}
function playAmbience(i){
 try{startSound(i)}catch{soundOn=false;$('soundscape').hidden=true}
}
function startSound(i){
 stopAmbience();
 const button=$('soundscape');
 button.hidden=i<2||!localGames||offline;
 if(button.hidden)return;
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z '+(soundOn?'M16 8q4 4 0 8 M19 5q7 7 0 14':'M16 9l6 6m-6 0 6-6')+'"/></svg>';
 label('soundscape',soundOn?t('Mute scene','كتم الصوت'):t('Play sound','تشغيل الصوت'));
 if(!soundOn)return;
 if(i===2){
   // Short mechanical clicks as the bottle, flakes and thread appear.
   const AudioEngine=window.AudioContext||window.webkitAudioContext;if(!AudioEngine)return;
   const ctx=new AudioEngine();
   for(let j=0;j<3;j++){
     const samples=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.24),ctx.sampleRate),a=samples.getChannelData(0);
     for(let k=0;k<a.length;k++)a[k]=(Math.random()-.5)*.14*Math.exp(-k/a.length*7);
     const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
     source.buffer=samples;filter.frequency.value=1100+j*390;source.connect(filter).connect(ctx.destination);source.start(ctx.currentTime+.48+j*.82)
   }
   ambient=()=>ctx.close();return
 }
 const player=new Audio('../'+clips[i]);
 const release=()=>{player.pause();player.removeAttribute('src');player.load()};
 ambient=release;player.volume=.26;
 player.play().catch(()=>{if(ambient===release){soundOn=false;playAmbience(i)}})
}
$('soundscape').onclick=()=>{
 soundOn=!soundOn;
 try{localStorage.setItem('sevenEmirates:map:ambience',soundOn?'on':'off')}catch{}
 playAmbience(sceneId)
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAmbience()});
