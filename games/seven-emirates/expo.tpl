<dialog id="expoSettings" aria-labelledby="expoTitle">
 <button class="dismiss" id="exitSettings">×</button>
 <div class="eyeline" id="expoKicker"></div><h2 id="expoTitle"></h2>
 <p id="expoDetails"></p>
 <div class="stacked">
  <button class="gold" id="toggleExpo"></button>
  <button id="fullscreen"></button>
  <button id="newStudent"></button>
 </div>
 <p id="expoNotice" role="status"></p>
</dialog>
<dialog id="resetCheck" aria-labelledby="resetTitle">
 <h2 id="resetTitle"></h2><p id="resetInfo"></p>
 <div class="stacked"><button id="cancelReset" autofocus></button><button class="gold" id="confirmReset"></button></div>
</dialog>
<dialog id="idle" aria-labelledby="idleTitle">
 <div class="eyeline" id="idleCount"></div><h2 id="idleTitle"></h2><p id="idleInfo"></p>
 <div class="stacked"><button id="stay" class="gold" autofocus></button><button id="returnNow"></button></div>
</dialog>
<dialog id="finale" class="theatre" aria-labelledby="filmTitle">
 <div id="filmWorld" dir="ltr" aria-hidden="true"><img id="filmImage" alt=""><canvas id="filmCanvas"></canvas></div>
 <div id="litMap" dir="ltr" aria-hidden="true"></div>
 <div id="filmShade"></div>
 <div class="slate"><div id="filmBrand" class="eyeline"></div><div class="sceneTools">
  <button id="filmSound"></button><button id="filmPause"></button><button id="filmExit" class="dismiss">×</button>
 </div></div>
 <div id="filmCopy">
  <div id="filmPlace" class="eyeline"></div><h1 id="filmTitle"></h1><p id="filmText"></p>
  <div id="filmActions"><button id="getAward" class="forward"></button><button id="filmAgain"></button></div>
 </div>
 <div id="filmTimeline" dir="ltr"></div>
</dialog>
<dialog id="diploma" aria-labelledby="awardTitle">
 <button id="exitAward" class="dismiss">×</button>
 <div class="eyeline" id="awardBrand"></div>
 <h2 id="awardTitle"></h2>
 <form id="awardForm" autocomplete="off">
  <label for="student" id="nameLabel"></label>
  <div id="nameRow"><input dir="auto" id="student" maxlength="60" autocomplete="off" spellcheck="false" required><button type="button" id="awardLang"></button></div>
  <div id="awardPreview"></div>
  <div id="awardFooter"><p id="privacy" role="status"></p><button class="gold" id="saveAward" type="submit"></button></div>
 </form>
</dialog>
