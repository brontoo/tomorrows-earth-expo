import assert from "node:assert/strict";
import { evaluate, hint } from "./resources.js";
const limits = [100, 60, 40, 25];
let valid = 0,
  checked = 0;
for (const slots of [
  [1, 3, 4],
  [1, 4, 3],
]) {
  const results = [];
  for (let n = 0; n < 27; n++) {
    const options = [n % 3, Math.floor(n / 3) % 3, Math.floor(n / 9)];
    const r = evaluate(slots, options);
    assert.equal(
      r.success,
      r.totals.every((v, i) => v <= limits[i])
    );
    valid += Number(r.success);
    checked++;
    results.push(r.success);
    for (let step = 0; step <= 3; step++) {
      const proposal = hint(slots, options);
      if (!proposal) {
        assert(evaluate(slots, options).success);
        break;
      }
      assert(step < 3);
      options[proposal[0]] = proposal[1];
    }
  }
  assert(results.includes(true) && results.includes(false));
}
assert.deepEqual(evaluate([1, 3, 4], [0, 0, 0]).totals, [80, 69, 45, 27]);
assert.deepEqual(evaluate([1, 4, 3], [0, 0, 0]).totals, [80, 69, 45, 31]);
assert.deepEqual(evaluate([1, 3, 4], [1, 1, 1]).over, [3, 0, 3, 0]);
assert.equal(evaluate([1, 3, -1], [0, 2, 1]).success, false);
assert.equal(evaluate([1, 4, 3], [0, 2, 1]).success, true);
assert.equal(evaluate([1, 3, 4], [2, 1, 1]).success, true);
assert.deepEqual(evaluate([-1, -1, -1], [2, 1, 1]).totals, [0, 0, 0, 0]);
console.log(
  checked,
  "plans tested,",
  valid,
  "pass. All over-limit plans are solvable in at most three hints."
);

import { compare, deal, routes } from "./resources.js";
let previous = [];
for (let i = 0; i < 50; i++) {
  const orders = deal(previous, () => i / 50);
  assert.equal(new Set(orders.map(a => a.join())).size, 3);
  orders.forEach((o, j) => {
    assert.deepEqual(o.slice().sort(), [0, 1, 2]);
    assert.notDeepEqual(o, previous[j]);
  });
  previous = orders;
}
assert.equal(routes([-1, -1, -1], [0, 0, 0]), valid);
assert.deepEqual(
  compare([1, -1, -1], [0, 0, 0], 0).map(o => o.paths),
  [2, 5, 5]
);
assert.equal(compare([1, -1, -1], [0, 0, 0], 0)[2].reason, "tie");
assert.equal(compare([1, 3, 4], [1, 2, 0], 2)[0].reason, "cost");
for (const layout of [
  [1, 3, 4],
  [1, 4, 3],
]) {
  for (let mask = 1; mask < 8; mask++) {
    const slots = layout.map((v, j) => (mask & (1 << j) ? v : -1));
    for (let n = 0; n < 27; n++) {
      const v = [n % 3, Math.floor(n / 3) % 3, Math.floor(n / 9)];
      for (let i = 0; i < 3; i++) {
        if (slots[i] < 0) continue;
        const alternatives = compare(slots, v, i);
        const max = Math.max(...alternatives.map(a => a.paths));
        assert.equal(
          alternatives.filter(a => a.reason).length,
          max > 0 ? 1 : 0
        );
        for (const a of alternatives) {
          if (a.reason) {
            assert.equal(a.paths, max);
            assert(a.result.ok);
            assert(
              !alternatives.some(
                b => b.paths === max && b.result.totals[0] < a.result.totals[0]
              )
            );
          }
          if (mask === 7) assert.equal(a.paths, Number(a.result.success));
        }
      }
    }
  }
}
console.log(
  "PASS shuffled orders, legal completions and best fit across both layouts and all partial plans"
);
