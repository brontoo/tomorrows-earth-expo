// Screen-space wildlife and lighting use the coordinates of the two 1672 x 941 plates.
function createHabitat(){
 const {sin,cos,PI}=Math,turn=2*PI;
 function noise(i){let n=sin(i*12.988+2.4)*43758.5453;return n-Math.floor(n)}
 function oval(c,x,y,a,b,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,turn);c.fill()
 }
 function glow(c,x,y,r,col){
   const light=c.createRadialGradient(x,y,0,x,y,r);
   light.addColorStop(0,col);light.addColorStop(1,'#ffcd7500');
   c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2)
 }
 // Cache the detailed anatomy once. Limb angles, projection and lighting change per stroke.
 function part(outline,colors,detail){
   const layer=document.createElement('canvas');layer.width=layer.height=480;
   const c=layer.getContext('2d');c.translate(240,240);c.scale(3,3);
   const contour=new Path2D(outline),g=c.createLinearGradient(-11,-18,14,49);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
   c.fillStyle=g;c.fill(contour);c.lineWidth=1.6;c.strokeStyle='#d9d697';c.stroke(contour);c.clip(contour);
   detail(c);return layer
 }
 function scales(c){
   for(let i=0;i<15;i++)for(let j=-6;j<7;j++){
     const x=j*6+3*(i%2),y=i*5-11;
     oval(c,x,y,2.72,2.2,noise(i*20+j)>.52?'#203e31a8':'#375331a1')
   }
 }
 const skin=['#244d3f','#839363','#afb57b','#677c42'];
 const arm=part('M-8 -6 Q4 -14 10 0 C16 12 10 40 -12 55 Q-20 62 -16 50 Q-10 27 -14 23 Q-16 17 -8 -6Z',skin,scales);
 const foot=part('M4 -5 Q11 2 6 11 C4 16 -1 23 -14 24 Q-23 9 -7 0Z',skin,scales);
 const head=part('M-17 -7 L-5 -7 Q4 -13 14 -6 Q23 0 14 6 Q4 13 -5 7 L-17 7Z',skin,c=>{
   scales(c);
   for(let d of [-1,1]){oval(c,10,6*d,3,2.3,'#c2bb7b');oval(c,10.7,6*d,2.25,1.7,'#0a1b15');oval(c,11,5.6*d,.6,.5,'#ffd')}
 });
 const shell=part('M-46 0 C-42 -15 -24 -29 -1 -31 C29 -33 39 -15 38 0 C39 15 29 33 -1 31 C-24 29 -42 15 -46 0Z',['#344c36','#958150','#173729'],c=>{
   for(let k=0;k<24;k++){
     const u=k*turn/24;
     c.strokeStyle='#c5c68ba6';c.beginPath();c.moveTo(0,0);c.lineTo(50*cos(u),38*sin(u));c.stroke()
   }
   const plates=['M-41 0L-35 -9 -28 -8 -22 0 -28 8 -35 9Z','M-22 0L-28 -8 -15 -12 -7 0 -15 12 -28 8Z','M-7 0L-15 -12 3 -13 12 0 3 13 -15 12Z','M12 0L3 -13 21 -10 28 0 21 10 3 13Z','M28 0L21 -10 31 -12 Q38 0 31 12L21 10Z'];
   for(const s of [-1,1]){
     c.save();c.scale(1,s);
     for(const shape of ['M-35 -9Q-26 -21 -16 -22L-15 -12 -28 -8Z','M-16 -22Q-8 -26 2 -27L3 -13 -15 -12Z','M2 -27 Q11 -28 20 -24L21 -10 3 -13Z','M20 -24Q28 -20 31 -12L21 -10Z',...plates]){
       let p=new Path2D(shape);
       c.fillStyle='#414526';c.fill(p);c.strokeStyle='#aa9f64';c.lineWidth=1;c.stroke(p)
     }
     c.restore()
   }
   for(let i=0;i<640;i++)oval(c,82*noise(i)-44,60*noise(i+787)-30,noise(i*21)*2,.55,'#e6bb6044');
   let gloss=c.createRadialGradient(9,-11,1,3,0,37);
   gloss.addColorStop(0,'#ffffa87b');gloss.addColorStop(.65,'#93994e1a');gloss.addColorStop(1,'#061f1fa4');
   c.fillStyle=gloss;c.fillRect(-50,-40,95,80)
 });
 function sprite(c,layer){c.drawImage(layer,-80,-80,160,160)}
 function swim(c,t,j,radius){
   const beat=2.32*t+j*4.1;
   const theta=[.43,3.18,4.72][j]+t*.237+.022*sin(beat);
   const x=1020+radius*sin(theta),y=575+125*cos(theta)+12*sin(theta*3+j);
   const facing=Math.atan2((-125*sin(theta)+36*cos(theta*3+j))/.68,radius*cos(theta));
   const size=[1.47,1.15,.81][j]*(.95+.24*cos(theta));
   const depth=.54-.34*cos(beat*.47+j*6)+.09*sin(beat);
   c.save();c.translate(x,y);c.scale(size,size*.68);
   c.save();c.translate(-18*depth,19*depth+10);c.rotate(facing);
   const shade=c.createRadialGradient(0,0,8,0,0,66);
   shade.addColorStop(0,'#00312d69');shade.addColorStop(1,'#01282800');
   oval(c,0,0,66,66,shade);c.restore();
   c.save();c.rotate(facing);
   c.globalAlpha=.98-.37*depth;
   for(let side of [-1,1]){
     c.save();c.scale(1,side);c.translate(-27,14);c.rotate(.64+.16*sin(theta*3+side));sprite(c,foot);c.restore();
     // A quick power stroke, recovery and a short glide. Roll shortens the projected span.
     let f=beat+.075*side,phase=f-.41*sin(f);
     c.save();c.scale(1,side);c.translate(19,side*sin(f)*1.8+18);
     c.rotate(.22-.89*cos(phase)+.14*side*sin(theta));c.scale(.87+.11*cos(phase),.88-.19*sin(phase));
     c.rotate(.12*sin(phase-.8));sprite(c,arm);c.restore()
   }
   c.save();c.translate(42+2*cos(beat*.47),0);c.rotate(-.18+.05*sin(beat));sprite(c,head);c.restore();
   sprite(c,shell);
   c.globalAlpha=.06+.14*depth;
   oval(c,-2,0,41,30,'#30b7a4');c.restore();c.restore()
 }
 function inlet(c,t,radius){
   for(let j=2;j>=0;j--)swim(c,t,j,radius);
   for(let i=0;i<440;i++){
     const x=488+noise(i)*1170,y=350+(x-488)*.068+350*noise(i+80);
     const p=i*713+t*(1.6+noise(i)*1.4);
     c.globalAlpha=(.5+.5*cos(p))**8*(.08+.52*noise(i*7));
     oval(c,x+sin(p*.51)*4,y+sin(p)*1.2,1+noise(i*5)*7,.5+noise(i)*.7,'#fff5c9')
   }
   c.globalAlpha=1
 }
 // Bounds are surveyed on the skyline plate, in half-resolution pixels.
 const facades=[[202,213,273,300],[233,242,258,300],[286,304,244,303],[339,366,289,325],[370,381,250,325],[416,423,261,322],[442,465,255,310],[449,459,222,249],[489,504,277,317],[552,561,272,308],[559,565,226,270],[565,575,182,309],[570,578,111,180],[579,582,92,309],[585,589,136,270],[590,594,193,299],[596,600,244,309],[602,606,280,310],[631,646,270,294],[664,678,278,295],[690,722,241,296],[711,722,225,241],[749,765,265,312],[806,820,213,278],[823,834,203,290]];
 const panes=facades.flatMap(([x,end,y,bottom],j)=>{
   const rows=[];
   for(let row=y;row<bottom;row+=4){
     const key=Math.floor(row/17)*91+j*119;
     const off=1.05+2.65*noise(j+53)+.48*noise(key);
     for(let u=x;u<end-1;u+=2.8){
       const n=noise(row*84+u);
       if(n>.18)rows.push([u,row,n,noise(key)>.17?off:Infinity])
     }
   }
   return rows
 });
 function city(c,t){
   c.save();c.scale(2,2);
   c.globalCompositeOperation='lighter';
   for(const [x,y,n,off] of panes){
     if(t>=off+.21)continue;
     c.globalAlpha=(.3+.65*n)*Math.min(1,(off+.21-t)/.21);
     c.fillStyle=n>.42?'#ffd182':'#aabbcd';
     c.fillRect(x,y,1.72,2.1);
     c.globalAlpha*=.19;c.fillRect(x-.7,y-.5,3.5,3.4)
   }
   for(let j=0;j<10;j++){
     const d=j%2,u=(t*(.089+.018*noise(j))+noise(13*j))%1;
     const p=d?u:1-u,x=702+140*p,y=337-29*p+3*p*p+2.5*d;
     c.globalAlpha=Math.min(1,(1-p)*9,p*9);
     glow(c,x,y,4,d?'#ff4928':'#fff4b9');oval(c,x,y,.95,.55,d?'#ff6236':'#fffbe3')
   }
   c.globalAlpha=.85*Math.max(0,cos(t*2.5))**8;
   glow(c,577.6,5,4,'#ff663b');oval(c,577.6,5,.7,.7,'#ff8360');
   for(let i=0;i<570;i++){
     let phase=3.5*t+i*23;
     const x=[282,346,454,553,579,600,632,641,672,720,733,747,763,797,822][i%15];
     const y=353+115*noise(i);
     c.globalAlpha=(.5+.5*sin(phase))**4*(.38-.002*(y-353));
     oval(c,x+(noise(i*13)-.5)*(9+(y-353)*.12)+sin(phase*.5)*1.2,y+cos(phase)*.5,1+3*noise(3*i),.54,'#ffbd60')
   }
   c.restore()
 }
 function paint(i,canvas,full,t){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   const ratio=Math.min(2,devicePixelRatio),cw=Math.round(w*ratio),ch=Math.round(h*ratio);
   if(cw!==canvas.width||ch!==canvas.height){canvas.width=cw;canvas.height=ch}
   const c=context2d(canvas);if(!c)return;
   const s=Math.max(cw/1672,ch/941);
   c.resetTransform();c.clearRect(0,0,cw,ch);
   c.setTransform(s,0,0,s,(cw-1672*s)*(full?aims[i]:.5),(ch-941*s)*(full&&i===1?0:.5));
   if(i>=2){
     c.save();
     if(i===5||i===6){c.translate(1672,0);c.scale(-1,1)}
     drawRestoration(c,i,t,active.art,{noise,oval,glow},full);
     c.restore()
   }else if(i)city(c,t);else inlet(c,t,Math.max(155,Math.min(326,cw/s*.34)))
 }
 let active,frame,previous;
 function stop(){cancelAnimationFrame(frame);observer.disconnect();active=null}
 function render(){
   if(active)paint(active.i,active.canvas,active.full,reduce.matches?7:active.time)
 }
 const observer=observeSize(render);
 function tick(now){
   if(!active||document.hidden||reduce.matches)return;
   if(now-previous>=1000/(active.full?65:26)){
     active.time+=Math.min(.075,(now-previous)/1000);previous=now;render()
   }
   frame=requestAnimationFrame(tick)
 }
 function resume(){
   cancelAnimationFrame(frame);
   if(!active||document.hidden)return;
   previous=performance.now();render();
   if(!reduce.matches)frame=requestAnimationFrame(tick)
 }
 function play(i,canvas,full,startTime=0){
   if(!full&&active?.canvas===canvas&&active.i===i)return;
   stop();active={i,canvas,full,time:full?startTime:7,art:loadArt(i,render)};
   if(full&&i>=2){
     const session=active;
     Promise.all(session.art.map(img=>img.decode().catch(()=>{}))).then(()=>{
       if(session===active){active.time=startTime;resume()}
     })
   }
   observer.observe(canvas);resume()
 }
 document.addEventListener('visibilitychange',resume);
 onMotionChange(()=>{$('revisit').hidden=reduce.matches;resume()});
 return {play,stop,paint}
}
// Build the animated wildlife only when a scene is earned or previewed.
// The panorama and lesson still work when graphics acceleration or canvas is restricted.
let habitat;
function pauseScene(){if(habitat)habitat.stop()}
function animateHaven(index,canvas,full,startTime=0){
 if(habitat===null)return;
 try{
   if(!habitat){
     if(!context2d(canvas)||typeof Path2D!=='function'){habitat=null;return}
     habitat=createHabitat()
   }
   habitat.play(index,canvas,full,startTime)
 }catch(error){
   pauseScene();habitat=null;
   console.warn('Showing the still panorama.',error)
 }
}
