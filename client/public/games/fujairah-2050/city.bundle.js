"use strict";(()=>{var nn=[100,60,40,25],is=[[[34,26,21,9],[42,17,21,6],[39,26,13,8]],[[25,20,18,9],[32,13,16,6],[31,20,10,7]],[[21,23,6,9],[29,13,6,5],[25,22,2,6]]];function sn(i,e){let t=i.map((a,l)=>{if(a<0)return[0,0,0,0];let c=is[l][e[l]].slice();return(l===1&&a===4||l===2&&a===3)&&(c[3]+=2),c}),n=nn.map((a,l)=>t.reduce((c,h)=>c+h[l],0)),s=nn.map((a,l)=>Math.max(0,n[l]-a)),r=!s.some(Boolean),o=i.every(a=>a>=0);return{rows:t,totals:n,over:s,ok:r,complete:o,success:r&&o}}function yl(i,e){let t=i.slice();t[0]=1,t[1]<0&&(t[1]=i[2]===3?4:3),t[2]=7-t[1];let n=null;for(let a=0;a<27;a++){let l=[a%3,Math.floor(a/3)%3,Math.floor(a/9)];if(!sn(t,l).ok)continue;let c=l.map((d,u)=>d!==e[u]&&i[u]>=0),h=c.filter(Boolean).length;(!n||h<n.score)&&(n={score:h,changes:c,candidate:l})}if(!n||!n.score)return null;let s=[0,1,2].filter(a=>n.changes[a]),r=a=>{let l=e.slice();return l[a]=n.candidate[a],sn(i,l).over.reduce((c,h,d)=>c+h/nn[d],0)},o=s.sort((a,l)=>r(a)-r(l))[0];return[o,n.candidate[o]]}function no(i=[],e=Math.random){let t=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],n=[];for(let s=0;s<is.length;s++){let r=t.filter(o=>!n.includes(o)&&o.join()!==i[s]?.join());n.push(r[Math.floor(e()*r.length)])}return n}function ss(i,e){let t=0;for(let n of[[1,3,4],[1,4,3]])if(!i.some((s,r)=>s>=0&&n[r]!==s))for(let s=0;s<27;s++){let r=[s%3,Math.floor(s/3)%3,Math.floor(s/9)];i.some((o,a)=>o>=0&&e[a]!==r[a])||sn(n,r).success&&t++}return t}function xh(i,e,t){let n=is[t].map((o,a)=>{let l=e.slice();return l[t]=a,{result:sn(i,l),paths:ss(i,l)}}),s=Math.max(...n.map(o=>o.paths)),r=n.filter(o=>o.paths===s);if(s>0){let o=r.reduce((a,l)=>a.result.totals[0]<l.result.totals[0]?a:l);o.reason=o.result.complete?"cost":r.length>1?"tie":"flexibility"}return n}var $s=[1,2,4,8];function Js(i){return i<<1&15|i>>3}function _h(i,e){return e===8&&i%3===0||e===2&&i%3===2?-1:i+[-3,1,3,-1][$s.indexOf(e)]}var Jd=[[0,1,2,5,4,3,6,7,8],[0,3,6,7,4,1,2,5,8],[6,7,8,5,4,3,0,1,2],[6,3,0,1,4,7,8,5,2]];function rs({tiles:i,start:e,end:t}){let n=[],s=e,r=8;for(;s>=0&&s<9&&!n.includes(s)&&i[s]&r;){n.push(s);let o=i[s]^r;if(s===t&&o===2&&n.length===9)return{fed:n,complete:!0};r=Js(Js(o)),s=_h(s,o)}return{fed:n,complete:!1}}function vh(i,e,t=-1,n=Math.random){let s=sn(i,e);if(!s.success)throw new Error("A balanced plan is required");let r=f=>f[Math.floor(n()*f.length)],o=r([0,1,2].filter(f=>f!==t)),a=s.rows.map(f=>f[2]),l=Math.max(6,nn[2]-s.totals[2]+2)+Math.floor(n()*4),c=a.map((f,M)=>f+(o===M?l:0)),h=r(Jd),d=h[0],u=h[8],p=Array(9).fill(0);h.forEach((f,M)=>{let E=y=>$s.find(b=>_h(f,b)===y);p[f]=(M?E(h[M-1]):8)|(M===8?2:E(h[M+1]))});let x=p.slice(),v=h.slice(),m=4+Math.floor(n()*3);for(let f=0;f<m;f++){let[M]=v.splice(Math.floor(n()*v.length),1),E=x[M]===5||x[M]===10?1:1+Math.floor(n()*3);for(let y=0;y<E;y++)x[M]=Js(x[M])}return{start:d,end:u,solution:p,tiles:x,route:h,original:x.slice(),normal:a,live:c,loss:l,branch:o,total:s.totals[2]}}var Xe=i=>document.getElementById(i);function $d(i){let e=[1,2,4,8],t=["40 0","80 40","40 80","0 40"],[n,s]=e.filter(a=>i&a).map(a=>t[e.indexOf(a)]),r="M"+n+" Q40 40 "+s,o=e.map((a,l)=>i&a?'<g transform="rotate('+l*90+' 40 40)"><rect x="24" y="1" width="32" height="9" rx="2" fill="#0b222e"/><rect x="25" y="2" width="30" height="6" rx="2" fill="#ad7d46"/><path d="M27 3h26" stroke="#ffdc96" stroke-width="2"/></g>':"").join("");return'<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke-linecap="butt">'+[["#031722",27],["#577284",23],["#adc4c5",20],["#607f8a",15],["#203f51",11]].map(([a,l])=>'<path d="'+r+'" stroke="'+a+'" stroke-width="'+l+'"/>').join("")+"</g>"+o+'<path class="currentPipe" d="'+r+'" stroke-width="8" fill="none"/></svg>'}function yh({t:i,format:e,icon:t,thumbs:n,render:s,leave:r,celebrate:o,restart:a}){let l,c="scan",h=-1,d=-1,u=!1,p,x=-1,v,m;function f(){clearTimeout(p),c==="testing"&&(c="repair")}function M(){f(),l=null,c="scan",h=d=-1,u=!1}function E(N,L){l||(m=N.slice(),l=vh(N,L,x),x=l.branch)}function y(){return{slot:m[h],closed:c==="repair",fixed:c==="done"}}function b(N){s(),N&&Xe(N)?.focus({preventScroll:!0})}function w(N){c=N,d=-1,u=!1,b("leakTitle"),Xe("leakLab").scrollTop=0,N==="repair"||N==="testing"?Xe("leakLab").scrollIntoView({block:"start"}):window.scrollTo(0,0)}function T(N){c==="scan"&&(h=N,b("meter"+N))}function g(N){if(c!=="repair")return;l.tiles[N]=Js(l.tiles[N]),u=!1,d=-1,R(),Xe("pipeHint").disabled=rs(l).complete,U();let L=Xe("pipe"+N);matchMedia("(prefers-reduced-motion: reduce)").matches||L.firstChild.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:180,easing:"ease-out"})}function A(){if(c==="scan"&&h===l.branch){w("repair");return}if(c==="repair"){if(!rs(l).complete){u=!0,d=-1,R(),U();return}w("testing");let N=()=>{w("done"),o()};matchMedia("(prefers-reduced-motion: reduce)").matches?N():p=setTimeout(N,1800)}else c==="done"&&r()}function R(){let{fed:N}=rs(l),L=[i("up","\u0623\u0639\u0644\u0649"),i("right","\u064A\u0645\u064A\u0646"),i("down","\u0623\u0633\u0641\u0644"),i("left","\u064A\u0633\u0627\u0631")];for(let F=0;F<9;F++){let Z=Xe("pipe"+F);Z.dataset.index=e(F+1),Z.style.setProperty("--step",N.indexOf(F)),Z.innerHTML=$d(l.tiles[F]),Z.disabled=c!=="repair",Z.classList.toggle("reached",N.includes(F)),Z.classList.toggle("hintPipe",d===F),Z.setAttribute("aria-label",i("Pipe ","\u0623\u0646\u0628\u0648\u0628 ")+e(F+1)+" \xB7 "+$s.filter(Q=>l.tiles[F]&Q).map(Q=>L[$s.indexOf(Q)]).join(" \xB7 ")+(N.includes(F)?i(", connected to inlet","\u060C \u0645\u062A\u0635\u0644 \u0628\u0627\u0644\u0645\u062F\u062E\u0644"):""))}Xe("inlet").style.top=(Math.floor(l.start/3)+.5)/3*100+"%",Xe("outlet").style.top=(Math.floor(l.end/3)+.5)/3*100+"%",Xe("inlet").textContent=i("IN","\u062F\u062E\u0648\u0644"),Xe("outlet").textContent=i("OUT","\u062E\u0631\u0648\u062C")}function U(){let N="",L=!1;if(c==="scan")h<0?N=i("Select a building to check its meter.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0628\u0646\u0649 \u0644\u0641\u062D\u0635 \u0639\u062F\u0651\u0627\u062F\u0647."):h===l.branch?N=i("You found the leak! Close the valve to stop the water before you repair the pipe.","\u0648\u062C\u062F\u062A\u0650 \u0627\u0644\u062A\u0633\u0631\u0651\u0628! \u0623\u063A\u0644\u0642\u064A \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u062F\u0641\u0651\u0642 \u0627\u0644\u0645\u064A\u0627\u0647 \u0642\u0628\u0644 \u0625\u0635\u0644\u0627\u062D \u0627\u0644\u0623\u0646\u0628\u0648\u0628."):(L=!0,N=i("This reading matches the plan. Look for a rise in the same row.","\u0647\u0630\u0647 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u062E\u0637\u0629. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0632\u064A\u0627\u062F\u0629 \u0641\u064A \u0627\u0644\u0635\u0641 \u0646\u0641\u0633\u0647."));else if(c==="repair"){let{fed:F,complete:Z}=rs(l);L=u,Z?N=i("All nine pipes connect. Run the test to restore service.","\u0627\u062A\u0635\u0644\u062A \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u062A\u0633\u0639\u0629. \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0634\u0628\u0643\u0629 \u0644\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u064A\u0627\u0647."):F.length===9?N=i("Turn the last pipe toward OUT.","\u0648\u062C\u0651\u0647\u064A \u0622\u062E\u0631 \u0623\u0646\u0628\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0645\u062E\u0631\u062C."):d>=0?N=i("Turn pipe ","\u062F\u0648\u0651\u0631\u064A \u0627\u0644\u0623\u0646\u0628\u0648\u0628 ")+e(d+1)+i(" until it connects to the next section."," \u062D\u062A\u0649 \u064A\u062A\u0635\u0644 \u0628\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u062A\u0627\u0644\u064A."):N=(u?i("Gap detected. ","\u0647\u0646\u0627\u0643 \u0641\u062C\u0648\u0629. "):"")+e(F.length)+i(" of 9 connected. Follow the blue line from IN."," \u0645\u0646 \u0669 \u0645\u062A\u0635\u0644\u0629. \u0627\u062A\u0628\u0639\u064A \u0627\u0644\u062E\u0637 \u0627\u0644\u0623\u0632\u0631\u0642 \u0645\u0646 \u0627\u0644\u0645\u062F\u062E\u0644.")}else c==="testing"?N=i("Valve reopening. Checking all three meters\u2026","\u064A\u064F\u0641\u062A\u062D \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0627\u0644\u0622\u0646 \u0648\u064A\u062C\u0631\u064A \u0641\u062D\u0635 \u0627\u0644\u0639\u062F\u0651\u0627\u062F\u0627\u062A\u2026"):N=v[l.branch]+i(" \xB7 Supply restored. All three readings match the plan."," \xB7 \u0639\u0627\u062F\u062A \u0627\u0644\u0645\u064A\u0627\u0647. \u0627\u0644\u0642\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u062E\u0637\u0629.");Xe("leakStatus").textContent=N,Xe("leakStatus").classList.toggle("warn",L)}function B(N){v=N;let L=c==="scan",F=c==="done",Z=c==="testing",{branch:Q,total:le,loss:j,normal:oe,live:ce}=l;Xe("town").dataset.hour=F?0:2,Xe("town").dataset.outcome=c,Xe("chapter").textContent=i("Bonus mission","\u0645\u0647\u0645\u0629 \u0625\u0636\u0627\u0641\u064A\u0629"),Xe("labTag").innerHTML=t(F?"sun":"moon")+i(F?"06:00 / Morning report":"00:00 / The Midnight Leak",F?"\u0660\u0666:\u0660\u0660 / \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0635\u0628\u0627\u062D":"\u0660\u0660:\u0660\u0660 / \u062A\u0633\u0631\u0651\u0628 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644"),Xe("leakTitle").textContent=L?i("Where\u2019s the leak?","\u0623\u064A\u0646 \u0627\u0644\u062A\u0633\u0631\u0651\u0628\u061F"):F?i("Water restored","\u0639\u0627\u062F\u062A \u0627\u0644\u0645\u064A\u0627\u0647"):Z?i("Testing the line","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628"):i("Reconnect the pipe","\u0623\u0639\u064A\u062F\u064A \u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0623\u0646\u0628\u0648\u0628"),Xe("labIntro").textContent=L?i("Compare today\u2019s water use with the plan. Tap the building that used more water than expected.","\u0642\u0627\u0631\u0646\u064A \u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u064A\u0648\u0645 \u0628\u0627\u0644\u062E\u0637\u0629. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0628\u0646\u0649 \u0627\u0644\u0630\u064A \u0627\u0633\u062A\u0647\u0644\u0643 \u0645\u064A\u0627\u0647\u064B\u0627 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0642\u0651\u0639."):F?i("You saved ","\u0648\u0641\u0651\u0631\u062A\u0650 ")+e(j)+i(" water points. An unexpected rise in water use can reveal a leak."," \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u064A\u0627\u0647. \u0642\u062F \u064A\u0643\u0634\u0641 \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0639\u0646 \u062A\u0633\u0631\u0651\u0628."):Z?i("Watch the water reach the outlet.","\u0631\u0627\u0642\u0628\u064A \u0648\u0635\u0648\u0644 \u0627\u0644\u0645\u064A\u0627\u0647 \u0625\u0644\u0649 \u0627\u0644\u0645\u062E\u0631\u062C."):i("The valve is closed. Tap pipes to rotate them. Connect IN to OUT through all nine pieces.","\u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0645\u063A\u0644\u0642. \u0627\u0636\u063A\u0637\u064A \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628. \u0627\u0631\u0628\u0637\u064A \u0627\u0644\u0645\u062F\u062E\u0644 \u0628\u0627\u0644\u0645\u062E\u0631\u062C \u0639\u0628\u0631 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u0633\u0639."),Xe("labBack").innerHTML=t("back")+i("Report","\u0627\u0644\u062A\u0642\u0631\u064A\u0631"),Xe("leakTotals").innerHTML=t("water")+"<span>"+i("City water","\u0645\u064A\u0627\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629")+'</span><b dir="ltr">'+(F?e(le+j)+" \u2192 ":"")+e(F?le:le+j)+" <small>/ "+e(nn[2])+"</small></b>",Xe("leakTotals").hidden=!L&&!F,Xe("meters").hidden=!L&&!F,Xe("pipeBench").hidden=L||F,Xe("leakStep").innerHTML=[i("Find","\u0627\u0643\u062A\u0634\u0641\u064A"),i("Repair","\u0623\u0635\u0644\u062D\u064A"),i("Test","\u0627\u062E\u062A\u0628\u0631\u064A")].map((I,D)=>'<span class="'+(D<(L?0:c==="repair"?1:Z?2:3)?"past":D===(L?0:c==="repair"?1:2)?"present":"")+'">'+e(D+1)+" \xB7 "+I+"</span>").join(""),Xe("meterNames").innerHTML="<span>"+i("Building","\u0627\u0644\u0645\u0628\u0646\u0649")+"</span><span>"+i("Plan","\u0627\u0644\u062E\u0637\u0629")+"</span><span>"+i("Now","\u0627\u0644\u0622\u0646")+"</span>",v.forEach((I,D)=>{let Y=Xe("meter"+D);Y.innerHTML='<span><img alt="" src="'+n[D]+'">'+I+"</span><b>"+e(oe[D])+"</b><b>"+e(F?oe[D]:ce[D])+"</b>",Y.setAttribute("aria-pressed",String(h===D)),Y.disabled=!L}),!L&&!F&&R(),Xe("pipeLocation").textContent=v[Q]+i(Z?" \xB7 Pressure test":" \xB7 Valve closed",Z?" \xB7 \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0636\u063A\u0637":" \xB7 \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0645\u063A\u0644\u0642"),Xe("pipeHint").textContent=i("Hint","\u062A\u0644\u0645\u064A\u062D"),Xe("pipeReset").textContent=i("Reset pipes","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628"),Xe("pipeHint").disabled=Z||rs(l).complete,Xe("pipeReset").disabled=Z,Xe("labGo").disabled=Z||L&&h!==Q,Xe("labGo").innerHTML=(L?i("Close valve","\u0623\u063A\u0644\u0642\u064A \u0627\u0644\u0635\u0645\u0651\u0627\u0645"):F?i("Back to results","\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"):Z?i("Testing\u2026","\u062C\u0627\u0631\u064D \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u2026"):i("Test repair","\u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0625\u0635\u0644\u0627\u062D"))+t("arrow"),Xe("labRetry").hidden=!F,Xe("labRetry").textContent=i("New leak","\u062A\u0633\u0631\u0651\u0628 \u062C\u062F\u064A\u062F"),U(),document.querySelectorAll("#utilityMap [data-site]").forEach(I=>I.classList.toggle("chosenLine",Number(I.dataset.site)===m[h])),document.querySelectorAll(".landmark").forEach(I=>I.classList.toggle("meterTarget",Number(I.dataset.id)===h))}Xe("labBack").onclick=r,Xe("labGo").onclick=A,Xe("labRetry").onclick=a,Xe("pipeHint").onclick=()=>{d=l.route.find(N=>l.tiles[N]!==l.solution[N])??-1,u=!1,R(),U(),d>=0&&Xe("pipe"+d).focus({preventScroll:!0})},Xe("pipeReset").onclick=()=>{l.tiles=l.original.slice(),d=-1,u=!1,R(),Xe("pipeHint").disabled=!1,U()};for(let N=0;N<9;N++){let L=document.createElement("button");L.id="pipe"+N,L.onclick=()=>g(N),Xe("pipeTiles").append(L)}for(let N=0;N<3;N++)Xe("meter"+N).onclick=()=>T(N);return{begin:E,show:B,clear:f,reset:M,state:y,done:()=>c==="done",key(N){c==="scan"&&N<3?T(N):c==="repair"&&g(N)}}}function Mh(i,e,t){let n=["coastscore","grid","build","reward"].map(p=>document.getElementById(p+"Audio")),s=window.AudioContext||window.webkitAudioContext,r=!1,o=!1,a="intro",l;try{r=localStorage.getItem("fujairah2050:mute")==="1"}catch{}function c(){let p=r?e("Turn sound on","\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A"):e("Mute sound","\u0643\u062A\u0645 \u0627\u0644\u0635\u0648\u062A");i.title=p,i.setAttribute("aria-label",p),i.innerHTML=t(r?"quiet":"sound")}function h(){if(!o){o=!0;try{s&&(l=new s)}catch{}for(let p of n)p.src=p.dataset.src,l&&(p.level=l.createGain(),p.level.gain.value=0,l.createMediaElementSource(p).connect(p.level).connect(l.destination))}}function d(p,x,v){if(!l){p.volume=x;return}let m=p.level.gain,f=l.currentTime;m.cancelScheduledValues(f),m.setValueAtTime(m.value,f),m.linearRampToValueAtTime(x,f+v)}function u(p=!1){if(!o)return;let x=r||document.hidden;l&&!x&&l.state!=="running"&&l.resume().catch(()=>{});let v=a==="heat"||a==="leak";n.forEach((m,f)=>{clearTimeout(m.stopTimer);let M=f<2,E=x?0:[v?0:a==="results"?.23:.45,v?.52:0,a==="construct"?.36:0,a==="results"&&p?.65:0][f];E?(M||(m.currentTime=0),d(m,E,M?.6:.015),m.paused&&m.play().catch(()=>{})):m.paused||(x||!M?(m.pause(),d(m,0,0)):(d(m,0,.48),m.stopTimer=setTimeout(()=>m.pause(),510)))})}return i.onclick=()=>{r=!r;try{localStorage.setItem("fujairah2050:mute",r?"1":"0")}catch{}r||h(),u(),c()},document.addEventListener("visibilitychange",()=>u()),window.addEventListener("pagehide",()=>n.forEach(p=>{clearTimeout(p.stopTimer),p.pause()})),window.addEventListener("pageshow",()=>u()),{label:c,enter(p,x){a=p,!r&&a==="mission"&&h(),u(x)}}}var Sh="sevenEmirates:fujairah2050:best:v1";function io(){try{let i=localStorage.getItem(Sh);return i&&/^[123]$/.test(i)?Number(i):0}catch{return 0}}function bh(i){if(!Number.isInteger(i)||i<1||i>3)return 0;try{let e=io();return e>=i?e:(localStorage.setItem(Sh,String(i)),io())}catch{return 0}}var Ml=[8,14,19],zn=nn[1],so=[[0,-9,0],[0,-7,-5],[8,-5,-10]];function wh(i,e,t){let n=sn(i,e),s=n.totals[1],r=[s-10,s+15-(e[0]===1?4:0)-(e[1]===1?3:0),s+9-(e[2]===1?5:0)],o=r.map((d,u)=>t.reduce((p,x,v)=>p+(x?so[v][u]:0),d)),a=Math.max(...o),l=o.indexOf(a),c=t.filter(Boolean).length,h=n.success&&c<=2&&a<=zn;return{before:r,demand:o,peak:a,worst:l,used:c,success:h}}function Th({t:i,format:e,icon:t,seen:n}){let s=v=>document.getElementById(v),r=/^https?:$/.test(location.protocol),o=new URLSearchParams(location.search).get("from")==="book",a="/eco-journey?chapter=fujairah",l="/games/uae-eco-missions/index.html",c=v=>"\u2066"+e(v+"/3")+"\u2069",h=()=>[i("Build within all four limits and pass the heatwave test.","\u0627\u0644\u062A\u0632\u0645\u064A \u0628\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u0648\u0627\u062C\u062A\u0627\u0632\u064A \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u062D\u0631\u0651."),i("Explore all three markers on the school visit.","\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u064A \u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629."),i("Keep all three power readings at 59 or less to leave room for extra demand.","\u0648\u0641\u0651\u0631\u064A \u0646\u0642\u0637\u0629 \u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0641\u064A \u0643\u0644 \u0642\u0631\u0627\u0621\u0629. \u0627\u062C\u0639\u0644\u064A \u0627\u0644\u062D\u062F\u0651 \u0627\u0644\u0623\u0642\u0635\u0649 \u0665\u0669.")],d;function u(){let v=io();s("rewards").innerHTML=t("star")+(v?i("Best \xB7 ","\u0627\u0644\u0623\u0641\u0636\u0644 \xB7 ")+c(v):i("Stars","\u0627\u0644\u0646\u062C\u0648\u0645")),s("rulesTitle").textContent=i("Earn your Fujairah stamp","\u0627\u0643\u0633\u0628\u064A \u062E\u062A\u0645 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),s("rulesIntro").textContent=i("The first star earns your stamp. Try again as often as you like to earn the other two.","\u062A\u0645\u0646\u062D\u0643\u0650 \u0627\u0644\u0646\u062C\u0645\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0627\u0644\u062E\u062A\u0645. \u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0645\u062A\u0649 \u0634\u0626\u062A\u0650 \u0644\u0643\u0633\u0628 \u0627\u0644\u0646\u062C\u0645\u062A\u064A\u0646 \u0627\u0644\u0623\u062E\u0631\u064A\u064A\u0646."),s("rulesList").innerHTML=h().map(m=>"<li>"+m+"</li>").join(""),s("returnLink").hidden=!r,s("returnLink").href=o?a:l,s("returnLink").textContent=o?i("Travel book","\u0643\u062A\u0627\u0628 \u0627\u0644\u0631\u062D\u0644\u0629"):i("All missions","\u0643\u0644 \u0627\u0644\u0645\u0647\u0645\u0627\u062A"),s("closeRules").textContent=i("Got it","\u0641\u0647\u0645\u062A")}s("rewards").onclick=()=>s("rules").showModal(),s("closeRules").onclick=()=>s("rules").close();function p(v){if(!v?.success)return;let m=[!0,n.size===3,v.peak<zn],f=m.filter(Boolean).length;d={earned:m,stars:f,best:bh(f)}}function x(v,m){let{earned:f,stars:M,best:E}=d;s("town").dataset.outcome="passed",s("town").dataset.hour="2",s("chapter").textContent=i("Mission complete","\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629"),s("badgeTitle").textContent=i("Fujairah game stamp","\u062E\u062A\u0645 \u0644\u0639\u0628\u0629 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),s("grade").textContent=e(M+"/3"),s("stampTitle").textContent=i("City planner","\u0645\u062E\u0637\u0651\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),s("recap").textContent=i("Peak grid demand fell from ","\u0627\u0646\u062E\u0641\u0636\u062A \u0630\u0631\u0648\u0629 \u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629 \u0645\u0646 ")+e(Math.max(...v.before))+i(" to "," \u0625\u0644\u0649 ")+e(v.peak)+i(" points. All three projects stayed within the city\u2019s limits."," \u0646\u0642\u0637\u0629. \u0628\u0642\u064A\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0636\u0645\u0646 \u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062F\u064A\u0646\u0629.");let y=[i("All four limits met. Power stayed on.","\u0627\u0644\u062A\u0632\u0645\u062A\u0650 \u0628\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u0648\u0627\u0633\u062A\u0645\u0631\u0651 \u0627\u0644\u062A\u064A\u0627\u0631."),i("You explored solar power, shade and the school bus.","\u0627\u0643\u062A\u0634\u0641\u062A\u0650 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0648\u0627\u0644\u0638\u0644 \u0648\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0645\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629."),i("You left power to spare at every check.","\u0648\u0641\u0651\u0631\u062A\u0650 \u0637\u0627\u0642\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \u0641\u064A \u0643\u0644 \u0642\u0631\u0627\u0621\u0629.")],b=h();s("earned").innerHTML=f.map((w,T)=>'<li class="'+(w?"awarded":"openGoal")+'">'+t("star")+"<span>"+(w?y[T]:b[T])+"</span></li>").join(""),s("saved").textContent=E?i("Best on this browser \xB7 ","\u0623\u0641\u0636\u0644 \u0646\u062A\u064A\u062C\u0629 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \xB7 ")+c(E):i("Stamp earned. This browser couldn\u2019t save it.","\u062D\u0635\u0644\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u062E\u062A\u0645. \u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638\u0647 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D."),s("schoolBonus").hidden=f[1],s("schoolBonus").textContent=i("Visit school","\u0632\u0648\u0631\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629")+" \xB7 "+c(n.size),s("passport").hidden=s("missions").hidden=!r,s("passport").href=a,s("missions").href=l,s("passport").innerHTML=i("Travel book","\u0643\u062A\u0627\u0628 \u0627\u0644\u0631\u062D\u0644\u0629")+t("arrow"),s("missions").textContent=i("All missions","\u0643\u0644 \u0627\u0644\u0645\u0647\u0645\u0627\u062A"),s("inspect").textContent=i("Review city","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),s("testAgain").textContent=i("Test again","\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"),s("playAgain").textContent=i("Replay","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0644\u0639\u0628"),s("finalTotals").innerHTML=m}return{menu:u,award:p,show:x}}function Ah({t:i,format:e,icon:t,thumbs:n,back:s,finish:r,win:o,render:a}){let l=R=>document.getElementById(R),c=[!1,!1,!1],h=1,d="plan",u,p=!1,x="",v;function m(){clearTimeout(u),d==="running"&&(d="plan")}function f(){m(),c.fill(!1),h=1,d="plan",p=!1,x=""}function M(){return{hour:h,moves:c.slice()}}let E=R=>e(String(Ml[R]).padStart(2,"0")+":00");function y(R){a(),R&&l(R)?.focus({preventScroll:!0})}function b(R){d==="running"||d==="won"||(p=!c[R]&&v.used===2,p||(c[R]=!c[R],d="plan",h=R===2?2:1),y("move"+R))}function w(R){d!=="running"&&(h=R,y("hour"+R),l("scene").getBoundingClientRect().top<0&&window.scrollTo(0,0))}function T(){if(d==="running"){g();return}if(d==="won"){r();return}if(p=!1,matchMedia("(prefers-reduced-motion: reduce)").matches){g();return}d="running",h=0,y(),window.scrollTo(0,0),l("summer").scrollTop=0;function R(){if(++h>2){g();return}y(),u=setTimeout(R,1550)}u=setTimeout(R,1450)}function g(){m(),d=v.success?"won":"retry",v.success&&o(v),h=v.success?2:v.worst,y("runDay"),d==="won"?(l("dayTitle").focus({preventScroll:!0}),window.scrollTo(0,0),l("summer").scrollTop=0):l("runDay").scrollIntoView({block:"nearest"})}function A(R,U){let B=R.join()+":"+U.join();x!==B&&(f(),x=B),v=wh(R,U,c);let{used:N,peak:L,worst:F,before:Z,demand:Q}=v,le=d==="won",j=d==="running",oe=d==="retry";l("town").dataset.outcome=d,l("town").dataset.hour=h,l("chapter").textContent=i("Summer test","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0635\u064A\u0641"),l("dayLabel").innerHTML=t("sun")+i("Heatwave  /  44\xB0C","\u0645\u0648\u062C\u0629 \u062D\u0631\u0651  /  \u0664\u0664\xB0\u0645"),l("dayTitle").textContent=le?i("You kept the lights on!","\u0623\u0628\u0642\u064A\u062A\u0650 \u0627\u0644\u0623\u0646\u0648\u0627\u0631 \u0645\u0636\u0627\u0621\u0629!"):i("Keep the power on","\u062D\u0627\u0641\u0638\u064A \u0639\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),l("dayIntro").textContent=le?c[2]?i("Charging earlier raised morning demand but eased the evening peak. Tap a time to compare.","\u0632\u0627\u062F \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u0645\u0628\u0643\u0651\u0631 \u0627\u0644\u0637\u0644\u0628 \u0635\u0628\u0627\u062D\u0627\u064B \u0648\u062E\u0641\u0651\u0641 \u0627\u0644\u0636\u063A\u0637 \u0645\u0633\u0627\u0621\u064B. \u0627\u062E\u062A\u0627\u0631\u064A \u0648\u0642\u062A\u0627\u064B \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629."):i("Less cooling reduced the strain on the grid. Tap a time to compare.","\u062E\u0641\u0651\u0636\u062A\u0650 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u0641\u062E\u0641\u0651 \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629. \u0627\u062E\u062A\u0627\u0631\u064A \u0648\u0642\u062A\u0627\u064B \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629."):i("AC units need more power in today\u2019s heat. Choose up to two actions to keep all three readings at 60 or less.","\u064A\u062D\u062A\u0627\u062C \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u0625\u0644\u0649 \u0643\u0647\u0631\u0628\u0627\u0621 \u0623\u0643\u062B\u0631 \u0627\u0644\u064A\u0648\u0645. \u0627\u062E\u062A\u0627\u0631\u064A \u0625\u062C\u0631\u0627\u0621\u064A\u0646 \u0643\u062D\u062F \u0623\u0642\u0635\u0649 \u0644\u062A\u0628\u0642\u0649 \u0643\u0644 \u0642\u0631\u0627\u0621\u0629 \u0639\u0646\u062F \u0666\u0660 \u0646\u0642\u0637\u0629 \u0623\u0648 \u0623\u0642\u0644."),l("clockLabel").textContent=i("Grid demand","\u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),l("ceiling").textContent=i("Limit 60","\u0627\u0644\u062D\u062F\u0651 \u0666\u0660"),l("daySlots").innerHTML=Q.map((D,Y)=>{let ne=D>zn,he=ne?i("Over by ","\u062A\u062C\u0627\u0648\u0632 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(D-zn):i("Within limit","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0651");return'<button type="button" id="hour'+Y+'" data-over="'+ne+'" aria-pressed="'+(h===Y)+'" '+(j?"disabled":"")+'><span dir="ltr">'+E(Y)+'</span><b dir="ltr">'+e(D)+'</b><span class="track"><i style="width:'+D/80*100+'%"></i></span><small>'+he+"</small></button>"}).join(""),Ml.forEach((D,Y)=>l("hour"+Y).onclick=()=>w(Y));let ce=[[i("Lower classroom blinds","\u0623\u063A\u0644\u0642\u064A \u0633\u062A\u0627\u0626\u0631 \u0627\u0644\u0635\u0641\u0648\u0641"),i("Block direct sun so the AC works less.","\u0627\u062D\u062C\u0628\u064A \u0627\u0644\u0634\u0645\u0633 \u0644\u062A\u062E\u0641\u064A\u0641 \u0639\u0645\u0644 \u0627\u0644\u0645\u0643\u064A\u0651\u0641\u0627\u062A.")],[i("Close cold-room doors","\u0623\u063A\u0644\u0642\u064A \u0623\u0628\u0648\u0627\u0628 \u063A\u0631\u0641 \u0627\u0644\u062A\u0628\u0631\u064A\u062F"),i("Keep cold air inside the food store.","\u0627\u062D\u062A\u0641\u0638\u064A \u0628\u0627\u0644\u0647\u0648\u0627\u0621 \u0627\u0644\u0628\u0627\u0631\u062F \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062E\u0632\u0646.")],[i("Charge cars earlier","\u0642\u062F\u0651\u0645\u064A \u0645\u0648\u0639\u062F \u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A"),i("Use morning sunshine instead of charging at peak times.","\u0627\u0633\u062A\u0641\u064A\u062F\u064A \u0645\u0646 \u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D \u0644\u0644\u0634\u062D\u0646 \u0628\u0639\u064A\u062F\u0627\u064B \u0639\u0646 \u0623\u0648\u0642\u0627\u062A \u0627\u0644\u0630\u0631\u0648\u0629.")]];l("moveLabel").textContent=le?i("Your response","\u0625\u062C\u0631\u0627\u0621\u0627\u062A\u0643\u0650"):i("Choose actions","\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A"),l("remaining").textContent=e(N)+i(" of 2 selected"," \u0645\u0646 \u0662"),l("moves").innerHTML=ce.map(([D,Y],ne)=>{let he=so[ne].map((X,W)=>X?'<span dir="ltr" class="'+(X>0?"added":"saved")+'">'+E(W)+" "+(X>0?"+":"\u2212")+e(Math.abs(X))+"</span>":"").join("");return'<button id="move'+ne+'" aria-pressed="'+c[ne]+'" '+(j||le?"disabled":"")+'><img src="'+n[ne]+'" alt=""><span class="moveCopy"><strong>'+D+"</strong><span>"+Y+'</span><span class="deltas">'+he+'</span></span><span class="moveCheck">'+t(c[ne]?"check":"plus")+"</span></button>"}).join(""),c.forEach((D,Y)=>l("move"+Y).onclick=()=>b(Y));let I;p?I=i("Both actions are in use. Tap a selected action to remove it first.","\u0627\u062E\u062A\u0631\u062A\u0650 \u0625\u062C\u0631\u0627\u0621\u064A\u0646. \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0623\u062D\u062F\u0647\u0645\u0627 \u0644\u0625\u0644\u063A\u0627\u0626\u0647 \u0623\u0648\u0644\u0627\u064B."):j?I=i("Testing the grid at ","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0634\u0628\u0643\u0629 \u0639\u0646\u062F ")+E(h):le?I=i("Peak demand fell from ","\u0627\u0646\u062E\u0641\u0636\u062A \u0630\u0631\u0648\u0629 \u0627\u0644\u0637\u0644\u0628 \u0645\u0646 ")+e(Math.max(...Z))+i(" to "," \u0625\u0644\u0649 ")+e(L)+i(" points."," \u0646\u0642\u0637\u0629."):oe?I=E(F)+i(" is still over by "," \u0645\u0627 \u0632\u0627\u0644 \u0627\u0644\u062A\u062C\u0627\u0648\u0632 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(L-zn)+". "+(F===2?i("Try moving charging to the morning.","\u062C\u0631\u0651\u0628\u064A \u0646\u0642\u0644 \u0627\u0644\u0634\u062D\u0646 \u0625\u0644\u0649 \u0627\u0644\u0635\u0628\u0627\u062D."):i("Look for a bigger afternoon saving.","\u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u062A\u0648\u0641\u064A\u0631 \u0623\u0643\u0628\u0631 \u0628\u0639\u062F \u0627\u0644\u0638\u0647\u0631.")):v.success?I=i("Forecast within limits. Run the day to check.","\u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0651. \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u064A\u0648\u0645 \u0644\u0644\u062A\u0623\u0643\u0651\u062F."):I=i("Cut at least ","\u062E\u0641\u0651\u0636\u064A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(L-zn)+i(L-zn===1?" point at ":" points at "," \u0639\u0646\u062F ")+E(F)+(N===2?i(". Tap an action to undo it.",". \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0625\u062C\u0631\u0627\u0621 \u0644\u0625\u0644\u063A\u0627\u0626\u0647."):""),l("dayAdvice").textContent=I,l("dayAdvice").className=p||oe?"warn":"",l("runDay").innerHTML=(le?i("See results","\u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"):j?i("Skip to result","\u062A\u062E\u0637\u0651\u064A \u0627\u0644\u0639\u0631\u0636"):oe?i("Test again","\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"):i("Run the day","\u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u064A\u0648\u0645"))+t("arrow"),l("runDay").onclick=T,l("leaveDay").innerHTML=t("back")+i("City","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"),l("leaveDay").onclick=s,l("daySky").innerHTML=t(h===2?"moon":"sun")+'<b dir="ltr">'+E(h)+"</b><span>"+[i("Morning","\u0627\u0644\u0635\u0628\u0627\u062D"),i("Afternoon","\u0628\u0639\u062F \u0627\u0644\u0638\u0647\u0631"),i("Evening","\u0627\u0644\u0645\u0633\u0627\u0621")][h]+"</span>",l("demandNow").innerHTML=t("power")+"<span>"+i("Before","\u0642\u0628\u0644")+" <b>"+e(Z[h])+"</b></span>"+t("arrow")+"<span>"+i("Now","\u0627\u0644\u0622\u0646")+" <b>"+e(Q[h])+"</b></span>",l("demandNow").dataset.over=Q[h]>zn,document.querySelectorAll(".landmark").forEach(D=>{let Y=Number(D.dataset.id);D.dataset.applied=c[Y];let ne=c[Y]?so[Y][h]:0;ne&&(D.innerHTML+='<b dir="ltr">'+(ne>0?"+":"\u2212")+e(Math.abs(ne))+"</b>")})}return{show:A,stop:m,reset:f,snapshot:M,toggle:b,summary:()=>v}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ru=0,sc=1,ou=2;var Zi=1,au=2,Us=3,Li=0,en=1,Yt=2,Yn=0,Fs=1,Os=2,rc=3,oc=4,lu=5;var Ji=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,ac=204,lc=205,xu=206,_u=207,vu=208,yu=209,Mu=210,Su=211,bu=212,wu=213,Tu=214,Io=0,Po=1,Lo=2,Ms=3,Do=4,No=5,Uo=6,Fo=7,cc=0,Au=1,Eu=2,Ln=0,hc=1,uc=2,dc=3,fc=4,pc=5,mc=6,gc=7;var xc=300,Di=301,$i=302,ga=303,xa=304,Ur=306,Ss=1e3,Gn=1001,Oo=1002,zt=1003,Cu=1004;var Fr=1005;var Ct=1006,_a=1007;var Zn=1008;var an=1009,_c=1010,vc=1011,Bs=1012,va=1013,Dn=1014,Sn=1015,Nn=1016,ya=1017,Ma=1018,ks=1020,yc=35902,Mc=35899,Sc=1021,bc=1022,bn=1023,Hn=1026,Ni=1027,Sa=1028,ba=1029,Ui=1030,wa=1031;var Ta=1033,Or=33776,Br=33777,kr=33778,zr=33779,Aa=35840,Ea=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Na=37489,Vr=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,ka=37811,za=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,$a=36492,Ka=36494,ja=36495,Qa=36283,el=36284,Gr=36285,tl=36286;var ar=2300,Bo=2301,Co=2302,Jl=2303,$l=2400,Kl=2401,jl=2402;var Ru=3200;var nl=0,Iu=1,di="",Kt="srgb",lr="srgb-linear",cr="linear",pt="srgb";var Ro=7680;var Pu=519,Lu=512,Du=513,Nu=514,il=515,Uu=516,Fu=517,sl=518,Ou=519,Bu=35044;var wc="300 es",In=2e3,bs=2001;function Kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=hr("canvas");return i.style.display="block",i}var Eh={},ws=null;function Tc(...i){let e="THREE."+i.shift();ws?ws("log",e,...i):console.log(e,...i)}function zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=zu(i);let e="THREE."+i.shift();if(ws)ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=zu(i);let e="THREE."+i.shift();if(ws)ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qi(...i){let e=i.join(" ");e in Eh||(Eh[e]=!0,Be(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[Io]:Po,[Lo]:Uo,[Do]:Fo,[Ms]:No,[Po]:Io,[Uo]:Lo,[Fo]:Do,[No]:Ms},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,ko=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Qd(i,e){return(i%e+e)%e}function bl(i,e,t){return(1-t)*i+t*e}function Ks(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Pc=class Pc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pc.prototype.isVector2=!0;var Le=Pc,Xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+d*v;m<0&&(u=-u,p=-p,x=-x,v=-v,m=-m);let f=1-a;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);f=Math.sin(f*M)/E,a=Math.sin(a*M)/E,l=l*f+u*a,c=c*f+p*a,h=h*f+x*a,d=d*f+v*a}else{l=l*f+u*a,c=c*f+p*a,h=h*f+x*a,d=d*f+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*d+l*p-c*u,e[t+1]=l*x+h*u+c*d-a*p,e[t+2]=c*x+h*p+a*u-l*d,e[t+3]=h*x-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var z=Lc,wl=new z,Ch=new Xn,Dc=class Dc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],M=s[1],E=s[4],y=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*v+a*M+l*b,r[3]=o*m+a*E+l*w,r[6]=o*f+a*y+l*T,r[1]=c*v+h*M+d*b,r[4]=c*m+h*E+d*w,r[7]=c*f+h*y+d*T,r[2]=u*v+p*M+x*b,r[5]=u*m+p*E+x*w,r[8]=u*f+p*y+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,x=t*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dc.prototype.isMatrix3=!0;var We=Dc,Tl=new We,Rh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Rh,fromXYZ:Ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Rh,fromXYZ:Ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var st=ef();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=hr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tf=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var nf=0,El=new z,Qt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Ct,o=Zn,a=bn,l=an,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Hr(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=xc;Qt.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(p+1)/2,b=(f+1)/2,w=(h+u)/4,T=(d+v)/4,g=(x+m)/4;return E>y&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=g/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=g/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var Tt=Nc,Vo=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ma=class ma{constructor(e,t,n,s,r,o,a,l,c,h,d,u,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,p,x,v,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,p,x,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ma().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*d,x=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+x*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,x=c*h,v=c*d;t[0]=u+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,x=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,x=a*h,v=a*d;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=x*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+x,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),ro.crossVectors(dn,Mi),s[0]=Mi.x,s[4]=ro.x,s[8]=dn.x,s[1]=Mi.y,s[5]=ro.y,s[9]=dn.y,s[2]=Mi.z,s[6]=ro.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],M=n[3],E=n[7],y=n[11],b=n[15],w=s[0],T=s[4],g=s[8],A=s[12],R=s[1],U=s[5],B=s[9],N=s[13],L=s[2],F=s[6],Z=s[10],Q=s[14],le=s[3],j=s[7],oe=s[11],ce=s[15];return r[0]=o*w+a*R+l*L+c*le,r[4]=o*T+a*U+l*F+c*j,r[8]=o*g+a*B+l*Z+c*oe,r[12]=o*A+a*N+l*Q+c*ce,r[1]=h*w+d*R+u*L+p*le,r[5]=h*T+d*U+u*F+p*j,r[9]=h*g+d*B+u*Z+p*oe,r[13]=h*A+d*N+u*Q+p*ce,r[2]=x*w+v*R+m*L+f*le,r[6]=x*T+v*U+m*F+f*j,r[10]=x*g+v*B+m*Z+f*oe,r[14]=x*A+v*N+m*Q+f*ce,r[3]=M*w+E*R+y*L+b*le,r[7]=M*T+E*U+y*F+b*j,r[11]=M*g+E*B+y*Z+b*oe,r[15]=M*A+E*N+y*Q+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],v=e[7],m=e[11],f=e[15],M=l*p-c*u,E=a*p-c*d,y=a*u-l*d,b=o*p-c*h,w=o*u-l*h,T=o*d-a*h;return t*(v*M-m*E+f*y)-n*(x*M-m*b+f*w)+s*(x*E-v*b+f*T)-r*(x*y-v*w+m*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],v=e[13],m=e[14],f=e[15],M=t*a-n*o,E=t*l-s*o,y=t*c-r*o,b=n*l-s*a,w=n*c-r*a,T=s*c-r*l,g=h*v-d*x,A=h*m-u*x,R=h*f-p*x,U=d*m-u*v,B=d*f-p*v,N=u*f-p*m,L=M*N-E*B+y*U+b*R-w*A+T*g;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(a*N-l*B+c*U)*F,e[1]=(s*B-n*N-r*U)*F,e[2]=(v*T-m*w+f*b)*F,e[3]=(u*w-d*T-p*b)*F,e[4]=(l*R-o*N-c*A)*F,e[5]=(t*N-s*R+r*A)*F,e[6]=(m*y-x*T-f*E)*F,e[7]=(h*T-u*y+p*E)*F,e[8]=(o*B-a*R+c*g)*F,e[9]=(n*R-t*B-r*g)*F,e[10]=(x*w-v*y+f*M)*F,e[11]=(d*y-h*w-p*M)*F,e[12]=(a*A-o*U-l*g)*F,e[13]=(t*U-n*A+s*g)*F,e[14]=(v*E-x*b-m*M)*F,e[15]=(h*b-d*E+u*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,x=r*d,v=o*h,m=o*d,f=a*d,M=l*c,E=l*h,y=l*d,b=n.x,w=n.y,T=n.z;return s[0]=(1-(v+f))*b,s[1]=(p+y)*b,s[2]=(x-E)*b,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(u+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(x+E)*T,s[9]=(m-M)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(o=-o),En.copy(this);let c=1/o,h=1/a,d=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===In)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===bs)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===In)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===bs)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ma.prototype.isMatrix4=!0;var ht=ma,as=new z,En=new ht,sf=new z(0,0,0),rf=new z(1,1,1),Mi=new z,ro=new z,dn=new z,Ph=new ht,Lh=new Xn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},of=0,Dh=new z,ls=new Xn,ei=new ht,oo=new z,js=new z,af=new z,lf=new Xn,Nh=new z(1,0,0),Uh=new z(0,1,0),Fh=new z(0,0,1),Oh={type:"added"},cf={type:"removed"},cs={type:"childadded",child:null},Cl={type:"childremoved",child:null},Rt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new oi,n=new Xn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(js,oo,this.up):ei.lookAt(oo,js,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ei),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),cs.child=e,this.dispatchEvent(cs),cs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new z(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Qd(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return st.workingToColorSpace(Wt.copy(this),e),Math.round(tt(Wt.r*255,0,255))*65536+Math.round(tt(Wt.g*255,0,255))*256+Math.round(tt(Wt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Kt){st.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(ao);let n=bl(Si.h,ao.h,t),s=bl(Si.s,ao.s,t),r=bl(Si.l,ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Fe;Fe.NAMES=Hu;var dr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new z,ti=new z,Il=new z,ni=new z,hs=new z,us=new z,Bh=new z,Pl=new z,Ll=new z,Dl=new z,Nl=new Tt,Ul=new Tt,Fl=new Tt,Ai=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),ti.subVectors(n,t),Il.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(ti),l=Cn.dot(Il),c=ti.dot(ti),h=ti.dot(Il),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),ti.subVectors(e,t),Cn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Cn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Pl.subVectors(e,n);let l=hs.dot(Pl),c=us.dot(Pl);if(l<=0&&c<=0)return t.copy(n);Ll.subVectors(e,s);let h=hs.dot(Ll),d=us.dot(Ll);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(hs,o);Dl.subVectors(e,r);let p=hs.dot(Dl),x=us.dot(Dl);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(us,a);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return Bh.subVectors(r,s),a=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(Bh,a);let f=1/(m+v+u);return o=v*f,a=u*f,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),co.subVectors(this.max,Qs),ds.subVectors(e.a,Qs),fs.subVectors(e.b,Qs),ps.subVectors(e.c,Qs),bi.subVectors(fs,ds),wi.subVectors(ps,fs),Gi.subVectors(ds,ps);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Gi.z,Gi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Gi.z,0,-Gi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Gi.y,Gi.x,0];return!Ol(t,ds,fs,ps,co)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,ds,fs,ps,co))?!1:(ho.crossVectors(bi,wi),t=[ho.x,ho.y,ho.z],Ol(t,ds,fs,ps,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,lo=new qn,ds=new z,fs=new z,ps=new z,bi=new z,wi=new z,Gi=new z,Qs=new z,co=new z,ho=new z,Hi=new z;function Ol(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lt=new z,uo=new Le,uf=0,jt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ks(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mr=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},df=new qn,er=new z,Bl=new z,ai=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Bl)),this.expandByPoint(er.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ff=0,Mn=new ht,kl=new Rt,ms=new z,fn=new qn,tr=new qn,kt=new z,wt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(fn.min,tr.min),fn.expandByPoint(kt),kt.addVectors(fn.max,tr.max),fn.expandByPoint(kt)):(fn.expandByPoint(tr.min),fn.expandByPoint(tr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),kt.add(ms)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let g=0;g<n.count;g++)a[g]=new z,l[g]=new z;let c=new z,h=new z,d=new z,u=new Le,p=new Le,x=new Le,v=new z,m=new z;function f(g,A,R){c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,g),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),h.sub(c),d.sub(c),p.sub(u),x.sub(u);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(U),a[g].add(v),a[A].add(v),a[R].add(v),l[g].add(m),l[A].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let g=0,A=M.length;g<A;++g){let R=M[g],U=R.start,B=R.count;for(let N=U,L=U+B;N<L;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let E=new z,y=new z,b=new z,w=new z;function T(g){b.fromBufferAttribute(s,g),w.copy(b);let A=a[g];E.copy(A),E.sub(b.multiplyScalar(b.dot(A))).normalize(),y.crossVectors(w,A);let U=y.dot(l[g])<0?-1:1;o.setXYZW(g,E.x,E.y,E.z,U)}for(let g=0,A=M.length;g<A;++g){let R=M[g],U=R.start,B=R.count;for(let N=U,L=U+B;N<L;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)u[x++]=c[p++]}return new jt(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zl=new z,pf=new z,mf=new We,pn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zl.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gf=0,li=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Fs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=lc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var si=new z,Vl=new z,fo=new z,po=new z,Cs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vl.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fo),a=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-o*o),d,u,p,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vl).addScaledVector(fo,u),p}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,f=n.x-o.x,M=n.y-o.y,E=n.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h),T,g,A,R,U,B,N,L,F,Z,Q,le;if(y>=b&&y>=w?(A=l,B=d,F=x,le=f,l>=0?(T=c,g=h,R=u,U=p,N=v,L=m,Z=M,Q=E):(T=h,g=c,R=p,U=u,N=m,L=v,Z=E,Q=M)):b>=w?(A=c,B=u,F=v,le=M,c>=0?(T=h,g=l,R=p,U=d,N=m,L=x,Z=E,Q=f):(T=l,g=h,R=d,U=p,N=x,L=m,Z=f,Q=E)):(A=h,B=p,F=m,le=E,h>=0?(T=l,g=c,R=d,U=u,N=x,L=v,Z=f,Q=M):(T=c,g=l,R=u,U=d,N=v,L=x,Z=M,Q=f)),A===0)return null;let j=T/A,oe=g/A,ce=1/A,I=R-j*B,D=U-oe*B,Y=N-j*F,ne=L-oe*F,he=Z-j*le,X=Q-oe*le,W=he*ne-X*Y,ae=I*X-D*he,Ae=Y*D-ne*I;if(s){if(W<0||ae<0||Ae<0)return null}else if((W<0||ae<0||Ae<0)&&(W>0||ae>0||Ae>0))return null;let pe=W+ae+Ae;if(pe===0)return null;let Ee=ce*(W*B+ae*F+Ae*le);return(pe>0?Ee<0:Ee>0)?null:this.at(Ee/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new ht,Wi=new Cs,mo=new ai,zh=new z,go=new z,xo=new z,_o=new z,Gl=new z,vo=new z,Vh=new z,yo=new z,at=class extends Rt{constructor(e=new wt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Gl.fromBufferAttribute(d,e),o?vo.addScaledVector(Gl,h):vo.addScaledVector(Gl.sub(t),h))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(mo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(mo,zh)===null||Wi.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,b=E;y<b;y+=3){let w=a.getX(y),T=a.getX(y+1),g=a.getX(y+2);s=Mo(this,f,e,n,c,h,d,w,T,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let M=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=Mo(this,o,e,n,c,h,d,M,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,b=E;y<b;y+=3){let w=y,T=y+1,g=y+2;s=Mo(this,f,e,n,c,h,d,w,T,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let M=m,E=m+1,y=m+2;s=Mo(this,o,e,n,c,h,d,M,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xf(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,go),i.getVertexPosition(l,xo),i.getVertexPosition(c,_o);let h=xf(i,e,t,n,go,xo,_o,Vh);if(h){let d=new z;Ai.getBarycoord(Vh,go,xo,_o,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,d,new Le)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,d,new Le)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ai.getNormal(go,xo,_o,u.normal),h.face=u,h.barycoord=d}return h}var ci=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,h=zt,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new ht,Gh=new ht,So=[],Hh=new qn,_f=new ht,nr=new at,ir=new ai,Ei=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Hh.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ir.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Gh.multiplyMatrices(n,gs),nr.matrixWorld=Gh,nr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Sa,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xi=new ai,vf=new Le(.5,.5),bo=new z,Rs=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],v=r[9],m=r[10],f=r[11],M=r[12],E=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,f-x,b-M).normalize(),s[1].setComponents(c+o,p+h,f+x,b+M).normalize(),s[2].setComponents(c+a,p+d,f+v,b+E).normalize(),s[3].setComponents(c-a,p-d,f-v,b-E).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,p-u,f-m,b-y).normalize();else if(s[4].setComponents(c-l,p-u,f-m,b-y).normalize(),t===In)s[5].setComponents(c+l,p+u,f+m,b+y).normalize();else if(t===bs)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=vf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new z,Wo=new z,Wh=new ht,sr=new Cs,wo=new ai,Hl=new z,Xh=new z,Xo=class extends Rt{constructor(e=new wt,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ho.fromBufferAttribute(t,s-1),Wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Wo);e.setAttribute("lineDistance",new Ke(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Wh.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=p,m=x-1;v<m;v+=c){let f=h.getX(v),M=h.getX(v+1),E=To(this,e,sr,l,f,M,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(x-1),m=h.getX(p),f=To(this,e,sr,l,v,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=p,m=x-1;v<m;v+=c){let f=To(this,e,sr,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=To(this,e,sr,l,x-1,p,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function To(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ho.fromBufferAttribute(a,s),Wo.fromBufferAttribute(a,r),t.distanceSqToSegment(Ho,Wo,Hl,Xh)>n)return;Hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hl);if(!(c<e.near||c>e.far))return{distance:c,point:Xh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qh=new z,Yh=new z,xr=class extends Xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qh.fromBufferAttribute(t,s),Yh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qh.distanceTo(Yh);e.setAttribute("lineDistance",new Ke(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _r=class extends Qt{constructor(e=[],t=Di,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vr=class extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Qt{constructor(e,t,n=Dn,s,r,o,a=zt,l=zt,c,h=Hn,d=1){if(h!==Hn&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Ci{constructor(e,t=Dn,n=Di,s,r,o=zt,a=zt,l,c=Hn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function x(v,m,f,M,E,y,b,w,T,g,A){let R=y/T,U=b/g,B=y/2,N=b/2,L=w/2,F=T+1,Z=g+1,Q=0,le=0,j=new z;for(let oe=0;oe<Z;oe++){let ce=oe*U-N;for(let I=0;I<F;I++){let D=I*R-B;j[v]=D*M,j[m]=ce*E,j[f]=L,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[f]=w>0?1:-1,h.push(j.x,j.y,j.z),d.push(I/T),d.push(1-oe/g),Q+=1}}for(let oe=0;oe<g;oe++)for(let ce=0;ce<T;ce++){let I=u+ce+F*oe,D=u+ce+F*(oe+1),Y=u+(ce+1)+F*(oe+1),ne=u+(ce+1)+F*oe;l.push(I,D,ne),l.push(D,Y,ne),le+=6}a.addGroup(p,le,A),p+=le,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,v=[],m=n/2,f=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function M(){let y=new z,b=new z,w=0,T=(t-e)/n;for(let g=0;g<=r;g++){let A=[],R=g/r,U=R*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,L=N*l+a,F=Math.sin(L),Z=Math.cos(L);b.x=U*F,b.y=-R*n+m,b.z=U*Z,d.push(b.x,b.y,b.z),y.set(F,T,Z).normalize(),u.push(y.x,y.y,y.z),p.push(N,1-R),A.push(x++)}v.push(A)}for(let g=0;g<s;g++)for(let A=0;A<r;A++){let R=v[A][g],U=v[A+1][g],B=v[A+1][g+1],N=v[A][g+1];(e>0||A!==0)&&(h.push(R,U,N),w+=3),(t>0||A!==r-1)&&(h.push(U,B,N),w+=3)}c.addGroup(f,w,0),f+=w}function E(y){let b=x,w=new Le,T=new z,g=0,A=y===!0?e:t,R=y===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),x++;let U=x;for(let B=0;B<=s;B++){let L=B/s*l+a,F=Math.cos(L),Z=Math.sin(L);T.x=A*Z,T.y=m*R,T.z=A*F,d.push(T.x,T.y,T.z),u.push(0,R,0),w.x=F*.5+.5,w.y=Z*.5*R+.5,p.push(w.x,w.y),x++}for(let B=0;B<s;B++){let N=b+B,L=U+B;y===!0?h.push(L,L+1,N):h.push(L+1,L,N),g+=3}c.addGroup(f,g,y===!0?1:2),f+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class i extends hi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new z,y=new z,b=new z;for(let w=0;w<t.length;w+=3)p(t[w+0],E),p(t[w+1],y),p(t[w+2],b),l(E,y,b,M)}function l(M,E,y,b){let w=b+1,T=[];for(let g=0;g<=w;g++){T[g]=[];let A=M.clone().lerp(y,g/w),R=E.clone().lerp(y,g/w),U=w-g;for(let B=0;B<=U;B++)B===0&&g===w?T[g][B]=A:T[g][B]=A.clone().lerp(R,B/U)}for(let g=0;g<w;g++)for(let A=0;A<2*(w-g)-1;A++){let R=Math.floor(A/2);A%2===0?(u(T[g][R+1]),u(T[g+1][R]),u(T[g][R])):(u(T[g][R+1]),u(T[g+1][R+1]),u(T[g+1][R]))}}function c(M){let E=new z;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(M),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let M=new z;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let y=m(M)/2/Math.PI+.5,b=f(M)/Math.PI+.5;o.push(y,1-b)}x(),d()}function d(){for(let M=0;M<o.length;M+=6){let E=o[M+0],y=o[M+2],b=o[M+4],w=Math.max(E,y,b),T=Math.min(E,y,b);w>.9&&T<.1&&(E<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,E){let y=M*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function x(){let M=new z,E=new z,y=new z,b=new z,w=new Le,T=new Le,g=new Le;for(let A=0,R=0;A<r.length;A+=9,R+=6){M.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),w.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),g.set(o[R+4],o[R+5]),b.copy(M).add(E).add(y).divideScalar(3);let U=m(b);v(w,R+0,M,U),v(T,R+2,E,U),v(g,R+4,y,U)}}function v(M,E,y,b){b<0&&M.x===1&&(o[E]=M.x-1),y.x===0&&y.z===0&&(o[E]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},br=class i extends Sr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ht;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zh=new z,Jh=new z,Wl=new Ac,Xl=new Ac,ql=new Ac,Ps=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Wl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,v,m),Xl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,v,m),ql.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ql.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yf(i,e){let t=1-i;return t*t*e}function Mf(i,e){return 2*(1-i)*i*e}function Sf(i,e){return i*i*e}function rr(i,e,t,n){return yf(i,e)+Mf(i,t)+Sf(i,n)}function bf(i,e){let t=1-i;return t*t*t*e}function wf(i,e){let t=1-i;return 3*t*t*i*e}function Tf(i,e){return 3*(1-i)*i*i*e}function Af(i,e){return i*i*i*e}function or(i,e,t,n,s){return bf(i,e)+wf(i,t)+Tf(i,n)+Af(i,s)}var Zo=class extends mn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends mn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y),or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends mn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends mn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends mn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends mn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y),rr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,d.x),$h(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Ps,CubicBezierCurve:Zo,CubicBezierCurve3:Jo,EllipseCurve:wr,LineCurve:$o,LineCurve3:Ls,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Tr,SplineCurve:jo}),Ar=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this}};var Er=class i extends Sr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ui=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let M=f*u-o;for(let E=0;E<c;E++){let y=E*d-r;x.push(y,-M,0),v.push(0,0,1),m.push(E/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let E=M+c*f,y=M+c*(f+1),b=M+1+c*(f+1),w=M+1+c*f;p.push(E,y,w),p.push(y,b,w)}this.setIndex(p),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cr=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new z,x=new Le;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let M=f+m,E=M,y=M+n+1,b=M+n+2,w=M+1;a.push(E,y,w),a.push(y,b,w)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ds=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,p=new z,x=new z;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let f=0;f<=s;f++){let M=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),d.push(f/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let f=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(f,M,y),l.push(M,E,y)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Yi=class i extends wt{constructor(e=new Tr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Le,h=new z,d=[],u=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function v(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),M(),f()}function m(E){h=e.getPointAt(E/t,h);let y=o.normals[E],b=o.binormals[E];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,g=Math.sin(T),A=-Math.cos(T);l.x=A*y.x+g*b.x,l.y=A*y.y+g*b.y,l.z=A*y.z+g*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let b=(s+1)*(E-1)+(y-1),w=(s+1)*E+(y-1),T=(s+1)*E+y,g=(s+1)*(E-1)+y;x.push(b,w,g),x.push(w,T,g)}}function M(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kh(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ef(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Wu={clone:Ki,merge:Zt},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ea=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},na=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:o=e,l=2*n-t;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,f=-u*m+2*u*v-u*x,M=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,E=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+M*o[c+b]+E*o[l+b]+y*o[d+b];return r}},ia=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},sa=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ra=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let u=a*2,p=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],f=p*u+x*2,M=d[f],E=d[f+1],y=e*u+x*2,b=h[y],w=h[y+1],T=Pf(n,t,M,b,s);r[x]=Xu(T,v,E,w,m)}return r}};function Xu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function If(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Xu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=If(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yl(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yl(this.settings)&&(jh(this.settings.inTangents,e),jh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ge("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let v=t[d+x];if(v!==t[u+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Bo;var Ii=class extends xn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ar;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var aa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="number";var la=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rr=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends xn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="vector";var ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new ha,ua=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new ht,Qh=new z,eu=new z,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qh),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ao=new z,Eo=new Xn,Vn=new z,Lr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,Eo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ao,Eo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new z,tu=new Le,nu=new Le,Xt=class extends Lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ns=class extends Lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ec=class extends da{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=-90,vs=1,fa=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(_s,vs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(_s,vs,e,t);r.layers=this.layers,this.add(r);let o=new Xt(_s,vs,e,t);o.layers=this.layers,this.add(o);let a=new Xt(_s,vs,e,t);a.layers=this.layers,this.add(a);let l=new Xt(_s,vs,e,t);l.layers=this.layers,this.add(l);let c=new Xt(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},pa=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cc="\\[\\]\\.:\\/",Lf=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",Df="[^"+Cc.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Uf=/(WCOD+)?/.source.replace("WCOD",Df),Ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Bf=new RegExp("^"+Nf+Uf+Ff+Of+"$"),kf=["material","materials","bones","map"],tc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(e){let t=Bf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=tc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var iu=new ht,Nr=class{constructor(e,t,n=0,s=1/0){this.ray=new Cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(su),n}};function su(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nc(r[o],e,t,!0)}}var Uc=class Uc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Uc.prototype.isMatrix2=!0;var ic=Uc;function Ic(i,e,t,n){let s=zf(n);switch(t){case Sc:return i*e;case Sa:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case bc:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Vr:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(i){switch(i){case an:case _c:return{byteLength:1,components:1};case Bs:case vc:case Nn:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case Dn:case va:case Sn:return{byteLength:4,components:1};case yc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gf(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],v=d[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,np=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ip=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );

		irradiance *= sheenEnergyComp;

	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif

				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$m=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Km=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,h0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN

		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;

	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,v0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:Hf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:Zf,aomap_fragment:Jf,aomap_pars_fragment:$f,batching_pars_vertex:Kf,batching_vertex:jf,begin_vertex:Qf,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:dp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:kp,lights_physical_fragment:zp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:$p,map_pars_fragment:Kp,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:vm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Im,skinning_vertex:Pm,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:zm,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:Jm,depth_frag:$m,distance_vert:Km,distance_frag:jm,equirect_vert:Qm,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:_0,shadow_vert:v0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},$n={basic:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Zt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Zt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Zt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Zt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Zt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Zt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Zt([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Zt([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};$n.physical={uniforms:Zt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var rl={r:0,b:0,g:0},b0=new ht,md=new We;md.set(-1,0,0,0,1,0,0,0,1);function w0(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let y=M.backgroundBlurriness>0;E=e.get(E,y)}return E}function x(M){let E=!1,y=p(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,E){let y=p(E);y&&(y.isCubeTexture||y.mapping===Ur)?(c===void 0&&(c=new at(new Pn(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ki($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=st.getTransfer(y.colorSpace)!==pt,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new at(new ui(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ki($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(rl,Ec(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,E,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:x,addToRenderList:v,dispose:f}}function T0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,B,N,L,F){let Z=!1,Q=d(U,L,N,B);r!==Q&&(r=Q,c(r.object)),Z=p(U,L,N,F),Z&&x(U,L,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(U,B,N,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,B,N,L){let F=L.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let Q=U.isInstancedMesh===!0?U.id:0,le=Z[Q];le===void 0&&(le={},Z[Q]=le);let j=le[N.id];j===void 0&&(j={},le[N.id]=j);let oe=j[F];return oe===void 0&&(oe=u(l()),j[F]=oe),oe}function u(U){let B=[],N=[],L=[];for(let F=0;F<t;F++)B[F]=0,N[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:L,object:U,attributes:{},index:null}}function p(U,B,N,L){let F=r.attributes,Z=B.attributes,Q=0,le=N.getAttributes();for(let j in le)if(le[j].location>=0){let ce=F[j],I=Z[j];if(I===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(I=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(I=U.instanceColor)),ce===void 0||ce.attribute!==I||I&&ce.data!==I.data)return!0;Q++}return r.attributesNum!==Q||r.index!==L}function x(U,B,N,L){let F={},Z=B.attributes,Q=0,le=N.getAttributes();for(let j in le)if(le[j].location>=0){let ce=Z[j];ce===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));let I={};I.attribute=ce,ce&&ce.data&&(I.data=ce.data),F[j]=I,Q++}r.attributes=F,r.attributesNum=Q,r.index=L}function v(){let U=r.newAttributes;for(let B=0,N=U.length;B<N;B++)U[B]=0}function m(U){f(U,0)}function f(U,B){let N=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;N[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),F[U]!==B&&(i.vertexAttribDivisor(U,B),F[U]=B)}function M(){let U=r.newAttributes,B=r.enabledAttributes;for(let N=0,L=B.length;N<L;N++)B[N]!==U[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function E(U,B,N,L,F,Z,Q){Q===!0?i.vertexAttribIPointer(U,B,N,F,Z):i.vertexAttribPointer(U,B,N,L,F,Z)}function y(U,B,N,L){v();let F=L.attributes,Z=N.getAttributes(),Q=B.defaultAttributeValues;for(let le in Z){let j=Z[le];if(j.location>=0){let oe=F[le];if(oe===void 0&&(le==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),le==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),oe!==void 0){let ce=oe.normalized,I=oe.itemSize,D=e.get(oe);if(D===void 0)continue;let Y=D.buffer,ne=D.type,he=D.bytesPerElement,X=ne===i.INT||ne===i.UNSIGNED_INT||oe.gpuType===va;if(oe.isInterleavedBufferAttribute){let W=oe.data,ae=W.stride,Ae=oe.offset;if(W.isInstancedInterleavedBuffer){for(let pe=0;pe<j.locationSize;pe++)f(j.location+pe,W.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<j.locationSize;pe++)m(j.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pe=0;pe<j.locationSize;pe++)E(j.location+pe,I/j.locationSize,ne,ce,ae*he,(Ae+I/j.locationSize*pe)*he,X)}else{if(oe.isInstancedBufferAttribute){for(let W=0;W<j.locationSize;W++)f(j.location+W,oe.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let W=0;W<j.locationSize;W++)m(j.location+W);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let W=0;W<j.locationSize;W++)E(j.location+W,I/j.locationSize,ne,ce,I*he,I/j.locationSize*W*he,X)}}else if(Q!==void 0){let ce=Q[le];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(j.location,ce);break;case 3:i.vertexAttrib3fv(j.location,ce);break;case 4:i.vertexAttrib4fv(j.location,ce);break;default:i.vertexAttrib1fv(j.location,ce)}}}}M()}function b(){A();for(let U in n){let B=n[U];for(let N in B){let L=B[N];for(let F in L){let Z=L[F];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete L[F]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let N in B){let L=B[N];for(let F in L){let Z=L[F];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete L[F]}}delete n[U.id]}function T(U){for(let B in n){let N=n[B];for(let L in N){let F=N[L];if(F[U.id]===void 0)continue;let Z=F[U.id];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete F[U.id]}}}function g(U){for(let B in n){let N=n[B],L=U.isInstancedMesh===!0?U.id:0,F=N[L];if(F!==void 0){for(let Z in F){let Q=F[Z];for(let le in Q)h(Q[le].object),delete Q[le];delete F[Z]}delete N[L],Object.keys(N).length===0&&delete n[B]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:g,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function A0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let g=T===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==an&&T!==Sn&&!g&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:b,samples:w}}function C0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,E=M*4,y=f.clippingState||null;l.value=y,y=h(x,u,E,p);for(let b=0;b!==E;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let f=p+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,y=p;E!==v;++E,y+=4)o.copy(d[E]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Vs=4,R0=6,I0=20,P0=256,Wr=new Ns,Yu=new Fe,Fc=null,Oc=0,Bc=0,kc=!1,L0=new z,ji=new z,al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=L0}=r;Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fc,Oc,Bc),this._renderer.xr.enabled=kc,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Di||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Nn,format:bn,colorSpace:lr,depthBuffer:!1},s=Zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=D0(r)),this._blurMaterial=U0(r,e,t),this._ggxMaterial=N0(r,e,t)}return s}_compileMaterial(e){let t=new at(new wt,e);this._renderer.compile(t,Wr)}_sceneToCubeUV(e,t,n,s,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Yu),d.toneMapping=Ln,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new Pn,new Nt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,f=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(Yu),f=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let b=this._cubeSize;zs(s,y*b,E>2?b:0,b,b),d.setRenderTarget(s),f&&d.render(v,l),d.render(e,l)}d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Di||e.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;zs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:x}=this,v=this._sizeLods[n],m=3*v*(n>x-Vs?n-x+Vs:0),f=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,zs(r,m,f,3*v,2*v),s.setRenderTarget(r),s.render(a,Wr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,zs(e,m,f,3*v,2*v),s.setRenderTarget(e),s.render(a,Wr)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Vs?s-this._lodMax+Vs:0),u=4*(this._cubeSize-h);zs(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Wr)}};function D0(i){let e=[],t=[],n=i,s=i-Vs+1+R0;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,x=new Float32Array(p*u*d),v=new Float32Array(p*u*d);for(let f=0;f<d;f++){let M=f%3*2/3-1,E=f>2?0:-1,y=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];x.set(y,p*u*f);for(let b=0;b<u;b++){let w=h[b*2]*2-1,T=h[b*2+1]*2-1;f===0?ji.set(1,T,w):f===1?ji.set(-w,1,-T):f===2?ji.set(-w,T,1):f===3?ji.set(-1,T,-w):f===4?ji.set(-w,-1,T):ji.set(w,T,-1),ji.toArray(v,(f*u+b)*p)}}let m=new wt;m.setAttribute("position",new jt(x,p)),m.setAttribute("outputDirection",new jt(v,p)),t.push(new at(m,null)),n>Vs&&n--}return{lodMeshes:t,sizeLods:e}}function Zu(i,e,t){let n=new on(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function N0(i,e,t){return new Ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function U0(i,e,t){return new Ut({name:"SphericalGaussianBlur",defines:{SAMPLES:I0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ju(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function $u(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function hl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ll=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Yn});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ct),new fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function F0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ga||p===xa)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new ll(x.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,x=p===ga||p===xa,v=p===Di||p===$i;if(x||v){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new al(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new al(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===ga?u.mapping=Di:p===xa&&(u.mapping=$i),u}function l(u){let p=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function O0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,x=d.attributes.position,v=0;if(x===void 0)return;if(p!==null){let M=p.array;v=p.version;for(let E=0,y=M.length;E<y;E+=3){let b=M[E+0],w=M[E+1],T=M[E+2];u.push(b,w,w,T,T,b)}}else{let M=x.array;v=x.version;for(let E=0,y=M.length/3-1;E<y;E+=3){let b=E+0,w=E+1,T=E+2;u.push(b,w,w,T,T,b)}}let m=new(x.count>=65535?mr:pr)(u,1);m.version=v;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function k0(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*d),T=new ur(w,y,b,d);T.type=Sn,T.needsUpdate=!0;let g=E*4;for(let R=0;R<d;R++){let U=m[R],B=f[R],N=M[R],L=y*b*4*R;for(let F=0;F<U.count;F++){let Z=F*g;p===!0&&(s.fromBufferAttribute(U,F),w[L+Z+0]=s.x,w[L+Z+1]=s.y,w[L+Z+2]=s.z,w[L+Z+3]=0),x===!0&&(s.fromBufferAttribute(B,F),w[L+Z+4]=s.x,w[L+Z+5]=s.y,w[L+Z+6]=s.z,w[L+Z+7]=0),v===!0&&(s.fromBufferAttribute(N,F),w[L+Z+8]=s.x,w[L+Z+9]=s.y,w[L+Z+10]=s.z,w[L+Z+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Le(y,b)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function G0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var H0={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function W0(i,e,t,n,s,r){let o=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new wt;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new at(c,h),u=new Ns(-1,1,1,-1,0,1),p=null,x=null,v=!1,m,f=null,M=[],E=!1;this.setSize=function(y,b){o.setSize(y,b),a!==null&&a.setSize(y,b),l!==null&&l.setSize(y,b);for(let w=0;w<M.length;w++){let T=M[w];T.setSize&&T.setSize(y,b)}},this.setEffects=function(y){M=y,E=M.length>0&&M[0].isRenderPass===!0;let b=o.width,w=o.height;M.length>0&&a===null&&(a=new on(b,w,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new on(b,w,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<M.length;T++){let g=M[T];g.setSize&&g.setSize(b,w)}},this.begin=function(y,b){if(v||y.toneMapping===Ln&&M.length===0)return!1;if(f=b,b!==null){let w=b.width,T=b.height;(o.width!==w||o.height!==T)&&this.setSize(w,T)}return E===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Ln,!0},this.hasRenderPass=function(){return E},this.end=function(y,b){y.toneMapping=m,v=!0;let w=o,T=a;for(let g=0;g<M.length;g++){let A=M[g];A.enabled!==!1&&(A.render(y,T,w,b),A.needsSwap!==!1&&(w=T,T=T===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},st.getTransfer(p)===pt&&(h.defines.SRGB_TRANSFER="");let g=H0[x];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(f),y.render(d,u),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var gd=new Qt,Gc=new Ci(1,1),xd=new ur,_d=new Go,vd=new _r,Ku=[],ju=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function J0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),Ot(t,n)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Ot(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),Ot(t,n)}}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=t.isReversedDepthBuffer()?sl:il,r=Gc):r=gd,t.setTexture2D(e||r,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vd,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function hg(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return J0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _g(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function yg(i,e){i.uniform3iv(this.addr,e)}function Mg(i,e){i.uniform4iv(this.addr,e)}function Sg(i,e){i.uniform1uiv(this.addr,e)}function bg(i,e){i.uniform2uiv(this.addr,e)}function wg(i,e){i.uniform3uiv(this.addr,e)}function Tg(i,e){i.uniform4uiv(this.addr,e)}function Ag(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc:o=gd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_d,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vd,r[o])}function Rg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function Ig(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hg(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ig(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function Pg(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nd(t,c===void 0?new Hc(a,i,e):new Wc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Xc(a),nd(t,d)),t=d}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Pg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lg=37297,Dg=0;function Ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sd=new We;function Ug(i){st._getMatrix(sd,st.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(e),a)}else return r}function Fg(i,e){let t=Ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Og={[hc]:"Linear",[uc]:"Reinhard",[dc]:"Cineon",[fc]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function Bg(i,e){let t=Og[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new z;function kg(){st.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qr(i){return i!==""}function od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Hg,Xg)}var Wg=new Map;function Xg(i,e){let t=$e[e];if(t===void 0){let n=Wg.get(e);if(n!==void 0)t=$e[n],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return qc(t)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(qg,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zg={[Zi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Di]:"ENVMAP_TYPE_CUBE",[$i]:"ENVMAP_TYPE_CUBE",[Ur]:"ENVMAP_TYPE_CUBE_UV"};function Kg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$g[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var jg={[$i]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ex={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ex[i.combine]||"ENVMAP_BLENDING_NONE"}function nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ix(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jg(t),c=Kg(t),h=Qg(t),d=tx(t),u=nx(t),p=zg(t),x=Vg(r),v=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),f.length>0&&(f+=`
`)):(m=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),f=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),o=qc(o),o=od(o,t),o=ad(o,t),a=qc(a),a=od(a,t),a=ad(a,t),o=ld(o),a=ld(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=M+m+o,y=M+f+a,b=id(s,s.VERTEX_SHADER,E),w=id(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(U){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(w)||"",F=B.trim(),Z=N.trim(),Q=L.trim(),le=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{let oe=rd(s,b,"vertex"),ce=rd(s,w,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+oe+`
`+ce)}else F!==""?Be("WebGLProgram: Program Info Log:",F):(Z===""||Q==="")&&(j=!1);j&&(U.diagnostics={runnable:le,programLog:F,vertexShader:{log:Z,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(b),s.deleteShader(w),g=new Gs(s,v),A=Gg(s,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Lg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var sx=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function rx(i){return i===Ui||i===Vr||i===Gr}function ox(i,e,t,n,s,r){let o=new As,a=new Yc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,A,R,U,B,N){let L=U.fog,F=B.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?U.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,le=e.get(g.envMap||Z,Q),j=le&&le.mapping===Ur?le.image.height:null,oe=p[g.type];g.precision!==null&&(u=n.getMaxPrecision(g.precision),u!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let ce=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,I=ce!==void 0?ce.length:0,D=0;F.morphAttributes.position!==void 0&&(D=1),F.morphAttributes.normal!==void 0&&(D=2),F.morphAttributes.color!==void 0&&(D=3);let Y,ne,he,X;if(oe){let _t=$n[oe];Y=_t.vertexShader,ne=_t.fragmentShader}else{Y=g.vertexShader,ne=g.fragmentShader;let _t=a.getVertexShaderStage(g),dt=a.getFragmentShaderStage(g);a.update(g,_t,dt),he=_t.id,X=dt.id}let W=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ae=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Ee=!!g.map,He=!!g.matcap,ke=!!le,Ve=!!g.aoMap,qe=!!g.lightMap,ze=!!g.bumpMap&&g.wireframe===!1,Qe=!!g.normalMap,ct=!!g.displacementMap,nt=!!g.emissiveMap,it=!!g.metalnessMap,Ze=!!g.roughnessMap,G=g.anisotropy>0,It=g.clearcoat>0,rt=g.dispersion>0,C=g.retroreflectivity>0,_=g.iridescence>0,P=g.sheen>0,k=g.transmission>0,q=G&&!!g.anisotropyMap,se=It&&!!g.clearcoatMap,ue=It&&!!g.clearcoatNormalMap,K=It&&!!g.clearcoatRoughnessMap,te=_&&!!g.iridescenceMap,me=_&&!!g.iridescenceThicknessMap,Te=P&&!!g.sheenColorMap,fe=P&&!!g.sheenRoughnessMap,xe=!!g.specularMap,ve=!!g.specularColorMap,Me=!!g.specularIntensityMap,Ne=k&&!!g.transmissionMap,O=k&&!!g.thicknessMap,ge=!!g.gradientMap,ie=!!g.alphaMap,_e=g.alphaTest>0,ye=!!g.alphaHash,de=!!g.extensions,Oe=Ln;g.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let De={shaderID:oe,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:ne,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:X,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&B.instanceColor!==null,instancingMorph:Ae&&B.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ee,matcap:He,envMap:ke,envMapMode:ke&&le.mapping,envMapCubeUVHeight:j,aoMap:Ve,lightMap:qe,bumpMap:ze,normalMap:Qe,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:Qe&&g.normalMapType===Iu,normalMapTangentSpace:Qe&&g.normalMapType===nl,packedNormalMap:Qe&&g.normalMapType===nl&&rx(g.normalMap.format),metalnessMap:it,roughnessMap:Ze,anisotropy:G,anisotropyMap:q,clearcoat:It,clearcoatMap:se,clearcoatNormalMap:ue,clearcoatRoughnessMap:K,dispersion:rt,retroreflection:C,iridescence:_,iridescenceMap:te,iridescenceThicknessMap:me,sheen:P,sheenColorMap:Te,sheenRoughnessMap:fe,specularMap:xe,specularColorMap:ve,specularIntensityMap:Me,transmission:k,transmissionMap:Ne,thicknessMap:O,gradientMap:ge,opaque:g.transparent===!1&&g.blending===Fs&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:_e,alphaHash:ye,combine:g.combine,mapUv:Ee&&x(g.map.channel),aoMapUv:Ve&&x(g.aoMap.channel),lightMapUv:qe&&x(g.lightMap.channel),bumpMapUv:ze&&x(g.bumpMap.channel),normalMapUv:Qe&&x(g.normalMap.channel),displacementMapUv:ct&&x(g.displacementMap.channel),emissiveMapUv:nt&&x(g.emissiveMap.channel),metalnessMapUv:it&&x(g.metalnessMap.channel),roughnessMapUv:Ze&&x(g.roughnessMap.channel),anisotropyMapUv:q&&x(g.anisotropyMap.channel),clearcoatMapUv:se&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&x(g.sheenRoughnessMap.channel),specularMapUv:xe&&x(g.specularMap.channel),specularColorMapUv:ve&&x(g.specularColorMap.channel),specularIntensityMapUv:Me&&x(g.specularIntensityMap.channel),transmissionMapUv:Ne&&x(g.transmissionMap.channel),thicknessMapUv:O&&x(g.thicknessMap.channel),alphaMapUv:ie&&x(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Qe||G),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ee||ie),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Qe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:D,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ee&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===pt,decodeVideoTextureEmissive:nt&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yt,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:de&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&g.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function m(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)A.push(R),A.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(f(A,g),M(A,g),A.push(i.outputColorSpace)),A.push(g.customProgramCacheKey),A.join()}function f(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapCubeUVHeight),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.morphAttributeCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbes),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function M(g,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function E(g){let A=p[g.type],R;if(A){let U=$n[A];R=Wu.clone(U.uniforms)}else R=g.uniforms;return R}function y(g,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new ix(i,A,g,s),c.push(R),h.set(A,R)),R}function b(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function T(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:E,acquireProgram:y,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,x,v,m,f){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:f},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=f),e++,M}function l(u,p,x,v,m,f,M){M.reversedDepth===!0&&(m=-m);let E=a(u,p,x,v,m,f);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(u,p,x,v,m,f){let M=a(u,p,x,v,m,f);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(p||hd),s.length>1&&s.sort(p||hd)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ht,o=new ht;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,M=0,E=0,y=0,b=0,w=0,T=0,g=0,A=0,R=0;c.sort(fx);for(let B=0,N=c.length;B<N;B++){let L=c[B],F=L.color,Z=L.intensity,Q=L.distance,le=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ui?le=L.shadow.map.texture:le=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*Z,d+=F.g*Z,u+=F.b*Z;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],Z);R++}else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let oe=L.shadow,ce=t.get(L);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[x]=ce,n.sunShadowMap[x]=le;let I=oe.getViewportCount();for(let D=0;D<I;D++)n.sunShadowMatrix[v+D]=oe.getMatrix(D),n.sunShadowCascade[v+D]=oe._cascadeData[D];v+=I,x++}n.sun[p]=j,p++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let oe=L.shadow,ce=t.get(L);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.directionalShadow[m]=ce,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=j,m++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(Z),j.distance=Q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[M]=j;let oe=L.shadow;if(L.map&&(n.spotLightMap[g]=L.map,g++,oe.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[M]=oe.matrix,L.castShadow){let ce=t.get(L);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.spotShadow[M]=ce,n.spotShadowMap[M]=le,T++}M++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(F).multiplyScalar(Z),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=j,E++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let oe=L.shadow,ce=t.get(L);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,ce.shadowCameraNear=oe.camera.near,ce.shadowCameraFar=oe.camera.far,n.pointShadow[f]=ce,n.pointShadowMap[f]=le,n.pointShadowMatrix[f]=L.shadow.matrix,w++}n.point[f]=j,f++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(Z),j.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[y]=j,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==M||U.rectAreaLength!==E||U.hemiLength!==y||U.numSunShadows!==x||U.numDirectionalShadows!==b||U.numPointShadows!==w||U.numSpotShadows!==T||U.numSpotMaps!==g||U.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=f,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+g-A,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.sunLength=p,U.directionalLength=m,U.pointLength=f,U.spotLength=M,U.rectAreaLength=E,U.hemiLength=y,U.numSunShadows=x,U.numDirectionalShadows=b,U.numPointShadows=w,U.numSpotShadows=T,U.numSpotMaps=g,U.numLightProbes=R,n.version=dx++)}function l(c,h){let d=0,u=0,p=0,x=0,v=0,m=0,f=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let y=c[M];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(y.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),x++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:n}}function dd(i){let e=new px(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function mx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dd(i),e.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_x=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],vx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],fd=new ht,Xr=new z,Vc=new z;function yx(i,e,t){let n=new Rs,s=new Le,r=new Le,o=new Tt,a=new ea,l=new ta,c={},h=t.maxTextureSize,d={[Li]:en,[en]:Li,[Yt]:Yt},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new wt;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let f=this.type;this.render=function(w,T,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===au&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Yn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=f!==this.type;N&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=w.length;L<F;L++){let Z=w[L],Q=Z.shadow;if(Q===void 0){Be("WebGLShadowMap:",Z,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let le=Q.getFrameExtents();s.multiply(le),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Q.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=j,Q.map===null||N===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Us){if(Z.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new on(s.x,s.y,{format:Ui,type:Nn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),Q.map.texture.name=Z.name+".shadowMap",Q.map.depthTexture=new Ci(s.x,s.y,Sn),Q.map.depthTexture.name=Z.name+".shadowMapDepth",Q.map.depthTexture.format=Hn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=zt,Q.map.depthTexture.magFilter=zt}else Z.isPointLight?(Q.map=new ll(s.x),Q.map.depthTexture=new qo(s.x,Dn)):(Q.map=new on(s.x,s.y),Q.map.depthTexture=new Ci(s.x,s.y,Dn)),Q.map.depthTexture.name=Z.name+".shadowMap",Q.map.depthTexture.format=Hn,this.type===Zi?(Q.map.depthTexture.compareFunction=j?sl:il,Q.map.depthTexture.minFilter=Ct,Q.map.depthTexture.magFilter=Ct):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=zt,Q.map.depthTexture.magFilter=zt);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let oe=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();Z.isPointLight!==!0&&Q.updateMatrices(Z,g);for(let ce=0;ce<oe;ce++){let I=Q.getCamera(ce);if(Z.isPointLight){let D=Q.camera,Y=Q.matrix,ne=Z.distance||D.far;ne!==D.far&&(D.far=ne,D.updateProjectionMatrix()),Xr.setFromMatrixPosition(Z.matrixWorld),D.position.copy(Xr),Vc.copy(D.position),Vc.add(_x[ce]),D.up.copy(vx[ce]),D.lookAt(Vc),D.updateMatrixWorld(),Y.makeTranslation(-Xr.x,-Xr.y,-Xr.z),fd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(fd,D.coordinateSystem,D.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(Q.map),i.clear());let D=Q.getViewport(ce);o.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),B.viewport(o)}n=Q.getFrustum(ce),y(T,g,I,Z,this.type)}Q.isPointLightShadow!==!0&&this.type===Us&&M(Q,g),Q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,U)};function M(w,T){let g=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new on(s.x,s.y,{format:Ui,type:Nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,g,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,g,p,v,null)}function E(w,T,g,A){let R=null,U=g.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=g.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=R.uuid,N=T.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let F=L[N];F===void 0&&(F=R.clone(),L[N]=F,T.addEventListener("dispose",b)),R=F}if(R.visible=T.visible,R.wireframe=T.wireframe,A===Us?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:d[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,g.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=g}return R}function y(w,T,g,A,R){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Us)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,w.matrixWorld);let N=e.update(w),L=w.material;if(Array.isArray(L)){let F=N.groups;for(let Z=0,Q=F.length;Z<Q;Z++){let le=F[Z],j=L[le.materialIndex];if(j&&j.visible){let oe=E(w,j,A,R);w.onBeforeShadow(i,w,T,g,N,oe,le),i.renderBufferDirect(g,null,N,oe,w,le),w.onAfterShadow(i,w,T,g,N,oe,le)}}}else if(L.visible){let F=E(w,L,A,R);w.onBeforeShadow(i,w,T,g,N,F,null),i.renderBufferDirect(g,null,N,F,w,null),w.onAfterShadow(i,w,T,g,N,F,null)}}let B=w.children;for(let N=0,L=B.length;N<L;N++)y(B[N],T,g,A,R)}function b(w){w.target.removeEventListener("dispose",b);for(let g in c){let A=c[g],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Mx(i,e){function t(){let O=!1,ge=new Tt,ie=null,_e=new Tt(0,0,0,0);return{setMask:function(ye){ie!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),ie=ye)},setLocked:function(ye){O=ye},setClear:function(ye,de,Oe,De,_t){_t===!0&&(ye*=De,de*=De,Oe*=De),ge.set(ye,de,Oe,De),_e.equals(ge)===!1&&(i.clearColor(ye,de,Oe,De),_e.copy(ge))},reset:function(){O=!1,ie=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,ie=null,_e=null,ye=null;return{setReversed:function(de){if(ge!==de){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ge=de;let De=ye;ye=null,this.setClear(De)}},getReversed:function(){return ge},setTest:function(de){de?W(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(de){ie!==de&&!O&&(i.depthMask(de),ie=de)},setFunc:function(de){if(ge&&(de=Gu[de]),_e!==de){switch(de){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=de}},setLocked:function(de){O=de},setClear:function(de){ye!==de&&(ye=de,ge&&(de=1-de),i.clearDepth(de))},reset:function(){O=!1,ie=null,_e=null,ye=null,ge=!1}}}function s(){let O=!1,ge=null,ie=null,_e=null,ye=null,de=null,Oe=null,De=null,_t=null;return{setTest:function(dt){O||(dt?W(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(dt){ge!==dt&&!O&&(i.stencilMask(dt),ge=dt)},setFunc:function(dt,An,Bn){(ie!==dt||_e!==An||ye!==Bn)&&(i.stencilFunc(dt,An,Bn),ie=dt,_e=An,ye=Bn)},setOp:function(dt,An,Bn){(de!==dt||Oe!==An||De!==Bn)&&(i.stencilOp(dt,An,Bn),de=dt,Oe=An,De=Bn)},setLocked:function(dt){O=dt},setClear:function(dt){_t!==dt&&(i.clearStencil(dt),_t=dt)},reset:function(){O=!1,ge=null,ie=null,_e=null,ye=null,de=null,Oe=null,De=null,_t=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],v=null,m=!1,f=null,M=null,E=null,y=null,b=null,w=null,T=null,g=new Fe(0,0,0),A=0,R=!1,U=null,B=null,N=null,L=null,F=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,le=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=le>=2);let oe=null,ce={},I=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),Y=new Tt().fromArray(I),ne=new Tt().fromArray(D);function he(O,ge,ie,_e){let ye=new Uint8Array(4),de=i.createTexture();i.bindTexture(O,de),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ie;Oe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ge+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return de}let X={};X[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Ms),ze(!1),Qe(sc),W(i.CULL_FACE),Ve(Yn);function W(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ae(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ae(O,ge){return u[O]!==ge?(i.bindFramebuffer(O,ge),u[O]=ge,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function pe(O,ge){let ie=x,_e=!1;if(O){ie=p.get(ge),ie===void 0&&(ie=[],p.set(ge,ie));let ye=O.textures;if(ie.length!==ye.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Oe=ye.length;de<Oe;de++)ie[de]=i.COLOR_ATTACHMENT0+de;ie.length=ye.length,_e=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ie)}function Ee(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let He={[Ji]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};He[uu]=i.MIN,He[du]=i.MAX;let ke={[fu]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(O,ge,ie,_e,ye,de,Oe,De,_t,dt){if(O===Yn){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),O!==lu){if(O!==f||dt!==R){if((M!==Ji||b!==Ji)&&(i.blendEquation(i.FUNC_ADD),M=Ji,b=Ji),dt)switch(O){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",O);break}else switch(O){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",O);break}E=null,y=null,w=null,T=null,g.set(0,0,0),A=0,f=O,R=dt}return}ye=ye||ge,de=de||ie,Oe=Oe||_e,(ge!==M||ye!==b)&&(i.blendEquationSeparate(He[ge],He[ye]),M=ge,b=ye),(ie!==E||_e!==y||de!==w||Oe!==T)&&(i.blendFuncSeparate(ke[ie],ke[_e],ke[de],ke[Oe]),E=ie,y=_e,w=de,T=Oe),(De.equals(g)===!1||_t!==A)&&(i.blendColor(De.r,De.g,De.b,_t),g.copy(De),A=_t),f=O,R=!1}function qe(O,ge){O.side===Yt?ae(i.CULL_FACE):W(i.CULL_FACE);let ie=O.side===en;ge&&(ie=!ie),ze(ie),O.blending===Fs&&O.transparent===!1?Ve(Yn):Ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function Qe(O){O!==ru?(W(i.CULL_FACE),O!==B&&(O===sc?i.cullFace(i.BACK):O===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),B=O}function ct(O){O!==N&&(Q&&i.lineWidth(O),N=O)}function nt(O,ge,ie){O?(W(i.POLYGON_OFFSET_FILL),(L!==ge||F!==ie)&&(L=ge,F=ie,o.getReversed()&&(ge=-ge),i.polygonOffset(ge,ie))):ae(i.POLYGON_OFFSET_FILL)}function it(O){O?W(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Ze(O){O===void 0&&(O=i.TEXTURE0+Z-1),oe!==O&&(i.activeTexture(O),oe=O)}function G(O,ge,ie){ie===void 0&&(oe===null?ie=i.TEXTURE0+Z-1:ie=oe);let _e=ce[ie];_e===void 0&&(_e={type:void 0,texture:void 0},ce[ie]=_e),(_e.type!==O||_e.texture!==ge)&&(oe!==ie&&(i.activeTexture(ie),oe=ie),i.bindTexture(O,ge||X[O]),_e.type=O,_e.texture=ge)}function It(){let O=ce[oe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function _(){try{i.texSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function P(){try{i.texSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function se(){try{i.texStorage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ue(){try{i.texStorage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function K(){try{i.texImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function te(){try{i.texImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function me(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Te(O,ge){d[O]!==ge&&(i.pixelStorei(O,ge),d[O]=ge)}function fe(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function xe(O){ne.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function ve(O,ge){let ie=c.get(ge);ie===void 0&&(ie=new WeakMap,c.set(ge,ie));let _e=ie.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(ge,O.name),ie.set(O,_e))}function Me(O,ge){let _e=c.get(ge).get(O);l.get(ge)!==_e&&(i.uniformBlockBinding(ge,_e,O.__bindingPointIndex),l.set(ge,_e))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},oe=null,ce={},u={},p=new WeakMap,x=[],v=null,m=!1,f=null,M=null,E=null,y=null,b=null,w=null,T=null,g=new Fe(0,0,0),A=0,R=!1,U=null,B=null,N=null,L=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ae,bindFramebuffer:Ae,drawBuffers:pe,useProgram:Ee,setBlending:Ve,setMaterial:qe,setFlipSided:ze,setCullFace:Qe,setLineWidth:ct,setPolygonOffset:nt,setScissorTest:it,activeTexture:Ze,bindTexture:G,unbindTexture:It,compressedTexImage2D:rt,compressedTexImage3D:C,texImage2D:K,texImage3D:te,pixelStorei:Te,getParameter:me,updateUBOMapping:ve,uniformBlockBinding:Me,texStorage2D:se,texStorage3D:ue,texSubImage2D:_,texSubImage3D:P,compressedTexSubImage2D:k,compressedTexSubImage3D:q,scissor:fe,viewport:xe,reset:Ne}}function Sx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,d=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,_){return x?new OffscreenCanvas(C,_):hr("canvas")}function m(C,_,P){let k=1,q=rt(C);if((q.width>P||q.height>P)&&(k=P/Math.max(q.width,q.height)),k<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(k*q.width),ue=Math.floor(k*q.height);u===void 0&&(u=v(se,ue));let K=_?v(se,ue):u;return K.width=se,K.height=ue,K.getContext("2d").drawImage(C,0,0,se,ue),Be("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+se+"x"+ue+")."),K}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function f(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,_,P,k,q,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;k&&(ue=e.get("EXT_texture_norm16"),ue||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===i.RED&&(P===i.FLOAT&&(K=i.R32F),P===i.HALF_FLOAT&&(K=i.R16F),P===i.UNSIGNED_BYTE&&(K=i.R8),P===i.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),P===i.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),_===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.R8UI),P===i.UNSIGNED_SHORT&&(K=i.R16UI),P===i.UNSIGNED_INT&&(K=i.R32UI),P===i.BYTE&&(K=i.R8I),P===i.SHORT&&(K=i.R16I),P===i.INT&&(K=i.R32I)),_===i.RG&&(P===i.FLOAT&&(K=i.RG32F),P===i.HALF_FLOAT&&(K=i.RG16F),P===i.UNSIGNED_BYTE&&(K=i.RG8),P===i.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),P===i.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RG8UI),P===i.UNSIGNED_SHORT&&(K=i.RG16UI),P===i.UNSIGNED_INT&&(K=i.RG32UI),P===i.BYTE&&(K=i.RG8I),P===i.SHORT&&(K=i.RG16I),P===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RGB8UI),P===i.UNSIGNED_SHORT&&(K=i.RGB16UI),P===i.UNSIGNED_INT&&(K=i.RGB32UI),P===i.BYTE&&(K=i.RGB8I),P===i.SHORT&&(K=i.RGB16I),P===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),P===i.UNSIGNED_INT&&(K=i.RGBA32UI),P===i.BYTE&&(K=i.RGBA8I),P===i.SHORT&&(K=i.RGBA16I),P===i.INT&&(K=i.RGBA32I)),_===i.RGB&&(P===i.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),P===i.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),_===i.RGBA){let te=se?cr:st.getTransfer(q);P===i.FLOAT&&(K=i.RGBA32F),P===i.HALF_FLOAT&&(K=i.RGBA16F),P===i.UNSIGNED_BYTE&&(K=te===pt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),P===i.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(C,_){let P;return C?_===null||_===Dn||_===ks?P=i.DEPTH24_STENCIL8:_===Sn?P=i.DEPTH32F_STENCIL8:_===Bs&&(P=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Dn||_===ks?P=i.DEPTH_COMPONENT24:_===Sn?P=i.DEPTH_COMPONENT32F:_===Bs&&(P=i.DEPTH_COMPONENT16),P}function w(C,_){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==Ct?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function T(C){let _=C.target;_.removeEventListener("dispose",T),A(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function g(C){let _=C.target;_.removeEventListener("dispose",g),U(_)}function A(C){let _=n.get(C);if(_.__webglInit===void 0)return;let P=C.source,k=p.get(P);if(k){let q=k[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&R(C),Object.keys(k).length===0&&p.delete(P)}n.remove(C)}function R(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let P=C.source,k=p.get(P);delete k[_.__cacheKey],o.memory.textures--}function U(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(_.__webglFramebuffer[k]))for(let q=0;q<_.__webglFramebuffer[k].length;q++)i.deleteFramebuffer(_.__webglFramebuffer[k][q]);else i.deleteFramebuffer(_.__webglFramebuffer[k]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[k])}else{if(Array.isArray(_.__webglFramebuffer))for(let k=0;k<_.__webglFramebuffer.length;k++)i.deleteFramebuffer(_.__webglFramebuffer[k]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let k=0;k<_.__webglColorRenderbuffer.length;k++)_.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[k]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let P=C.textures;for(let k=0,q=P.length;k<q;k++){let se=n.get(P[k]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(P[k])}n.remove(C)}let B=0;function N(){B=0}function L(){return B}function F(C){B=C}function Z(){let C=B;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function Q(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function le(C,_){let P=n.get(C);if(C.isVideoTexture&&G(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&P.__version!==C.version){let k=C.image;if(k===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(P,C,_);return}}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+_)}function j(C,_){let P=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){ae(P,C,_);return}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+_)}function oe(C,_){let P=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){ae(P,C,_);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+_)}function ce(C,_){let P=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&P.__version!==C.version){Ae(P,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+_)}let I={[Ss]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},D={[zt]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Y={[Lu]:i.NEVER,[Ou]:i.ALWAYS,[Du]:i.LESS,[il]:i.LEQUAL,[Nu]:i.EQUAL,[sl]:i.GEQUAL,[Uu]:i.GREATER,[Fu]:i.NOTEQUAL};function ne(C,_){if(_.type===Sn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ct||_.magFilter===_a||_.magFilter===Fr||_.magFilter===Zn||_.minFilter===Ct||_.minFilter===_a||_.minFilter===Fr||_.minFilter===Zn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,I[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,I[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,I[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,D[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,D[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Y[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==Fr&&_.minFilter!==Zn||_.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function he(C,_){let P=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",T));let k=_.source,q=p.get(k);q===void 0&&(q={},p.set(k,q));let se=Q(_);if(se!==C.__cacheKey){q[se]===void 0&&(q[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),q[se].usedTimes++;let ue=q[C.__cacheKey];ue!==void 0&&(q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&R(_)),C.__cacheKey=se,C.__webglTexture=q[se].texture}return P}function X(C,_,P){return Math.floor(Math.floor(C/P)/_)}function W(C,_,P,k){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,P,k,_.data);else{se.sort((Te,fe)=>Te.start-fe.start);let ue=0;for(let Te=1;Te<se.length;Te++){let fe=se[ue],xe=se[Te],ve=fe.start+fe.count,Me=X(xe.start,_.width,4),Ne=X(fe.start,_.width,4);xe.start<=ve+1&&Me===Ne&&X(xe.start+xe.count-1,_.width,4)===Me?fe.count=Math.max(fe.count,xe.start+xe.count-fe.start):(++ue,se[ue]=xe)}se.length=ue+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Te=0,fe=se.length;Te<fe;Te++){let xe=se[Te],ve=Math.floor(xe.start/4),Me=Math.ceil(xe.count/4),Ne=ve%_.width,O=Math.floor(ve/_.width),ge=Me,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ne,O,ge,ie,P,k,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ae(C,_,P){let k=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(k=i.TEXTURE_3D);let q=he(C,_),se=_.source;t.bindTexture(k,C.__webglTexture,i.TEXTURE0+P);let ue=n.get(se);if(se.version!==ue.__version||q===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ie=st.getPrimaries(st.workingColorSpace),_e=_.colorSpace===di?null:st.getPrimaries(_.colorSpace),ye=_.colorSpace===di||ie===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let te=m(_.image,!1,s.maxTextureSize);te=It(_,te);let me=r.convert(_.format,_.colorSpace),Te=r.convert(_.type),fe=y(_.internalFormat,me,Te,_.normalized,_.colorSpace,_.isVideoTexture);ne(k,_);let xe,ve=_.mipmaps,Me=_.isVideoTexture!==!0,Ne=ue.__version===void 0||q===!0,O=se.dataReady,ge=w(_,te);if(_.isDepthTexture)fe=b(_.format===Ni,_.type),Ne&&(Me?t.texStorage2D(i.TEXTURE_2D,1,fe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,fe,te.width,te.height,0,me,Te,null));else if(_.isDataTexture)if(ve.length>0){Me&&Ne&&t.texStorage2D(i.TEXTURE_2D,ge,fe,ve[0].width,ve[0].height);for(let ie=0,_e=ve.length;ie<_e;ie++)xe=ve[ie],Me?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,xe.width,xe.height,me,Te,xe.data):t.texImage2D(i.TEXTURE_2D,ie,fe,xe.width,xe.height,0,me,Te,xe.data);_.generateMipmaps=!1}else Me?(Ne&&t.texStorage2D(i.TEXTURE_2D,ge,fe,te.width,te.height),O&&W(_,te,me,Te)):t.texImage2D(i.TEXTURE_2D,0,fe,te.width,te.height,0,me,Te,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Me&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,fe,ve[0].width,ve[0].height,te.depth);for(let ie=0,_e=ve.length;ie<_e;ie++)if(xe=ve[ie],_.format!==bn)if(me!==null)if(Me){if(O)if(_.layerUpdates.size>0){let ye=Ic(xe.width,xe.height,_.format,_.type);for(let de of _.layerUpdates){let Oe=xe.data.subarray(de*ye/xe.data.BYTES_PER_ELEMENT,(de+1)*ye/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,de,xe.width,xe.height,1,me,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,xe.width,xe.height,te.depth,me,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,fe,xe.width,xe.height,te.depth,0,xe.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,xe.width,xe.height,te.depth,me,Te,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,fe,xe.width,xe.height,te.depth,0,me,Te,xe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Me&&Ne&&t.texStorage2D(i.TEXTURE_2D,ge,fe,ve[0].width,ve[0].height);for(let ie=0,_e=ve.length;ie<_e;ie++)xe=ve[ie],_.format!==bn?me!==null?Me?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,xe.width,xe.height,me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,fe,xe.width,xe.height,0,xe.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,xe.width,xe.height,me,Te,xe.data):t.texImage2D(i.TEXTURE_2D,ie,fe,xe.width,xe.height,0,me,Te,xe.data)}else if(_.isDataArrayTexture)if(Me){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,fe,te.width,te.height,te.depth),O)if(_.layerUpdates.size>0){let ie=Ic(te.width,te.height,_.format,_.type);for(let _e of _.layerUpdates){let ye=te.data.subarray(_e*ie/te.data.BYTES_PER_ELEMENT,(_e+1)*ie/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,te.width,te.height,1,me,Te,ye)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Te,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,te.width,te.height,te.depth,0,me,Te,te.data);else if(_.isData3DTexture)Me?(Ne&&t.texStorage3D(i.TEXTURE_3D,ge,fe,te.width,te.height,te.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Te,te.data)):t.texImage3D(i.TEXTURE_3D,0,fe,te.width,te.height,te.depth,0,me,Te,te.data);else if(_.isFramebufferTexture){if(Ne)if(Me)t.texStorage2D(i.TEXTURE_2D,ge,fe,te.width,te.height);else{let ie=te.width,_e=te.height;for(let ye=0;ye<ge;ye++)t.texImage2D(i.TEXTURE_2D,ye,fe,ie,_e,0,me,Te,null),ie>>=1,_e>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),te.parentNode!==ie){ie.appendChild(te),d.add(_),ie.onpaint=_e=>{let ye=_e.changedElements;for(let de of d)ye.includes(de.image)&&(de.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let ye=i.RGBA,de=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,de,Oe,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Me&&Ne){let ie=rt(ve[0]);t.texStorage2D(i.TEXTURE_2D,ge,fe,ie.width,ie.height)}for(let ie=0,_e=ve.length;ie<_e;ie++)xe=ve[ie],Me?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me,Te,xe):t.texImage2D(i.TEXTURE_2D,ie,fe,me,Te,xe);_.generateMipmaps=!1}else if(Me){if(Ne){let ie=rt(te);t.texStorage2D(i.TEXTURE_2D,ge,fe,ie.width,ie.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Te,te)}else t.texImage2D(i.TEXTURE_2D,0,fe,me,Te,te);f(_)&&M(k),ue.__version=se.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Ae(C,_,P){if(_.image.length!==6)return;let k=he(C,_),q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+P);let se=n.get(q);if(q.version!==se.__version||k===!0){t.activeTexture(i.TEXTURE0+P);let ue=st.getPrimaries(st.workingColorSpace),K=_.colorSpace===di?null:st.getPrimaries(_.colorSpace),te=_.colorSpace===di||ue===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,Te=_.image[0]&&_.image[0].isDataTexture,fe=[];for(let de=0;de<6;de++)!me&&!Te?fe[de]=m(_.image[de],!0,s.maxCubemapSize):fe[de]=Te?_.image[de].image:_.image[de],fe[de]=It(_,fe[de]);let xe=fe[0],ve=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),Ne=y(_.internalFormat,ve,Me,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,ge=se.__version===void 0||k===!0,ie=q.dataReady,_e=w(_,xe);ne(i.TEXTURE_CUBE_MAP,_);let ye;if(me){O&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ne,xe.width,xe.height);for(let de=0;de<6;de++){ye=fe[de].mipmaps;for(let Oe=0;Oe<ye.length;Oe++){let De=ye[Oe];_.format!==bn?ve!==null?O?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,De.width,De.height,ve,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,Ne,De.width,De.height,0,De.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,De.width,De.height,ve,Me,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,Ne,De.width,De.height,0,ve,Me,De.data)}}}else{if(ye=_.mipmaps,O&&ge){ye.length>0&&_e++;let de=rt(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ne,de.width,de.height)}for(let de=0;de<6;de++)if(Te){O?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,fe[de].width,fe[de].height,ve,Me,fe[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ne,fe[de].width,fe[de].height,0,ve,Me,fe[de].data);for(let Oe=0;Oe<ye.length;Oe++){let _t=ye[Oe].image[de].image;O?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,_t.width,_t.height,ve,Me,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,Ne,_t.width,_t.height,0,ve,Me,_t.data)}}else{O?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ve,Me,fe[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ne,ve,Me,fe[de]);for(let Oe=0;Oe<ye.length;Oe++){let De=ye[Oe];O?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,ve,Me,De.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,Ne,ve,Me,De.image[de])}}}f(_)&&M(i.TEXTURE_CUBE_MAP),se.__version=q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function pe(C,_,P,k,q,se){let ue=r.convert(P.format,P.colorSpace),K=r.convert(P.type),te=y(P.internalFormat,ue,K,P.normalized,P.colorSpace),me=n.get(_),Te=n.get(P);if(Te.__renderTarget=_,!me.__hasExternalTextures){let fe=Math.max(1,_.width>>se),xe=Math.max(1,_.height>>se);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,se,te,fe,xe,_.depth,0,ue,K,null):t.texImage2D(q,se,te,fe,xe,0,ue,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ze(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,q,Te.__webglTexture,0,it(_)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,q,Te.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,_,P){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let k=_.depthTexture,q=k&&k.isDepthTexture?k.type:null,se=b(_.stencilBuffer,q),ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ze(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(_),se,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(_),se,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,se,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let k=_.textures;for(let q=0;q<k.length;q++){let se=k[q],ue=r.convert(se.format,se.colorSpace),K=r.convert(se.type),te=y(se.internalFormat,ue,K,se.normalized,se.colorSpace);Ze(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(_),te,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(_),te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(C,_,P){let k=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(_.depthTexture);if(q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k){if(q.__webglInit===void 0&&(q.__webglInit=!0,_.depthTexture.addEventListener("dispose",T)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ne(i.TEXTURE_CUBE_MAP,_.depthTexture);let me=r.convert(_.depthTexture.format),Te=r.convert(_.depthTexture.type),fe;_.depthTexture.format===Hn?fe=i.DEPTH_COMPONENT24:_.depthTexture.format===Ni&&(fe=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,_.width,_.height,0,me,Te,null)}}else le(_.depthTexture,0);let se=q.__webglTexture,ue=it(_),K=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,te=_.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Hn)Ze(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,te,K,se,0);else if(_.depthTexture.format===Ni)Ze(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,te,K,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(C){let _=n.get(C),P=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let k=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),k){let q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,k.removeEventListener("dispose",q)};k.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=k}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(P)for(let k=0;k<6;k++)He(_.__webglFramebuffer[k],C,k);else{let k=C.texture.mipmaps;k&&k.length>0?He(_.__webglFramebuffer[0],C,0):He(_.__webglFramebuffer,C,0)}else if(P){_.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[k]),_.__webglDepthbuffer[k]===void 0)_.__webglDepthbuffer[k]=i.createRenderbuffer(),Ee(_.__webglDepthbuffer[k],C,!1);else{let q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}}else{let k=C.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ee(_.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,_,P){let k=n.get(C);_!==void 0&&pe(k.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&ke(C)}function qe(C){let _=C.texture,P=n.get(C),k=n.get(_);C.addEventListener("dispose",g);let q=C.textures,se=C.isWebGLCubeRenderTarget===!0,ue=q.length>1;if(ue||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=_.version,o.memory.textures++),se){P.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer[K]=[];for(let te=0;te<_.mipmaps.length;te++)P.__webglFramebuffer[K][te]=i.createFramebuffer()}else P.__webglFramebuffer[K]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)P.__webglFramebuffer[K]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ue)for(let K=0,te=q.length;K<te;K++){let me=n.get(q[K]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ze(C)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let K=0;K<q.length;K++){let te=q[K];P.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[K]);let me=r.convert(te.format,te.colorSpace),Te=r.convert(te.type),fe=y(te.internalFormat,me,Te,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),xe=it(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,P.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(P.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),ne(i.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps&&_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)pe(P.__webglFramebuffer[K][te],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else pe(P.__webglFramebuffer[K],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);f(_)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let K=0,te=q.length;K<te;K++){let me=q[K],Te=n.get(me),fe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Te.__webglTexture),ne(fe,me),pe(P.__webglFramebuffer,C,me,i.COLOR_ATTACHMENT0+K,fe,0),f(me)&&M(fe)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,k.__webglTexture),ne(K,_),_.mipmaps&&_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)pe(P.__webglFramebuffer[te],C,_,i.COLOR_ATTACHMENT0,K,te);else pe(P.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,K,0);f(_)&&M(K),t.unbindTexture()}C.depthBuffer&&ke(C)}function ze(C){let _=C.textures;for(let P=0,k=_.length;P<k;P++){let q=_[P];if(f(q)){let se=E(C),ue=n.get(q).__webglTexture;t.bindTexture(se,ue),M(se),t.unbindTexture()}}}let Qe=[],ct=[];function nt(C){if(C.samples>0){if(Ze(C)===!1){let _=C.textures,P=C.width,k=C.height,q=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),K=_.length>1;if(K)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let te=C.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let me=0;me<_.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[me]);let Te=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,P,k,0,0,P,k,q,i.NEAREST),l===!0&&(Qe.length=0,ct.length=0,Qe.push(i.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Qe.push(se),ct.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ue.__webglColorRenderbuffer[me]);let Te=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function Ze(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function G(C){let _=o.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function It(C,_){let P=C.colorSpace,k=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||P!==lr&&P!==di&&(st.getTransfer(P)===pt?(k!==bn||q!==an)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",P)),_}function rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=le,this.setTexture2DArray=j,this.setTexture3D=oe,this.setTextureCube=ce,this.rebindTextures=Ve,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bx(i,e){function t(n,s=di){let r,o=st.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return i.BYTE;if(n===vc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===bc)return i.RGB;if(n===bn)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Sa)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Or||n===Br||n===kr||n===zr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===Vr||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ka||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===el||n===Gr||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Jc,f={},M=t.getContextAttributes(),E=null,y=null,b=[],w=[],T=new Le,g=null,A=null,R=new Xt;R.viewport=new Tt;let U=new Xt;U.viewport=new Tt;let B=[R,U],N=new pa,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=b[X];return W===void 0&&(W=new Es,b[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=b[X];return W===void 0&&(W=new Es,b[X]=W),W.getGripSpace()},this.getHand=function(X){let W=b[X];return W===void 0&&(W=new Es,b[X]=W),W.getHandSpace()};function Z(X){let W=w.indexOf(X.inputSource);if(W===-1)return;let ae=b[W];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||o),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",le);for(let X=0;X<b.length;X++){let W=w[X];W!==null&&(w[X]=null,b[X].disconnect(W))}L=null,F=null,m.reset();for(let X in f)delete f[X];if(e.setRenderTarget(E),p=null,u=null,d=null,s=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",le),M.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ae=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Ni:Hn,Ae=M.stencil?ks:Dn);let Ee={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new on(u.textureWidth,u.textureHeight,{format:bn,type:an,depthTexture:new Ci(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new on(p.framebufferWidth,p.framebufferHeight,{format:bn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(X){for(let W=0;W<X.removed.length;W++){let ae=X.removed[W],Ae=w.indexOf(ae);Ae>=0&&(w[Ae]=null,b[Ae].disconnect(ae))}for(let W=0;W<X.added.length;W++){let ae=X.added[W],Ae=w.indexOf(ae);if(Ae===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=w.length){w.push(ae),Ae=Ee;break}else if(w[Ee]===null){w[Ee]=ae,Ae=Ee;break}if(Ae===-1)break}let pe=b[Ae];pe&&pe.connect(ae)}}let j=new z,oe=new z;function ce(X,W,ae){j.setFromMatrixPosition(W.matrixWorld),oe.setFromMatrixPosition(ae.matrixWorld);let Ae=j.distanceTo(oe),pe=W.projectionMatrix.elements,Ee=ae.projectionMatrix.elements,He=pe[14]/(pe[10]-1),ke=pe[14]/(pe[10]+1),Ve=(pe[9]+1)/pe[5],qe=(pe[9]-1)/pe[5],ze=(pe[8]-1)/pe[0],Qe=(Ee[8]+1)/Ee[0],ct=He*ze,nt=He*Qe,it=Ae/(-ze+Qe),Ze=it*-ze;if(W.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ze),X.translateZ(it),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pe[10]===-1)X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let G=He+it,It=ke+it,rt=ct-Ze,C=nt+(Ae-Ze),_=Ve*ke/It*G,P=qe*ke/It*G;X.projectionMatrix.makePerspective(rt,C,_,P,G,It),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function I(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let W=X.near,ae=X.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),N.near=U.near=R.near=W,N.far=U.far=R.far=ae,(L!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,F=N.far),N.layers.mask=X.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ae=X.parent,pe=N.cameras;I(N,Ae);for(let Ee=0;Ee<pe.length;Ee++)I(pe[Ee],Ae);pe.length===2?ce(N,R,U):N.projectionMatrix.copy(R.projectionMatrix),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),D(X,N,Ae)};function D(X,W,ae){ae===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ko*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return f[X]};let Y=null;function ne(X,W){if(h=W.getViewerPose(c||o),x=W,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ae=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let ke=0;ke<ae.length;ke++){let Ve=ae[ke],qe=null;if(p!==null)qe=p.getViewport(Ve);else{let Qe=d.getViewSubImage(u,Ve);qe=Qe.viewport,ke===0&&(e.setRenderTargetTextures(y,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(y))}let ze=B[ke];ze===void 0&&(ze=new Xt,ze.layers.enable(ke),ze.viewport=new Tt,B[ke]=ze),ze.matrix.fromArray(Ve.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ve.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(qe.x,qe.y,qe.width,qe.height),ke===0&&(N.matrix.copy(ze.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(ze)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ke=d.getDepthInformation(ae[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<ae.length;ke++){let Ve=ae[ke].camera;if(Ve){let qe=f[Ve];qe||(qe=new yr,f[Ve]=qe);let ze=d.getCameraImage(Ve);qe.sourceTexture=ze}}}}for(let ae=0;ae<b.length;ae++){let Ae=w[ae],pe=b[ae];Ae!==null&&pe!==void 0&&pe.update(Ae,W,c||o)}Y&&Y(X,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let he=new pd;he.setAnimationLoop(ne),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},Ax=new ht,yd=new We;yd.set(-1,0,0,0,1,0,0,0,1);function Ex(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ec(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,E,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),E=M.envMap,y=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let w=b.program;n.uniformBlockBinding(y,w)}function c(y,b){let w=s[y.id];w===void 0&&(m(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",M));let T=b.program;n.updateUBOMapping(y,T);let g=e.render.frame;r[y.id]!==g&&(u(y),r[y.id]=g)}function h(y){let b=d();y.__bindingPointIndex=b;let w=i.createBuffer(),T=y.__size,g=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,w),w}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],w=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let g=0,A=w.length;g<A;g++){let R=w[g];if(Array.isArray(R))for(let U=0,B=R.length;U<B;U++)p(R[U],g,U,T);else p(R,g,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,w,T){if(v(y,b,w,T)===!0){let g=y.__offset,A=y.value;if(Array.isArray(A)){let R=0;for(let U=0;U<A.length;U++){let B=A[U],N=f(B);x(B,y.__data,R),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,y.__data)}}function x(y,b,w){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,w)}function v(y,b,w,T){let g=y.value,A=b+"_"+w;if(T[A]===void 0)return typeof g=="number"||typeof g=="boolean"?T[A]=g:ArrayBuffer.isView(g)?T[A]=g.slice():T[A]=g.clone(),!0;{let R=T[A];if(typeof g=="number"||typeof g=="boolean"){if(R!==g)return T[A]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(R.equals(g)===!1)return R.copy(g),!0}}return!1}function m(y){let b=y.uniforms,w=0,T=16;for(let A=0,R=b.length;A<R;A++){let U=Array.isArray(b[A])?b[A]:[b[A]];for(let B=0,N=U.length;B<N;B++){let L=U[B],F=Array.isArray(L.value)?L.value:[L.value];for(let Z=0,Q=F.length;Z<Q;Z++){let le=F[Z],j=f(le),oe=w%T,ce=oe%j.boundary,I=oe+ce;w+=ce,I!==0&&T-I<j.storage&&(w+=T-I),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=j.storage}}}let g=w%T;return g>0&&(w+=T-g),y.__size=w,y.__cache={},this}function f(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),b}function M(y){let b=y.target;b.removeEventListener("dispose",M);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function E(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:E}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function Ix(){return Jn===null&&(Jn=new ci(Rx,16,16,Ui,Nn),Jn.name="DFG_LUT",Jn.minFilter=Ct,Jn.magFilter=Ct,Jn.wrapS=Gn,Jn.wrapT=Gn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var cl=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=an}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=p,m=new Set([Ta,wa,ba]),f=new Set([an,Dn,Bs,ks,ya,Ma]),M=new Uint32Array(4),E=new Int32Array(4),y=new z,b=null,w=null,T=[],g=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,N=null,L=null,F=null;this._outputColorSpace=Kt;let Z=0,Q=0,le=null,j=-1,oe=null,ce=new Tt,I=new Tt,D=null,Y=new Fe(0),ne=0,he=t.width,X=t.height,W=1,ae=null,Ae=null,pe=new Tt(0,0,he,X),Ee=new Tt(0,0,he,X),He=!1,ke=new Rs,Ve=!1,qe=!1,ze=new ht,Qe=new z,ct=new Tt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Ze(){return le===null?W:1}let G=n;function It(S,H){return t.getContext(S,H)}let rt,C,_,P,k,q,se,ue,K,te,me,Te,fe,xe,ve,Me,Ne,O,ge,ie,_e,ye,de;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",An,!1),G===null){let H="webgl2";if(G=It(H,S),G===null)throw It(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(S){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Ge("WebGLRenderer: "+S.message),S}function Oe(){rt=new O0(G),rt.init(),_e=new bx(G,rt),C=new E0(G,rt,e,_e),_=new Mx(G,rt),C.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),N=G.createFramebuffer(),L=G.createFramebuffer(),F=G.createFramebuffer(),P=new z0(G),k=new ax,q=new Sx(G,rt,_,k,C,_e,P),se=new F0(R),ue=new Gf(G),ye=new T0(G,ue),K=new B0(G,ue,P,ye),te=new G0(G,K,ue,ye,P),O=new V0(G,C,q),ve=new C0(k),me=new ox(R,se,rt,C,ye,ve),Te=new Ex(R,k),fe=new cx,xe=new mx(rt),Ne=new w0(R,se,_,te,x,l),Me=new yx(R,te,C),de=new Cx(G,P,C,_),ge=new A0(G,rt,P),ie=new k0(G,rt,P),P.programs=me.programs,R.capabilities=C,R.extensions=rt,R.properties=k,R.renderLists=fe,R.shadowMap=Me,R.state=_,R.info=P}v!==an&&(A=new W0(v,t.width,t.height,a,s,r));let De=new $c(R,G);this.xr=De,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(he,X,!1))},this.getSize=function(S){return S.set(he,X)},this.setSize=function(S,H,ee=!0){if(De.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}he=S,X=H,t.width=Math.floor(S*W),t.height=Math.floor(H*W),ee===!0&&(t.style.width=S+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(he*W,X*W).floor()},this.setDrawingBufferSize=function(S,H,ee){he=S,X=H,W=ee,t.width=Math.floor(S*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,S,H)},this.setEffects=function(S){if(v===an){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let H=0;H<S.length;H++)if(S[H].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ce)},this.getViewport=function(S){return S.copy(pe)},this.setViewport=function(S,H,ee,J){S.isVector4?pe.set(S.x,S.y,S.z,S.w):pe.set(S,H,ee,J),_.viewport(ce.copy(pe).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Ee)},this.setScissor=function(S,H,ee,J){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,H,ee,J),_.scissor(I.copy(Ee).multiplyScalar(W).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(S){_.setScissorTest(He=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){Ae=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,H=!0,ee=!0){let J=0;if(S){let $=!1;if(le!==null){let we=le.texture.format;$=m.has(we)}if($){let we=le.texture.type,Re=f.has(we),be=Ne.getClearColor(),Ie=Ne.getClearAlpha(),Ue=be.r,Je=be.g,et=be.b;Re?(M[0]=Ue,M[1]=Je,M[2]=et,M[3]=Ie,G.clearBufferuiv(G.COLOR,0,M)):(E[0]=Ue,E[1]=Je,E[2]=et,E[3]=Ie,G.clearBufferiv(G.COLOR,0,E))}else J|=G.COLOR_BUFFER_BIT}H&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Ne.dispose(),fe.dispose(),xe.dispose(),k.dispose(),se.dispose(),te.dispose(),ye.dispose(),de.dispose(),me.dispose(),De.dispose(),De.removeEventListener("sessionstart",lh),De.removeEventListener("sessionend",ch),Vi.stop()};function _t(S){S.preventDefault(),Tc("WebGLRenderer: Context Lost."),U=!0}function dt(){Tc("WebGLRenderer: Context Restored."),U=!1;let S=P.autoReset,H=Me.enabled,ee=Me.autoUpdate,J=Me.needsUpdate,$=Me.type;Oe(),P.autoReset=S,Me.enabled=H,Me.autoUpdate=ee,Me.needsUpdate=J,Me.type=$}function An(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Bn(S){let H=S.target;H.removeEventListener("dispose",Bn),Gd(H)}function Gd(S){Hd(S),k.remove(S)}function Hd(S){let H=k.get(S).programs;H!==void 0&&(H.forEach(function(ee){me.releaseProgram(ee)}),S.isShaderMaterial&&me.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,ee,J,$,we){H===null&&(H=nt);let Re=$.isMesh&&$.matrixWorld.determinantAffine()<0,be=qd(S,H,ee,J,$);_.setMaterial(J,Re);let Ie=ee.index,Ue=1;if(J.wireframe===!0){if(Ie=K.getWireframeAttribute(ee),Ie===void 0)return;Ue=2}let Je=ee.drawRange,et=ee.attributes.position,Pe=Je.start*Ue,ft=(Je.start+Je.count)*Ue;we!==null&&(Pe=Math.max(Pe,we.start*Ue),ft=Math.min(ft,(we.start+we.count)*Ue)),Ie!==null?(Pe=Math.max(Pe,0),ft=Math.min(ft,Ie.count)):et!=null&&(Pe=Math.max(Pe,0),ft=Math.min(ft,et.count));let Pt=ft-Pe;if(Pt<0||Pt===1/0)return;ye.setup($,J,be,ee,Ie);let St,gt=ge;if(Ie!==null&&(St=ue.get(Ie),gt=ie,gt.setIndex(St)),$.isMesh)J.wireframe===!0?(_.setLineWidth(J.wireframeLinewidth*Ze()),gt.setMode(G.LINES)):gt.setMode(G.TRIANGLES);else if($.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),_.setLineWidth(Gt*Ze()),$.isLineSegments?gt.setMode(G.LINES):$.isLineLoop?gt.setMode(G.LINE_LOOP):gt.setMode(G.LINE_STRIP)}else $.isPoints?gt.setMode(G.POINTS):$.isSprite&&gt.setMode(G.TRIANGLES);if($.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,Ce=$._multiDrawCounts,$t=$._multiDrawCount,ot=Ie?ue.get(Ie).bytesPerElement:1,yn=k.get(J).currentProgram.getUniforms();for(let kn=0;kn<$t;kn++)yn.setValue(G,"_gl_DrawID",kn),gt.render(Gt[kn]/ot,Ce[kn])}else if($.isInstancedMesh)gt.renderInstances(Pe,Pt,$.count);else if(ee.isInstancedBufferGeometry){let Gt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ce=Math.min(ee.instanceCount,Gt);gt.renderInstances(Pe,Pt,Ce)}else gt.render(Pe,Pt)};function ah(S,H,ee,J){B!==null&&S.isNodeMaterial&&B.setObject(J,S),Ve===!0&&ve.setState(S,ee,!1),S.transparent===!0&&S.side===Yt&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,to(S,H,J),S.side=Li,S.needsUpdate=!0,to(S,H,J),S.side=Yt):to(S,H,J)}this.compile=function(S,H,ee=null){ee===null&&(ee=S),B!==null&&B.renderStart(S,H,ee),w=xe.get(ee),w.init(H),g.push(w),ee.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),S!==ee&&S.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),qe=this.localClippingEnabled,Ve=ve.init(this.clippingPlanes,qe),Ve===!0&&ve.setGlobalState(this.clippingPlanes,H),B!==null&&Me.render(w.state.shadowsArray,ee,H);let J=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){let be=we[Re];ah(be,ee,H,$),J.add(be)}else ah(we,ee,H,$),J.add(we)}),w=g.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(S,H,ee=null){let J=this.compile(S,H,ee);return new Promise($=>{function we(){if(J.forEach(function(Re){let Ie=k.get(Re).currentProgram;(Ie===void 0||Ie.isReady())&&J.delete(Re)}),J.size===0){$(S);return}setTimeout(we,10)}rt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let _l=null;function Wd(S){_l&&_l(S)}function lh(){Vi.stop()}function ch(){Vi.start()}let Vi=new pd;Vi.setAnimationLoop(Wd),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(S){_l=S,De.setAnimationLoop(S),S===null?Vi.stop():Vi.start()},De.addEventListener("sessionstart",lh),De.addEventListener("sessionend",ch),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(S,H);let ee=De.enabled===!0&&De.isPresenting===!0,J=A!==null&&(le===null||ee)&&A.begin(R,le);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(H),H=De.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,H,le),w=xe.get(S,g.length),w.init(H),w.state.textureUnits=q.getTextureUnits(),g.push(w),ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ke.setFromProjectionMatrix(ze,In,H.reversedDepth),qe=this.localClippingEnabled,Ve=ve.init(this.clippingPlanes,qe),b=fe.get(S,T.length),b.init(),T.push(b),De.enabled===!0&&De.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&vl(Re,H,-1/0,R.sortObjects)}vl(S,H,0,R.sortObjects),b.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(ae,Ae),it=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,it&&Ne.addToRenderList(b,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ve.beginShadows();let $=w.state.shadowsArray;if(Me.render($,S,H),Ve===!0&&ve.endShadows(),(J&&A.hasRenderPass())===!1){let Re=b.opaque,be=b.transmissive;if(w.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(be.length>0)for(let Ue=0,Je=Ie.length;Ue<Je;Ue++){let et=Ie[Ue];uh(Re,be,S,et)}it&&Ne.render(S);for(let Ue=0,Je=Ie.length;Ue<Je;Ue++){let et=Ie[Ue];hh(b,S,et,et.viewport)}}else be.length>0&&uh(Re,be,S,H),it&&Ne.render(S),hh(b,S,H)}le!==null&&Q===0&&(q.updateMultisampleRenderTarget(le),q.updateRenderTargetMipmap(le)),J&&A.end(R),S.isScene===!0&&S.onAfterRender(R,S,H),ye.resetDefaultState(),j=-1,oe=null,g.pop(),g.length>0?(w=g[g.length-1],q.setTextureUnits(w.state.textureUnits),Ve===!0&&ve.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,B!==null&&B.renderEnd()};function vl(S,H,ee,J){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)ee=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLightProbeGrid)w.pushLightProbeGrid(S);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(ke)){J&&ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ze);let Re=te.update(S),be=S.material;be.visible&&b.push(S,Re,be,ee,ct.z,null,H)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(ke))){let Re=te.update(S),be=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ct.copy(S.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ct.copy(Re.boundingSphere.center)),ct.applyMatrix4(S.matrixWorld).applyMatrix4(ze)),Array.isArray(be)){let Ie=Re.groups;for(let Ue=0,Je=Ie.length;Ue<Je;Ue++){let et=Ie[Ue],Pe=be[et.materialIndex];Pe&&Pe.visible&&b.push(S,Re,Pe,ee,ct.z,et,H)}}else be.visible&&b.push(S,Re,be,ee,ct.z,null,H)}}let we=S.children;for(let Re=0,be=we.length;Re<be;Re++)vl(we[Re],H,ee,J)}function hh(S,H,ee,J){let{opaque:$,transmissive:we,transparent:Re}=S;w.setupLightsView(ee),Ve===!0&&ve.setGlobalState(R.clippingPlanes,ee),J&&_.viewport(ce.copy(J)),$.length>0&&eo($,H,ee),we.length>0&&eo(we,H,ee),Re.length>0&&eo(Re,H,ee),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function uh(S,H,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let Pe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new on(1,1,{generateMipmaps:!0,type:Pe?Nn:an,minFilter:Zn,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let we=w.state.transmissionRenderTarget[J.id],Re=J.viewport||ce;we.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(Y),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),it&&Ne.render(ee);let Je=R.toneMapping;R.toneMapping=Ln;let et=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),Ve===!0&&ve.setGlobalState(R.clippingPlanes,J),eo(S,ee,J),q.updateMultisampleRenderTarget(we),q.updateRenderTargetMipmap(we),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ft=0,Pt=H.length;ft<Pt;ft++){let St=H[ft],{object:gt,geometry:Gt,material:Ce,group:$t}=St;if(Ce.side===Yt&&gt.layers.test(J.layers)){let ot=Ce.side;Ce.side=en,Ce.needsUpdate=!0,dh(gt,ee,J,Gt,Ce,$t),Ce.side=ot,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(q.updateMultisampleRenderTarget(we),q.updateRenderTargetMipmap(we))}R.setRenderTarget(be,Ie,Ue),R.setClearColor(Y,ne),et!==void 0&&(J.viewport=et),R.toneMapping=Je}function eo(S,H,ee){let J=H.isScene===!0?H.overrideMaterial:null;for(let $=0,we=S.length;$<we;$++){let Re=S[$],{object:be,geometry:Ie,group:Ue}=Re,Je=Re.material;Je.allowOverride===!0&&J!==null&&(Je=J),be.layers.test(ee.layers)&&dh(be,H,ee,Ie,Je,Ue)}}function dh(S,H,ee,J,$,we){B!==null&&$.isNodeMaterial&&B.setObject(S,$),S.onBeforeRender(R,H,ee,J,$,we),S.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(R,H,ee,J,S,we),$.transparent===!0&&$.side===Yt&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,R.renderBufferDirect(ee,H,J,$,S,we),$.side=Li,$.needsUpdate=!0,R.renderBufferDirect(ee,H,J,$,S,we),$.side=Yt):R.renderBufferDirect(ee,H,J,$,S,we),S.onAfterRender(R,H,ee,J,$,we)}function to(S,H,ee){H.isScene!==!0&&(H=nt);let J=k.get(S),$=w.state.lights,we=w.state.shadowsArray,Re=$.state.version,be=me.getParameters(S,$.state,we,H,ee,w.state.lightProbeGridArray),Ie=me.getProgramCacheKey(be),Ue=J.programs;J.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;let Je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;J.envMap=se.get(S.envMap||J.environment,Je),J.envMapRotation=J.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",Bn),Ue=new Map,J.programs=Ue);let et=Ue.get(Ie);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===Re)return ph(S,be),et}else be.uniforms=me.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,ee,be),S.onBeforeCompile(be,R),et=me.acquireProgram(be,Ie),Ue.set(Ie,et),J.uniforms=be.uniforms;let Pe=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=ve.uniform),ph(S,be),J.needsLights=Zd(S),J.lightsStateVersion=Re,J.needsLights&&(Pe.ambientLightColor.value=$.state.ambient,Pe.lightProbe.value=$.state.probe,Pe.sunLights.value=$.state.sun,Pe.sunLightShadows.value=$.state.sunShadow,Pe.directionalLights.value=$.state.directional,Pe.directionalLightShadows.value=$.state.directionalShadow,Pe.spotLights.value=$.state.spot,Pe.spotLightShadows.value=$.state.spotShadow,Pe.rectAreaLights.value=$.state.rectArea,Pe.ltc_1.value=$.state.rectAreaLTC1,Pe.ltc_2.value=$.state.rectAreaLTC2,Pe.pointLights.value=$.state.point,Pe.pointLightShadows.value=$.state.pointShadow,Pe.hemisphereLights.value=$.state.hemi,Pe.sunShadowMatrix.value=$.state.sunShadowMatrix,Pe.sunShadowCascade.value=$.state.sunShadowCascade,Pe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Pe.spotLightMatrix.value=$.state.spotLightMatrix,Pe.spotLightMap.value=$.state.spotLightMap,Pe.pointShadowMatrix.value=$.state.pointShadowMatrix),J.lightProbeGrid=w.state.lightProbeGridArray.length>0,J.currentProgram=et,J.uniformsList=null,et}function fh(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=Gs.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function ph(S,H){let ee=k.get(S);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Xd(S,H){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let ee=0,J=S.length;ee<J;ee++){let $=S[ee];if($.texture!==null&&$.boundingBox.containsPoint(y))return $}return null}function qd(S,H,ee,J,$){H.isScene!==!0&&(H=nt),q.resetTextureUnits();let we=H.fog,Re=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,be=le===null?R.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:st.workingColorSpace,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ue=se.get(J.envMap||Re,Ie),Je=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,et=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Pe=!!ee.morphAttributes.position,ft=!!ee.morphAttributes.normal,Pt=!!ee.morphAttributes.color,St=Ln;J.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(St=R.toneMapping);let gt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Gt=gt!==void 0?gt.length:0,Ce=k.get(J),$t=w.state.lights;if(Ve===!0&&(qe===!0||S!==oe)){let vt=S===oe&&J.id===j;ve.setState(J,S,vt)}let ot=!1;J.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==$t.state.version||Ce.outputColorSpace!==be||$.isBatchedMesh&&Ce.batching===!1||!$.isBatchedMesh&&Ce.batching===!0||$.isBatchedMesh&&Ce.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ce.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ce.instancing===!1||!$.isInstancedMesh&&Ce.instancing===!0||$.isSkinnedMesh&&Ce.skinning===!1||!$.isSkinnedMesh&&Ce.skinning===!0||$.isInstancedMesh&&Ce.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ce.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ce.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ce.instancingMorph===!1&&$.morphTexture!==null||Ce.envMap!==Ue||J.fog===!0&&Ce.fog!==we||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ve.numPlanes||Ce.numIntersection!==ve.numIntersection)||Ce.vertexAlphas!==Je||Ce.vertexTangents!==et||Ce.morphTargets!==Pe||Ce.morphNormals!==ft||Ce.morphColors!==Pt||Ce.toneMapping!==St||Ce.morphTargetsCount!==Gt||!!Ce.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ot=!0):(ot=!0,Ce.__version=J.version);let yn=Ce.currentProgram;ot===!0&&(yn=to(J,H,$),B&&J.isNodeMaterial&&B.onUpdateProgram(J,yn,Ce));let kn=!1,_i=!1,ts=!1,mt=yn.getUniforms(),Et=Ce.uniforms;if(_.useProgram(yn.program)&&(kn=!0,_i=!0,ts=!0),J.id!==j&&(j=J.id,_i=!0),Ce.needsLights){let vt=Xd(w.state.lightProbeGridArray,$);Ce.lightProbeGrid!==vt&&(Ce.lightProbeGrid=vt,_i=!0)}if(kn||oe!==S){_.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(G,"projectionMatrix",S.projectionMatrix),mt.setValue(G,"viewMatrix",S.matrixWorldInverse);let yi=mt.map.cameraPosition;yi!==void 0&&yi.setValue(G,Qe.setFromMatrixPosition(S.matrixWorld)),C.logarithmicDepthBuffer&&mt.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&mt.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),oe!==S&&(oe=S,_i=!0,ts=!0)}if(Ce.needsLights&&($t.state.sunShadowMap.length>0&&mt.setValue(G,"sunShadowMap",$t.state.sunShadowMap,q),$t.state.directionalShadowMap.length>0&&mt.setValue(G,"directionalShadowMap",$t.state.directionalShadowMap,q),$t.state.spotShadowMap.length>0&&mt.setValue(G,"spotShadowMap",$t.state.spotShadowMap,q),$t.state.pointShadowMap.length>0&&mt.setValue(G,"pointShadowMap",$t.state.pointShadowMap,q)),$.isSkinnedMesh){mt.setOptional(G,$,"bindMatrix"),mt.setOptional(G,$,"bindMatrixInverse");let vt=$.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),mt.setValue(G,"boneTexture",vt.boneTexture,q))}$.isBatchedMesh&&(mt.setOptional(G,$,"batchingTexture"),mt.setValue(G,"batchingTexture",$._matricesTexture,q),mt.setOptional(G,$,"batchingIdTexture"),mt.setValue(G,"batchingIdTexture",$._indirectTexture,q),mt.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&mt.setValue(G,"batchingColorTexture",$._colorsTexture,q));let vi=ee.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&O.update($,ee,yn),(_i||Ce.receiveShadow!==$.receiveShadow)&&(Ce.receiveShadow=$.receiveShadow,mt.setValue(G,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(Et.envMapIntensity.value=H.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=Ix()),_i){if(mt.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Yd(Et,ts),we&&J.fog===!0&&Te.refreshFogUniforms(Et,we),Te.refreshMaterialUniforms(Et,J,W,X,w.state.transmissionRenderTarget[S.id]),Ce.needsLights&&Ce.lightProbeGrid){let vt=Ce.lightProbeGrid;Et.probesSH.value=vt.texture,Et.probesMin.value.copy(vt.boundingBox.min),Et.probesMax.value.copy(vt.boundingBox.max),Et.probesResolution.value.copy(vt.resolution)}Gs.upload(G,fh(Ce),Et,q)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Gs.upload(G,fh(Ce),Et,q),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&mt.setValue(G,"center",$.center),mt.setValue(G,"modelViewMatrix",$.modelViewMatrix),mt.setValue(G,"normalMatrix",$.normalMatrix),mt.setValue(G,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let vt=J.uniformsGroups;for(let yi=0,ns=vt.length;yi<ns;yi++){let gh=vt[yi];de.update(gh,yn),de.bind(gh,yn)}}return yn}function Yd(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.sunLights.needsUpdate=H,S.sunLightShadows.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function Zd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(S,H,ee){let J=k.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),k.get(S.texture).__webglTexture=H,k.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,H){let ee=k.get(S);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,ee=0){le=S,Z=H,Q=ee;let J=null,$=!1,we=!1;if(S){let be=k.get(S);if(be.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),ce.copy(S.viewport),I.copy(S.scissor),D=S.scissorTest,_.viewport(ce),_.scissor(I),_.setScissorTest(D),j=-1;return}else if(be.__webglFramebuffer===void 0)q.setupRenderTarget(S);else if(be.__hasExternalTextures)q.rebindTextures(S,k.get(S.texture).__webglTexture,k.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Je=S.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&k.has(Je)&&(S.width!==Je.image.width||S.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(S)}}let Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let Ue=k.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ue[H])?J=Ue[H][ee]:J=Ue[H],$=!0):S.samples>0&&q.useMultisampledRTT(S)===!1?J=k.get(S).__webglMultisampledFramebuffer:Array.isArray(Ue)?J=Ue[ee]:J=Ue,ce.copy(S.viewport),I.copy(S.scissor),D=S.scissorTest}else ce.copy(pe).multiplyScalar(W).floor(),I.copy(Ee).multiplyScalar(W).floor(),D=He;if(ee!==0&&(J=N),_.bindFramebuffer(G.FRAMEBUFFER,J)&&_.drawBuffers(S,J),_.viewport(ce),_.scissor(I),_.setScissorTest(D),$){let be=k.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,ee)}else if(we){let be=H;for(let Ie=0;Ie<S.textures.length;Ie++){let Ue=k.get(S.textures[Ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ie,Ue.__webglTexture,ee,be)}}else if(S!==null&&ee!==0){let be=k.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,ee)}j=-1};function mh(S){let H=k.get(S);return(H.__readFormat!==S.format||H.__readType!==S.type)&&(H.__readFormat=S.format,H.__readType=S.type,H.__formatReadable=C.textureFormatReadable(S.format),H.__typeReadable=C.textureTypeReadable(S.type)),H}this.readRenderTargetPixels=function(S,H,ee,J,$,we,Re,be=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=k.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){_.bindFramebuffer(G.FRAMEBUFFER,Ie);try{let Ue=S.textures[be],Je=Ue.format,et=Ue.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Pe=mh(Ue);if(Pe.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-J&&ee>=0&&ee<=S.height-$&&G.readPixels(H,ee,J,$,_e.convert(Je),_e.convert(et),we)}finally{let Ue=le!==null?k.get(le).__webglFramebuffer:null;_.bindFramebuffer(G.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,H,ee,J,$,we,Re,be=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=k.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie)if(H>=0&&H<=S.width-J&&ee>=0&&ee<=S.height-$){_.bindFramebuffer(G.FRAMEBUFFER,Ie);let Ue=S.textures[be],Je=Ue.format,et=Ue.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Pe=mh(Ue);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ft),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(H,ee,J,$,_e.convert(Je),_e.convert(et),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Pt=le!==null?k.get(le).__webglFramebuffer:null;_.bindFramebuffer(G.FRAMEBUFFER,Pt);let St=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Vu(G,St,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ft),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ft),G.deleteSync(St),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,H=null,ee=0){let J=Math.pow(2,-ee),$=Math.floor(S.image.width*J),we=Math.floor(S.image.height*J),Re=H!==null?H.x:0,be=H!==null?H.y:0;q.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,ee,0,0,Re,be,$,we),_.unbindTexture()},this.copyTextureToTexture=function(S,H,ee=null,J=null,$=0,we=0){let Re,be,Ie,Ue,Je,et,Pe,ft,Pt,St=S.isCompressedTexture?S.mipmaps[we]:S.image;if(ee!==null)Re=ee.max.x-ee.min.x,be=ee.max.y-ee.min.y,Ie=ee.isBox3?ee.max.z-ee.min.z:1,Ue=ee.min.x,Je=ee.min.y,et=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-$);Re=Math.floor(St.width*Et),be=Math.floor(St.height*Et),S.isDataArrayTexture?Ie=St.depth:S.isData3DTexture?Ie=Math.floor(St.depth*Et):Ie=1,Ue=0,Je=0,et=0}J!==null?(Pe=J.x,ft=J.y,Pt=J.z):(Pe=0,ft=0,Pt=0);let gt=_e.convert(H.format),Gt=_e.convert(H.type),Ce;H.isData3DTexture?(q.setTexture3D(H,0),Ce=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(q.setTexture2DArray(H,0),Ce=G.TEXTURE_2D_ARRAY):(q.setTexture2D(H,0),Ce=G.TEXTURE_2D),_.activeTexture(G.TEXTURE0),_.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),_.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let $t=_.getParameter(G.UNPACK_ROW_LENGTH),ot=_.getParameter(G.UNPACK_IMAGE_HEIGHT),yn=_.getParameter(G.UNPACK_SKIP_PIXELS),kn=_.getParameter(G.UNPACK_SKIP_ROWS),_i=_.getParameter(G.UNPACK_SKIP_IMAGES);_.pixelStorei(G.UNPACK_ROW_LENGTH,St.width),_.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St.height),_.pixelStorei(G.UNPACK_SKIP_PIXELS,Ue),_.pixelStorei(G.UNPACK_SKIP_ROWS,Je),_.pixelStorei(G.UNPACK_SKIP_IMAGES,et);let ts=S.isDataArrayTexture||S.isData3DTexture,mt=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let Et=k.get(S),vi=k.get(H),vt=k.get(Et.__renderTarget),yi=k.get(vi.__renderTarget);_.bindFramebuffer(G.READ_FRAMEBUFFER,vt.__webglFramebuffer),_.bindFramebuffer(G.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let ns=0;ns<Ie;ns++)ts&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,k.get(S).__webglTexture,$,et+ns),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,k.get(H).__webglTexture,we,Pt+ns)),G.blitFramebuffer(Ue,Je,Re,be,Pe,ft,Re,be,G.DEPTH_BUFFER_BIT,G.NEAREST);_.bindFramebuffer(G.READ_FRAMEBUFFER,null),_.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||k.has(S)){let Et=k.get(S),vi=k.get(H);_.bindFramebuffer(G.READ_FRAMEBUFFER,L),_.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let vt=0;vt<Ie;vt++)ts?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Et.__webglTexture,$,et+vt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Et.__webglTexture,$),mt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,vi.__webglTexture,we,Pt+vt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vi.__webglTexture,we),$!==0?G.blitFramebuffer(Ue,Je,Re,be,Pe,ft,Re,be,G.COLOR_BUFFER_BIT,G.NEAREST):mt?G.copyTexSubImage3D(Ce,we,Pe,ft,Pt+vt,Ue,Je,Re,be):G.copyTexSubImage2D(Ce,we,Pe,ft,Ue,Je,Re,be);_.bindFramebuffer(G.READ_FRAMEBUFFER,null),_.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else mt?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Ce,we,Pe,ft,Pt,Re,be,Ie,gt,Gt,St.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ce,we,Pe,ft,Pt,Re,be,Ie,gt,St.data):G.texSubImage3D(Ce,we,Pe,ft,Pt,Re,be,Ie,gt,Gt,St):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Pe,ft,Re,be,gt,Gt,St.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Pe,ft,St.width,St.height,gt,St.data):G.texSubImage2D(G.TEXTURE_2D,we,Pe,ft,Re,be,gt,Gt,St);_.pixelStorei(G.UNPACK_ROW_LENGTH,$t),_.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ot),_.pixelStorei(G.UNPACK_SKIP_PIXELS,yn),_.pixelStorei(G.UNPACK_SKIP_ROWS,kn),_.pixelStorei(G.UNPACK_SKIP_IMAGES,_i),we===0&&H.generateMipmaps&&G.generateMipmap(Ce),_.unbindTexture()},this.initRenderTarget=function(S){k.get(S).__webglFramebuffer===void 0&&q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?q.setTextureCube(S,0):S.isData3DTexture?q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?q.setTexture2DArray(S,0):q.setTexture2D(S,0),_.unbindTexture()},this.resetState=function(){Z=0,Q=0,le=null,_.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Md(i){let e=new qt;e.visible=!1,i.add(e);let t={main:[[-11,-88],[-11,-40],[-11,54]],1:[[-11,54],[-45,54],[-45,45]],3:[[-11,54],[23,54],[23,46]],4:[[-11,-40],[-34,-40],[-34,-56]]},n={value:0},s=Object.entries(t).map(([r,o])=>{let a=o.map(([u,p])=>new z(u,6.48,p)),l=new Ar;for(let u=1;u<a.length;u++)l.add(new Ls(a[u-1],a[u]));let c=new Ut({uniforms:{moving:n,tint:{value:new Fe},distanceScale:{value:l.getLength()},flowing:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coord;uniform float moving,distanceScale,flowing;uniform vec3 tint;
     void main(){
       float phase=fract((coord.x*distanceScale-moving*8.)/10.);
       float pulse=flowing*smoothstep(0.48,0.84,phase)*(1.-smoothstep(0.84,1.,phase));
       gl_FragColor=vec4(mix(tint,vec3(.93,1.,1.),pulse*.85),.88);
       #include <colorspace_fragment>
     }`}),h=new at(new Yi(l,120,.62,8,!1),c);h.renderOrder=12,e.add(h);let d=new at(new Cr(1.4,2.36,32),new Nt({transparent:!0,depthTest:!1,depthWrite:!1,side:Yt}));return d.rotation.x=-Math.PI/2,d.position.copy(r==="main"?a[0]:a.at(-1)),d.renderOrder=13,e.add(d),{slot:Number(r),material:c,ring:d}});return{set(r){if(e.visible=!!r,!!r)for(let{slot:o,material:a,ring:l}of s){let c=o===r.slot,h=r.fixed?7469242:c?16757841:3526399;a.uniforms.tint.value.set(h),a.uniforms.flowing.value=c&&r.closed?0:1,l.material.color.set(h),l.scale.setScalar(c?1.46:1)}},tick(r){n.value=r}}}function Ws(i,e,t,n,s,r,o,a,l="#fff7dd",c=!1){let h=document.createElement("canvas");h.width=768,h.height=Math.round(768*r/s);let d=h.getContext("2d"),u=h.height;if(d.fillStyle=a,d.fillRect(0,0,768,u),d.strokeStyle=l,d.fillStyle=l,o==="bolt"){d.scale(7.68,u/100),d.beginPath();for(let[v,m]of[[54,9],[23,57],[45,57],[39,91],[78,39],[54,39],[68,9]])d.lineTo(v,m);d.closePath(),d.fill()}else if(o==="clock"){d.translate(384,384),d.lineWidth=35,d.beginPath(),d.arc(0,0,356,0,Math.PI*2),d.stroke();for(let v=0;v<12;v++)d.fillRect(-10,-310,20,v%3?40:80),d.rotate(Math.PI/6);d.lineWidth=38,d.lineCap="round",d.beginPath(),d.moveTo(-155,-92),d.lineTo(0,0),d.lineTo(225,-130),d.stroke()}else d.textAlign="center",d.textBaseline="middle",o.split("|").forEach((m,f)=>{d.font="700 "+Math.floor(u*(f===0?.45:.4))+"px "+(f?"DM":"Arabic")+",sans-serif",d.fillText(m,384,u*(f===0?.29:.78),700)});let p=new vr(h);p.colorSpace=Kt,p.anisotropy=4;let x=new at(new ui(s,r),new Nt({map:p}));c&&(x.rotation.x=-Math.PI/2),x.position.set(e,t,n),i.add(x)}function Kc(i,e,t){let o=(a,l,c,h,d,u,p)=>i.put("box",e+a,6.13+l,t+c,h,d,u,p);o(0,.56,0,10.9,.43,2.36,1516593),o(0,1.08,0,11.12,1.16,2.52,16758037),o(0,2.1,0,11.07,1.21,2.5,1516593),o(0,2.87,0,11.12,.4,2.52,16758037),o(0,3.1,0,10.85,.14,2.3,16763709),o(1,3.24,0,3.5,.24,1.64,16773824);for(let a=0;a<6;a++)o(.1+a*.33,3.375,0,.14,.04,1.24,9471862);for(let a of[-1,1]){for(let l=0;l<8;l++){let c=-4.74+l*1.36;o(c,2.11,1.257*a,1.21,.93,.036,2114136),o(c,2.44,1.281*a,1.19,.16,.029,5535626),o(c+.66,2.12,1.273*a,.075,1.26,.048,16758037)}for(let l of[.78,1.41])o(0,l,a*1.27,11,.105,.045,1516593);o(0,1.09,a*1.27,3.8,.19,.048,1516593),o(-5.56,2.08,0,.067,1.42,2.3,2114136),o(-5.58,2.91,0,.05,.37,1.76,1516593),o(-5.61,2.78,a*1.32,.47,.08,.56,1516593),o(-5.85,2.51,a*1.54,.16,.49,.19,1516593),o(5.58,1.09,a*.87,.05,.42,.3,14497056),o(-5.58,.87,.89*a,.09,.33,.51,16774863),o(-5.57,1.15,0,.06,.53,1.13,1516593),o(a*5.52,.49,0,.19,.22,2.43,1516593);for(let l of[-3.37,3.43])for(let[c,h,d]of[[1.17,1.06,1645859],[1.32,.6,14145487],[1.37,.28,1516593]])i.put("round",e+l,6.66,t+a*c,h,c===1.17?.29:.1,h,d,0,0,Math.PI/2)}o(-4.76,1.51,-1.29,1.07,2.22,.05,1516593);for(let a of[-5,-4.51])o(a,1.7,-1.33,.39,1.65,.04,2114136)}function Sd(i){let e=(...r)=>i.put("box",...r);for(let r of[-58,-32]){e(r,9.66,31,10,6.87,17,16773841);for(let o of[-1,1]){for(let l of[8.2,11.53]){e(r+o*5.02,l,31,.18,2.17,16,2510948),e(r,l,31+o*8.53,9.2,2.17,.18,2510948);for(let c=-4;c<=4;c++)e(r+o*5.17,l,31+c*1.92,.33,2.62,.14,16773841);for(let c=-2;c<=2;c++)e(r+c*2.2,l,31+o*8.69,.17,2.72,.35,16773841)}e(r+o*5.22,9.71,31,.75,.64,17.6,1144694),e(r,9.71,31+o*8.71,10.6,.64,.72,1144694);for(let l=-1;l<=1;l++)e(r+o*5.25,9.69,31+l*7.94,.56,6.94,.57,16773841);let a=-o*.315;e(r+2.76*o,14.16,31,5.87,.33,18.7,12537905,0,a),e(r+5.51*o,13.19,31,.27,.39,18.76,16773841);for(let l=-12;l<=12;l++)e(r+2.76*o,14.39,31+l*.75,5.87,.11,.105,15501654,0,a)}e(r,15.17,31,.35,.32,18.95,15965539);for(let o of[-1,1])for(let a=-4;a<=4;a++)e(r+a,13.78-.155*Math.abs(a),31+o*8.48,1,1.53-.29*Math.abs(a),.16,16773841)}e(-45,6.28,30,13.8,.07,10.6,1144694),e(-45,6.33,30,12.4,.045,8.9,4827294);for(let r of[-1,1])e(-45,6.36,30+r*4.45,12.62,.03,.12,16773841),e(-45+6.25*r,6.36,30,.12,.03,9,16773841),e(-45+5.11*r,6.37,30,2.16,.045,3.4,14976840),e(-45+6.55*r,7.93,30,.12,3.26,.12,1195074),e(-45+6.42*r,9.57,30,.16,1.14,1.88,16773841),i.put("round",-45+r*6.08,9.32,30,.56,.1,.56,12537905);e(-45,6.36,30,.12,.04,9,16773841),i.put("round",-45,6.39,30,3.5,.055,3.5,16773841),i.put("round",-45,6.43,30,3.18,.048,3.18,1144694);for(let r of[-51,-39]){e(r,10,39.1,2.6,7.92,3.54,1144694);for(let o=-2;o<=2;o++)e(r+o*.46,10,40.95,.19,7.61,.26,15574613)}e(-45,13.71,39.1,15.46,2.58,3.7,1144694),e(-45,15.04,39.1,16,.35,4,16773841),e(-45,16.9,39.1,4.3,3.68,3.75,16773841),e(-45,18.85,39.1,4.97,.34,4.25,1144694),e(-45,19.2,39.1,4.25,.43,3.63,12537905),e(-45,19.54,39.1,3.55,.34,3.03,15041610);for(let r of[-1,1])e(-45+r*8.3,6.34,43.51,4.57,.21,4.61,6653497),e(-45+r*13.26,6.33,43.51,4.58,.22,4.61,8955979)}function bd(i){let e=(...t)=>i.put("box",...t);for(let t of[-1,1]){let n=7.66*t;for(let s=0;s<16;s++){let r=(s+.5)*Math.PI/16,o=n+6.12*Math.cos(r),a=11.3+3.47*Math.sin(r),l=Math.atan2(-3.47*Math.cos(r),6.12*Math.sin(r)),c=Math.hypot(6.12*Math.sin(r),3.47*Math.cos(r))*.2;e(o,a,-2,c+.05,.16,10.9,s%2?11880487:14116146,0,l);for(let u of[-1,1])e(o,a,-2+u*5.46,c+.15,.4,.26,16766358,0,l);let h=6.03*((s+.5)/8-1),d=3.32*Math.sqrt(1-(h/6.03)**2);for(let u of[-1,1])e(n+h,11.28+d/2,-2+u*5.23,.77,d,.18,1530716),e(n+h,11.28+d/2,-2+u*5.35,.095,d,.15,16040057)}for(let s of[n-1.72,n+1.72]){i.put("round",s,7.49,6.6,.11,2.67,.11,5718315);for(let r=0;r<3;r++)i.put("round",s,8.8+r*.2,6.6,3.19-r*.89,.23,3.19-r*.89,r===1?16771016:13916206);i.put("round",s,7,6.6,1.52,.18,1.52,16764817)}}e(0,10.2,5.56,5.05,2.17,.38,1396034),e(0,11.38,5.56,5.44,.2,.58,16766610)}function wd(i){let e=(...t)=>i.put("box",...t);for(let t of[-1,1]){let n=7.1*t;e(n,6.29,-1,12.12,.035,9.9,2390116);for(let r=-2;r<=2;r++)e(n+r*3.03,6.32,-1,.14,.04,9.9,16054500);for(let r of[-6.82,2.18])e(n,10.47,r,13.53,.72,.32,808276),e(n,10.53,r+.18,13.6,.31,.11,7338688);for(let r of[n-6.55,n+6.55])e(r,10.59,-2.32,.43,.78,9.41,1092517);for(let r=-1;r<=1;r++){let o=n+r*4.8;e(o,7.64,-.87,1.16,2.78,.5,438166),e(o,7.01,-.45,.76,.11,.36,2997148);for(let a of[-1,1])e(o+a*.62,7.39,-.82,.09,1.8,.13,1190970);e(o,6.53,-.82,1.21,.16,.16,1190970)}let s=t*10.49;e(s,9.99,5.48,2.46,7.49,1.01,16187373),e(s,10.27,5.48,2.58,7.26,.85,429186),e(s,13.96,5.48,2.72,.27,1.2,10485207),e(s,8.47,6.03,2,.97,.13,1135192);for(let r=-1;r<=1;r++)e(s+r*.53,8.47,6.11,.27,.59,.08,7076789)}}var{sin:ut,cos:Dt,abs:Vt,min:Kn,max:ln,sqrt:bM,pow:Px,PI:cn,floor:jc,hypot:Fi}=Math,Oi=cn*2,Un=(i,e=0,t=1)=>ln(e,Kn(t,i));function Bt(i,e,t){let n=Un((t-i)/(e-i));return n*n*(3-2*n)}function Zr(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Lx=Zr(2050),dl=Float32Array.from({length:65536},Lx);function Yr(i,e,t){return i+(e-i)*t}function pi(i,e){let t=jc(i),n=jc(e),s=Bt(0,1,i-t),r=Bt(0,1,e-n),o=(t&255)+((n&255)<<8);return Yr(Yr(dl[o],dl[o+1&65535],s),Yr(dl[o+256&65535],dl[o+257&65535],s),r)}function Td(i){return 94+ut(i*.056)*5.3+ut(i*.127)*1.4+ut(i*.022+.7)*8+ut(i*.31)*.46}function _n(i){return .34*i+3.65*ut(i*.072)+2.3*ut(i*.035+.5)+ut(.158*i)*.54}function fl(i){return ln(-.8,2.1-i*.015-ln(0,i-65)*.004)}var fi=i=>9.7+1.7*ut(i*.103)+Bt(60,102,i)*7;function Dx(i,e){let t=ln(-i-94+8*ut(.05*e)+3*ut(.14*e),Vt(e)-128+8*ut(.048*i)+ln(0,-i*.15));if(t<=0)return 0;let n=(i+11*pi(i*.06,e*.05))/48,s=(e+20*pi(i*.04,e*.075))/58,r=0,o=.55;for(let l=0;l<7;l++){let c=1-Vt(2*pi(n,s)-1);r+=c*c*o;let h=n;n=1.93*n+.86*s+7.5,s=1.97*s-.83*h,o*=.51}let a=Vt(e-_n(i));return(Kn(t*.62,42)*(.45+r*1.65)+r*16*Bt(0,15,t))*Bt(0,12,t)*Bt(7,28+ln(0,-i-100)*.16,a)*Bt(94,48,i)}var At=6;function Jr(i,e){let t=Td(e)-i,n=Vt(e-_n(i)),s=(pi(i*.25,e*.25)-.5)*.52+(pi(i*.63,e*.63)-.5)*.32,r=Bt(fi(i)-3,fi(i)+2.4,n+s*3),o=Un(t*.174,-4,At)+s*.43;return o=Yr(o,At,Bt(71,63,i)),Yr(Kn(o,fl(i)+s*.6),o,r)+Dx(i,e)}var Fn=[{x:19,z:_n(19),w:32,d:12,y:fl(19)+.32},{x:-45,z:27,w:44,d:39,y:At+.12},{x:78,z:-32,w:14,d:32,y:3},{x:23,z:39,w:36,d:18,y:At+.12},{x:-34,z:-65,w:31,d:31,y:At+.12}];function Ad(){let e=new Uint8Array(1048576),t=Zr(31);for(let s=0;s<512*512;s++){let r=s%512,o=jc(s/512),a=Un(.52+.35*(t()-.5)+.2*(pi(r*.12,o*.1)-.5)+.2*(pi(.05*r,.025*o)-.5));e.set([255*a,255*a,255*a,255],s*4)}let n=new ci(e,512,512);return n.wrapS=n.wrapT=Ss,n.generateMipmaps=!0,n.minFilter=Zn,n.magFilter=Ct,n.needsUpdate=!0,n}function Ed(i){let e=Zr(970),t=330,n=366,s=[],r=[],o=[],a=[];function l(f){return 152*f+235*Px(f,7)}let c=new Fe(5061945),h=new Fe(14333325),d=new Fe(14139036),u=new Fe(15385746),p=new Fe;for(let f=0;f<=n;f++){let M=l(f*2/n-1);for(let E=0;E<=t;E++){let y=2*E/t-1,b=l(y)+Kn(0,y)*38+(e()-.5)*.43,w=M+(e()-.5)*.44,T=Jr(b,w),g=Vt(w-_n(b)),A=T-At,R=Bt(fi(b)-3,fi(b)+1,g),U=pi(b*.08,w*.085);if(p.copy(d).lerp(u,R).lerp(h,.45*R),g>fi(b)-3&&g<fi(b)+1.7&&b<80&&p.lerp(c,.55),b>68&&p.lerp(u,Bt(68,88,b)),A>0){let B=ut(.79*T+.73*b+.39*w+3*U);p.lerp(c.clone().lerp(h,Un(.12+pi(.046*b,.048*w)*.42+.09*B)),Bt(0,4,A))}if(p.multiplyScalar(.71+.29*U+.21*e()-.11*Bt(1,8,A)),s.push(b,T,w),r.push(p.r,p.g,p.b),a.push((b+T*.63)/45,(w+T*.48)/45),f<n&&E<t){let B=E+f*(t+1),N=B+t+1;o.push(B,N,B+1,N,N+1,B+1)}}}let x=new wt;for(let[f,M,E]of[["position",s,3],["color",r,3],["uv",a,2]])x.setAttribute(f,new Ke(M,E));x.setIndex(o),x.computeVertexNormals();let v=new gn({vertexColors:!0,map:Ad(),roughness:1});v.color.setScalar(1.75),v.onBeforeCompile=f=>{f.vertexShader=`varying vec3 ground;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position;`),f.fragmentShader=`varying vec3 ground;
`+f.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float cliff=smoothstep(6.0,10.5,ground.y);
   vec2 rockUV=ground.xz+vec2(.42,-.34)*ground.y;
   float grain=texture2D(map,rockUV*.013).r;
   float bedding=sin(1.12*ground.y+.83*ground.x+.27*ground.z+grain*3.);
   diffuseColor.rgb*=mix(1.,.79+.18*bedding+(grain-.5)*1.78,cliff);
  `)};let m=new at(x,v);return m.receiveShadow=!0,m.castShadow=!0,i.add(m),m}function Cd(i){let e=[],t=[],n=[];for(let h=0;h<=700;h++){let d=h-350;for(let u=0;u<=44;u++){let p=-7+(u<36?u*.92:33.12+(u-36)**2*5);if(e.push(Td(d)+p,0,d),t.push(p,d),u<44&&h<700){let x=h*45+u,v=x+44+1;n.push(x,v,x+1,v,v+1,x+1)}}}let o=new wt;o.setAttribute("position",new Ke(e,3)),o.setAttribute("uv",new Ke(t,2)),o.setIndex(n);let a={value:0,dusk:{value:0}},l=new Ut({uniforms:{clock:a,dusk:a.dusk,grain:{value:Ad()}},vertexShader:`
 varying vec2 st;varying vec3 world;
 uniform float clock;
 void main(){
 st=uv;vec3 p=position;
 p.y=.11+.13*sin(uv.x*1.3+clock*1.8+.6*sin(uv.y*.3))+.09*sin(position.z*.8+position.x*.46-clock*1.25);
 world=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying vec2 st;varying vec3 world;
 uniform float clock;uniform float dusk;uniform sampler2D grain;
 void main(){
 vec2 uv=world.xz;
 float t=clock;
 vec2 drift=vec2(.48*sin(uv.y*.12+t*.31),.52*sin(uv.x*.19+uv.y*.13-t*.38));
 uv+=drift;
 float q=texture2D(grain,uv*.026+vec2(t*.012,t*.004)).x;
 float p=texture2D(grain,uv*vec2(.014,.043)+vec2(-t*.004,t*.011)).x;
 float d=st.x+q*2.+p-1.38;
 float waves=sin(1.37*d+1.65*t+.8*sin(uv.y*.23)+3.*q+1.2*sin(.37*uv.y+.7*t)+.68*sin(.76*uv.x+.11*uv.y-.42*t));
 vec3 col=mix(vec3(.077,.57,.54),vec3(.009,.245,.31),smoothstep(0.,30.,d+q*6.));
 col=mix(col,vec3(.005,.075,.165),smoothstep(23.,115.,d));
 col*=.72+.31*p+.27*q;
 vec3 v=normalize(cameraPosition-world);
 vec3 n=normalize(vec3(.39*(q-.5)+.08*sin(uv.x+uv.y*.1+t),1.,.55*(p-.5)+.1*sin(uv.y*2.+t)));
 vec2 f=vec2(.61*uv.x+.79*uv.y,.79*uv.x-.61*uv.y);
 float ripple=texture2D(grain,f*vec2(.021,.009)+vec2(t*.0096,t*.002)).x;
 float glint=texture2D(grain,uv*vec2(.075,.043)+vec2(t*.031,-t*.015)).x;
 float spec=smoothstep(.62,.87,.46*ripple+.54*glint+.12*sin(uv.x*1.62+7.*p+t*1.9+1.9*sin(.91*uv.y)));
 spec*=.18+.85*pow(max(dot(n,normalize(v+normalize(vec3(.34,1.,-.94)))),0.),24.);
 col+=vec3(.05,.11,.1)*(2.*ripple-1.);
 col+=vec3(1.,.88,.59)*spec*.95+vec3(.025,.055,.06)*waves*.21;
 float foam=1.-smoothstep(.7,2.8,d+.76*sin(t*1.49+uv.y*.28)+1.1*(q-.5));
 foam+=smoothstep(.51,1.,waves+1.6*(p-.5))*(1.-smoothstep(0.,12.,d))*.78;
 col=mix(col,vec3(.84,.95,.90),clamp(foam*(p+.43),0.,1.));
 col=mix(col,vec3(.61,.74,.77),smoothstep(305.,605.,distance(world,cameraPosition))*.84);
 col*=mix(vec3(1.),vec3(.12,.20,.39),dusk);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),c=new at(o,l);return c.frustumCulled=!1,i.add(c),a}var tn=class{constructor(){this.items={},this.m=new Rt}put(e,t,n,s,r,o,a,l,c=0,h=0,d=0){var p;let u=this.m;u.position.set(t,n,s),u.scale.set(r,o,a),u.rotation.set(d,c,h,"YXZ"),u.updateMatrix(),((p=this.items)[e]??(p[e]=[])).push([u.matrix.clone(),l])}finish(){let e=new qt;for(let[t,n]of Object.entries(this.items)){let s={box:()=>new Pn,rock:()=>new br(.5),leaf:()=>new Er(.5),round:()=>new hi(.5,.5,1,14),post:()=>new hi(.4,.5,1,7)}[t](),r=new Ei(s,new gn({roughness:.83,flatShading:t!=="round"}),n.length),o=new Fe;n.forEach(([a,l],c)=>{r.setMatrixAt(c,a),r.setColorAt(c,o.set(l))}),r.receiveShadow=r.castShadow=!0,e.add(r)}return e}};function Rd(i){let e=new tn,t=new tn,n=[],s=Zr(3277),r=I=>I[Math.floor(s()*I.length)],o=(...I)=>e.put("box",...I),a=(...I)=>e.put("round",...I),l=16445913,c=12083764,h=14992029,d=2439488,u=2838877,p=14466975;function x(I,D,Y=6,ne=At){e.put("post",I,ne+Y/2,D,.34,Y,.34,8544582);let he=s()*5;for(let X=0;X<11;X++){let W=he+2.4*X,ae=(.3+s()*.12)*Y,Ae=X<6?-.24:.52,pe=[I+Dt(W)*ae*.44,ne+Y+.23,D+ut(W)*ae*.44],Ee=r([6649394,8885045,3954979,5467169,7898936]);e.put("leaf",...pe,ae*1.23,.31,ae*.31,Ee,-W,Ae+.15),X<6&&e.put("leaf",I+Dt(W)*ae*.95,ne+Y-.28,D+ut(W)*ae*.95,ae*.72,.24,ae*.22,Ee,-W,-.61)}}function v(I,D,Y,ne=At){e.put("post",I,ne+1.45*Y,D,.36*Y,3.1*Y,.36*Y,6570797);for(let he=0;he<7;he++){let X=Oi*he/7;e.put("rock",I+Dt(X)*1.45*Y,ne+Y*(3.3+s()),D+ut(X)*1.45*Y,3.6*Y,(1.9+s())*Y,3*Y,r([7699504,6059303,4348710,9080892]),X)}}for(let I=0;I<5300;I++){let D=s()*284-177,Y=s()*255-140;I<2500&&(Y=_n(D)+(s()-.5)*23);let ne=Vt(Y-_n(D)),he=Jr(D,Y);if(he<.36||(Vt(D+11)<5.6||Vt(D-57)<5.6)&&ne>fi(D)-2)continue;let X=ne<fi(D)+.4;if(!X&&D>-88&&D<68&&he<6.55&&Vt(Y)<112)continue;let W=X?.17+1.85*s()**4:he>7?.75+2.9*s():.24+2*s()**3,ae=!X&&s()<.15&&he<13,Ae=r(ae?[9012035,5792045,8680503]:X?[15391165,12558988,13088423,10388336,13809292]:[8742482,9860445,7623490,9926755]);e.put("rock",D,he+(he>10?-.19:.08)*W,Y,W,W*(.6+s()*.38),W*1.28,Ae,s()*6,s()*.5)}let m=[],f=[-91,-40,54,96];function M(I,D,Y,ne=!1,he=!1){let X=ne?0:cn/2,W=(ae,Ae,pe,Ee,He,ke,Ve)=>o(I+Dt(X)*ae+ut(X)*Ae,At+pe,D-ut(X)*ae+Dt(X)*Ae,Ee,He,ke,Ve,X);W(0,0,.052,Y,.14,7.8,5395289);for(let ae of[-1,1]){let Ae=ne||I===-77&&ae<0||I===57&&ae>0,Ee=ne&&ae===-1&&(I===23&&D===54||I===-44&&D===-40)?[D===54?0:10]:Ae?[]:f,He=-Y/2;for(let ke of[...Ee.map(Ve=>Ve-3.9),Y/2]){let Ve=(ne?1:-1)*(He+ke)*.5,qe=ke-He;W(Ve,ae*3.37,.128,qe,.018,.11,16241300),W(Ve,ae*4.73,.115,qe,.27,1.76,p),W(Ve,ae*3.92,.245,qe,.09,.22,l),He=ke+7.8}}ne&&(I===23&&D===54||I===-44&&D===-40)&&W(D===54?0:10,-4.73,.026,7.8,.19,1.76,11049086);for(let ae=-Y/2+2.2;ae<Y/2;ae+=5)W(ae,0,.132,2.6,.018,.12,15392959);if(he){let ae=_n(I);o(I,5.57,ae,11.24,1.02,39,13347974);for(let Ae of[-1,1]){for(let He of[-1,1])o(I+He*3,3,ae+13*Ae,1.7,5.9,3.4,12033664);let pe=ln(-34,ae-19),Ee=Kn(48,ae+19);o(I+Ae*5.46,6.54,(pe+Ee)/2,.38,.61,Ee-pe,l),o(I+Ae*5.46,7.16,(pe+Ee)/2,.115,.13,Ee-pe,d);for(let He=pe;He<=Ee;He+=2)o(I+Ae*5.46,6.95,He,.094,.44,.094,d)}}m.push([I,D,Y,ne])}for(let I of[-77,-11,57]){M(I,0,207,!1,!0);for(let D of[-1,1])a(I,6.075,D*104,13,.135,13,5395289),a(I,6.18,D*104,6.8,.21,6.8,p),x(I,D*104,6.2)}for(let I of f)for(let D of[-44,23])M(D,I,D===-44?58.16:60.16,!0);for(let I of[-77,-11,57])for(let D of f)for(let Y of[-1,1])if(!(I===-77&&Y===-1||I===57&&Y===1)){for(let ne=-3;ne<=3;ne++)o(I+Y*7,.152+At,D+ne*.84,2.2,.025,.41,l);for(let ne of[-1,1])o(I+Y*4.8,At+.17,D+ne*3.94,1.9,.39,.2,l)}function E(I,D,Y,ne,he,X=!1){o(I,D,Y,ne,.19,he,X?1658514:3295326);for(let W=-ne*.5;W<=ne*.5+.05;W+=ne/5)o(I+W,D+.115,Y,.052,.043,he,10006211);for(let W of[-.5,0,.5])o(I,D+.115,Y+W*he,ne,.041,.065,12898780)}function y(I,D,Y,ne,he,X=!1){let W=he*3.32+.48,ae=At+W,Ae=r([16113078,16444116,15255710,15116926,15258031,16773075]),pe=X?l:Ae;o(I,At+W/2,D,Y,W,ne,pe),o(I,ae-.18,D,Y+.55,.34,ne+.55,l),o(I,ae+.05,D,Y-.45,.14,ne-.45,13941400);for(let Ee of[-1,1])o(I,ae+.32,D+Ee*(ne/2-.1),Y,.65,.24,pe),o(I+Ee*(Y/2-.1),ae+.32,D,.24,.65,ne,pe);X&&D===17||(s()<.21?E(I,ae+.56,D,Y*.83,ne*.66):(o(I-Y*.2,ae+.84,D-1,Y*.4,1.6,ne*.45,h),a(I+Y*.24,ae+.74,D,1.7,1.6,1.7,l)));for(let Ee=0;Ee<4;Ee++){let He=Ee*cn/2,ke=Ee%2?ne:Y,Ve=(Ee%2?Y:ne)/2,qe=(ct,nt,it,Ze,G,It,rt)=>o(I+Dt(He)*ct+ut(He)*(Ve+nt),it,D-ut(He)*ct+Dt(He)*(Ve+nt),Ze,G,It,rt,He),ze=ln(1,Math.round(ke/3.4)),Qe=(ke-1.2)/ze;for(let ct=0;ct<ze;ct++){let nt=Qe*(ct-(ze-1)/2),it=(Ee+ct)%4===1;for(let Ze=0;Ze<he;Ze++){let G=At+1.9+3.32*Ze;qe(nt,.06,G,Qe*.82,2.32,.14,7034179),qe(nt,.15,G,Qe*.74,2.13,.09,u),!X&&(Ee+ct+2*Ze)%3!==0&&t.put("box",I+Dt(He)*nt+ut(He)*(Ve+.205),G,D-ut(He)*nt+Dt(He)*(Ve+.205),Qe*.73,2.06,.019,(Ee+Ze)%2?16761710:16770219,He),qe(nt,.24,G+.99,Qe*.86,.2,.67,l),qe(nt,.22,G,.075,2.18,.09,16240017),!it&&Ze>0&&(ct%3===0||X)&&(qe(nt,.46,G-1.2,Qe,.24,1.18,l),qe(nt,.93,G-.72,Qe,.75,.1,c))}if(it){for(let Ze=-2;Ze<=2;Ze++)qe(nt+Ze*Qe*.16,.41,At+W*.51,.16,W*.88,.44,c);for(let Ze=1;Ze<4*he;Ze++)qe(nt,.41,At+.5+Ze*.77,Qe*.8,.094,.38,c)}}}}function b(I,D,Y,ne,he){o(I,At+.04,D,Y+4,.12,ne+4,14928295),y(I,D,Y,ne,he),s()<.55?x(I-Y*.5-.8,D+ne*.31,5+3*s()):v(I-Y*.5-.72,D+ne*.4,.74),v(I+Y*.5+.54,D-ne*.4,.68)}for(let I of[-60,-30,6,39])for(let D of[-108,-79,-54,68,84,109])if(!(D>-90&&D<-40&&I>=-30)){if(I===-60&&D===68){o(-58,6.07,68,21,.16,13,8493136),o(-58,6.18,68,21,.09,1.22,15387548);for(let Y of[-66,-60,-54,-49])v(Y,72,.65),v(Y,64,.61);continue}I<-55&&D>70&&s()<.55||b(I+s()*2-1,D,13+s()*5,9+s()*2,2+w(3))}function w(I){return Math.floor(s()*I)}for(let I of[5,25,43])b(I,-25,11,11,2+w(2)),I>10&&b(I,-8,10,9,2);for(let I of[3,4]){let{x:D,z:Y,w:ne,d:he}=Fn[I];o(D,6.01,Y,ne,.16,he,14265208);for(let W of[-1,1])o(D+W*(ne/2-.16),6.18,Y,.32,.32,he,l),o(D+W*(ne/4+1.8),6.175,Y+he/2,(ne-7.2)/2,.32,.33,l);o(D,6.18,Y-he/2,ne,.32,.32,l);let X=(I===3?54:-40)-5.6;if(o(D,6.04,(X+Y+he/2)/2,7.2,.17,X-Y-he/2,p),I===4){o(D,6.12,Y+11.85,7.2,.13,7.5,p);for(let W of[-1,1]){o(D+W*9.3,6.18,Y+12.3,10.8,.25,4.33,13146216);for(let ae=0;ae<3;ae++)o(D+W*(5.68+3.55*ae),6.4,Y+12.3,3.35,.38,3.87,8487745),ae===1?x(D+W*9.22,Y+12.3,5.33,6.5):v(D+W*(5.68+3.55*ae),Y+12.3,.53,6.4)}}}b(-61,-2,11,7,2);for(let I of[15,39,67,-53,-78])v(-85,I,1.4);let T=23,g=-65;a(T,6.16,g,46,.4,46,p);for(let I=0;I<3;I++)a(T,6.34+I*.25,g,39-1.3*I,.32,39-1.3*I,l);let A=new wt,R=[],U=[];for(let I=0;I<96;I++){let D=I*Oi/96,Y=(I+1)*Oi/96,ne=(X,W)=>[T+X*Dt(W),14+(X===8?1.25:0)+.55*Math.round(Math.cos(W*48)),g+X*ut(W)],he=new Fe(I%2?12543291:15046744);for(let X of[ne(8,D),ne(8,Y),ne(20,D),ne(20,D),ne(8,Y),ne(20,Y)])R.push(...X),U.push(he.r,he.g,he.b);I%4===0&&(a(T+16.9*Dt(D),10.45,g+16.9*ut(D),.69,7.75,.69,13409126),I%8===0&&x(T+23*Dt(D),g+23*ut(D),6))}A.setAttribute("position",new Ke(R,3)),A.setAttribute("color",new Ke(U,3)),A.computeVertexNormals();let B=new at(A,new gn({side:Yt,vertexColors:!0}));B.castShadow=B.receiveShadow=!0,i.add(B),v(T,g,1.55,7);for(let I of[8,20]){let D=new at(new Ds(I,.27,6,96),new gn({color:15049052}));D.rotation.x=cn/2,D.position.set(T,I===8?15.4:14,g),i.add(D)}for(let I of[-68,-20,-3,48,65])for(let D=-97;D<96;D+=8.8)Vt(D-_n(I))<15||[-91,-40,54,96].some(Y=>Vt(D-Y)<6)||(I===-3||I===-20)&&D<-46&&D>-88||I===65&&D>-50&&D<-10||(s()<.57?x(I,D,4+s()*3):v(I,D,.8+s()*.22));o(-45,6.01,27,44,.17,39,14265208);for(let I=0;I<320;I++){let D=s()*41-20.5,Y=s()*37-18.5;o(-45+D,6.099,27+Y,.2+s()*.47,.01,.16+s()*.14,r([13674099,14989445,13541234]),s()*6)}for(let I=0;I<3;I++)o(-45,6.17+.05*I,46.7-.5*I,7.5,.11,.54,l);o(-45,6.085,47.85,7.5,.18,1.8,p);for(let I=-4;I<=4;I++)o(-46,6.165,54+I*.81,2.8,.04,.42,l);for(let I=0;I<8;I++)o(-58+1.5*I,6.24,43.8,1.36,.21,1.37,p);for(let I=0;I<5;I++)o(-64+I*2.1,6.29,43.4,1.98,.46,1.2,8808011),e.put("rock",-64+I*2.1,6.78,43.4,2.22,1.1,1.36,6910770,I);for(let I of[-71,-17,51])for(let D=-79;D<95;D+=19){if(Vt(D-_n(I))<16||[-91,-40,54,96].some(ne=>Vt(ne-D)<5))continue;let Y=I===-71?-1:1;o(I,8.26,D,.135,4.51,.135,d),o(I+Y*.67,10.5,D,1.62,.13,.19,d),o(I+Y*1.3,10.4,D,.62,.12,.31,l),t.put("box",I+Y*1.3,10.38,D,.75,.19,.38,16764039),n.push([I+Y*4.6,D])}for(let I of[-67,-23])o(I,6.38,27,.39,.85,39,l);o(-45,6.38,7.5,44,.85,.42,l);for(let I of[-58,-32])o(I,6.38,46.5,18,.85,.4,l);for(let I of[-42,-34])o(I,7.56,48.8,.14,3,.13,d);o(-38,7.9,48.8,8,2.35,.13,7182741),o(-38,6.77,49.1,7,.26,.62,c),E(-38,9.22,48.85,9,2.54);function N(I,D,Y=0,ne){let W=ne??r([l,l,11359793,3359828,12106158]),ae=(Ae,pe,Ee,He,ke,Ve,qe)=>o(I+Dt(Y)*Ae+ut(Y)*Ee,At+pe,D-ut(Y)*Ae+Dt(Y)*Ee,He,ke,Ve,qe,Y);ae(0,.79,0,4.38,.73,1.87,W),ae(0,1.38,0,4.38*.61,.53,1.87-.05,d),ae(0,1.69,0,4.38*.52,.19,1.87-.13,W);for(let Ae of[-.59,.59])ae(2.2,.89,Ae,.05,.24,.43,16773055),ae(-2.2,.89,Ae,.05,.24,.43,11346191);for(let Ae of[-1,1])for(let pe of[-1,1])ae(4.38*.335*Ae,.54,pe*1.87*.5,.73,.67,.17,2369322),ae(4.38*.335*Ae,.54,pe*(1.87*.5+.099),.37,.37,.04,13224123)}Kc(e,-37,51.92);for(let[I,D,Y,ne]of m)for(let he=-Y*.43;he<Y*.46;he+=21+s()*23){if(s()>.67||ne&&D===54&&I<0)continue;let X=s()>.5?1:-1;ne?N(I+he,D+1.74*X):[-91,-40,54,96].every(W=>Vt(W-he)>8)&&N(I+1.74*X,he,cn/2)}for(let I=0;I<9;I++){let D=4+I*4.7;I!==4&&v(D,27,.52+s()*.24)}for(let I=0;I<20;I++){let D=Oi*I/20;o(T+20.7*Dt(D),6.51,g+20.7*ut(D),2.4,.32,.68,12155985,-D+cn/2)}i.add(e.finish()),e=new tn,o(-45,6.15,27,43.7,.17,38.7,15652789),y(-45,17,36,10,2,!0),Sd(e),Kc(e,-55.8,51.92);for(let I of[-58,-32])x(I,43,6);let L=new at(new Ds(4.95,.73,9,30,cn),new gn({color:l}));L.position.set(-45,8.13,39.33),L.castShadow=!0,L.receiveShadow=!0;let F=e.finish();F.add(L),Ws(F,-45,13.9,41.01,10.67,2.03,"\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0641\u062C\u064A\u0631\u0629|FUJAIRAH SCHOOL","#0b5252"),Ws(F,-45,16.91,41.01,3.42,3.42,"clock","#fff0cd","#114253"),F.visible=!1,i.add(F);let Z=[F];for(let I of[!0,!1]){if(e=new tn,o(0,6.14,0,29.5,.19,16.5,15256752),I){bd(e);for(let Y of[-1,1]){let ne=Y*7;o(ne,8.56,-2,11.6,4.72,9.2,16176289),o(ne,8.19,2.65,10.6,3.8,.23,u);for(let he=-2;he<=2;he++)o(ne+he*2.44,8.24,2.85,.18,4,.29,l);for(let he=0;he<13;he++){let X=he%2?l:Y<0?13382180:884816;e.put("box",ne-5.4+he*.9,9.85,4.05,.915,.15,2.89,X,0,0,.25),o(ne-5.4+he*.9,9.32,5.42,.91,.43,.15,X)}for(let he=-1;he<=1;he++){let X=ne+he*2.98;o(X,6.84,4.56,2.76,1.18,1.24,c),o(X,7.47,4.56,2.82,.15,1.28,15972710);for(let W=0;W<4;W++)for(let ae=0;ae<2;ae++)e.put("rock",X-1+W*.65,7.65,4.23+ae*.55,.61,.55,.58,[14831904,8760630,16758562][he+1])}o(ne,11.05,-2,12.3,.48,10.1,l);for(let he of[ne-5.82,ne+5.82])o(he,8.47,5.1,.23,4.69,.23,c);for(let he=0;he<9;he++)o(ne-5.61+he*1.4,10.87,4.1,.26,.21,3.35,c);x(Y*13.6,6.18,4.75,6.23)}o(0,11.28,-.25,3.1,.27,13.6,l);for(let Y of[-1,1])o(Y*1.3,8.74,5.52,.24,5.13,.27,l)}else{wd(e),o(0,6.23,.2,27,.07,15.6,7831422);for(let Y of[-1,1]){let ne=Y*7.1;for(let he=-1;he<=1;he++){let X=ne+he*4.8;o(X,8.37,-2.85,.36,4.3,.48,1267812);for(let W of[-1,1])e.put("box",X,9.46,-2.85+W*1.45,.25,.26,3.63,2193286,0,0,-W*.54);o(X,7.47,-.86,.89,2.4,.57,l),o(X,7.93,-.54,.66,.74,.11,d),o(X,7.99,-.47,.42,.19,.05,3794618)}o(ne,10.56,-2.32,12.85,.36,8.94,1145470),o(ne,10.82,-2.32,12.7,.19,8.87,l),Y<0&&E(ne,11.01,-2.32,12.17,8.36,!0),N(ne+Y*1.53,1.19,cn/2,Y<0?16775398:5294047);for(let he=0;he<3;he++)o(ne+2*he-2,6.56,6.93,1.8,.6,1.4,6716475);x(Y*12.66,6.33,4.18,6.22)}}let D=e.finish();if(I)Ws(D,0,10.2,5.78,4.98,2.07,"\u0633\u0648\u0642 \u0627\u0644\u0641\u062C\u064A\u0631\u0629|FRESH MARKET","#16523d");else for(let Y of[-1,1])Ws(D,Y*10.49,11.52,6.03,2.48,3.72,"bolt","#00665e","#c8ff7d"),Ws(D,Y*4.83,6.36,1.74,2.38,3.5,"bolt","#247864","#f6fff0",!0);D.visible=!1,i.add(D),Z.push(D)}let Q=t.finish();Q.name="eveningLights",Q.visible=!1;for(let I of Q.children)I.material=new Nt({transparent:!0,opacity:0,depthWrite:!1,blending:Os}),I.castShadow=I.receiveShadow=!1;let le=64,j=new Uint8Array(le*le*4);for(let I=0;I<le*le;I++){let D=Fi(I%le-31.5,Math.floor(I/le)-31.5)/32;j.set([255,179,85,Math.round(117*ln(0,1-D*D)**3)],4*I)}let oe=new ci(j,le,le);oe.magFilter=Ct,oe.needsUpdate=!0;let ce=new Ei(new ui(7.4,10).rotateX(-cn/2),new Nt({map:oe,transparent:!0,opacity:0,depthWrite:!1,blending:Os}),n.length);return n.forEach(([I,D],Y)=>ce.setMatrixAt(Y,new ht().makeTranslation(I,6.16,D))),Q.add(ce),i.add(Q),Z}var Nx=[[166,76,45,16765339,2.7,16774629,15121308,1.45,16768699,12245483,.00142,0],[-84,193,62,16773590,3,15987967,14859164,1.61,16772043,13100790,.00147,0],[-194,28,36,16748875,.62,10468095,8486302,.92,8421031,3162992,.0016,1],[148,104,40,16771531,2.81,15068927,14991788,1.52,16113103,10802921,.00129,0],[-142,133,-54,10074879,.46,8890090,5466524,.79,3295078,795712,.00152,1]].map(([i,e,t,n,s,r,o,a,l,c,h,d])=>({direction:new z(i,e,t),light:new Fe(n),power:s,sky:new Fe(r),ground:new Fe(o),ambient:a,haze:new Fe(l),background:new Fe(c),density:h,dusk:d}));function Id(i,e,t,n,s,r){let o=i.getObjectByName("eveningLights"),a=new tn,l=new tn,c=new tn;for(let m of[-58,-32])for(let f of[-1,1])for(let M of[8.2,11.53])a.put("box",m+f*5.15,M+.19,31,.05,1.76,15.97,15386763),a.put("box",m,M+.19,31+f*8.66,9.17,1.76,.05,15386763);for(let m of[-1,1]){l.put("box",m*7,8.21,-6.68,4.8,3.83,.18,10407628),l.put("box",m*7,8.21,-6.81,.12,3.83,.08,2511966);for(let f of[-1,1])l.put("box",m*7+.41*f,8.21,-6.85,.14,1.21,.14,3359828);c.put("box",m*10.49,13.96,5.48,2.8,.37,1.3,4784085)}let h=[a.finish(),l.finish(),c.finish()];h.forEach((m,f)=>{m.visible=!1,r[f].add(m),m.children.forEach(M=>{M.castShadow=!1,f===2&&(M.material=new Nt)})});let d=3,u=0,p=0;function x(m,f){if(!u)return;u=f?0:Math.max(0,u-m);let M=u?1-Math.exp(-m*5):1,E=Nx[d],y=(w,T)=>w+(T-w)*M;t.position.lerp(E.direction,M),t.color.lerp(E.light,M),t.intensity=y(t.intensity,E.power),n.color.lerp(E.sky,M),n.groundColor.lerp(E.ground,M),n.intensity=y(n.intensity,E.ambient),i.fog.color.lerp(E.haze,M),i.fog.density=y(i.fog.density,E.density),i.background.lerp(E.background,M);let b=y(s.dusk.value,E.dusk);s.dusk.value=b,o.visible=b>.018;for(let w of o.children)w.material.opacity=b*b*.87;p+=m,(p>.1||!u)&&(e.shadowMap.needsUpdate=!0,p=0)}function v(m,f){h.forEach((E,y)=>E.visible=!!m?.moves[y]&&(y!==2||m.hour===0));let M=m?.hour??3;M!==d&&(d=M,u=1),(f||!m)&&x(0,!0)}return{tick:x,set:v}}var Qc=[[-45,17,13.68,29.9,6.6],[0,-.25,11.57,2.68,11.98],[7.1,-2.32,11.04,12.17,8.36]];function Ux(i,e,t){let n=new tn;n.put("box",0,0,0,i,.19,e,t?1658514:2111573);let s=Math.max(2,Math.round(i/3)),r=Math.max(2,Math.round(e/2.4));for(let o=0;o<=s;o++)n.put("box",i*(o/s-.5),.115,0,.055,.04,e,10399671);for(let o=0;o<=r;o++)n.put("box",0,.115,e*(o/r-.5),i,.04,.055,12898780);return n.finish()}function Fx(){let i=new tn,e=16756262,t=3163219,n=(...r)=>i.put("box",...r);n(0,.32,0,3.5,.64,3.5,8811358);for(let r of[-1,1])for(let o of[-1,1]){n(r*.86,12.6,o*.86,.19,25.2,.19,e);for(let a=0;a<11;a++){let l=1.7+a*2.15,c=(a%2?1:-1)*.89;o===1?n(0,l,r*.86,2.76,.13,.12,e,0,c):n(r*.86,l,0,2.76,.13,.12,e,Math.PI/2,c)}}let s=i.finish();i=new tn,n(0,24.8,0,2.4,1.25,2.4,t),n(1.92,25,0,1.78,2.57,1.88,e),n(1.93,25.3,0,1.83,1.45,1.91,t),n(0,28.36,0,.44,5.8,.44,e);for(let r of[-.65,.65]){for(let o of[26.6,27.68])n(10.5,o,r,36,.16,.17,e);for(let o=0;o<30;o++)n(-6.9+o*1.2,27.15,r,1.62,.126,.12,e,0,(o%2?1:-1)*.74);for(let o of[-7,12,24])n(o/2,29.42,r,Math.hypot(o,3.56),.085,.085,t,0,Math.atan2(-3.56,o))}return n(-6.1,26.45,0,2.8,2.54,2.54,5661034),{baseFrame:s,mast:i.finish()}}function Ox(){let i=new qt,{baseFrame:e,mast:t}=Fx(),n=new qt,s=new at(new Pn(1.54,.62,1.83),new gn({color:12276005}));s.position.y=26.42,n.add(s);let r=new at(new hi(.072,.072,1,6),new Nt({color:1581612})),o=new at(new Pn(.78,1,.8),new gn({color:16756780}));n.add(r,o),t.add(n),i.add(e,t);let a=new xr(new wt,new Is({color:1649715}));a.frustumCulled=!1,i.add(a);let l=new jt(new Float32Array(24),3);a.geometry.setAttribute("position",l),i.visible=!1,i.traverse(h=>{h.castShadow=!1});function c(h,d,u,p){let{x,z:v}=Fn[d],[m,f,M,E,y]=Qc[h],b=h===0?-65.9:-16.3,w=f+2;i.position.set(h===0?0:x,At,h===0?0:v),t.position.set(b,0,w),e.position.copy(t.position);let T=Bt(.47,.75,u),g=Bt(.75,.91,u),A=Bt(.92,1,u),R=Math.atan2(w-f,m-b)+.4*(1-T);t.rotation.y=R;let U=Math.hypot(m-b,f-w)-2.5*(1-T);n.position.x=U;let B=b+Math.cos(R)*U,N=w-Math.sin(R)*U,L=20+(M-20)*g,F=L-At+4.12+9*A;r.scale.y=26.4-F,r.position.y=(26.4+F)/2,o.position.y=F,u<.92?p.position.set(B,L,N):p.position.set(m,M,f),a.visible=u<.92;for(let Z=0;Z<4;Z++)l.setXYZ(Z*2,B,F,N),l.setXYZ(Z*2+1,B+(Z%2?1:-1)*E*.38,L-At+.15,N+(Z>1?1:-1)*y*.38);l.needsUpdate=!0,i.visible=u<1}return{rig:i,pose:c}}function Pd(i,e){let t=new tn,n=(...c)=>t.put("box",...c),s=2180432,r=16772816,o=1410953,a=13667144;if(i===0&&e===1){for(let c of[-58,-32])for(let h of[9.14,12.46]){for(let d=0;d<5;d++)n(c,h,40.04+d*.39,10.4,.17,.29,a);for(let d of[-4.9,0,4.9])n(c+d,h-.15,40.85,.13,.25,2.18,s)}for(let c=0;c<12;c++)n(-61.5+c*3,11.83,23.2,.24,3.22,1.25,a,-.32)}else if(i===0)for(let c of[-65,-25]){for(let h of[0,1.58,3.13])t.put("round",c,6.57+h,13,3.22,.16,3.22,r);t.put("round",c,8.1,13,3.13,3.27,3.13,o),t.put("round",c,9.83,13,1.35,.24,1.35,s),n(c,6.38,13,3.52,.39,3.52,s),n(c+(c===-65?1:-1)*1.73,7,13,.96,.27,.27,r)}else if(i===1&&e===1)for(let c of[-1,1])for(let h=-1;h<=1;h++){let d=7*c+h*2.98;for(let u of[-1.33,1.33])n(d+u,7.99,5.11,.084,1.12,.11,s);n(d,8.53,4.61,2.79,.16,1.42,r),n(d,8.39,5.27,2.7,.14,.13,o),n(d,7.3,5.24,2.83,.24,.13,o)}else if(i===1)for(let c of[-11.1,11.1])n(c,6.8,6.85,2.25,1.2,1.24,o),n(c,7.42,6.85,2.34,.18,1.41,r),n(c,7.54,6.85,1.82,.1,1.04,s),n(c,7.97,6.29,.15,.95,.18,s),n(c,8.39,6.59,.15,.16,.71,s),n(c,8.23,6.9,.21,.28,.25,a);else if(e===1)for(let c of[-1.4,1.4]){n(c,7.91,-4.53,2.35,3.51,3.32,r),n(c,9.71,-4.53,2.47,.22,3.48,o),n(c,8.15,-2.84,1.57,1.39,.14,s);for(let h=0;h<3;h++)n(c,7.72+h*.39,-2.75,.95,.2,.092,7596207);for(let h=0;h<5;h++)n(c,9.85,-5.5+h*.49,1.67,.13,.16,s)}else for(let c of[-7.1,7.1]){for(let h of[-4.09,4.09])n(c,11.22,-2.32+h,12.46,.15,.14,s);t.put("round",c+4.6,11.42,-2.32,.49,8.52,.49,a,0,0,Math.PI/2);for(let h of[-4.06,4.06])n(c+4.6,11.44,-2.32+h,.86,.52,.61,o)}let l=t.finish();return l.visible=!1,l}function Ld(i,e){let t=Ox();i.add(t.rig);let n=e.map((l,c)=>{let h=new pn(new z(0,-1,0),6),d=Ux(...Qc[c].slice(3),c===2),u=[null,Pd(c,1),Pd(c,2)];l.add(u[1],u[2]);let p=[];return l.traverse(x=>{x.isMesh&&(p.push(x),x.material.clippingPlanes=[h],x.material.clipShadows=!0)}),l.add(d),{model:l,load:d,cut:h,pieces:p,equipment:u}}),s=-1,r=-1;function o(l,c,h,d,u=[0,0,0]){t.rig.visible=!1,s=d?c:-1,r=h,n.forEach(({model:p,load:x,cut:v,pieces:m,equipment:f},M)=>{for(let T of[1,2])f[T].visible=M!==s&&u[M]===T;let E=M===s?h:l[M];if(p.visible=E>=0,!p.visible)return;M!==0&&p.position.set(Fn[E].x,0,Fn[E].z);let[y,b,w]=Qc[M];x.position.set(y,w,b);for(let T of m)T.castShadow=!0;x.traverse(T=>{T.isMesh&&(T.castShadow=M!==s)}),v.constant=100})}function a(l){if(s<0)return;let{load:c,cut:h}=n[s];h.constant=6+.26*Bt(.06,.21,l)+(s===0?13.8:9.1)*Bt(.22,.72,l),t.pose(s,r,l,c)}return{update:o,animate:a}}function Dd(i,e,t,n){let s=e.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1});if(!s)throw new Error("WebGL 2 unavailable");let r=new cl({canvas:e,context:s});r.shadowMap.enabled=!0,r.shadowMap.type=Zi,r.shadowMap.autoUpdate=!1;let o=new fr;o.background=new Fe(10802921),o.fog=new dr(16113103,.00129);let a=new Xt(37,1,2,1100),l=new Pr(15068927,14991788,1.52);o.add(l);let c=new Dr(16771531,2.81);c.position.set(148,104,40),o.add(c),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-156,right:156,top:153,bottom:-153,near:4,far:440}),c.shadow.mapSize.set(2048,2048),c.shadow.bias=-21e-5,c.shadow.normalBias=.098,c.shadow.camera.updateProjectionMatrix(),Ed(o);let h=Cd(o),d=Rd(o),u=Ld(o,d),p=Id(o,r,c,l,h,d),x=Md(o);r.localClippingEnabled=!0;let v=null,m="";r.shadowMap.needsUpdate=!0;let f=Fn.map(({x:P,y:k,z:q,w:se,d:ue},K)=>{let te=[],me=[],Te=[];for(let Me=0;Me<=10;Me++)for(let Ne=0;Ne<=16;Ne++){let O=Ne/16-.5,ge=Me/10-.5,ie=P+O*se,_e=K===0?_n(ie)+ge*ue:q+ge*ue;te.push(ie,K!==0&&K!==2?k+.065:Jr(ie,_e)+.29,_e),me.push(O+.5,ge+.5);let ye=Ne+Me*17;Ne<16&&Me<10&&Te.push(ye,ye+17,ye+1,ye+17,ye+18,ye+1)}let fe=new wt;fe.setAttribute("position",new Ke(te,3)),fe.setAttribute("uv",new Ke(me,2)),fe.setIndex(Te);let xe=new Ut({transparent:!0,depthWrite:!1,side:Yt,uniforms:{color:{value:new Fe(1224066)},chosen:{value:0},size:{value:new Le(se,ue)}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec3 color; uniform float chosen; uniform vec2 size;
   void main(){vec2 s=min(v,1.-v)*size;float edge=min(s.x,s.y);float f=1.-smoothstep(.22,.72,edge);
   vec3 tint=mix(vec3(1.,.79,.38),color,chosen);
   gl_FragColor=vec4(mix(tint,vec3(1.),f*.46),max(f,.07+chosen*.41));
   #include <colorspace_fragment>
   }`}),ve=new at(fe,xe);return ve.userData.slot=K,o.add(ve),ve}),M=new qt;o.add(M);let E=[];for(let P=-157;P<=116;P+=1.1)E.push(new z(P,Math.max(.55,fl(P)+.55),_n(P)));let y=new Ps(E),b=new at(new Yi(y,220,.96,6,!1),new Nt({color:1477537}));M.add(b);let w=new Mr(1.92,4,4);w.rotateZ(-cn/2);let T=new Ei(w,new Nt({color:14745599}),21);T.frustumCulled=!1,M.add(T),M.visible=!1;let g=new Rt;function A(P){for(let k=0;k<21;k++){let q=(k/21+P*.035)%1;g.position.copy(y.getPointAt(q)),g.position.y+=.96;let se=y.getTangentAt(q);g.rotation.y=-Math.atan2(se.z,se.x),g.updateMatrix(),T.setMatrixAt(k,g.matrix)}T.instanceMatrix.needsUpdate=!0}let R=matchMedia("(prefers-reduced-motion: reduce)"),U=!1,B="intro",N=1,L=0,F=0,Z=0,Q=0,le=0,j=!0,oe=!1,ce={height:5,az:.14,el:.661,scale:1,x:-3,z:1},I={...ce},D={...I},Y=new Map,ne=new Le,he=new Nr,X=[],W=32;function ae(){let P=i.clientWidth,k=i.clientHeight;if(!P||!k)return;L=P,F=k,a.aspect=L/F,N=B==="heat"||B==="results"||B==="leak"?Math.max(F<460?298:254,282/a.aspect):Math.max(232,345/a.aspect),a.fov=36,a.updateProjectionMatrix();let q=Kn(devicePixelRatio||1,1.7,Math.sqrt((oe?86e4:2e6)/(L*F)));(r.getPixelRatio()!==q||e.width!==Math.floor(L*q)||e.height!==Math.floor(F*q))&&r.setDrawingBufferSize(L,F,q);for(let ue of pe)ue.width=ue.el.offsetWidth,ue.height=ue.el.offsetHeight;let se=i.getBoundingClientRect();W=(document.getElementById("pin0")?.offsetWidth||44)/2+6,X=["#logo","nav","#camera","#limits","#daySky","#demandNow"].map(ue=>{let K=document.querySelector(ue).getBoundingClientRect();return[K.left-se.left-W,K.top-se.top-W,K.right-se.left+W,K.bottom-se.top+W]}),j=!0}let Ae=Fn.map(P=>new z(P.x,P.y+.6,P.z)),pe=[];function Ee(){let P=X.map(([q,se,ue,K])=>[q+W-4,se+W-4,ue-W+4,K-W+4]),k=pe.map(({anchor:q})=>q.clone().project(a));for(let q=0;q<pe.length;q++){let{el:se,width:ue,height:K}=pe[q],te=k[q],me=(1+te.x)*L/2,Te=(1-te.y)*F/2;if(se.style.visibility="hidden",Math.abs(te.z)>1||me<0||me>L||Te>F||Te<0)continue;let fe=Un(me-ue/2,5,L-ue-5);for(let xe=8;xe<58;xe+=6){let ve=Te-xe,Me=ve-K,Ne=fe+ue;if(Me<4)break;if(!P.some(([O,ge,ie,_e])=>fe<ie&&Ne>O&&ve>ge&&Me<_e)&&!k.some((O,ge)=>ge!==q&&Math.abs((O.x-te.x)*L/2)<ue/2+9&&(1-O.y)*F/2<ve&&(1-O.y)*F/2>Me-36)){se.style.transform="translate("+Math.round(fe)+"px,"+Math.round(Me)+"px)",se.style.setProperty("--stem",xe+"px"),se.style.setProperty("--anchor",me-fe+"px"),se.style.visibility="visible",P.push([fe-5,Me-6,Ne+5,ve+6]);break}}}}function He(){if(pe.length&&Ee(),B!=="plan")return;let P=Ae.map(q=>{let se=q.clone().project(a);return[L*(.5+se.x*.5),F*(.5-se.y*.5)]}),k=X.slice();for(let q=0;q<P.length;q++){let se=document.getElementById("pin"+q);if(!se)continue;let[ue,K]=P[q],te=[Un(ue,W,L-W),W,L-W],me=[Un(K,W,F-W),W,F-W];for(let[ve,Me,Ne,O]of k)te.push(ve,Ne),me.push(Me,O);let Te=te[0],fe=me[0],xe=1/0;for(let ve of te)for(let Me of me){if(ve<W||ve>L-W||Me<W||Me>F-W)continue;let Ne=Fi(ve-ue,Me-K);Ne<xe&&!k.some(([O,ge,ie,_e])=>ve>O&&ve<ie&&Me>ge&&Me<_e)&&(Te=ve,fe=Me,xe=Ne)}k.push([Te-2*W,fe-2*W,Te+2*W,fe+2*W]),se.style.left=Te+"px",se.style.top=fe+"px",se.classList.toggle("far",Fi(Te-ue,fe-K)>W)}}function ke(P=!1){if(!U||!L||!F)return;let k=N/D.scale;if(a.position.set(D.x+k*ut(D.az)*Dt(D.el),D.height+k*ut(D.el),D.z+k*Dt(D.az)*Dt(D.el)),a.lookAt(D.x,D.height,D.z),a.updateMatrixWorld(),h.value=Q,B==="leak"&&x.tick(Q),M.visible&&A(Q),v){u.animate(v.progress);let q=Math.floor(v.progress*6);v.light!==q&&(v.light=q,r.shadowMap.needsUpdate=!0)}(j||P)&&He(),r.render(o,a),j=!1}let Ve=0;function qe(P){if(le=0,!U||document.hidden)return;if(!j&&!R.matches&&P-Z<31&&!Object.keys(I).some(se=>Vt(I[se]-D[se])>4e-4)){ze();return}let k=Kn(.15,(P-Z)*.001);p.tick(k,R.matches),Z=P;let q=!1;for(let se in I){let ue=I[se]-D[se];Vt(ue)>4e-4?(D[se]+=ue*(R.matches?1:1-Math.exp(-ln(.01,k)*13)),q=!0):D[se]=I[se]}R.matches||(Q+=k),(q||j||!R.matches||v)&&(ke(q),!R.matches&&k>.08&&++Ve>9&&!oe&&(oe=!0,ae())),(!R.matches||q||v)&&ze()}function ze(){U&&!le&&!document.hidden&&(le=requestAnimationFrame(qe))}function Qe(P){return P+Oi*Math.round((D.az-P)/Oi)}function ct(P=!1){Object.assign(I,ce),(B==="heat"||B==="results"||B==="leak")&&(I.z=-10,I.x=-8),I.az=Qe(ce.az),(P||R.matches)&&Object.assign(D,I),j=!0,ze()}function nt(P){I.scale=Un(I.scale*P,.81,4),j=!0,ze()}function it(P,k){I.az+=P,I.el=Un(I.el+k,.59,1.39),j=!0,ze()}function Ze(P,k=!1,q=!1){let se=Fn[P];I.height=q?10:k?8.6:5,I.x=se.x,I.z=se.z+(k&&P===1?4:0),I.scale=Kn(4,N/ln(q?116:k?P===1?100:66:133,(q?117:k?P===1?89:60:124)/a.aspect)),k&&(I.az=Qe(-.32)),I.el=q?.62:k?P===1?.74:.605:.78,j=!0,ze()}let G=(P,k)=>document.getElementById(P).onclick=k;G("closer",()=>nt(1.25)),G("wider",()=>nt(1/1.25)),G("west",()=>it(-cn/6,0)),G("east",()=>it(cn/6,0)),G("centre",()=>ct());function It(P){let k=e.getBoundingClientRect();ne.set((P.clientX-k.left)/L*2-1,1-(P.clientY-k.top)/F*2),he.setFromCamera(ne,a)}let rt=null,C=!1;e.onpointerdown=P=>{P.button===0&&(e.setPointerCapture(P.pointerId),Y.set(P.pointerId,[P.clientX,P.clientY]),Y.size===1?(rt=[P.clientX,P.clientY],C=!1):C=!0)},e.onpointermove=P=>{let k=Y.get(P.pointerId);if(!k)return;let q=P.clientX,se=P.clientY;if(Fi(q-rt[0],se-rt[1])>4&&(C=!0),Y.size===2){let[ue,K]=[...Y.entries()].find(([te])=>te!==P.pointerId)[1];nt(Fi(ue-q,K-se)/ln(1,Fi(ue-k[0],K-k[1])))}else C&&it(-(q-k[0])*4/L,(se-k[1])*1.5/F);Y.set(P.pointerId,[q,se])},e.onpointerup=P=>{if(Y.has(P.pointerId)&&!C&&B==="plan"){It(P);let k=he.intersectObjects(f,!1)[0];k&&t(k.object.userData.slot)}Y.delete(P.pointerId)},e.onpointercancel=e.onlostpointercapture=P=>Y.delete(P.pointerId),e.addEventListener("wheel",P=>{P.preventDefault(),nt(Math.exp(-Un(P.deltaY,-100,100)*.0026))},{passive:!1}),document.addEventListener("keydown",P=>{if(document.querySelector("dialog[open]")||!U||P.ctrlKey||P.altKey||P.metaKey)return;let k={ArrowRight:()=>it(.22,0),ArrowLeft:()=>it(-.22,0),ArrowDown:()=>it(0,-.11),ArrowUp:()=>it(0,.11),"+":()=>nt(1.15),"=":()=>nt(1.15),"-":()=>nt(1/1.15),0:()=>ct()};Object.hasOwn(k,P.key)&&(P.preventDefault(),k[P.key]())});let _=new ResizeObserver(()=>{U&&(ae(),ze())});return _.observe(i),document.addEventListener("visibilitychange",()=>{Z=performance.now(),ze()}),R.addEventListener("change",ze),e.addEventListener("webglcontextlost",P=>{P.preventDefault(),U=!1,_.disconnect(),n()}),function(k,q,se,ue,K,te,me,Te,fe,xe,ve=null){let Me=B;if(B=k,p.set(ve,R.matches),x.set(ve?.network),U=!["intro","walk"].includes(B),!U){v=null,Y.clear();return}pe=Array.from(i.querySelectorAll(".landmark"),O=>{let{x:ge,z:ie}=Fn[Number(O.dataset.slot)],_e=new z(ge,[18.9,15.1,12.3][Number(O.dataset.id)],ie-4);return{el:O,anchor:_e,width:O.offsetWidth,height:O.offsetHeight}}),v=fe,ae(),k!==Me&&(k==="construct"||k==="built"?Ze(me,!0,k==="construct"):k==="plan"&&Me==="choose"||ct(Me==="intro")),ue&&Ze(q);let Ne=K.join(",")+":"+xe.join(",")+(v?"@"+te+"-"+me:"");Ne!==m&&(u.update(K,te,me,!!fe,xe),m=Ne,r.shadowMap.needsUpdate=!0),f.forEach((O,ge)=>{O.visible=B==="plan"||B==="choose"&&!K.includes(ge)&&[1,3,4].includes(ge);let ie=O.material.uniforms;ie.chosen.value=q===ge?1:0,ie.color.value.set(Te?1224066:16089396)}),M.visible=se&&B==="plan",R.matches&&Object.assign(D,I),Z=performance.now(),ke(),ze()}}var re=i=>document.getElementById(i);new ResizeObserver(([i])=>{re("scene").style.setProperty("--sceneHalf",i.contentRect.height/2+"px")}).observe(re("scene"));var jn=!1,je="intro",yt=-1,gi=!1,On=new Set,V=(i,e)=>jn?e:i,Bx={sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",quiet:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",moon:"M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM17 3v6m-3-3h6",star:"M12 2l3.1 6.5L22 9.4l-5 5 1.1 7L12 18l-6.2 3.4 1.2-7-5-5 6.9-.9Z",book:"M12 6C8 4 5 4 2 5v14c4-1 6-1 10 1 4-2 6-2 10-1V5c-3-1-6-1-10 1v14",stall:"M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 14v6h14v-6M10 20v-5h4v5",budget:"M3 6h17v14H3zM4 6l13-4v4M20 11h-6v5h6",power:"M14 2 4 14h7l-1 8 10-12h-7Z",water:"M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Zm-4 13q0 3 3 3",close:"M5 5l14 14M5 19 19 5",arrow:"M4 12H20M13 5l7 7-7 7",home:"M3 10l9-8 9 8v11h-6v-8H9v8H3Z",rain:"M6 14a4.5 4.5 0 0 1 0-9 6 6 0 0 1 11 2 4 4 0 0 1 1 8M9 13l-2 4m7-4-2 4m5 0-2 4M10 20l-.5 1",back:"M20 12H4m7 7-7-7 7-7",redo:"M3 4v6h6M4 9a9 9 0 1 1 0 7",check:"M4 13l5 5L20 6",leaf:"M4 21L17 8M7 18C-2 6 14 6 20 3C21 16 17 21 7 18Z",sun:"M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0",bus:"M5 18h14V6Q19 3 16 3H8Q5 3 5 6ZM5 12h14M7 18v3m10-3v3M8 15h1M15 15h1",west:"M7 4 3 8l4 4M3 8h12a6 6 0 1 1 0 12h-4",east:"M17 4l4 4-4 4m4-4H9a6 6 0 0 0 0 12h4",centre:"M9 3H4v5m11-5h5v5M4 16v5h5m11-5v5h-5M7 12l5-4 5 4-5 4Z",wider:"M5 12h14",plus:"M5 12h14M12 5v14"},Mt=i=>'<svg class="'+(i==="back"?"arrow back":i)+'" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+Bx[i]+'"/></svg>',jr=["art/school.webp","art/market.webp","art/charging.webp"],$r=[[.55,.566],[.265,.615],[.792,.38],[.29,.826],[.48,.27]],hn=[0,0,0],Qr=no(),lt=[-1,-1,-1],Ye=-1,Jt=-1,zi=null,Fd="built",mi=()=>lt.filter(i=>i>=0).length,Bi=i=>V("ABCDE"[i],"\u0623\u0628\u062C\u062F\u0647"[i]),eh=i=>V(String(i),"\u0660\u0661\u0662\u0663\u0664\u0665"[i]);function kx(i,e){return i===0?e===1:e===3||e===4}function Zs(i){return Ye>0&&lt[Ye]>=0&&i>=0&&lt[3-Ye]===i}function es(i){return je==="plan"&&kx(Ye,i)&&(!lt.includes(i)||lt[Ye]===i||Zs(i))}var zx=[[.36,.238],[.492,.44],[.755,.497]];function Tn(i,e){i.title=e,i.setAttribute("aria-label",e)}function wn(i,e,t,n=!1){let s=document.createElement("button");return s.innerHTML=i+Mt(t),n&&(s.className="gold"),s.onclick=e,re("actions").append(s),s}function xt(i){je==="heat"&&Qn.stop(),je==="leak"&&vn.clear(),i==="leak"&&vn.begin(lt,hn),(i==="intro"||i==="choose")&&vn.reset(),(i==="choose"||i==="intro")&&Qn.reset(),i==="intro"&&(lt.fill(-1),hn.fill(0),Qr=no(Qr),Ye=Jt=-1,zi=null,On.clear()),i==="choose"&&(Ye=Jt=-1),i==="walk"&&(Fd=je),i==="results"&&je==="walk"&&xl.award(Qn.summary()),oh.enter(i,i==="results"&&je==="heat"),je=i,yt=-1,gi=!1,xi(),i==="leak"&&(re("leakLab").scrollTop=0),i==="heat"&&(re("summer").scrollTop=0),i==="results"&&(re("certificate").scrollTop=0),window.scrollTo(0,0),re(i==="intro"?"heading":i==="mission"?"goal":i==="heat"?"dayTitle":i==="leak"?"leakTitle":i==="results"?"stampTitle":"question").focus({preventScroll:!0})}function Od(i){Ye=i,Jt=lt[i],xt(Jt<0?"plan":"built")}function nh(){je!=="construct"||!zi||(Zs(Jt)&&(lt[3-Ye]=lt[Ye]),lt[Ye]=Jt,zi=null,xt("built"))}var Nd=matchMedia("(prefers-reduced-motion: reduce)");function Vx(){if(!es(yt))return;if(Jt=yt,lt[Ye]===Jt){xt("built");return}let i=zi={progress:0};if(xt("construct"),Nd.matches||qs){nh();return}let e;function t(n){if(i===zi){if(!document.hidden&&e!==void 0&&(i.progress=Math.min(1,i.progress+Math.min(350,n-e)/5100)),e=n,i.progress===1||Nd.matches){nh();return}Bd(),requestAnimationFrame(t)}}requestAnimationFrame(t)}function Bd(){let i=zi.progress,e=i<.22?V("Laying foundations","\u0648\u0636\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u0627\u062A"):i<.72?V("Building the structure","\u062A\u0634\u064A\u064A\u062F \u0627\u0644\u0647\u064A\u0643\u0644"):V("Installing solar panels","\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629");re("hint").textContent!==e&&(re("hint").textContent=e),re("meter").value=i}function Gx(){Jt=-1,xt("plan")}function sh(i){let e=je==="plan"&&re("pin"+i)?.classList.contains("far");yt=i,je==="walk"&&On.add(i),je==="plan"&&(gi=i===0),xi(e),re("pin"+i).focus({preventScroll:!0})}function Hx(){gi=!gi,xi()}var pl=null,qs=!1;function Wx(){qs=!0,re("bay").hidden=re("camera").hidden=!0,re("scene").classList.remove("live"),xi()}function kd(){if(!zi)return lt;let i=lt.slice();return Zs(Jt)&&(i[3-Ye]=lt[Ye]),i[Ye]=-1,i}function Kr(i){let e=!["walk","intro","mission"].includes(je);if(e&&!pl&&!qs)try{pl=Dd(re("scene"),re("bay"),sh,Wx)}catch(n){console.warn("Using the illustrated map",n),qs=!0}let t=e&&!qs;if(re("bay").hidden=re("camera").hidden=!t,re("scene").classList.toggle("live",t),t){Tn(re("bay"),V("Drag to orbit. Scroll or pinch to zoom. Press 0 to reset.","\u0627\u0633\u062D\u0628\u064A \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0645\u0634\u0647\u062F. \u0642\u0631\u0651\u0628\u064A \u0628\u0625\u0635\u0628\u0639\u064A\u0646. \u0627\u0636\u063A\u0637\u064A 0 \u0644\u0644\u0639\u0648\u062F\u0629.")),Tn(re("camera"),V("Camera","\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"));for(let[n,s]of[["west",V("Rotate left","\u062F\u0648\u0631\u0627\u0646 \u0644\u0644\u064A\u0633\u0627\u0631")],["east",V("Rotate right","\u062F\u0648\u0631\u0627\u0646 \u0644\u0644\u064A\u0645\u064A\u0646")],["wider",V("Zoom out","\u062A\u0635\u063A\u064A\u0631")],["closer",V("Zoom in","\u062A\u0643\u0628\u064A\u0631")],["centre",V("Reset view","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0638\u0648\u0631")]])Tn(re(n),s),re(n).innerHTML=Mt(n==="closer"?"plus":n)}pl&&!qs&&pl(je,yt,gi,i,kd(),Ye,Jt,es(yt),zi,hn,je==="heat"?Qn.snapshot():je==="leak"?{moves:[!1,!1,!1],hour:vn.done()?0:4,network:vn.state()}:je==="results"?{...Qn.snapshot(),hour:2}:null)}function Xx(){let i=re("briefLandscape");i.hasAttribute("src")||(i.src=document.querySelector(".cover").src),re("role").textContent=V("Your role  /  City planner","\u062F\u0648\u0631\u0643\u0650  /  \u0645\u062E\u0637\u0651\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),re("goal").textContent=V("Can you build a neighbourhood that stays cool and saves water?","\u0643\u064A\u0641 \u062A\u0628\u0646\u064A\u0646 \u062D\u064A\u0651\u0627\u064B \u064A\u062E\u0641\u0651\u0641 \u0627\u0644\u062D\u0631\u0651 \u0648\u064A\u0648\u0641\u0651\u0631 \u0627\u0644\u0645\u064A\u0627\u0647\u061F"),re("reason").textContent=V("It\u2019s 2050. Families are moving to a new neighbourhood between Fujairah\u2019s mountains and the sea. Cooling buildings takes electricity, and fresh water is limited. Three groups need your help.","\u0641\u064A \u0639\u0627\u0645 \u0662\u0660\u0665\u0660\u060C \u062A\u0646\u062A\u0642\u0644 \u0639\u0627\u0626\u0644\u0627\u062A \u0625\u0644\u0649 \u062D\u064A\u0651 \u062C\u062F\u064A\u062F \u0628\u064A\u0646 \u062C\u0628\u0627\u0644 \u0627\u0644\u0641\u062C\u064A\u0631\u0629 \u0648\u0627\u0644\u0628\u062D\u0631. \u064A\u062D\u062A\u0627\u062C \u062A\u0628\u0631\u064A\u062F \u0627\u0644\u0645\u0628\u0627\u0646\u064A \u0625\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0648\u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0639\u0630\u0628\u0629 \u0645\u062D\u062F\u0648\u062F\u0629. \u062B\u0644\u0627\u062B \u0641\u0626\u0627\u062A \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u062A\u0643\u0650."),re("needs").innerHTML=[[V("A school for students","\u0645\u062F\u0631\u0633\u0629 \u0644\u0644\u0637\u0644\u0627\u0628"),V("Find a safe site near the bus stop. How could you cool classrooms with less power?","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0622\u0645\u0646\u0627\u064B \u0642\u0631\u0628 \u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0627\u062A. \u0643\u064A\u0641 \u062A\u0628\u0631\u0651\u062F\u064A\u0646 \u0627\u0644\u0635\u0641\u0648\u0641 \u0628\u0643\u0647\u0631\u0628\u0627\u0621 \u0623\u0642\u0644\u061F")],[V("A market for families","\u0633\u0648\u0642 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A"),V("Keep food fresh and save water when washing produce. Can families walk there?","\u062D\u0627\u0641\u0638\u064A \u0639\u0644\u0649 \u0637\u0632\u0627\u062C\u0629 \u0627\u0644\u062E\u0636\u0627\u0631 \u0648\u0648\u0641\u0651\u0631\u064A \u0645\u064A\u0627\u0647 \u0627\u0644\u063A\u0633\u0644. \u0647\u0644 \u064A\u0645\u0643\u0646 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A \u0627\u0644\u0648\u0635\u0648\u0644 \u0633\u064A\u0631\u0627\u064B\u061F")],[V("Solar charging for drivers","\u0634\u062D\u0646 \u0634\u0645\u0633\u064A \u0644\u0644\u0633\u0627\u0626\u0642\u064A\u0646"),V("Use sunlight to charge cars. Where can drivers stop without adding traffic near homes?","\u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0634\u0645\u0633 \u0644\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A. \u0623\u064A\u0646 \u064A\u062A\u0648\u0642\u0651\u0641 \u0627\u0644\u0633\u0627\u0626\u0642\u0648\u0646 \u062F\u0648\u0646 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0627\u0632\u062F\u062D\u0627\u0645 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644\u061F")]].map(([e,t],n)=>'<article><img alt="" src="'+jr[n]+'"><div><h3>'+e+"</h3><p>"+t+"</p></div></article>").join(""),re("target").textContent=V("Build all three within four limits","\u0623\u0646\u062C\u0632\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0636\u0645\u0646 \u0623\u0631\u0628\u0639\u0629 \u062D\u062F\u0648\u062F"),re("caps").innerHTML=nn.map((e,t)=>'<span data-metric="'+t+'">'+Mt(rh[t])+Ys()[t]+" <b>"+un(e)+"</b></span>").join(""),re("instructions").textContent=V("Choose a site and compare designs before you build. Leave the wadi clear for rain and the beach for nesting turtles. Then test your city in a summer heatwave. All limits use game points.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0648\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621. \u0627\u062A\u0631\u0643\u064A \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0644\u0644\u0633\u064A\u0648\u0644 \u0648\u0627\u0644\u0634\u0627\u0637\u0626 \u0644\u062A\u0639\u0634\u064A\u0634 \u0627\u0644\u0633\u0644\u0627\u062D\u0641. \u062B\u0645 \u0627\u062E\u062A\u0628\u0631\u064A \u0645\u062F\u064A\u0646\u062A\u0643\u0650 \u062E\u0644\u0627\u0644 \u0645\u0648\u062C\u0629 \u062D\u0631\u0651 \u0635\u064A\u0641\u064A\u0629. \u062A\u064F\u0642\u0627\u0633 \u0627\u0644\u062D\u062F\u0648\u062F \u0628\u0646\u0642\u0627\u0637 \u0627\u0644\u0644\u0639\u0628\u0629."),re("begin").innerHTML=V("Start planning","\u0627\u0628\u062F\u0626\u064A \u0627\u0644\u062A\u062E\u0637\u064A\u0637")+Mt("arrow")}function xi(i=!1){let e=document.documentElement;e.dir=jn?"rtl":"ltr",e.lang=jn?"ar":"en";let t=je==="intro",n=je==="walk",s=je==="built",r=je==="plan",o=je==="heat",a=je==="results",l=je==="leak";re("leakLab").hidden=!l,re("town").className=l?"heat leak":a?"heat results":je,re("certificate").hidden=!a,re("rewards").hidden=!t,t&&xl.menu(),oh.label(),re("summer").hidden=re("weather").hidden=!o,document.querySelector(".panel").hidden=o||a||l,o||delete re("town").dataset.hour,re("start").hidden=!t;let c=je==="mission";if(re("board").hidden=t||c,re("mission").hidden=!c,re("home").hidden=t,re("heading").lang=e.lang,re("lang").textContent=jn?"EN":"\u0639\u0631\u0628\u064A",re("lang").lang=jn?"en":"ar",Tn(re("lang"),jn?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629"),re("home").innerHTML=Mt("home"),Tn(re("home"),V("Start over","\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0628\u062F\u0627\u064A\u0629")),re("brand").textContent=t?V("Tomorrow\u2019s Earth","\u0623\u0631\u0636 \u0627\u0644\u063A\u062F"):V("Fujairah 2050","\u0627\u0644\u0641\u062C\u064A\u0631\u0629 2050"),re("chapter").textContent=c?V("Mission briefing","\u0645\u0648\u062C\u0632 \u0627\u0644\u0645\u0647\u0645\u0629"):t?V("07 / Seven Emirates","\u0660\u0667 / \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0628\u0639"):V(mi()+" / 3 built","\u0627\u0643\u062A\u0645\u0644 "+eh(mi())+" \u0645\u0646 \u0663"),re("place").textContent=V("Fujairah","\u0627\u0644\u0641\u062C\u064A\u0631\u0629"),re("kicker").textContent=V("Build Tomorrow","\u0627\u0628\u0646\u064A \u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u063A\u062F"),re("brief").textContent=V("Build a school, a market and a solar charging hub. Can you meet the city\u2019s needs without exceeding its limits?","\u0645\u0647\u0645\u062A\u0643\u0650 \u062A\u062E\u0637\u064A\u0637 \u062D\u064A\u0651 \u0633\u0627\u062D\u0644\u064A \u062C\u062F\u064A\u062F \u064A\u0636\u0645\u0651 \u0645\u062F\u0631\u0633\u0629 \u0648\u0633\u0648\u0642\u0627\u064B \u0648\u0645\u062D\u0637\u0629 \u0634\u062D\u0646 \u0628\u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0636\u0645\u0646 \u062D\u062F\u0648\u062F \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u0645\u0648\u0627\u0631\u062F \u0648\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A."),re("go").innerHTML=V("See your mission","\u0627\u0643\u062A\u0634\u0641\u064A \u0645\u0647\u0645\u062A\u0643\u0650")+Mt("arrow"),re("fiction").textContent=V("A fictional neighbourhood on the Gulf of Oman","\u062D\u064A\u0651 \u062E\u064A\u0627\u0644\u064A \u0639\u0644\u0649 \u0633\u0627\u062D\u0644 \u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646"),re("projects").hidden=!r&&!(je==="choose"&&mi()===3),re("limits").hidden=t||n||je==="construct",c){re("limits").hidden=!0,Xx();return}if(t){Kr();return}re("actions").replaceChildren(),re("pins").replaceChildren(),re("flow").classList.toggle("on",gi&&r);let h=[V("School","\u0645\u062F\u0631\u0633\u0629"),V("Fresh market","\u0633\u0648\u0642 \u0627\u0644\u062E\u0636\u0627\u0631"),V("Solar charging","\u0634\u062D\u0646 \u0634\u0645\u0633\u064A")],d=[V("Wadi bed","\u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A"),V("Bus stop","\u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629"),V("Protected beach","\u0627\u0644\u0634\u0627\u0637\u0626 \u0627\u0644\u0645\u062D\u0645\u064A"),V("Homes","\u0627\u0644\u0645\u0646\u0627\u0632\u0644"),V("Main road","\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A")],u=[V("Children can walk to school or take the bus. The wadi stays open.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0623\u0648 \u0631\u0643\u0648\u0628 \u0627\u0644\u062D\u0627\u0641\u0644\u0629. \u064A\u0628\u0642\u0649 \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0645\u0641\u062A\u0648\u062D\u0627\u064B."),Jt===3?V("Families can walk to the stalls. Delivery vans will share the residential street.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0623\u0633\u0631 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642. \u0633\u062A\u0633\u062A\u062E\u062F\u0645 \u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u064A\u0651 \u0623\u064A\u0636\u0627\u064B."):V("Trucks can unload by the main road. Families have a longer walk to the stalls.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0642\u0631\u0628 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u0633\u062A\u0645\u0634\u064A \u0627\u0644\u0623\u0633\u0631 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642."),Jt===3?V("Neighbours can charge close to home. Other drivers will enter their street.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0633\u0643\u0627\u0646 \u0627\u0644\u0634\u062D\u0646 \u0642\u0631\u0628 \u0645\u0646\u0627\u0632\u0644\u0647\u0645. \u0633\u064A\u062F\u062E\u0644 \u0633\u0627\u0626\u0642\u0648\u0646 \u0622\u062E\u0631\u0648\u0646 \u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u064A\u0651."):V("Drivers can charge by the main road without driving past the homes.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0633\u0627\u0626\u0642\u064A\u0646 \u0627\u0644\u0634\u062D\u0646 \u0639\u0646\u062F \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u062F\u0648\u0646 \u0627\u0644\u0645\u0631\u0648\u0631 \u0628\u064A\u0646 \u0627\u0644\u0645\u0646\u0627\u0632\u0644.")],p=[V("Find the large plot near the school bus. Leave the wadi and beach open.","\u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0648\u0627\u0633\u0639\u0629 \u0642\u0631\u0628 \u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629. \u0627\u062A\u0631\u0643\u064A \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626 \u0645\u0641\u062A\u0648\u062D\u064A\u0646."),V("Tap a site. Should the market be closer to homes or easier for trucks to reach?","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B. \u0647\u0644 \u062A\u0641\u0636\u0651\u0644\u064A\u0646 \u0633\u0648\u0642\u0627\u064B \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0623\u0645 \u064A\u0633\u0647\u0644 \u0648\u0635\u0648\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0625\u0644\u064A\u0647\u061F"),V("Choose where to charge electric cars. Think about traffic near homes.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0644\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629. \u0641\u0643\u0651\u0631\u064A \u0641\u064A \u062D\u0631\u0643\u0629 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644.")],x=[[V("Keep the wadi open","\u0627\u062A\u0631\u0643\u064A \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0645\u0641\u062A\u0648\u062D\u0627\u064B"),V("Mountain rain rushes through here. A building would block the flow. Try higher ground.","\u062A\u062C\u0631\u064A \u0633\u064A\u0648\u0644 \u0627\u0644\u062C\u0628\u0627\u0644 \u0647\u0646\u0627. \u0633\u064A\u0639\u064A\u0642 \u0627\u0644\u0628\u0646\u0627\u0621 \u062A\u062F\u0641\u0642 \u0627\u0644\u0645\u064A\u0627\u0647. \u062C\u0631\u0651\u0628\u064A \u0623\u0631\u0636\u0627\u064B \u0623\u0639\u0644\u0649.")],Ye===0?[V("A short trip to school","\u0631\u062D\u0644\u0629 \u0642\u0635\u064A\u0631\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629"),V("The bus stops at the gate. This raised plot fits classrooms and a shaded courtyard.","\u062A\u062A\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629 \u0639\u0646\u062F \u0627\u0644\u0628\u0648\u0627\u0628\u0629. \u062A\u062A\u0651\u0633\u0639 \u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0645\u0631\u062A\u0641\u0639\u0629 \u0644\u0644\u0635\u0641\u0648\u0641 \u0648\u0641\u0646\u0627\u0621 \u0645\u0638\u0644\u0651\u0644.")]:[V("Reserved for the school","\u0623\u0631\u0636 \u0645\u062E\u0635\u0651\u0635\u0629 \u0644\u0644\u0645\u062F\u0631\u0633\u0629"),V("Only this plot fits a school beside the bus stop. Look near the homes or main road.","\u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636 \u0648\u062D\u062F\u0647\u0627 \u062A\u062A\u0651\u0633\u0639 \u0644\u0644\u0645\u062F\u0631\u0633\u0629 \u0642\u0631\u0628 \u0627\u0644\u0645\u0648\u0642\u0641. \u0627\u0628\u062D\u062B\u064A \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0623\u0648 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.")],[V("Protect the beach","\u0627\u062D\u0645\u064A \u0627\u0644\u0634\u0627\u0637\u0626"),V("Sea turtles need undisturbed sand to nest. Move inland to leave this shore clear.","\u062A\u062D\u062A\u0627\u062C \u0627\u0644\u0633\u0644\u0627\u062D\u0641 \u0627\u0644\u0628\u062D\u0631\u064A\u0629 \u0625\u0644\u0649 \u0631\u0645\u0627\u0644 \u0647\u0627\u062F\u0626\u0629 \u0644\u0644\u062A\u0639\u0634\u064A\u0634. \u0627\u062E\u062A\u0627\u0631\u064A \u0623\u0631\u0636\u0627\u064B \u0623\u0628\u0639\u062F \u0639\u0646 \u0627\u0644\u0634\u0627\u0637\u0626.")],Ye===0?[V("Too narrow for a school","\u0627\u0644\u0623\u0631\u0636 \u0636\u064A\u0651\u0642\u0629 \u0644\u0644\u0645\u062F\u0631\u0633\u0629"),V("There is no room for the courtyard here. Find the bus stop.","\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0641\u0646\u0627\u0621 \u0647\u0646\u0627. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629.")]:Ye===1?[V("Walk to the market","\u0633\u0648\u0642 \u0642\u0631\u064A\u0628 \u0633\u064A\u0631\u0627\u064B"),V("Shoppers can walk here, but delivery vans will use the street beside their homes.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0645\u062A\u0633\u0648\u0642\u064A\u0646 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0647\u0646\u0627\u060C \u0644\u0643\u0646 \u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0633\u062A\u0645\u0631\u0651 \u0628\u062C\u0648\u0627\u0631 \u0645\u0646\u0627\u0632\u0644\u0647\u0645.")]:[V("Charge near home","\u0627\u0644\u0634\u062D\u0646 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644"),V("Convenient for residents, but passing drivers will turn into the neighbourhood.","\u064A\u0633\u062A\u0641\u064A\u062F \u0627\u0644\u0633\u0643\u0627\u0646 \u0645\u0646 \u0642\u0631\u0628 \u0627\u0644\u0645\u062D\u0637\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0633\u0627\u0626\u0642\u064A\u0646 \u0627\u0644\u0639\u0627\u0628\u0631\u064A\u0646 \u0633\u064A\u062F\u062E\u0644\u0648\u0646 \u0627\u0644\u062D\u064A\u0651.")],Ye===0?[V("A busy road to cross","\u0637\u0631\u064A\u0642 \u0645\u0632\u062F\u062D\u0645 \u0644\u0644\u0639\u0628\u0648\u0631"),V("This plot is too small and traffic is heavy. Look for the school bus.","\u0627\u0644\u0623\u0631\u0636 \u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0637\u0631\u064A\u0642 \u0645\u0632\u062F\u062D\u0645. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629.")]:Ye===1?[V("Easy deliveries","\u062A\u0648\u0635\u064A\u0644 \u0623\u0633\u0647\u0644"),V("Trucks can unload off the main road. Shoppers walk farther from home.","\u064A\u0633\u0647\u0644 \u0648\u0635\u0648\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u0633\u064A\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u0633\u0648\u0642\u0648\u0646 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0633\u064A\u0631\u0627\u064B.")]:[V("Charge on the way","\u0627\u0644\u0634\u062D\u0646 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642"),V("Passing drivers can stop here. Residents travel farther, but their street stays quieter.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0639\u0627\u0628\u0631\u064A\u0646 \u0627\u0644\u0634\u062D\u0646 \u0647\u0646\u0627. \u064A\u0642\u0637\u0639 \u0627\u0644\u0633\u0643\u0627\u0646 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0648\u064A\u0628\u0642\u0649 \u0634\u0627\u0631\u0639\u0647\u0645 \u0623\u0647\u062F\u0623.")]],v=[[V("Solar roof","\u0623\u0644\u0648\u0627\u062D \u0634\u0645\u0633\u064A\u0629"),V("Power from the roof","\u0637\u0627\u0642\u0629 \u0645\u0646 \u0627\u0644\u0633\u0637\u062D"),V("The panels turn sunlight into electricity for classrooms during the school day.","\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0636\u0648\u0621 \u0627\u0644\u0634\u0645\u0633 \u0625\u0644\u0649 \u0643\u0647\u0631\u0628\u0627\u0621 \u0644\u0644\u0641\u0635\u0648\u0644 \u062E\u0644\u0627\u0644 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A.")],[V("Shaded courtyard","\u0627\u0644\u0641\u0646\u0627\u0621 \u0627\u0644\u0645\u0638\u0644\u0651\u0644"),V("A cooler walk to class","\u0637\u0631\u064A\u0642 \u0645\u0638\u0644\u0651\u0644 \u0625\u0644\u0649 \u0627\u0644\u0635\u0641"),V("Screens and trees shade the courtyard. The screens let daylight in while keeping direct sun off the windows.","\u062A\u0638\u0644\u0651\u0644 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u0648\u0627\u0644\u0645\u0634\u0631\u0628\u064A\u0627\u062A \u0627\u0644\u0641\u0646\u0627\u0621. \u062A\u0633\u0645\u062D \u0627\u0644\u0645\u0634\u0631\u0628\u064A\u0627\u062A \u0628\u062F\u062E\u0648\u0644 \u0636\u0648\u0621 \u0627\u0644\u0646\u0647\u0627\u0631 \u0648\u062A\u062D\u062C\u0628 \u0623\u0634\u0639\u0629 \u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0646 \u0627\u0644\u0646\u0648\u0627\u0641\u0630.")],[V("Electric bus","\u0627\u0644\u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629"),V("One bus, fewer cars","\u062D\u0627\u0641\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0633\u064A\u0627\u0631\u0627\u062A \u0623\u0642\u0644"),V("A shared electric bus can replace many car trips. Its shaded stop is just outside the school gate.","\u064A\u0645\u0643\u0646 \u0644\u062D\u0627\u0641\u0644\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0623\u0646 \u062A\u0642\u0644\u0651\u0644 \u0639\u062F\u062F \u0631\u062D\u0644\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A. \u0648\u0645\u0648\u0642\u0641\u0647\u0627 \u0627\u0644\u0645\u0638\u0644\u0651\u0644 \u0623\u0645\u0627\u0645 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0645\u0628\u0627\u0634\u0631\u0629\u064B.")]],m=je==="choose",f=je==="construct",M=je==="end";re("meter").hidden=!f,re("projects").innerHTML=Mt("back")+(m?V("View city","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"):V("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639")),re("projects").onclick=()=>xt(m?"end":"choose"),re("frame").classList.toggle("hasSchool",!n&&lt[0]===1);for(let T=0;T<5;T++)re("area"+T).classList.toggle("on",r&&T===yt);for(let T=0;T<(n?3:r?5:0);T++){let g=document.createElement("button"),[A,R]=(n?zx:$r)[T],U=lt.indexOf(T);g.id="pin"+T,g.className="pin"+(r&&es(T)?" good":"")+(n&&On.has(T)?" seen":"")+(r&&U>=0?" occupied":""),g.style.left=A*100+"%",g.style.top=R*100+"%",g.innerHTML=n?Mt(On.has(T)?"check":"plus"):Bi(T),Tn(g,n?v[T][0]:Bi(T)+" \xB7 "+(U>=0?h[U]:d[T])),g.setAttribute("aria-pressed",String(yt===T)),g.onclick=()=>sh(T),re("pins").append(g)}if(re("landmarks").replaceChildren(),(m||M||o||a||l)&&lt.forEach((T,g)=>{if(T<0)return;let A=document.createElement("span");A.className="landmark",A.dataset.slot=T,A.dataset.id=g,A.dir=jn?"rtl":"ltr",A.style.setProperty("--x",$r[T][0]*100+"%"),A.style.setProperty("--y",($r[T][1]-.115)*100+"%"),A.innerHTML=Mt(["book","stall","power"][g])+h[g],re("landmarks").append(A)}),re("models").replaceChildren(),n||kd().forEach((T,g)=>{if(T<0||g===0)return;let A=new Image;A.src=jr[g],A.alt=h[g],A.style.left=$r[T][0]*100+"%",A.style.top=$r[T][1]*100+"%",re("models").append(A)}),l){re("limits").hidden=!0,vn.show(h),Kr();return}if(a){re("bonusLeak").innerHTML=Mt(vn.done()?"check":"water")+(vn.done()?V("Leak repaired \xB7 Play again","\u0623\u064F\u0635\u0644\u062D \u0627\u0644\u062A\u0633\u0631\u0651\u0628 \xB7 \u0627\u0644\u0639\u0628\u064A \u0645\u062C\u062F\u062F\u0627\u064B"):V("Bonus \xB7 The Midnight Leak","\u0645\u0647\u0645\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \xB7 \u062A\u0633\u0631\u0651\u0628 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644"))+Mt("arrow"),re("limits").hidden=!0,xl.show(Qn.summary(),ih(sn(lt,hn))),Kr();return}if(o){re("limits").hidden=!0,Qn.show(lt,hn),Kr();return}let E,y,b;if(m){E=V("City plan","\u0645\u062E\u0637\u0651\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),y=mi()===0?V("What will you build first?","\u0645\u0627\u0630\u0627 \u0633\u062A\u0628\u0646\u064A\u0646 \u0623\u0648\u0644\u0627\u064B\u061F"):mi()===3?V("Review your city","\u0631\u0627\u062C\u0639\u064A \u0645\u062F\u064A\u0646\u062A\u0643\u0650"):V("What\u2019s next?","\u0645\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A\u061F"),b=mi()===0?V("Pick a project, tap a site and compare designs. Keep all four bars within their limits.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0648\u0645\u0648\u0642\u0639\u0627\u064B \u062B\u0645 \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645. \u0644\u0627 \u062A\u062A\u062C\u0627\u0648\u0632\u064A \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629."):mi()===3?V("Reopen the market or solar hub to try swapping their sites.","\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0633\u0648\u0642 \u0623\u0648 \u0627\u0644\u0645\u062D\u0637\u0629 \u0644\u062A\u062C\u0631\u0628\u0629 \u062A\u0628\u062F\u064A\u0644 \u0645\u0648\u0642\u0639\u064A\u0647\u0645\u0627."):V("Choose another project or revisit a finished one.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u062C\u062F\u064A\u062F\u0627\u064B \u0623\u0648 \u0631\u0627\u062C\u0639\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0645\u0643\u062A\u0645\u0644\u0627\u064B.");for(let T=0;T<3;T++){let g=document.createElement("button");g.id="project"+T,g.className="choice"+(lt[T]>=0?" complete":""),g.innerHTML='<img src="'+jr[T]+'" alt=""><span>'+h[T]+"</span>"+Mt(lt[T]<0?"arrow":"check"),Tn(g,h[T]+(lt[T]>=0?V(" \xB7 Built"," \xB7 \u0645\u0643\u062A\u0645\u0644"):"")),g.onclick=()=>Od(T),re("actions").append(g)}}if(r){if(E=h[Ye]+"  /  "+V("Site survey","\u062F\u0631\u0627\u0633\u0629 \u0627\u0644\u0645\u0648\u0642\u0639"),y=[V("Where should the school go?","\u0623\u064A\u0646 \u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629\u061F"),V("Where should the market go?","\u0623\u064A\u0646 \u0646\u0628\u0646\u064A \u0627\u0644\u0633\u0648\u0642\u061F"),V("Where should drivers charge?","\u0623\u064A\u0646 \u0646\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A\u061F")][Ye],b=gi?V("Trace the blue path from the mountains to the sea. Keep it clear.","\u062A\u062A\u0628\u0651\u0639\u064A \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0623\u0632\u0631\u0642 \u0645\u0646 \u0627\u0644\u062C\u0628\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0628\u062D\u0631. \u0627\u062A\u0631\u0643\u064A\u0647 \u0645\u0641\u062A\u0648\u062D\u0627\u064B."):p[Ye],lt[Ye]>=0&&Ye>0&&(b=V("Tap the other site to compare locations. Your plan stays as it is until you confirm.","\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0622\u062E\u0631 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629. \u0644\u0646 \u064A\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u062E\u0637\u0637 \u062D\u062A\u0649 \u062A\u0624\u0643\u0651\u062F\u064A \u0627\u062E\u062A\u064A\u0627\u0631\u0643\u0650.")),yt>=0){let g=lt.indexOf(yt);E=h[Ye]+"  /  "+Bi(yt)+" \xB7 "+d[yt],[y,b]=x[yt],g===Ye?(y=V("Keep the current site?","\u0647\u0644 \u062A\u064F\u0628\u0642\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A\u061F"),b=V("Your "+["school","market","charging hub"][Ye]+" is here. Return to Projects to leave the plan unchanged.","\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A. \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u062E\u0637\u0637.")):Zs(yt)?(y=V("Swap the market and chargers?","\u0647\u0644 \u062A\u0628\u062F\u0651\u0644\u064A\u0646 \u0645\u0648\u0642\u0639\u064E\u064A \u0627\u0644\u0633\u0648\u0642 \u0648\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u062D\u0646\u061F"),b=(Ye===1?yt:lt[Ye])===3?V("The market moves closer to homes. Drivers charge by the main road.","\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0633\u0648\u0642 \u0625\u0644\u0649 \u062C\u0648\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0645\u062D\u0637\u0629 \u0625\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A."):V("Chargers move closer to homes. Trucks reach the market from the main road.","\u062A\u0646\u062A\u0642\u0644 \u0627\u0644\u0645\u062D\u0637\u0629 \u0625\u0644\u0649 \u062C\u0648\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0633\u0648\u0642 \u0625\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.")):g>=0&&(y=V("This plot is in use","\u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636 \u0645\u0634\u063A\u0648\u0644\u0629"),b=V(h[g]+" is already here. Choose a free plot or reopen the project to move it.","\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0642\u0627\u0626\u0645 \u0647\u0646\u0627 \u0647\u0648 "+h[g]+". \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0634\u0627\u063A\u0631\u0627\u064B \u0623\u0648 \u0639\u0648\u062F\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639."))}let T=wn(gi?V("Hide rain path","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u0633\u0627\u0631"):V("Trace the rain","\u0645\u0633\u0627\u0631 \u0627\u0644\u0633\u064A\u0644"),()=>{Hx(),re("rain").focus({preventScroll:!0})},"rain",!es(yt));T.id="rain",T.setAttribute("aria-pressed",String(gi)),es(yt)&&(wn(V("Compare designs","\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),()=>th(!0),"arrow",!0).id="build")}f&&(E=V("Construction","\u0627\u0644\u0628\u0646\u0627\u0621")+"  /  "+Bi(Jt),y=h[Ye],b="",re("meter").setAttribute("aria-label",E),wn(V("Skip animation","\u062A\u062E\u0637\u0651\u064A \u0627\u0644\u062D\u0631\u0643\u0629"),nh,"arrow").id="skip"),s&&(E=V("Site ","\u0627\u0644\u0645\u0648\u0642\u0639 ")+Bi(Jt)+"  /  "+V("Complete","\u0645\u0643\u062A\u0645\u0644"),y=[V("The school is ready","\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u062C\u0627\u0647\u0632\u0629"),V("The market is open","\u0627\u0641\u062A\u064F\u062A\u062D \u0627\u0644\u0633\u0648\u0642"),V("The chargers are ready","\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u062D\u0646 \u062C\u0627\u0647\u0632\u0629")][Ye],b=u[Ye],wn(V("Replan","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u0648\u0642\u0639"),Gx,"redo").id="replan",Ye===0&&(wn(V("Visit school","\u0632\u0648\u0631\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629"),()=>xt("walk"),"home").id="visit"),wn(mi()===3?V("View city","\u0634\u0627\u0647\u062F\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"):V("Next project","\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A"),()=>xt(mi()===3?"end":"choose"),"arrow",!0).id="next"),n&&(E=V("School visit","\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629")+"  /  "+eh(On.size)+" / "+eh(3),y=V("What makes this school work?","\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u0645\u064A\u0651\u0632 \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u0631\u0633\u0629\u061F"),b=V("Tap the three markers to explore sunlight, shade and shared transport.","\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u062F\u0648\u0631 \u0627\u0644\u0634\u0645\u0633 \u0648\u0627\u0644\u0638\u0644 \u0648\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0645\u0634\u062A\u0631\u0643."),yt>=0&&([,y,b]=v[yt]),wn(On.size===3?V("Finish visit","\u0623\u0646\u0647\u064A \u0627\u0644\u0632\u064A\u0627\u0631\u0629"):V("Back to map","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u062E\u0631\u064A\u0637\u0629"),()=>xt(Fd),On.size===3?"check":"back",!0).id="back"),M&&(b=lt[1]===3?V("Families can walk to the market. Drivers charge by the main road. You kept the wadi and beach clear.","\u062A\u0635\u0644 \u0627\u0644\u0623\u0633\u0631 \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0633\u064A\u0631\u0627\u064B \u0648\u064A\u0634\u062D\u0646 \u0627\u0644\u0633\u0627\u0626\u0642\u0648\u0646 \u0633\u064A\u0627\u0631\u0627\u062A\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u062D\u0627\u0641\u0638\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626."):V("Residents charge near home. Trucks reach the market from the main road. You kept the wadi and beach clear.","\u064A\u0634\u062D\u0646 \u0627\u0644\u0633\u0643\u0627\u0646 \u0633\u064A\u0627\u0631\u0627\u062A\u0647\u0645 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0632\u0644 \u0648\u062A\u0635\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u062D\u0627\u0641\u0638\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626."),wn(V("Replay","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0644\u0639\u0628"),Vd,"redo").id="replay"),re("features").innerHTML=n?["Solar","Shade","Bus"].map((T,g)=>'<span class="'+(On.has(g)?"yes":"")+'">'+Mt(On.has(g)?"check":["sun","leaf","bus"][g])+V(T,["\u0627\u0644\u0634\u0645\u0633","\u0627\u0644\u0638\u0644","\u0627\u0644\u062D\u0627\u0641\u0644\u0629"][g])+"</span>").join(""):"";let w=sn(lt,hn);if(re("town").dataset.outcome=M?w.success?"balanced":"revise":"",M&&(w.success?(E=V("All four limits met  /  3 built","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629  /  \u0663 \u0645\u0634\u0627\u0631\u064A\u0639"),y=V("Your city is in balance","\u0645\u062F\u064A\u0646\u062A\u0643\u0650 \u0645\u062A\u0648\u0627\u0632\u0646\u0629"),b+=V(" Now test the power grid on a hot day."," \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0622\u0646 \u0634\u0628\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0641\u064A \u064A\u0648\u0645 \u062D\u0627\u0631\u0651."),wn(V("Review projects","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"),()=>xt("choose"),"arrow").id="review",wn(V("Heatwave test","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u062D\u0631\u0651"),()=>xt("heat"),"sun",!0).id="heatTest"):(E=V("City review  /  3 built","\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629  /  \u0663 \u0645\u0634\u0627\u0631\u064A\u0639"),y=V("Your plan needs a change","\u0645\u062E\u0637\u0651\u0637\u0643\u0650 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0639\u062F\u064A\u0644"),b=gl(w)+V(" Compare designs to bring the totals down."," \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0644\u062E\u0641\u0636 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643."),wn(V("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"),()=>xt("choose"),"back").id="visit",wn(V("Adjust designs","\u0639\u062F\u0651\u0644\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),()=>th(!1),"arrow",!0).id="review")),s&&(E=Bi(Jt)+" \xB7 "+Xs(Ye,hn[Ye])[0],w.ok||(b=gl(w)+V(" Tap the bars to adjust your plan."," \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0644\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u062E\u0637\u0637.")),w.complete&&!w.ok&&(re("next").innerHTML=V("Check plan","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u062E\u0637\u0637")+Mt("arrow"))),!n&&!f){let T=es(yt),g=T?sn(zd(),hn):w;re("limits").innerHTML=ih(g)+(T?'<span class="forecast">'+V("Preview","\u062A\u0642\u062F\u064A\u0631")+"</span>":""),Tn(re("limits"),(T?V("Preview","\u062A\u0642\u062F\u064A\u0631"):V("City totals","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"))+" \xB7 "+qx(g)+V(". Review designs",". \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645")),re("limits").onclick=()=>th(T)}re("kind").textContent=E,re("question").textContent=y,re("hint").textContent=b,f&&Bd(),Kr(i)}var ki=null,un=i=>jn?String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]):String(i),rh=["budget","power","water","leaf"],Ys=()=>[V("Budget","\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629"),V("Power","\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),V("Water","\u0627\u0644\u0645\u064A\u0627\u0647"),V("Emissions","\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A")],Ud=()=>[V("School","\u0627\u0644\u0645\u062F\u0631\u0633\u0629"),V("Market","\u0627\u0644\u0633\u0648\u0642"),V("Charging","\u0627\u0644\u0634\u062D\u0646")];function Xs(i,e){return[[[V("Basic school","\u0645\u062F\u0631\u0633\u0629 \u0639\u0627\u062F\u064A\u0629"),V("Lower cost. Classrooms use standard cooling and taps.","\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644 \u0645\u0639 \u062A\u0628\u0631\u064A\u062F \u0648\u0635\u0646\u0627\u0628\u064A\u0631 \u0639\u0627\u062F\u064A\u0629.")],[V("Shaded classrooms","\u0635\u0641\u0648\u0641 \u0645\u0638\u0644\u0651\u0644\u0629"),V("Extra window shades reduce the need for cooling.","\u0645\u0638\u0644\u0651\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629 \u0644\u0644\u0646\u0648\u0627\u0641\u0630 \u062A\u0642\u0644\u0651\u0644 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0628\u0631\u064A\u062F.")],[V("Water reuse","\u0625\u0639\u0627\u062F\u0629 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u064A\u0627\u0647"),V("Treat water from sinks to irrigate the courtyard.","\u062A\u064F\u0639\u0627\u0644\u064E\u062C \u0645\u064A\u0627\u0647 \u0627\u0644\u0645\u063A\u0627\u0633\u0644 \u0644\u0631\u064A\u0651 \u0627\u0644\u0641\u0646\u0627\u0621.")]],[[V("Basic stalls","\u0623\u0643\u0634\u0627\u0643 \u0639\u0627\u062F\u064A\u0629"),V("Low cost, with open coolers and hoses for cleaning.","\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644 \u0645\u0639 \u0628\u0631\u0651\u0627\u062F\u0627\u062A \u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u062E\u0631\u0627\u0637\u064A\u0645 \u0644\u0644\u062A\u0646\u0638\u064A\u0641.")],[V("Efficient coolers","\u0628\u0631\u0651\u0627\u062F\u0627\u062A \u0645\u0648\u0641\u0651\u0631\u0629"),V("Closed display cases keep cold air in. Low-flow taps save water.","\u062A\u062D\u0641\u0638 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0628\u0631\u0648\u062F\u0629 \u0648\u062A\u0648\u0641\u0651\u0631 \u0627\u0644\u0635\u0646\u0627\u0628\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647.")],[V("Smart washing","\u063A\u0633\u0644 \u0645\u0648\u0641\u0651\u0631"),V("Trigger sprays stop water between rinses.","\u062A\u062A\u0648\u0642\u0641 \u0645\u0631\u0634\u0651\u0627\u062A \u0627\u0644\u063A\u0633\u0644 \u0639\u0646\u062F \u062A\u0631\u0643 \u0627\u0644\u0645\u0642\u0628\u0636.")]],[[V("Basic charging","\u0634\u062D\u0646 \u0639\u0627\u062F\u064A"),V("Cars also draw grid power when the sun is low.","\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0634\u0628\u0643\u0629 \u0639\u0646\u062F \u0636\u0639\u0641 \u0636\u0648\u0621 \u0627\u0644\u0634\u0645\u0633.")],[V("Battery storage","\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0637\u0627\u0642\u0629"),V("Store spare solar power for evening charging.","\u062A\u064F\u062E\u0632\u0651\u0646 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0627\u0644\u0641\u0627\u0626\u0636\u0629 \u0644\u0644\u0634\u062D\u0646 \u0645\u0633\u0627\u0621\u064B.")],[V("Dry cleaning","\u062A\u0646\u0638\u064A\u0641 \u062C\u0627\u0641"),V("Brushes clean the panels without rinsing. Clean panels produce more power.","\u062A\u0646\u0638\u0651\u0641 \u0627\u0644\u0641\u064F\u0631\u0634 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u062F\u0648\u0646 \u0634\u0637\u0641 \u0641\u062A\u0646\u062A\u062C \u0637\u0627\u0642\u0629 \u0623\u0643\u062B\u0631.")]]][i][e]}function zd(){let i=lt.slice();return es(yt)&&(Zs(yt)&&(i[3-Ye]=lt[Ye]),i[Ye]=yt),i}function qx(i){return i.totals.map((e,t)=>Ys()[t]+" "+un(e)+" / "+un(nn[t])).join(" \xB7 ")}function gl(i){return V("Over limit \xB7 ","\u0641\u0648\u0642 \u0627\u0644\u062D\u062F\u0651 \xB7 ")+i.over.map((e,t)=>e?Ys()[t]+" +"+un(e):"").filter(Boolean).join(" \xB7 ")+"."}function ih(i){return i.totals.map((e,t)=>{let n=i.over[t]>0;return'<span data-metric="'+t+'" class="metric '+(n?"over":"")+'">'+Mt(rh[t])+'<span class="name">'+Ys()[t]+'</span><b dir="ltr">'+(n?"! ":"")+un(e)+"<small> / "+un(nn[t])+'</small></b><span class="scale"><i style="width:'+Math.min(100,e/nn[t]*100)+'%"></i></span></span>'}).join("")}function th(i){let e=i?zd():lt.slice(),n=sn(e,hn).ok?null:yl(e,hn),s=i?Ye:n?n[0]:je==="built"?Ye:e.findIndex(r=>r>=0);ki={slots:e,active:s,preview:i,values:hn.slice(),tip:null},ml(),re("planner").showModal(),document.querySelector(".sheetBody").scrollTop=0,re("plannerTitle").focus({preventScroll:!0})}function Yx(i,e,t,n){let s=is[i][0],r=is[i][e],o=un(s[1]-r[1]),a=un(s[2]-r[2]),l=[V("Lowest cost","\u0623\u0642\u0644 \u062A\u0643\u0644\u0641\u0629"),V("Saves "+o+" power points","\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u2212"+o),V("Saves "+a+" water points","\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647 \u2212"+a)][e],c;return t.ok?t.complete?c=V("Meets all four limits","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629"):n?c=n===1?V("1 way to finish","\u0637\u0631\u064A\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):n===2?V("2 ways to finish","\u0637\u0631\u064A\u0642\u062A\u0627\u0646 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):V(n+" ways to finish",un(n)+" \u0637\u0631\u0642 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):c=V("Another design must change","\u064A\u0644\u0632\u0645 \u062A\u0639\u062F\u064A\u0644 \u062A\u0635\u0645\u064A\u0645 \u0622\u062E\u0631"):c=gl(t),{benefit:l,label:c}}function ml(){let{slots:i,active:e,preview:t,values:n,tip:s}=ki,r=sn(i,n),o=re("planner");o.classList.toggle("guide",e<0),re("sheetLabel").textContent=t?V("Preview \xB7 Site ","\u0645\u0639\u0627\u064A\u0646\u0629 \xB7 \u0627\u0644\u0645\u0648\u0642\u0639 ")+Bi(yt):V("City plan","\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),re("plannerTitle").textContent=e<0?V("Your four limits","\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629"):V("Compare designs","\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),re("dismiss").innerHTML=Mt("close"),Tn(re("dismiss"),V("Cancel changes","\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A")),re("totals").innerHTML=ih(r),re("reading").textContent=e<0?V("Use up to 100 building credits. Keep grid electricity, fresh water and emissions within their limits. These are fictional game points.","\u0644\u062F\u064A\u0643\u0650 \u0661\u0660\u0660 \u0646\u0642\u0637\u0629 \u0644\u0644\u0628\u0646\u0627\u0621. \u0623\u0628\u0642\u064A \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0634\u0628\u0643\u0629 \u0648\u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0639\u0630\u0628\u0629 \u0648\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A \u0636\u0645\u0646 \u062D\u062F\u0648\u062F\u0647\u0627. \u0647\u0630\u0647 \u0646\u0642\u0627\u0637 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u0644\u0644\u0651\u0639\u0628\u0629."):V("Lower numbers use fewer points. Savings are measured against the basic design.","\u0643\u0644\u0645\u0627 \u0642\u0644\u0651\u062A \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0642\u0644\u0651 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643. \u0646\u0642\u0627\u0631\u0646 \u0627\u0644\u062A\u0648\u0641\u064A\u0631 \u0628\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0639\u0627\u062F\u064A.");let a=re("tabs"),l=re("designs");a.replaceChildren(),l.replaceChildren(),Tn(a,V("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639")),Tn(l,V("Designs","\u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645")),i.forEach((v,m)=>{if(v<0)return;let f=document.createElement("button");f.id="tab"+m,f.setAttribute("aria-pressed",String(e===m)),f.textContent=Ud()[m]+" \xB7 "+Bi(v),f.onclick=()=>{ki.active=m,ki.tip=null,ml(),re(f.id).focus({preventScroll:!0})},a.append(f)});let c=e<0?[]:xh(i,n,e),h=c.findIndex(v=>v.reason);e>=0&&Qr[e].forEach(v=>{let[m,f]=Xs(e,v),M=document.createElement("button"),E=v===n[e];M.id="option"+v,M.setAttribute("aria-pressed",String(E));let{result:y,paths:b}=c[v],w=y.rows[e],T=v===h?V("Best fit","\u0627\u0644\u0623\u0646\u0633\u0628"):"",{benefit:g,label:A}=Yx(e,v,y,b);M.dataset.fits=String(b>0),M.innerHTML='<span class="designTitle"><strong>'+m+'</strong><span class="radio">'+(E?Mt("check"):"")+'</span></span><span class="benefit">'+Mt(["budget","power","water"][v])+g+'</span><span class="explainer">'+f+'</span><span class="costs">'+w.map((R,U)=>'<span data-metric="'+U+'" title="'+Ys()[U]+'">'+Mt(rh[U])+un(R)+"</span>").join("")+'</span><span class="fit">'+Mt(b?"check":"redo")+A+(T?'<span class="best">'+Mt("star")+T+"</span>":"")+"</span>",Tn(M,m+". "+g+". "+f+" "+A+" "+T+" "+w.map((R,U)=>Ys()[U]+" "+un(R)).join(", ")),M.onclick=()=>{n[e]=v,ki.tip=null,ml(),re(M.id).focus({preventScroll:!0})},l.append(M)});let d=e<0?V("Tap a site, compare designs and build all three projects. You can revise any design for free.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0648\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0648\u0623\u0646\u062C\u0632\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629. \u064A\u0645\u0643\u0646\u0643\u0650 \u062A\u0639\u062F\u064A\u0644 \u0623\u064A \u062A\u0635\u0645\u064A\u0645 \u0645\u062C\u0627\u0646\u0627\u064B."):r.ok?r.complete?V("All four limits met. Your plan works.","\u0627\u0644\u0645\u062E\u0637\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629. \u0623\u062D\u0633\u0646\u062A\u0650!"):ss(i,n)?V("This choice leaves a way to finish. Compare the other designs before you build.","\u064A\u0645\u0643\u0646 \u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0637 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631. \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0627\u0644\u0623\u062E\u0631\u0649 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621."):V("You\u2019ll need to change a design to finish all three projects.","\u0633\u062A\u062D\u062A\u0627\u062C\u064A\u0646 \u0644\u062A\u0639\u062F\u064A\u0644 \u0623\u062D\u062F \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629."):gl(r)+" "+V("Try another design or ask for a hint.","\u062C\u0631\u0651\u0628\u064A \u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0622\u062E\u0631 \u0623\u0648 \u0627\u0637\u0644\u0628\u064A \u062A\u0644\u0645\u064A\u062D\u0627\u064B.");if(h>=0&&!r.complete&&r.ok){let v=Xs(e,h)[0],m=c[h].reason==="tie"?V("keeps the most options open for fewer credits.","\u064A\u062A\u064A\u062D \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0646 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0637 \u0628\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644."):V("leaves the most ways to finish within all four limits.","\u064A\u062A\u064A\u062D \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0646 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629.");d=(ss(i,n)?"":V("Your selection needs a change. ","\u0627\u062E\u062A\u064A\u0627\u0631\u0643\u0650 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0639\u062F\u064A\u0644. "))+v+" "+m}h>=0&&r.success&&(d=V("All four limits met. ","\u0627\u0644\u0645\u062E\u0637\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629. ")+Xs(e,h)[0]+V(" is the lowest-cost design that works with the other projects."," \u0647\u0648 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0623\u0642\u0644 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0630\u064A \u064A\u0646\u0627\u0633\u0628 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0623\u062E\u0631\u0649.")),(e===1&&i[1]===4||e===2&&i[2]===3)&&(d+=" "+V("This site adds 2 emissions points for extra driving.","\u064A\u0636\u064A\u0641 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0646\u0642\u0637\u062A\u064E\u064A \u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A \u0628\u0633\u0628\u0628 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629.")),s&&(d=Ud()[s[0]]+" \xB7 "+Xs(s[0],s[1])[0]+" \u2014 "+Xs(s[0],s[1])[1]),re("advice").textContent=d,re("advice").className=s?"tip":ss(i,n)?"":"warning";let u=h>=0?ss(i,n)?null:[e,h]:yl(i,n);s&&re("option"+s[1]).classList.add("recommended"),e>=0&&!r.ok&&(re("advice").textContent+=V(" You can revise after building."," \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621.")),re("suggest").hidden=!u||!!s,re("suggest").textContent=V("Hint","\u062A\u0644\u0645\u064A\u062D"),re("suggest").onclick=()=>{ki.active=u[0],ki.tip=u,ml(),re("option"+u[1]).focus()};let p=re("apply"),x=e<0?V("Got it","\u0641\u0647\u0645\u062A"):t&&Zs(yt)?V("Swap sites","\u0628\u062F\u0651\u0644\u064A \u0627\u0644\u0645\u0648\u0642\u0639\u064A\u0646"):t&&yt!==lt[Ye]?V("Build here","\u0627\u0628\u0646\u064A \u0647\u0646\u0627"):V("Apply designs","\u0627\u0639\u062A\u0645\u062F\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645");p.innerHTML=x+Mt("arrow"),p.onclick=()=>{if(o.close(),e<0)return;n.some((m,f)=>m!==hn[f])&&(Qn.reset(),vn.reset()),hn.splice(0,3,...n),t?Vx():(xi(),re("limits").focus({preventScroll:!0}))}}re("dismiss").onclick=()=>re("planner").close();re("planner").addEventListener("close",()=>{re("planner").open||(ki=null)});re("go").onclick=()=>xt("mission");re("begin").onclick=()=>xt("choose");re("home").onclick=()=>xt("intro");re("lang").onclick=()=>{jn=!jn,xi()};document.addEventListener("keydown",i=>{if(re("rules").open||re("planner").open||i.ctrlKey||i.metaKey||i.altKey)return;if(je==="leak"){i.key==="Escape"?xt("results"):!i.repeat&&/^[1-9]$/.test(i.key)&&vn.key(Number(i.key)-1);return}if(je==="heat"){i.key==="Escape"?xt("end"):!i.repeat&&["1","2","3"].includes(i.key)&&Qn.toggle(Number(i.key)-1);return}if(i.key==="Escape"&&je!=="intro"){xt(je==="plan"?"choose":"intro");return}if(i.repeat)return;let e="12345".indexOf(i.key);e<0||(je==="plan"||je==="walk"&&e<3?sh(e):je==="choose"&&e<3&&Od(e))});function Vd(){lt.fill(-1),hn.fill(0),Qr=no(Qr),On.clear(),xt("choose")}var vn=yh({t:V,format:un,icon:Mt,thumbs:jr,render:()=>xi(),leave:()=>xt("results"),restart:()=>{vn.reset(),xt("leak")},celebrate:()=>oh.enter("results",!0)});re("bonusLeak").onclick=()=>{vn.done()&&vn.reset(),xt("leak")};var xl=Th({t:V,format:un,icon:Mt,seen:On}),oh=Mh(re("audioToggle"),V,Mt);re("playAgain").onclick=Vd;re("inspect").onclick=()=>xt("end");re("testAgain").onclick=()=>{Qn.reset(),xt("heat")};re("schoolBonus").onclick=()=>xt("walk");var Qn=Ah({t:V,format:un,icon:Mt,thumbs:jr,back:()=>xt("end"),win:xl.award,finish:()=>xt("results"),render:()=>xi()});xi();})();
