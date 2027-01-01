<!doctype html><html lang="en" dir="ltr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#042334">
<title>Seven Emirates · Living Atlas · Tomorrow’s Earth</title>
<style>/*CSS*/</style></head>
<body>
<!--BASE_MAP-->
<main id="atlas">
 <section id="map" dir="ltr" tabindex="0" aria-label="Interactive map of the United Arab Emirates">
  <div id="world">
  <img id="terrain" alt="" src="@relief@" draggable="false">
  <svg id="lines" viewBox="-540 -310 1080 620" xmlns="http://www.w3.org/2000/svg">
    <g id="fills" fill-rule="evenodd"></g>
    <g id="edges" fill="none" stroke-linejoin="round"></g>
    <g id="gold" fill="none" stroke-linejoin="round"></g>
  </svg>
  </div>
  <canvas id="tide" aria-hidden="true"></canvas><div id="sky" aria-hidden="true"></div><div id="edgeShade"></div>
  <div id="topos"></div>
  <svg id="wires" aria-hidden="true"></svg>
  <div id="markers"></div>
  <div id="compass" aria-hidden="true">
   <svg viewBox="-55 -71 110 129" fill="none" stroke="currentColor"><circle r="45"/><circle r="41" stroke-width=".5"/><circle r="38" stroke-width="3" stroke-dasharray="1 4.969"/><circle r="22" stroke-opacity=".52"/>
   <g id="ray"><path d="M0 -35L5 -5L0 0L-5 -5Z" fill="#153d43"/><path d="M0 -35L0 0L-5 -5Z" fill="currentColor"/></g>
   <use href="#ray" transform="rotate(90)"/><use href="#ray" transform="rotate(180)"/><use href="#ray" transform="rotate(270)"/>
   <g stroke-width=".7"><path d="M-20 -20L-7 -3L-3 -7Z M20 -20L7 -3L3 -7Z M-20 20L-7 3L-3 7Z M20 20L7 3L3 7Z" fill="currentColor"/></g>
   <circle r="4" fill="#062431"/><circle r="1.5" fill="currentColor"/>
   <path d="M-3 -49 L0 -54 3 -49Z" fill="currentColor"/><text y="-57" text-anchor="middle" fill="currentColor" stroke="none" style="font: bold 14px DM">N</text></svg>
  </div>
  <div id="scale"><span></span><i></i></div>
 </section>
 <header>
  <button id="bookReturn" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg><span></span></button>
  <div class="brand"><svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 46A22 22 0 1 1 46 21M24 3C11 13 11 35 22 45M24 3C31 9 34 16 34 23M3 10Q24 19 43 10M3 25H27M6 37Q14 33 22 34M28 44C22 31 37 28 49 24C48 38 42 49 28 44ZM22 49L41 33"/></svg><b id="brand"></b></div>
  <nav><button id="expo"></button><button id="passport"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h14a2 2 0 0 1 2 2v16H4zM7 3v18M11 16h5"/><circle cx="13.5" cy="10" r="3.2"/></svg><span></span><b dir="ltr"></b></button><button id="info"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m-1-5h1m-1 5h2M12 7v.5"/></svg><span></span></button><button id="lang"></button></nav>
 </header>
 <div id="heading"><h1 id="title"></h1><p id="intro"></p></div>
 <section id="mission" aria-labelledby="missionTitle">
   <div id="feature"><img id="photo" alt=""><div id="count" dir="ltr"></div><div id="seal" hidden></div><canvas id="smallScene" hidden aria-hidden="true"></canvas><button id="viewChange" hidden></button></div>
   <div id="details" aria-live="polite">
    <div id="place"></div><h2 id="missionTitle"></h2><p id="task"></p>
    <div id="actions"><a target="_blank" rel="noopener" id="play"><span></span><svg viewBox="0 0 24 24"><path d="M4 12H20M13 5L20 12L13 19"/></svg></a>
    <button id="prev"><svg viewBox="0 0 24 24"><path d="M15 6L9 12L15 18"/></svg></button>
    <button id="next"><svg viewBox="0 0 24 24"><path d="M9 6L15 12L9 18"/></svg></button></div>
   </div>
 </section>
 <div id="tools">
   <button id="mapHands" hidden></button><button id="heritage" hidden><svg viewBox="0 0 24 24"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg><span></span></button>
   <button id="all"><svg viewBox="0 0 24 24"><path d="M4 9V4H9M4 15V20H9M15 4H20V9M15 20H20V15"/><circle cx="12" cy="12" r="3"/></svg><span></span></button>
   <button id="east"><svg viewBox="0 0 24 24"><path d="M8 16L19 5M9 5H19V15M5 11V19H13"/></svg><span></span></button>
   <div class="pair" dir="ltr"><button id="minus"><svg viewBox="0 0 24 24"><path d="M5 12H19"/></svg></button><button id="plus"><svg viewBox="0 0 24 24"><path d="M5 12H19M12 5V19"/></svg></button></div>
 </div>
 <button id="source"></button>
</main>
<section id="journey" hidden aria-label="Mission">
  <div id="screen"></div>
  <div id="curtain" role="status">
    <img id="vista" alt="">
    <div id="ambience" aria-hidden="true"></div><div id="haze"></div>
    <div id="entry">
      <div id="region"></div><h2 id="arrival"></h2>
      <div id="glow"></div><p id="wait"></p>
      <a id="direct" target="_blank" rel="noopener" hidden></a>
    </div>
  </div>
  <div id="bar">
    <button id="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 5L3 12L10 19"/></svg><span></span></button>
    <span id="barTitle"></span><span id="status" role="status"></span>
    <a id="standalone" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5H4v15h15v-8M10 14L20 4m-7 0h7v7"/></svg></a>
  </div>
