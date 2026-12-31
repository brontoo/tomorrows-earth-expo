// Foreground motion on the arrival plates. Anchored to the cover image's optical centre.
function travelLight(index){
 const fx=$('ambience');
 fx.replaceChildren();
 if(reduce.matches)return;
 const kinds=['mangrove','office','factory','garden','pearl','storm','coast'];
 fx.className=kinds[index];
 const rand=i=>Math.abs(Math.sin((i+1)*438.652+index*29.7)*9451)%1;
 for(let i=0;i<[44,3,4,38,53,80,4][index];i++){
   const e=document.createElement('i');
   let x=rand(i)*100,y=rand(i+95)*100,s=.42+rand(i+22),d=2+rand(i+42)*3;
   if(index===0||index===4)y=64+y*.34;
   if(index===1)y=16+i*32;
   if(index===2){x=46+i*4;y=39}
   if(index===3){y=10+y*.8;d*=1.65}
   if(index===5)d=.6+rand(i+61)*.48;
   if(index===6){x=65+i*7;y=11+rand(i)*13;d=6+i}
   e.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+s+';--period:'+d+'s;--delay:-'+rand(48+i)*d+'s';
   fx.append(e);
 }
}
