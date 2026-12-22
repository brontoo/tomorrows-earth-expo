import assert from "node:assert/strict";
import { Scene } from "three";
import { craft } from "./kayak.js";
import { dynamics } from "./simulation.js";
import { tide } from "./foam.js";
const dt = 1 / 96,
  craftRig = craft(new Scene());
let events = [],
  drips = 0,
  clears = 0;
const sim = dynamics(craftRig, {
  splash(p, strength, v, exit) {
    assert.ok(Math.abs(tide(p.x, p.z, sim.time) - p.y) < 0.001);
    assert.ok(strength > 0.3 && strength <= 1.14);
    assert.ok(v.toArray().every(Number.isFinite));
    events.push({ exit, x: p.x, at: sim.time });
  },
  ripple() {},
  droplet(p, v, r) {
    assert.ok(r > 0 && p.y >= -0.02);
    assert.ok(v.length() < 5);
    drips++;
  },
  clear() {
    clears++;
  },
  tick() {},
});
function run(seconds, drive = 0, turn = 0, hold = false) {
  for (let k = 0; k < Math.round(seconds / dt); k++) {
    sim.step(dt, drive, turn, false, 0, hold);
    if (craftRig.driveState.wet === 0)
      assert.equal(craftRig.driveState.push, 0);
    assert.ok(
      Math.abs(craftRig.boat.rotation.z) < 0.1 &&
        Math.abs(craftRig.boat.rotation.x) < 0.05,
    );
  }
}
run(1);
assert.equal(events.length, 0);
run(5, 1);
const speed = sim.speed;
assert.ok(speed > 1 && speed < 2.7);
assert.ok(Math.abs(sim.heading) < 0.25);
run(2);
assert.ok(sim.speed > 0.1 && sim.speed < speed);
const coast = sim.speed;
run(1.4, 0, 0, true);
assert.ok(sim.speed < 0.02);
const pairs = events.length / 2;
console.log({ speed, coast, pairs, drips });
assert.ok(pairs >= 5 && Number.isInteger(pairs));
assert.equal(drips, pairs * 5);
for (let i = 0; i < events.length; i += 2) {
  const a = events[i],
    b = events[i + 1];
  assert.ok(!a.exit && b.exit);
  assert.ok(b.at > a.at && b.at - a.at < 0.62);
  if (i > 0) assert.ok(a.x * events[i - 2].x < 0);
}
sim.reset();
run(3, -1);
assert.ok(sim.speed < -0.6 && sim.p.z > 3.2);
for (const direction of [-1, 1]) {
  sim.reset();
  run(1.7, 0, direction);
  assert.ok(sim.heading * direction > 0.7);
}
sim.reset();
assert.equal(clears, 5);
assert.equal(sim.speed, 0);
assert.equal(sim.heading, 0);
assert.ok(craftRig.arms.every((a) => !a.inWater && !a.drips.length));
