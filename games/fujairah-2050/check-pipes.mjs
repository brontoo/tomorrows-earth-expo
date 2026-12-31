import assert from "node:assert/strict";
import { evaluate } from "./resources.js";
import { incident, twist, trace } from "./pipes.js";
let seed = 4862;
const random = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
let tests = 0;
const types = new Set();
for (const sites of [
  [1, 3, 4],
  [1, 4, 3],
])
  for (let i = 0; i < 27; i++) {
    const designs = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
    if (!evaluate(sites, designs).success) continue;
    let previous = -1;
    for (let j = 0; j < 100; j++) {
      const item = incident(sites, designs, previous, random);
      assert.notEqual(item.branch, previous);
      previous = item.branch;
      types.add(item.route.join());
      assert.equal(item.live.filter((v, k) => v !== item.normal[k]).length, 1);
      assert.equal(
        item.live.reduce((a, b) => a + b),
        item.total + item.loss
      );
      assert(item.total + item.loss > 40);
      assert(!trace(item).complete);
      for (const cell of item.route) {
        let turns = 0;
        while (item.tiles[cell] !== item.solution[cell]) {
          assert(++turns <= 3);
          item.tiles[cell] = twist(item.tiles[cell]);
        }
      }
      assert(trace(item).complete);
      assert.deepEqual(trace(item).fed, item.route);
      for (const cell of item.route) {
        item.tiles[cell] = twist(item.solution[cell]);
        assert(!trace(item).complete);
        item.tiles[cell] = item.solution[cell];
      }
      tests++;
    }
  }
assert.equal(types.size, 4);
assert.equal(tests, 1200);
console.log(
  "PASS",
  tests,
  "repair cases across both layouts, every passing design, all four routes and broken connections"
);
