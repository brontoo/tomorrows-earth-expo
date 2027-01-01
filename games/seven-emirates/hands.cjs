// Exercise the bundled classifier with synthetic camera landmarks. No webcam or saved camera frames.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const p = await b.newPage({ viewport: { width: 1360, height: 820 } });
    p.setDefaultTimeout(8500);
    const url =
      (process.env.ATLAS_URL ||
        "http://127.0.0.1:8237/games/seven-emirates/index.html") + "?journey=1";
    const errors = [];
    p.on("pageerror", e => errors.push(e.message.slice(0, 200)));
    await p.route("**/hands-v1.js", route =>
      route.fulfill({
        contentType: "application/javascript",
        body: `
import {recognizer} from './hands-v1.js?simulation';
export function camera(send,status){
 const run=recognizer(send);
 let now=1;
 window.sample=(points,held=false)=>{
  const landmarks=points.map(([x,y])=>{
    let hand=Array.from({length:21},()=>({x:.5,y:.5}));
    hand[0].y=.65;
    hand[8]={x:1-(.11+.78*x/innerWidth),y:.11+.78*y/innerHeight};
    hand[4]={...hand[8],x:hand[8].x+(held?0:.15)};
    return hand;
  });
  run({landmarks,gestures:points.map(()=>[{categoryName:'Pointing_Up',score:.99}])},now+=120)
 };
 return {start(){status("active")},stop(){window.stopped=true}}
}`,
      })
    );
    await p.goto(url);
    await p.click("#openingHands");
    await p.waitForFunction(() => window.sample);
    const cue = () => p.locator("#handCoach").getAttribute("data-cue");
    assert.equal(await cue(), "raise");
    await p.evaluate(() => sample([[600, 435]]));
    assert.equal(await cue(), "one");
    await p.evaluate(() =>
      sample([
        [570, 435],
        [740, 435],
      ])
    );
    assert.equal(await cue(), "pinch");
    await p.evaluate(() =>
      sample(
        [
          [570, 435],
          [740, 435],
        ],
        true
      )
    );
    await p.waitForTimeout(140);
    await p.evaluate(() =>
      sample(
        [
          [570, 435],
          [740, 435],
        ],
        true
      )
    );
    assert.equal(await cue(), "pull");
    await p.evaluate(() => sample([]));
    await p.waitForTimeout(80);
    assert.equal(await cue(), "pull");
    await p.evaluate(() => {
      for (let i = 0; i < 8; i++)
        sample([
          [230, 435],
          [980, 405],
        ]);
    });
    await p.waitForSelector("#prologue.lit");
    await p.waitForSelector("#prologue", { state: "hidden" });
    await p.waitForTimeout(750);
    await p.evaluate(() => {
      sample([
        [260, 420],
        [930, 405],
      ]);
      sample([
        [50, 420],
        [1300, 405],
      ]);
    });
    assert.equal(await p.locator("#all").getAttribute("aria-pressed"), "true");
    await p.evaluate(() => {
      sample([]);
      sample([
        [500, 415],
        [800, 415],
      ]);
      sample([
        [400, 415],
        [900, 415],
      ]);
      sample([]);
    });
    assert.equal(await p.locator("#all").getAttribute("aria-pressed"), "false");
    await p.click("#all");
    await p.waitForTimeout(800);
    async function pinch(selector) {
      await p.locator(selector).evaluate(el => {
        const { x, y, width, height } = el.getBoundingClientRect(),
          point = [[x + width / 2, y + height / 2]];
        sample([]);
        sample(point);
        sample(point, true);
        sample(point, true);
        sample(point, true);
        sample([]);
      });
    }
    await pinch("#markers button:nth-child(2)");
    await p.waitForSelector("#paper[open]");
    assert.equal(await p.textContent("#paperName"), "Dubai");
    await p.waitForSelector("#paperSeal:visible");
    await p.waitForTimeout(750);
    await pinch("#paperSeal");
    await p.waitForSelector("#screen iframe", { state: "attached" });
    assert(await p.evaluate(() => window.stopped));
    await p.click("#back");
    await p.unroute("**/hands-v1.js");
    await p.route("**/*.task", r => r.abort());
    await p.route("**/dubai.mp4", r => r.abort());
    await p.reload();
    await p.click("#openingHands");
    await p.waitForFunction(() =>
      document.querySelector("#handHint").textContent.includes("unavailable")
    );
    await p.click("#skip");
    await p.click("#markers button:nth-child(2)");
    await p.waitForSelector("#paperSeal");
    assert(await p.locator("#paperFilm").isHidden());
    await p.click("#paperBack");
    await p.click("#prev");
    await p.click("#play");
    await p.click("#paperSkip");
    await p.waitForSelector("#screen iframe", { state: "attached" });
    assert.deepEqual(errors, []);
    console.log(
      "Gesture reveal, zoom, point, pinch, camera release, model failure, video fallback and skip passed"
    );
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.stack.slice(0, 600));
  process.exitCode = 1;
});
