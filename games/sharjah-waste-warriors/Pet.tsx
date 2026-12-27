import React, {useEffect, useRef, useState} from 'react';
import {content} from './pet-copy';
import floor from './photos/floor.webp';
import loom from './photos/loom.webp';
import rinse from './photos/rinse.webp';
import spin from './photos/spin.webp';
import crush from './photos/crush.webp';
import textile from './photos/textile.webp';
import bottle from './photos/bottle.webp';
import flakes from './photos/flakes.webp';
import spool from './photos/spool.webp';

export type StationProps={ar:boolean;active:boolean;batch:string;input:string;onBack:()=>void;onMade:()=>void};
const drops=Array.from({length:49},(_,i)=>({x:((i*53)%107)/107,y:((i*23)%53)/53,n:i}));
export function Pet({ar,active,batch,input,onBack,onMade}:StationProps){
 const [step,setStep]=useState(0), [task,setTask]=useState(0),[motion,setMotion]=useState(''),[drive,setDrive]=useState<'hold'|'auto'|null>(null),[wash,setWash]=useState(0),[wound,setWound]=useState(0),[dial,setDial]=useState(25),[woven,setWoven]=useState(0),[done,setDone]=useState(false),[zoom,setZoom]=useState(false);
 const timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
 const title=useRef<HTMLHeadingElement|null>(null), pending=useRef(false), loomZone=useRef<HTMLDivElement|null>(null);
 const owner=useRef<number|'key'|null>(null), driving=useRef<'hold'|'auto'|null>(null), history=useRef([0,0,0]);
 const setRun=(mode:'hold'|'auto'|null)=>{driving.current=mode;setDrive(mode)};
 const stop=()=>{owner.current=null;setRun(null)};

 const t=content[ar?'ar':'en'], num=(n:number)=>new Intl.NumberFormat(ar?'ar-AE-u-nu-arab':'en',{useGrouping:false}).format(n);
 useEffect(()=>{if(!active)stop()},[active]);
 const move=(name:string, then:()=>void, time=1550)=>{if(motion)return;setMotion(name);timeout.current=setTimeout(()=>{setMotion('');then();timeout.current=null},time)};
 useEffect(()=>{for(const asset of [crush,rinse,spin,loom,textile,flakes,spool]){const texture=new Image();texture.src=asset}return()=>{if(timeout.current)clearTimeout(timeout.current)}},[]);
 useEffect(()=>{
  const pause=stop;
  const hidden=()=>{if(document.hidden)pause()};
  window.addEventListener('blur',pause);document.addEventListener('visibilitychange',hidden);
  return()=>{window.removeEventListener('blur',pause);document.removeEventListener('visibilitychange',hidden)};
 },[]);
 useEffect(()=>{
  if(!drive||task!==0||step<2)return;
  let frame=0,last=performance.now(),slot=step-2;
  const tick=(now:number)=>{
   if(!driving.current)return;
   const ms=step===2?2900:step===3?3200:4800;
   const elapsed=history.current[slot]=Math.min(ms,history.current[slot]+Math.min(60,Math.max(0,now-last)));
   last=now;
   const percent=Math.floor(elapsed/ms*100);
   if(step===4){
    const fraction=elapsed/ms;
    const travel=(1-Math.cos(fraction*Math.PI*4))/2;
    loomZone.current?.style.setProperty('--track',`${travel*316.667}%`);
    loomZone.current?.style.setProperty('--woven',`${fraction*72}%`);
   }
   (step===2?setWash:step===3?setWound:setWoven)(percent);
   if(elapsed===ms){stop();if(step===3)setTask(1);return}
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
 },[drive,step,task]);
 useEffect(()=>{if(pending.current&&active){title.current?.focus({preventScroll:true});pending.current=false}},[step,done,active]);
 const jump=(n:number)=>{pending.current=true;setStep(n);setTask(0)};
 const reset=()=>{if(timeout.current)clearTimeout(timeout.current);setMotion('');stop();history.current=[0,0,0];loomZone.current?.removeAttribute('style');setWash(0);setWound(0);setDial(25);setWoven(0);setDone(false);setZoom(false);jump(0)};
 const go=(label:string, fn:()=>void, disabled=false, kind='primary')=><button type="button" className={'pet-btn pet-'+kind} onClick={fn} disabled={disabled}>{label}</button>;
 const spr=step<2?(step===1&&task===2?1:0):step===2||step===3&&task===0?1:2;
 const spray=step===2&&!!drive&&wash<100;
 const spinPhase=step===3&&task===0&&(!!drive||wound>0);
 const phase=spinPhase?'spin':motion;
 const progress=step===2?wash:step===3?wound:woven;
 const canRun=step!==3||validDial(dial);
 const holdLabel=step===2?t.holdRinse:step===3?t.holdSpin:t.holdWeave;
 function validDial(value:number){return value>=44&&value<=68}
 const startHold=(id:number|'key')=>{if(!canRun||progress===100||driving.current==='auto'||owner.current!==null)return false;owner.current=id;setRun('hold');return true};
 const endHold=(id:number|'key')=>{if(owner.current===id)stop()};
 const holdControl=
  <button type="button" className="pet-btn pet-primary pet-hold" data-holding={drive==='hold'} disabled={!canRun||drive==='auto'}
   onPointerDown={e=>{if(e.isPrimary&&e.button===0&&startHold(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerUp={e=>endHold(e.pointerId)} onPointerCancel={e=>endHold(e.pointerId)} onLostPointerCapture={e=>endHold(e.pointerId)}
   onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)startHold('key')}}}
   onKeyUp={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();endHold('key')}}} onBlur={()=>endHold('key')}
   onContextMenu={e=>e.preventDefault()}
   onClick={e=>{if(e.detail===0&&owner.current===null&&canRun)setRun(driving.current==='auto'?null:'auto')}}>
   <span aria-hidden="true" className="pet-hold-indicator"/>{drive==='hold'?t.release:holdLabel}
  </button>;
 const controls=<>
  <div className="pet-console-hold">{holdControl}</div>
  {go(drive==='auto'?t.pause:progress>0?t.resume:t.handsFree,()=>setRun(driving.current==='auto'?null:'auto'),!canRun||drive==='hold','minor')}
 </>;
 const current=t.stages[step];
 const inspect=()=>move('scan',()=>setTask(1),900);

 const speed=dial<44?t.low:dial>68?t.high:t.steady, valid=dial>=44&&dial<=68;
 return <section className="pet-shell" dir={ar?'rtl':'ltr'} data-step={step} data-done={done}>
  <header className="pet-head"><div className="pet-brand"><span aria-hidden="true" className="pet-emblem">♻</span><div><b>{t.brand}</b><small>{t.site}</small></div></div><button type="button" className="pet-lang" onClick={onBack}>{ar?'العودة إلى الورشة':'Back to workshop'}</button></header>
  <div className="pet-title"><h1>{t.title}</h1><span><i aria-hidden="true"/>{input}</span></div>
  <ol className="pet-steps" aria-label={ar?'مراحل المعالجة':'Process steps'}>{t.stages.map(([name],i)=><li key={i} aria-current={!done&&step===i?'step':undefined} data-complete={done||step>i}><span>{done||step>i?'✓':num(i+1)}</span><b>{name}</b></li>)}</ol>
  <div className="pet-play">
   <div className="pet-scene" data-phase={phase} data-running={!!drive} data-zoom={zoom} data-spray={spray} data-prepared={step>0||task>1} data-guard={step===1&&task>0} data-stage={step}>
    <img className="pet-backdrop" src={done?textile:[floor,crush,rinse,spin,loom][step]} alt={done?(ar?'لفة قماش فيروزي فوق طاولة الفحص':'A roll of finely woven turquoise fabric on the inspection table'):''} />
    <div className="pet-vignette" aria-hidden="true"/>
    <div className="pet-scene-tag"><i aria-hidden="true"/>{done?t.inspection:step===4?t.loom:t.machine}</div>
    {!done&&<>
     {step<4&&<div className="pet-chamber" aria-hidden="true">
      {step===1&&<div className="pet-safety"/>}
      {step===2&&task===0&&<div className="pet-water"/>}
      {(step===2&&task===0||phase==='crush'||phase==='spin')&&<div className="pet-particles">{drops.map(({x,y,n})=><i key={n} style={{left:`${x*96}%`,top:`${y*78}%`,animationDelay:`${-n*.041}s`}}/>)}</div>}
      {phase==='spin'&&<div className="pet-filaments"/>}
      <img className={'pet-material pet-material-'+spr} src={[bottle,flakes,spool][spr]} alt=""/>
      {motion==='crush'&&<img className="pet-emerging" src={flakes} alt=""/>}
      {phase==='spin'&&<img className="pet-emerging" src={spool} alt=""/>}
      {step===0&&task===1&&<span className="pet-id">PET 1</span>}
      {motion==='cap'&&<span className="pet-cap"/>}
     </div>}
     {step===0&&task===0&&<button type="button" className="pet-inspect" aria-label={t.inspectScene} disabled={!!motion} onClick={inspect}/>}
     {step===4&&<div className="pet-loom" ref={loomZone} aria-hidden="true"><i className="pet-cloth"/><i className="pet-shuttle"/></div>}
     <span className="pet-caption">{motion==='crush'?t.crushing:phase==='spin'?t.spinning:step===4?t.loom:t.assets[spr]}</span>
    </>}
    {!done&&task===0&&(step===2&&wash<100||step===3||step===4&&woven<100)&&<div className="pet-scene-hold" dir={ar?'rtl':'ltr'}>{holdControl}</div>}
   </div>
   <div className="pet-console" aria-label={t.moveMessage}>
    <div className="pet-console-label"><span>{done?t.finished:batch}</span><span dir="ltr">{done?`${num(5)} / ${num(5)}`:`${num(step+1)} / ${num(5)}`}</span></div>
    <h2 tabIndex={-1} ref={title}>{done?t.fabric:current[1]}</h2>
    <p className="pet-instruction">{done?t.reward:current[2]}</p>
    {!done&&<div className="pet-feedback" aria-live="polite">
      {step===0&&(task===1?t.inspected:task===2?t.capped:'')}
      {step===1&&(motion==='crush'?t.crushing:task===2?t.crushed:'')}
      {step===2&&(task===1?t.rinsed:(wash===100?t.rinseDone:drive?t.rinsing:wash>0?t.paused:''))}
      {step===3&&(task===1?t.spun:drive?t.spinning:wound>0?t.paused:'')}
      {step===4&&(woven===100?t.weaveDone:drive?t.weaving:woven>0?t.paused:'')}
    </div>}
    {step===2&&task===0&&!done&&<label className="pet-meter">{t.cleanliness}<bdi>{num(wash)}%</bdi><progress value={wash} max={100}/></label>}
    {step===3&&task===0&&!done&&<label className="pet-meter" htmlFor="pet-dial">{t.dial}<span className={valid?'pet-good':''}>{speed}</span><input id="pet-dial" type="range" min="0" max="100" dir="ltr" value={dial} aria-valuetext={speed} disabled={!!drive} onChange={e=>setDial(+e.currentTarget.value)}/></label>}
    {step===3&&task===0&&!done&&<label className="pet-meter">{t.spinProgress}<bdi>{num(wound)}%</bdi><progress value={wound} max={100}/></label>}
    {step===4&&!done&&<label className="pet-meter">{t.weaveProgress}<bdi>{num(woven)}%</bdi><progress value={woven} max={100}/></label>}
    <div className="pet-actions">
     {done?<>{go(zoom?t.wider:t.detail,()=>setZoom(!zoom),false,'minor')}{go(ar?'العودة إلى الورشة':'Back to workshop',onBack)}</>:
      step===0?(task===0?go(t.inspect,inspect,!!motion):task===1?go(t.cap,()=>move('cap',()=>setTask(2),650),!!motion):go(t.next,()=>jump(1))):
      step===1?(task===0?go(t.guard,()=>{setTask(1);move('guard',()=>{},570)}):task===1?go(t.feed,()=>move('crush',()=>setTask(2),2200),!!motion):go(t.stages[2][1],()=>jump(2))):
      step===2?(task===1?go(t.stages[3][1],()=>jump(3)):wash<100?controls:go(t.dry,()=>move('drain',()=>setTask(1),950),!!motion)):
      step===3?(task===1?go(t.advance,()=>jump(4)):controls):
      woven<100?controls:go(t.unveil,()=>{pending.current=true;setDone(true);onMade()})}
    </div>
    {step===3&&task===0&&!valid&&<small className="pet-hint">{t.noSpin}</small>}
    {!done&&(step>0||task>0)&&go(t.reset,reset,false,'reset')}
   </div>
  </div>
  <details className="pet-sources"><summary>{t.more}</summary><p>{t.foot} <a href="https://plasticsrecycling.org/how-recycling-works/the-plastic-recycling-process/">Association of Plastic Recyclers</a> · <a href="https://www.recyclingtoday.com/article/weaving-a-plastics-sustainability-story/">Recycling Today</a></p></details>

 </section>
}
