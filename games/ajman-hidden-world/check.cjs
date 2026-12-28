const assert = require("node:assert/strict");
const source = require("node:fs").readFileSync(
  __dirname + "/../../client/public/games/ajman-hidden-world/index.html",
  "utf8"
);
const script = source.split("<script>")[1].split("</script>")[0];
new Function(script);
const { subjects, optics, readyIn, frameTarget, identify } = new Function(
  script.split("// UI")[0] +
    ";return {subjects,optics,readyIn,frameTarget,identify}"
)();
for (const w of [
  320, 375, 390, 430, 568, 640, 768, 820, 844, 1024, 1280, 1440, 1920,
]) {
  for (const h of [192, 210, 290, 400, 530, 660, 720, 820, 900, 1080]) {
    assert.equal(readyIn(optics(w, h, 1, 0.5, 0.5)), -1);
    subjects.forEach((t, i) => {
      const aim = optics(w, h, 1, t.x, t.y);
      const x = t.x * aim.W + aim.left,
        y = t.y * aim.H + aim.top;
      assert(x >= 0 && y >= 0 && x <= w && y <= h);
      assert.equal(identify((x - aim.left) / aim.W, (y - aim.top) / aim.H), i);
      const v = frameTarget(w, h, i);
      assert(v.z <= 4 && v.z >= 1);
      assert.equal(readyIn(v), i);
      assert(t.answers[t.correct].length === 2);
    });
  }
}
console.log("Camera geometry passed at 130 viewport sizes.");

const { poseAt } = new Function(
  script.split("// UI")[0] + ";return {poseAt}"
)();
const initial = poseAt(0);
const peaks = { ...initial },
  lowest = { ...initial };
for (let n = 0; n <= 3600; n++) {
  const pose = poseAt(n / 60);
  for (const [key, value] of Object.entries(pose)) {
    assert(Number.isFinite(value));
    peaks[key] = Math.max(peaks[key], value);
    lowest[key] = Math.min(lowest[key], value);
  }
}
for (const name of [
  "bill",
  "fox",
  "tail",
  "neck",
  "tongue",
  "foxBlink",
  "wingBlink",
  "lizBlink",
]) {
  assert(peaks[name] - lowest[name] > 0.1, "missing motion in " + name);
}
console.log("Animal motion passed over 60 simulated seconds.");
const meadowModel = new Function(
  require("node:fs")
    .readFileSync(
      __dirname + "/../../client/public/games/ajman-hidden-world/meadow.js",
      "utf8"
    )
    .split("const meadow =")[0] + ";return meadowModel"
)();
const results = [];
for (let m = 0; m < 32; m++) {
  const r = meadowModel(m);
  if (r.plots.filter(Boolean).length !== 3) continue;
  assert.equal(r.seedlings, 3 + r.links * 2);
  results.push(r.seedlings);
}
assert.deepEqual(results.sort(), [3, 5, 5, 5, 5, 5, 5, 7, 7, 7]);
console.log("All ten clearing patterns passed.");
const { model, dawn } = new Function(
  require("node:fs")
    .readFileSync(
      __dirname + "/../../client/public/games/ajman-hidden-world/mountain.js",
      "utf8"
    )
    .split("const mountainArt")[0] + ";return sunLab"
)();
const morning = model(dawn, 0, 9).readings;
assert(morning.slice(1).every(t => t > morning[0]));
function layouts(parts) {
  return parts.length
    ? parts.flatMap(k =>
        layouts(parts.filter(p => p !== k)).map(rest => [k, ...rest])
      )
    : [[]];
}
const outcomes = [];
for (const plan of layouts([-1, 0, 1, 2])) {
  for (const angle of [0, Math.PI / 2]) {
    const trial = model(plan, angle);
    assert.equal(trial.pass, plan[3] === -1 && plan[1] === 2 && angle === 0);
    outcomes.push(trial);
  }
}
assert.equal(outcomes.length, 48);
assert.equal(outcomes.filter(t => t.pass).length, 2);
const gapTrial = model([0, 2, 1, -1], Math.PI / 2);
assert(gapTrial.readings.slice(0, 3).every(v => v <= 35));
assert.equal(gapTrial.gaps.length, 2);
console.log("All 48 shelter layouts and both hot gaps passed.");
const lighting = new Function(
  require("node:fs")
    .readFileSync(
      __dirname + "/../../client/public/games/ajman-hidden-world/moonlight.js",
      "utf8"
    )
    .split("const moonlight")[0] + ";return nightModel"
)();
let options = 0,
  valid = 0;
const speciesCounts = new Set();
for (let aim = 0; aim <= 100; aim += 5)
  for (let hood of [0, 1]) {
    let prev = { path: -1, spill: -1, visitors: 3 };
    for (let power = 0; power <= 100; power += 5) {
      const study = lighting.measure({ aim, hood, power });
      const { at, pass, path, spill, visitors } = study;
      assert(
        path >= prev.path && spill >= prev.spill && visitors <= prev.visitors
      );
      assert.equal(
        pass,
        lighting.stones.every(x => Math.round(at(x)) >= 30) &&
          lighting.flowers.every(x => Math.round(at(x)) <= 12)
      );
      if (pass) {
        valid++;
        assert.equal(visitors, 3);
        assert.equal(hood, 1);
      }
      speciesCounts.add(visitors);
      prev = study;
      options++;
    }
  }
assert.equal(options, 882);
assert.equal(valid, 21);
assert.equal(speciesCounts.size, 4);
assert.equal(lighting.measure(lighting.initial).visitors, 0);
assert.equal(lighting.measure({ ...lighting.initial, power: 0 }).pass, false);
console.log(
  "All " +
    options +
    " lighting choices passed, including " +
    valid +
    " successful designs."
);
