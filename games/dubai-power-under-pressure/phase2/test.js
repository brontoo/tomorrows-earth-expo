import assert from "node:assert/strict";
import { lobbyRoute, stairRoute, roomRoute, poseAt, evolve } from "./motion.js";
function same(a, b) {
  for (const c of ["x", "y", "z", "yaw"])
    assert.ok(Math.abs(a[c] - b[c]) < 1e-6, c + " discontinuity");
}
for (const route of [lobbyRoute, stairRoute, roomRoute]) {
  const r = route();
  let previous;
  for (let i = 0; i < r.length - 1; i++) {
    const initial = poseAt(r, i, 0),
      support = i % 2 === 0 ? 1 : 0;
    if (previous) {
      same(previous.body, initial.body);
      previous.feet.forEach((p, j) => same(p, initial.feet[j]));
      assert.equal(Math.abs(initial.swing - previous.swing), 0);
    }
    for (let n = 0; n <= 50; n++) {
      const { body: b, feet } = poseAt(r, i, n / 50);
      same(feet[support], initial.feet[support]);
      feet.forEach((f, j) => {
        const s = j === 0 ? -1 : 1;
        const leg = Math.hypot(
          f.x - b.x - 0.073 * s * Math.cos(b.yaw),
          f.z - b.z + 0.073 * s * Math.sin(b.yaw),
          f.y + 0.081 - b.y
        );
        assert(leg < 0.713 && leg > 0.38, "leg extension " + leg);
      });
    }
    previous = poseAt(r, i, 1);
  }
  assert.equal(Math.abs(previous.swing), 0);
}
const stairs = stairRoute().filter(p => p.y > 0);
assert.equal(stairs.filter((p, i) => !i || p.y > stairs[i - 1].y).length, 20);
const run = (set, shade) => {
  const s = { air: 21, power: 2.6, set, shade };
  for (let j = 0; j < 210; j++) evolve(s, 1 / 30);
  return s;
};
const before = run(18, 0),
  warm = run(24, 0),
  after = run(24, 1);
assert(after.power < before.power && after.air > before.air && after.air < 24);
assert(after.air < warm.air);
console.log(
  "Passed foot contacts, route continuity, joint reach, 20 stairs and cooling response."
);
