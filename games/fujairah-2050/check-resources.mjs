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
