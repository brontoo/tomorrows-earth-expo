import assert from "node:assert/strict";
import {
  order,
  materials,
  shift,
  clock,
  inspect,
  split,
  route,
  acknowledge,
  settle,
  passed,
  recycle,
  quality,
  recover,
  operate,
  advance,
  stars,
  stamp,
  duration,
} from "./model.js";

assert.deepEqual(order, [0, 3, 2, 14, 4, 16, 12, 5, 11]);
assert.deepEqual(
  order.map(id => materials[id][0]),
  [0, 3, 2, 1, 4, 0, 1, 5, 5]
);
const expired = shift();
expired.phase = "ready";
clock(expired, duration);
assert.equal(expired.phase, "expired");
route(expired, 0);
recycle(expired);
assert.equal(expired.phase, "expired");
assert.equal(stamp(expired), 0);

for (const practice of [false, true]) {
  for (let mask = 0; mask < 512; mask++) {
    const s = shift(practice);
    const correct = order.filter((_, idx) => mask & (1 << idx));
    for (const [i, id] of order.entries()) {
      assert.equal(s.phase, "feed");
      s.phase = "ready";
      clock(s, 1);
      assert.equal(s.time, practice ? duration : duration - i - 1);
      inspect(s);
      clock(s, 120);
      assert.equal(s.phase, "scan");
      s.phase = "report";
      clock(s, 120);
      const target = materials[id][0];
      if (id === 12) {
        if (!correct.includes(id)) {
          split(s, false);
          assert.equal(s.phase, "feedback");
          acknowledge(s);
          if (practice) {
            route(s, 1);
            assert.equal(s.phase, "scan");
            s.phase = "report";
            split(s, false);
            acknowledge(s);
          }
          assert.equal(s.phase, "reject");
          settle(s);
          continue;
        }
        split(s, true);
        assert(s.cleared);
      } else s.phase = "ready";
      if (practice || !correct.includes(id)) {
        route(s, (target + 1) % 6);
        assert.equal(s.phase, "feedback");
        clock(s, 120);
        assert.equal(s.retry, practice);
        acknowledge(s);
        if (practice) {
          assert.equal(s.phase, "ready");
          if (!correct.includes(id)) {
            route(s, (target + 1) % 6);
            assert.equal(s.retry, false);
            acknowledge(s);
          }
        }
      }
      if (correct.includes(id)) route(s, target);
      if (i >= 7) {
        assert.equal(s.phase, "lift");
        assert.equal(s.bin, 5);
      } else if (!correct.includes(id)) assert.equal(s.phase, "reject");
      settle(s);
      settle(s);
    }
    assert.equal(s.phase, "summary");
    assert.deepEqual(s.sorted, correct);
    assert.equal(s.missed.length, 9 - correct.length);
    const ok =
      correct.length >= 7 && correct.includes(5) && correct.includes(11);
    assert.equal(passed(s), ok);
    assert.equal(stars(s), ok && !practice ? 1 : 0);
    assert.equal(stamp(s), 0);
    recycle(s, () => (mask % 3) / 3);
    if (!ok && !practice) {
      assert.equal(s.phase, "summary");
      continue;
    }
    if (!correct.includes(0)) {
      assert.equal(s.phase, "recover");
      assert(!recover(s, 3));
      assert(recover(s, 0));
    }
    assert.deepEqual(s.sorted, correct);
    assert.equal(s.phase, "quality");
    assert.deepEqual(
      [...s.batch].sort((a, b) => a - b),
      [0, 16, 17]
    );
    const saved = s.time;
    clock(s, 500);
    assert.equal(s.time, saved);
    for (const retry of [true, false]) {
      const copy = structuredClone(s);
      if (retry) {
        assert.equal(quality(copy, 0), false);
        assert.equal(quality(copy, 17), false);
      }
      operate(copy);
      assert.equal(copy.phase, "quality");
      assert(quality(copy, 16));
      assert.deepEqual(copy.batch, [0, 17]);
      for (let step = 0; step < 3; step++) {
        assert.equal(stamp(copy), 0);
        assert.equal(copy.step, step);
        operate(copy);
        advance(copy, 0.5);
        operate(copy);
        assert(copy.stage > 0);
        advance(copy, 5);
      }
      assert.equal(copy.phase, "won");
      assert.equal(
        stamp(copy),
        practice ? 0 : correct.length === 9 && !retry ? 3 : 2
      );
    }
  }
}
console.log(
  "Passed all 512 scoring patterns in each mode, plus timeout and quality retries."
);
