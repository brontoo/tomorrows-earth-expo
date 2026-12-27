import React,{useEffect,useRef,useState} from 'react';
import {workshops,type Duo,type Material} from './rich-copy';
import type {StationProps} from './Pet';
import {renderArt,links} from './rich-media';
export function Station({kind,ar,active,batch,input,onBack,onMade}:StationProps&{kind:Material}){
 const [ix,index]=useState(0), [pct,setPct]=useState(0),[mode,setMode]=useState<'hold'|'auto'|null>(null), [gap,setGap]=useState(24), [done,finish]=useState(false), [zoom,detail]=useState(false);
 const scene=useRef<HTMLDivElement>(null), used=useRef(0), motor=useRef<'hold'|'auto'|null>(null), owner=useRef<number|'key'|null>(null), focus=useRef<HTMLHeadingElement>(null);
 const change=(v:typeof mode)=>{motor.current=v;setMode(v)};
 const stop=()=>{owner.current=null;change(null)};
 const choose=([en,arabic]:Duo)=>ar?arabic:en;
 const L=(en:string,arabic:string)=>ar?arabic:en;
 const val=(n:number)=>ar?String(n).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[Number(x)]):String(n);
 const w=workshops[kind], step=w.steps[ix], art=renderArt[kind];
 const hasGap=kind==='aluminium'&&ix===1, ready=!hasGap||gap>=43&&gap<=68;
 useEffect(()=>{if(!active)stop()},[active]);
 useEffect(()=>{
  const hidden=()=>{if(document.hidden)stop()};
  window.addEventListener('blur',stop);document.addEventListener('visibilitychange',hidden);
  return()=>{window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',hidden)};
 },[]);
 useEffect(()=>{
  if(!active||!mode||done)return;
  let id=0,last=performance.now();
  const tick=(now:number)=>{
   if(!motor.current)return;
   const v=used.current=Math.min(step.ms,used.current+Math.min(60,Math.max(0,now-last)));last=now;
   const ratio=v/step.ms, from=Math.max(0,Math.min(1,1-(ratio-.18)*1.58)), to=Math.max(0,Math.min(1,(ratio-.37)*1.83));
   if(scene.current){const props=scene.current.style;props.setProperty('--ww-phase',`${ratio}`);props.setProperty('--ww-from',`${from}`);props.setProperty('--ww-to',`${to}`);props.setProperty('--ww-lift',`${Math.sin(Math.PI*ratio)*-24}%`);props.setProperty('--ww-tumble',`${Math.sin(ratio*Math.PI*6)*11}deg`);props.setProperty('--ww-slide',`${(ratio-.45)*27}%`)}
   setPct(Math.floor(ratio*100));
   if(ratio===1){stop();return}id=requestAnimationFrame(tick);
  };
  id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id);
 },[mode,ix,active,done]);
 const begin=(id:number|'key')=>{if(!active||!ready||pct===100||owner.current!==null||motor.current==='auto')return false;owner.current=id;change('hold');return true};
 const end=(id:number|'key')=>{if(owner.current===id)stop()};
 const advance=()=>{
  if(ix===w.steps.length-1){finish(true);onMade()}
  else{index(ix+1);setPct(0);used.current=0;for(const x of ['phase','from','to','lift','tumble','slide'])scene.current?.style.removeProperty(`--ww-${x}`)}
  requestAnimationFrame(()=>focus.current?.focus({preventScroll:true}));
 };
 const spinLabel=mode==='hold'?L('Release to pause','ارفعي إصبعك للتوقّف مؤقتاً'):choose(step.hold);
 const hold=<button type="button" className="pet-btn pet-primary pet-hold" data-holding={mode==='hold'} disabled={!ready||mode==='auto'}
  onPointerDown={e=>{if(e.isPrimary&&e.button===0&&begin(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId)}}
  onPointerUp={e=>end(e.pointerId)} onPointerCancel={e=>end(e.pointerId)} onLostPointerCapture={e=>end(e.pointerId)} onBlur={()=>end('key')}
  onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)begin('key')}}} onKeyUp={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();end('key')}}}
  onClick={e=>{if(e.detail===0&&ready&&owner.current===null)change(motor.current==='auto'?null:'auto')}} onContextMenu={e=>e.preventDefault()}>
  <i className="pet-hold-indicator" aria-hidden="true"/>{spinLabel}</button>;
 return <section className="pet-shell ww-station" data-kind={kind} data-step={ix} data-done={done} dir={ar?'rtl':'ltr'}>
  <header className="pet-head"><div className="pet-brand"><span aria-hidden="true" className="pet-emblem">♻</span><div><b>{L('WASTE WARRIORS','أبطال التدوير')}</b><small>{L('SHARJAH / RECYCLING WORKSHOP','الشارقة / ورشة إعادة التدوير')}</small></div></div><button type="button" className="pet-lang" onClick={()=>{stop();onBack()}}>{L('Back to workshop','العودة إلى الورشة')}</button></header>
  <div className="pet-title"><h1>{choose(w.name)}</h1><span><i aria-hidden="true"/>{input}</span></div>
  <ol className="pet-steps ww-steps" aria-label={L('Process steps','مراحل المعالجة')}>{w.steps.map((item,i)=><li key={i} aria-current={!done&&ix===i?'step':undefined} data-complete={done||ix>i}><span>{done||ix>i?'✓':val(i+1)}</span><b>{choose(item.head)}</b></li>)}</ol>
  <div className="pet-play">
   <div className="pet-scene ww-scene" ref={scene} data-zoom={zoom} data-running={!!mode} data-stage={ix}>
    <img className="pet-backdrop" src={done?art.product:art.machine} alt={done?choose(w.alt):''}/>
    <div className="pet-vignette" aria-hidden="true"/>
    <span className="pet-scene-tag"><i aria-hidden="true"/>{done?L('Output table','طاولة الفحص'):choose(w.name)}</span>
    {!done&&<div className="ww-machine" aria-hidden="true"><i className="ww-bed"/><i className="ww-tool ww-tool-left"/><i className="ww-tool ww-tool-right"/><i className="ww-flow"/><div className="ww-materials"><img className="ww-before" src={art.parts[ix]} alt=""/><img className="ww-after" src={art.parts[ix+1]} alt=""/></div><div className="ww-flecks">{Array.from({length:11},(_,i)=><i key={i} style={{left:`${i*9}%`,animationDelay:`${i*-.062}s`}}/>)}</div></div>}
    {!done&&pct<100&&<div className="pet-scene-hold" dir={ar?'rtl':'ltr'}>{hold}</div>}
   </div>
   <div className="pet-console">
    <div className="pet-console-label"><span>{done?L('Batch complete','اكتملت الدفعة'):batch}</span><span dir="ltr">{val(ix+1)} / {val(w.steps.length)}</span></div>
    <h2 tabIndex={-1} ref={focus}>{choose(done?w.product:step.head)}</h2>
    <p className="pet-instruction">{choose(done?w.reward:step.desc)}</p>
    {!done&&<div className="pet-feedback ww-feedback" aria-live="polite">{pct===100?choose(step.fact):mode?L('In motion','قيد التشغيل'):pct>0?L('Paused. Your progress is saved.','توقّف مؤقتاً. تم حفظ تقدّمك.'):' '}</div>}
    {!done&&hasGap&&pct<100&&<label className="pet-meter"><span>{L('Roller gap','المسافة بين الدرافيل')}</span><bdi className={ready?'pet-good':''}>{ready?L('Ready','جاهزة'):L('Move to green','حرّكي إلى الأخضر')}</bdi><input type="range" className="ww-gap" min="0" max="100" dir="ltr" value={gap} disabled={!!mode} onChange={e=>setGap(+e.currentTarget.value)}/></label>}
    {!done&&<label className="pet-meter"><span>{L('Progress','التقدّم')}</span><bdi>{val(pct)}%</bdi><progress value={pct} max={100}/></label>}
    <div className="pet-actions ww-actions">{done?<><button type="button" className="pet-btn pet-minor" onClick={()=>detail(!zoom)}>{zoom?L('See the whole scene','شاهدي المشهد كاملاً'):L('Inspect the product','افحصي المنتج عن قرب')}</button><button type="button" className="pet-btn pet-primary" onClick={onBack}>{L('Back to workshop','العودة إلى الورشة')}</button></>:pct===100?<button type="button" className="pet-btn pet-primary" onClick={advance}>{ix===w.steps.length-1?L('Reveal the product','شاهدي المنتج'):choose(w.steps[ix+1].head)}</button>:<><div className="pet-console-hold">{hold}</div><button type="button" className="pet-btn pet-minor" disabled={!ready||mode==='hold'} onClick={()=>change(motor.current==='auto'?null:'auto')}>{mode==='auto'?L('Pause','أوقفي مؤقتاً'):pct>0?L('Resume without holding','استأنفي دون ضغط مطوّل'):L('Start without holding','ابدئي دون ضغط مطوّل')}</button></>}</div>
   </div>
  </div>
  <details className="pet-sources"><summary>{L('How the real process works','كيف تتم العملية في الواقع؟')}</summary><p>{L('This is a simplified game, not a guide to operating real equipment.','هذه لعبة مبسّطة وليست دليلاً لتشغيل المعدات الحقيقية.')} <a href={links[kind].url} target="_blank" rel="noreferrer">{links[kind].name}</a></p></details>
 </section>;
}
