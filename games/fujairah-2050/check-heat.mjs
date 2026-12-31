import assert from "node:assert/strict";
import { evaluate } from "./resources.js";
import { forecast, capacity } from "./heat.js";
let count = 0,
  solved = 0;
for (const sites of [
  [1, 3, 4],
  [1, 4, 3],
])
  for (let i = 0; i < 27; i++) {
    const designs = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
    const city = evaluate(sites, designs);
    let fits = false,
      spare = false;
    for (let mask = 0; mask < 8; mask++) {
      const moves = [1, 2, 4].map(flag => !!(mask & flag));
      const result = forecast(sites, designs, moves);
      assert.equal(
        result.success,
        city.success && mask !== 7 && result.demand.every(v => v <= capacity)
      );
      assert.equal(result.demand[0], city.totals[1] - 10 + (moves[2] ? 8 : 0));
      assert(!result.success || mask > 0);
      if (result.success) fits = true;
      if (result.success && result.peak < capacity) spare = true;
      count++;
    }
    assert.equal(fits, city.success);
    assert.equal(spare, city.success);
    if (fits) solved++;
  }
assert.equal(solved, 12);
console.log(
  count,
  "scenarios checked.",
  solved,
  "balanced cities need action and can finish in two moves or fewer."
);
