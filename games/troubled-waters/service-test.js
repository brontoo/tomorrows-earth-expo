import assert from "node:assert/strict";
import { expedition } from "./fieldwork.js";
import { servicePose, pointOnTool } from "./solar.js";
function near(a, b) {
  assert.ok(Math.abs(a - b) < 1e-6, a + " differs from " + b);
}
for (let n = 0; n <= 4; n++) {
  for (let i = 0; i <= 240; i++) {
    const t = i / 120,
      turn = n === 2 ? Math.max(0, t - 1) : +(n > 2);
    const sample = servicePose(n, Math.min(t, 1), turn, t * 5);
    for (const { hand, shoulder, elbow } of sample.arms) {
      near(shoulder.distanceTo(elbow), 0.216);
      near(hand.distanceTo(elbow), 0.259);
    }
    if (n === 2 && t >= 1)
      near(sample.arms[0].hand.distanceTo(pointOnTool(turn, 0.282)), 0);
    if (n > 0 && n < 4 && t >= 1) near(sample.power, 0);
  }
}
for (const reduced of [true, false]) {
  const field = expedition();
  field.select(1);
  field.advance();
  assert.equal(field.select(0), false);
  assert.ok(field.select(1));
  assert.equal(field.select(0), false);
  field.tick(1.2, reduced);
  assert.equal(field.select(1), false);
  assert.ok(field.select(0));
  field.tick(1.4, reduced);
  assert.ok(field.turning);
  assert.equal(field.select(2), false);
  field.wind(0.55);
  field.tick(0.65, reduced);
  field.wind(0.1);
  field.tick(0.6, reduced);
  near(field.turn, 0.55);
  assert.equal(field.select(1), false);
  field.wind(2);
  field.tick(0.6, reduced);
  near(field.turn, 1);
  assert.equal(field.select(1), false);
  field.tick(1, reduced);
  assert.ok(field.select(1));
  assert.equal(field.complete, false);
  field.advance();
  assert.equal(field.step, 1);
  field.tick(2.6, reduced);
  assert.ok(field.testing);
  assert.ok(!field.complete);
  field.verify();
  assert.ok(field.complete);
  field.advance();
  assert.equal(field.step, 2);
  field.reset();
  near(field.requested, 0);
  near(field.turn, 0);
}
console.log(
  "Solar repair passed 1,205 poses, both wrists, interlocks, reduced motion and replay.",
);
