"use strict";(()=>{var $t=[100,60,40,25],hs=[[[34,26,21,9],[42,17,21,6],[39,26,13,8]],[[25,20,18,9],[32,13,16,6],[31,20,10,7]],[[21,23,6,9],[29,13,6,5],[25,22,2,6]]];function Zt(i,e){let t=i.map((a,l)=>{if(a<0)return[0,0,0,0];let c=hs[l][e[l]].slice();return(l===1&&a===4||l===2&&a===3)&&(c[3]+=2),c}),n=$t.map((a,l)=>t.reduce((c,h)=>c+h[l],0)),s=$t.map((a,l)=>Math.max(0,n[l]-a)),r=!s.some(Boolean),o=i.every(a=>a>=0);return{rows:t,totals:n,over:s,ok:r,complete:o,success:r&&o}}function Vl(i,e){let t=i.slice();t[0]=1,t[1]<0&&(t[1]=i[2]===3?4:3),t[2]=7-t[1];let n=null;for(let a=0;a<27;a++){let l=[a%3,Math.floor(a/3)%3,Math.floor(a/9)];if(!Zt(t,l).ok)continue;let c=l.map((d,u)=>d!==e[u]&&i[u]>=0),h=c.filter(Boolean).length;(!n||h<n.score)&&(n={score:h,changes:c,candidate:l})}if(!n||!n.score)return null;let s=[0,1,2].filter(a=>n.changes[a]),r=a=>{let l=e.slice();return l[a]=n.candidate[a],Zt(i,l).over.reduce((c,h,d)=>c+h/$t[d],0)},o=s.sort((a,l)=>r(a)-r(l))[0];return[o,n.candidate[o]]}function vo(i=[],e=Math.random){let t=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],n=[];for(let s=0;s<hs.length;s++){let r=t.filter(o=>!n.includes(o)&&o.join()!==i[s]?.join());n.push(r[Math.floor(e()*r.length)])}return n}function us(i,e){let t=0;for(let n of[[1,3,4],[1,4,3]])if(!i.some((s,r)=>s>=0&&n[r]!==s))for(let s=0;s<27;s++){let r=[s%3,Math.floor(s/3)%3,Math.floor(s/9)];i.some((o,a)=>o>=0&&e[a]!==r[a])||Zt(n,r).success&&t++}return t}function kh(i,e,t){let n=hs[t].map((o,a)=>{let l=e.slice();return l[t]=a,{result:Zt(i,l),paths:us(i,l)}}),s=Math.max(...n.map(o=>o.paths)),r=n.filter(o=>o.paths===s);if(s>0){let o=r.reduce((a,l)=>a.result.totals[0]<l.result.totals[0]?a:l);o.reason=o.result.complete?"cost":r.length>1?"tie":"flexibility"}return n}var We=i=>document.getElementById(i),zh=[0,8,15,22],Gl=[5.25,11.5,18.5,29.5];function Vh({t:i,format:e,icon:t,designText:n,mix:s,placement:r,designs:o,motion:a,render:l,exit:c}){let h={slots:r,time:0,paused:!1,compare:!1},d=!1,u=0,p,x,_=We("seal").cloneNode(!0);_.removeAttribute("id"),We("impactSeal").append(_),We("skySeal").append(_.cloneNode(!0));function m(){d=!1,cancelAnimationFrame(p),We("beforeView").hidden=We("divider").hidden=!0,We("town").removeAttribute("data-shot")}function f(){m(),d=!0,u=0,h.time=a.matches?Gl[0]:0,h.compare=!1,h.paused=a.matches,h.shadow=-1,We("reveal").value=34,M()}function M(){cancelAnimationFrame(p),x=performance.now(),s.playback(h),h.paused||(p=requestAnimationFrame(A))}function A(U){if(!(!d||h.paused)){if(!document.hidden){if(h.time=Math.min(32,h.time+Math.max(0,U-x)*.001),h.time>=32){b();return}for(;h.time>=zh[u+1];)u++,E();g()}x=U,p=requestAnimationFrame(A)}}function y(){!d||h.compare||(h.paused=!h.paused,M(),l())}function b(){h.compare=!0,h.paused=!0,h.time=32,cancelAnimationFrame(p),s.enter("results",a.matches),l(),We("film").scrollTop=0,window.scrollTo(0,0),We("impactTitle").focus({preventScroll:!0})}function S(){if(u===3)return b();u===2&&We("filmFinish").focus({preventScroll:!0}),u++,h.time=h.paused?Gl[u]:zh[u]+1.5,M(),l()}function E(){We("town").dataset.shot=u;let U=u<3?u:0,D=[[i("08:00 \xB7 School","\u0660\u0668:\u0660\u0660 \xB7 \u0627\u0644\u0645\u062F\u0631\u0633\u0629"),i("The first bell","\u0627\u0644\u062C\u0631\u0633 \u0627\u0644\u0623\u0648\u0644"),i("School buses bring children to the gate.","\u062A\u064F\u0648\u0635\u0644 \u0627\u0644\u062D\u0627\u0641\u0644\u0627\u062A \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0625\u0644\u0649 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629.")],[i("12:30 \xB7 Fresh market","\u0661\u0662:\u0663\u0660 \xB7 \u0633\u0648\u0642 \u0627\u0644\u062E\u0636\u0627\u0631"),i("A market for families","\u0633\u0648\u0642 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A"),r[1]===3?i("Families can walk here from nearby homes.","\u062A\u0623\u062A\u064A \u0627\u0644\u0639\u0627\u0626\u0644\u0627\u062A \u0633\u064A\u0631\u0627\u064B \u0645\u0646 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u0642\u0631\u064A\u0628\u0629."):i("Delivery trucks reach the stalls from the main road.","\u062A\u0635\u0644 \u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.")],[i("17:00 \xB7 Solar charging","\u0661\u0667:\u0660\u0660 \xB7 \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u0634\u0645\u0633\u064A"),i("Powered by sunshine","\u0637\u0627\u0642\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0633"),i("Solar canopies shade cars while they charge.","\u062A\u064F\u0638\u0644\u0651\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0623\u062B\u0646\u0627\u0621 \u0634\u062D\u0646\u0647\u0627.")],[i("19:00 \xB7 Gulf of Oman","\u0661\u0669:\u0660\u0660 \xB7 \u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646"),i("Fujairah lights up","\u062A\u0636\u064A\u0621 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),i("Your plan kept the lights on through the heatwave.","\u0628\u0641\u0636\u0644 \u062E\u0637\u062A\u0643\u0650\u060C \u0628\u0642\u064A\u062A \u0627\u0644\u0623\u0646\u0648\u0627\u0631 \u0645\u0636\u0627\u0621\u0629 \u062E\u0644\u0627\u0644 \u0645\u0648\u062C\u0629 \u0627\u0644\u062D\u0631\u0651.")]][u],P=r[U];We("scene").style.setProperty("--stop-x",[0,26.5,0,29,48][P]+"%"),We("scene").style.setProperty("--stop-y",[0,61.5,0,82.6,27][P]+"%"),We("filmTime").textContent=D[0],We("filmTitle").textContent=D[1],We("filmDetail").textContent=u===3?D[2]:n(U,o[U])[0]+" \xB7 "+D[2],We("filmNext").hidden=u===3,We("filmNext").innerHTML=i("Next stop","\u0627\u0644\u0645\u062D\u0637\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629")+t("arrow"),We("filmFinish").textContent=i("Your impact","\u0623\u062B\u0631 \u062E\u0637\u062A\u0643\u0650"),We("filmPause").innerHTML=t(h.paused?"play":"pause")+(h.paused?i("Play","\u062A\u0634\u063A\u064A\u0644"):i("Pause","\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A")),We("filmPause").hidden=a.matches,We("filmPause").disabled=a.matches,g()}function g(){We("skySeal").hidden=h.time<26,We("filmProgress").firstElementChild.style.transform="scaleX("+h.time/32+")"}function w(){let U=We("reveal").value;We("scene").style.setProperty("--split",U+"%"),We("reveal").setAttribute("aria-valuetext",e(U)+i("% before construction","\u066A \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"))}function C(){let U=Zt(r,[0,0,0]).totals,D=Zt(r,o).totals;We("impactTag").textContent=i("Fujairah stamp earned","\u062D\u0635\u0644\u062A\u0650 \u0639\u0644\u0649 \u062E\u062A\u0645 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),We("impactTitle").textContent=i("Your city\u2019s impact","\u0623\u062B\u0631 \u0645\u062F\u064A\u0646\u062A\u0643\u0650"),We("oldLabel").textContent=i("Before","\u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"),We("newLabel").textContent=i("Your city","\u0645\u062F\u064A\u0646\u062A\u0643\u0650"),We("compareNote").textContent=i("Slide the divider to see the three sites before and after construction.","\u062D\u0631\u0651\u0643\u064A \u0627\u0644\u0641\u0627\u0635\u0644 \u0644\u0631\u0624\u064A\u0629 \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0628\u0639\u062F\u0647."),We("reveal").setAttribute("aria-label",We("compareNote").textContent);let P=[i("Grid power","\u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0634\u0628\u0643\u0629"),i("Water","\u0627\u0644\u0645\u064A\u0627\u0647"),i("Emissions","\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A"),i("Budget","\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629")];We("savings").innerHTML=[1,2,3,0].map((z,W)=>{let $=z?U[z]:$t[z],ee=D[z],K=$-ee;return'<div class="saving">'+t(["power","water","leaf","budget"][W])+"<span>"+P[W]+'</span><b dir="ltr">'+e($)+" \u2192 "+e(ee)+"</b><strong>"+e(K)+(z?i(" saved"," \u062A\u0648\u0641\u064A\u0631"):i(" left"," \u0645\u062A\u0628\u0642\u064A\u0629"))+'</strong><div><i style="width:'+100*ee/$+'%"></i></div></div>'}).join(""),We("scoreNote").textContent=i("Game points compared with basic designs on the same sites. Budget shows what remains of your 100 points.","\u0646\u0642\u0627\u0637 \u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u0642\u0627\u0631\u0646\u0629\u064B \u0628\u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0646\u0641\u0633\u0647\u0627. \u062A\u0639\u0631\u0636 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u0645\u062A\u0628\u0642\u0651\u064A \u0645\u0646 \u0623\u0635\u0644 \u0661\u0660\u0660 \u0646\u0642\u0637\u0629."),We("filmReplay").innerHTML=t("redo")+i("Tour again","\u062C\u0648\u0644\u0629 \u0623\u062E\u0631\u0649"),We("filmReport").innerHTML=i("Results","\u0627\u0644\u0646\u062A\u0627\u0626\u062C")+t("arrow"),w()}function N(U){We("chapter").textContent=i("The city comes alive","\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u062A\u0646\u0628\u0636 \u0628\u0627\u0644\u062D\u064A\u0627\u0629"),We("film").hidden=!1,We("divider").hidden=We("impact").hidden=!h.compare,We("beforeView").hidden=!h.compare||!U,We("screening").hidden=h.compare,h.compare?C():E()}return document.addEventListener("visibilitychange",()=>{x=performance.now()}),a.addEventListener("change",()=>{!d||h.compare||(a.matches&&(h.paused=!0,h.time=Gl[u],M()),l())}),We("reveal").oninput=w,We("filmPause").onclick=y,We("filmNext").onclick=S,We("filmFinish").onclick=b,We("filmReport").onclick=c,We("filmReplay").onclick=()=>{f(),s.enter("film"),l(),We("filmTitle").focus({preventScroll:!0}),window.scrollTo(0,0)},{start:f,stop:m,show:N,state:h}}var ar=[1,2,4,8];function or(i){return i<<1&15|i>>3}function Gh(i,e){return e===8&&i%3===0||e===2&&i%3===2?-1:i+[-3,1,3,-1][ar.indexOf(e)]}var wf=[[0,1,2,5,4,3,6,7,8],[0,3,6,7,4,1,2,5,8],[6,7,8,5,4,3,0,1,2],[6,3,0,1,4,7,8,5,2]];function ds({tiles:i,start:e,end:t}){let n=[],s=e,r=8;for(;s>=0&&s<9&&!n.includes(s)&&i[s]&r;){n.push(s);let o=i[s]^r;if(s===t&&o===2&&n.length===9)return{fed:n,complete:!0};r=or(or(o)),s=Gh(s,o)}return{fed:n,complete:!1}}function Hh(i,e,t=-1,n=Math.random){let s=Zt(i,e);if(!s.success)throw new Error("A balanced plan is required");let r=f=>f[Math.floor(n()*f.length)],o=r([0,1,2].filter(f=>f!==t)),a=s.rows.map(f=>f[2]),l=Math.max(6,$t[2]-s.totals[2]+2)+Math.floor(n()*4),c=a.map((f,M)=>f+(o===M?l:0)),h=r(wf),d=h[0],u=h[8],p=Array(9).fill(0);h.forEach((f,M)=>{let A=y=>ar.find(b=>Gh(f,b)===y);p[f]=(M?A(h[M-1]):8)|(M===8?2:A(h[M+1]))});let x=p.slice(),_=h.slice(),m=4+Math.floor(n()*3);for(let f=0;f<m;f++){let[M]=_.splice(Math.floor(n()*_.length),1),A=x[M]===5||x[M]===10?1:1+Math.floor(n()*3);for(let y=0;y<A;y++)x[M]=or(x[M])}return{start:d,end:u,solution:p,tiles:x,route:h,original:x.slice(),normal:a,live:c,loss:l,branch:o,total:s.totals[2]}}var Je=i=>document.getElementById(i);function Tf(i){let e=[1,2,4,8],t=["40 0","80 40","40 80","0 40"],[n,s]=e.filter(a=>i&a).map(a=>t[e.indexOf(a)]),r="M"+n+" Q40 40 "+s,o=e.map((a,l)=>i&a?'<g transform="rotate('+l*90+' 40 40)"><rect x="24" y="1" width="32" height="9" rx="2" fill="#0b222e"/><rect x="25" y="2" width="30" height="6" rx="2" fill="#ad7d46"/><path d="M27 3h26" stroke="#ffdc96" stroke-width="2"/></g>':"").join("");return'<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke-linecap="butt">'+[["#031722",27],["#577284",23],["#adc4c5",20],["#607f8a",15],["#203f51",11]].map(([a,l])=>'<path d="'+r+'" stroke="'+a+'" stroke-width="'+l+'"/>').join("")+"</g>"+o+'<path class="currentPipe" d="'+r+'" stroke-width="8" fill="none"/></svg>'}function Wh({t:i,format:e,icon:t,thumbs:n,render:s,leave:r,celebrate:o,restart:a}){let l,c="scan",h=-1,d=-1,u=!1,p,x=-1,_,m;function f(){clearTimeout(p),c==="testing"&&(c="repair")}function M(){f(),l=null,c="scan",h=d=-1,u=!1}function A(D,P){l||(m=D.slice(),l=Hh(D,P,x),x=l.branch)}function y(){return{slot:m[h],closed:c==="repair",fixed:c==="done"}}function b(D){s(),D&&Je(D)?.focus({preventScroll:!0})}function S(D){c=D,d=-1,u=!1,b("leakTitle"),Je("leakLab").scrollTop=0,D==="repair"||D==="testing"?Je("leakLab").scrollIntoView({block:"start"}):window.scrollTo(0,0)}function E(D){c==="scan"&&(h=D,b("meter"+D))}function g(D){if(c!=="repair")return;l.tiles[D]=or(l.tiles[D]),u=!1,d=-1,C(),Je("pipeHint").disabled=ds(l).complete,N();let P=Je("pipe"+D);matchMedia("(prefers-reduced-motion: reduce)").matches||P.firstChild.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:180,easing:"ease-out"})}function w(){if(c==="scan"&&h===l.branch){S("repair");return}if(c==="repair"){if(!ds(l).complete){u=!0,d=-1,C(),N();return}S("testing");let D=()=>{S("done"),o()};matchMedia("(prefers-reduced-motion: reduce)").matches?D():p=setTimeout(D,1800)}else c==="done"&&r()}function C(){let{fed:D}=ds(l),P=[i("up","\u0623\u0639\u0644\u0649"),i("right","\u064A\u0645\u064A\u0646"),i("down","\u0623\u0633\u0641\u0644"),i("left","\u064A\u0633\u0627\u0631")];for(let z=0;z<9;z++){let W=Je("pipe"+z);W.dataset.index=e(z+1),W.style.setProperty("--step",D.indexOf(z)),W.innerHTML=Tf(l.tiles[z]),W.disabled=c!=="repair",W.classList.toggle("reached",D.includes(z)),W.classList.toggle("hintPipe",d===z),W.setAttribute("aria-label",i("Pipe ","\u0623\u0646\u0628\u0648\u0628 ")+e(z+1)+" \xB7 "+ar.filter($=>l.tiles[z]&$).map($=>P[ar.indexOf($)]).join(" \xB7 ")+(D.includes(z)?i(", connected to inlet","\u060C \u0645\u062A\u0635\u0644 \u0628\u0627\u0644\u0645\u062F\u062E\u0644"):""))}Je("inlet").style.top=(Math.floor(l.start/3)+.5)/3*100+"%",Je("outlet").style.top=(Math.floor(l.end/3)+.5)/3*100+"%",Je("inlet").textContent=i("IN","\u062F\u062E\u0648\u0644"),Je("outlet").textContent=i("OUT","\u062E\u0631\u0648\u062C")}function N(){let D="",P=!1;if(c==="scan")h<0?D=i("Select a building to check its meter.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0628\u0646\u0649 \u0644\u0641\u062D\u0635 \u0639\u062F\u0651\u0627\u062F\u0647."):h===l.branch?D=i("You found the leak! Close the valve to stop the water before you repair the pipe.","\u0648\u062C\u062F\u062A\u0650 \u0627\u0644\u062A\u0633\u0631\u0651\u0628! \u0623\u063A\u0644\u0642\u064A \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u062F\u0641\u0651\u0642 \u0627\u0644\u0645\u064A\u0627\u0647 \u0642\u0628\u0644 \u0625\u0635\u0644\u0627\u062D \u0627\u0644\u0623\u0646\u0628\u0648\u0628."):(P=!0,D=i("This reading matches the plan. Look for a rise in the same row.","\u0647\u0630\u0647 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u062E\u0637\u0629. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0632\u064A\u0627\u062F\u0629 \u0641\u064A \u0627\u0644\u0635\u0641 \u0646\u0641\u0633\u0647."));else if(c==="repair"){let{fed:z,complete:W}=ds(l);P=u,W?D=i("All nine pipes connect. Run the test to restore service.","\u0627\u062A\u0635\u0644\u062A \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u062A\u0633\u0639\u0629. \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0634\u0628\u0643\u0629 \u0644\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u064A\u0627\u0647."):z.length===9?D=i("Turn the last pipe toward OUT.","\u0648\u062C\u0651\u0647\u064A \u0622\u062E\u0631 \u0623\u0646\u0628\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0645\u062E\u0631\u062C."):d>=0?D=i("Turn pipe ","\u062F\u0648\u0651\u0631\u064A \u0627\u0644\u0623\u0646\u0628\u0648\u0628 ")+e(d+1)+i(" until it connects to the next section."," \u062D\u062A\u0649 \u064A\u062A\u0635\u0644 \u0628\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u062A\u0627\u0644\u064A."):D=(u?i("Gap detected. ","\u0647\u0646\u0627\u0643 \u0641\u062C\u0648\u0629. "):"")+e(z.length)+i(" of 9 connected. Follow the blue line from IN."," \u0645\u0646 \u0669 \u0645\u062A\u0635\u0644\u0629. \u0627\u062A\u0628\u0639\u064A \u0627\u0644\u062E\u0637 \u0627\u0644\u0623\u0632\u0631\u0642 \u0645\u0646 \u0627\u0644\u0645\u062F\u062E\u0644.")}else c==="testing"?D=i("Valve reopening. Checking all three meters\u2026","\u064A\u064F\u0641\u062A\u062D \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0627\u0644\u0622\u0646 \u0648\u064A\u062C\u0631\u064A \u0641\u062D\u0635 \u0627\u0644\u0639\u062F\u0651\u0627\u062F\u0627\u062A\u2026"):D=_[l.branch]+i(" \xB7 Supply restored. All three readings match the plan."," \xB7 \u0639\u0627\u062F\u062A \u0627\u0644\u0645\u064A\u0627\u0647. \u0627\u0644\u0642\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u062E\u0637\u0629.");Je("leakStatus").textContent=D,Je("leakStatus").classList.toggle("warn",P)}function U(D){_=D;let P=c==="scan",z=c==="done",W=c==="testing",{branch:$,total:ee,loss:K,normal:Q,live:se}=l;Je("town").dataset.hour=z?0:2,Je("town").dataset.outcome=c,Je("chapter").textContent=i("Bonus mission","\u0645\u0647\u0645\u0629 \u0625\u0636\u0627\u0641\u064A\u0629"),Je("labTag").innerHTML=t(z?"sun":"moon")+i(z?"06:00 / Morning report":"00:00 / The Midnight Leak",z?"\u0660\u0666:\u0660\u0660 / \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0635\u0628\u0627\u062D":"\u0660\u0660:\u0660\u0660 / \u062A\u0633\u0631\u0651\u0628 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644"),Je("leakTitle").textContent=P?i("Where\u2019s the leak?","\u0623\u064A\u0646 \u0627\u0644\u062A\u0633\u0631\u0651\u0628\u061F"):z?i("Water restored","\u0639\u0627\u062F\u062A \u0627\u0644\u0645\u064A\u0627\u0647"):W?i("Testing the line","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628"):i("Reconnect the pipe","\u0623\u0639\u064A\u062F\u064A \u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0623\u0646\u0628\u0648\u0628"),Je("labIntro").textContent=P?i("Compare today\u2019s water use with the plan. Tap the building that used more water than expected.","\u0642\u0627\u0631\u0646\u064A \u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u064A\u0648\u0645 \u0628\u0627\u0644\u062E\u0637\u0629. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0628\u0646\u0649 \u0627\u0644\u0630\u064A \u0627\u0633\u062A\u0647\u0644\u0643 \u0645\u064A\u0627\u0647\u064B\u0627 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0642\u0651\u0639."):z?i("You saved ","\u0648\u0641\u0651\u0631\u062A\u0650 ")+e(K)+i(" water points. An unexpected rise in water use can reveal a leak."," \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u064A\u0627\u0647. \u0642\u062F \u064A\u0643\u0634\u0641 \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0639\u0646 \u062A\u0633\u0631\u0651\u0628."):W?i("Watch the water reach the outlet.","\u0631\u0627\u0642\u0628\u064A \u0648\u0635\u0648\u0644 \u0627\u0644\u0645\u064A\u0627\u0647 \u0625\u0644\u0649 \u0627\u0644\u0645\u062E\u0631\u062C."):i("The valve is closed. Tap pipes to rotate them. Connect IN to OUT through all nine pieces.","\u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0645\u063A\u0644\u0642. \u0627\u0636\u063A\u0637\u064A \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628. \u0627\u0631\u0628\u0637\u064A \u0627\u0644\u0645\u062F\u062E\u0644 \u0628\u0627\u0644\u0645\u062E\u0631\u062C \u0639\u0628\u0631 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u0633\u0639."),Je("labBack").innerHTML=t("back")+i("Report","\u0627\u0644\u062A\u0642\u0631\u064A\u0631"),Je("leakTotals").innerHTML=t("water")+"<span>"+i("City water","\u0645\u064A\u0627\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629")+'</span><b dir="ltr">'+(z?e(ee+K)+" \u2192 ":"")+e(z?ee:ee+K)+" <small>/ "+e($t[2])+"</small></b>",Je("leakTotals").hidden=!P&&!z,Je("meters").hidden=!P&&!z,Je("pipeBench").hidden=P||z,Je("leakStep").innerHTML=[i("Find","\u0627\u0643\u062A\u0634\u0641\u064A"),i("Repair","\u0623\u0635\u0644\u062D\u064A"),i("Test","\u0627\u062E\u062A\u0628\u0631\u064A")].map((Me,ve)=>'<span class="'+(ve<(P?0:c==="repair"?1:W?2:3)?"past":ve===(P?0:c==="repair"?1:2)?"present":"")+'">'+e(ve+1)+" \xB7 "+Me+"</span>").join(""),Je("meterNames").innerHTML="<span>"+i("Building","\u0627\u0644\u0645\u0628\u0646\u0649")+"</span><span>"+i("Plan","\u0627\u0644\u062E\u0637\u0629")+"</span><span>"+i("Now","\u0627\u0644\u0622\u0646")+"</span>",_.forEach((Me,ve)=>{let Ge=Je("meter"+ve);Ge.innerHTML='<span><img alt="" src="'+n[ve]+'">'+Me+"</span><b>"+e(Q[ve])+"</b><b>"+e(z?Q[ve]:se[ve])+"</b>",Ge.setAttribute("aria-pressed",String(h===ve)),Ge.disabled=!P}),!P&&!z&&C(),Je("pipeLocation").textContent=_[$]+i(W?" \xB7 Pressure test":" \xB7 Valve closed",W?" \xB7 \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0636\u063A\u0637":" \xB7 \u0627\u0644\u0635\u0645\u0651\u0627\u0645 \u0645\u063A\u0644\u0642"),Je("pipeHint").textContent=i("Hint","\u062A\u0644\u0645\u064A\u062D"),Je("pipeReset").textContent=i("Reset pipes","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628"),Je("pipeHint").disabled=W||ds(l).complete,Je("pipeReset").disabled=W,Je("labGo").disabled=W||P&&h!==$,Je("labGo").innerHTML=(P?i("Close valve","\u0623\u063A\u0644\u0642\u064A \u0627\u0644\u0635\u0645\u0651\u0627\u0645"):z?i("Back to results","\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"):W?i("Testing\u2026","\u062C\u0627\u0631\u064D \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u2026"):i("Test repair","\u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0625\u0635\u0644\u0627\u062D"))+t("arrow"),Je("labRetry").hidden=!z,Je("labRetry").textContent=i("New leak","\u062A\u0633\u0631\u0651\u0628 \u062C\u062F\u064A\u062F"),N(),document.querySelectorAll("#utilityMap [data-site]").forEach(Me=>Me.classList.toggle("chosenLine",Number(Me.dataset.site)===m[h])),document.querySelectorAll(".landmark").forEach(Me=>Me.classList.toggle("meterTarget",Number(Me.dataset.id)===h))}Je("labBack").onclick=r,Je("labGo").onclick=w,Je("labRetry").onclick=a,Je("pipeHint").onclick=()=>{d=l.route.find(D=>l.tiles[D]!==l.solution[D])??-1,u=!1,C(),N(),d>=0&&Je("pipe"+d).focus({preventScroll:!0})},Je("pipeReset").onclick=()=>{l.tiles=l.original.slice(),d=-1,u=!1,C(),Je("pipeHint").disabled=!1,N()};for(let D=0;D<9;D++){let P=document.createElement("button");P.id="pipe"+D,P.onclick=()=>g(D),Je("pipeTiles").append(P)}for(let D=0;D<3;D++)Je("meter"+D).onclick=()=>E(D);return{begin:A,show:U,clear:f,reset:M,state:y,done:()=>c==="done",key(D){c==="scan"&&D<3?E(D):c==="repair"&&g(D)}}}function Xh(i,e,t){let n=["coastscore","grid","build","reward","skyline"].map(_=>document.getElementById(_+"Audio")),s=window.AudioContext||window.webkitAudioContext,r,o=!1,a=!1,l=!1,c="intro",h;try{a=localStorage.getItem("fujairah2050:mute")==="1"}catch{}function d(){let _=a?e("Turn sound on","\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A"):e("Mute sound","\u0643\u062A\u0645 \u0627\u0644\u0635\u0648\u062A");i.title=_,i.setAttribute("aria-label",_),i.innerHTML=t(a?"quiet":"sound")}function u(){if(!l){l=!0;try{s&&(h=new s)}catch{}for(let _ of n)_.src=_.dataset.src,h&&(_.level=h.createGain(),_.level.gain.value=0,h.createMediaElementSource(_).connect(_.level).connect(h.destination))}}function p(_,m,f){if(!h){_.volume=m;return}let M=_.level.gain,A=h.currentTime;M.cancelScheduledValues(A),M.setValueAtTime(M.value,A),M.linearRampToValueAtTime(m,A+f)}function x(_=!1){if(!l)return;let m=a||document.hidden;h&&!m&&h.state!=="running"&&h.resume().catch(()=>{});let f=c==="heat"||c==="leak";n.forEach((M,A)=>{clearTimeout(M.stopTimer);let y=A<2||A===4,b=m?0:[f||c==="film"?0:c==="results"?.23:.45,f?.52:0,c==="construct"?.36:0,c==="results"&&_?.65:0,c==="film"&&!o?.63:0][A];b?(y||(M.currentTime=0),A===4&&M.paused&&r&&Math.abs(M.currentTime-r.time)>.15&&(M.currentTime=r.time),p(M,b,y?.6:.015),M.paused&&M.play().catch(()=>{})):M.paused||(m||!y||A===4&&o?(M.pause(),p(M,0,0)):(p(M,0,.48),M.stopTimer=setTimeout(()=>M.pause(),510)))})}return i.onclick=()=>{a=!a;try{localStorage.setItem("fujairah2050:mute",a?"1":"0")}catch{}a||u(),x(),d()},document.addEventListener("visibilitychange",()=>x()),window.addEventListener("pagehide",()=>n.forEach(_=>{clearTimeout(_.stopTimer),_.pause()})),window.addEventListener("pageshow",()=>x()),{label:d,playback(_){r=_,o=_.paused;let m=n[4];l&&m.readyState>0&&(m.currentTime=_.time),c==="film"&&x()},enter(_,m){c=_,!a&&c==="mission"&&u(),x(m)}}}var qh="sevenEmirates:fujairah2050:best:v1";function yo(){try{let i=localStorage.getItem(qh);return i&&/^[123]$/.test(i)?Number(i):0}catch{return 0}}function Yh(i){if(!Number.isInteger(i)||i<1||i>3)return 0;try{let e=yo();return e>=i?e:(localStorage.setItem(qh,String(i)),yo())}catch{return 0}}var Hl=[8,14,19],Xn=$t[1],Mo=[[0,-9,0],[0,-7,-5],[8,-5,-10]];function Zh(i,e,t){let n=Zt(i,e),s=n.totals[1],r=[s-10,s+15-(e[0]===1?4:0)-(e[1]===1?3:0),s+9-(e[2]===1?5:0)],o=r.map((d,u)=>t.reduce((p,x,_)=>p+(x?Mo[_][u]:0),d)),a=Math.max(...o),l=o.indexOf(a),c=t.filter(Boolean).length,h=n.success&&c<=2&&a<=Xn;return{before:r,demand:o,peak:a,worst:l,used:c,success:h}}function Jh({t:i,format:e,icon:t,seen:n}){let s=_=>document.getElementById(_),r=/^https?:$/.test(location.protocol),o=new URLSearchParams(location.search).get("from")==="book",a="/eco-journey?chapter=fujairah",l="/games/uae-eco-missions/index.html",c=_=>"\u2066"+e(_+"/3")+"\u2069",h=()=>[i("Build within all four limits and pass the heatwave test.","\u0627\u0644\u062A\u0632\u0645\u064A \u0628\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u0648\u0627\u062C\u062A\u0627\u0632\u064A \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u062D\u0631\u0651."),i("Explore all three markers on the school visit.","\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u064A \u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629."),i("Keep all three power readings at 59 or less to leave room for extra demand.","\u0648\u0641\u0651\u0631\u064A \u0646\u0642\u0637\u0629 \u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0641\u064A \u0643\u0644 \u0642\u0631\u0627\u0621\u0629. \u0627\u062C\u0639\u0644\u064A \u0627\u0644\u062D\u062F\u0651 \u0627\u0644\u0623\u0642\u0635\u0649 \u0665\u0669.")],d;function u(){let _=yo();s("rewards").innerHTML=t("star")+(_?i("Best \xB7 ","\u0627\u0644\u0623\u0641\u0636\u0644 \xB7 ")+c(_):i("Stars","\u0627\u0644\u0646\u062C\u0648\u0645")),s("rulesTitle").textContent=i("Earn your Fujairah stamp","\u0627\u0643\u0633\u0628\u064A \u062E\u062A\u0645 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),s("rulesIntro").textContent=i("The first star earns your stamp. Try again as often as you like to earn the other two.","\u062A\u0645\u0646\u062D\u0643\u0650 \u0627\u0644\u0646\u062C\u0645\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0627\u0644\u062E\u062A\u0645. \u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0645\u062A\u0649 \u0634\u0626\u062A\u0650 \u0644\u0643\u0633\u0628 \u0627\u0644\u0646\u062C\u0645\u062A\u064A\u0646 \u0627\u0644\u0623\u062E\u0631\u064A\u064A\u0646."),s("rulesList").innerHTML=h().map(m=>"<li>"+m+"</li>").join(""),s("returnLink").hidden=!r,s("returnLink").href=o?a:l,s("returnLink").textContent=o?i("Travel book","\u0643\u062A\u0627\u0628 \u0627\u0644\u0631\u062D\u0644\u0629"):i("All missions","\u0643\u0644 \u0627\u0644\u0645\u0647\u0645\u0627\u062A"),s("closeRules").textContent=i("Got it","\u0641\u0647\u0645\u062A")}s("rewards").onclick=()=>s("rules").showModal(),s("closeRules").onclick=()=>s("rules").close();function p(_){if(!_?.success)return;let m=[!0,n.size===3,_.peak<Xn],f=m.filter(Boolean).length;d={earned:m,stars:f,best:Yh(f)}}function x(_,m){let{earned:f,stars:M,best:A}=d;s("town").dataset.outcome="passed",s("town").dataset.hour="2",s("chapter").textContent=i("Mission complete","\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629"),s("badgeTitle").textContent=i("Fujairah game stamp","\u062E\u062A\u0645 \u0644\u0639\u0628\u0629 \u0627\u0644\u0641\u062C\u064A\u0631\u0629"),s("grade").textContent=e(M+"/3"),s("stampTitle").textContent=i("City planner","\u0645\u062E\u0637\u0651\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),s("recap").textContent=i("Peak grid demand fell from ","\u0627\u0646\u062E\u0641\u0636\u062A \u0630\u0631\u0648\u0629 \u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629 \u0645\u0646 ")+e(Math.max(..._.before))+i(" to "," \u0625\u0644\u0649 ")+e(_.peak)+i(" points. All three projects stayed within the city\u2019s limits."," \u0646\u0642\u0637\u0629. \u0628\u0642\u064A\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0636\u0645\u0646 \u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062F\u064A\u0646\u0629.");let y=[i("All four limits met. Power stayed on.","\u0627\u0644\u062A\u0632\u0645\u062A\u0650 \u0628\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u0648\u0627\u0633\u062A\u0645\u0631\u0651 \u0627\u0644\u062A\u064A\u0627\u0631."),i("You explored solar power, shade and the school bus.","\u0627\u0643\u062A\u0634\u0641\u062A\u0650 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0648\u0627\u0644\u0638\u0644 \u0648\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0645\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629."),i("You left power to spare at every check.","\u0648\u0641\u0651\u0631\u062A\u0650 \u0637\u0627\u0642\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \u0641\u064A \u0643\u0644 \u0642\u0631\u0627\u0621\u0629.")],b=h();s("earned").innerHTML=f.map((S,E)=>'<li class="'+(S?"awarded":"openGoal")+'">'+t("star")+"<span>"+(S?y[E]:b[E])+"</span></li>").join(""),s("saved").textContent=A?i("Best on this browser \xB7 ","\u0623\u0641\u0636\u0644 \u0646\u062A\u064A\u062C\u0629 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \xB7 ")+c(A):i("Stamp earned. This browser couldn\u2019t save it.","\u062D\u0635\u0644\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u062E\u062A\u0645. \u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638\u0647 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D."),s("schoolBonus").hidden=f[1],s("schoolBonus").textContent=i("Visit school","\u0632\u0648\u0631\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629")+" \xB7 "+c(n.size),s("passport").hidden=s("missions").hidden=!r,s("passport").href=a,s("missions").href=l,s("passport").innerHTML=i("Travel book","\u0643\u062A\u0627\u0628 \u0627\u0644\u0631\u062D\u0644\u0629")+t("arrow"),s("missions").textContent=i("All missions","\u0643\u0644 \u0627\u0644\u0645\u0647\u0645\u0627\u062A"),s("inspect").textContent=i("Review city","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),s("testAgain").textContent=i("Test again","\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"),s("playAgain").textContent=i("Replay","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0644\u0639\u0628"),s("finalTotals").innerHTML=m}return{menu:u,award:p,show:x}}function $h({t:i,format:e,icon:t,thumbs:n,back:s,finish:r,win:o,render:a}){let l=C=>document.getElementById(C),c=[!1,!1,!1],h=1,d="plan",u,p=!1,x="",_;function m(){clearTimeout(u),d==="running"&&(d="plan")}function f(){m(),c.fill(!1),h=1,d="plan",p=!1,x=""}function M(){return{hour:h,moves:c.slice()}}let A=C=>e(String(Hl[C]).padStart(2,"0")+":00");function y(C){a(),C&&l(C)?.focus({preventScroll:!0})}function b(C){d==="running"||d==="won"||(p=!c[C]&&_.used===2,p||(c[C]=!c[C],d="plan",h=C===2?2:1),y("move"+C))}function S(C){d!=="running"&&(h=C,y("hour"+C),l("scene").getBoundingClientRect().top<0&&window.scrollTo(0,0))}function E(){if(d==="running"){g();return}if(d==="won"){r();return}if(p=!1,matchMedia("(prefers-reduced-motion: reduce)").matches){g();return}d="running",h=0,y(),window.scrollTo(0,0),l("summer").scrollTop=0;function C(){if(++h>2){g();return}y(),u=setTimeout(C,1550)}u=setTimeout(C,1450)}function g(){m(),d=_.success?"won":"retry",_.success&&o(_),h=_.success?2:_.worst,y("runDay"),d==="won"?(l("dayTitle").focus({preventScroll:!0}),window.scrollTo(0,0),l("summer").scrollTop=0):l("runDay").scrollIntoView({block:"nearest"})}function w(C,N){let U=C.join()+":"+N.join();x!==U&&(f(),x=U),_=Zh(C,N,c);let{used:D,peak:P,worst:z,before:W,demand:$}=_,ee=d==="won",K=d==="running",Q=d==="retry";l("town").dataset.outcome=d,l("town").dataset.hour=h,l("chapter").textContent=i("Summer test","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0635\u064A\u0641"),l("dayLabel").innerHTML=t("sun")+i("Heatwave  /  44\xB0C","\u0645\u0648\u062C\u0629 \u062D\u0631\u0651  /  \u0664\u0664\xB0\u0645"),l("dayTitle").textContent=ee?i("You kept the lights on!","\u0623\u0628\u0642\u064A\u062A\u0650 \u0627\u0644\u0623\u0646\u0648\u0627\u0631 \u0645\u0636\u0627\u0621\u0629!"):i("Keep the power on","\u062D\u0627\u0641\u0638\u064A \u0639\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),l("dayIntro").textContent=ee?c[2]?i("Charging earlier raised morning demand but eased the evening peak. Tap a time to compare.","\u0632\u0627\u062F \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u0645\u0628\u0643\u0651\u0631 \u0627\u0644\u0637\u0644\u0628 \u0635\u0628\u0627\u062D\u0627\u064B \u0648\u062E\u0641\u0651\u0641 \u0627\u0644\u0636\u063A\u0637 \u0645\u0633\u0627\u0621\u064B. \u0627\u062E\u062A\u0627\u0631\u064A \u0648\u0642\u062A\u0627\u064B \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629."):i("Less cooling reduced the strain on the grid. Tap a time to compare.","\u062E\u0641\u0651\u0636\u062A\u0650 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u0641\u062E\u0641\u0651 \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629. \u0627\u062E\u062A\u0627\u0631\u064A \u0648\u0642\u062A\u0627\u064B \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629."):i("AC units need more power in today\u2019s heat. Choose up to two actions to keep all three readings at 60 or less.","\u064A\u062D\u062A\u0627\u062C \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u0625\u0644\u0649 \u0643\u0647\u0631\u0628\u0627\u0621 \u0623\u0643\u062B\u0631 \u0627\u0644\u064A\u0648\u0645. \u0627\u062E\u062A\u0627\u0631\u064A \u0625\u062C\u0631\u0627\u0621\u064A\u0646 \u0643\u062D\u062F \u0623\u0642\u0635\u0649 \u0644\u062A\u0628\u0642\u0649 \u0643\u0644 \u0642\u0631\u0627\u0621\u0629 \u0639\u0646\u062F \u0666\u0660 \u0646\u0642\u0637\u0629 \u0623\u0648 \u0623\u0642\u0644."),l("clockLabel").textContent=i("Grid demand","\u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),l("ceiling").textContent=i("Limit 60","\u0627\u0644\u062D\u062F\u0651 \u0666\u0660"),l("daySlots").innerHTML=$.map((ve,Ge)=>{let Oe=ve>Xn,O=Oe?i("Over by ","\u062A\u062C\u0627\u0648\u0632 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(ve-Xn):i("Within limit","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0651");return'<button type="button" id="hour'+Ge+'" data-over="'+Oe+'" aria-pressed="'+(h===Ge)+'" '+(K?"disabled":"")+'><span dir="ltr">'+A(Ge)+'</span><b dir="ltr">'+e(ve)+'</b><span class="track"><i style="width:'+ve/80*100+'%"></i></span><small>'+O+"</small></button>"}).join(""),Hl.forEach((ve,Ge)=>l("hour"+Ge).onclick=()=>S(Ge));let se=[[i("Lower classroom blinds","\u0623\u063A\u0644\u0642\u064A \u0633\u062A\u0627\u0626\u0631 \u0627\u0644\u0635\u0641\u0648\u0641"),i("Block direct sun so the AC works less.","\u0627\u062D\u062C\u0628\u064A \u0627\u0644\u0634\u0645\u0633 \u0644\u062A\u062E\u0641\u064A\u0641 \u0639\u0645\u0644 \u0627\u0644\u0645\u0643\u064A\u0651\u0641\u0627\u062A.")],[i("Close cold-room doors","\u0623\u063A\u0644\u0642\u064A \u0623\u0628\u0648\u0627\u0628 \u063A\u0631\u0641 \u0627\u0644\u062A\u0628\u0631\u064A\u062F"),i("Keep cold air inside the food store.","\u0627\u062D\u062A\u0641\u0638\u064A \u0628\u0627\u0644\u0647\u0648\u0627\u0621 \u0627\u0644\u0628\u0627\u0631\u062F \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062E\u0632\u0646.")],[i("Charge cars earlier","\u0642\u062F\u0651\u0645\u064A \u0645\u0648\u0639\u062F \u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A"),i("Use morning sunshine instead of charging at peak times.","\u0627\u0633\u062A\u0641\u064A\u062F\u064A \u0645\u0646 \u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D \u0644\u0644\u0634\u062D\u0646 \u0628\u0639\u064A\u062F\u0627\u064B \u0639\u0646 \u0623\u0648\u0642\u0627\u062A \u0627\u0644\u0630\u0631\u0648\u0629.")]];l("moveLabel").textContent=ee?i("Your response","\u0625\u062C\u0631\u0627\u0621\u0627\u062A\u0643\u0650"):i("Choose actions","\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A"),l("remaining").textContent=e(D)+i(" of 2 selected"," \u0645\u0646 \u0662"),l("moves").innerHTML=se.map(([ve,Ge],Oe)=>{let O=Mo[Oe].map((I,L)=>I?'<span dir="ltr" class="'+(I>0?"added":"saved")+'">'+A(L)+" "+(I>0?"+":"\u2212")+e(Math.abs(I))+"</span>":"").join("");return'<button id="move'+Oe+'" aria-pressed="'+c[Oe]+'" '+(K||ee?"disabled":"")+'><img src="'+n[Oe]+'" alt=""><span class="moveCopy"><strong>'+ve+"</strong><span>"+Ge+'</span><span class="deltas">'+O+'</span></span><span class="moveCheck">'+t(c[Oe]?"check":"plus")+"</span></button>"}).join(""),c.forEach((ve,Ge)=>l("move"+Ge).onclick=()=>b(Ge));let Me;p?Me=i("Both actions are in use. Tap a selected action to remove it first.","\u0627\u062E\u062A\u0631\u062A\u0650 \u0625\u062C\u0631\u0627\u0621\u064A\u0646. \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0623\u062D\u062F\u0647\u0645\u0627 \u0644\u0625\u0644\u063A\u0627\u0626\u0647 \u0623\u0648\u0644\u0627\u064B."):K?Me=i("Testing the grid at ","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0634\u0628\u0643\u0629 \u0639\u0646\u062F ")+A(h):ee?Me=i("Peak demand fell from ","\u0627\u0646\u062E\u0641\u0636\u062A \u0630\u0631\u0648\u0629 \u0627\u0644\u0637\u0644\u0628 \u0645\u0646 ")+e(Math.max(...W))+i(" to "," \u0625\u0644\u0649 ")+e(P)+i(" points."," \u0646\u0642\u0637\u0629."):Q?Me=A(z)+i(" is still over by "," \u0645\u0627 \u0632\u0627\u0644 \u0627\u0644\u062A\u062C\u0627\u0648\u0632 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(P-Xn)+". "+(z===2?i("Try moving charging to the morning.","\u062C\u0631\u0651\u0628\u064A \u0646\u0642\u0644 \u0627\u0644\u0634\u062D\u0646 \u0625\u0644\u0649 \u0627\u0644\u0635\u0628\u0627\u062D."):i("Look for a bigger afternoon saving.","\u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u062A\u0648\u0641\u064A\u0631 \u0623\u0643\u0628\u0631 \u0628\u0639\u062F \u0627\u0644\u0638\u0647\u0631.")):_.success?Me=i("Forecast within limits. Run the day to check.","\u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0651. \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u064A\u0648\u0645 \u0644\u0644\u062A\u0623\u0643\u0651\u062F."):Me=i("Cut at least ","\u062E\u0641\u0651\u0636\u064A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0628\u0645\u0642\u062F\u0627\u0631 ")+e(P-Xn)+i(P-Xn===1?" point at ":" points at "," \u0639\u0646\u062F ")+A(z)+(D===2?i(". Tap an action to undo it.",". \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0625\u062C\u0631\u0627\u0621 \u0644\u0625\u0644\u063A\u0627\u0626\u0647."):""),l("dayAdvice").textContent=Me,l("dayAdvice").className=p||Q?"warn":"",l("runDay").innerHTML=(ee?i("See results","\u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"):K?i("Skip to result","\u062A\u062E\u0637\u0651\u064A \u0627\u0644\u0639\u0631\u0636"):Q?i("Test again","\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"):i("Run the day","\u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u064A\u0648\u0645"))+t("arrow"),l("runDay").onclick=E,l("leaveDay").innerHTML=t("back")+i("City","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"),l("leaveDay").onclick=s,l("daySky").innerHTML=t(h===2?"moon":"sun")+'<b dir="ltr">'+A(h)+"</b><span>"+[i("Morning","\u0627\u0644\u0635\u0628\u0627\u062D"),i("Afternoon","\u0628\u0639\u062F \u0627\u0644\u0638\u0647\u0631"),i("Evening","\u0627\u0644\u0645\u0633\u0627\u0621")][h]+"</span>",l("demandNow").innerHTML=t("power")+"<span>"+i("Before","\u0642\u0628\u0644")+" <b>"+e(W[h])+"</b></span>"+t("arrow")+"<span>"+i("Now","\u0627\u0644\u0622\u0646")+" <b>"+e($[h])+"</b></span>",l("demandNow").dataset.over=$[h]>Xn,document.querySelectorAll(".landmark").forEach(ve=>{let Ge=Number(ve.dataset.id);ve.dataset.applied=c[Ge];let Oe=c[Ge]?Mo[Ge][h]:0;Oe&&(ve.innerHTML+='<b dir="ltr">'+(Oe>0?"+":"\u2212")+e(Math.abs(Oe))+"</b>")})}return{show:w,stop:m,reset:f,snapshot:M,toggle:b,summary:()=>_}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pu=0,Ec=1,Lu=2;var ts=1,Du=2,Ys=3,ki=0,hn=1,nn=2,ei=0,Zs=1,zi=2,Cc=3,Rc=4,Nu=5;var ns=100,Uu=101,Fu=102,Ou=103,Bu=104,ku=200,zu=201,Vu=202,Gu=203,Ic=204,Pc=205,Hu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,Jo=0,$o=1,Ko=2,Ls=3,jo=4,Qo=5,ea=6,ta=7,Lc=0,ju=1,Qu=2,Bn=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,kc=7;var zc=300,Vi=301,is=302,Fa=303,Oa=304,jr=306,Ds=1e3,Zn=1001,na=1002,Xt=1003,ed=1004;var Qr=1005;var Ut=1006,Ba=1007;var ti=1008;var gn=1009,Vc=1010,Gc=1011,Js=1012,ka=1013,kn=1014,Rn=1015,zn=1016,za=1017,Va=1018,$s=1020,Hc=35902,Wc=35899,Xc=1021,qc=1022,In=1023,Jn=1026,Gi=1027,Ga=1028,Ha=1029,Hi=1030,Wa=1031;var Xa=1033,eo=33776,to=33777,no=33778,io=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,$a=36196,Ka=37492,ja=37496,Qa=37488,el=37489,so=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,vl=36283,yl=36284,ro=36285,Ml=36286;var yr=2300,ia=2301,Yo=2302,_c=2303,vc=2400,yc=2401,Mc=2402;var td=3200;var Sl=0,nd=1,yi="",ln="srgb",Mr="srgb-linear",Sr="linear",gt="srgb";var Zo=7680;var id=519,sd=512,rd=513,od=514,bl=515,ad=516,ld=517,wl=518,cd=519,Yc=35044;var Zc="300 es",Un=2e3,Ns=2001;function Af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=br("canvas");return i.style.display="block",i}var Kh={},Us=null;function wr(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function ud(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=ud(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=ud(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function es(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,He(...i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fd={[Jo]:$o,[Ko]:ea,[jo]:ta,[Ls]:Qo,[$o]:Jo,[ea]:Ko,[ta]:jo,[Qo]:Ls},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,sa=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Cf(i,e){return(i%e+e)%e}function Xl(i,e,t){return(1-t)*i+t*e}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var eh=class eh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eh.prototype.isVector2=!0;var Ie=eh,Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+d*_;m<0&&(u=-u,p=-p,x=-x,_=-_,m=-m);let f=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);f=Math.sin(f*M)/A,a=Math.sin(a*M)/A,l=l*f+u*a,c=c*f+p*a,h=h*f+x*a,d=d*f+_*a}else{l=l*f+u*a,c=c*f+p*a,h=h*f+x*a,d=d*f+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*d+l*p-c*u,e[t+1]=l*x+h*u+c*d-a*p,e[t+2]=c*x+h*p+a*u-l*d,e[t+3]=h*x-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},th=class th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};th.prototype.isVector3=!0;var F=th,ql=new F,jh=new Kn,nh=class nh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],_=s[0],m=s[3],f=s[6],M=s[1],A=s[4],y=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*_+a*M+l*b,r[3]=o*m+a*A+l*S,r[6]=o*f+a*y+l*E,r[1]=c*_+h*M+d*b,r[4]=c*m+h*A+d*S,r[7]=c*f+h*y+d*E,r[2]=u*_+p*M+x*b,r[5]=u*m+p*A+x*S,r[8]=u*f+p*y+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,x=t*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nh.prototype.isMatrix3=!0;var Ze=nh,Yl=new Ze,Qh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:Sr,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var ot=Rf();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=br("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},If=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Pf=0,Jl=new F,cn=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ut,o=ti,a=In,l=gn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Di(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=zc;cn.DEFAULT_ANISOTROPY=1;var ih=class ih{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(p+1)/2,b=(f+1)/2,S=(h+u)/4,E=(d+_)/4,g=(x+m)/4;return A>y&&A>b?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=E/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=g/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=g/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ih.prototype.isVector4=!0;var Pt=ih,oa=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new cn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ua=class Ua{constructor(e,t,n,s,r,o,a,l,c,h,d,u,p,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,p,x,_,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,p,x,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=x,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ua().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*d,x=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+x*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,x=c*h,_=c*d;t[0]=u+_*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,x=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,x=a*h,_=a*d;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=x*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+x,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lf,e,Df)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),So.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=So.x,s[8]=_n.x,s[1]=Ci.y,s[5]=So.y,s[9]=_n.y,s[2]=Ci.z,s[6]=So.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],_=n[6],m=n[10],f=n[14],M=n[3],A=n[7],y=n[11],b=n[15],S=s[0],E=s[4],g=s[8],w=s[12],C=s[1],N=s[5],U=s[9],D=s[13],P=s[2],z=s[6],W=s[10],$=s[14],ee=s[3],K=s[7],Q=s[11],se=s[15];return r[0]=o*S+a*C+l*P+c*ee,r[4]=o*E+a*N+l*z+c*K,r[8]=o*g+a*U+l*W+c*Q,r[12]=o*w+a*D+l*$+c*se,r[1]=h*S+d*C+u*P+p*ee,r[5]=h*E+d*N+u*z+p*K,r[9]=h*g+d*U+u*W+p*Q,r[13]=h*w+d*D+u*$+p*se,r[2]=x*S+_*C+m*P+f*ee,r[6]=x*E+_*N+m*z+f*K,r[10]=x*g+_*U+m*W+f*Q,r[14]=x*w+_*D+m*$+f*se,r[3]=M*S+A*C+y*P+b*ee,r[7]=M*E+A*N+y*z+b*K,r[11]=M*g+A*U+y*W+b*Q,r[15]=M*w+A*D+y*$+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],_=e[7],m=e[11],f=e[15],M=l*p-c*u,A=a*p-c*d,y=a*u-l*d,b=o*p-c*h,S=o*u-l*h,E=o*d-a*h;return t*(_*M-m*A+f*y)-n*(x*M-m*b+f*S)+s*(x*A-_*b+f*E)-r*(x*y-_*S+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],_=e[13],m=e[14],f=e[15],M=t*a-n*o,A=t*l-s*o,y=t*c-r*o,b=n*l-s*a,S=n*c-r*a,E=s*c-r*l,g=h*_-d*x,w=h*m-u*x,C=h*f-p*x,N=d*m-u*_,U=d*f-p*_,D=u*f-p*m,P=M*D-A*U+y*N+b*C-S*w+E*g;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=(a*D-l*U+c*N)*z,e[1]=(s*U-n*D-r*N)*z,e[2]=(_*E-m*S+f*b)*z,e[3]=(u*S-d*E-p*b)*z,e[4]=(l*C-o*D-c*w)*z,e[5]=(t*D-s*C+r*w)*z,e[6]=(m*y-x*E-f*A)*z,e[7]=(h*E-u*y+p*A)*z,e[8]=(o*U-a*C+c*g)*z,e[9]=(n*C-t*U-r*g)*z,e[10]=(x*S-_*y+f*M)*z,e[11]=(d*y-h*S-p*M)*z,e[12]=(a*w-o*N-l*g)*z,e[13]=(t*N-n*w+s*g)*z,e[14]=(_*A-x*b-m*M)*z,e[15]=(h*b-d*A+u*M)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,x=r*d,_=o*h,m=o*d,f=a*d,M=l*c,A=l*h,y=l*d,b=n.x,S=n.y,E=n.z;return s[0]=(1-(_+f))*b,s[1]=(p+y)*b,s[2]=(x-A)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(u+f))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+A)*E,s[9]=(m-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let c=1/o,h=1/a,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,t.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===Un)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ns)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===Un)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ns)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ua.prototype.isMatrix4=!0;var lt=Ua,ps=new F,Ln=new lt,Lf=new F(0,0,0),Df=new F(1,1,1),Ci=new F,So=new F,_n=new F,tu=new lt,nu=new Kn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,iu=new F,ms=new Kn,li=new lt,bo=new F,lr=new F,Uf=new F,Ff=new Kn,su=new F(1,0,0),ru=new F(0,1,0),ou=new F(0,0,1),au={type:"added"},Of={type:"removed"},gs={type:"childadded",child:null},$l={type:"childremoved",child:null},Tt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new mi,n=new Kn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ze}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(lr,bo,this.up):li.lookAt(bo,lr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(li),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),gs.child=e,this.dispatchEvent(gs),gs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tt.DEFAULT_UP=new F(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Cf(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kl(o,r,e+1/3),this.g=Kl(o,r,e),this.b=Kl(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return ot.workingToColorSpace(jt.copy(this),e),Math.round(rt(jt.r*255,0,255))*65536+Math.round(rt(jt.g*255,0,255))*256+Math.round(rt(jt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=ln){ot.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(wo);let n=Xl(Ri.h,wo.h,t),s=Xl(Ri.s,wo.s,t),r=Xl(Ri.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Fe;Fe.NAMES=pd;var Ar=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Er=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new F,ci=new F,jl=new F,hi=new F,xs=new F,_s=new F,lu=new F,Ql=new F,ec=new F,tc=new F,nc=new Pt,ic=new Pt,sc=new Pt,fi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),ci.subVectors(n,t),jl.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(ci),l=Dn.dot(jl),c=ci.dot(ci),h=ci.dot(jl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),ci.subVectors(e,t),Dn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Dn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),Ql.subVectors(e,n);let l=xs.dot(Ql),c=_s.dot(Ql);if(l<=0&&c<=0)return t.copy(n);ec.subVectors(e,s);let h=xs.dot(ec),d=_s.dot(ec);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(xs,o);tc.subVectors(e,r);let p=xs.dot(tc),x=_s.dot(tc);if(x>=0&&p<=x)return t.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(_s,a);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return lu.subVectors(r,s),a=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(lu,a);let f=1/(m+_+u);return o=_*f,a=u*f,t.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),Ao.subVectors(this.max,cr),vs.subVectors(e.a,cr),ys.subVectors(e.b,cr),Ms.subVectors(e.c,cr),Ii.subVectors(ys,vs),Pi.subVectors(Ms,ys),$i.subVectors(vs,Ms);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-$i.z,$i.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,$i.z,0,-$i.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-$i.y,$i.x,0];return!rc(t,vs,ys,Ms,Ao)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,vs,ys,Ms,Ao))?!1:(Eo.crossVectors(Ii,Pi),t=[Eo.x,Eo.y,Eo.z],rc(t,vs,ys,Ms,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,To=new jn,vs=new F,ys=new F,Ms=new F,Ii=new F,Pi=new F,$i=new F,cr=new F,Ao=new F,Eo=new F,Ki=new F;function rc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ot=new F,Co=new Ie,kf=0,en=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Cr=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},zf=new jn,hr=new F,oc=new F,gi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(oc)),this.expandByPoint(hr.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vf=0,Cn=new lt,ac=new Tt,Ss=new F,vn=new jn,ur=new jn,Wt=new F,St=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?Rr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(vn.min,ur.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,ur.max),vn.expandByPoint(Wt)):(vn.expandByPoint(ur.min),vn.expandByPoint(ur.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),Wt.add(Ss)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let g=0;g<n.count;g++)a[g]=new F,l[g]=new F;let c=new F,h=new F,d=new F,u=new Ie,p=new Ie,x=new Ie,_=new F,m=new F;function f(g,w,C){c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,C),u.fromBufferAttribute(r,g),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,C),h.sub(c),d.sub(c),p.sub(u),x.sub(u);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(N),a[g].add(_),a[w].add(_),a[C].add(_),l[g].add(m),l[w].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let g=0,w=M.length;g<w;++g){let C=M[g],N=C.start,U=C.count;for(let D=N,P=N+U;D<P;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let A=new F,y=new F,b=new F,S=new F;function E(g){b.fromBufferAttribute(s,g),S.copy(b);let w=a[g];A.copy(w),A.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);let N=y.dot(l[g])<0?-1:1;o.setXYZW(g,A.x,A.y,A.z,N)}for(let g=0,w=M.length;g<w;++g){let C=M[g],N=C.start,U=C.count;for(let D=N,P=N+U;D<P;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)u[x++]=c[p++]}return new en(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},an=new F,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lc=new F,Gf=new F,Hf=new Ze,yn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lc.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,Qn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Zs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ks=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,dr=new F,ws=new F,Ts=new F,As=new Ie,fr=new Ie,md=new lt,Ro=new F,pr=new F,Io=new F,cu=new Ie,cc=new Ie,hu=new Ie,Pr=class extends Tt{constructor(e=new ks){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new Ir(n,3,0,!1)),bs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Po(Ro.set(-.5,-.5,0),Ts,o,ws,s,r),Po(pr.set(.5,-.5,0),Ts,o,ws,s,r),Po(Io.set(.5,.5,0),Ts,o,ws,s,r),cu.set(0,0),cc.set(1,0),hu.set(1,1);let a=e.ray.intersectTriangle(Ro,pr,Io,!1,dr);if(a===null&&(Po(pr.set(-.5,.5,0),Ts,o,ws,s,r),cc.set(0,1),a=e.ray.intersectTriangle(Ro,Io,pr,!1,dr),a===null))return;let l=e.ray.origin.distanceTo(dr);l<e.near||l>e.far||t.push({distance:l,point:dr.clone(),uv:fi.getInterpolation(dr,Ro,pr,Io,cu,cc,hu,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Po(i,e,t,n,s,r){As.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*As.x-s*As.y,fr.y=s*As.x+r*As.y):fr.copy(As),i.copy(e),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(md)}var di=new F,hc=new F,Lo=new F,Do=new F,zs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),d,u,p,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hc).addScaledVector(Lo,u),p}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,x=t.x-o.x,_=t.y-o.y,m=t.z-o.z,f=n.x-o.x,M=n.y-o.y,A=n.z-o.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),E,g,w,C,N,U,D,P,z,W,$,ee;if(y>=b&&y>=S?(w=l,U=d,z=x,ee=f,l>=0?(E=c,g=h,C=u,N=p,D=_,P=m,W=M,$=A):(E=h,g=c,C=p,N=u,D=m,P=_,W=A,$=M)):b>=S?(w=c,U=u,z=_,ee=M,c>=0?(E=h,g=l,C=p,N=d,D=m,P=x,W=A,$=f):(E=l,g=h,C=d,N=p,D=x,P=m,W=f,$=A)):(w=h,U=p,z=m,ee=A,h>=0?(E=l,g=c,C=d,N=u,D=x,P=_,W=f,$=M):(E=c,g=l,C=u,N=d,D=_,P=x,W=M,$=f)),w===0)return null;let K=E/w,Q=g/w,se=1/w,Me=C-K*U,ve=N-Q*U,Ge=D-K*z,Oe=P-Q*z,O=W-K*ee,I=$-Q*ee,L=O*Oe-I*Ge,q=Me*I-ve*O,ae=Ge*ve-Oe*Me;if(s){if(L<0||q<0||ae<0)return null}else if((L<0||q<0||ae<0)&&(L>0||q>0||ae>0))return null;let le=L+q+ae;if(le===0)return null;let me=se*(L*U+q*z+ae*ee);return(le>0?me<0:me>0)?null:this.at(me/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new lt,ji=new zs,No=new gi,du=new F,Uo=new F,Fo=new F,Oo=new F,uc=new F,Bo=new F,fu=new F,ko=new F,nt=class extends Tt{constructor(e=new St,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(uc.fromBufferAttribute(d,e),o?Bo.addScaledVector(uc,h):Bo.addScaledVector(uc.sub(t),h))}t.add(Bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(No.containsPoint(ji.origin)===!1&&(ji.intersectSphere(No,du)===null||ji.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(uu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,b=A;y<b;y+=3){let S=a.getX(y),E=a.getX(y+1),g=a.getX(y+2);s=zo(this,f,e,n,c,h,d,S,E,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){let M=a.getX(m),A=a.getX(m+1),y=a.getX(m+2);s=zo(this,o,e,n,c,h,d,M,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,b=A;y<b;y+=3){let S=y,E=y+1,g=y+2;s=zo(this,f,e,n,c,h,d,S,E,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){let M=m,A=m+1,y=m+2;s=zo(this,o,e,n,c,h,d,M,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ki,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Uo),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let h=Xf(i,e,t,n,Uo,Fo,Oo,fu);if(h){let d=new F;fi.getBarycoord(fu,Uo,Fo,Oo,d),s&&(h.uv=fi.getInterpolatedAttribute(s,a,l,c,d,new Ie)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,l,c,d,new Ie)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};fi.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=d}return h}var xi=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Xt,h=Xt,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new lt,pu=new lt,Vo=[],mu=new jn,qf=new lt,mr=new nt,gr=new gi,Fn=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),mu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),gr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),pu.multiplyMatrices(n,Es),mr.matrixWorld=pu,mr.raycast(e,Vo);for(let o=0,a=Vo.length;o<a;o++){let l=Vo[o];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(s*this.count),s,this.count,Ga,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new gi,Yf=new Ie(.5,.5),Go=new F,Vs=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],_=r[9],m=r[10],f=r[11],M=r[12],A=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,f-x,b-M).normalize(),s[1].setComponents(c+o,p+h,f+x,b+M).normalize(),s[2].setComponents(c+a,p+d,f+_,b+A).normalize(),s[3].setComponents(c-a,p-d,f-_,b-A).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,p-u,f-m,b-y).normalize();else if(s[4].setComponents(c-l,p-u,f-m,b-y).normalize(),t===Un)s[5].setComponents(c+l,p+u,f+m,b+y).normalize();else if(t===Ns)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Yf.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ca=new F,ha=new F,gu=new lt,xr=new zs,Ho=new gi,dc=new F,xu=new F,ua=class extends Tt{constructor(e=new St,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ca.fromBufferAttribute(t,s-1),ha.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ha);e.setAttribute("lineDistance",new Ye(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;gu.copy(s).invert(),xr.copy(e.ray).applyMatrix4(gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=c){let f=h.getX(_),M=h.getX(_+1),A=Wo(this,e,xr,l,f,M,_);A&&t.push(A)}if(this.isLineLoop){let _=h.getX(x-1),m=h.getX(p),f=Wo(this,e,xr,l,_,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=c){let f=Wo(this,e,xr,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=Wo(this,e,xr,l,x-1,p,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),ha.fromBufferAttribute(a,r),t.distanceSqToSegment(ca,ha,dc,xu)>n)return;dc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dc);if(!(c<e.near||c>e.far))return{distance:c,point:xu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _u=new F,vu=new F,Dr=class extends ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_u.fromBufferAttribute(t,s),vu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_u.distanceTo(vu);e.setAttribute("lineDistance",new Ye(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends cn{constructor(e=[],t=Vi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ur=class extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends cn{constructor(e,t,n=kn,s,r,o,a=Xt,l=Xt,c,h=Jn,d=1){if(h!==Jn&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Ni{constructor(e,t=kn,n=Vi,s,r,o=Xt,a=Xt,l,c=Jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function x(_,m,f,M,A,y,b,S,E,g,w){let C=y/E,N=b/g,U=y/2,D=b/2,P=S/2,z=E+1,W=g+1,$=0,ee=0,K=new F;for(let Q=0;Q<W;Q++){let se=Q*N-D;for(let Me=0;Me<z;Me++){let ve=Me*C-U;K[_]=ve*M,K[m]=se*A,K[f]=P,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[f]=S>0?1:-1,h.push(K.x,K.y,K.z),d.push(Me/E),d.push(1-Q/g),$+=1}}for(let Q=0;Q<g;Q++)for(let se=0;se<E;se++){let Me=u+se+z*Q,ve=u+se+z*(Q+1),Ge=u+(se+1)+z*(Q+1),Oe=u+(se+1)+z*Q;l.push(Me,ve,Oe),l.push(ve,Ge,Oe),ee+=6}a.addGroup(p,ee,w),p+=ee,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Or=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_i=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,_=[],m=n/2,f=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function M(){let y=new F,b=new F,S=0,E=(t-e)/n;for(let g=0;g<=r;g++){let w=[],C=g/r,N=C*(t-e)+e;for(let U=0;U<=s;U++){let D=U/s,P=D*l+a,z=Math.sin(P),W=Math.cos(P);b.x=N*z,b.y=-C*n+m,b.z=N*W,d.push(b.x,b.y,b.z),y.set(z,E,W).normalize(),u.push(y.x,y.y,y.z),p.push(D,1-C),w.push(x++)}_.push(w)}for(let g=0;g<s;g++)for(let w=0;w<r;w++){let C=_[w][g],N=_[w+1][g],U=_[w+1][g+1],D=_[w][g+1];(e>0||w!==0)&&(h.push(C,N,D),S+=3),(t>0||w!==r-1)&&(h.push(N,U,D),S+=3)}c.addGroup(f,S,0),f+=S}function A(y){let b=x,S=new Ie,E=new F,g=0,w=y===!0?e:t,C=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),x++;let N=x;for(let U=0;U<=s;U++){let P=U/s*l+a,z=Math.cos(P),W=Math.sin(P);E.x=w*W,E.y=m*C,E.z=w*z,d.push(E.x,E.y,E.z),u.push(0,C,0),S.x=z*.5+.5,S.y=W*.5*C+.5,p.push(S.x,S.y),x++}for(let U=0;U<s;U++){let D=b+U,P=N+U;y===!0?h.push(P,P+1,D):h.push(P+1,P,D),g+=3}c.addGroup(f,g,y===!0?1:2),f+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Br=class i extends _i{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let A=new F,y=new F,b=new F;for(let S=0;S<t.length;S+=3)p(t[S+0],A),p(t[S+1],y),p(t[S+2],b),l(A,y,b,M)}function l(M,A,y,b){let S=b+1,E=[];for(let g=0;g<=S;g++){E[g]=[];let w=M.clone().lerp(y,g/S),C=A.clone().lerp(y,g/S),N=S-g;for(let U=0;U<=N;U++)U===0&&g===S?E[g][U]=w:E[g][U]=w.clone().lerp(C,U/N)}for(let g=0;g<S;g++)for(let w=0;w<2*(S-g)-1;w++){let C=Math.floor(w/2);w%2===0?(u(E[g][C+1]),u(E[g+1][C]),u(E[g][C])):(u(E[g][C+1]),u(E[g+1][C+1]),u(E[g+1][C]))}}function c(M){let A=new F;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(M),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let M=new F;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let y=m(M)/2/Math.PI+.5,b=f(M)/Math.PI+.5;o.push(y,1-b)}x(),d()}function d(){for(let M=0;M<o.length;M+=6){let A=o[M+0],y=o[M+2],b=o[M+4],S=Math.max(A,y,b),E=Math.min(A,y,b);S>.9&&E<.1&&(A<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,A){let y=M*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function x(){let M=new F,A=new F,y=new F,b=new F,S=new Ie,E=new Ie,g=new Ie;for(let w=0,C=0;w<r.length;w+=9,C+=6){M.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[C+0],o[C+1]),E.set(o[C+2],o[C+3]),g.set(o[C+4],o[C+5]),b.copy(M).add(A).add(y).divideScalar(3);let N=m(b);_(S,C+0,M,N),_(E,C+2,A,N),_(g,C+4,y,N)}}function _(M,A,y,b){b<0&&M.x===1&&(o[A]=M.x-1),y.x===0&&y.z===0&&(o[A]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},zr=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new lt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends Vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var yu=new F,Mu=new F,fc=new Jc,pc=new Jc,mc=new Jc,Ui=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),fc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,_,m),pc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,_,m),mc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),pc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),mc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function Jf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function _r(i,e,t,n){return Zf(i,e)+Jf(i,t)+$f(i,n)}function Kf(i,e){let t=1-i;return t*t*t*e}function jf(i,e){let t=1-i;return 3*t*t*i*e}function Qf(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Kf(i,e)+jf(i,t)+Qf(i,n)+ep(i,s)}var pa=class extends Sn{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Sn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y),vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Sn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends Sn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Sn{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Sn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y),_r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Su(a,l.x,c.x,h.x,d.x),Su(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:Ui,CubicBezierCurve:pa,CubicBezierCurve3:ma,EllipseCurve:Vr,LineCurve:ga,LineCurve3:Hs,QuadraticBezierCurve:xa,QuadraticBezierCurve3:Gr,SplineCurve:_a}),Hr=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sc[s.type]().fromJSON(s))}return this}};var Wr=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],x=[],_=[],m=[];for(let f=0;f<h;f++){let M=f*u-o;for(let A=0;A<c;A++){let y=A*d-r;x.push(y,-M,0),_.push(0,0,1),m.push(A/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let A=M+c*f,y=M+c*(f+1),b=M+1+c*(f+1),S=M+1+c*f;p.push(A,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xr=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new F,x=new Ie;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let M=f+m,A=M,y=M+n+1,b=M+n+2,S=M+1;a.push(A,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ws=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,u=new F,p=[],x=[],_=[],m=[];for(let f=0;f<=n;f++){let M=[],A=f/n,y=o+A*a,b=e*Math.cos(y),S=Math.sqrt(e*e-b*b),E=0;f===0&&o===0?E=.5/t:f===n&&l===Math.PI&&(E=-.5/t);for(let g=0;g<=t;g++){let w=g/t,C=s+w*r;d.x=-S*Math.cos(C),d.y=b,d.z=S*Math.sin(C),x.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(w+E,1-A),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let A=h[f][M+1],y=h[f][M],b=h[f+1][M],S=h[f+1][M+1];(f!==0||o>0)&&p.push(A,y,S),(f!==n-1||l<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,p=new F,x=new F;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let f=0;f<=s;f++){let M=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),d.push(f/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,A=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(f,M,y),l.push(M,A,y)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class i extends St{constructor(e=new Gr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ie,h=new F,d=[],u=[],p=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function _(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),M(),f()}function m(A){h=e.getPointAt(A/t,h);let y=o.normals[A],b=o.binormals[A];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,g=Math.sin(E),w=-Math.cos(E);l.x=w*y.x+g*b.x,l.y=w*y.y+g*b.y,l.z=w*y.z+g*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){let b=(s+1)*(A-1)+(y-1),S=(s+1)*A+(y-1),E=(s+1)*A+y,g=(s+1)*(A-1)+y;x.push(b,S,g),x.push(S,E,g)}}function M(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)c.x=A/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bu(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var gd={clone:ss,merge:sn},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},va=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ya=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yc:r=e,a=2*t-n;break;case Mc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:o=e,l=2*n-t;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,f=-u*m+2*u*_-u*x,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,A=(-1-p)*m+(1.5+p)*_+.5*x,y=p*m-p*_;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+M*o[c+b]+A*o[l+b]+y*o[d+b];return r}},ba=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},wa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),_=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*x;return r}let u=a*2,p=e-1;for(let x=0;x!==a;++x){let _=o[c+x],m=o[l+x],f=p*u+x*2,M=d[f],A=d[f+1],y=e*u+x*2,b=h[y],S=h[y+1],E=rp(n,t,M,b,s);r[x]=xd(E,_,A,S,m)}return r}};function xd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=xd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gc(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gc(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ef(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let _=t[d+x];if(_!==t[u+x]||_!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ia;var Oi=class extends bn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=yr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="color";var Ea=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="number";var Ca=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=yr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="vector";var Ia=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Ia,Pa=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xc=new lt,Tu=new F,Au=new F,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new F,qo=new Kn,qn=new F,Jr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,qo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,qo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new F,Eu=new Ie,Cu=new Ie,Qt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,Cu),t.subVectors(Cu,Eu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qs=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bc=class extends La{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rs=-90,Is=1,Da=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Rs,Is,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Rs,Is,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Rs,Is,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Rs,Is,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Rs,Is,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Rs,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Na=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kc="\\[\\]\\.:\\/",op=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",ap="[^"+Kc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",jc),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],wc=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=wc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var Ru=new lt,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return Tc(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tc(e[s],this,n,t);return n.sort(Iu),n}};function Iu(i,e){return i.distance-e.distance}function Tc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tc(r[o],e,t,!0)}}var sh=class sh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};sh.prototype.isMatrix2=!0;var Ac=sh;function Qc(i,e,t,n){let s=pp(n);switch(t){case Xc:return i*e;case Ga:return i*e/s.components*s.byteLength;case Ha:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Xa:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ka:case Qa:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case so:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gl:case xl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pp(i){switch(i){case gn:case Vc:return{byteLength:1,components:1};case Js:case Gc:case zn:return{byteLength:2,components:1};case za:case Va:return{byteLength:2,components:4};case kn:case ka:case Rn:return{byteLength:4,components:1};case Hc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],_=d[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Ep,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Ip,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:kp,common:zp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Kp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,lightprobes_pars_fragment:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Em,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:km,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:$m,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:e0,shadowmap_vertex:t0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:_0,backgroundCube_vert:v0,backgroundCube_frag:y0,cube_vert:M0,cube_frag:S0,depth_vert:b0,depth_frag:w0,distance_vert:T0,distance_frag:A0,equirect_vert:E0,equirect_frag:C0,linedashed_vert:R0,linedashed_frag:I0,meshbasic_vert:P0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:k0,meshphong_frag:z0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:H0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:Y0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:$0},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ii={basic:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:sn([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:sn([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:sn([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:sn([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ii.physical={uniforms:sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Tl={r:0,b:0,g:0},K0=new lt,Vd=new Ze;Vd.set(-1,0,0,0,1,0,0,0,1);function j0(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let y=M.backgroundBlurriness>0;A=e.get(A,y)}return A}function x(M){let A=!1,y=p(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),A=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,A){let y=p(A);y&&(y.isCubeTexture||y.mapping===jr)?(c===void 0&&(c=new nt(new Mn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:ss(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nt(new On(2,2),new kt({name:"BackgroundMaterial",uniforms:ss(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(Tl,$c(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,A,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:x,addToRenderList:_,dispose:f}}function Q0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,U,D,P,z){let W=!1,$=d(N,P,D,U);r!==$&&(r=$,c(r.object)),W=p(N,P,D,z),W&&x(N,P,D,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(N,U,D,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,U,D,P){let z=P.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let $=N.isInstancedMesh===!0?N.id:0,ee=W[$];ee===void 0&&(ee={},W[$]=ee);let K=ee[D.id];K===void 0&&(K={},ee[D.id]=K);let Q=K[z];return Q===void 0&&(Q=u(l()),K[z]=Q),Q}function u(N){let U=[],D=[],P=[];for(let z=0;z<t;z++)U[z]=0,D[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,U,D,P){let z=r.attributes,W=U.attributes,$=0,ee=D.getAttributes();for(let K in ee)if(ee[K].location>=0){let se=z[K],Me=W[K];if(Me===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),se===void 0||se.attribute!==Me||Me&&se.data!==Me.data)return!0;$++}return r.attributesNum!==$||r.index!==P}function x(N,U,D,P){let z={},W=U.attributes,$=0,ee=D.getAttributes();for(let K in ee)if(ee[K].location>=0){let se=W[K];se===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let Me={};Me.attribute=se,se&&se.data&&(Me.data=se.data),z[K]=Me,$++}r.attributes=z,r.attributesNum=$,r.index=P}function _(){let N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function m(N){f(N,0)}function f(N,U){let D=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;D[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),z[N]!==U&&(i.vertexAttribDivisor(N,U),z[N]=U)}function M(){let N=r.newAttributes,U=r.enabledAttributes;for(let D=0,P=U.length;D<P;D++)U[D]!==N[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function A(N,U,D,P,z,W,$){$===!0?i.vertexAttribIPointer(N,U,D,z,W):i.vertexAttribPointer(N,U,D,P,z,W)}function y(N,U,D,P){_();let z=P.attributes,W=D.getAttributes(),$=U.defaultAttributeValues;for(let ee in W){let K=W[ee];if(K.location>=0){let Q=z[ee];if(Q===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let se=Q.normalized,Me=Q.itemSize,ve=e.get(Q);if(ve===void 0)continue;let Ge=ve.buffer,Oe=ve.type,O=ve.bytesPerElement,I=Oe===i.INT||Oe===i.UNSIGNED_INT||Q.gpuType===ka;if(Q.isInterleavedBufferAttribute){let L=Q.data,q=L.stride,ae=Q.offset;if(L.isInstancedInterleavedBuffer){for(let le=0;le<K.locationSize;le++)f(K.location+le,L.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let le=0;le<K.locationSize;le++)m(K.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let le=0;le<K.locationSize;le++)A(K.location+le,Me/K.locationSize,Oe,se,q*O,(ae+Me/K.locationSize*le)*O,I)}else{if(Q.isInstancedBufferAttribute){for(let L=0;L<K.locationSize;L++)f(K.location+L,Q.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let L=0;L<K.locationSize;L++)m(K.location+L);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let L=0;L<K.locationSize;L++)A(K.location+L,Me/K.locationSize,Oe,se,Me*O,Me/K.locationSize*L*O,I)}}else if($!==void 0){let se=$[ee];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(K.location,se);break;case 3:i.vertexAttrib3fv(K.location,se);break;case 4:i.vertexAttrib4fv(K.location,se);break;default:i.vertexAttrib1fv(K.location,se)}}}}M()}function b(){w();for(let N in n){let U=n[N];for(let D in U){let P=U[D];for(let z in P){let W=P[z];for(let $ in W)h(W[$].object),delete W[$];delete P[z]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let D in U){let P=U[D];for(let z in P){let W=P[z];for(let $ in W)h(W[$].object),delete W[$];delete P[z]}}delete n[N.id]}function E(N){for(let U in n){let D=n[U];for(let P in D){let z=D[P];if(z[N.id]===void 0)continue;let W=z[N.id];for(let $ in W)h(W[$].object),delete W[$];delete z[N.id]}}}function g(N){for(let U in n){let D=n[U],P=N.isInstancedMesh===!0?N.id:0,z=D[P];if(z!==void 0){for(let W in z){let $=z[W];for(let ee in $)h($[ee].object),delete $[ee];delete z[W]}delete D[P],Object.keys(D).length===0&&delete n[U]}}}function w(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:g,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function eg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==In&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let g=E===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==gn&&E!==Rn&&!g&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:b,samples:S}}function ng(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,A=M*4,y=f.clippingState||null;l.value=y,y=h(x,u,A,p);for(let b=0;b!==A;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let f=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,y=p;A!==_;++A,y+=4)o.copy(d[A]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var js=4,ig=6,sg=20,rg=256,oo=new qs,vd=new Fe,rh=null,oh=0,ah=0,lh=!1,og=new F,rs=new F,El=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=og}=r;rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,oh,ah),this._renderer.xr.enabled=lh,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:zn,format:In,colorSpace:Mr,depthBuffer:!1},s=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ag(r)),this._blurMaterial=cg(r,e,t),this._ggxMaterial=lg(r,e,t)}return s}_compileMaterial(e){let t=new nt(new St,e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,n,s,r){let l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(vd),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nt(new Mn,new Lt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,f=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(vd),f=!0);for(let A=0;A<6;A++){let y=A%3;y===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):y===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));let b=this._cubeSize;Ks(s,y*b,A>2?b:0,b,b),d.setRenderTarget(s),f&&d.render(_,l),d.render(e,l)}d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vi||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ks(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:x}=this,_=this._sizeLods[n],m=3*_*(n>x-js?n-x+js:0),f=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,Ks(r,m,f,3*_,2*_),s.setRenderTarget(r),s.render(a,oo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Ks(e,m,f,3*_,2*_),s.setRenderTarget(e),s.render(a,oo)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-js?s-this._lodMax+js:0),u=4*(this._cubeSize-h);Ks(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,oo)}};function ag(i){let e=[],t=[],n=i,s=i-js+1+ig;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,x=new Float32Array(p*u*d),_=new Float32Array(p*u*d);for(let f=0;f<d;f++){let M=f%3*2/3-1,A=f>2?0:-1,y=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];x.set(y,p*u*f);for(let b=0;b<u;b++){let S=h[b*2]*2-1,E=h[b*2+1]*2-1;f===0?rs.set(1,E,S):f===1?rs.set(-S,1,-E):f===2?rs.set(-S,E,1):f===3?rs.set(-1,E,-S):f===4?rs.set(-S,-1,E):rs.set(S,E,-1),rs.toArray(_,(f*u+b)*p)}}let m=new St;m.setAttribute("position",new en(x,p)),m.setAttribute("outputDirection",new en(_,p)),t.push(new nt(m,null)),n>js&&n--}return{lodMeshes:t,sizeLods:e}}function yd(i,e,t){let n=new mn(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lg(i,e,t){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function cg(i,e,t){return new kt({name:"SphericalGaussianBlur",defines:{SAMPLES:sg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Md(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Sd(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Cl=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ei});r.uniforms.tEquirect.value=t;let o=new nt(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=Ut),new Da(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function hg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Fa||p===Oa)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Cl(x.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,x=p===Fa||p===Oa,_=p===Vi||p===is;if(x||_){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new El(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new El(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Fa?u.mapping=Vi:p===Oa&&(u.mapping=is),u}function l(u){let p=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ug(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&es("WebGLRenderer: "+n+" extension not supported."),s}}}function dg(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,x=d.attributes.position,_=0;if(x===void 0)return;if(p!==null){let M=p.array;_=p.version;for(let A=0,y=M.length;A<y;A+=3){let b=M[A+0],S=M[A+1],E=M[A+2];u.push(b,S,S,E,E,b)}}else{let M=x.array;_=x.version;for(let A=0,y=M.length/3-1;A<y;A+=3){let b=A+0,S=A+1,E=A+2;u.push(b,S,S,E,E,b)}}let m=new(x.count>=65535?Rr:Cr)(u,1);m.version=_;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function fg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),_===!0&&(A=3);let y=a.attributes.position.count*A,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*d),E=new Tr(S,y,b,d);E.type=Rn,E.needsUpdate=!0;let g=A*4;for(let C=0;C<d;C++){let N=m[C],U=f[C],D=M[C],P=y*b*4*C;for(let z=0;z<N.count;z++){let W=z*g;p===!0&&(s.fromBufferAttribute(N,z),S[P+W+0]=s.x,S[P+W+1]=s.y,S[P+W+2]=s.z,S[P+W+3]=0),x===!0&&(s.fromBufferAttribute(U,z),S[P+W+4]=s.x,S[P+W+5]=s.y,S[P+W+6]=s.z,S[P+W+7]=0),_===!0&&(s.fromBufferAttribute(D,z),S[P+W+8]=s.x,S[P+W+9]=s.y,S[P+W+10]=s.z,S[P+W+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new Ie(y,b)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var xg={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function _g(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new St;c.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(c,h),u=new qs(-1,1,1,-1,0,1),p=null,x=null,_=!1,m,f=null,M=[],A=!1;this.setSize=function(y,b){o.setSize(y,b),a!==null&&a.setSize(y,b),l!==null&&l.setSize(y,b);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(y,b)}},this.setEffects=function(y){M=y,A=M.length>0&&M[0].isRenderPass===!0;let b=o.width,S=o.height;M.length>0&&a===null&&(a=new mn(b,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(b,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<M.length;E++){let g=M[E];g.setSize&&g.setSize(b,S)}},this.begin=function(y,b){if(_||y.toneMapping===Bn&&M.length===0)return!1;if(f=b,b!==null){let S=b.width,E=b.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return A===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Bn,!0},this.hasRenderPass=function(){return A},this.end=function(y,b){y.toneMapping=m,_=!0;let S=o,E=a;for(let g=0;g<M.length;g++){let w=M[g];w.enabled!==!1&&(w.render(y,E,S,b),w.needsSwap!==!1&&(S=E,E=E===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},ot.getTransfer(p)===gt&&(h.defines.SRGB_TRANSFER="");let g=xg[x];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(f),y.render(d,u),f=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Gd=new cn,uh=new Ni(1,1),Hd=new Tr,Wd=new aa,Xd=new Nr,bd=[],wd=[],Td=new Float32Array(16),Ad=new Float32Array(9),Ed=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Vt(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),Vt(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),Vt(t,n)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=t.isReversedDepthBuffer()?wl:bl,r=uh):r=Gd,t.setTexture2D(e||r,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xd,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function Bg(i){switch(i){case 5126:return vg;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Hg(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qg(i,e){i.uniform1iv(this.addr,e)}function Yg(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function Kg(i,e){i.uniform2uiv(this.addr,e)}function jg(i,e){i.uniform3uiv(this.addr,e)}function Qg(i,e){i.uniform4uiv(this.addr,e)}function ex(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uh:o=Gd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tx(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wd,r[o])}function nx(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xd,r[o])}function ix(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function sx(i){switch(i){case 5126:return kg;case 35664:return zg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bg(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function Cd(i,e){i.seq.push(e),i.map[e.id]=e}function rx(i,e,t){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),o=ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cd(t,c===void 0?new dh(a,i,e):new fh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new ph(a),Cd(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);rx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Id=new Ze;function cx(i){ot._getMatrix(Id,ot.workingColorSpace,i);let e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(e),a)}else return r}function hx(i,e){let t=cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ux={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[kc]:"Neutral",[Oc]:"Custom"};function dx(i,e){let t=ux[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new F;function fx(){ot.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lo(i){return i!==""}function Ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(xx,vx)}var _x=new Map;function vx(i,e){let t=je[e];if(t===void 0){let n=_x.get(e);if(n!==void 0)t=je[n],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return mh(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(yx,Mx)}function Mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Sx={[ts]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[Vi]:"ENVMAP_TYPE_CUBE",[is]:"ENVMAP_TYPE_CUBE",[jr]:"ENVMAP_TYPE_CUBE_UV"};function Tx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":wx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ax={[is]:"ENVMAP_MODE_REFRACTION"};function Ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function Rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Px(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bx(t),c=Tx(t),h=Ex(t),d=Rx(t),u=Ix(t),p=px(t),x=mx(r),_=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(m=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?je.tonemapping_pars_fragment:"",t.toneMapping!==Bn?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,hx("linearToOutputTexel",t.outputColorSpace),fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=mh(o),o=Ld(o,t),o=Dd(o,t),a=mh(a),a=Ld(a,t),a=Dd(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=M+m+o,y=M+f+a,b=Rd(s,s.VERTEX_SHADER,A),S=Rd(s,s.FRAGMENT_SHADER,y);s.attachShader(_,b),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(N){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",z=U.trim(),W=D.trim(),$=P.trim(),ee=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,S);else{let Q=Pd(s,b,"vertex"),se=Pd(s,S,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+Q+`
`+se)}else z!==""?He("WebGLProgram: Program Info Log:",z):(W===""||$==="")&&(K=!1);K&&(N.diagnostics={runnable:ee,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(b),s.deleteShader(S),g=new Qs(s,_),w=gx(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,ox)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}var Lx=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}};function Dx(i){return i===Hi||i===so||i===ro}function Nx(i,e,t,n,s,r){let o=new Os,a=new gh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,w,C,N,U,D){let P=N.fog,z=U.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,ee=e.get(g.envMap||W,$),K=ee&&ee.mapping===jr?ee.image.height:null,Q=p[g.type];g.precision!==null&&(u=n.getMaxPrecision(g.precision),u!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=se!==void 0?se.length:0,ve=0;z.morphAttributes.position!==void 0&&(ve=1),z.morphAttributes.normal!==void 0&&(ve=2),z.morphAttributes.color!==void 0&&(ve=3);let Ge,Oe,O,I;if(Q){let Qe=ii[Q];Ge=Qe.vertexShader,Oe=Qe.fragmentShader}else{Ge=g.vertexShader,Oe=g.fragmentShader;let Qe=a.getVertexShaderStage(g),et=a.getFragmentShaderStage(g);a.update(g,Qe,et),O=Qe.id,I=et.id}let L=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ae=U.isInstancedMesh===!0,le=U.isBatchedMesh===!0,me=!!g.map,be=!!g.matcap,xe=!!ee,ze=!!g.aoMap,Ve=!!g.lightMap,Pe=!!g.bumpMap&&g.wireframe===!1,it=!!g.normalMap,at=!!g.displacementMap,dt=!!g.emissiveMap,vt=!!g.metalnessMap,ft=!!g.roughnessMap,k=g.anisotropy>0,ht=g.clearcoat>0,tt=g.dispersion>0,R=g.retroreflectivity>0,v=g.iridescence>0,X=g.sheen>0,Y=g.transmission>0,re=k&&!!g.anisotropyMap,_e=ht&&!!g.clearcoatMap,Se=ht&&!!g.clearcoatNormalMap,oe=ht&&!!g.clearcoatRoughnessMap,G=v&&!!g.iridescenceMap,ne=v&&!!g.iridescenceThicknessMap,ue=X&&!!g.sheenColorMap,ce=X&&!!g.sheenRoughnessMap,de=!!g.specularMap,ye=!!g.specularColorMap,Ce=!!g.specularIntensityMap,ke=Y&&!!g.transmissionMap,V=Y&&!!g.thicknessMap,pe=!!g.gradientMap,ie=!!g.alphaMap,fe=g.alphaTest>0,ge=!!g.alphaHash,he=!!g.extensions,we=Bn;g.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(we=i.toneMapping);let Te={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Ge,fragmentShader:Oe,defines:g.defines,customVertexShaderID:O,customFragmentShaderID:I,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:le,batchingColor:le&&U._colorsTexture!==null,instancing:ae,instancingColor:ae&&U.instanceColor!==null,instancingMorph:ae&&U.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:me,matcap:be,envMap:xe,envMapMode:xe&&ee.mapping,envMapCubeUVHeight:K,aoMap:ze,lightMap:Ve,bumpMap:Pe,normalMap:it,displacementMap:at,emissiveMap:dt,normalMapObjectSpace:it&&g.normalMapType===nd,normalMapTangentSpace:it&&g.normalMapType===Sl,packedNormalMap:it&&g.normalMapType===Sl&&Dx(g.normalMap.format),metalnessMap:vt,roughnessMap:ft,anisotropy:k,anisotropyMap:re,clearcoat:ht,clearcoatMap:_e,clearcoatNormalMap:Se,clearcoatRoughnessMap:oe,dispersion:tt,retroreflection:R,iridescence:v,iridescenceMap:G,iridescenceThicknessMap:ne,sheen:X,sheenColorMap:ue,sheenRoughnessMap:ce,specularMap:de,specularColorMap:ye,specularIntensityMap:Ce,transmission:Y,transmissionMap:ke,thicknessMap:V,gradientMap:pe,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:fe,alphaHash:ge,combine:g.combine,mapUv:me&&x(g.map.channel),aoMapUv:ze&&x(g.aoMap.channel),lightMapUv:Ve&&x(g.lightMap.channel),bumpMapUv:Pe&&x(g.bumpMap.channel),normalMapUv:it&&x(g.normalMap.channel),displacementMapUv:at&&x(g.displacementMap.channel),emissiveMapUv:dt&&x(g.emissiveMap.channel),metalnessMapUv:vt&&x(g.metalnessMap.channel),roughnessMapUv:ft&&x(g.roughnessMap.channel),anisotropyMapUv:re&&x(g.anisotropyMap.channel),clearcoatMapUv:_e&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:ce&&x(g.sheenRoughnessMap.channel),specularMapUv:de&&x(g.specularMap.channel),specularColorMapUv:ye&&x(g.specularColorMap.channel),specularIntensityMapUv:Ce&&x(g.specularIntensityMap.channel),transmissionMapUv:ke&&x(g.transmissionMap.channel),thicknessMapUv:V&&x(g.thicknessMap.channel),alphaMapUv:ie&&x(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||k),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(me||ie),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ve,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:me&&g.map.isVideoTexture===!0&&ot.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&ot.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===nn,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:he&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&g.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)w.push(C),w.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(f(w,g),M(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function f(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapCubeUVHeight),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.morphAttributeCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function M(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function A(g){let w=p[g.type],C;if(w){let N=ii[w];C=gd.clone(N.uniforms)}else C=g.uniforms;return C}function y(g,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Px(i,w,g,s),c.push(C),h.set(w,C)),C}function b(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:A,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:E}}function Ux(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,x,_,m,f){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=o(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=f),e++,M}function l(u,p,x,_,m,f,M){M.reversedDepth===!0&&(m=-m);let A=a(u,p,x,_,m,f);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(u,p,x,_,m,f){let M=a(u,p,x,_,m,f);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||Fx),n.length>1&&n.sort(p||Fd),s.length>1&&s.sort(p||Fd)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ox(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Fe};break;case"SpotLight":t={position:new F,direction:new F,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function Vx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gx(i){let e=new Bx,t=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new lt,o=new lt;function a(c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,x=0,_=0,m=0,f=0,M=0,A=0,y=0,b=0,S=0,E=0,g=0,w=0,C=0;c.sort(Vx);for(let U=0,D=c.length;U<D;U++){let P=c[U],z=P.color,W=P.intensity,$=P.distance,ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],W);C++}else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,se=t.get(P);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=se,n.sunShadowMap[x]=ee;let Me=Q.getViewportCount();for(let ve=0;ve<Me;ve++)n.sunShadowMatrix[_+ve]=Q.getMatrix(ve),n.sunShadowCascade[_+ve]=Q._cascadeData[ve];_+=Me,x++}n.sun[p]=K,p++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,se=t.get(P);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(z).multiplyScalar(W),K.distance=$,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[M]=K;let Q=P.shadow;if(P.map&&(n.spotLightMap[g]=P.map,g++,Q.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[M]=Q.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,n.spotShadow[M]=se,n.spotShadowMap[M]=ee,E++}M++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(z).multiplyScalar(W),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=K,A++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let Q=P.shadow,se=t.get(P);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,se.shadowCameraNear=Q.camera.near,se.shadowCameraFar=Q.camera.far,n.pointShadow[f]=se,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=P.shadow.matrix,S++}n.point[f]=K,f++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(W),K.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[y]=K,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==M||N.rectAreaLength!==A||N.hemiLength!==y||N.numSunShadows!==x||N.numDirectionalShadows!==b||N.numPointShadows!==S||N.numSpotShadows!==E||N.numSpotMaps!==g||N.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=f,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+g-w,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,N.sunLength=p,N.directionalLength=m,N.pointLength=f,N.spotLength=M,N.rectAreaLength=A,N.hemiLength=y,N.numSunShadows=x,N.numDirectionalShadows=b,N.numPointShadows=S,N.numSpotShadows=E,N.numSpotMaps=g,N.numLightProbes=C,n.version=zx++)}function l(c,h){let d=0,u=0,p=0,x=0,_=0,m=0,f=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let y=c[M];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(y.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),x++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:n}}function Bd(i){let e=new Gx(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Hx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bd(i),e.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,qx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Yx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kd=new lt,ao=new F,hh=new F;function Zx(i,e,t){let n=new Vs,s=new Ie,r=new Ie,o=new Pt,a=new ya,l=new Ma,c={},h=t.maxTextureSize,d={[ki]:hn,[hn]:ki,[nn]:nn},u=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new nt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let f=this.type;this.render=function(S,E,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Du&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let w=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=f!==this.type;D&&E.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=S.length;P<z;P++){let W=S[P],$=W.shadow;if($===void 0){He("WebGLShadowMap:",W,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ee=$.getFrameExtents();s.multiply(ee),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,$.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||D===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ys){if(W.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new mn(s.x,s.y,{format:Hi,type:zn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),$.map.texture.name=W.name+".shadowMap",$.map.depthTexture=new Ni(s.x,s.y,Rn),$.map.depthTexture.name=W.name+".shadowMapDepth",$.map.depthTexture.format=Jn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt}else W.isPointLight?($.map=new Cl(s.x),$.map.depthTexture=new da(s.x,kn)):($.map=new mn(s.x,s.y),$.map.depthTexture=new Ni(s.x,s.y,kn)),$.map.depthTexture.name=W.name+".shadowMap",$.map.depthTexture.format=Jn,this.type===ts?($.map.depthTexture.compareFunction=K?wl:bl,$.map.depthTexture.minFilter=Ut,$.map.depthTexture.magFilter=Ut):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let Q=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();W.isPointLight!==!0&&$.updateMatrices(W,g);for(let se=0;se<Q;se++){let Me=$.getCamera(se);if(W.isPointLight){let ve=$.camera,Ge=$.matrix,Oe=W.distance||ve.far;Oe!==ve.far&&(ve.far=Oe,ve.updateProjectionMatrix()),ao.setFromMatrixPosition(W.matrixWorld),ve.position.copy(ao),hh.copy(ve.position),hh.add(qx[se]),ve.up.copy(Yx[se]),ve.lookAt(hh),ve.updateMatrixWorld(),Ge.makeTranslation(-ao.x,-ao.y,-ao.z),kd.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),$._frustum.setFromProjectionMatrix(kd,ve.coordinateSystem,ve.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,se),i.clear();else{se===0&&(i.setRenderTarget($.map),i.clear());let ve=$.getViewport(se);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),U.viewport(o)}n=$.getFrustum(se),y(E,g,Me,W,this.type)}$.isPointLightShadow!==!0&&this.type===Ys&&M($,g),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,C,N)};function M(S,E){let g=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:Hi,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,g,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,g,p,_,null)}function A(S,E,g,w){let C=null,N=g.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=g.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=C.uuid,D=E.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let z=P[D];z===void 0&&(z=C.clone(),P[D]=z,E.addEventListener("dispose",b)),C=z}if(C.visible=E.visible,C.wireframe=E.wireframe,w===Ys?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:d[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,g.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=g}return C}function y(S,E,g,w,C){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Ys)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,S.matrixWorld);let D=e.update(S),P=S.material;if(Array.isArray(P)){let z=D.groups;for(let W=0,$=z.length;W<$;W++){let ee=z[W],K=P[ee.materialIndex];if(K&&K.visible){let Q=A(S,K,w,C);S.onBeforeShadow(i,S,E,g,D,Q,ee),i.renderBufferDirect(g,null,D,Q,S,ee),S.onAfterShadow(i,S,E,g,D,Q,ee)}}}else if(P.visible){let z=A(S,P,w,C);S.onBeforeShadow(i,S,E,g,D,z,null),i.renderBufferDirect(g,null,D,z,S,null),S.onAfterShadow(i,S,E,g,D,z,null)}}let U=S.children;for(let D=0,P=U.length;D<P;D++)y(U[D],E,g,w,C)}function b(S){S.target.removeEventListener("dispose",b);for(let g in c){let w=c[g],C=S.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}function Jx(i,e){function t(){let V=!1,pe=new Pt,ie=null,fe=new Pt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){V=ge},setClear:function(ge,he,we,Te,Qe){Qe===!0&&(ge*=Te,he*=Te,we*=Te),pe.set(ge,he,we,Te),fe.equals(pe)===!1&&(i.clearColor(ge,he,we,Te),fe.copy(pe))},reset:function(){V=!1,ie=null,fe.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,ie=null,fe=null,ge=null;return{setReversed:function(he){if(pe!==he){let we=e.get("EXT_clip_control");he?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),pe=he;let Te=ge;ge=null,this.setClear(Te)}},getReversed:function(){return pe},setTest:function(he){he?L(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(he){ie!==he&&!V&&(i.depthMask(he),ie=he)},setFunc:function(he){if(pe&&(he=fd[he]),fe!==he){switch(he){case Jo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=he}},setLocked:function(he){V=he},setClear:function(he){ge!==he&&(ge=he,pe&&(he=1-he),i.clearDepth(he))},reset:function(){V=!1,ie=null,fe=null,ge=null,pe=!1}}}function s(){let V=!1,pe=null,ie=null,fe=null,ge=null,he=null,we=null,Te=null,Qe=null;return{setTest:function(et){V||(et?L(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(et){pe!==et&&!V&&(i.stencilMask(et),pe=et)},setFunc:function(et,Ht,Hn){(ie!==et||fe!==Ht||ge!==Hn)&&(i.stencilFunc(et,Ht,Hn),ie=et,fe=Ht,ge=Hn)},setOp:function(et,Ht,Hn){(he!==et||we!==Ht||Te!==Hn)&&(i.stencilOp(et,Ht,Hn),he=et,we=Ht,Te=Hn)},setLocked:function(et){V=et},setClear:function(et){Qe!==et&&(i.clearStencil(et),Qe=et)},reset:function(){V=!1,pe=null,ie=null,fe=null,ge=null,he=null,we=null,Te=null,Qe=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],_=null,m=!1,f=null,M=null,A=null,y=null,b=null,S=null,E=null,g=new Fe(0,0,0),w=0,C=!1,N=null,U=null,D=null,P=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ee=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=ee>=2);let Q=null,se={},Me=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ge=new Pt().fromArray(Me),Oe=new Pt().fromArray(ve);function O(V,pe,ie,fe){let ge=new Uint8Array(4),he=i.createTexture();i.bindTexture(V,he),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ie;we++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(pe+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return he}let I={};I[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(Ls),Pe(!1),it(Ec),L(i.CULL_FACE),ze(ei);function L(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function q(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ae(V,pe){return u[V]!==pe?(i.bindFramebuffer(V,pe),u[V]=pe,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function le(V,pe){let ie=x,fe=!1;if(V){ie=p.get(pe),ie===void 0&&(ie=[],p.set(pe,ie));let ge=V.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let he=0,we=ge.length;he<we;he++)ie[he]=i.COLOR_ATTACHMENT0+he;ie.length=ge.length,fe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ie)}function me(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let be={[ns]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};be[Ou]=i.MIN,be[Bu]=i.MAX;let xe={[ku]:i.ZERO,[zu]:i.ONE,[Vu]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(V,pe,ie,fe,ge,he,we,Te,Qe,et){if(V===ei){m===!0&&(q(i.BLEND),m=!1);return}if(m===!1&&(L(i.BLEND),m=!0),V!==Nu){if(V!==f||et!==C){if((M!==ns||b!==ns)&&(i.blendEquation(i.FUNC_ADD),M=ns,b=ns),et)switch(V){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",V);break}else switch(V){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",V);break}A=null,y=null,S=null,E=null,g.set(0,0,0),w=0,f=V,C=et}return}ge=ge||pe,he=he||ie,we=we||fe,(pe!==M||ge!==b)&&(i.blendEquationSeparate(be[pe],be[ge]),M=pe,b=ge),(ie!==A||fe!==y||he!==S||we!==E)&&(i.blendFuncSeparate(xe[ie],xe[fe],xe[he],xe[we]),A=ie,y=fe,S=he,E=we),(Te.equals(g)===!1||Qe!==w)&&(i.blendColor(Te.r,Te.g,Te.b,Qe),g.copy(Te),w=Qe),f=V,C=!1}function Ve(V,pe){V.side===nn?q(i.CULL_FACE):L(i.CULL_FACE);let ie=V.side===hn;pe&&(ie=!ie),Pe(ie),V.blending===Zs&&V.transparent===!1?ze(ei):ze(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let fe=V.stencilWrite;a.setTest(fe),fe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),dt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(V){N!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),N=V)}function it(V){V!==Pu?(L(i.CULL_FACE),V!==U&&(V===Ec?i.cullFace(i.BACK):V===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),U=V}function at(V){V!==D&&($&&i.lineWidth(V),D=V)}function dt(V,pe,ie){V?(L(i.POLYGON_OFFSET_FILL),(P!==pe||z!==ie)&&(P=pe,z=ie,o.getReversed()&&(pe=-pe),i.polygonOffset(pe,ie))):q(i.POLYGON_OFFSET_FILL)}function vt(V){V?L(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ft(V){V===void 0&&(V=i.TEXTURE0+W-1),Q!==V&&(i.activeTexture(V),Q=V)}function k(V,pe,ie){ie===void 0&&(Q===null?ie=i.TEXTURE0+W-1:ie=Q);let fe=se[ie];fe===void 0&&(fe={type:void 0,texture:void 0},se[ie]=fe),(fe.type!==V||fe.texture!==pe)&&(Q!==ie&&(i.activeTexture(ie),Q=ie),i.bindTexture(V,pe||I[V]),fe.type=V,fe.texture=pe)}function ht(){let V=se[Q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function v(){try{i.texSubImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function X(){try{i.texSubImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function _e(){try{i.texStorage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Se(){try{i.texStorage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function oe(){try{i.texImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function G(){try{i.texImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function ne(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function ue(V,pe){d[V]!==pe&&(i.pixelStorei(V,pe),d[V]=pe)}function ce(V){Ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ge.copy(V))}function de(V){Oe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Oe.copy(V))}function ye(V,pe){let ie=c.get(pe);ie===void 0&&(ie=new WeakMap,c.set(pe,ie));let fe=ie.get(V);fe===void 0&&(fe=i.getUniformBlockIndex(pe,V.name),ie.set(V,fe))}function Ce(V,pe){let fe=c.get(pe).get(V);l.get(pe)!==fe&&(i.uniformBlockBinding(pe,fe,V.__bindingPointIndex),l.set(pe,fe))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,se={},u={},p=new WeakMap,x=[],_=null,m=!1,f=null,M=null,A=null,y=null,b=null,S=null,E=null,g=new Fe(0,0,0),w=0,C=!1,N=null,U=null,D=null,P=null,z=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:q,bindFramebuffer:ae,drawBuffers:le,useProgram:me,setBlending:ze,setMaterial:Ve,setFlipSided:Pe,setCullFace:it,setLineWidth:at,setPolygonOffset:dt,setScissorTest:vt,activeTexture:ft,bindTexture:k,unbindTexture:ht,compressedTexImage2D:tt,compressedTexImage3D:R,texImage2D:oe,texImage3D:G,pixelStorei:ue,getParameter:ne,updateUBOMapping:ye,uniformBlockBinding:Ce,texStorage2D:_e,texStorage3D:Se,texSubImage2D:v,texSubImage3D:X,compressedTexSubImage2D:Y,compressedTexSubImage3D:re,scissor:ce,viewport:de,reset:ke}}function $x(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,d=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,v){return x?new OffscreenCanvas(R,v):br("canvas")}function m(R,v,X){let Y=1,re=tt(R);if((re.width>X||re.height>X)&&(Y=X/Math.max(re.width,re.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(Y*re.width),Se=Math.floor(Y*re.height);u===void 0&&(u=_(_e,Se));let oe=v?_(_e,Se):u;return oe.width=_e,oe.height=Se,oe.getContext("2d").drawImage(R,0,0,_e,Se),He("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+Se+")."),oe}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function f(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,v,X,Y,re,_e=!1){if(R!==null){if(i[R]!==void 0)return i[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;Y&&(Se=e.get("EXT_texture_norm16"),Se||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=v;if(v===i.RED&&(X===i.FLOAT&&(oe=i.R32F),X===i.HALF_FLOAT&&(oe=i.R16F),X===i.UNSIGNED_BYTE&&(oe=i.R8),X===i.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),X===i.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.R8UI),X===i.UNSIGNED_SHORT&&(oe=i.R16UI),X===i.UNSIGNED_INT&&(oe=i.R32UI),X===i.BYTE&&(oe=i.R8I),X===i.SHORT&&(oe=i.R16I),X===i.INT&&(oe=i.R32I)),v===i.RG&&(X===i.FLOAT&&(oe=i.RG32F),X===i.HALF_FLOAT&&(oe=i.RG16F),X===i.UNSIGNED_BYTE&&(oe=i.RG8),X===i.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),X===i.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RG8UI),X===i.UNSIGNED_SHORT&&(oe=i.RG16UI),X===i.UNSIGNED_INT&&(oe=i.RG32UI),X===i.BYTE&&(oe=i.RG8I),X===i.SHORT&&(oe=i.RG16I),X===i.INT&&(oe=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),X===i.UNSIGNED_INT&&(oe=i.RGB32UI),X===i.BYTE&&(oe=i.RGB8I),X===i.SHORT&&(oe=i.RGB16I),X===i.INT&&(oe=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),X===i.UNSIGNED_INT&&(oe=i.RGBA32UI),X===i.BYTE&&(oe=i.RGBA8I),X===i.SHORT&&(oe=i.RGBA16I),X===i.INT&&(oe=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),X===i.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),v===i.RGBA){let G=_e?Sr:ot.getTransfer(re);X===i.FLOAT&&(oe=i.RGBA32F),X===i.HALF_FLOAT&&(oe=i.RGBA16F),X===i.UNSIGNED_BYTE&&(oe=G===gt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),X===i.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function b(R,v){let X;return R?v===null||v===kn||v===$s?X=i.DEPTH24_STENCIL8:v===Rn?X=i.DEPTH32F_STENCIL8:v===Js&&(X=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===kn||v===$s?X=i.DEPTH_COMPONENT24:v===Rn?X=i.DEPTH_COMPONENT32F:v===Js&&(X=i.DEPTH_COMPONENT16),X}function S(R,v){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xt&&R.minFilter!==Ut?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function E(R){let v=R.target;v.removeEventListener("dispose",E),w(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function g(R){let v=R.target;v.removeEventListener("dispose",g),N(v)}function w(R){let v=n.get(R);if(v.__webglInit===void 0)return;let X=R.source,Y=p.get(X);if(Y){let re=Y[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&C(R),Object.keys(Y).length===0&&p.delete(X)}n.remove(R)}function C(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let X=R.source,Y=p.get(X);delete Y[v.__cacheKey],o.memory.textures--}function N(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let re=0;re<v.__webglFramebuffer[Y].length;re++)i.deleteFramebuffer(v.__webglFramebuffer[Y][re]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=R.textures;for(let Y=0,re=X.length;Y<re;Y++){let _e=n.get(X[Y]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(X[Y])}n.remove(R)}let U=0;function D(){U=0}function P(){return U}function z(R){U=R}function W(){let R=U;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function $(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ee(R,v){let X=n.get(R);if(R.isVideoTexture&&k(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let Y=R.image;if(Y===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,R,v);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function K(R,v){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){q(X,R,v);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Q(R,v){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){q(X,R,v);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function se(R,v){let X=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&X.__version!==R.version){ae(X,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let Me={[Ds]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},ve={[Xt]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Ge={[sd]:i.NEVER,[cd]:i.ALWAYS,[rd]:i.LESS,[bl]:i.LEQUAL,[od]:i.EQUAL,[wl]:i.GEQUAL,[ad]:i.GREATER,[ld]:i.NOTEQUAL};function Oe(R,v){if(v.type===Rn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ut||v.magFilter===Ba||v.magFilter===Qr||v.magFilter===ti||v.minFilter===Ut||v.minFilter===Ba||v.minFilter===Qr||v.minFilter===ti)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Me[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Me[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Me[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ve[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Qr&&v.minFilter!==ti||v.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function O(R,v){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",E));let Y=v.source,re=p.get(Y);re===void 0&&(re={},p.set(Y,re));let _e=$(v);if(_e!==R.__cacheKey){re[_e]===void 0&&(re[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[_e].usedTimes++;let Se=re[R.__cacheKey];Se!==void 0&&(re[R.__cacheKey].usedTimes--,Se.usedTimes===0&&C(v)),R.__cacheKey=_e,R.__webglTexture=re[_e].texture}return X}function I(R,v,X){return Math.floor(Math.floor(R/X)/v)}function L(R,v,X,Y){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,Y,v.data);else{_e.sort((ue,ce)=>ue.start-ce.start);let Se=0;for(let ue=1;ue<_e.length;ue++){let ce=_e[Se],de=_e[ue],ye=ce.start+ce.count,Ce=I(de.start,v.width,4),ke=I(ce.start,v.width,4);de.start<=ye+1&&Ce===ke&&I(de.start+de.count-1,v.width,4)===Ce?ce.count=Math.max(ce.count,de.start+de.count-ce.start):(++Se,_e[Se]=de)}_e.length=Se+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),G=t.getParameter(i.UNPACK_SKIP_PIXELS),ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ue=0,ce=_e.length;ue<ce;ue++){let de=_e[ue],ye=Math.floor(de.start/4),Ce=Math.ceil(de.count/4),ke=ye%v.width,V=Math.floor(ye/v.width),pe=Ce,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,ke,V,pe,ie,X,Y,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,G),t.pixelStorei(i.UNPACK_SKIP_ROWS,ne)}}function q(R,v,X){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let re=O(R,v),_e=v.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+X);let Se=n.get(_e);if(_e.version!==Se.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=ot.getPrimaries(ot.workingColorSpace),fe=v.colorSpace===yi?null:ot.getPrimaries(v.colorSpace),ge=v.colorSpace===yi||ie===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let G=m(v.image,!1,s.maxTextureSize);G=ht(v,G);let ne=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),ce=y(v.internalFormat,ne,ue,v.normalized,v.colorSpace,v.isVideoTexture);Oe(Y,v);let de,ye=v.mipmaps,Ce=v.isVideoTexture!==!0,ke=Se.__version===void 0||re===!0,V=_e.dataReady,pe=S(v,G);if(v.isDepthTexture)ce=b(v.format===Gi,v.type),ke&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,ce,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,ce,G.width,G.height,0,ne,ue,null));else if(v.isDataTexture)if(ye.length>0){Ce&&ke&&t.texStorage2D(i.TEXTURE_2D,pe,ce,ye[0].width,ye[0].height);for(let ie=0,fe=ye.length;ie<fe;ie++)de=ye[ie],Ce?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ne,ue,de.data):t.texImage2D(i.TEXTURE_2D,ie,ce,de.width,de.height,0,ne,ue,de.data);v.generateMipmaps=!1}else Ce?(ke&&t.texStorage2D(i.TEXTURE_2D,pe,ce,G.width,G.height),V&&L(v,G,ne,ue)):t.texImage2D(i.TEXTURE_2D,0,ce,G.width,G.height,0,ne,ue,G.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ce&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,ye[0].width,ye[0].height,G.depth);for(let ie=0,fe=ye.length;ie<fe;ie++)if(de=ye[ie],v.format!==In)if(ne!==null)if(Ce){if(V)if(v.layerUpdates.size>0){let ge=Qc(de.width,de.height,v.format,v.type);for(let he of v.layerUpdates){let we=de.data.subarray(he*ge/de.data.BYTES_PER_ELEMENT,(he+1)*ge/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,he,de.width,de.height,1,ne,we)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,G.depth,ne,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,ce,de.width,de.height,G.depth,0,de.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,G.depth,ne,ue,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,ce,de.width,de.height,G.depth,0,ne,ue,de.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ce&&ke&&t.texStorage2D(i.TEXTURE_2D,pe,ce,ye[0].width,ye[0].height);for(let ie=0,fe=ye.length;ie<fe;ie++)de=ye[ie],v.format!==In?ne!==null?Ce?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ne,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,ce,de.width,de.height,0,de.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ne,ue,de.data):t.texImage2D(i.TEXTURE_2D,ie,ce,de.width,de.height,0,ne,ue,de.data)}else if(v.isDataArrayTexture)if(Ce){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,G.width,G.height,G.depth),V)if(v.layerUpdates.size>0){let ie=Qc(G.width,G.height,v.format,v.type);for(let fe of v.layerUpdates){let ge=G.data.subarray(fe*ie/G.data.BYTES_PER_ELEMENT,(fe+1)*ie/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,G.width,G.height,1,ne,ue,ge)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,ne,ue,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,G.width,G.height,G.depth,0,ne,ue,G.data);else if(v.isData3DTexture)Ce?(ke&&t.texStorage3D(i.TEXTURE_3D,pe,ce,G.width,G.height,G.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,ne,ue,G.data)):t.texImage3D(i.TEXTURE_3D,0,ce,G.width,G.height,G.depth,0,ne,ue,G.data);else if(v.isFramebufferTexture){if(ke)if(Ce)t.texStorage2D(i.TEXTURE_2D,pe,ce,G.width,G.height);else{let ie=G.width,fe=G.height;for(let ge=0;ge<pe;ge++)t.texImage2D(i.TEXTURE_2D,ge,ce,ie,fe,0,ne,ue,null),ie>>=1,fe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),G.parentNode!==ie){ie.appendChild(G),d.add(v),ie.onpaint=fe=>{let ge=fe.changedElements;for(let he of d)ge.includes(he.image)&&(he.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,G);else{let ge=i.RGBA,he=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,he,we,G)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ce&&ke){let ie=tt(ye[0]);t.texStorage2D(i.TEXTURE_2D,pe,ce,ie.width,ie.height)}for(let ie=0,fe=ye.length;ie<fe;ie++)de=ye[ie],Ce?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ne,ue,de):t.texImage2D(i.TEXTURE_2D,ie,ce,ne,ue,de);v.generateMipmaps=!1}else if(Ce){if(ke){let ie=tt(G);t.texStorage2D(i.TEXTURE_2D,pe,ce,ie.width,ie.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,ue,G)}else t.texImage2D(i.TEXTURE_2D,0,ce,ne,ue,G);f(v)&&M(Y),Se.__version=_e.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ae(R,v,X){if(v.image.length!==6)return;let Y=O(R,v),re=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let _e=n.get(re);if(re.version!==_e.__version||Y===!0){t.activeTexture(i.TEXTURE0+X);let Se=ot.getPrimaries(ot.workingColorSpace),oe=v.colorSpace===yi?null:ot.getPrimaries(v.colorSpace),G=v.colorSpace===yi||Se===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let ne=v.isCompressedTexture||v.image[0].isCompressedTexture,ue=v.image[0]&&v.image[0].isDataTexture,ce=[];for(let he=0;he<6;he++)!ne&&!ue?ce[he]=m(v.image[he],!0,s.maxCubemapSize):ce[he]=ue?v.image[he].image:v.image[he],ce[he]=ht(v,ce[he]);let de=ce[0],ye=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),ke=y(v.internalFormat,ye,Ce,v.normalized,v.colorSpace),V=v.isVideoTexture!==!0,pe=_e.__version===void 0||Y===!0,ie=re.dataReady,fe=S(v,de);Oe(i.TEXTURE_CUBE_MAP,v);let ge;if(ne){V&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ke,de.width,de.height);for(let he=0;he<6;he++){ge=ce[he].mipmaps;for(let we=0;we<ge.length;we++){let Te=ge[we];v.format!==In?ye!==null?V?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we,0,0,Te.width,Te.height,ye,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we,ke,Te.width,Te.height,0,Te.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we,0,0,Te.width,Te.height,ye,Ce,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we,ke,Te.width,Te.height,0,ye,Ce,Te.data)}}}else{if(ge=v.mipmaps,V&&pe){ge.length>0&&fe++;let he=tt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ke,he.width,he.height)}for(let he=0;he<6;he++)if(ue){V?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ce[he].width,ce[he].height,ye,Ce,ce[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ke,ce[he].width,ce[he].height,0,ye,Ce,ce[he].data);for(let we=0;we<ge.length;we++){let Qe=ge[we].image[he].image;V?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we+1,0,0,Qe.width,Qe.height,ye,Ce,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we+1,ke,Qe.width,Qe.height,0,ye,Ce,Qe.data)}}else{V?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ye,Ce,ce[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ke,ye,Ce,ce[he]);for(let we=0;we<ge.length;we++){let Te=ge[we];V?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we+1,0,0,ye,Ce,Te.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we+1,ke,ye,Ce,Te.image[he])}}}f(v)&&M(i.TEXTURE_CUBE_MAP),_e.__version=re.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function le(R,v,X,Y,re,_e){let Se=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),G=y(X.internalFormat,Se,oe,X.normalized,X.colorSpace),ne=n.get(v),ue=n.get(X);if(ue.__renderTarget=v,!ne.__hasExternalTextures){let ce=Math.max(1,v.width>>_e),de=Math.max(1,v.height>>_e);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,G,ce,de,v.depth,0,Se,oe,null):t.texImage2D(re,_e,G,ce,de,0,Se,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ft(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,re,ue.__webglTexture,0,vt(v)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,re,ue.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(R,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Y=v.depthTexture,re=Y&&Y.isDepthTexture?Y.type:null,_e=b(v.stencilBuffer,re),Se=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(v),_e,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(v),_e,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_e,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,R)}else{let Y=v.textures;for(let re=0;re<Y.length;re++){let _e=Y[re],Se=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),G=y(_e.internalFormat,Se,oe,_e.normalized,_e.colorSpace);ft(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(v),G,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(v),G,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,G,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(R,v,X){let Y=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(v.depthTexture);if(re.__renderTarget=v,(!re.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y){if(re.__webglInit===void 0&&(re.__webglInit=!0,v.depthTexture.addEventListener("dispose",E)),re.__webglTexture===void 0){re.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,v.depthTexture);let ne=r.convert(v.depthTexture.format),ue=r.convert(v.depthTexture.type),ce;v.depthTexture.format===Jn?ce=i.DEPTH_COMPONENT24:v.depthTexture.format===Gi&&(ce=i.DEPTH24_STENCIL8);for(let de=0;de<6;de++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ce,v.width,v.height,0,ne,ue,null)}}else ee(v.depthTexture,0);let _e=re.__webglTexture,Se=vt(v),oe=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,G=v.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Jn)ft(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,oe,_e,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,G,oe,_e,0);else if(v.depthTexture.format===Gi)ft(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,oe,_e,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,G,oe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(R){let v=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",re)};Y.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=Y}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let Y=0;Y<6;Y++)be(v.__webglFramebuffer[Y],R,Y);else{let Y=R.texture.mipmaps;Y&&Y.length>0?be(v.__webglFramebuffer[0],R,0):be(v.__webglFramebuffer,R,0)}else if(X){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),me(v.__webglDepthbuffer[Y],R,!1);else{let re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,_e)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),me(v.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,v,X){let Y=n.get(R);v!==void 0&&le(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&xe(R)}function Ve(R){let v=R.texture,X=n.get(R),Y=n.get(v);R.addEventListener("dispose",g);let re=R.textures,_e=R.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),_e){X.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[oe]=[];for(let G=0;G<v.mipmaps.length;G++)X.__webglFramebuffer[oe][G]=i.createFramebuffer()}else X.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)X.__webglFramebuffer[oe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Se)for(let oe=0,G=re.length;oe<G;oe++){let ne=n.get(re[oe]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ft(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let oe=0;oe<re.length;oe++){let G=re[oe];X.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[oe]);let ne=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),ce=y(G.internalFormat,ne,ue,G.normalized,G.colorSpace,R.isXRRenderTarget===!0),de=vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,X.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),me(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0)for(let G=0;G<v.mipmaps.length;G++)le(X.__webglFramebuffer[oe][G],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,G);else le(X.__webglFramebuffer[oe],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);f(v)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,G=re.length;oe<G;oe++){let ne=re[oe],ue=n.get(ne),ce=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ue.__webglTexture),Oe(ce,ne),le(X.__webglFramebuffer,R,ne,i.COLOR_ATTACHMENT0+oe,ce,0),f(ne)&&M(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Oe(oe,v),v.mipmaps&&v.mipmaps.length>0)for(let G=0;G<v.mipmaps.length;G++)le(X.__webglFramebuffer[G],R,v,i.COLOR_ATTACHMENT0,oe,G);else le(X.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,oe,0);f(v)&&M(oe),t.unbindTexture()}R.depthBuffer&&xe(R)}function Pe(R){let v=R.textures;for(let X=0,Y=v.length;X<Y;X++){let re=v[X];if(f(re)){let _e=A(R),Se=n.get(re).__webglTexture;t.bindTexture(_e,Se),M(_e),t.unbindTexture()}}}let it=[],at=[];function dt(R){if(R.samples>0){if(ft(R)===!1){let v=R.textures,X=R.width,Y=R.height,re=i.COLOR_BUFFER_BIT,_e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(R),oe=v.length>1;if(oe)for(let ne=0;ne<v.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let G=R.texture.mipmaps;G&&G.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ne=0;ne<v.length;ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ne]);let ue=n.get(v[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,X,Y,0,0,X,Y,re,i.NEAREST),l===!0&&(it.length=0,at.length=0,it.push(i.COLOR_ATTACHMENT0+ne),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(it.push(_e),at.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ne=0;ne<v.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ne]);let ue=n.get(v[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function vt(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function k(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function ht(R,v){let X=R.colorSpace,Y=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Mr&&X!==yi&&(ot.getTransfer(X)===gt?(Y!==In||re!==gn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),v}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=D,this.getTextureUnits=P,this.setTextureUnits=z,this.setTexture2D=ee,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=se,this.rebindTextures=ze,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Kx(i,e){function t(n,s=yi){let r,o=ot.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===In)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===ja||n===Qa||n===el||n===so||n===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ka)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===yl||n===ro||n===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new _h,f={},M=t.getContextAttributes(),A=null,y=null,b=[],S=[],E=new Ie,g=null,w=null,C=new Qt;C.viewport=new Pt;let N=new Qt;N.viewport=new Pt;let U=[C,N],D=new Na,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let L=b[I];return L===void 0&&(L=new Bs,b[I]=L),L.getTargetRaySpace()},this.getControllerGrip=function(I){let L=b[I];return L===void 0&&(L=new Bs,b[I]=L),L.getGripSpace()},this.getHand=function(I){let L=b[I];return L===void 0&&(L=new Bs,b[I]=L),L.getHandSpace()};function W(I){let L=S.indexOf(I.inputSource);if(L===-1)return;let q=b[L];q!==void 0&&(q.update(I.inputSource,I.frame,c||o),q.dispatchEvent({type:I.type,data:I.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ee);for(let I=0;I<b.length;I++){let L=S[I];L!==null&&(S[I]=null,b[I].disconnect(L))}P=null,z=null,m.reset();for(let I in f)delete f[I];if(e.setRenderTarget(A),p=null,u=null,d=null,s=null,y=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),w!==null){let I=w.camera;I.fov=w.fov,I.zoom=w.zoom,I.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ae=null,le=null;M.depth&&(le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=M.stencil?Gi:Jn,ae=M.stencil?$s:kn);let me={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new mn(u.textureWidth,u.textureHeight,{format:In,type:gn,depthTexture:new Ni(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mn(p.framebufferWidth,p.framebufferHeight,{format:In,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(I){for(let L=0;L<I.removed.length;L++){let q=I.removed[L],ae=S.indexOf(q);ae>=0&&(S[ae]=null,b[ae].disconnect(q))}for(let L=0;L<I.added.length;L++){let q=I.added[L],ae=S.indexOf(q);if(ae===-1){for(let me=0;me<b.length;me++)if(me>=S.length){S.push(q),ae=me;break}else if(S[me]===null){S[me]=q,ae=me;break}if(ae===-1)break}let le=b[ae];le&&le.connect(q)}}let K=new F,Q=new F;function se(I,L,q){K.setFromMatrixPosition(L.matrixWorld),Q.setFromMatrixPosition(q.matrixWorld);let ae=K.distanceTo(Q),le=L.projectionMatrix.elements,me=q.projectionMatrix.elements,be=le[14]/(le[10]-1),xe=le[14]/(le[10]+1),ze=(le[9]+1)/le[5],Ve=(le[9]-1)/le[5],Pe=(le[8]-1)/le[0],it=(me[8]+1)/me[0],at=be*Pe,dt=be*it,vt=ae/(-Pe+it),ft=vt*-Pe;if(L.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(ft),I.translateZ(vt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),le[10]===-1)I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let k=be+vt,ht=xe+vt,tt=at-ft,R=dt+(ae-ft),v=ze*xe/ht*k,X=Ve*xe/ht*k;I.projectionMatrix.makePerspective(tt,R,v,X,k,ht),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function Me(I,L){L===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(L.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let L=I.near,q=I.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(q=m.depthFar)),D.near=N.near=C.near=L,D.far=N.far=C.far=q,(P!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,z=D.far),D.layers.mask=I.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let ae=I.parent,le=D.cameras;Me(D,ae);for(let me=0;me<le.length;me++)Me(le[me],ae);le.length===2?se(D,C,N):D.projectionMatrix.copy(C.projectionMatrix),w===null&&I.isPerspectiveCamera&&(w={camera:I,fov:I.fov,zoom:I.zoom}),ve(I,D,ae)};function ve(I,L,q){q===null?I.matrix.copy(L.matrixWorld):(I.matrix.copy(q.matrixWorld),I.matrix.invert(),I.matrix.multiply(L.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=sa*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(I){return f[I]};let Ge=null;function Oe(I,L){if(h=L.getViewerPose(c||o),x=L,h!==null){let q=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ae=!1;q.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let xe=0;xe<q.length;xe++){let ze=q[xe],Ve=null;if(p!==null)Ve=p.getViewport(ze);else{let it=d.getViewSubImage(u,ze);Ve=it.viewport,xe===0&&(e.setRenderTargetTextures(y,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(y))}let Pe=U[xe];Pe===void 0&&(Pe=new Qt,Pe.layers.enable(xe),Pe.viewport=new Pt,U[xe]=Pe),Pe.matrix.fromArray(ze.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ze.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),xe===0&&(D.matrix.copy(Pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(Pe)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let xe=d.getDepthInformation(q[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let xe=0;xe<q.length;xe++){let ze=q[xe].camera;if(ze){let Ve=f[ze];Ve||(Ve=new Fr,f[ze]=Ve);let Pe=d.getCameraImage(ze);Ve.sourceTexture=Pe}}}}for(let q=0;q<b.length;q++){let ae=S[q],le=b[q];ae!==null&&le!==void 0&&le.update(ae,L,c||o)}Ge&&Ge(I,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),x=null}let O=new zd;O.setAnimationLoop(Oe),this.setAnimationLoop=function(I){Ge=I},this.dispose=function(){}}},e_=new lt,qd=new Ze;qd.set(-1,0,0,0,1,0,0,0,1);function t_(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,$c(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,A,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),A=M.envMap,y=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let S=b.program;n.uniformBlockBinding(y,S)}function c(y,b){let S=s[y.id];S===void 0&&(m(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",M));let E=b.program;n.updateUBOMapping(y,E);let g=e.render.frame;r[y.id]!==g&&(u(y),r[y.id]=g)}function h(y){let b=d();y.__bindingPointIndex=b;let S=i.createBuffer(),E=y.__size,g=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let g=0,w=S.length;g<w;g++){let C=S[g];if(Array.isArray(C))for(let N=0,U=C.length;N<U;N++)p(C[N],g,N,E);else p(C,g,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,S,E){if(_(y,b,S,E)===!0){let g=y.__offset,w=y.value;if(Array.isArray(w)){let C=0;for(let N=0;N<w.length;N++){let U=w[N],D=f(U);x(U,y.__data,C),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(w,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,y.__data)}}function x(y,b,S){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,S)}function _(y,b,S,E){let g=y.value,w=b+"_"+S;if(E[w]===void 0)return typeof g=="number"||typeof g=="boolean"?E[w]=g:ArrayBuffer.isView(g)?E[w]=g.slice():E[w]=g.clone(),!0;{let C=E[w];if(typeof g=="number"||typeof g=="boolean"){if(C!==g)return E[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(C.equals(g)===!1)return C.copy(g),!0}}return!1}function m(y){let b=y.uniforms,S=0,E=16;for(let w=0,C=b.length;w<C;w++){let N=Array.isArray(b[w])?b[w]:[b[w]];for(let U=0,D=N.length;U<D;U++){let P=N[U],z=Array.isArray(P.value)?P.value:[P.value];for(let W=0,$=z.length;W<$;W++){let ee=z[W],K=f(ee),Q=S%E,se=Q%K.boundary,Me=Q+se;S+=se,Me!==0&&E-Me<K.storage&&(S+=E-Me),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=K.storage}}}let g=S%E;return g>0&&(S+=E-g),y.__size=S,y.__cache={},this}function f(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),b}function M(y){let b=y.target;b.removeEventListener("dispose",M);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function A(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:A}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function s_(){return ni===null&&(ni=new xi(i_,16,16,Hi,zn),ni.name="DFG_LUT",ni.minFilter=Ut,ni.magFilter=Ut,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Rl=class{constructor(e={}){let{canvas:t=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=p,m=new Set([Xa,Wa,Ha]),f=new Set([gn,kn,Js,$s,za,Va]),M=new Uint32Array(4),A=new Int32Array(4),y=new F,b=null,S=null,E=[],g=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,D=null,P=null,z=null;this._outputColorSpace=ln;let W=0,$=0,ee=null,K=-1,Q=null,se=new Pt,Me=new Pt,ve=null,Ge=new Fe(0),Oe=0,O=t.width,I=t.height,L=1,q=null,ae=null,le=new Pt(0,0,O,I),me=new Pt(0,0,O,I),be=!1,xe=new Vs,ze=!1,Ve=!1,Pe=new lt,it=new F,at=new Pt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function ft(){return ee===null?L:1}let k=n;function ht(T,H){return t.getContext(T,H)}let tt,R,v,X,Y,re,_e,Se,oe,G,ne,ue,ce,de,ye,Ce,ke,V,pe,ie,fe,ge,he;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ht,!1),k===null){let H="webgl2";if(k=ht(H,T),k===null)throw ht(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(T){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ht,!1),Xe("WebGLRenderer: "+T.message),T}function we(){tt=new ug(k),tt.init(),fe=new Kx(k,tt),R=new tg(k,tt,e,fe),v=new Jx(k,tt),R.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),D=k.createFramebuffer(),P=k.createFramebuffer(),z=k.createFramebuffer(),X=new pg(k),Y=new Ux,re=new $x(k,tt,v,Y,R,fe,X),_e=new hg(C),Se=new gp(k),ge=new Q0(k,Se),oe=new dg(k,Se,X,ge),G=new gg(k,oe,Se,ge,X),V=new mg(k,R,re),ye=new ng(Y),ne=new Nx(C,_e,tt,R,ge,ye),ue=new t_(C,Y),ce=new Ox,de=new Hx(tt),ke=new j0(C,_e,v,G,x,l),Ce=new Zx(C,G,R),he=new n_(k,X,R,v),pe=new eg(k,tt,X),ie=new fg(k,tt,X),X.programs=ne.programs,C.capabilities=R,C.extensions=tt,C.properties=Y,C.renderLists=ce,C.shadowMap=Ce,C.state=v,C.info=X}_!==gn&&(w=new _g(_,t.width,t.height,a,s,r));let Te=new vh(C,k);this.xr=Te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(T){T!==void 0&&(L=T,this.setSize(O,I,!1))},this.getSize=function(T){return T.set(O,I)},this.setSize=function(T,H,j=!0){if(Te.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,I=H,t.width=Math.floor(T*L),t.height=Math.floor(H*L),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(O*L,I*L).floor()},this.setDrawingBufferSize=function(T,H,j){O=T,I=H,L=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(_===gn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(le)},this.setViewport=function(T,H,j,Z){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,H,j,Z),v.viewport(se.copy(le).multiplyScalar(L).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,H,j,Z){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,H,j,Z),v.scissor(Me.copy(me).multiplyScalar(L).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){v.setScissorTest(be=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,j=!0){let Z=0;if(T){let J=!1;if(ee!==null){let Re=ee.texture.format;J=m.has(Re)}if(J){let Re=ee.texture.type,De=f.has(Re),Ee=ke.getClearColor(),Ne=ke.getClearAlpha(),Be=Ee.r,Ke=Ee.g,st=Ee.b;De?(M[0]=Be,M[1]=Ke,M[2]=st,M[3]=Ne,k.clearBufferuiv(k.COLOR,0,M)):(A[0]=Be,A[1]=Ke,A[2]=st,A[3]=Ne,k.clearBufferiv(k.COLOR,0,A))}else Z|=k.COLOR_BUFFER_BIT}H&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ht,!1),ke.dispose(),ce.dispose(),de.dispose(),Y.dispose(),_e.dispose(),G.dispose(),ge.dispose(),he.dispose(),ne.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ih),Te.removeEventListener("sessionend",Ph),Ji.stop()};function Qe(T){T.preventDefault(),wr("WebGLRenderer: Context Lost."),N=!0}function et(){wr("WebGLRenderer: Context Restored."),N=!1;let T=X.autoReset,H=Ce.enabled,j=Ce.autoUpdate,Z=Ce.needsUpdate,J=Ce.type;we(),X.autoReset=T,Ce.enabled=H,Ce.autoUpdate=j,Ce.needsUpdate=Z,Ce.type=J}function Ht(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Hn(T){let H=T.target;H.removeEventListener("dispose",Hn),xf(H)}function xf(T){_f(T),Y.remove(T)}function _f(T){let H=Y.get(T).programs;H!==void 0&&(H.forEach(function(j){ne.releaseProgram(j)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,Z,J,Re){H===null&&(H=dt);let De=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Mf(T,H,j,Z,J);v.setMaterial(Z,De);let Ne=j.index,Be=1;if(Z.wireframe===!0){if(Ne=oe.getWireframeAttribute(j),Ne===void 0)return;Be=2}let Ke=j.drawRange,st=j.attributes.position,Ue=Ke.start*Be,mt=(Ke.start+Ke.count)*Be;Re!==null&&(Ue=Math.max(Ue,Re.start*Be),mt=Math.min(mt,(Re.start+Re.count)*Be)),Ne!==null?(Ue=Math.max(Ue,0),mt=Math.min(mt,Ne.count)):st!=null&&(Ue=Math.max(Ue,0),mt=Math.min(mt,st.count));let Ft=mt-Ue;if(Ft<0||Ft===1/0)return;ge.setup(J,Z,Ee,j,Ne);let Ct,bt=pe;if(Ne!==null&&(Ct=Se.get(Ne),bt=ie,bt.setIndex(Ct)),J.isMesh)Z.wireframe===!0?(v.setLineWidth(Z.wireframeLinewidth*ft()),bt.setMode(k.LINES)):bt.setMode(k.TRIANGLES);else if(J.isLine){let Jt=Z.linewidth;Jt===void 0&&(Jt=1),v.setLineWidth(Jt*ft()),J.isLineSegments?bt.setMode(k.LINES):J.isLineLoop?bt.setMode(k.LINE_LOOP):bt.setMode(k.LINE_STRIP)}else J.isPoints?bt.setMode(k.POINTS):J.isSprite&&bt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Jt=J._multiDrawStarts,Le=J._multiDrawCounts,on=J._multiDrawCount,ut=Ne?Se.get(Ne).bytesPerElement:1,En=Y.get(Z).currentProgram.getUniforms();for(let Wn=0;Wn<on;Wn++)En.setValue(k,"_gl_DrawID",Wn),bt.render(Jt[Wn]/ut,Le[Wn])}else if(J.isInstancedMesh)bt.renderInstances(Ue,Ft,J.count);else if(j.isInstancedBufferGeometry){let Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,Jt);bt.renderInstances(Ue,Ft,Le)}else bt.render(Ue,Ft)};function Rh(T,H,j,Z){U!==null&&T.isNodeMaterial&&U.setObject(Z,T),ze===!0&&ye.setState(T,j,!1),T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,_o(T,H,Z),T.side=ki,T.needsUpdate=!0,_o(T,H,Z),T.side=nn):_o(T,H,Z)}this.compile=function(T,H,j=null){j===null&&(j=T),U!==null&&U.renderStart(T,H,j),S=de.get(j),S.init(H),g.push(S),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),T!==j&&T.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Ve=this.localClippingEnabled,ze=ye.init(this.clippingPlanes,Ve),ze===!0&&ye.setGlobalState(this.clippingPlanes,H),U!==null&&Ce.render(S.state.shadowsArray,j,H);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Re=J.material;if(Re)if(Array.isArray(Re))for(let De=0;De<Re.length;De++){let Ee=Re[De];Rh(Ee,j,H,J),Z.add(Ee)}else Rh(Re,j,H,J),Z.add(Re)}),S=g.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(T,H,j=null){let Z=this.compile(T,H,j);return new Promise(J=>{function Re(){if(Z.forEach(function(De){let Ne=Y.get(De).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(De)}),Z.size===0){J(T);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let kl=null;function vf(T){kl&&kl(T)}function Ih(){Ji.stop()}function Ph(){Ji.start()}let Ji=new zd;Ji.setAnimationLoop(vf),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(T){kl=T,Te.setAnimationLoop(T),T===null?Ji.stop():Ji.start()},Te.addEventListener("sessionstart",Ih),Te.addEventListener("sessionend",Ph),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(T,H);let j=Te.enabled===!0&&Te.isPresenting===!0,Z=w!==null&&(ee===null||j)&&w.begin(C,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(H),H=Te.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,H,ee),S=de.get(T,g.length),S.init(H),S.state.textureUnits=re.getTextureUnits(),g.push(S),Pe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),xe.setFromProjectionMatrix(Pe,Un,H.reversedDepth),Ve=this.localClippingEnabled,ze=ye.init(this.clippingPlanes,Ve),b=ce.get(T,E.length),b.init(),E.push(b),Te.enabled===!0&&Te.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&zl(De,H,-1/0,C.sortObjects)}zl(T,H,0,C.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(q,ae),vt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,vt&&ke.addToRenderList(b,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ze===!0&&ye.beginShadows();let J=S.state.shadowsArray;if(Ce.render(J,T,H),ze===!0&&ye.endShadows(),(Z&&w.hasRenderPass())===!1){let De=b.opaque,Ee=b.transmissive;if(S.setupLights(),H.isArrayCamera){let Ne=H.cameras;if(Ee.length>0)for(let Be=0,Ke=Ne.length;Be<Ke;Be++){let st=Ne[Be];Dh(De,Ee,T,st)}vt&&ke.render(T);for(let Be=0,Ke=Ne.length;Be<Ke;Be++){let st=Ne[Be];Lh(b,T,st,st.viewport)}}else Ee.length>0&&Dh(De,Ee,T,H),vt&&ke.render(T),Lh(b,T,H)}ee!==null&&$===0&&(re.updateMultisampleRenderTarget(ee),re.updateRenderTargetMipmap(ee)),Z&&w.end(C),T.isScene===!0&&T.onAfterRender(C,T,H),ge.resetDefaultState(),K=-1,Q=null,g.pop(),g.length>0?(S=g[g.length-1],re.setTextureUnits(S.state.textureUnits),ze===!0&&ye.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,U!==null&&U.renderEnd()};function zl(T,H,j,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(xe)){Z&&at.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);let De=G.update(T),Ee=T.material;Ee.visible&&b.push(T,De,Ee,j,at.z,null,H)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(xe))){let De=G.update(T),Ee=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),at.copy(T.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),at.copy(De.boundingSphere.center)),at.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ee)){let Ne=De.groups;for(let Be=0,Ke=Ne.length;Be<Ke;Be++){let st=Ne[Be],Ue=Ee[st.materialIndex];Ue&&Ue.visible&&b.push(T,De,Ue,j,at.z,st,H)}}else Ee.visible&&b.push(T,De,Ee,j,at.z,null,H)}}let Re=T.children;for(let De=0,Ee=Re.length;De<Ee;De++)zl(Re[De],H,j,Z)}function Lh(T,H,j,Z){let{opaque:J,transmissive:Re,transparent:De}=T;S.setupLightsView(j),ze===!0&&ye.setGlobalState(C.clippingPlanes,j),Z&&v.viewport(se.copy(Z)),J.length>0&&xo(J,H,j),Re.length>0&&xo(Re,H,j),De.length>0&&xo(De,H,j),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Dh(T,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ue=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new mn(1,1,{generateMipmaps:!0,type:Ue?zn:gn,minFilter:ti,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Re=S.state.transmissionRenderTarget[Z.id],De=Z.viewport||se;Re.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor(Ge),Oe=C.getClearAlpha(),Oe<1&&C.setClearColor(16777215,.5),C.clear(),vt&&ke.render(j);let Ke=C.toneMapping;C.toneMapping=Bn;let st=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ze===!0&&ye.setGlobalState(C.clippingPlanes,Z),xo(T,j,Z),re.updateMultisampleRenderTarget(Re),re.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let mt=0,Ft=H.length;mt<Ft;mt++){let Ct=H[mt],{object:bt,geometry:Jt,material:Le,group:on}=Ct;if(Le.side===nn&&bt.layers.test(Z.layers)){let ut=Le.side;Le.side=hn,Le.needsUpdate=!0,Nh(bt,j,Z,Jt,Le,on),Le.side=ut,Le.needsUpdate=!0,Ue=!0}}Ue===!0&&(re.updateMultisampleRenderTarget(Re),re.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ee,Ne,Be),C.setClearColor(Ge,Oe),st!==void 0&&(Z.viewport=st),C.toneMapping=Ke}function xo(T,H,j){let Z=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Re=T.length;J<Re;J++){let De=T[J],{object:Ee,geometry:Ne,group:Be}=De,Ke=De.material;Ke.allowOverride===!0&&Z!==null&&(Ke=Z),Ee.layers.test(j.layers)&&Nh(Ee,H,j,Ne,Ke,Be)}}function Nh(T,H,j,Z,J,Re){U!==null&&J.isNodeMaterial&&U.setObject(T,J),T.onBeforeRender(C,H,j,Z,J,Re),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(C,H,j,Z,T,Re),J.transparent===!0&&J.side===nn&&J.forceSinglePass===!1?(J.side=hn,J.needsUpdate=!0,C.renderBufferDirect(j,H,Z,J,T,Re),J.side=ki,J.needsUpdate=!0,C.renderBufferDirect(j,H,Z,J,T,Re),J.side=nn):C.renderBufferDirect(j,H,Z,J,T,Re),T.onAfterRender(C,H,j,Z,J,Re)}function _o(T,H,j){H.isScene!==!0&&(H=dt);let Z=Y.get(T),J=S.state.lights,Re=S.state.shadowsArray,De=J.state.version,Ee=ne.getParameters(T,J.state,Re,H,j,S.state.lightProbeGridArray),Ne=ne.getProgramCacheKey(Ee),Be=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=_e.get(T.envMap||Z.environment,Ke),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",Hn),Be=new Map,Z.programs=Be);let st=Be.get(Ne);if(st!==void 0){if(Z.currentProgram===st&&Z.lightsStateVersion===De)return Fh(T,Ee),st}else Ee.uniforms=ne.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,j,Ee),T.onBeforeCompile(Ee,C),st=ne.acquireProgram(Ee,Ne),Be.set(Ne,st),Z.uniforms=Ee.uniforms;let Ue=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=ye.uniform),Fh(T,Ee),Z.needsLights=bf(T),Z.lightsStateVersion=De,Z.needsLights&&(Ue.ambientLightColor.value=J.state.ambient,Ue.lightProbe.value=J.state.probe,Ue.sunLights.value=J.state.sun,Ue.sunLightShadows.value=J.state.sunShadow,Ue.directionalLights.value=J.state.directional,Ue.directionalLightShadows.value=J.state.directionalShadow,Ue.spotLights.value=J.state.spot,Ue.spotLightShadows.value=J.state.spotShadow,Ue.rectAreaLights.value=J.state.rectArea,Ue.ltc_1.value=J.state.rectAreaLTC1,Ue.ltc_2.value=J.state.rectAreaLTC2,Ue.pointLights.value=J.state.point,Ue.pointLightShadows.value=J.state.pointShadow,Ue.hemisphereLights.value=J.state.hemi,Ue.sunShadowMatrix.value=J.state.sunShadowMatrix,Ue.sunShadowCascade.value=J.state.sunShadowCascade,Ue.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ue.spotLightMatrix.value=J.state.spotLightMatrix,Ue.spotLightMap.value=J.state.spotLightMap,Ue.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=S.state.lightProbeGridArray.length>0,Z.currentProgram=st,Z.uniformsList=null,st}function Uh(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Fh(T,H){let j=Y.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function yf(T,H){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let j=0,Z=T.length;j<Z;j++){let J=T[j];if(J.texture!==null&&J.boundingBox.containsPoint(y))return J}return null}function Mf(T,H,j,Z,J){H.isScene!==!0&&(H=dt),re.resetTextureUnits();let Re=H.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ee=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ot.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=_e.get(Z.envMap||De,Ne),Ke=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,st=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ue=!!j.morphAttributes.position,mt=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color,Ct=Bn;Z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=bt!==void 0?bt.length:0,Le=Y.get(Z),on=S.state.lights;if(ze===!0&&(Ve===!0||T!==Q)){let wt=T===Q&&Z.id===K;ye.setState(Z,T,wt)}let ut=!1;Z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==on.state.version||Le.outputColorSpace!==Ee||J.isBatchedMesh&&Le.batching===!1||!J.isBatchedMesh&&Le.batching===!0||J.isBatchedMesh&&Le.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Le.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Le.instancing===!1||!J.isInstancedMesh&&Le.instancing===!0||J.isSkinnedMesh&&Le.skinning===!1||!J.isSkinnedMesh&&Le.skinning===!0||J.isInstancedMesh&&Le.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Le.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Le.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Le.instancingMorph===!1&&J.morphTexture!==null||Le.envMap!==Be||Z.fog===!0&&Le.fog!==Re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ye.numPlanes||Le.numIntersection!==ye.numIntersection)||Le.vertexAlphas!==Ke||Le.vertexTangents!==st||Le.morphTargets!==Ue||Le.morphNormals!==mt||Le.morphColors!==Ft||Le.toneMapping!==Ct||Le.morphTargetsCount!==Jt||!!Le.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,Le.__version=Z.version);let En=Le.currentProgram;ut===!0&&(En=_o(Z,H,J),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,En,Le));let Wn=!1,Ti=!1,ls=!1,yt=En.getUniforms(),Nt=Le.uniforms;if(v.useProgram(En.program)&&(Wn=!0,Ti=!0,ls=!0),Z.id!==K&&(K=Z.id,Ti=!0),Le.needsLights){let wt=yf(S.state.lightProbeGridArray,J);Le.lightProbeGrid!==wt&&(Le.lightProbeGrid=wt,Ti=!0)}if(Wn||Q!==T){v.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",T.projectionMatrix),yt.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ei=yt.map.cameraPosition;Ei!==void 0&&Ei.setValue(k,it.setFromMatrixPosition(T.matrixWorld)),R.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ti=!0,ls=!0)}if(Le.needsLights&&(on.state.sunShadowMap.length>0&&yt.setValue(k,"sunShadowMap",on.state.sunShadowMap,re),on.state.directionalShadowMap.length>0&&yt.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,re),on.state.spotShadowMap.length>0&&yt.setValue(k,"spotShadowMap",on.state.spotShadowMap,re),on.state.pointShadowMap.length>0&&yt.setValue(k,"pointShadowMap",on.state.pointShadowMap,re)),J.isSkinnedMesh){yt.setOptional(k,J,"bindMatrix"),yt.setOptional(k,J,"bindMatrixInverse");let wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),yt.setValue(k,"boneTexture",wt.boneTexture,re))}J.isBatchedMesh&&(yt.setOptional(k,J,"batchingTexture"),yt.setValue(k,"batchingTexture",J._matricesTexture,re),yt.setOptional(k,J,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",J._indirectTexture,re),yt.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",J._colorsTexture,re));let Ai=j.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&V.update(J,j,En),(Ti||Le.receiveShadow!==J.receiveShadow)&&(Le.receiveShadow=J.receiveShadow,yt.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Nt.envMapIntensity.value=H.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=s_()),Ti){if(yt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&Sf(Nt,ls),Re&&Z.fog===!0&&ue.refreshFogUniforms(Nt,Re),ue.refreshMaterialUniforms(Nt,Z,L,I,S.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.lightProbeGrid){let wt=Le.lightProbeGrid;Nt.probesSH.value=wt.texture,Nt.probesMin.value.copy(wt.boundingBox.min),Nt.probesMax.value.copy(wt.boundingBox.max),Nt.probesResolution.value.copy(wt.resolution)}Qs.upload(k,Uh(Le),Nt,re)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qs.upload(k,Uh(Le),Nt,re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(k,"center",J.center),yt.setValue(k,"modelViewMatrix",J.modelViewMatrix),yt.setValue(k,"normalMatrix",J.normalMatrix),yt.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let wt=Z.uniformsGroups;for(let Ei=0,cs=wt.length;Ei<cs;Ei++){let Bh=wt[Ei];he.update(Bh,En),he.bind(Bh,En)}}return En}function Sf(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function bf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,H,j){let Z=Y.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Y.get(T.texture).__webglTexture=H,Y.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let j=Y.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){ee=T,W=H,$=j;let Z=null,J=!1,Re=!1;if(T){let Ee=Y.get(T);if(Ee.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),se.copy(T.viewport),Me.copy(T.scissor),ve=T.scissorTest,v.viewport(se),v.scissor(Me),v.setScissorTest(ve),K=-1;return}else if(Ee.__webglFramebuffer===void 0)re.setupRenderTarget(T);else if(Ee.__hasExternalTextures)re.rebindTextures(T,Y.get(T.texture).__webglTexture,Y.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ke=T.depthTexture;if(Ee.__boundDepthTexture!==Ke){if(Ke!==null&&Y.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Re=!0);let Be=Y.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?Z=Be[H][j]:Z=Be[H],J=!0):T.samples>0&&re.useMultisampledRTT(T)===!1?Z=Y.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[j]:Z=Be,se.copy(T.viewport),Me.copy(T.scissor),ve=T.scissorTest}else se.copy(le).multiplyScalar(L).floor(),Me.copy(me).multiplyScalar(L).floor(),ve=be;if(j!==0&&(Z=D),v.bindFramebuffer(k.FRAMEBUFFER,Z)&&v.drawBuffers(T,Z),v.viewport(se),v.scissor(Me),v.setScissorTest(ve),J){let Ee=Y.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,j)}else if(Re){let Ee=H;for(let Ne=0;Ne<T.textures.length;Ne++){let Be=Y.get(T.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,j,Ee)}}else if(T!==null&&j!==0){let Ee=Y.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,j)}K=-1};function Oh(T){let H=Y.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=R.textureFormatReadable(T.format),H.__typeReadable=R.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,j,Z,J,Re,De,Ee=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){v.bindFramebuffer(k.FRAMEBUFFER,Ne);try{let Be=T.textures[Ee],Ke=Be.format,st=Be.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let Ue=Oh(Be);if(Ue.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&j>=0&&j<=T.height-J&&k.readPixels(H,j,Z,J,fe.convert(Ke),fe.convert(st),Re)}finally{let Be=ee!==null?Y.get(ee).__webglFramebuffer:null;v.bindFramebuffer(k.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,Z,J,Re,De,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(H>=0&&H<=T.width-Z&&j>=0&&j<=T.height-J){v.bindFramebuffer(k.FRAMEBUFFER,Ne);let Be=T.textures[Ee],Ke=Be.format,st=Be.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let Ue=Oh(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,Re.byteLength,k.STREAM_READ),k.readPixels(H,j,Z,J,fe.convert(Ke),fe.convert(st),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ft=ee!==null?Y.get(ee).__webglFramebuffer:null;v.bindFramebuffer(k.FRAMEBUFFER,Ft);let Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dd(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Re),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(mt),k.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(T.image.width*Z),Re=Math.floor(T.image.height*Z),De=H!==null?H.x:0,Ee=H!==null?H.y:0;re.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,De,Ee,J,Re),v.unbindTexture()},this.copyTextureToTexture=function(T,H,j=null,Z=null,J=0,Re=0){let De,Ee,Ne,Be,Ke,st,Ue,mt,Ft,Ct=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(j!==null)De=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ke=j.min.y,st=j.isBox3?j.min.z:0;else{let Nt=Math.pow(2,-J);De=Math.floor(Ct.width*Nt),Ee=Math.floor(Ct.height*Nt),T.isDataArrayTexture?Ne=Ct.depth:T.isData3DTexture?Ne=Math.floor(Ct.depth*Nt):Ne=1,Be=0,Ke=0,st=0}Z!==null?(Ue=Z.x,mt=Z.y,Ft=Z.z):(Ue=0,mt=0,Ft=0);let bt=fe.convert(H.format),Jt=fe.convert(H.type),Le;H.isData3DTexture?(re.setTexture3D(H,0),Le=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(re.setTexture2DArray(H,0),Le=k.TEXTURE_2D_ARRAY):(re.setTexture2D(H,0),Le=k.TEXTURE_2D),v.activeTexture(k.TEXTURE0),v.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),v.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),v.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let on=v.getParameter(k.UNPACK_ROW_LENGTH),ut=v.getParameter(k.UNPACK_IMAGE_HEIGHT),En=v.getParameter(k.UNPACK_SKIP_PIXELS),Wn=v.getParameter(k.UNPACK_SKIP_ROWS),Ti=v.getParameter(k.UNPACK_SKIP_IMAGES);v.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),v.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),v.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),v.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),v.pixelStorei(k.UNPACK_SKIP_IMAGES,st);let ls=T.isDataArrayTexture||T.isData3DTexture,yt=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Nt=Y.get(T),Ai=Y.get(H),wt=Y.get(Nt.__renderTarget),Ei=Y.get(Ai.__renderTarget);v.bindFramebuffer(k.READ_FRAMEBUFFER,wt.__webglFramebuffer),v.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let cs=0;cs<Ne;cs++)ls&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Y.get(T).__webglTexture,J,st+cs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,Re,Ft+cs)),k.blitFramebuffer(Be,Ke,De,Ee,Ue,mt,De,Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);v.bindFramebuffer(k.READ_FRAMEBUFFER,null),v.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Y.has(T)){let Nt=Y.get(T),Ai=Y.get(H);v.bindFramebuffer(k.READ_FRAMEBUFFER,P),v.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let wt=0;wt<Ne;wt++)ls?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.__webglTexture,J,st+wt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nt.__webglTexture,J),yt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ai.__webglTexture,Re,Ft+wt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ai.__webglTexture,Re),J!==0?k.blitFramebuffer(Be,Ke,De,Ee,Ue,mt,De,Ee,k.COLOR_BUFFER_BIT,k.NEAREST):yt?k.copyTexSubImage3D(Le,Re,Ue,mt,Ft+wt,Be,Ke,De,Ee):k.copyTexSubImage2D(Le,Re,Ue,mt,Be,Ke,De,Ee);v.bindFramebuffer(k.READ_FRAMEBUFFER,null),v.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Le,Re,Ue,mt,Ft,De,Ee,Ne,bt,Jt,Ct.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,Re,Ue,mt,Ft,De,Ee,Ne,bt,Ct.data):k.texSubImage3D(Le,Re,Ue,mt,Ft,De,Ee,Ne,bt,Jt,Ct):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Re,Ue,mt,De,Ee,bt,Jt,Ct.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Re,Ue,mt,Ct.width,Ct.height,bt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,Re,Ue,mt,De,Ee,bt,Jt,Ct);v.pixelStorei(k.UNPACK_ROW_LENGTH,on),v.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ut),v.pixelStorei(k.UNPACK_SKIP_PIXELS,En),v.pixelStorei(k.UNPACK_SKIP_ROWS,Wn),v.pixelStorei(k.UNPACK_SKIP_IMAGES,Ti),Re===0&&H.generateMipmaps&&k.generateMipmap(Le),v.unbindTexture()},this.initRenderTarget=function(T){Y.get(T).__webglFramebuffer===void 0&&re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),v.unbindTexture()},this.resetState=function(){W=0,$=0,ee=null,v.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var{sin:pt,cos:Bt,abs:qt,min:Vn,max:un,sqrt:qM,pow:r_,PI:dn,floor:yh,hypot:Xi}=Math,si=dn*2,wn=(i,e=0,t=1)=>un(e,Vn(t,i));function At(i,e,t){let n=wn((t-i)/(e-i));return n*n*(3-2*n)}function ho(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var o_=ho(2050),Ll=Float32Array.from({length:65536},o_);function co(i,e,t){return i+(e-i)*t}function Si(i,e){let t=yh(i),n=yh(e),s=At(0,1,i-t),r=At(0,1,e-n),o=(t&255)+((n&255)<<8);return co(co(Ll[o],Ll[o+1&65535],s),co(Ll[o+256&65535],Ll[o+257&65535],s),r)}function Yd(i){return 94+pt(i*.056)*5.3+pt(i*.127)*1.4+pt(i*.022+.7)*8+pt(i*.31)*.46}function Tn(i){return .34*i+3.65*pt(i*.072)+2.3*pt(i*.035+.5)+pt(.158*i)*.54}function Dl(i){return un(-.8,2.1-i*.015-un(0,i-65)*.004)}var Mi=i=>9.7+1.7*pt(i*.103)+At(60,102,i)*7;function a_(i,e){let t=un(-i-94+8*pt(.05*e)+3*pt(.14*e),qt(e)-128+8*pt(.048*i)+un(0,-i*.15));if(t<=0)return 0;let n=(i+11*Si(i*.06,e*.05))/48,s=(e+20*Si(i*.04,e*.075))/58,r=0,o=.55;for(let l=0;l<7;l++){let c=1-qt(2*Si(n,s)-1);r+=c*c*o;let h=n;n=1.93*n+.86*s+7.5,s=1.97*s-.83*h,o*=.51}let a=qt(e-Tn(i));return(Vn(t*.62,42)*(.45+r*1.65)+r*16*At(0,15,t))*At(0,12,t)*At(7,28+un(0,-i-100)*.16,a)*At(94,48,i)}var Dt=6;function uo(i,e){let t=Yd(e)-i,n=qt(e-Tn(i)),s=(Si(i*.25,e*.25)-.5)*.52+(Si(i*.63,e*.63)-.5)*.32,r=At(Mi(i)-3,Mi(i)+2.4,n+s*3),o=wn(t*.174,-4,Dt)+s*.43;return o=co(o,Dt,At(71,63,i)),co(Vn(o,Dl(i)+s*.6),o,r)+a_(i,e)}var Gt=[{x:19,z:Tn(19),w:32,d:12,y:Dl(19)+.32},{x:-45,z:27,w:44,d:39,y:Dt+.12},{x:78,z:-32,w:14,d:32,y:3},{x:23,z:39,w:36,d:18,y:Dt+.12},{x:-34,z:-65,w:31,d:31,y:Dt+.12}];function Zd(){let e=new Uint8Array(1048576),t=ho(31);for(let s=0;s<512*512;s++){let r=s%512,o=yh(s/512),a=wn(.52+.35*(t()-.5)+.2*(Si(r*.12,o*.1)-.5)+.2*(Si(.05*r,.025*o)-.5));e.set([255*a,255*a,255*a,255],s*4)}let n=new xi(e,512,512);return n.wrapS=n.wrapT=Ds,n.generateMipmaps=!0,n.minFilter=ti,n.magFilter=Ut,n.needsUpdate=!0,n}function Jd(i){let e=ho(970),t=330,n=366,s=[],r=[],o=[],a=[];function l(f){return 152*f+235*r_(f,7)}let c=new Fe(5061945),h=new Fe(14333325),d=new Fe(14139036),u=new Fe(15385746),p=new Fe;for(let f=0;f<=n;f++){let M=l(f*2/n-1);for(let A=0;A<=t;A++){let y=2*A/t-1,b=l(y)+Vn(0,y)*38+(e()-.5)*.43,S=M+(e()-.5)*.44,E=uo(b,S),g=qt(S-Tn(b)),w=E-Dt,C=At(Mi(b)-3,Mi(b)+1,g),N=Si(b*.08,S*.085);if(p.copy(d).lerp(u,C).lerp(h,.45*C),g>Mi(b)-3&&g<Mi(b)+1.7&&b<80&&p.lerp(c,.55),b>68&&p.lerp(u,At(68,88,b)),w>0){let U=pt(.79*E+.73*b+.39*S+3*N);p.lerp(c.clone().lerp(h,wn(.12+Si(.046*b,.048*S)*.42+.09*U)),At(0,4,w))}if(p.multiplyScalar(.71+.29*N+.21*e()-.11*At(1,8,w)),s.push(b,E,S),r.push(p.r,p.g,p.b),a.push((b+E*.63)/45,(S+E*.48)/45),f<n&&A<t){let U=A+f*(t+1),D=U+t+1;o.push(U,D,U+1,D,D+1,U+1)}}}let x=new St;for(let[f,M,A]of[["position",s,3],["color",r,3],["uv",a,2]])x.setAttribute(f,new Ye(M,A));x.setIndex(o),x.computeVertexNormals();let _=new tn({vertexColors:!0,map:Zd(),roughness:1});_.color.setScalar(1.75),_.onBeforeCompile=f=>{f.vertexShader=`varying vec3 ground;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position;`),f.fragmentShader=`varying vec3 ground;
`+f.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float cliff=smoothstep(6.0,10.5,ground.y);
   vec2 rockUV=ground.xz+vec2(.42,-.34)*ground.y;
   float grain=texture2D(map,rockUV*.013).r;
   float bedding=sin(1.12*ground.y+.83*ground.x+.27*ground.z+grain*3.);
   diffuseColor.rgb*=mix(1.,.79+.18*bedding+(grain-.5)*1.78,cliff);
  `)};let m=new nt(x,_);return m.receiveShadow=!0,m.castShadow=!0,i.add(m),m}function $d(i){let e=[],t=[],n=[];for(let h=0;h<=700;h++){let d=h-350;for(let u=0;u<=44;u++){let p=-7+(u<36?u*.92:33.12+(u-36)**2*5);if(e.push(Yd(d)+p,0,d),t.push(p,d),u<44&&h<700){let x=h*45+u,_=x+44+1;n.push(x,_,x+1,_,_+1,x+1)}}}let o=new St;o.setAttribute("position",new Ye(e,3)),o.setAttribute("uv",new Ye(t,2)),o.setIndex(n);let a={value:0,dusk:{value:0}},l=new kt({uniforms:{clock:a,dusk:a.dusk,grain:{value:Zd()}},vertexShader:`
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
 }`}),c=new nt(o,l);return c.frustumCulled=!1,i.add(c),a}function Kd(i,e,t,n){let s=Gt[t[1]],r=Gt[t[2]],o=[[0,-45,38,8,99,-.46,.68,83],[3,-45,42,8,58,-.19,.48,55],[6.5,-45,42,8,50,.13,.42,49],[9.5,s.x,s.z+3,8,47,.29,.47,42],[13.5,s.x,s.z+5,8,36,-.18,.35,35],[16.5,r.x,r.z+3,8,43,-.31,.43,40],[20.5,r.x,r.z+3,8,36,.15,.35,35],[24,8,11,6,226,.36,.76,196],[32,9,9,6,265,-.12,.76,219]],a=o.findIndex(E=>E[0]>e),l=a===-1?o.length-1:a,c=o[l-1],h=o[l],d=wn((e-c[0])/(h[0]-c[0])),u=At(0,1,d),p=l===3||l===5?Math.sin(Math.PI*d)**2:0,[,x,_,m,f,M,A,y]=n?[0,-10,-8,6,237,.07,.94,163]:c.map((E,g)=>E+(h[g]-E)*u),b=Math.max(f,y/(i.aspect*.65))+p*85,S=A+p*.39;i.position.set(x+b*Math.cos(S)*Math.sin(M),m+b*Math.sin(S),_+b*Math.cos(S)*Math.cos(M)),i.lookAt(x,m,_)}function l_(i){let e=new Fn(new Ws(.5,10,8),new tn({roughness:.88}),420),t=new Fn(new Or(.5,12).rotateX(-Math.PI/2),new Lt({color:2431018,opacity:.32,transparent:!0,depthWrite:!1}),22);e.frustumCulled=t.frustumCulled=!1,i.add(e,t);let n=new Tt,s=new Tt,r=new lt,o=new Fe,a=0,l=0;function c(u,p,x,_,m,f,M,A=0,y=0){n.position.set(u,p,x),n.scale.set(_,m,f),n.rotation.set(A,0,y),n.updateMatrix(),e.setMatrixAt(a,r.multiplyMatrices(s.matrix,n.matrix)),e.setColorAt(a++,o.set(M))}function h(u,p,x,_,m,f,M,A){let y=Math.hypot(_-u,m-p,f-x);c((u+_)/2,(p+m)/2,(x+f)/2,M,y+.064,M,A,Math.atan2(x-f,p-m),Math.asin((_-u)/y))}function d(u,p,x,_,m,f,M,A,y,b=1){let S=[10049081,12616277,7881516,14588253][y%4],E=y%2?1322053:3622740;s.position.set(u,p,x),s.rotation.y=_,s.scale.setScalar(f),s.updateMatrix(),n.position.set(.08,.019,-.08),n.rotation.set(0,0,0),n.scale.set(.57,1,.79),n.updateMatrix(),t.setMatrixAt(l++,r.multiplyMatrices(s.matrix,n.matrix));let g=m/(1.3*f)+y*.37,w=Math.sin(g*si),C=.86-.042*w*w*b;c(0,C+.25,.02,.46,.69,.32,M,.085,-.03*w),c(0,C+.46,.032,.5,.23,.29,M),c(0,C+.69,.073,.295,.372,.318,S),c(0,C+.785,.03,.318,.256,.334,2956828),A&&(c(0,C+.24,-.17,.405,.525,.225,A),c(0,C+.15,-.275,.32,.17,.057,16765264));for(let N of[-1,1]){let U=(g+(N<0?.5:0))%1,D=(U-.5)*2,P=(U<.5?.325-1.3*U:-.325+.65*At(0,1,D))*b,z=.096+(U<.5?0:.144*Math.sin(D*Math.PI)*b),W=Math.hypot(P,C-z),$=Math.sqrt(Math.max(.002,.414**2-W*W/4)),ee=(C+z)/2+$*P/W,K=P/2+$*(C-z)/W,Q=N*.112;h(Q,C,0,Q,ee,K,.164,E),h(Q,ee,K,Q,z,P,.125,E),c(Q,z-.033,P+.05,.156,.129,.281,1516083),h(N*.213,C+.45,.02,N*.28,C+.18,-P*.59,.155,M),h(N*.28,C+.18,-P*.59,N*.29,C-.055,.094-P*.94,.109,S),c(N*.29,C-.065,.094-P*.94,.12,.14,.12,S),A&&c(N*.142,C+.35,.155,.05,.34,.081,A)}}return function(p,x){a=l=0;for(let _=0;_<8;_++){let m=(_%2?1.14:1.17)*Math.min(p,9.8),f=44.3+Math.floor(_/2)*1.4-m+(_%2?.34:0),M=f>47?6.19:f>46.1?6.25:f<34.5?6.39:6.24;d(-45+(_%2?.74:-.69)+.18*Math.sin(_*2.6+m*.34),M,f,Math.PI,m,.81+_%3*.037,_%3?16447469:5487305,[15828525,160384,3366820,13385302][_%4],_,1-At(9,10,p))}for(let _=0;_<6;_++){let m=_%3,f=_<3?1:-1,M=Math.min(5.15,Math.max(0,p-6.4)*.91),A=-3.12+M-m*.85,y=m===1;d(x.x+f*A,6.25,x.z+(f===1?6.48:7.67),f*Math.PI/2,M,y?.75:1.035,[1264982,16760617,16775392,9977667,5357770,15390646][_],y?2638676:0,_+2,At(6.4,7,p)*(1-At(11.6,12.13,p)))}e.count=a,t.count=l,e.instanceMatrix.needsUpdate=t.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}}function jd(i,e){let t=new It;t.visible=!1,i.add(t);let n=l_(t),s=e[0].getObjectByName("arrivals"),r=i.getObjectByName("tourTraffic"),o=i.getObjectByName("ordinaryTraffic"),a=new It;t.add(a);let l=new Lt({color:9043900}),c=[];for(let S of[-1,1]){let E=new Ui([new F(S*7.1,7.83,-.45),new F(S*7.22,6.65,.2),new F(S*7.56,6.7,.87),new F(S*7.66,7.07,1.04)]);a.add(new nt(new vi(E,20,.068,7,!1),new tn({color:1123378})));let g=new nt(new Ws(.109,8,6),l);a.add(g),c.push({path:E,charge:g});for(let w=0;w<3;w++){let C=new nt(new Mn(.32,.58,.1),l);C.position.set(S*10.49+(w-1)*.53,8.47,6.19),C.userData.step=w,a.add(C)}}let h=[],d=new Tt,u=new lt;i.traverse(S=>{if(S.name==="palmCrowns"){let E=S.instanceMatrix.array.slice();h.push({o:S,home:E})}});let p=new It;t.add(p);let x=new Lt({color:16767891,transparent:!0,depthWrite:!1}),_=new Lt({color:9175008,transparent:!0,depthWrite:!1}),m=new It,f=new It;p.add(m,f);function M(S,E,g,w,C,N,U){let D=new nt(new On(N,U),E);D.position.set(g,w,C),S.add(D)}for(let S of[-58,-32])for(let E=-1;E<=1;E++)for(let g of[8.2,11.53])M(p,x,S+E*2.2,g,39.64,1.88,1.73);for(let S of[-1,1])M(m,x,S*7,8.27,5.41,9.14,.13),M(m,x,S*7,10.68,5.79,10,.24),M(f,_,S*7.1,10.53,2.455,13.5,.26),M(f,_,S*10.49,13.93,6.1,2.72,.26);let A=new ks({map:i.getObjectByName("streetLightPools").material.map,blending:zi,transparent:!0,depthWrite:!1,depthTest:!0,color:16771780});for(let[S,E,g,w]of[[p,-51,12.3,41.3],[p,-39,12.3,41.3],[m,-7,10.7,5.81],[m,7,10.7,5.81],[f,10.49,14,6.2],[f,-10.49,14,6.2]]){let C=new Pr(A);C.position.set(E,g,w),C.scale.setScalar(13),S.add(C)}function y(S,E){let g=At(22.6,26,S);p.visible=g>0,x.opacity=_.opacity=g*.91,A.opacity=g;let w=Gt[E[1]];m.position.set(w.x,0,w.z),f.position.set(Gt[E[2]].x,0,Gt[E[2]].z),n(S,Gt[E[1]]);let C=Gt[E[2]];a.position.set(C.x,0,C.z),a.children.forEach(N=>{N.userData.step!=null&&(N.visible=N.userData.step<=Math.floor(S*2.2%4))}),c.forEach(({charge:N,path:U})=>U.getPointAt(S*1.15%1,N.position)),s.children.forEach((N,U)=>{N.position.x=(U?14:13)*Math.max(0,1-S/(U?4.8:3.6))**2}),r.children.forEach((N,U)=>{let D=U%2?1:-1,P=S<21?S:21+3*(1-Math.exp(-(S-21)/3)),z=D===1?8.1:7.4,W=(P-21)*z+38.4*Math.floor(U/2)+8;N.position.z=D*(96-(W+192)%192)});for(let{o:N,home:U}of h){for(let D=0;D<N.count;D++){u.fromArray(U,D*16),u.decompose(d.position,d.quaternion,d.scale);let P=d.position;d.rotateZ(.066*Math.sin(S*2.34+P.x*.19+P.z*.17)),d.updateMatrix(),N.setMatrixAt(D,d.matrix)}N.instanceMatrix.needsUpdate=!0}}function b(S){if(t.visible!==S&&(t.visible=r.visible=S,o.visible=!S,!S)){for(let E of s.children)E.position.x=0;for(let{o:E,home:g}of h)E.instanceMatrix.array.set(g),E.instanceMatrix.needsUpdate=!0}}return{animate:y,enable:b}}function Qd(i){let e=new It;e.visible=!1,i.add(e);let t={main:[[-11,-88],[-11,-40],[-11,54]],1:[[-11,54],[-45,54],[-45,45]],3:[[-11,54],[23,54],[23,46]],4:[[-11,-40],[-34,-40],[-34,-56]]},n={value:0},s=Object.entries(t).map(([r,o])=>{let a=o.map(([u,p])=>new F(u,6.48,p)),l=new Hr;for(let u=1;u<a.length;u++)l.add(new Hs(a[u-1],a[u]));let c=new kt({uniforms:{moving:n,tint:{value:new Fe},distanceScale:{value:l.getLength()},flowing:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coord;uniform float moving,distanceScale,flowing;uniform vec3 tint;
     void main(){
       float phase=fract((coord.x*distanceScale-moving*8.)/10.);
       float pulse=flowing*smoothstep(0.48,0.84,phase)*(1.-smoothstep(0.84,1.,phase));
       gl_FragColor=vec4(mix(tint,vec3(.93,1.,1.),pulse*.85),.88);
       #include <colorspace_fragment>
     }`}),h=new nt(new vi(l,120,.62,8,!1),c);h.renderOrder=12,e.add(h);let d=new nt(new Xr(1.4,2.36,32),new Lt({transparent:!0,depthTest:!1,depthWrite:!1,side:nn}));return d.rotation.x=-Math.PI/2,d.position.copy(r==="main"?a[0]:a.at(-1)),d.renderOrder=13,e.add(d),{slot:Number(r),material:c,ring:d}});return{set(r){if(e.visible=!!r,!!r)for(let{slot:o,material:a,ring:l}of s){let c=o===r.slot,h=r.fixed?7469242:c?16757841:3526399;a.uniforms.tint.value.set(h),a.uniforms.flowing.value=c&&r.closed?0:1,l.material.color.set(h),l.scale.setScalar(c?1.46:1)}},tick(r){n.value=r}}}function tr(i,e,t,n,s,r,o,a,l="#fff7dd",c=!1){let h=document.createElement("canvas");h.width=768,h.height=Math.round(768*r/s);let d=h.getContext("2d"),u=h.height;if(d.fillStyle=a,d.fillRect(0,0,768,u),d.strokeStyle=l,d.fillStyle=l,o==="bolt"){d.scale(7.68,u/100),d.beginPath();for(let[_,m]of[[54,9],[23,57],[45,57],[39,91],[78,39],[54,39],[68,9]])d.lineTo(_,m);d.closePath(),d.fill()}else if(o==="clock"){d.translate(384,384),d.lineWidth=35,d.beginPath(),d.arc(0,0,356,0,Math.PI*2),d.stroke();for(let _=0;_<12;_++)d.fillRect(-10,-310,20,_%3?40:80),d.rotate(Math.PI/6);d.lineWidth=38,d.lineCap="round",d.beginPath(),d.moveTo(-157,91),d.lineTo(0,0),d.lineTo(0,-254),d.stroke()}else d.textAlign="center",d.textBaseline="middle",o.split("|").forEach((m,f)=>{d.font="700 "+Math.floor(u*(f===0?.45:.4))+"px "+(f?"DM":"Arabic")+",sans-serif",d.fillText(m,384,u*(f===0?.29:.78),700)});let p=new Ur(h);p.colorSpace=ln,p.anisotropy=4;let x=new nt(new On(s,r),new Lt({map:p}));c&&(x.rotation.x=-Math.PI/2),x.position.set(e,t,n),i.add(x)}function ef(i,e,t){let o=(a,l,c,h,d,u,p)=>i.put("box",e+a,6.13+l,t+c,h,d,u,p);o(0,.56,0,10.9,.43,2.36,1516593),o(0,1.08,0,11.12,1.16,2.52,16758037),o(0,2.1,0,11.07,1.21,2.5,1516593),o(0,2.87,0,11.12,.4,2.52,16758037),o(0,3.1,0,10.85,.14,2.3,16763709),o(1,3.24,0,3.5,.24,1.64,16773824);for(let a=0;a<6;a++)o(.1+a*.33,3.375,0,.14,.04,1.24,9471862);for(let a of[-1,1]){for(let l=0;l<8;l++){let c=-4.74+l*1.36;o(c,2.11,1.257*a,1.21,.93,.036,2114136),o(c,2.44,1.281*a,1.19,.16,.029,5535626),o(c+.66,2.12,1.273*a,.075,1.26,.048,16758037)}for(let l of[.78,1.41])o(0,l,a*1.27,11,.105,.045,1516593);o(0,1.09,a*1.27,3.8,.19,.048,1516593),o(-5.56,2.08,0,.067,1.42,2.3,2114136),o(-5.58,2.91,0,.05,.37,1.76,1516593),o(-5.61,2.78,a*1.32,.47,.08,.56,1516593),o(-5.85,2.51,a*1.54,.16,.49,.19,1516593),o(5.58,1.09,a*.87,.05,.42,.3,14497056),o(-5.58,.87,.89*a,.09,.33,.51,16774863),o(-5.57,1.15,0,.06,.53,1.13,1516593),o(a*5.52,.49,0,.19,.22,2.43,1516593);for(let l of[-3.37,3.43])for(let[c,h,d]of[[1.17,1.06,1645859],[1.32,.6,14145487],[1.37,.28,1516593]])i.put("round",e+l,6.66,t+a*c,h,c===1.17?.29:.1,h,d,0,0,Math.PI/2)}o(-4.76,1.51,-1.29,1.07,2.22,.05,1516593);for(let a of[-5,-4.51])o(a,1.7,-1.33,.39,1.65,.04,2114136)}function tf(i){let e=(...r)=>i.put("box",...r);for(let r of[-58,-32]){e(r,9.66,31,10,6.87,17,16773841);for(let o of[-1,1]){for(let l of[8.2,11.53]){e(r+o*5.02,l,31,.18,2.17,16,2510948),e(r,l,31+o*8.53,9.2,2.17,.18,2510948);for(let c=-4;c<=4;c++)e(r+o*5.17,l,31+c*1.92,.33,2.62,.14,16773841);for(let c=-2;c<=2;c++)e(r+c*2.2,l,31+o*8.69,.17,2.72,.35,16773841)}e(r+o*5.22,9.71,31,.75,.64,17.6,1144694),e(r,9.71,31+o*8.71,10.6,.64,.72,1144694);for(let l=-1;l<=1;l++)e(r+o*5.25,9.69,31+l*7.94,.56,6.94,.57,16773841);let a=-o*.315;e(r+2.76*o,14.16,31,5.87,.33,18.7,12537905,0,a),e(r+5.51*o,13.19,31,.27,.39,18.76,16773841);for(let l=-12;l<=12;l++)e(r+2.76*o,14.39,31+l*.75,5.87,.11,.105,15501654,0,a)}e(r,15.17,31,.35,.32,18.95,15965539);for(let o of[-1,1])for(let a=-4;a<=4;a++)e(r+a,13.78-.155*Math.abs(a),31+o*8.48,1,1.53-.29*Math.abs(a),.16,16773841)}e(-45,6.28,30,13.8,.07,10.6,1144694),e(-45,6.33,30,12.4,.045,8.9,4827294);for(let r of[-1,1])e(-45,6.36,30+r*4.45,12.62,.03,.12,16773841),e(-45+6.25*r,6.36,30,.12,.03,9,16773841),e(-45+5.11*r,6.37,30,2.16,.045,3.4,14976840),e(-45+6.55*r,7.93,30,.12,3.26,.12,1195074),e(-45+6.42*r,9.57,30,.16,1.14,1.88,16773841),i.put("round",-45+r*6.08,9.32,30,.56,.1,.56,12537905);e(-45,6.36,30,.12,.04,9,16773841),i.put("round",-45,6.39,30,3.5,.055,3.5,16773841),i.put("round",-45,6.43,30,3.18,.048,3.18,1144694);for(let r of[-51,-39]){e(r,10,39.1,2.6,7.92,3.54,1144694);for(let o=-2;o<=2;o++)e(r+o*.46,10,40.95,.19,7.61,.26,15574613)}e(-45,13.71,39.1,15.46,2.58,3.7,1144694),e(-45,15.04,39.1,16,.35,4,16773841),e(-45,16.9,39.1,4.3,3.68,3.75,16773841),e(-45,18.85,39.1,4.97,.34,4.25,1144694),e(-45,19.2,39.1,4.25,.43,3.63,12537905),e(-45,19.54,39.1,3.55,.34,3.03,15041610);for(let r of[-1,1])e(-45+r*8.3,6.34,43.51,4.57,.21,4.61,6653497),e(-45+r*13.26,6.33,43.51,4.58,.22,4.61,8955979)}function nf(i){let e=(...t)=>i.put("box",...t);for(let t of[-1,1]){let n=7.66*t;for(let s=0;s<16;s++){let r=(s+.5)*Math.PI/16,o=n+6.12*Math.cos(r),a=11.3+3.47*Math.sin(r),l=Math.atan2(-3.47*Math.cos(r),6.12*Math.sin(r)),c=Math.hypot(6.12*Math.sin(r),3.47*Math.cos(r))*.2;e(o,a,-2,c+.05,.16,10.9,s%2?11880487:14116146,0,l);for(let u of[-1,1])e(o,a,-2+u*5.46,c+.15,.4,.26,16766358,0,l);let h=6.03*((s+.5)/8-1),d=3.32*Math.sqrt(1-(h/6.03)**2);for(let u of[-1,1])e(n+h,11.28+d/2,-2+u*5.23,.77,d,.18,1530716),e(n+h,11.28+d/2,-2+u*5.35,.095,d,.15,16040057)}for(let s of[n-1.72,n+1.72]){i.put("round",s,7.49,6.6,.11,2.67,.11,5718315);for(let r=0;r<3;r++)i.put("round",s,8.8+r*.2,6.6,3.19-r*.89,.23,3.19-r*.89,r===1?16771016:13916206);i.put("round",s,7,6.6,1.52,.18,1.52,16764817)}}e(0,10.2,5.56,5.05,2.17,.38,1396034),e(0,11.38,5.56,5.44,.2,.58,16766610)}function sf(i){let e=(...t)=>i.put("box",...t);for(let t of[-1,1]){let n=7.1*t;e(n,6.29,-1,12.12,.035,9.9,2390116);for(let r=-2;r<=2;r++)e(n+r*3.03,6.32,-1,.14,.04,9.9,16054500);for(let r of[-6.82,2.18])e(n,10.47,r,13.53,.72,.32,808276),e(n,10.53,r+.18,13.6,.31,.11,7338688);for(let r of[n-6.55,n+6.55])e(r,10.59,-2.32,.43,.78,9.41,1092517);for(let r=-1;r<=1;r++){let o=n+r*4.8;e(o,7.64,-.87,1.16,2.78,.5,438166),e(o,7.01,-.45,.76,.11,.36,2997148);for(let a of[-1,1])e(o+a*.62,7.39,-.82,.09,1.8,.13,1190970);e(o,6.53,-.82,1.21,.16,.16,1190970)}let s=t*10.49;e(s,9.99,5.48,2.46,7.49,1.01,16187373),e(s,10.27,5.48,2.58,7.26,.85,429186),e(s,13.96,5.48,2.72,.27,1.2,10485207),e(s,8.47,6.03,2,.97,.13,1135192);for(let r=-1;r<=1;r++)e(s+r*.53,8.47,6.11,.27,.59,.08,7076789)}}var Yt=class{constructor(){this.items={},this.m=new Tt}put(e,t,n,s,r,o,a,l,c=0,h=0,d=0){var p;let u=this.m;u.position.set(t,n,s),u.scale.set(r,o,a),u.rotation.set(d,c,h,"YXZ"),u.updateMatrix(),((p=this.items)[e]??(p[e]=[])).push([u.matrix.clone(),l])}finish(){let e=new It;for(let[t,n]of Object.entries(this.items)){let s={box:()=>new Mn,rock:()=>new zr(.5),leaf:()=>new Wr(.5),round:()=>new _i(.5,.5,1,14),post:()=>new _i(.4,.5,1,7)}[t](),r=new Fn(s,new tn({roughness:.83,flatShading:t!=="round"}),n.length),o=new Fe;n.forEach(([a,l],c)=>{r.setMatrixAt(c,a),r.setColorAt(c,o.set(l))}),t==="leaf"&&(r.name="palmCrowns"),r.receiveShadow=r.castShadow=!0,e.add(r)}return e}};function rf(i){let e=new Yt,t=new Yt,n=[],s=ho(3277),r=O=>O[Math.floor(s()*O.length)],o=(...O)=>e.put("box",...O),a=(...O)=>e.put("round",...O),l=16445913,c=12083764,h=14992029,d=2439488,u=2838877,p=14466975;function x(O,I,L=6,q=Dt){e.put("post",O,q+L/2,I,.34,L,.34,8544582);let ae=s()*5;for(let le=0;le<11;le++){let me=ae+2.4*le,be=(.3+s()*.12)*L,xe=le<6?-.24:.52,ze=[O+Bt(me)*be*.44,q+L+.23,I+pt(me)*be*.44],Ve=r([6649394,8885045,3954979,5467169,7898936]);e.put("leaf",...ze,be*1.23,.31,be*.31,Ve,-me,xe+.15),le<6&&e.put("leaf",O+Bt(me)*be*.95,q+L-.28,I+pt(me)*be*.95,be*.72,.24,be*.22,Ve,-me,-.61)}}function _(O,I,L,q=Dt){e.put("post",O,q+1.45*L,I,.36*L,3.1*L,.36*L,6570797);for(let ae=0;ae<7;ae++){let le=si*ae/7;e.put("rock",O+Bt(le)*1.45*L,q+L*(3.3+s()),I+pt(le)*1.45*L,3.6*L,(1.9+s())*L,3*L,r([7699504,6059303,4348710,9080892]),le)}}for(let O=0;O<5300;O++){let I=s()*284-177,L=s()*255-140;O<2500&&(L=Tn(I)+(s()-.5)*23);let q=qt(L-Tn(I)),ae=uo(I,L);if(ae<.36||(qt(I+11)<5.6||qt(I-57)<5.6)&&q>Mi(I)-2)continue;let le=q<Mi(I)+.4;if(!le&&I>-88&&I<68&&ae<6.55&&qt(L)<112)continue;let me=le?.17+1.85*s()**4:ae>7?.75+2.9*s():.24+2*s()**3,be=!le&&s()<.15&&ae<13,xe=r(be?[9012035,5792045,8680503]:le?[15391165,12558988,13088423,10388336,13809292]:[8742482,9860445,7623490,9926755]);e.put("rock",I,ae+(ae>10?-.19:.08)*me,L,me,me*(.6+s()*.38),me*1.28,xe,s()*6,s()*.5)}let m=[],f=[-91,-40,54,96];function M(O,I,L,q=!1,ae=!1){let le=q?0:dn/2,me=(be,xe,ze,Ve,Pe,it,at)=>o(O+Bt(le)*be+pt(le)*xe,Dt+ze,I-pt(le)*be+Bt(le)*xe,Ve,Pe,it,at,le);me(0,0,.052,L,.14,7.8,5395289);for(let be of[-1,1]){let xe=q||O===-77&&be<0||O===57&&be>0,Ve=q&&be===-1&&(O===23&&I===54||O===-44&&I===-40)?[I===54?0:10]:xe?[]:f,Pe=-L/2;for(let it of[...Ve.map(at=>at-3.9),L/2]){let at=(q?1:-1)*(Pe+it)*.5,dt=it-Pe;me(at,be*3.37,.128,dt,.018,.11,16241300),me(at,be*4.73,.115,dt,.27,1.76,p),me(at,be*3.92,.245,dt,.09,.22,l),Pe=it+7.8}}q&&(O===23&&I===54||O===-44&&I===-40)&&me(I===54?0:10,-4.73,.026,7.8,.19,1.76,11049086);for(let be=-L/2+2.2;be<L/2;be+=5)me(be,0,.132,2.6,.018,.12,15392959);if(ae){let be=Tn(O);o(O,5.57,be,11.24,1.02,39,13347974);for(let xe of[-1,1]){for(let Pe of[-1,1])o(O+Pe*3,3,be+13*xe,1.7,5.9,3.4,12033664);let ze=un(-34,be-19),Ve=Vn(48,be+19);o(O+xe*5.46,6.54,(ze+Ve)/2,.38,.61,Ve-ze,l),o(O+xe*5.46,7.16,(ze+Ve)/2,.115,.13,Ve-ze,d);for(let Pe=ze;Pe<=Ve;Pe+=2)o(O+xe*5.46,6.95,Pe,.094,.44,.094,d)}}m.push([O,I,L,q])}for(let O of[-77,-11,57]){M(O,0,207,!1,!0);for(let I of[-1,1])a(O,6.075,I*104,13,.135,13,5395289),a(O,6.18,I*104,6.8,.21,6.8,p),x(O,I*104,6.2)}for(let O of f)for(let I of[-44,23])M(I,O,I===-44?58.16:60.16,!0);for(let O of[-77,-11,57])for(let I of f)for(let L of[-1,1])if(!(O===-77&&L===-1||O===57&&L===1)){for(let q=-3;q<=3;q++)o(O+L*7,.152+Dt,I+q*.84,2.2,.025,.41,l);for(let q of[-1,1])o(O+L*4.8,Dt+.17,I+q*3.94,1.9,.39,.2,l)}function A(O,I,L,q,ae,le=!1){o(O,I,L,q,.19,ae,le?1658514:3295326);for(let me=-q*.5;me<=q*.5+.05;me+=q/5)o(O+me,I+.115,L,.052,.043,ae,10006211);for(let me of[-.5,0,.5])o(O,I+.115,L+me*ae,q,.041,.065,12898780)}function y(O,I,L,q,ae,le=!1){let me=ae*3.32+.48,be=Dt+me,xe=r([16113078,16444116,15255710,15116926,15258031,16773075]),ze=le?l:xe;o(O,Dt+me/2,I,L,me,q,ze),o(O,be-.18,I,L+.55,.34,q+.55,l),o(O,be+.05,I,L-.45,.14,q-.45,13941400);for(let Ve of[-1,1])o(O,be+.32,I+Ve*(q/2-.1),L,.65,.24,ze),o(O+Ve*(L/2-.1),be+.32,I,.24,.65,q,ze);le&&I===17||(s()<.21?A(O,be+.56,I,L*.83,q*.66):(o(O-L*.2,be+.84,I-1,L*.4,1.6,q*.45,h),a(O+L*.24,be+.74,I,1.7,1.6,1.7,l)));for(let Ve=0;Ve<4;Ve++){let Pe=Ve*dn/2,it=Ve%2?q:L,at=(Ve%2?L:q)/2,dt=(k,ht,tt,R,v,X,Y)=>o(O+Bt(Pe)*k+pt(Pe)*(at+ht),tt,I-pt(Pe)*k+Bt(Pe)*(at+ht),R,v,X,Y,Pe),vt=un(1,Math.round(it/3.4)),ft=(it-1.2)/vt;for(let k=0;k<vt;k++){let ht=ft*(k-(vt-1)/2),tt=(Ve+k)%4===1;for(let R=0;R<ae;R++){let v=Dt+1.9+3.32*R;dt(ht,.06,v,ft*.82,2.32,.14,7034179),dt(ht,.15,v,ft*.74,2.13,.09,u),!le&&(Ve+k+2*R)%3!==0&&t.put("box",O+Bt(Pe)*ht+pt(Pe)*(at+.205),v,I-pt(Pe)*ht+Bt(Pe)*(at+.205),ft*.73,2.06,.019,(Ve+R)%2?16761710:16770219,Pe),dt(ht,.24,v+.99,ft*.86,.2,.67,l),dt(ht,.22,v,.075,2.18,.09,16240017),!tt&&R>0&&(k%3===0||le)&&(dt(ht,.46,v-1.2,ft,.24,1.18,l),dt(ht,.93,v-.72,ft,.75,.1,c))}if(tt){for(let R=-2;R<=2;R++)dt(ht+R*ft*.16,.41,Dt+me*.51,.16,me*.88,.44,c);for(let R=1;R<4*ae;R++)dt(ht,.41,Dt+.5+R*.77,ft*.8,.094,.38,c)}}}}function b(O,I,L,q,ae){o(O,Dt+.04,I,L+4,.12,q+4,14928295),y(O,I,L,q,ae),s()<.55?x(O-L*.5-.8,I+q*.31,5+3*s()):_(O-L*.5-.72,I+q*.4,.74),_(O+L*.5+.54,I-q*.4,.68)}for(let O of[-60,-30,6,39])for(let I of[-108,-79,-54,68,84,109])if(!(I>-90&&I<-40&&O>=-30)){if(O===-60&&I===68){o(-58,6.07,68,21,.16,13,8493136),o(-58,6.18,68,21,.09,1.22,15387548);for(let L of[-66,-60,-54,-49])_(L,72,.65),_(L,64,.61);continue}O<-55&&I>70&&s()<.55||b(O+s()*2-1,I,13+s()*5,9+s()*2,2+S(3))}function S(O){return Math.floor(s()*O)}for(let O of[5,25,43])b(O,-25,11,11,2+S(2)),O>10&&b(O,-8,10,9,2);for(let O of[3,4]){let{x:I,z:L,w:q,d:ae}=Gt[O];o(I,6.01,L,q,.16,ae,14265208);for(let me of[-1,1])o(I+me*(q/2-.16),6.18,L,.32,.32,ae,l),o(I+me*(q/4+1.8),6.175,L+ae/2,(q-7.2)/2,.32,.33,l);o(I,6.18,L-ae/2,q,.32,.32,l);let le=(O===3?54:-40)-5.6;if(o(I,6.04,(le+L+ae/2)/2,7.2,.17,le-L-ae/2,p),O===4){o(I,6.12,L+11.85,7.2,.13,7.5,p);for(let me of[-1,1]){o(I+me*9.3,6.18,L+12.3,10.8,.25,4.33,13146216);for(let be=0;be<3;be++)o(I+me*(5.68+3.55*be),6.4,L+12.3,3.35,.38,3.87,8487745),be===1?x(I+me*9.22,L+12.3,5.33,6.5):_(I+me*(5.68+3.55*be),L+12.3,.53,6.4)}}}b(-61,-2,11,7,2);for(let O of[15,39,67,-53,-78])_(-85,O,1.4);let E=23,g=-65;a(E,6.16,g,46,.4,46,p);for(let O=0;O<3;O++)a(E,6.34+O*.25,g,39-1.3*O,.32,39-1.3*O,l);let w=new St,C=[],N=[];for(let O=0;O<96;O++){let I=O*si/96,L=(O+1)*si/96,q=(le,me)=>[E+le*Bt(me),14+(le===8?1.25:0)+.55*Math.round(Math.cos(me*48)),g+le*pt(me)],ae=new Fe(O%2?12543291:15046744);for(let le of[q(8,I),q(8,L),q(20,I),q(20,I),q(8,L),q(20,L)])C.push(...le),N.push(ae.r,ae.g,ae.b);O%4===0&&(a(E+16.9*Bt(I),10.45,g+16.9*pt(I),.69,7.75,.69,13409126),O%8===0&&x(E+23*Bt(I),g+23*pt(I),6))}w.setAttribute("position",new Ye(C,3)),w.setAttribute("color",new Ye(N,3)),w.computeVertexNormals();let U=new nt(w,new tn({side:nn,vertexColors:!0}));U.castShadow=U.receiveShadow=!0,i.add(U),_(E,g,1.55,7);for(let O of[8,20]){let I=new nt(new Xs(O,.27,6,96),new tn({color:15049052}));I.rotation.x=dn/2,I.position.set(E,O===8?15.4:14,g),i.add(I)}for(let O of[-68,-20,-3,48,65])for(let I=-97;I<96;I+=8.8)qt(I-Tn(O))<15||[-91,-40,54,96].some(L=>qt(I-L)<6)||(O===-3||O===-20)&&I<-46&&I>-88||O===65&&I>-50&&I<-10||(s()<.57?x(O,I,4+s()*3):_(O,I,.8+s()*.22));o(-45,6.01,27,44,.17,39,14265208);for(let O=0;O<320;O++){let I=s()*41-20.5,L=s()*37-18.5;o(-45+I,6.099,27+L,.2+s()*.47,.01,.16+s()*.14,r([13674099,14989445,13541234]),s()*6)}for(let O=0;O<3;O++)o(-45,6.17+.05*O,46.7-.5*O,7.5,.11,.54,l);o(-45,6.085,47.85,7.5,.18,1.8,p);for(let O=-4;O<=4;O++)o(-46,6.165,54+O*.81,2.8,.04,.42,l);for(let O=0;O<8;O++)o(-58+1.5*O,6.24,43.8,1.36,.21,1.37,p);for(let O=0;O<5;O++)o(-64+O*2.1,6.29,43.4,1.98,.46,1.2,8808011),e.put("rock",-64+O*2.1,6.78,43.4,2.22,1.1,1.36,6910770,O);for(let O of[-71,-17,51])for(let I=-79;I<95;I+=19){if(qt(I-Tn(O))<16||[-91,-40,54,96].some(q=>qt(q-I)<5))continue;let L=O===-71?-1:1;o(O,8.26,I,.135,4.51,.135,d),o(O+L*.67,10.5,I,1.62,.13,.19,d),o(O+L*1.3,10.4,I,.62,.12,.31,l),t.put("box",O+L*1.3,10.38,I,.75,.19,.38,16764039),n.push([O+L*4.6,I])}for(let O of[-67,-23])o(O,6.38,27,.39,.85,39,l);o(-45,6.38,7.5,44,.85,.42,l);for(let O of[-58,-32])o(O,6.38,46.5,18,.85,.4,l);for(let O of[-42,-34])o(O,7.56,48.8,.14,3,.13,d);o(-38,7.9,48.8,8,2.35,.13,7182741),o(-38,6.77,49.1,7,.26,.62,c),A(-38,9.22,48.85,9,2.54);function D(O,I,L=0,q){let me=q??r([l,l,11359793,3359828,12106158]),be=(xe,ze,Ve,Pe,it,at,dt)=>o(O+Bt(L)*xe+pt(L)*Ve,Dt+ze,I-pt(L)*xe+Bt(L)*Ve,Pe,it,at,dt,L);be(0,.79,0,4.38,.73,1.87,me),be(0,1.38,0,4.38*.61,.53,1.87-.05,d),be(0,1.69,0,4.38*.52,.19,1.87-.13,me);for(let xe of[-.59,.59])be(2.2,.89,xe,.05,.24,.43,16773055),be(-2.2,.89,xe,.05,.24,.43,11346191);for(let xe of[-1,1])for(let ze of[-1,1])be(4.38*.335*xe,.54,ze*1.87*.5,.73,.67,.17,2369322),be(4.38*.335*xe,.54,ze*(1.87*.5+.099),.37,.37,.04,13224123)}let P=e;e=new Yt;for(let[O,I,L,q]of m)for(let ae=-L*.43;ae<L*.46;ae+=21+s()*23){if(s()>.67||q&&I===54&&O<0)continue;let le=s()>.5?1:-1;q?D(O+ae,I+1.74*le):[-91,-40,54,96].every(me=>qt(me-ae)>8)&&D(O+1.74*le,ae,dn/2)}let z=e.finish();z.name="ordinaryTraffic",i.add(z);let W=new It;W.name="tourTraffic",W.visible=!1,i.add(W);for(let O=0;O<10;O++){e=new Yt;let I=O%2?1:-1;for(let q of[-77,-11,57])D(q+1.74*I,I*(q===-77?-4:q===57?4:0),I*dn/2,[l,13786165,552310,3163744,13681075][(O+q+100)%5]);let L=e.finish();L.children.forEach(q=>q.castShadow=!1),W.add(L)}e=P;for(let O=0;O<9;O++){let I=4+O*4.7;O!==4&&_(I,27,.52+s()*.24)}for(let O=0;O<20;O++){let I=si*O/20;o(E+20.7*Bt(I),6.51,g+20.7*pt(I),2.4,.32,.68,12155985,-I+dn/2)}i.add(e.finish()),e=new Yt,o(-45,6.15,27,43.7,.17,38.7,15652789),y(-45,17,36,10,2,!0),tf(e);let $=new It;$.name="arrivals";for(let O of[-55.8,-37]){let I=new Yt;ef(I,O,51.92),$.add(I.finish())}for(let O of[-58,-32])x(O,43,6);let ee=new nt(new Xs(4.95,.73,9,30,dn),new tn({color:l}));ee.position.set(-45,8.13,39.33),ee.castShadow=!0,ee.receiveShadow=!0;let K=e.finish();K.add(ee,$),tr(K,-45,13.9,41.01,10.67,2.03,"\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0641\u062C\u064A\u0631\u0629|FUJAIRAH SCHOOL","#0b5252"),tr(K,-45,16.91,41.01,3.42,3.42,"clock","#fff0cd","#114253"),K.visible=!1,i.add(K);let Q=[K];for(let O of[!0,!1]){if(e=new Yt,o(0,6.14,0,29.5,.19,16.5,15256752),O){nf(e);for(let L of[-1,1]){let q=L*7;o(q,8.56,-2,11.6,4.72,9.2,16176289),o(q,8.19,2.65,10.6,3.8,.23,u);for(let ae=-2;ae<=2;ae++)o(q+ae*2.44,8.24,2.85,.18,4,.29,l);for(let ae=0;ae<13;ae++){let le=ae%2?l:L<0?13382180:884816;e.put("box",q-5.4+ae*.9,9.85,4.05,.915,.15,2.89,le,0,0,.25),o(q-5.4+ae*.9,9.32,5.42,.91,.43,.15,le)}for(let ae=-1;ae<=1;ae++){let le=q+ae*2.98;o(le,6.84,4.56,2.76,1.18,1.24,c),o(le,7.47,4.56,2.82,.15,1.28,15972710);for(let me=0;me<4;me++)for(let be=0;be<2;be++)e.put("rock",le-1+me*.65,7.65,4.23+be*.55,.61,.55,.58,[14831904,8760630,16758562][ae+1])}o(q,11.05,-2,12.3,.48,10.1,l);for(let ae of[q-5.82,q+5.82])o(ae,8.47,5.1,.23,4.69,.23,c);for(let ae=0;ae<9;ae++)o(q-5.61+ae*1.4,10.87,4.1,.26,.21,3.35,c);x(L*13.6,6.18,4.75,6.23)}o(0,11.28,-.25,3.1,.27,13.6,l);for(let L of[-1,1])o(L*1.3,8.74,5.52,.24,5.13,.27,l)}else{sf(e),o(0,6.23,.2,27,.07,15.6,7831422);for(let L of[-1,1]){let q=L*7.1;for(let ae=-1;ae<=1;ae++){let le=q+ae*4.8;o(le,8.37,-2.85,.36,4.3,.48,1267812);for(let me of[-1,1])e.put("box",le,9.46,-2.85+me*1.45,.25,.26,3.63,2193286,0,0,-me*.54);o(le,7.47,-.86,.89,2.4,.57,l),o(le,7.93,-.54,.66,.74,.11,d),o(le,7.99,-.47,.42,.19,.05,3794618)}o(q,10.56,-2.32,12.85,.36,8.94,1145470),o(q,10.82,-2.32,12.7,.19,8.87,l),L<0&&A(q,11.01,-2.32,12.17,8.36,!0),D(q+L*1.53,1.19,dn/2,L<0?16775398:5294047);for(let ae=0;ae<3;ae++)o(q+2*ae-2,6.56,6.93,1.8,.6,1.4,6716475);x(L*12.66,6.33,4.18,6.22)}}let I=e.finish();if(O)tr(I,0,10.2,5.78,4.98,2.07,"\u0633\u0648\u0642 \u0627\u0644\u0641\u062C\u064A\u0631\u0629|FRESH MARKET","#16523d");else for(let L of[-1,1])tr(I,L*10.49,11.52,6.03,2.48,3.72,"bolt","#00665e","#c8ff7d"),tr(I,L*4.83,6.36,1.74,2.38,3.5,"bolt","#247864","#f6fff0",!0);I.visible=!1,i.add(I),Q.push(I)}let se=t.finish();se.name="eveningLights",se.visible=!1;for(let O of se.children)O.material=new Lt({transparent:!0,opacity:0,depthWrite:!1,blending:zi}),O.castShadow=O.receiveShadow=!1;let Me=64,ve=new Uint8Array(Me*Me*4);for(let O=0;O<Me*Me;O++){let I=Xi(O%Me-31.5,Math.floor(O/Me)-31.5)/32;ve.set([255,179,85,Math.round(117*un(0,1-I*I)**3)],4*O)}let Ge=new xi(ve,Me,Me);Ge.magFilter=Ut,Ge.needsUpdate=!0;let Oe=new Fn(new On(7.4,10).rotateX(-dn/2),new Lt({map:Ge,transparent:!0,opacity:0,depthWrite:!1,blending:zi}),n.length);return n.forEach(([O,I],L)=>Oe.setMatrixAt(L,new lt().makeTranslation(O,6.16,I))),Oe.name="streetLightPools",se.add(Oe),i.add(se),Q}var c_=[[166,76,45,16765339,2.7,16774629,15121308,1.45,16768699,12245483,.00142,0],[-84,193,62,16773590,3,15987967,14859164,1.61,16772043,13100790,.00147,0],[-194,28,36,16748875,.62,10468095,8486302,.92,8421031,3162992,.0016,1],[148,104,40,16771531,2.81,15068927,14991788,1.52,16113103,10802921,.00129,0],[-142,133,-54,10074879,.46,8890090,5466524,.79,3295078,795712,.00152,1],[-169,72,88,16756582,2.6,16772827,14852216,1.36,16759430,15377802,.0017,.06]].map(([i,e,t,n,s,r,o,a,l,c,h,d])=>({direction:new F(i,e,t),light:new Fe(n),power:s,sky:new Fe(r),ground:new Fe(o),ambient:a,haze:new Fe(l),background:new Fe(c),density:h,dusk:d}));function of(i,e,t,n,s,r){let o=i.getObjectByName("eveningLights"),a=new Yt,l=new Yt,c=new Yt;for(let f of[-58,-32])for(let M of[-1,1])for(let A of[8.2,11.53])a.put("box",f+M*5.15,A+.19,31,.05,1.76,15.97,15386763),a.put("box",f,A+.19,31+M*8.66,9.17,1.76,.05,15386763);for(let f of[-1,1]){l.put("box",f*7,8.21,-6.68,4.8,3.83,.18,10407628),l.put("box",f*7,8.21,-6.81,.12,3.83,.08,2511966);for(let M of[-1,1])l.put("box",f*7+.41*M,8.21,-6.85,.14,1.21,.14,3359828);c.put("box",f*10.49,13.96,5.48,2.8,.37,1.3,4784085)}let h=[a.finish(),l.finish(),c.finish()];h.forEach((f,M)=>{f.visible=!1,r[M].add(f),f.children.forEach(A=>{A.castShadow=!1,M===2&&(A.material=new Lt)})});let d=1,u=3,p=0,x=0;function _(f,M){if(!p)return;p=M?0:Math.max(0,p-f/d);let A=p?1-Math.exp(-f*5/d):1,y=c_[u],b=(E,g)=>E+(g-E)*A;t.position.lerp(y.direction,A),t.color.lerp(y.light,A),t.intensity=b(t.intensity,y.power),n.color.lerp(y.sky,A),n.groundColor.lerp(y.ground,A),n.intensity=b(n.intensity,y.ambient),i.fog.color.lerp(y.haze,A),i.fog.density=b(i.fog.density,y.density),i.background.lerp(y.background,A);let S=b(s.dusk.value,y.dusk);s.dusk.value=S,o.visible=S>.018;for(let E of o.children)E.material.opacity=S*S*.87;x+=f,(x>.1||!p)&&(e.shadowMap.needsUpdate=!0,x=0)}function m(f,M,A=1){h.forEach((b,S)=>b.visible=!!f?.moves[S]&&(S!==2||f.hour===0));let y=f?.hour??3;y!==u&&(d=A,u=y,p=1),(M||!f)&&_(0,!0)}return{tick:_,set:m}}var Mh=[[-45,17,13.68,29.9,6.6],[0,-.25,11.57,2.68,11.98],[7.1,-2.32,11.04,12.17,8.36]];function h_(i,e,t){let n=new Yt;n.put("box",0,0,0,i,.19,e,t?1658514:2111573);let s=Math.max(2,Math.round(i/3)),r=Math.max(2,Math.round(e/2.4));for(let o=0;o<=s;o++)n.put("box",i*(o/s-.5),.115,0,.055,.04,e,10399671);for(let o=0;o<=r;o++)n.put("box",0,.115,e*(o/r-.5),i,.04,.055,12898780);return n.finish()}function u_(){let i=new Yt,e=16756262,t=3163219,n=(...r)=>i.put("box",...r);n(0,.32,0,3.5,.64,3.5,8811358);for(let r of[-1,1])for(let o of[-1,1]){n(r*.86,12.6,o*.86,.19,25.2,.19,e);for(let a=0;a<11;a++){let l=1.7+a*2.15,c=(a%2?1:-1)*.89;o===1?n(0,l,r*.86,2.76,.13,.12,e,0,c):n(r*.86,l,0,2.76,.13,.12,e,Math.PI/2,c)}}let s=i.finish();i=new Yt,n(0,24.8,0,2.4,1.25,2.4,t),n(1.92,25,0,1.78,2.57,1.88,e),n(1.93,25.3,0,1.83,1.45,1.91,t),n(0,28.36,0,.44,5.8,.44,e);for(let r of[-.65,.65]){for(let o of[26.6,27.68])n(10.5,o,r,36,.16,.17,e);for(let o=0;o<30;o++)n(-6.9+o*1.2,27.15,r,1.62,.126,.12,e,0,(o%2?1:-1)*.74);for(let o of[-7,12,24])n(o/2,29.42,r,Math.hypot(o,3.56),.085,.085,t,0,Math.atan2(-3.56,o))}return n(-6.1,26.45,0,2.8,2.54,2.54,5661034),{baseFrame:s,mast:i.finish()}}function d_(){let i=new It,{baseFrame:e,mast:t}=u_(),n=new It,s=new nt(new Mn(1.54,.62,1.83),new tn({color:12276005}));s.position.y=26.42,n.add(s);let r=new nt(new _i(.072,.072,1,6),new Lt({color:1581612})),o=new nt(new Mn(.78,1,.8),new tn({color:16756780}));n.add(r,o),t.add(n),i.add(e,t);let a=new Dr(new St,new Gs({color:1649715}));a.frustumCulled=!1,i.add(a);let l=new en(new Float32Array(24),3);a.geometry.setAttribute("position",l),i.visible=!1,i.traverse(h=>{h.castShadow=!1});function c(h,d,u,p){let{x,z:_}=Gt[d],[m,f,M,A,y]=Mh[h],b=h===0?-65.9:-16.3,S=f+2;i.position.set(h===0?0:x,Dt,h===0?0:_),t.position.set(b,0,S),e.position.copy(t.position);let E=At(.47,.75,u),g=At(.75,.91,u),w=At(.92,1,u),C=Math.atan2(S-f,m-b)+.4*(1-E);t.rotation.y=C;let N=Math.hypot(m-b,f-S)-2.5*(1-E);n.position.x=N;let U=b+Math.cos(C)*N,D=S-Math.sin(C)*N,P=20+(M-20)*g,z=P-Dt+4.12+9*w;r.scale.y=26.4-z,r.position.y=(26.4+z)/2,o.position.y=z,u<.92?p.position.set(U,P,D):p.position.set(m,M,f),a.visible=u<.92;for(let W=0;W<4;W++)l.setXYZ(W*2,U,z,D),l.setXYZ(W*2+1,U+(W%2?1:-1)*A*.38,P-Dt+.15,D+(W>1?1:-1)*y*.38);l.needsUpdate=!0,i.visible=u<1}return{rig:i,pose:c}}function af(i,e){let t=new Yt,n=(...c)=>t.put("box",...c),s=2180432,r=16772816,o=1410953,a=13667144;if(i===0&&e===1){for(let c of[-58,-32])for(let h of[9.14,12.46]){for(let d=0;d<5;d++)n(c,h,40.04+d*.39,10.4,.17,.29,a);for(let d of[-4.9,0,4.9])n(c+d,h-.15,40.85,.13,.25,2.18,s)}for(let c=0;c<12;c++)n(-61.5+c*3,11.83,23.2,.24,3.22,1.25,a,-.32)}else if(i===0)for(let c of[-65,-25]){for(let h of[0,1.58,3.13])t.put("round",c,6.57+h,13,3.22,.16,3.22,r);t.put("round",c,8.1,13,3.13,3.27,3.13,o),t.put("round",c,9.83,13,1.35,.24,1.35,s),n(c,6.38,13,3.52,.39,3.52,s),n(c+(c===-65?1:-1)*1.73,7,13,.96,.27,.27,r)}else if(i===1&&e===1)for(let c of[-1,1])for(let h=-1;h<=1;h++){let d=7*c+h*2.98;for(let u of[-1.33,1.33])n(d+u,7.99,5.11,.084,1.12,.11,s);n(d,8.53,4.61,2.79,.16,1.42,r),n(d,8.39,5.27,2.7,.14,.13,o),n(d,7.3,5.24,2.83,.24,.13,o)}else if(i===1)for(let c of[-11.1,11.1])n(c,6.8,6.85,2.25,1.2,1.24,o),n(c,7.42,6.85,2.34,.18,1.41,r),n(c,7.54,6.85,1.82,.1,1.04,s),n(c,7.97,6.29,.15,.95,.18,s),n(c,8.39,6.59,.15,.16,.71,s),n(c,8.23,6.9,.21,.28,.25,a);else if(e===1)for(let c of[-1.4,1.4]){n(c,7.91,-4.53,2.35,3.51,3.32,r),n(c,9.71,-4.53,2.47,.22,3.48,o),n(c,8.15,-2.84,1.57,1.39,.14,s);for(let h=0;h<3;h++)n(c,7.72+h*.39,-2.75,.95,.2,.092,7596207);for(let h=0;h<5;h++)n(c,9.85,-5.5+h*.49,1.67,.13,.16,s)}else for(let c of[-7.1,7.1]){for(let h of[-4.09,4.09])n(c,11.22,-2.32+h,12.46,.15,.14,s);t.put("round",c+4.6,11.42,-2.32,.49,8.52,.49,a,0,0,Math.PI/2);for(let h of[-4.06,4.06])n(c+4.6,11.44,-2.32+h,.86,.52,.61,o)}let l=t.finish();return l.visible=!1,l}function lf(i,e){let t=d_();i.add(t.rig);let n=e.map((l,c)=>{let h=new yn(new F(0,-1,0),6),d=h_(...Mh[c].slice(3),c===2),u=[null,af(c,1),af(c,2)];l.add(u[1],u[2]);let p=[];return l.traverse(x=>{x.isMesh&&(p.push(x),x.material.clippingPlanes=[h],x.material.clipShadows=!0)}),l.add(d),{model:l,load:d,cut:h,pieces:p,equipment:u}}),s=-1,r=-1;function o(l,c,h,d,u=[0,0,0]){t.rig.visible=!1,s=d?c:-1,r=h,n.forEach(({model:p,load:x,cut:_,pieces:m,equipment:f},M)=>{for(let E of[1,2])f[E].visible=M!==s&&u[M]===E;let A=M===s?h:l[M];if(p.visible=A>=0,!p.visible)return;M!==0&&p.position.set(Gt[A].x,0,Gt[A].z);let[y,b,S]=Mh[M];x.position.set(y,S,b);for(let E of m)E.castShadow=!0;x.traverse(E=>{E.isMesh&&(E.castShadow=M!==s)}),_.constant=100})}function a(l){if(s<0)return;let{load:c,cut:h}=n[s];h.constant=6+.26*At(.06,.21,l)+(s===0?13.8:9.1)*At(.22,.72,l),t.pose(s,r,l,c)}return{update:o,animate:a}}function cf(i,e,t,n){let s=e.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1});if(!s)throw new Error("WebGL 2 unavailable");let r=new Rl({canvas:e,context:s});r.shadowMap.enabled=!0,r.shadowMap.type=ts,r.shadowMap.autoUpdate=!1;let o=new Er;o.background=new Fe(10802921),o.fog=new Ar(16113103,.00129);let a=new Qt(37,1,2,1100),l=new Zr(15068927,14991788,1.52);o.add(l);let c=new $r(16771531,2.81);c.position.set(148,104,40),o.add(c),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-156,right:156,top:153,bottom:-153,near:4,far:440}),c.shadow.mapSize.set(2048,2048),c.shadow.bias=-21e-5,c.shadow.normalBias=.098,c.shadow.camera.updateProjectionMatrix(),Jd(o);let h=$d(o),d=rf(o),u=lf(o,d),p=of(o,r,c,l,h,d),x=Qd(o),_,m,f=!1,M="",A=document.getElementById("beforeView");function y(){let G=e.width+"x"+e.height;if(f===G)return;let ne=A.getContext("2d");A.width=e.width,A.height=e.height,d.forEach(ue=>ue.visible=!1),r.shadowMap.needsUpdate=!0,r.render(o,a),ne.drawImage(e,0,0),d.forEach(ue=>ue.visible=!0),r.shadowMap.needsUpdate=!0,f=G}r.localClippingEnabled=!0;let b=null,S="";r.shadowMap.needsUpdate=!0;let E=Gt.map(({x:G,y:ne,z:ue,w:ce,d:de},ye)=>{let Ce=[],ke=[],V=[];for(let ge=0;ge<=10;ge++)for(let he=0;he<=16;he++){let we=he/16-.5,Te=ge/10-.5,Qe=G+we*ce,et=ye===0?Tn(Qe)+Te*de:ue+Te*de;Ce.push(Qe,ye!==0&&ye!==2?ne+.065:uo(Qe,et)+.29,et),ke.push(we+.5,Te+.5);let Ht=he+ge*17;he<16&&ge<10&&V.push(Ht,Ht+17,Ht+1,Ht+17,Ht+18,Ht+1)}let pe=new St;pe.setAttribute("position",new Ye(Ce,3)),pe.setAttribute("uv",new Ye(ke,2)),pe.setIndex(V);let ie=new kt({transparent:!0,depthWrite:!1,side:nn,uniforms:{color:{value:new Fe(1224066)},chosen:{value:0},size:{value:new Ie(ce,de)}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec3 color; uniform float chosen; uniform vec2 size;
   void main(){vec2 s=min(v,1.-v)*size;float edge=min(s.x,s.y);float f=1.-smoothstep(.22,.72,edge);
   vec3 tint=mix(vec3(1.,.79,.38),color,chosen);
   gl_FragColor=vec4(mix(tint,vec3(1.),f*.46),max(f,.07+chosen*.41));
   #include <colorspace_fragment>
   }`}),fe=new nt(pe,ie);return fe.userData.slot=ye,o.add(fe),fe}),g=new It;o.add(g);let w=[];for(let G=-157;G<=116;G+=1.1)w.push(new F(G,Math.max(.55,Dl(G)+.55),Tn(G)));let C=new Ui(w),N=new nt(new vi(C,220,.96,6,!1),new Lt({color:1477537}));g.add(N);let U=new Br(1.92,4,4);U.rotateZ(-dn/2);let D=new Fn(U,new Lt({color:14745599}),21);D.frustumCulled=!1,g.add(D),g.visible=!1;let P=new Tt;function z(G){for(let ne=0;ne<21;ne++){let ue=(ne/21+G*.035)%1;P.position.copy(C.getPointAt(ue)),P.position.y+=.96;let ce=C.getTangentAt(ue);P.rotation.y=-Math.atan2(ce.z,ce.x),P.updateMatrix(),D.setMatrixAt(ne,P.matrix)}D.instanceMatrix.needsUpdate=!0}let W=matchMedia("(prefers-reduced-motion: reduce)"),$=!1,ee="intro",K=1,Q=0,se=0,Me=0,ve=0,Ge=0,Oe=!0,O=!1,I={height:5,az:.14,el:.661,scale:1,x:-3,z:1},L={...I},q={...L},ae=new Map,le=new Ie,me=new Kr,be=[],xe=32;function ze(){let G=i.clientWidth,ne=i.clientHeight;if(!G||!ne)return;Q=G,se=ne,a.aspect=Q/se,K=ee==="heat"||ee==="results"||ee==="leak"?Math.max(se<460?298:254,282/a.aspect):Math.max(232,345/a.aspect),a.fov=36,a.updateProjectionMatrix();let ue=Vn(devicePixelRatio||1,1.7,Math.sqrt((O?86e4:2e6)/(Q*se)));(r.getPixelRatio()!==ue||e.width!==Math.floor(Q*ue)||e.height!==Math.floor(se*ue))&&r.setDrawingBufferSize(Q,se,ue);for(let de of Pe)de.width=de.el.offsetWidth,de.height=de.el.offsetHeight;let ce=i.getBoundingClientRect();xe=(document.getElementById("pin0")?.offsetWidth||44)/2+6,be=["#logo","nav","#camera","#limits","#daySky","#demandNow"].map(de=>{let ye=document.querySelector(de).getBoundingClientRect();return[ye.left-ce.left-xe,ye.top-ce.top-xe,ye.right-ce.left+xe,ye.bottom-ce.top+xe]}),Oe=!0}let Ve=Gt.map(G=>new F(G.x,G.y+.6,G.z)),Pe=[];function it(){let G=be.map(([ue,ce,de,ye])=>[ue+xe-4,ce+xe-4,de-xe+4,ye-xe+4]),ne=Pe.map(({anchor:ue})=>ue.clone().project(a));for(let ue=0;ue<Pe.length;ue++){let{el:ce,width:de,height:ye}=Pe[ue],Ce=ne[ue],ke=(1+Ce.x)*Q/2,V=(1-Ce.y)*se/2;if(ce.style.visibility="hidden",Math.abs(Ce.z)>1||ke<0||ke>Q||V>se||V<0)continue;let pe=wn(ke-de/2,5,Q-de-5);for(let ie=8;ie<58;ie+=6){let fe=V-ie,ge=fe-ye,he=pe+de;if(ge<4)break;if(!G.some(([we,Te,Qe,et])=>pe<Qe&&he>we&&fe>Te&&ge<et)&&!ne.some((we,Te)=>Te!==ue&&Math.abs((we.x-Ce.x)*Q/2)<de/2+9&&(1-we.y)*se/2<fe&&(1-we.y)*se/2>ge-36)){ce.style.transform="translate("+Math.round(pe)+"px,"+Math.round(ge)+"px)",ce.style.setProperty("--stem",ie+"px"),ce.style.setProperty("--anchor",ke-pe+"px"),ce.style.visibility="visible",G.push([pe-5,ge-6,he+5,fe+6]);break}}}}function at(){if(Pe.length&&it(),ee!=="plan")return;let G=Ve.map(ue=>{let ce=ue.clone().project(a);return[Q*(.5+ce.x*.5),se*(.5-ce.y*.5)]}),ne=be.slice();for(let ue=0;ue<G.length;ue++){let ce=document.getElementById("pin"+ue);if(!ce)continue;let[de,ye]=G[ue],Ce=[wn(de,xe,Q-xe),xe,Q-xe],ke=[wn(ye,xe,se-xe),xe,se-xe];for(let[fe,ge,he,we]of ne)Ce.push(fe,he),ke.push(ge,we);let V=Ce[0],pe=ke[0],ie=1/0;for(let fe of Ce)for(let ge of ke){if(fe<xe||fe>Q-xe||ge<xe||ge>se-xe)continue;let he=Xi(fe-de,ge-ye);he<ie&&!ne.some(([we,Te,Qe,et])=>fe>we&&fe<Qe&&ge>Te&&ge<et)&&(V=fe,pe=ge,ie=he)}ne.push([V-2*xe,pe-2*xe,V+2*xe,pe+2*xe]),ce.style.left=V+"px",ce.style.top=pe+"px",ce.classList.toggle("far",Xi(V-de,pe-ye)>xe)}}function dt(G=!1){if(!$||!Q||!se)return;let ne=K/q.scale;if(a.position.set(q.x+ne*pt(q.az)*Bt(q.el),q.height+ne*pt(q.el),q.z+ne*Bt(q.az)*Bt(q.el)),a.lookAt(q.x,q.height,q.z),m){let{time:ue,compare:ce,slots:de,paused:ye}=m;Kd(a,ue,de,ce),ce||_.animate(ue,de);let Ce=ce?3:ue<7?0:ue<14?1:ue<22?5:2;M!==Ce&&(p.set({hour:Ce,moves:[]},ce||ye||W.matches||M==="",Ce===2?5:2.8),M=Ce),!ce&&ue<=5&&Math.floor(ue*5)!==m.shadow&&(m.shadow=Math.floor(ue*5),r.shadowMap.needsUpdate=!0)}if(a.updateMatrixWorld(),h.value=ve,ee==="leak"&&x.tick(ve),g.visible&&z(ve),b){u.animate(b.progress);let ue=Math.floor(b.progress*6);b.light!==ue&&(b.light=ue,r.shadowMap.needsUpdate=!0)}(Oe||G)&&at(),m?.compare&&y(),r.render(o,a),Oe=!1}let vt=0;function ft(G){if(Ge=0,!$||document.hidden)return;if(!Oe&&!W.matches&&G-Me<31&&!Object.keys(L).some(de=>qt(L[de]-q[de])>4e-4)){k();return}let ne=un(0,(G-Me)*.001),ue=Vn(.15,ne);m?.paused||p.tick(m?Vn(.6,ne):ue,W.matches),Me=G;let ce=!1;for(let de in L){let ye=L[de]-q[de];qt(ye)>4e-4?(q[de]+=ye*(W.matches?1:1-Math.exp(-un(.01,ue)*13)),ce=!0):q[de]=L[de]}!W.matches&&!m?.paused&&(ve+=ue),(ce||Oe||!W.matches||b)&&(dt(ce),!W.matches&&ue>.08&&++vt>9&&!O&&(O=!0,ze())),(!W.matches&&!m?.paused||ce||b)&&k()}function k(){$&&!Ge&&!document.hidden&&(Ge=requestAnimationFrame(ft))}function ht(G){return G+si*Math.round((q.az-G)/si)}function tt(G=!1){Object.assign(L,I),(ee==="heat"||ee==="results"||ee==="leak")&&(L.z=-10,L.x=-8),L.az=ht(I.az),(G||W.matches)&&Object.assign(q,L),Oe=!0,k()}function R(G){L.scale=wn(L.scale*G,.81,4),Oe=!0,k()}function v(G,ne){L.az+=G,L.el=wn(L.el+ne,.59,1.39),Oe=!0,k()}function X(G,ne=!1,ue=!1){let ce=Gt[G];L.height=ue?10:ne?8.6:5,L.x=ce.x,L.z=ce.z+(ne&&G===1?4:0),L.scale=Vn(4,K/un(ue?116:ne?G===1?100:66:133,(ue?117:ne?G===1?89:60:124)/a.aspect)),ne&&(L.az=ht(-.32)),L.el=ue?.62:ne?G===1?.74:.605:.78,Oe=!0,k()}let Y=(G,ne)=>document.getElementById(G).onclick=ne;Y("closer",()=>R(1.25)),Y("wider",()=>R(1/1.25)),Y("west",()=>v(-dn/6,0)),Y("east",()=>v(dn/6,0)),Y("centre",()=>tt());function re(G){let ne=e.getBoundingClientRect();le.set((G.clientX-ne.left)/Q*2-1,1-(G.clientY-ne.top)/se*2),me.setFromCamera(le,a)}let _e=null,Se=!1;e.onpointerdown=G=>{m||G.button!==0||(e.setPointerCapture(G.pointerId),ae.set(G.pointerId,[G.clientX,G.clientY]),ae.size===1?(_e=[G.clientX,G.clientY],Se=!1):Se=!0)},e.onpointermove=G=>{let ne=ae.get(G.pointerId);if(!ne)return;let ue=G.clientX,ce=G.clientY;if(Xi(ue-_e[0],ce-_e[1])>4&&(Se=!0),ae.size===2){let[de,ye]=[...ae.entries()].find(([Ce])=>Ce!==G.pointerId)[1];R(Xi(de-ue,ye-ce)/un(1,Xi(de-ne[0],ye-ne[1])))}else Se&&v(-(ue-ne[0])*4/Q,(ce-ne[1])*1.5/se);ae.set(G.pointerId,[ue,ce])},e.onpointerup=G=>{if(ae.has(G.pointerId)&&!Se&&ee==="plan"){re(G);let ne=me.intersectObjects(E,!1)[0];ne&&t(ne.object.userData.slot)}ae.delete(G.pointerId)},e.onpointercancel=e.onlostpointercapture=G=>ae.delete(G.pointerId),e.addEventListener("wheel",G=>{m||(G.preventDefault(),R(Math.exp(-wn(G.deltaY,-100,100)*.0026)))},{passive:!1}),document.addEventListener("keydown",G=>{if(document.querySelector("dialog[open]")||m||!$||G.ctrlKey||G.altKey||G.metaKey)return;let ne={ArrowRight:()=>v(.22,0),ArrowLeft:()=>v(-.22,0),ArrowDown:()=>v(0,-.11),ArrowUp:()=>v(0,.11),"+":()=>R(1.15),"=":()=>R(1.15),"-":()=>R(1/1.15),0:()=>tt()};Object.hasOwn(ne,G.key)&&(G.preventDefault(),ne[G.key]())});let oe=new ResizeObserver(()=>{$&&(ze(),k())});return oe.observe(i),document.addEventListener("visibilitychange",()=>{Me=performance.now(),k()}),W.addEventListener("change",k),e.addEventListener("webglcontextlost",G=>{G.preventDefault(),$=!1,oe.disconnect(),n()}),function(ne,ue,ce,de,ye,Ce,ke,V,pe,ie,fe=null){let ge=ee;if(ee=ne,m=fe?.film,m&&!_&&(_=jd(o,d)),_?.enable(!!m&&!m.compare),m?m.compare||(f=!1,m.paused&&W.matches&&(M="")):(p.set(fe,W.matches||M!==""),(M!==""||f)&&(r.shadowMap.needsUpdate=!0),M="",f=!1,A.width>1&&(A.width=1)),x.set(fe?.network),$=!["intro","walk"].includes(ee),!$){b=null,ae.clear();return}Pe=Array.from(i.querySelectorAll(".landmark"),we=>{let{x:Te,z:Qe}=Gt[Number(we.dataset.slot)],et=new F(Te,[18.9,15.1,12.3][Number(we.dataset.id)],Qe-4);return{el:we,anchor:et,width:we.offsetWidth,height:we.offsetHeight}}),b=pe,ze(),ne!==ge&&(ne==="construct"||ne==="built"?X(ke,!0,ne==="construct"):ne==="plan"&&ge==="choose"||tt(ge==="intro")),de&&X(ue);let he=ye.join(",")+":"+ie.join(",")+(b?"@"+Ce+"-"+ke:"");he!==S&&(u.update(ye,Ce,ke,!!pe,ie),S=he,r.shadowMap.needsUpdate=!0),E.forEach((we,Te)=>{we.visible=ee==="plan"||ee==="choose"&&!ye.includes(Te)&&[1,3,4].includes(Te);let Qe=we.material.uniforms;Qe.chosen.value=ue===Te?1:0,Qe.color.value.set(V?1224066:16089396)}),g.visible=ce&&ee==="plan",(m||W.matches)&&Object.assign(q,L),Me=performance.now(),dt(),k()}}var te=i=>document.getElementById(i);new ResizeObserver(([i])=>{te("scene").style.setProperty("--sceneHalf",i.contentRect.height/2+"px")}).observe(te("scene"));var ri=!1,qe="intro",Et=-1,wi=!1,Gn=new Set,B=(i,e)=>ri?e:i,f_={play:"M6 4L20 12L6 20Z",pause:"M8 5H6V19H8ZM18 5H16V19H18Z",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",quiet:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",moon:"M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM17 3v6m-3-3h6",star:"M12 2l3.1 6.5L22 9.4l-5 5 1.1 7L12 18l-6.2 3.4 1.2-7-5-5 6.9-.9Z",book:"M12 6C8 4 5 4 2 5v14c4-1 6-1 10 1 4-2 6-2 10-1V5c-3-1-6-1-10 1v14",stall:"M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 14v6h14v-6M10 20v-5h4v5",budget:"M3 6h17v14H3zM4 6l13-4v4M20 11h-6v5h6",power:"M14 2 4 14h7l-1 8 10-12h-7Z",water:"M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Zm-4 13q0 3 3 3",close:"M5 5l14 14M5 19 19 5",arrow:"M4 12H20M13 5l7 7-7 7",home:"M3 10l9-8 9 8v11h-6v-8H9v8H3Z",rain:"M6 14a4.5 4.5 0 0 1 0-9 6 6 0 0 1 11 2 4 4 0 0 1 1 8M9 13l-2 4m7-4-2 4m5 0-2 4M10 20l-.5 1",back:"M20 12H4m7 7-7-7 7-7",redo:"M3 4v6h6M4 9a9 9 0 1 1 0 7",check:"M4 13l5 5L20 6",leaf:"M4 21L17 8M7 18C-2 6 14 6 20 3C21 16 17 21 7 18Z",sun:"M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0",bus:"M5 18h14V6Q19 3 16 3H8Q5 3 5 6ZM5 12h14M7 18v3m10-3v3M8 15h1M15 15h1",west:"M7 4 3 8l4 4M3 8h12a6 6 0 1 1 0 12h-4",east:"M17 4l4 4-4 4m4-4H9a6 6 0 0 0 0 12h4",centre:"M9 3H4v5m11-5h5v5M4 16v5h5m11-5v5h-5M7 12l5-4 5 4-5 4Z",wider:"M5 12h14",plus:"M5 12h14M12 5v14"},xt=i=>'<svg class="'+(i==="back"?"arrow back":i)+'" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+f_[i]+'"/></svg>',po=["art/school.webp","art/market.webp","art/charging.webp"],fo=[[.55,.566],[.265,.615],[.792,.38],[.29,.826],[.48,.27]],fn=[0,0,0],mo=vo(),ct=[-1,-1,-1],$e=-1,rn=-1,Zi=null,uf="built",bi=()=>ct.filter(i=>i>=0).length,qi=i=>B("ABCDE"[i],"\u0623\u0628\u062C\u062F\u0647"[i]),Sh=i=>B(String(i),"\u0660\u0661\u0662\u0663\u0664\u0665"[i]);function p_(i,e){return i===0?e===1:e===3||e===4}function rr(i){return $e>0&&ct[$e]>=0&&i>=0&&ct[3-$e]===i}function as(i){return qe==="plan"&&p_($e,i)&&(!ct.includes(i)||ct[$e]===i||rr(i))}var m_=[[.36,.238],[.492,.44],[.755,.497]];function xn(i,e){i.title=e,i.setAttribute("aria-label",e)}function Pn(i,e,t,n=!1){let s=document.createElement("button");return s.innerHTML=i+xt(t),n&&(s.className="gold"),s.onclick=e,te("actions").append(s),s}function _t(i){qe==="film"&&go.stop(),i==="film"&&go.start(),qe==="heat"&&oi.stop(),qe==="leak"&&An.clear(),i==="leak"&&An.begin(ct,fn),(i==="intro"||i==="choose")&&An.reset(),(i==="choose"||i==="intro")&&oi.reset(),i==="intro"&&(ct.fill(-1),fn.fill(0),mo=vo(mo),$e=rn=-1,Zi=null,Gn.clear()),i==="choose"&&($e=rn=-1),i==="walk"&&(uf=qe),i==="results"&&qe==="walk"&&Ol.award(oi.summary()),Bl.enter(i,i==="results"&&qe==="heat"),qe=i,Et=-1,wi=!1,ai(),i==="leak"&&(te("leakLab").scrollTop=0),i==="heat"&&(te("summer").scrollTop=0),i==="results"&&(te("certificate").scrollTop=0),window.scrollTo(0,0),te(i==="film"?"filmTitle":i==="intro"?"heading":i==="mission"?"goal":i==="heat"?"dayTitle":i==="leak"?"leakTitle":i==="results"?"stampTitle":"question").focus({preventScroll:!0})}function df(i){$e=i,rn=ct[i],_t(rn<0?"plan":"built")}function wh(){qe!=="construct"||!Zi||(rr(rn)&&(ct[3-$e]=ct[$e]),ct[$e]=rn,Zi=null,_t("built"))}var Th=matchMedia("(prefers-reduced-motion: reduce)");function g_(){if(!as(Et))return;if(rn=Et,ct[$e]===rn){_t("built");return}let i=Zi={progress:0};if(_t("construct"),Th.matches||ir){wh();return}let e;function t(n){if(i===Zi){if(!document.hidden&&e!==void 0&&(i.progress=Math.min(1,i.progress+Math.min(350,n-e)/5100)),e=n,i.progress===1||Th.matches){wh();return}ff(),requestAnimationFrame(t)}}requestAnimationFrame(t)}function ff(){let i=Zi.progress,e=i<.22?B("Laying foundations","\u0648\u0636\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u0627\u062A"):i<.72?B("Building the structure","\u062A\u0634\u064A\u064A\u062F \u0627\u0644\u0647\u064A\u0643\u0644"):B("Installing solar panels","\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629");te("hint").textContent!==e&&(te("hint").textContent=e),te("meter").value=i}function x_(){rn=-1,_t("plan")}function Eh(i){let e=qe==="plan"&&te("pin"+i)?.classList.contains("far");Et=i,qe==="walk"&&Gn.add(i),qe==="plan"&&(wi=i===0),ai(e),te("pin"+i).focus({preventScroll:!0})}function __(){wi=!wi,ai()}var Nl=null,ir=!1;function v_(){ir=!0,te("bay").hidden=te("camera").hidden=!0,te("scene").classList.remove("live"),ai()}function pf(){if(!Zi)return ct;let i=ct.slice();return rr(rn)&&(i[3-$e]=ct[$e]),i[$e]=-1,i}function nr(i){let e=!["walk","intro","mission"].includes(qe);if(e&&!Nl&&!ir)try{Nl=cf(te("scene"),te("bay"),Eh,v_)}catch(n){console.warn("Using the illustrated map",n),ir=!0}let t=e&&!ir;if(te("bay").hidden=te("camera").hidden=!t,te("scene").classList.toggle("live",t),te("bay").tabIndex=qe==="film"?-1:0,qe==="film"&&(te("camera").hidden=!0,go.show(t)),t){xn(te("bay"),B("Drag to orbit. Scroll or pinch to zoom. Press 0 to reset.","\u0627\u0633\u062D\u0628\u064A \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0645\u0634\u0647\u062F. \u0642\u0631\u0651\u0628\u064A \u0628\u0625\u0635\u0628\u0639\u064A\u0646. \u0627\u0636\u063A\u0637\u064A 0 \u0644\u0644\u0639\u0648\u062F\u0629.")),qe==="film"&&xn(te("bay"),B("Your completed city","\u0645\u062F\u064A\u0646\u062A\u0643\u0650 \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621")),xn(te("camera"),B("Camera","\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"));for(let[n,s]of[["west",B("Rotate left","\u062F\u0648\u0631\u0627\u0646 \u0644\u0644\u064A\u0633\u0627\u0631")],["east",B("Rotate right","\u062F\u0648\u0631\u0627\u0646 \u0644\u0644\u064A\u0645\u064A\u0646")],["wider",B("Zoom out","\u062A\u0635\u063A\u064A\u0631")],["closer",B("Zoom in","\u062A\u0643\u0628\u064A\u0631")],["centre",B("Reset view","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0638\u0648\u0631")]])xn(te(n),s),te(n).innerHTML=xt(n==="closer"?"plus":n)}Nl&&!ir&&Nl(qe,Et,wi,i,pf(),$e,rn,as(Et),Zi,fn,qe==="film"?{film:go.state}:qe==="heat"?oi.snapshot():qe==="leak"?{moves:[!1,!1,!1],hour:An.done()?0:4,network:An.state()}:qe==="results"?{...oi.snapshot(),hour:2}:null)}function y_(){let i=te("briefLandscape");i.hasAttribute("src")||(i.src=document.querySelector(".cover").src),te("role").textContent=B("Your role  /  City planner","\u062F\u0648\u0631\u0643\u0650  /  \u0645\u062E\u0637\u0651\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),te("goal").textContent=B("Can you build a neighbourhood that stays cool and saves water?","\u0643\u064A\u0641 \u062A\u0628\u0646\u064A\u0646 \u062D\u064A\u0651\u0627\u064B \u064A\u062E\u0641\u0651\u0641 \u0627\u0644\u062D\u0631\u0651 \u0648\u064A\u0648\u0641\u0651\u0631 \u0627\u0644\u0645\u064A\u0627\u0647\u061F"),te("reason").textContent=B("It\u2019s 2050. Families are moving to a new neighbourhood between Fujairah\u2019s mountains and the sea. Cooling buildings takes electricity, and fresh water is limited. Three groups need your help.","\u0641\u064A \u0639\u0627\u0645 \u0662\u0660\u0665\u0660\u060C \u062A\u0646\u062A\u0642\u0644 \u0639\u0627\u0626\u0644\u0627\u062A \u0625\u0644\u0649 \u062D\u064A\u0651 \u062C\u062F\u064A\u062F \u0628\u064A\u0646 \u062C\u0628\u0627\u0644 \u0627\u0644\u0641\u062C\u064A\u0631\u0629 \u0648\u0627\u0644\u0628\u062D\u0631. \u064A\u062D\u062A\u0627\u062C \u062A\u0628\u0631\u064A\u062F \u0627\u0644\u0645\u0628\u0627\u0646\u064A \u0625\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0648\u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0639\u0630\u0628\u0629 \u0645\u062D\u062F\u0648\u062F\u0629. \u062B\u0644\u0627\u062B \u0641\u0626\u0627\u062A \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u062A\u0643\u0650."),te("needs").innerHTML=[[B("A school for students","\u0645\u062F\u0631\u0633\u0629 \u0644\u0644\u0637\u0644\u0627\u0628"),B("Find a safe site near the bus stop. How could you cool classrooms with less power?","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0622\u0645\u0646\u0627\u064B \u0642\u0631\u0628 \u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0627\u062A. \u0643\u064A\u0641 \u062A\u0628\u0631\u0651\u062F\u064A\u0646 \u0627\u0644\u0635\u0641\u0648\u0641 \u0628\u0643\u0647\u0631\u0628\u0627\u0621 \u0623\u0642\u0644\u061F")],[B("A market for families","\u0633\u0648\u0642 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A"),B("Keep food fresh and save water when washing produce. Can families walk there?","\u062D\u0627\u0641\u0638\u064A \u0639\u0644\u0649 \u0637\u0632\u0627\u062C\u0629 \u0627\u0644\u062E\u0636\u0627\u0631 \u0648\u0648\u0641\u0651\u0631\u064A \u0645\u064A\u0627\u0647 \u0627\u0644\u063A\u0633\u0644. \u0647\u0644 \u064A\u0645\u0643\u0646 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A \u0627\u0644\u0648\u0635\u0648\u0644 \u0633\u064A\u0631\u0627\u064B\u061F")],[B("Solar charging for drivers","\u0634\u062D\u0646 \u0634\u0645\u0633\u064A \u0644\u0644\u0633\u0627\u0626\u0642\u064A\u0646"),B("Use sunlight to charge cars. Where can drivers stop without adding traffic near homes?","\u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0634\u0645\u0633 \u0644\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A. \u0623\u064A\u0646 \u064A\u062A\u0648\u0642\u0651\u0641 \u0627\u0644\u0633\u0627\u0626\u0642\u0648\u0646 \u062F\u0648\u0646 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0627\u0632\u062F\u062D\u0627\u0645 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644\u061F")]].map(([e,t],n)=>'<article><img alt="" src="'+po[n]+'"><div><h3>'+e+"</h3><p>"+t+"</p></div></article>").join(""),te("target").textContent=B("Build all three within four limits","\u0623\u0646\u062C\u0632\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0636\u0645\u0646 \u0623\u0631\u0628\u0639\u0629 \u062D\u062F\u0648\u062F"),te("caps").innerHTML=$t.map((e,t)=>'<span data-metric="'+t+'">'+xt(Ch[t])+sr()[t]+" <b>"+pn(e)+"</b></span>").join(""),te("instructions").textContent=B("Choose a site and compare designs before you build. Leave the wadi clear for rain and the beach for nesting turtles. Then test your city in a summer heatwave. All limits use game points.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0648\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621. \u0627\u062A\u0631\u0643\u064A \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0644\u0644\u0633\u064A\u0648\u0644 \u0648\u0627\u0644\u0634\u0627\u0637\u0626 \u0644\u062A\u0639\u0634\u064A\u0634 \u0627\u0644\u0633\u0644\u0627\u062D\u0641. \u062B\u0645 \u0627\u062E\u062A\u0628\u0631\u064A \u0645\u062F\u064A\u0646\u062A\u0643\u0650 \u062E\u0644\u0627\u0644 \u0645\u0648\u062C\u0629 \u062D\u0631\u0651 \u0635\u064A\u0641\u064A\u0629. \u062A\u064F\u0642\u0627\u0633 \u0627\u0644\u062D\u062F\u0648\u062F \u0628\u0646\u0642\u0627\u0637 \u0627\u0644\u0644\u0639\u0628\u0629."),te("begin").innerHTML=B("Start planning","\u0627\u0628\u062F\u0626\u064A \u0627\u0644\u062A\u062E\u0637\u064A\u0637")+xt("arrow")}function ai(i=!1){let e=document.documentElement;e.dir=ri?"rtl":"ltr",e.lang=ri?"ar":"en";let t=qe==="intro",n=qe==="walk",s=qe==="built",r=qe==="plan",o=qe==="heat",a=qe==="results",l=qe==="leak";te("leakLab").hidden=!l;let c=qe==="film";te("film").hidden=!c,te("town").className=c?go.state.compare?"heat cinema comparison":"cinema watching":l?"heat leak":a?"heat results":qe,te("certificate").hidden=!a,te("rewards").hidden=!t,t&&Ol.menu(),Bl.label(),te("summer").hidden=te("weather").hidden=!o,document.querySelector(".panel").hidden=o||a||l||c,o||delete te("town").dataset.hour,te("start").hidden=!t;let h=qe==="mission";if(te("board").hidden=t||h,te("mission").hidden=!h,te("home").hidden=t,te("heading").lang=e.lang,te("lang").textContent=ri?"EN":"\u0639\u0631\u0628\u064A",te("lang").lang=ri?"en":"ar",xn(te("lang"),ri?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629"),te("home").innerHTML=xt("home"),xn(te("home"),B("Start over","\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0628\u062F\u0627\u064A\u0629")),te("brand").textContent=t?B("Tomorrow\u2019s Earth","\u0623\u0631\u0636 \u0627\u0644\u063A\u062F"):B("Fujairah 2050","\u0627\u0644\u0641\u062C\u064A\u0631\u0629 2050"),te("chapter").textContent=h?B("Mission briefing","\u0645\u0648\u062C\u0632 \u0627\u0644\u0645\u0647\u0645\u0629"):t?B("07 / Seven Emirates","\u0660\u0667 / \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0628\u0639"):B(bi()+" / 3 built","\u0627\u0643\u062A\u0645\u0644 "+Sh(bi())+" \u0645\u0646 \u0663"),te("place").textContent=B("Fujairah","\u0627\u0644\u0641\u062C\u064A\u0631\u0629"),te("kicker").textContent=B("Build Tomorrow","\u0627\u0628\u0646\u064A \u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u063A\u062F"),te("brief").textContent=B("Build a school, a market and a solar charging hub. Can you meet the city\u2019s needs without exceeding its limits?","\u0645\u0647\u0645\u062A\u0643\u0650 \u062A\u062E\u0637\u064A\u0637 \u062D\u064A\u0651 \u0633\u0627\u062D\u0644\u064A \u062C\u062F\u064A\u062F \u064A\u0636\u0645\u0651 \u0645\u062F\u0631\u0633\u0629 \u0648\u0633\u0648\u0642\u0627\u064B \u0648\u0645\u062D\u0637\u0629 \u0634\u062D\u0646 \u0628\u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0636\u0645\u0646 \u062D\u062F\u0648\u062F \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u0645\u0648\u0627\u0631\u062F \u0648\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A."),te("go").innerHTML=B("See your mission","\u0627\u0643\u062A\u0634\u0641\u064A \u0645\u0647\u0645\u062A\u0643\u0650")+xt("arrow"),te("fiction").textContent=B("A fictional neighbourhood on the Gulf of Oman","\u062D\u064A\u0651 \u062E\u064A\u0627\u0644\u064A \u0639\u0644\u0649 \u0633\u0627\u062D\u0644 \u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646"),te("projects").hidden=!r&&!(qe==="choose"&&bi()===3),te("limits").hidden=t||n||qe==="construct",h){te("limits").hidden=!0,y_();return}if(t){nr();return}te("actions").replaceChildren(),te("pins").replaceChildren(),te("flow").classList.toggle("on",wi&&r);let d=[B("School","\u0645\u062F\u0631\u0633\u0629"),B("Fresh market","\u0633\u0648\u0642 \u0627\u0644\u062E\u0636\u0627\u0631"),B("Solar charging","\u0634\u062D\u0646 \u0634\u0645\u0633\u064A")],u=[B("Wadi bed","\u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A"),B("Bus stop","\u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629"),B("Protected beach","\u0627\u0644\u0634\u0627\u0637\u0626 \u0627\u0644\u0645\u062D\u0645\u064A"),B("Homes","\u0627\u0644\u0645\u0646\u0627\u0632\u0644"),B("Main road","\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A")],p=[B("Children can walk to school or take the bus. The wadi stays open.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0623\u0648 \u0631\u0643\u0648\u0628 \u0627\u0644\u062D\u0627\u0641\u0644\u0629. \u064A\u0628\u0642\u0649 \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0645\u0641\u062A\u0648\u062D\u0627\u064B."),rn===3?B("Families can walk to the stalls. Delivery vans will share the residential street.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0623\u0633\u0631 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642. \u0633\u062A\u0633\u062A\u062E\u062F\u0645 \u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u064A\u0651 \u0623\u064A\u0636\u0627\u064B."):B("Trucks can unload by the main road. Families have a longer walk to the stalls.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0642\u0631\u0628 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u0633\u062A\u0645\u0634\u064A \u0627\u0644\u0623\u0633\u0631 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642."),rn===3?B("Neighbours can charge close to home. Other drivers will enter their street.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0633\u0643\u0627\u0646 \u0627\u0644\u0634\u062D\u0646 \u0642\u0631\u0628 \u0645\u0646\u0627\u0632\u0644\u0647\u0645. \u0633\u064A\u062F\u062E\u0644 \u0633\u0627\u0626\u0642\u0648\u0646 \u0622\u062E\u0631\u0648\u0646 \u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u064A\u0651."):B("Drivers can charge by the main road without driving past the homes.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0633\u0627\u0626\u0642\u064A\u0646 \u0627\u0644\u0634\u062D\u0646 \u0639\u0646\u062F \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u062F\u0648\u0646 \u0627\u0644\u0645\u0631\u0648\u0631 \u0628\u064A\u0646 \u0627\u0644\u0645\u0646\u0627\u0632\u0644.")],x=[B("Find the large plot near the school bus. Leave the wadi and beach open.","\u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0648\u0627\u0633\u0639\u0629 \u0642\u0631\u0628 \u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629. \u0627\u062A\u0631\u0643\u064A \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626 \u0645\u0641\u062A\u0648\u062D\u064A\u0646."),B("Tap a site. Should the market be closer to homes or easier for trucks to reach?","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B. \u0647\u0644 \u062A\u0641\u0636\u0651\u0644\u064A\u0646 \u0633\u0648\u0642\u0627\u064B \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0623\u0645 \u064A\u0633\u0647\u0644 \u0648\u0635\u0648\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0625\u0644\u064A\u0647\u061F"),B("Choose where to charge electric cars. Think about traffic near homes.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0644\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629. \u0641\u0643\u0651\u0631\u064A \u0641\u064A \u062D\u0631\u0643\u0629 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644.")],_=[[B("Keep the wadi open","\u0627\u062A\u0631\u0643\u064A \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0645\u0641\u062A\u0648\u062D\u0627\u064B"),B("Mountain rain rushes through here. A building would block the flow. Try higher ground.","\u062A\u062C\u0631\u064A \u0633\u064A\u0648\u0644 \u0627\u0644\u062C\u0628\u0627\u0644 \u0647\u0646\u0627. \u0633\u064A\u0639\u064A\u0642 \u0627\u0644\u0628\u0646\u0627\u0621 \u062A\u062F\u0641\u0642 \u0627\u0644\u0645\u064A\u0627\u0647. \u062C\u0631\u0651\u0628\u064A \u0623\u0631\u0636\u0627\u064B \u0623\u0639\u0644\u0649.")],$e===0?[B("A short trip to school","\u0631\u062D\u0644\u0629 \u0642\u0635\u064A\u0631\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629"),B("The bus stops at the gate. This raised plot fits classrooms and a shaded courtyard.","\u062A\u062A\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629 \u0639\u0646\u062F \u0627\u0644\u0628\u0648\u0627\u0628\u0629. \u062A\u062A\u0651\u0633\u0639 \u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0645\u0631\u062A\u0641\u0639\u0629 \u0644\u0644\u0635\u0641\u0648\u0641 \u0648\u0641\u0646\u0627\u0621 \u0645\u0638\u0644\u0651\u0644.")]:[B("Reserved for the school","\u0623\u0631\u0636 \u0645\u062E\u0635\u0651\u0635\u0629 \u0644\u0644\u0645\u062F\u0631\u0633\u0629"),B("Only this plot fits a school beside the bus stop. Look near the homes or main road.","\u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636 \u0648\u062D\u062F\u0647\u0627 \u062A\u062A\u0651\u0633\u0639 \u0644\u0644\u0645\u062F\u0631\u0633\u0629 \u0642\u0631\u0628 \u0627\u0644\u0645\u0648\u0642\u0641. \u0627\u0628\u062D\u062B\u064A \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0623\u0648 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.")],[B("Protect the beach","\u0627\u062D\u0645\u064A \u0627\u0644\u0634\u0627\u0637\u0626"),B("Sea turtles need undisturbed sand to nest. Move inland to leave this shore clear.","\u062A\u062D\u062A\u0627\u062C \u0627\u0644\u0633\u0644\u0627\u062D\u0641 \u0627\u0644\u0628\u062D\u0631\u064A\u0629 \u0625\u0644\u0649 \u0631\u0645\u0627\u0644 \u0647\u0627\u062F\u0626\u0629 \u0644\u0644\u062A\u0639\u0634\u064A\u0634. \u0627\u062E\u062A\u0627\u0631\u064A \u0623\u0631\u0636\u0627\u064B \u0623\u0628\u0639\u062F \u0639\u0646 \u0627\u0644\u0634\u0627\u0637\u0626.")],$e===0?[B("Too narrow for a school","\u0627\u0644\u0623\u0631\u0636 \u0636\u064A\u0651\u0642\u0629 \u0644\u0644\u0645\u062F\u0631\u0633\u0629"),B("There is no room for the courtyard here. Find the bus stop.","\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0641\u0646\u0627\u0621 \u0647\u0646\u0627. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0645\u0648\u0642\u0641 \u0627\u0644\u062D\u0627\u0641\u0644\u0629.")]:$e===1?[B("Walk to the market","\u0633\u0648\u0642 \u0642\u0631\u064A\u0628 \u0633\u064A\u0631\u0627\u064B"),B("Shoppers can walk here, but delivery vans will use the street beside their homes.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0645\u062A\u0633\u0648\u0642\u064A\u0646 \u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0647\u0646\u0627\u060C \u0644\u0643\u0646 \u0634\u0627\u062D\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0633\u062A\u0645\u0631\u0651 \u0628\u062C\u0648\u0627\u0631 \u0645\u0646\u0627\u0632\u0644\u0647\u0645.")]:[B("Charge near home","\u0627\u0644\u0634\u062D\u0646 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0632\u0644"),B("Convenient for residents, but passing drivers will turn into the neighbourhood.","\u064A\u0633\u062A\u0641\u064A\u062F \u0627\u0644\u0633\u0643\u0627\u0646 \u0645\u0646 \u0642\u0631\u0628 \u0627\u0644\u0645\u062D\u0637\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0633\u0627\u0626\u0642\u064A\u0646 \u0627\u0644\u0639\u0627\u0628\u0631\u064A\u0646 \u0633\u064A\u062F\u062E\u0644\u0648\u0646 \u0627\u0644\u062D\u064A\u0651.")],$e===0?[B("A busy road to cross","\u0637\u0631\u064A\u0642 \u0645\u0632\u062F\u062D\u0645 \u0644\u0644\u0639\u0628\u0648\u0631"),B("This plot is too small and traffic is heavy. Look for the school bus.","\u0627\u0644\u0623\u0631\u0636 \u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0637\u0631\u064A\u0642 \u0645\u0632\u062F\u062D\u0645. \u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629.")]:$e===1?[B("Easy deliveries","\u062A\u0648\u0635\u064A\u0644 \u0623\u0633\u0647\u0644"),B("Trucks can unload off the main road. Shoppers walk farther from home.","\u064A\u0633\u0647\u0644 \u0648\u0635\u0648\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u0633\u064A\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u0633\u0648\u0642\u0648\u0646 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0633\u064A\u0631\u0627\u064B.")]:[B("Charge on the way","\u0627\u0644\u0634\u062D\u0646 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642"),B("Passing drivers can stop here. Residents travel farther, but their street stays quieter.","\u064A\u0645\u0643\u0646 \u0644\u0644\u0639\u0627\u0628\u0631\u064A\u0646 \u0627\u0644\u0634\u062D\u0646 \u0647\u0646\u0627. \u064A\u0642\u0637\u0639 \u0627\u0644\u0633\u0643\u0627\u0646 \u0645\u0633\u0627\u0641\u0629 \u0623\u0637\u0648\u0644 \u0648\u064A\u0628\u0642\u0649 \u0634\u0627\u0631\u0639\u0647\u0645 \u0623\u0647\u062F\u0623.")]],m=[[B("Solar roof","\u0623\u0644\u0648\u0627\u062D \u0634\u0645\u0633\u064A\u0629"),B("Power from the roof","\u0637\u0627\u0642\u0629 \u0645\u0646 \u0627\u0644\u0633\u0637\u062D"),B("The panels turn sunlight into electricity for classrooms during the school day.","\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0636\u0648\u0621 \u0627\u0644\u0634\u0645\u0633 \u0625\u0644\u0649 \u0643\u0647\u0631\u0628\u0627\u0621 \u0644\u0644\u0641\u0635\u0648\u0644 \u062E\u0644\u0627\u0644 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A.")],[B("Shaded courtyard","\u0627\u0644\u0641\u0646\u0627\u0621 \u0627\u0644\u0645\u0638\u0644\u0651\u0644"),B("A cooler walk to class","\u0637\u0631\u064A\u0642 \u0645\u0638\u0644\u0651\u0644 \u0625\u0644\u0649 \u0627\u0644\u0635\u0641"),B("Screens and trees shade the courtyard. The screens let daylight in while keeping direct sun off the windows.","\u062A\u0638\u0644\u0651\u0644 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u0648\u0627\u0644\u0645\u0634\u0631\u0628\u064A\u0627\u062A \u0627\u0644\u0641\u0646\u0627\u0621. \u062A\u0633\u0645\u062D \u0627\u0644\u0645\u0634\u0631\u0628\u064A\u0627\u062A \u0628\u062F\u062E\u0648\u0644 \u0636\u0648\u0621 \u0627\u0644\u0646\u0647\u0627\u0631 \u0648\u062A\u062D\u062C\u0628 \u0623\u0634\u0639\u0629 \u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0646 \u0627\u0644\u0646\u0648\u0627\u0641\u0630.")],[B("Electric bus","\u0627\u0644\u062D\u0627\u0641\u0644\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629"),B("One bus, fewer cars","\u062D\u0627\u0641\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0633\u064A\u0627\u0631\u0627\u062A \u0623\u0642\u0644"),B("A shared electric bus can replace many car trips. Its shaded stop is just outside the school gate.","\u064A\u0645\u0643\u0646 \u0644\u062D\u0627\u0641\u0644\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0623\u0646 \u062A\u0642\u0644\u0651\u0644 \u0639\u062F\u062F \u0631\u062D\u0644\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A. \u0648\u0645\u0648\u0642\u0641\u0647\u0627 \u0627\u0644\u0645\u0638\u0644\u0651\u0644 \u0623\u0645\u0627\u0645 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0645\u0628\u0627\u0634\u0631\u0629\u064B.")]],f=qe==="choose",M=qe==="construct",A=qe==="end";te("meter").hidden=!M,te("projects").innerHTML=xt("back")+(f?B("View city","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"):B("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639")),te("projects").onclick=()=>_t(f?"end":"choose"),te("frame").classList.toggle("hasSchool",!n&&ct[0]===1);for(let g=0;g<5;g++)te("area"+g).classList.toggle("on",r&&g===Et);for(let g=0;g<(n?3:r?5:0);g++){let w=document.createElement("button"),[C,N]=(n?m_:fo)[g],U=ct.indexOf(g);w.id="pin"+g,w.className="pin"+(r&&as(g)?" good":"")+(n&&Gn.has(g)?" seen":"")+(r&&U>=0?" occupied":""),w.style.left=C*100+"%",w.style.top=N*100+"%",w.innerHTML=n?xt(Gn.has(g)?"check":"plus"):qi(g),xn(w,n?m[g][0]:qi(g)+" \xB7 "+(U>=0?d[U]:u[g])),w.setAttribute("aria-pressed",String(Et===g)),w.onclick=()=>Eh(g),te("pins").append(w)}if(te("landmarks").replaceChildren(),(f||A||o||a||l)&&ct.forEach((g,w)=>{if(g<0)return;let C=document.createElement("span");C.className="landmark",C.dataset.slot=g,C.dataset.id=w,C.dir=ri?"rtl":"ltr",C.style.setProperty("--x",fo[g][0]*100+"%"),C.style.setProperty("--y",(fo[g][1]-.115)*100+"%"),C.innerHTML=xt(["book","stall","power"][w])+d[w],te("landmarks").append(C)}),te("models").replaceChildren(),n||pf().forEach((g,w)=>{if(g<0||w===0)return;let C=new Image;C.src=po[w],C.alt=d[w],C.style.left=fo[g][0]*100+"%",C.style.top=fo[g][1]*100+"%",te("models").append(C)}),c){te("home").innerHTML=xt("back"),xn(te("home"),B("Back to results","\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u062A\u0627\u0626\u062C")),te("limits").hidden=!0,nr();return}if(l){te("limits").hidden=!0,An.show(d),nr();return}if(a){te("watchCity").innerHTML=xt("play")+B("Tour your city","\u062C\u0648\u0644\u0629 \u0641\u064A \u0645\u062F\u064A\u0646\u062A\u0643\u0650")+xt("arrow"),te("bonusLeak").innerHTML=xt(An.done()?"check":"water")+(An.done()?B("Leak repaired \xB7 Play again","\u0623\u064F\u0635\u0644\u062D \u0627\u0644\u062A\u0633\u0631\u0651\u0628 \xB7 \u0627\u0644\u0639\u0628\u064A \u0645\u062C\u062F\u062F\u0627\u064B"):B("Bonus \xB7 The Midnight Leak","\u0645\u0647\u0645\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \xB7 \u062A\u0633\u0631\u0651\u0628 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644"))+xt("arrow"),te("limits").hidden=!0,Ol.show(oi.summary(),Ah(Zt(ct,fn))),nr();return}if(o){te("limits").hidden=!0,oi.show(ct,fn),nr();return}let y,b,S;if(f){y=B("City plan","\u0645\u062E\u0637\u0651\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),b=bi()===0?B("What will you build first?","\u0645\u0627\u0630\u0627 \u0633\u062A\u0628\u0646\u064A\u0646 \u0623\u0648\u0644\u0627\u064B\u061F"):bi()===3?B("Review your city","\u0631\u0627\u062C\u0639\u064A \u0645\u062F\u064A\u0646\u062A\u0643\u0650"):B("What\u2019s next?","\u0645\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A\u061F"),S=bi()===0?B("Pick a project, tap a site and compare designs. Keep all four bars within their limits.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0648\u0645\u0648\u0642\u0639\u0627\u064B \u062B\u0645 \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645. \u0644\u0627 \u062A\u062A\u062C\u0627\u0648\u0632\u064A \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629."):bi()===3?B("Reopen the market or solar hub to try swapping their sites.","\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0633\u0648\u0642 \u0623\u0648 \u0627\u0644\u0645\u062D\u0637\u0629 \u0644\u062A\u062C\u0631\u0628\u0629 \u062A\u0628\u062F\u064A\u0644 \u0645\u0648\u0642\u0639\u064A\u0647\u0645\u0627."):B("Choose another project or revisit a finished one.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u062C\u062F\u064A\u062F\u0627\u064B \u0623\u0648 \u0631\u0627\u062C\u0639\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0645\u0643\u062A\u0645\u0644\u0627\u064B.");for(let g=0;g<3;g++){let w=document.createElement("button");w.id="project"+g,w.className="choice"+(ct[g]>=0?" complete":""),w.innerHTML='<img src="'+po[g]+'" alt=""><span>'+d[g]+"</span>"+xt(ct[g]<0?"arrow":"check"),xn(w,d[g]+(ct[g]>=0?B(" \xB7 Built"," \xB7 \u0645\u0643\u062A\u0645\u0644"):"")),w.onclick=()=>df(g),te("actions").append(w)}}if(r){if(y=d[$e]+"  /  "+B("Site survey","\u062F\u0631\u0627\u0633\u0629 \u0627\u0644\u0645\u0648\u0642\u0639"),b=[B("Where should the school go?","\u0623\u064A\u0646 \u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629\u061F"),B("Where should the market go?","\u0623\u064A\u0646 \u0646\u0628\u0646\u064A \u0627\u0644\u0633\u0648\u0642\u061F"),B("Where should drivers charge?","\u0623\u064A\u0646 \u0646\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A\u061F")][$e],S=wi?B("Trace the blue path from the mountains to the sea. Keep it clear.","\u062A\u062A\u0628\u0651\u0639\u064A \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0623\u0632\u0631\u0642 \u0645\u0646 \u0627\u0644\u062C\u0628\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0628\u062D\u0631. \u0627\u062A\u0631\u0643\u064A\u0647 \u0645\u0641\u062A\u0648\u062D\u0627\u064B."):x[$e],ct[$e]>=0&&$e>0&&(S=B("Tap the other site to compare locations. Your plan stays as it is until you confirm.","\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0622\u062E\u0631 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629. \u0644\u0646 \u064A\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u062E\u0637\u0637 \u062D\u062A\u0649 \u062A\u0624\u0643\u0651\u062F\u064A \u0627\u062E\u062A\u064A\u0627\u0631\u0643\u0650.")),Et>=0){let w=ct.indexOf(Et);y=d[$e]+"  /  "+qi(Et)+" \xB7 "+u[Et],[b,S]=_[Et],w===$e?(b=B("Keep the current site?","\u0647\u0644 \u062A\u064F\u0628\u0642\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A\u061F"),S=B("Your "+["school","market","charging hub"][$e]+" is here. Return to Projects to leave the plan unchanged.","\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A. \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u062E\u0637\u0637.")):rr(Et)?(b=B("Swap the market and chargers?","\u0647\u0644 \u062A\u0628\u062F\u0651\u0644\u064A\u0646 \u0645\u0648\u0642\u0639\u064E\u064A \u0627\u0644\u0633\u0648\u0642 \u0648\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u062D\u0646\u061F"),S=($e===1?Et:ct[$e])===3?B("The market moves closer to homes. Drivers charge by the main road.","\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0633\u0648\u0642 \u0625\u0644\u0649 \u062C\u0648\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0645\u062D\u0637\u0629 \u0625\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A."):B("Chargers move closer to homes. Trucks reach the market from the main road.","\u062A\u0646\u062A\u0642\u0644 \u0627\u0644\u0645\u062D\u0637\u0629 \u0625\u0644\u0649 \u062C\u0648\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0633\u0648\u0642 \u0625\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.")):w>=0&&(b=B("This plot is in use","\u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636 \u0645\u0634\u063A\u0648\u0644\u0629"),S=B(d[w]+" is already here. Choose a free plot or reopen the project to move it.","\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0642\u0627\u0626\u0645 \u0647\u0646\u0627 \u0647\u0648 "+d[w]+". \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0634\u0627\u063A\u0631\u0627\u064B \u0623\u0648 \u0639\u0648\u062F\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639."))}let g=Pn(wi?B("Hide rain path","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u0633\u0627\u0631"):B("Trace the rain","\u0645\u0633\u0627\u0631 \u0627\u0644\u0633\u064A\u0644"),()=>{__(),te("rain").focus({preventScroll:!0})},"rain",!as(Et));g.id="rain",g.setAttribute("aria-pressed",String(wi)),as(Et)&&(Pn(B("Compare designs","\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),()=>bh(!0),"arrow",!0).id="build")}M&&(y=B("Construction","\u0627\u0644\u0628\u0646\u0627\u0621")+"  /  "+qi(rn),b=d[$e],S="",te("meter").setAttribute("aria-label",y),Pn(B("Skip animation","\u062A\u062E\u0637\u0651\u064A \u0627\u0644\u062D\u0631\u0643\u0629"),wh,"arrow").id="skip"),s&&(y=B("Site ","\u0627\u0644\u0645\u0648\u0642\u0639 ")+qi(rn)+"  /  "+B("Complete","\u0645\u0643\u062A\u0645\u0644"),b=[B("The school is ready","\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u062C\u0627\u0647\u0632\u0629"),B("The market is open","\u0627\u0641\u062A\u064F\u062A\u062D \u0627\u0644\u0633\u0648\u0642"),B("The chargers are ready","\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u062D\u0646 \u062C\u0627\u0647\u0632\u0629")][$e],S=p[$e],Pn(B("Replan","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u0648\u0642\u0639"),x_,"redo").id="replan",$e===0&&(Pn(B("Visit school","\u0632\u0648\u0631\u064A \u0627\u0644\u0645\u062F\u0631\u0633\u0629"),()=>_t("walk"),"home").id="visit"),Pn(bi()===3?B("View city","\u0634\u0627\u0647\u062F\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"):B("Next project","\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A"),()=>_t(bi()===3?"end":"choose"),"arrow",!0).id="next"),n&&(y=B("School visit","\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629")+"  /  "+Sh(Gn.size)+" / "+Sh(3),b=B("What makes this school work?","\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u0645\u064A\u0651\u0632 \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u0631\u0633\u0629\u061F"),S=B("Tap the three markers to explore sunlight, shade and shared transport.","\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B \u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u062F\u0648\u0631 \u0627\u0644\u0634\u0645\u0633 \u0648\u0627\u0644\u0638\u0644 \u0648\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0645\u0634\u062A\u0631\u0643."),Et>=0&&([,b,S]=m[Et]),Pn(Gn.size===3?B("Finish visit","\u0623\u0646\u0647\u064A \u0627\u0644\u0632\u064A\u0627\u0631\u0629"):B("Back to map","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u062E\u0631\u064A\u0637\u0629"),()=>_t(uf),Gn.size===3?"check":"back",!0).id="back"),A&&(S=ct[1]===3?B("Families can walk to the market. Drivers charge by the main road. You kept the wadi and beach clear.","\u062A\u0635\u0644 \u0627\u0644\u0623\u0633\u0631 \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0633\u064A\u0631\u0627\u064B \u0648\u064A\u0634\u062D\u0646 \u0627\u0644\u0633\u0627\u0626\u0642\u0648\u0646 \u0633\u064A\u0627\u0631\u0627\u062A\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u062D\u0627\u0641\u0638\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626."):B("Residents charge near home. Trucks reach the market from the main road. You kept the wadi and beach clear.","\u064A\u0634\u062D\u0646 \u0627\u0644\u0633\u0643\u0627\u0646 \u0633\u064A\u0627\u0631\u0627\u062A\u0647\u0645 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0632\u0644 \u0648\u062A\u0635\u0644 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u062D\u0627\u0641\u0638\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0648\u0627\u0644\u0634\u0627\u0637\u0626."),Pn(B("Replay","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0644\u0639\u0628"),gf,"redo").id="replay"),te("features").innerHTML=n?["Solar","Shade","Bus"].map((g,w)=>'<span class="'+(Gn.has(w)?"yes":"")+'">'+xt(Gn.has(w)?"check":["sun","leaf","bus"][w])+B(g,["\u0627\u0644\u0634\u0645\u0633","\u0627\u0644\u0638\u0644","\u0627\u0644\u062D\u0627\u0641\u0644\u0629"][w])+"</span>").join(""):"";let E=Zt(ct,fn);if(te("town").dataset.outcome=A?E.success?"balanced":"revise":"",A&&(E.success?(y=B("All four limits met  /  3 built","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629  /  \u0663 \u0645\u0634\u0627\u0631\u064A\u0639"),b=B("Your city is in balance","\u0645\u062F\u064A\u0646\u062A\u0643\u0650 \u0645\u062A\u0648\u0627\u0632\u0646\u0629"),S+=B(" Now test the power grid on a hot day."," \u0627\u062E\u062A\u0628\u0631\u064A \u0627\u0644\u0622\u0646 \u0634\u0628\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0641\u064A \u064A\u0648\u0645 \u062D\u0627\u0631\u0651."),Pn(B("Review projects","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"),()=>_t("choose"),"arrow").id="review",Pn(B("Heatwave test","\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u062D\u0631\u0651"),()=>_t("heat"),"sun",!0).id="heatTest"):(y=B("City review  /  3 built","\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629  /  \u0663 \u0645\u0634\u0627\u0631\u064A\u0639"),b=B("Your plan needs a change","\u0645\u062E\u0637\u0651\u0637\u0643\u0650 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0639\u062F\u064A\u0644"),S=Fl(E)+B(" Compare designs to bring the totals down."," \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0644\u062E\u0641\u0636 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643."),Pn(B("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"),()=>_t("choose"),"back").id="visit",Pn(B("Adjust designs","\u0639\u062F\u0651\u0644\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),()=>bh(!1),"arrow",!0).id="review")),s&&(y=qi(rn)+" \xB7 "+os($e,fn[$e])[0],E.ok||(S=Fl(E)+B(" Tap the bars to adjust your plan."," \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0644\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u062E\u0637\u0637.")),E.complete&&!E.ok&&(te("next").innerHTML=B("Check plan","\u0631\u0627\u062C\u0639\u064A \u0627\u0644\u0645\u062E\u0637\u0637")+xt("arrow"))),!n&&!M){let g=as(Et),w=g?Zt(mf(),fn):E;te("limits").innerHTML=Ah(w)+(g?'<span class="forecast">'+B("Preview","\u062A\u0642\u062F\u064A\u0631")+"</span>":""),xn(te("limits"),(g?B("Preview","\u062A\u0642\u062F\u064A\u0631"):B("City totals","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"))+" \xB7 "+M_(w)+B(". Review designs",". \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645")),te("limits").onclick=()=>bh(g)}te("kind").textContent=y,te("question").textContent=b,te("hint").textContent=S,M&&ff(),nr(i)}var Yi=null,pn=i=>ri?String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]):String(i),Ch=["budget","power","water","leaf"],sr=()=>[B("Budget","\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629"),B("Power","\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621"),B("Water","\u0627\u0644\u0645\u064A\u0627\u0647"),B("Emissions","\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A")],hf=()=>[B("School","\u0627\u0644\u0645\u062F\u0631\u0633\u0629"),B("Market","\u0627\u0644\u0633\u0648\u0642"),B("Charging","\u0627\u0644\u0634\u062D\u0646")];function os(i,e){return[[[B("Basic school","\u0645\u062F\u0631\u0633\u0629 \u0639\u0627\u062F\u064A\u0629"),B("Lower cost. Classrooms use standard cooling and taps.","\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644 \u0645\u0639 \u062A\u0628\u0631\u064A\u062F \u0648\u0635\u0646\u0627\u0628\u064A\u0631 \u0639\u0627\u062F\u064A\u0629.")],[B("Shaded classrooms","\u0635\u0641\u0648\u0641 \u0645\u0638\u0644\u0651\u0644\u0629"),B("Extra window shades reduce the need for cooling.","\u0645\u0638\u0644\u0651\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629 \u0644\u0644\u0646\u0648\u0627\u0641\u0630 \u062A\u0642\u0644\u0651\u0644 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0628\u0631\u064A\u062F.")],[B("Water reuse","\u0625\u0639\u0627\u062F\u0629 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u064A\u0627\u0647"),B("Treat water from sinks to irrigate the courtyard.","\u062A\u064F\u0639\u0627\u0644\u064E\u062C \u0645\u064A\u0627\u0647 \u0627\u0644\u0645\u063A\u0627\u0633\u0644 \u0644\u0631\u064A\u0651 \u0627\u0644\u0641\u0646\u0627\u0621.")]],[[B("Basic stalls","\u0623\u0643\u0634\u0627\u0643 \u0639\u0627\u062F\u064A\u0629"),B("Low cost, with open coolers and hoses for cleaning.","\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644 \u0645\u0639 \u0628\u0631\u0651\u0627\u062F\u0627\u062A \u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u062E\u0631\u0627\u0637\u064A\u0645 \u0644\u0644\u062A\u0646\u0638\u064A\u0641.")],[B("Efficient coolers","\u0628\u0631\u0651\u0627\u062F\u0627\u062A \u0645\u0648\u0641\u0651\u0631\u0629"),B("Closed display cases keep cold air in. Low-flow taps save water.","\u062A\u062D\u0641\u0638 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0628\u0631\u0648\u062F\u0629 \u0648\u062A\u0648\u0641\u0651\u0631 \u0627\u0644\u0635\u0646\u0627\u0628\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647.")],[B("Smart washing","\u063A\u0633\u0644 \u0645\u0648\u0641\u0651\u0631"),B("Trigger sprays stop water between rinses.","\u062A\u062A\u0648\u0642\u0641 \u0645\u0631\u0634\u0651\u0627\u062A \u0627\u0644\u063A\u0633\u0644 \u0639\u0646\u062F \u062A\u0631\u0643 \u0627\u0644\u0645\u0642\u0628\u0636.")]],[[B("Basic charging","\u0634\u062D\u0646 \u0639\u0627\u062F\u064A"),B("Cars also draw grid power when the sun is low.","\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0634\u0628\u0643\u0629 \u0639\u0646\u062F \u0636\u0639\u0641 \u0636\u0648\u0621 \u0627\u0644\u0634\u0645\u0633.")],[B("Battery storage","\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0637\u0627\u0642\u0629"),B("Store spare solar power for evening charging.","\u062A\u064F\u062E\u0632\u0651\u0646 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0627\u0644\u0641\u0627\u0626\u0636\u0629 \u0644\u0644\u0634\u062D\u0646 \u0645\u0633\u0627\u0621\u064B.")],[B("Dry cleaning","\u062A\u0646\u0638\u064A\u0641 \u062C\u0627\u0641"),B("Brushes clean the panels without rinsing. Clean panels produce more power.","\u062A\u0646\u0638\u0651\u0641 \u0627\u0644\u0641\u064F\u0631\u0634 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u062F\u0648\u0646 \u0634\u0637\u0641 \u0641\u062A\u0646\u062A\u062C \u0637\u0627\u0642\u0629 \u0623\u0643\u062B\u0631.")]]][i][e]}function mf(){let i=ct.slice();return as(Et)&&(rr(Et)&&(i[3-$e]=ct[$e]),i[$e]=Et),i}function M_(i){return i.totals.map((e,t)=>sr()[t]+" "+pn(e)+" / "+pn($t[t])).join(" \xB7 ")}function Fl(i){return B("Over limit \xB7 ","\u0641\u0648\u0642 \u0627\u0644\u062D\u062F\u0651 \xB7 ")+i.over.map((e,t)=>e?sr()[t]+" +"+pn(e):"").filter(Boolean).join(" \xB7 ")+"."}function Ah(i){return i.totals.map((e,t)=>{let n=i.over[t]>0;return'<span data-metric="'+t+'" class="metric '+(n?"over":"")+'">'+xt(Ch[t])+'<span class="name">'+sr()[t]+'</span><b dir="ltr">'+(n?"! ":"")+pn(e)+"<small> / "+pn($t[t])+'</small></b><span class="scale"><i style="width:'+Math.min(100,e/$t[t]*100)+'%"></i></span></span>'}).join("")}function bh(i){let e=i?mf():ct.slice(),n=Zt(e,fn).ok?null:Vl(e,fn),s=i?$e:n?n[0]:qe==="built"?$e:e.findIndex(r=>r>=0);Yi={slots:e,active:s,preview:i,values:fn.slice(),tip:null},Ul(),te("planner").showModal(),document.querySelector(".sheetBody").scrollTop=0,te("plannerTitle").focus({preventScroll:!0})}function S_(i,e,t,n){let s=hs[i][0],r=hs[i][e],o=pn(s[1]-r[1]),a=pn(s[2]-r[2]),l=[B("Lowest cost","\u0623\u0642\u0644 \u062A\u0643\u0644\u0641\u0629"),B("Saves "+o+" power points","\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u2212"+o),B("Saves "+a+" water points","\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647 \u2212"+a)][e],c;return t.ok?t.complete?c=B("Meets all four limits","\u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629"):n?c=n===1?B("1 way to finish","\u0637\u0631\u064A\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):n===2?B("2 ways to finish","\u0637\u0631\u064A\u0642\u062A\u0627\u0646 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):B(n+" ways to finish",pn(n)+" \u0637\u0631\u0642 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637"):c=B("Another design must change","\u064A\u0644\u0632\u0645 \u062A\u0639\u062F\u064A\u0644 \u062A\u0635\u0645\u064A\u0645 \u0622\u062E\u0631"):c=Fl(t),{benefit:l,label:c}}function Ul(){let{slots:i,active:e,preview:t,values:n,tip:s}=Yi,r=Zt(i,n),o=te("planner");o.classList.toggle("guide",e<0),te("sheetLabel").textContent=t?B("Preview \xB7 Site ","\u0645\u0639\u0627\u064A\u0646\u0629 \xB7 \u0627\u0644\u0645\u0648\u0642\u0639 ")+qi(Et):B("City plan","\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),te("plannerTitle").textContent=e<0?B("Your four limits","\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629"):B("Compare designs","\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645"),te("dismiss").innerHTML=xt("close"),xn(te("dismiss"),B("Cancel changes","\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A")),te("totals").innerHTML=Ah(r),te("reading").textContent=e<0?B("Use up to 100 building credits. Keep grid electricity, fresh water and emissions within their limits. These are fictional game points.","\u0644\u062F\u064A\u0643\u0650 \u0661\u0660\u0660 \u0646\u0642\u0637\u0629 \u0644\u0644\u0628\u0646\u0627\u0621. \u0623\u0628\u0642\u064A \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0634\u0628\u0643\u0629 \u0648\u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0639\u0630\u0628\u0629 \u0648\u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A \u0636\u0645\u0646 \u062D\u062F\u0648\u062F\u0647\u0627. \u0647\u0630\u0647 \u0646\u0642\u0627\u0637 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u0644\u0644\u0651\u0639\u0628\u0629."):B("Lower numbers use fewer points. Savings are measured against the basic design.","\u0643\u0644\u0645\u0627 \u0642\u0644\u0651\u062A \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0642\u0644\u0651 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643. \u0646\u0642\u0627\u0631\u0646 \u0627\u0644\u062A\u0648\u0641\u064A\u0631 \u0628\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0639\u0627\u062F\u064A.");let a=te("tabs"),l=te("designs");a.replaceChildren(),l.replaceChildren(),xn(a,B("Projects","\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639")),xn(l,B("Designs","\u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645")),i.forEach((_,m)=>{if(_<0)return;let f=document.createElement("button");f.id="tab"+m,f.setAttribute("aria-pressed",String(e===m)),f.textContent=hf()[m]+" \xB7 "+qi(_),f.onclick=()=>{Yi.active=m,Yi.tip=null,Ul(),te(f.id).focus({preventScroll:!0})},a.append(f)});let c=e<0?[]:kh(i,n,e),h=c.findIndex(_=>_.reason);e>=0&&mo[e].forEach(_=>{let[m,f]=os(e,_),M=document.createElement("button"),A=_===n[e];M.id="option"+_,M.setAttribute("aria-pressed",String(A));let{result:y,paths:b}=c[_],S=y.rows[e],E=_===h?B("Best fit","\u0627\u0644\u0623\u0646\u0633\u0628"):"",{benefit:g,label:w}=S_(e,_,y,b);M.dataset.fits=String(b>0),M.innerHTML='<span class="designTitle"><strong>'+m+'</strong><span class="radio">'+(A?xt("check"):"")+'</span></span><span class="benefit">'+xt(["budget","power","water"][_])+g+'</span><span class="explainer">'+f+'</span><span class="costs">'+S.map((C,N)=>'<span data-metric="'+N+'" title="'+sr()[N]+'">'+xt(Ch[N])+pn(C)+"</span>").join("")+'</span><span class="fit">'+xt(b?"check":"redo")+w+(E?'<span class="best">'+xt("star")+E+"</span>":"")+"</span>",xn(M,m+". "+g+". "+f+" "+w+" "+E+" "+S.map((C,N)=>sr()[N]+" "+pn(C)).join(", ")),M.onclick=()=>{n[e]=_,Yi.tip=null,Ul(),te(M.id).focus({preventScroll:!0})},l.append(M)});let d=e<0?B("Tap a site, compare designs and build all three projects. You can revise any design for free.","\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0642\u0639\u0627\u064B \u0648\u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0648\u0623\u0646\u062C\u0632\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629. \u064A\u0645\u0643\u0646\u0643\u0650 \u062A\u0639\u062F\u064A\u0644 \u0623\u064A \u062A\u0635\u0645\u064A\u0645 \u0645\u062C\u0627\u0646\u0627\u064B."):r.ok?r.complete?B("All four limits met. Your plan works.","\u0627\u0644\u0645\u062E\u0637\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629. \u0623\u062D\u0633\u0646\u062A\u0650!"):us(i,n)?B("This choice leaves a way to finish. Compare the other designs before you build.","\u064A\u0645\u0643\u0646 \u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0637 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631. \u0642\u0627\u0631\u0646\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0627\u0644\u0623\u062E\u0631\u0649 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621."):B("You\u2019ll need to change a design to finish all three projects.","\u0633\u062A\u062D\u062A\u0627\u062C\u064A\u0646 \u0644\u062A\u0639\u062F\u064A\u0644 \u0623\u062D\u062F \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062B\u0644\u0627\u062B\u0629."):Fl(r)+" "+B("Try another design or ask for a hint.","\u062C\u0631\u0651\u0628\u064A \u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0622\u062E\u0631 \u0623\u0648 \u0627\u0637\u0644\u0628\u064A \u062A\u0644\u0645\u064A\u062D\u0627\u064B.");if(h>=0&&!r.complete&&r.ok){let _=os(e,h)[0],m=c[h].reason==="tie"?B("keeps the most options open for fewer credits.","\u064A\u062A\u064A\u062D \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0646 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0637 \u0628\u062A\u0643\u0644\u0641\u0629 \u0623\u0642\u0644."):B("leaves the most ways to finish within all four limits.","\u064A\u062A\u064A\u062D \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0646 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0651\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629.");d=(us(i,n)?"":B("Your selection needs a change. ","\u0627\u062E\u062A\u064A\u0627\u0631\u0643\u0650 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0639\u062F\u064A\u0644. "))+_+" "+m}h>=0&&r.success&&(d=B("All four limits met. ","\u0627\u0644\u0645\u062E\u0637\u0637 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629. ")+os(e,h)[0]+B(" is the lowest-cost design that works with the other projects."," \u0647\u0648 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0623\u0642\u0644 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0630\u064A \u064A\u0646\u0627\u0633\u0628 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0623\u062E\u0631\u0649.")),(e===1&&i[1]===4||e===2&&i[2]===3)&&(d+=" "+B("This site adds 2 emissions points for extra driving.","\u064A\u0636\u064A\u0641 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0646\u0642\u0637\u062A\u064E\u064A \u0627\u0646\u0628\u0639\u0627\u062B\u0627\u062A \u0628\u0633\u0628\u0628 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629.")),s&&(d=hf()[s[0]]+" \xB7 "+os(s[0],s[1])[0]+" \u2014 "+os(s[0],s[1])[1]),te("advice").textContent=d,te("advice").className=s?"tip":us(i,n)?"":"warning";let u=h>=0?us(i,n)?null:[e,h]:Vl(i,n);s&&te("option"+s[1]).classList.add("recommended"),e>=0&&!r.ok&&(te("advice").textContent+=B(" You can revise after building."," \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621.")),te("suggest").hidden=!u||!!s,te("suggest").textContent=B("Hint","\u062A\u0644\u0645\u064A\u062D"),te("suggest").onclick=()=>{Yi.active=u[0],Yi.tip=u,Ul(),te("option"+u[1]).focus()};let p=te("apply"),x=e<0?B("Got it","\u0641\u0647\u0645\u062A"):t&&rr(Et)?B("Swap sites","\u0628\u062F\u0651\u0644\u064A \u0627\u0644\u0645\u0648\u0642\u0639\u064A\u0646"):t&&Et!==ct[$e]?B("Build here","\u0627\u0628\u0646\u064A \u0647\u0646\u0627"):B("Apply designs","\u0627\u0639\u062A\u0645\u062F\u064A \u0627\u0644\u062A\u0635\u0627\u0645\u064A\u0645");p.innerHTML=x+xt("arrow"),p.onclick=()=>{if(o.close(),e<0)return;n.some((m,f)=>m!==fn[f])&&(oi.reset(),An.reset()),fn.splice(0,3,...n),t?g_():(ai(),te("limits").focus({preventScroll:!0}))}}te("dismiss").onclick=()=>te("planner").close();te("planner").addEventListener("close",()=>{te("planner").open||(Yi=null)});te("go").onclick=()=>_t("mission");te("begin").onclick=()=>_t("choose");te("home").onclick=()=>_t(qe==="film"?"results":"intro");te("lang").onclick=()=>{ri=!ri,ai()};document.addEventListener("keydown",i=>{if(te("rules").open||te("planner").open||i.ctrlKey||i.metaKey||i.altKey)return;if(qe==="film"){i.key==="Escape"&&_t("results");return}if(qe==="leak"){i.key==="Escape"?_t("results"):!i.repeat&&/^[1-9]$/.test(i.key)&&An.key(Number(i.key)-1);return}if(qe==="heat"){i.key==="Escape"?_t("end"):!i.repeat&&["1","2","3"].includes(i.key)&&oi.toggle(Number(i.key)-1);return}if(i.key==="Escape"&&qe!=="intro"){_t(qe==="plan"?"choose":"intro");return}if(i.repeat)return;let e="12345".indexOf(i.key);e<0||(qe==="plan"||qe==="walk"&&e<3?Eh(e):qe==="choose"&&e<3&&df(e))});function gf(){ct.fill(-1),fn.fill(0),mo=vo(mo),Gn.clear(),_t("choose")}var An=Wh({t:B,format:pn,icon:xt,thumbs:po,render:()=>ai(),leave:()=>_t("results"),restart:()=>{An.reset(),_t("leak")},celebrate:()=>Bl.enter("results",!0)});te("bonusLeak").onclick=()=>{An.done()&&An.reset(),_t("leak")};var Ol=Jh({t:B,format:pn,icon:xt,seen:Gn}),Bl=Xh(te("audioToggle"),B,xt),go=Vh({t:B,format:pn,icon:xt,designText:os,mix:Bl,placement:ct,designs:fn,motion:Th,render:()=>ai(),exit:()=>_t("results")});te("watchCity").onclick=()=>_t("film");te("playAgain").onclick=gf;te("inspect").onclick=()=>_t("end");te("testAgain").onclick=()=>{oi.reset(),_t("heat")};te("schoolBonus").onclick=()=>_t("walk");var oi=$h({t:B,format:pn,icon:xt,thumbs:po,back:()=>_t("end"),win:Ol.award,finish:()=>_t("results"),render:()=>ai()});ai();})();
