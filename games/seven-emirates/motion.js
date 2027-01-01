// Decorative miniature plates sit on labels. All geographic anchors stay on the source layer.
const models=@models@,clouds=@clouds@,waterSamples=@sea@;
const sea=$('tide'), paint=context2d(sea);
const banks=[[-258,-100,124,.24],[-85,-158,142,.29],[29,-142,70,.26],[-139,97,103,.29],[38,172,98,.26],[287,83,116,.35],[274,-175,97,.35],[-122,-32,59,.16],[114,39,64,.21]];
const atmosphere=banks.map(([x,y,width,alpha],i)=>{
 const img=document.createElement('img');img.alt='';img.src=clouds[i%2];img.style.cssText='--speed:'+(39+i*5)+'s;--delay:-'+(i*17)+'s;opacity:'+alpha;
 $('sky').append(img);return img
});
const waveData=waterSamples.map(([x,y,angle,d],i)=>[x,y,Math.cos(angle),Math.sin(angle),d,(i*1.61803)%1]);
let ratio=1,lastPaint=-500,skyFrame=0;
function placeWeather(){
 ratio=Math.min(devicePixelRatio,1.5);
 if(paint&&(sea.width!==Math.round(W*ratio)||sea.height!==Math.round(H*ratio))){
   sea.width=Math.round(W*ratio);sea.height=Math.round(H*ratio);paint.setTransform(ratio,0,0,ratio,0,0);
 }
 atmosphere.forEach((img,i)=>{
   const [x,y,w]=banks[i],[a,b]=P(x,y);
   img.style.width=Math.min(W*.37,w*k)+'px';img.style.left=a+'px';img.style.top=b+'px';
 });
 lastPaint=-500;
 if(reduce.matches)ocean(0);
}
function ocean(time){
 if(!paint)return;
 paint.clearRect(0,0,W,H);
 // Position each wavefront along the tangent of the nearest shoreline.
 paint.lineCap='round';paint.strokeStyle='#c3fff7';
 const scale=Math.min(2.1,Math.sqrt(k));
 for(const [x,y,nx,ny,d,key] of waveData){
   const phase=(time*(.12+.105*key)+key*49)%1;
   const fall=Math.sin(phase*Math.PI), move=(.5-phase)*Math.min(1.72,d*.83);
   const u=offsetX+(x-cx+move*nx)*k,v=offsetY+(y-cy+move*ny)*k;
   if(u<0||v<0||u>W||v>H)continue;
   const length=scale*(.45+1.55*key)*fall;
   paint.globalAlpha=(.11+.43*Math.pow(.86,d))*fall*fall;
   paint.lineWidth=.5+scale*.45;
   paint.beginPath();paint.moveTo(u+ny*length,v-nx*length);
   paint.quadraticCurveTo(u+nx*.8,v+ny*.8,u-ny*length,v+nx*length);paint.stroke();
   if(key>.93){
     const flash=Math.max(0,Math.sin(key*534+time*2.2))**8;
     paint.globalAlpha=flash*fall*.9;
     paint.fillStyle='#ffefc4';paint.fillRect(u-2,v,4,1);paint.fillRect(u-.5,v-1,1,3);
   }
 }
 // Gulls glide over the Arabian Gulf with staggered wing beats.
 if(!compact()&&zoom<1.9){
   paint.strokeStyle='#f7ffed';paint.lineWidth=1.15;
   const arc=time*.072;
   for(let j=0;j<5;j++){
     const [x,y]=P(-59+Math.sin(arc)*25-j*5.4,-51+Math.cos(arc)*13+(j%2?-1:1)*j*2.2);
     const lift=2.7+Math.sin(time*5.8+j)*Math.max(0,Math.sin(time*1.7+j)) * 3;
     paint.globalAlpha=.76-j*.06;paint.beginPath();paint.moveTo(x-5,y-lift);
     paint.quadraticCurveTo(x-1,y-2,x,y);paint.quadraticCurveTo(x+1,y-2,x+5,y-lift);paint.stroke()
   }
 }
 paint.globalAlpha=1;
}
function waveLoop(now){
 if(reduce.matches||document.hidden||$("finale").open||$("diploma").open||$("prologue").open||$("memory").open||!$('journey').hidden){skyFrame=0;return}
 if(now-lastPaint>42){ocean(now/1000);lastPaint=now}
 skyFrame=requestAnimationFrame(waveLoop);
}
function wake(){
 if(paint&&!skyFrame&&!reduce.matches)skyFrame=requestAnimationFrame(waveLoop);
 if(reduce.matches)ocean(0);
}
document.addEventListener('visibilitychange',wake);onMotionChange(wake);
