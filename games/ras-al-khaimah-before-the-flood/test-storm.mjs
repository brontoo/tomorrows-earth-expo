import assert from "node:assert/strict";
import {
  route,
  limit,
  pulses,
  read,
  capacity,
  original,
  inundated,
  sites,
} from "./storm.js";
assert.equal(original.peak, 10);
assert.equal(original.stored, 0);
const passes = [];
for (let mark = 0; mark <= 10; mark++) {
  const scenario = route(mark);
  let total = 0,
    release = 0;
  for (const [i, w] of scenario.waves.entries()) {
    total += pulses[i];
    release += w.out;
    assert.equal(total, w.stored + release);
    assert(w.stored <= capacity && w.out >= 0 && w.diverted >= 0);
    assert.equal(w.input, w.out + w.diverted);
    assert.equal(read(scenario, i + 1, "stored"), w.stored);
  }
  assert.equal(read(scenario, scenario.peakAt, "out"), scenario.peak);
  assert.equal(read(scenario, 12, "stored"), scenario.stored);
  let last = 0;
  for (let i = 0; i <= 1200; i++) {
    const t = i / 100;
    const stored = read(scenario, t, "stored");
    assert(stored >= last && stored <= capacity);
    assert(
      Math.abs(
        read(scenario, t, "out") +
          read(scenario, t, "diverted") -
          read(scenario, t, "input")
      ) < 1e-6
    );
    last = stored;
  }
  for (let i = 0; i < sites.length; i++) {
    if (!inundated(i, scenario.peak) && scenario.peak <= limit)
      passes.push([mark, i]);
  }
}
assert.deepEqual(passes, [
  [5, 1],
  [6, 1],
]);
console.log(
  "PASS 33 campsite and storage settings, water balance and peak flow"
);
