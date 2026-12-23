import assert from "node:assert/strict";
import {
  lobbyRoute,
  stairRoute,
  roomRoute,
  route as makeRoute,
  turnAtPanel,
  poseAt,
  evolve,
} from "./motion.js";
function same(a, b) {
  for (const c of ["x", "y", "z", "yaw"])
    assert.ok(Math.abs(a[c] - b[c]) < 1e-6, c + " discontinuity");
}
const studioWalk = () =>
  makeRoute(
    { x: -5.33, y: 0, z: 1.87, yaw: 0 },
    { x: -0.33, y: 0, z: 1.87, yaw: 0 }
  );
for (const route of [
  lobbyRoute,
  stairRoute,
  roomRoute,
  turnAtPanel,
  studioWalk,
]) {
  const r = route();
  let previous;
  for (let i = 0; i < r.length - 1; i++) {
    const initial = poseAt(r, i, 0),
      support = (r[0].firstSide ?? -1) === -1 ? 1 - (i % 2) : i % 2;
    if (previous) {
      // Every recorded signal, including both arms, must agree across
      // adjacent steps even at the first and last treads.
      const channels = p =>
        Object.values(p.recorded).flatMap(v =>
          Array.isArray(v) ? v.flatMap(arm => Object.values(arm)) : [v]
        );
      const before = channels(previous);
      channels(initial).forEach((v, j) =>
        assert(Math.abs(v - before[j]) < 1e-7, "capture seam")
      );
      same(previous.body, initial.body);
      same(previous.cameraCentre, initial.cameraCentre);
      for (const key of ["turn", "passing", "activity", "lean"]) {
        assert(
          Math.abs(initial[key] - previous[key]) < 1e-6,
          key + " discontinuity"
        );
      }
      previous.feet.forEach((p, j) => same(p, initial.feet[j]));
      assert(Math.abs(initial.swing - previous.swing) < 1e-9);
    }
    let last = initial.body;
    for (let n = 0; n <= 100; n++) {
      const { body: b, feet, hipYaw, hipRoll } = poseAt(r, i, n / 100);
      const dt = r[i + 1].duration / 100;
      assert(Math.abs(b.y - last.y) / dt < 0.7, "abrupt vertical movement");
      assert(Math.abs(b.yaw - last.yaw) / dt < 3, "abrupt pivot");
      last = b;
      assert(
        Math.hypot(feet[0].x - feet[1].x, feet[0].z - feet[1].z) > 0.13,
        "ankles crossed"
      );
      same(feet[support], initial.feet[support]);
      feet.forEach((f, j) => {
        const s = j === 0 ? -1 : 1;
        if (route === stairRoute && f.z < -0.66) {
          // Sample the sole after applying its actual pitch and toe-out.
          const pitch = f.pitch ?? 0;
          for (const [x, z] of [
            [0, -0.172],
            [0.036, -0.147],
            [-0.036, -0.147],
            [0, -0.06],
            [0, 0.055],
          ]) {
            const depth = z * Math.cos(pitch) - 0.081 * Math.sin(pitch);
            const heel =
              f.z + depth * Math.cos(0.063) + s * x * Math.sin(0.063);
            const y = f.y + 0.081 * (1 - Math.cos(pitch)) - z * Math.sin(pitch);
            const level = Math.max(
              0,
              Math.min(20, 1 + Math.floor((-1.17 - heel) / 0.3))
            );
            assert(
              y + 0.0001 >= level * 0.17,
              "shoe intersected tread " +
                level +
                " at frame " +
                n +
                " of step " +
                i
            );
          }
        }
        // Also test the animated hip socket after the pelvis has rolled
        // toward the supporting leg and turned with the leading knee.
        const width = 0.073 * s * Math.cos(hipRoll);
        const reach = Math.hypot(
          f.x - b.x - width * Math.cos(b.yaw + hipYaw),
          f.z - b.z + width * Math.sin(b.yaw + hipYaw),
          f.y + 0.081 - b.y - 0.073 * s * Math.sin(hipRoll)
        );
        assert(reach < 0.713 && reach > 0.38, "rotated hip reach " + reach);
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
  assert(Math.abs(previous.swing) < 1e-9);
}
// No stationary pivot on the way to the stairs. The body keeps moving
// through the bend, with the gaze leading the new heading.
const approach = stairRoute();
let cornerSamples = 0;
for (let i = 1; i < approach.length - 1; i++) {
  const { cameraCentre: a, turn } = poseAt(approach, i, 0);
  const { cameraCentre: b } = poseAt(approach, i, 1);
  if (a.z > 0.1 && a.x > 1 && b.yaw > a.yaw) {
    assert(Math.hypot(b.x - a.x, b.z - a.z) > 0.25);
    assert(turn > 0);
    cornerSamples++;
  }
}
assert(cornerSamples >= 3);
const walk = lobbyRoute();
assert(walk[1].duration > walk[2].duration);
assert(poseAt(walk, 2, 0.22).feet[0].pitch < -0.3);
assert(poseAt(walk, 2, 0.82).feet[0].pitch > 0.09);
// With the right foot ahead, the left arm leads. The opposing arm is
// independent and the stair capture has a shorter swing.
const rightContact = poseAt(walk, 2, 0);
const leftContact = poseAt(walk, 3, 0);
assert(rightContact.swing > 0.3 && leftContact.swing < -0.3);
const [left, right] = rightContact.recorded.arms;
assert(left.upper > 0.2 && right.upper < -0.1);
assert(Math.abs(left.upper + right.upper) > 0.03);
assert(poseAt(walk, 2, 0.5).recorded.sway > 0.01);
assert(poseAt(walk, 3, 0.5).recorded.sway < -0.01);
const ascent = approach.findIndex(p => p.y > 0.5);
assert(Math.abs(poseAt(approach, ascent, 0).swing) < 0.25);
for (const r of [walk, approach, studioWalk()]) {
  for (const p of [poseAt(r, 0, 0), poseAt(r, r.length - 2, 1)]) {
    for (const arm of p.recorded.arms)
      assert(Math.abs(arm.upper) + Math.abs(arm.lower) < 1e-7);
  }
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