</section>
<dialog id="collection" aria-labelledby="passportTitle">
 <button id="leaveBook"><svg viewBox="0 0 24 24"><path d="M6 6L18 18M6 18L18 6"/></svg></button>
 <div class="eyeline" id="passportBrand"></div><h2 id="passportTitle"></h2><p id="progressNote"></p>
 <div id="unlocked" hidden><button class="gold" id="watchFilm"></button><button id="claim"></button></div><div id="shelf"></div>
</dialog>
<dialog id="guide" aria-labelledby="guideTitle">
 <button id="close"><svg viewBox="0 0 24 24"><path d="M6 6L18 18M6 18L18 6"/></svg></button>
 <h2 id="guideTitle"></h2><p id="guideText"></p><button id="again"></button><div id="list"></div><h3 id="about"></h3><p id="notes"></p>
 <div id="sources"><a target="_blank" rel="noopener" href="https://www.arcgis.com/home/item.html?id=62dd7abecb3f42cd80719cfd14797933">Emirates · MOID / MBRSCLab ↗</a><a target="_blank" rel="noopener" href="https://www.geoboundaries.org/api/current/gbOpen/ARE/ADM1/">geoBoundaries · OSM ↗</a><a target="_blank" rel="noopener" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen terrain · SRTM ↗</a><a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/">Natural Earth ↗</a></div>
</dialog>
<dialog id="prologue" class="theatre" aria-labelledby="welcome">
   <div id="aerial" dir="ltr" aria-hidden="true"><div id="projection"></div></div>
   <div id="mist" dir="ltr" aria-hidden="true"></div>
   <div id="dawn" aria-hidden="true"></div>
   <div class="slate"><span id="mark"></span><div class="sceneTools"><button id="welcomeExpo"></button><button id="openingLang"></button></div></div>
   <canvas id="thread" aria-hidden="true" hidden></canvas>
   <div id="invitation">
    <div class="eyeline" id="trail"></div>
    <h1 id="welcome"></h1>
    <p id="purpose"></p>
    <button class="forward" id="startAtlas"></button>
    <button id="openingHands" hidden></button>
    <div id="handHint" role="status"></div>
    <div id="handCoach" dir="ltr" aria-hidden="true" hidden>
     <svg viewBox="0 0 260 50">
      <path class="tracer" d="M32 25 Q81 15 130 25 T228 25"/>
      <path class="pull" d="M5 25h33M15 15 5 25l10 10M255 25h-33m23-10 10 10-10 10"/>
      <g class="grip first"><circle cx="83" cy="25" r="18"/><circle class="tip" cx="78" cy="25" r="4"/><circle class="tip" cx="88" cy="25" r="4"/></g>
      <g class="grip second"><circle cx="177" cy="25" r="18"/><circle class="tip" cx="172" cy="25" r="4"/><circle class="tip" cx="182" cy="25" r="4"/></g>
     </svg>
    </div>
   </div>
   <button id="skip"></button><button id="welcomeReset" hidden></button>
 </dialog>
 <dialog id="memory" class="theatre" aria-labelledby="newTitle">
   <div id="scene"><img id="panorama" alt=""><canvas id="life" aria-hidden="true"></canvas></div>
   <div id="matte"></div>
   <div class="slate"><span id="locationTag"></span><div class="sceneTools"><button id="soundscape"></button><button id="closeMemory"></button></div></div>
   <div id="consequence">
    <div class="eyeline" id="accomplishment"></div>
    <h2 id="newTitle"></h2>
    <p id="newLesson"></p>
    <div id="memoryActions"><button id="continueTrip" class="forward"></button><button id="revisit"></button></div>
   </div>
 </dialog>
 <dialog id="paper" class="theatre" aria-labelledby="paperName">
   <div id="paperArt" dir="ltr">
    <img id="paperStill" alt="">
    <video id="paperFilm" muted playsinline disablepictureinpicture></video>
    <button id="paperSeal">
      <svg viewBox="0 0 64 64" aria-hidden="true">
       <circle cx="32" cy="32" r="29" stroke-dasharray="1 3.14" stroke-width="3"/>
       <path d="M32 6v6m0 40v6M6 32h6m40 0h6"/>
       <g transform="rotate(31 32 32)"><path fill="currentColor" d="M32 11 39 32H25Z"/><path fill="#68b6a9" d="M32 53 39 32H25Z"/><circle fill="#073537" cx="32" cy="32" r="3"/></g>
      </svg><span></span>
    </button>
   </div>
   <div id="paperCopy"><div class="eyeline" id="paperIndex"></div><h2 id="paperName"></h2><p id="paperQuestion"></p></div>
   <div class="slate"><button id="paperBack"></button><button id="paperSkip"></button></div>
 </dialog>
 <div id="handStatus" hidden role="status"></div>
 <div id="finger" hidden aria-hidden="true"></div>
 <video muted playsinline hidden id="handInput"></video>
 <!--EXPO-->
 <script>/*SCRIPT*/</script>
<!--LICENSE-->
</body></html>
