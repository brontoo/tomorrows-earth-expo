import assert from "node:assert/strict";
import * as T from "three";
import { craft } from "./kayak.js";
import { V } from "./world.js";
const fx = { splash() {}, ripple() {}, tick() {} };
// Sample a start, a steady power phase and a coast in each control mode.
// Dimensions and clearance estimates are in metres, in the boat frame.
const rig = craft(new T.Scene());
let clearance = 1,
  reachError = 0,
  samples = 0;
for (const [drive, steer] of [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 0.8],
  [-1, -0.75],
]) {
  for (let i = 0; i < 432; i++) {
    const active = i >= 15 && i < 348;
    rig.pose(samples / 96, 1 / 96, active ? drive : 0, active ? steer : 0, fx);
    const shaftInverse = rig.paddle.quaternion.clone().invert();
    const clearanceAt = (point, radius) => {
      const q = point.sub(rig.paddle.position).applyQuaternion(shaftInverse);
      return Math.hypot(q.y, q.z) - radius - 0.014;
    };
    for (const { s, a, b, hand, elbow } of rig.arms) {
      reachError = Math.max(
        reachError,
        Math.abs(a.scale.y - 0.216),
        Math.abs(b.scale.y - 0.259),
      );
      const grip = hand
        .clone()
        .sub(rig.paddle.position)
        .applyQuaternion(shaftInverse);
      assert(grip.distanceTo(V(s * 0.307, 0, 0)) < 0.00001);
      assert(elbow.toArray().every(Number.isFinite));
      for (let j = 0; j <= 12; j++) {
        const t = j / 12;
        const knee = V(s * 0.113, 0.455, -0.324),
          hip = V(s * 0.068, 0.36, 0.044),
          foot = V(s * 0.089, 0.339, -0.678);
        clearance = Math.min(
          clearance,
          clearanceAt(hip.lerp(knee, t), 0.075 - 0.02 * t),
          clearanceAt(knee.lerp(foot, t), 0.055 - 0.02 * t),
        );
      }
    }
    samples++;
  }
}
console.log({ samples, clearance, reachError });
assert(reachError < 0.0001, "Elbows outside their rigged reach");
assert(clearance > 0.004, "Shaft too close to estimated knee or shin envelope");
