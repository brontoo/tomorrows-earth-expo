const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const controls = [
  { width: 1280, height: 900, name: "desktop-perfect", hold: true },
  {
    width: 390,
    height: 844,
    name: "arabic-practice",
    ar: true,
    practice: true,
    retry: true,
    qualityMiss: true,
  },
  {
    width: 320,
    height: 568,
    name: "narrow-recovery",
    miss: [0, 2],
    qualityMiss: true,
  },
  {
    width: 844,
    height: 390,
    name: "landscape-hazard",
    unsafe: true,
    demo: true,
  },
  {
    width: 568,
    height: 320,
    name: "short-landscape",
    ar: true,
    miss: [0, 2, 3],
    demo: true,
  },
  {
    width: 768,
    height: 1024,
    name: "tablet-timeout",
    timeout: true,
    demo: true,
  },
  { width: 390, height: 844, name: "mobile-realtime", realtime: true },
];
async function run(browser, opt) {
  opt.realtime = true; opt.hold = false;
  const m = await import("./model.js");
  const { stations } = await import("./workshop.js");
  const touch = opt.width < 1000,
    errors = [];
  const p = await browser.newPage({
    viewport: { width: opt.width, height: opt.height },
    hasTouch: touch,
    isMobile: false,
  });
  try {
    p.on("pageerror", e => {
      errors.push(e.message);
      console.error(opt.name, e.stack);
    });
    p.setDefaultTimeout(10000);
    if (!opt.realtime)
      await p.addInitScript(() => {
        let cb,
          now = 100;
        window.requestAnimationFrame = f => (cb = f);
        window.advanceTest = n => {
          for (let i = 0; i < Math.ceil(n * 10); i++) cb((now += 100));
        };
      });
    const tick = n =>
      opt.realtime
        ? p.waitForTimeout(n * 1000)
        : p.evaluate(n => window.advanceTest(n), n);
    const url =
      process.env.GAME_URL ||
      pathToFileURL(path.resolve(__dirname,"dist/index.html")).href;
    await p.goto(url);
    const fr = p;
    const el = sel => fr.locator(sel);
    await el("#practice:enabled").waitFor();
    const tap = async sel => {const loc=el(sel);if(touch){await loc.scrollIntoViewIfNeeded();await p.waitForTimeout(150);await loc.tap();}else await loc.click();};
    const action = i => `.actions button:nth-child(${i + 1})`;
    const bin = i => `.bin[data-bin="${i}"]`;
    const shoot = async name => {
      if (process.env.SHOTS)
        await p.screenshot({
          path: `${process.env.SHOTS}/${opt.name}-${name}.jpg`,
          quality: 88,
        });
    };
    const center = async sel => {
      const b = await el(sel).boundingBox();
      assert(b, sel);
      const x = b.x + b.width / 2,
        y = b.y + b.height / 2;
      assert(
        await el(sel).evaluate(
          (e, xy) => e.contains(document.elementFromPoint(...xy)),
          [x, y]
        ),
        `${sel} blocked at ${x},${y}`
      );
      return [x, y];
    };
    const keySort = async i =>
      i === m.rejectTray
        ? tap("#rejectTray")
        : touch
          ? tap(bin(i))
          : p.keyboard.press(String(i + 1));
    await tick(1.8); if (opt.ar) { await tap("#lang"); await el("html[dir=rtl]").waitFor({state:"attached"}); }
    assert.equal(await el("html").getAttribute("dir"), opt.ar ? "rtl" : "ltr");
    await fr.evaluate(() => document.fonts.ready);
    await shoot("intro");
    await el(opt.practice ? "#practice" : "#start").scrollIntoViewIfNeeded(); await tick(.7);
    await tap(opt.practice ? "#practice" : "#start");
    await tick(1.1);
    await el("#grab:enabled").waitFor(); await el(bin(5)).scrollIntoViewIfNeeded();
    await shoot("line");
    assert(
      (await el("#app").evaluate(e => e.scrollWidth - e.clientWidth)) < 2,
      "horizontal game overflow"
    );
    await tap("#pause");
    const t = await el("#clock strong").innerText();
    await tick(opt.realtime ? 0.5 : 18);
    assert.equal(await el("#clock strong").innerText(), t);
    await tap(action(0));
    await tap("#speed");
    const cdp =
      touch && !opt.realtime ? await p.context().newCDPSession(p) : null;
    const finger = (type, xy) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: xy ? [{ x: xy[0], y: xy[1] }] : [],
      });
    const drag = async (from, to) => {
      const src = await center(from),
        dst = await center(to);
      if (touch) {
        await finger("touchStart", src);
        await finger("touchMove", dst);
        await tick(0.1);
        await finger("touchEnd");
      } else {
        await p.mouse.move(...src);
        await p.mouse.down();
        await p.mouse.move(...dst, { steps: 5 });
        await tick(0.1);
        await p.mouse.up();
      }
    };
    if (opt.timeout) await tick(m.duration + 1);
    else
      for (let i = 0; i < m.total; i++) {
        const label = await el("#now").innerText();
        const id = m.materials.findIndex(
          (x, j) => j !== 0 && label.includes(x[1 + Number(!!opt.ar)])
        );
        const obj =
          id === -1 && label.includes(m.materials[0][1 + Number(!!opt.ar)])
            ? 0
            : id;
        assert(obj >= 0, label);
        const b = m.materials[obj][0];
        if (i === 0 || m.checks[obj]) {
          await tap("#scan");
          await tick(1.0);
          const t = await el("#clock strong").innerText();
          await tick(opt.realtime ? 0.5 : 8);
          assert.equal(await el("#clock strong").innerText(), t);
          if (obj === 12) await shoot("pizza");
          if (opt.unsafe && obj === 11) {
            await tap(action(1 - m.answers[obj]));
            assert.match(await el(".kicker").innerText(), /Route blocked/i);
            await shoot("unsafe");
            await tap(action(0));
            await tick(0.6);
            continue;
          }
          await tap(action(m.answers[obj] ?? 0));
        }
        if (opt.miss?.includes(obj) || (opt.retry && i === 1)) {
          await keySort(b === 0 ? 1 : 0);
          await tick(0.55);
          await el("dialog[open]").waitFor();
          await shoot("miss");
          await tap(action(0));
          if (!(opt.retry && i === 1)) {
            await tick(0.6);
            continue;
          }
        }
        if (i === 0 && !opt.realtime) await drag("#grab", bin(0));
        else await keySort(b);
        if (opt.realtime && i !== m.total - 1)
          await el("#grab:enabled").waitFor();
        else await tick(1.6);
      }
    await el("dialog[open]").waitFor();
    const stageOne = await el("#inside").innerText();
    await shoot("score");
    if (!opt.ar)
      assert.match(
        stageOne,
        opt.timeout
          ? /Time's up/
          : opt.unsafe || opt.demo
            ? /Sorting target not met/
            : /You passed sorting/
      );
    if (opt.unsafe)
      assert.match(stageOne, /8\/9[\s\S]*Broken phone: not isolated/);
    if (opt.practice) assert.match(stageOne, /٩\/٩/);
    await tap(action(opt.demo ? 1 : 0));
    const modal = sel => `#panel ${sel}`;
    await el(modal(".lab-tile-0")).waitFor();
    await shoot("workshop");
    await tap(modal(".lab-route"));
    assert.equal(await el(".lab-special [data-sprite]").count(), 2);
    await shoot("specialists");
    await tap(action(0));
    const sel = d => `#rich-workshops > div:not([hidden]) ${d}`;
    const active = d=>el(sel(d));
    const aTap = d=>tap(sel(d));
    const main=()=>aTap('.pet-primary:visible:not(.pet-hold)');
    const meter=()=>active('progress:visible');
    const progress=async()=>+(await meter().getAttribute('value'));
    const waitProgress=n=>active(`progress[value="${n}"]`).waitFor();
    const running=val=>active(`.pet-scene[data-running="${val}"]`).waitFor();
    const shot=async name=>{if(!process.env.SHOTS)return;const v=active('.pet-play');await v.scrollIntoViewIfNeeded();await v.screenshot({path:`${process.env.SHOTS}/${opt.name}-${name}.jpg`,type:'jpeg',quality:93});};
    async function hold(cancel=false){
      const btn=active('.pet-hold:visible');await btn.scrollIntoViewIfNeeded();const b=await btn.boundingBox(),x=Math.round(b.x+b.width/2),y=Math.round(b.y+b.height/2);
      const c=touch?await p.context().newCDPSession(p):null;
      if(c)await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});else{await p.mouse.move(x,y);await p.mouse.down();}
      await running(true);await tick(.52);assert((await progress())>6);
      if(c){await c.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});await c.detach();}else await p.mouse.up();
      await running(false);await tick(.1);const cmp=await progress();assert(cmp>6&&cmp<70);await tick(.2);assert.equal(await progress(),cmp);
      return cmp;
    }
    const auto=()=>aTap('.pet-actions .pet-minor:visible');
    async function setSlider(css){
      const loc=active(css);await loc.scrollIntoViewIfNeeded();
      if(touch){const b=await loc.boundingBox();await p.touchscreen.tap(b.x+b.width*.55,b.y+b.height*.5);}else {await loc.press('Home');for(let k=0;k<5;k++)await loc.press('PageUp');}
      assert(+await loc.inputValue()>43&&+await loc.inputValue()<68);
    }
    for (const id of [3,0,4,1,2]) {
      const st=stations[id];await tap(modal(`.lab-tile-${id}`));await active('.pet-shell').waitFor();await active('.pet-backdrop').evaluate(e=>e.decode());
      const source=await active('.pet-console-label').innerText();
      if(opt.miss?.includes(st.input)) assert.match(source,opt.ar?/عينة تدريبية/:/Practice sample/i);
      if(id===1&&!opt.miss) assert.match(source,opt.ar?/من جولة الفرز/:/From your sorting round/i);
      assert((await active('.pet-shell').evaluate(e=>e.scrollWidth-e.clientWidth))<2);
      await shot(`station-${id}`);
      if(id===0){
       await main();await active('.pet-id').waitFor();await main();await active('.pet-cap').waitFor({state:'detached'});await main();await active('.pet-shell[data-step="1"]').waitFor();
       await main();await main();await active('.pet-material-1').waitFor();await main();await active('.pet-shell[data-step="2"]').waitFor();
       await auto();await waitProgress(100);await main();await active('.pet-feedback').waitFor();await main();await active('.pet-shell[data-step="3"]').waitFor();
       await setSlider('#pet-dial');await auto();await active('.pet-material-2').waitFor();await main();await active('.pet-shell[data-step="4"]').waitFor();
       const q=await hold(touch);assert(q>0);await auto();await waitProgress(100);await main();
      }else{
       for(let j=0;j<3;j++){
         await active(`.pet-shell[data-step="${j}"]`).waitFor();
         if(id===2&&j===1){assert(await active('.pet-hold:visible').isDisabled());await setSlider('.ww-gap');}
         if(j===0){
           const q=await hold(touch);
           if(id===3){await aTap('.pet-lang');await el(modal(`.lab-tile-${id}`)).waitFor();await tap(modal(`.lab-tile-${id}`));assert.equal(await progress(),q);}
           await shot(`paused-${id}`);
         }
         await auto();
         if(j===1&&id===2){await tick(.35);await auto();await running(false);const paused=await progress();assert(paused>0);await tick(.25);assert.equal(await progress(),paused);await auto();}
         await waitProgress(100);
         assert.equal(await active(".ww-before").evaluate(e=>+getComputedStyle(e).opacity),0);assert.equal(await active(".ww-after").evaluate(e=>+getComputedStyle(e).opacity),1);
         if(j===1)await shot(`process-${id}`);
         await main();
       }
      }
      await active('.pet-shell[data-done="true"]').waitFor();await active('.pet-backdrop').evaluate(e=>e.decode()); await tick(.62);await shot(`product-${id}`);
      await aTap('.pet-minor:visible');await active('.pet-scene[data-zoom="true"]').waitFor();
      await aTap('.pet-primary:visible');await el(modal(`.lab-tile-${id} .lab-map-done`)).waitFor();
    }
    await shoot("complete-map");
    await tap(".lab-results");
    const expected =
      opt.practice || opt.demo
        ? null
        : opt.miss
          ? "★★☆"
          : "★★★";
    await el("dialog[open]").waitFor();
    assert.equal(await el(".lab-gallery img").count(),5);
    assert.equal(
      (await el(".medal").count()) ? await el(".medal").innerText() : null,
      expected
    );
    for (const st of stations)
      assert(
        (await el("#inside").innerText()).includes(st.product[Number(!!opt.ar)])
      );
    if (opt.miss?.length === 2)
      assert.match(await el("#inside").innerText(), /7\/9/);
    const getSaved = () => fr.evaluate(key => {try {return localStorage.getItem(key)} catch {return null}},m.stampKey);
    const saved = await getSaved();

    await shoot("finish");
    await tap(action(0));
    await tick(1.1);
    assert.equal(await el("#score").innerText(), opt.ar ? "٠/٩" : "0/9");
    assert(await el("#grab").isEnabled());
    assert.equal(
      await getSaved(),
      saved
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      opt.name,
      stageOne.split("\n").filter(Boolean).slice(0, 4).join(" / ")
    );
  } catch(e){if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${opt.name}-failure.jpg`,quality:90});throw e;} finally {
    await p.close();
  }
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const picked=process.env.CASE?controls.filter(o=>o.name===process.env.CASE):controls.slice(0,3);
    const checks=await Promise.allSettled(picked.map(o=>run(b,o)));
    checks.forEach((v,i)=>{if(v.status==='rejected'){console.error(picked[i].name,v.reason);process.exitCode=1;}});
  }finally{await b.close()}
})();
