// These are enhancements. No single graphics or observer API is required to select a mission.
function context2d(canvas){
 try{return canvas.getContext('2d')}catch{return null}
}
function onMotionChange(callback){
 if(reduce.addEventListener)reduce.addEventListener('change',callback);
 else if(reduce.addListener)reduce.addListener(callback)
}
function observeSize(callback){
 if(typeof ResizeObserver==='function')return new ResizeObserver(callback);
 return {observe(){window.addEventListener('resize',callback)},disconnect(){window.removeEventListener('resize',callback)}}
}
function cancelEffects(el){
 if(el.getAnimations)el.getAnimations({subtree:true}).forEach(a=>a.cancel())
}
// Keep map guide and reward dialogs usable on older browsers.
for(const dialog of document.querySelectorAll('dialog')){
 if(typeof dialog.showModal==='function')continue;
 Object.defineProperty(dialog,'open',{get(){return this.hasAttribute('open')}});
 dialog.showModal=()=>dialog.setAttribute('open','');
 dialog.close=()=>dialog.removeAttribute('open');
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&dialog.open){
     if(dialog.oncancel)dialog.oncancel(e);else dialog.close()
   }
 })
}
