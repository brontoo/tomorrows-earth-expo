import { walkPose } from "./gait.js";
import { report } from "./rewards.js";
import { answer } from "./cases.js";
import assert from "node:assert/strict";
import {
  shift,
  stations,
  command,
  tick,
  unlocked,
  count,
  power,
  initialPower,
  projectedSaving,
  nextAction,
  visible,
  nearest,
} from "./shift.js";
function advance(s, t, dt = 1 / 60) {
  while (t > 1e-7 && !s.end) {
    tick(s, Math.min(t, dt));
    t -= dt;
  }
}
function until(s, test, dt = 1 / 60) {
  for (let i = 0; i < Math.ceil(32 / dt) && !test(); i++) {
    const { x, y } = s;
    tick(s, dt);
    assert(Math.hypot(s.x - x, s.y - y) < dt * 320 + 0.7, "route jump");
  }
  assert(test(), "stuck " + JSON.stringify(s.trip));
}
function solve(s, id) {
  assert.equal(s.choice.node.id, id);
  const before = power(s),
    time = s.time;
  command(s, "use");
  command(s, "walk", 1);
  advance(s, 12);
  assert.equal(s.time, time);
  assert(!s.cal && !s.held);
  if (id === "ac") {
    command(s, "choose", 1);
    assert.equal(s.choice.temperature, 18);
    command(s, "dial", 99);
    assert.equal(s.choice.temperature, 28);
    command(s, "setAC");
    assert(s.retried.has(id) && s.choice);
    assert.equal(power(s), before);
    command(s, "dial", 24);
    assert.equal(projectedSaving(s.choice.temperature), 640);
    command(s, "setAC");
    assert(s.solved.has(id) && s.cal && !s.choice);
    assert.equal(power(s), before);
    return;
  }
  command(s, "choose", (answer(s, id) + 1) % 3);
  assert(s.retried.has(id) && s.choice && !s.done.has(id));
  assert.equal(power(s), before);
  command(s, "choose", answer(s, id));
  assert(s.solved.has(id) && !s.choice);
}
function visit(s, id, dt = 1 / 60) {
  command(s, "node", id);
  until(s, () => !!s.choice || !!s.cal || !!s.gesture || !!s.end, dt);
  if (s.choice) solve(s, id);
  assert.equal(nearest(s)?.id, id);
  if (id !== "chip") {
    assert.equal(s.cal.node.id, id);
    if (s.cal.node.duration) {
      const duration = s.cal.node.duration;
      command(s, "use");
      assert(!s.cal.pressing && !s.done.has(id));
      command(s, "press");
      advance(s, duration / 2, dt);
      command(s, "lift");
      const retained = s.cal.elapsed;
      advance(s, 0.4, dt);
      assert.equal(s.cal.elapsed, retained);
      assert(!s.done.has(id));
      command(s, "press");
      advance(s, duration / 2, dt);
      assert(s.done.has(id));
      command(s, "lift");
      advance(s, 0.6, dt);
      return;
    }
    until(s, () => Math.abs(s.cal.needle - 0.5) < 0.04, dt);
    command(s, "use");
  }
  assert.equal(
    s.done.has(id),
    false,
    "applied before Noura reached the control"
  );
  advance(s, 0.93, dt);
}
function prepare(s) {
  assert.deepEqual(nextAction(s), ["node", "chip"]);
  visit(s, "chip");
  assert.deepEqual(nextAction(s), ["scan"]);
  command(s, "scan");
  assert.deepEqual(nextAction(s), ["node", "ac"]);
}
let s = shift();
advance(s, 3);
assert.equal(s.time, 240);
command(s, "node", "blinds");
assert(!s.trip);
command(s, "node", "sync");
assert(!s.trip);
command(s, "scan");
assert(!s.seen && !s.scan);
command(s, "node", "ac");
assert(!s.trip);
visit(s, "chip");
command(s, "node", "ac");
assert(!s.trip);
command(s, "scan");
assert(s.seen && s.scan);
advance(s, 7);
assert(!s.scan && s.cooldown > 0);
command(s, "scan");
assert(!s.scan);
advance(s, 3);
assert(s.battery > 50);
assert(stations.every(n => visible(s, n)));
command(s, "floor", 1);
until(s, () => s.stairs);
s.paused = true;
const snapshot = JSON.stringify(s);
advance(s, 3);
assert.equal(JSON.stringify(s), snapshot);
s.paused = false;
until(s, () => s.f === 1);
command(s, "walk", -1);
advance(s, 1);
command(s, "release");
advance(s, 0.5);
assert(s.x < 1150 && s.vel === 0);
command(s, "node", "lights");
until(s, () => s.choice);
solve(s, "lights");
const pressure = s.pressure;
command(s, "use");
assert(s.cal && !s.lockLearned && s.pressure === pressure);
until(s, () => Math.abs(s.cal.needle - 0.5) < 0.03);
command(s, "use");
advance(s, 1);
assert(s.lockLearned && s.done.has("lights"));
command(s, "node", "screens");
until(s, () => s.choice);
solve(s, "screens");
command(s, "use");
assert(!s.cal && s.misses.screens === 1);
advance(s, 1.1);
command(s, "use");
until(s, () => Boolean(s.cal));
command(s, "use");
assert.equal(s.shields, 2);
assert(!s.safetyFault);
command(s, "node", "exit");
until(s, () => s.choice);
assert.equal(s.shields, 2);
command(s, "choose", 0);
assert.equal(s.shields, 1);
assert(s.safetyFault);
advance(s, 1.6);
command(s, "use");
command(s, "choose", 0);
assert.equal(s.end, "safety");
assert.equal(power(s), initialPower - 192);
for (const [k, ids] of [
  ["ac", "lights", "blinds", "chip", "screens", "strip"],
  ["strip", "screens", "blinds", "lights", "ac", "chip"],
  ["chip", "blinds", "ac", "lights", "strip", "screens"],
].entries()) {
  s = shift();
  s.desk = k === 1 ? 1 : 3;
  prepare(s);
  for (const id of ids.filter(id => id !== "chip"))
    visit(s, id, [1 / 30, 1 / 60, 1 / 120][k]);
  assert(s.recurred && s.relapse && !unlocked(s) && count(s) === 4);
  command(s, "node", "sync");
  assert(!s.trip);
  visit(s, s.relapse);
  assert.equal(count(s), 5);
  assert(unlocked(s));
  assert.equal(power(s), 2664);
  assert.equal(report(s).stars, 0);
  visit(s, "sync");
  assert.deepEqual(report(s).awards, [true, true, false]);
  assert.equal(report(s).watts, 1352);
  assert.equal(report(s).percent, 34);
  assert.equal(report({ ...s, safetyFault: true }).stars, 1);
  const clean = { ...s, retried: new Set() };
  assert.equal(report(clean).stars, 3);
  assert.deepEqual(report({ ...clean, safetyFault: true }).awards, [
    true,
    false,
    true,
  ]);
  assert.equal(s.end, "won");
  assert.equal(s.shields, 3);
}
s = shift();
s.active = true;
advance(s, 240);
assert.equal(s.end, "overload");
s = shift();
s.active = true;
s.time = 0.3;
advance(s, 1);
assert.equal(s.end, "expired");
console.log(
  "Passed travel, input, visibility, pause, scanner, safety, retries, relapse, power, loss and three complete shifts."
);
// A player can choose the next office as soon as the pickup registers.
s = shift();
command(s, "node", "chip");
until(s, () => s.done.has("chip"));
assert(s.gesture);
const pickupX = s.x;
command(s, "scan");
command(s, "node", "lights");
advance(s, 0.18);
assert.equal(s.x, pickupX);
assert.equal(s.trip.n.id, "lights");
until(s, () => s.choice);
solve(s, s.choice.node.id);
assert.equal(s.cal.node.id, "lights");
console.log("Passed immediate chip-to-corridor selection.");

s = shift();
prepare(s);
command(s, "node", "ac");
until(s, () => s.choice);
solve(s, s.choice.node.id);
command(s, "press");
advance(s, 0.6);
s.paused = true;
command(s, "lift");
s.paused = false;
advance(s, 3);
assert(!s.done.has("ac") && !s.cal.pressing);
command(s, "node", "lights");
assert(!s.cal);
until(s, () => s.choice);
solve(s, s.choice.node.id);
assert(!s.done.has("ac") && !s.cal.pressing && s.shields === 3);
console.log("Passed partial holds, release, pause and route cancellation.");

s = shift();
command(s, "node", "server");
until(s, () => s.choice);
command(s, "cancel");
assert(!s.choice && !s.solved.size);
command(s, "node", "server");
until(s, () => s.choice);
command(s, "choose", 0);
assert.equal(s.shields, 3);
assert(!s.cal && !s.done.size && !s.choice);
console.log("Passed decisions, protected systems, timer and retry checks.");

// Check both switchbacks at low and high frame rates, including Shift.
for (const hz of [30, 60, 120]) {
  const dt = 1 / hz;
  for (const fast of [false, true]) {
    const state = shift();
    state.run = fast;
    for (const direction of [1, 1, -1, -1]) {
      const from = state.f;
      command(state, "floor", direction);
      until(state, () => state.stairs, dt);
      assert.deepEqual(state.events, [], "silent approach");
      const climb = state.stairs;
      const start = state.clock;
      let maxSpeed = 0;
      while (state.stairs) {
        const { x, y } = state;
        tick(state, dt);
        assert((y - state.y) * direction >= -1e-6, "stair backtracking");
        maxSpeed = Math.max(
          maxSpeed,
          Math.hypot(state.x - x, state.y - y) / dt
        );
      }
      const elapsed = state.clock - start;
      assert.equal(state.f, from + direction);
      assert.equal(climb.step, 12);
      assert.deepEqual(state.events, [], "silent stairs");
      assert(maxSpeed < 320, "jump at landing");
      assert(elapsed < (fast ? 2.51 : 2.89));
      assert(elapsed > (fast ? 2.34 : 2.7));
      until(state, () => !state.trip, dt);
    }
  }
}
console.log("Both staircases passed up and down at 30, 60 and 120 Hz.");
const handoff = shift();
prepare(handoff);
handoff.desk = 1;
handoff.schedule = 0;
handoff.clock = 21;
assert.equal(answer(handoff, "screens"), 2);
handoff.clock = 24;
assert.equal(answer(handoff, "screens"), 0);
command(handoff, "node", "screens");
until(handoff, () => handoff.choice);
const observed = answer(handoff, "screens");
advance(handoff, 30);
assert.equal(answer(handoff, "screens"), observed);
command(handoff, "choose", observed);
assert(handoff.cal && !handoff.retried.size);
console.log("Passed workstation handoff and frozen evidence.");

const redirect = shift();
prepare(redirect);
command(redirect, "node", "server");
until(redirect, () => redirect.stairs?.step >= 4);
command(redirect, "node", "lights");
redirect.run = true;
until(redirect, () => redirect.stairs?.step >= 6);
redirect.run = false;
until(redirect, () => redirect.choice);
assert.equal(redirect.choice.node.id, "lights");
assert.equal(redirect.f, 1);
console.log("Mid-flight redirection and cadence change passed.");

for (const steps of [3, 4]) {
  const stroll = shift(),
    poses = new Set();
  const dest = stroll.x + steps * 61.5;
  command(stroll, "point", { f: 0, x: dest });
  let prevX = stroll.x;
  until(stroll, () => {
    assert(stroll.x >= prevX && stroll.x <= dest);
    prevX = stroll.x;
    if (stroll.gait) poses.add(walkPose(stroll.gait)[0]);
    return !stroll.trip;
  });
  assert.deepEqual(
    [...poses],
    ["launch", "walk", steps % 2 ? "closeR" : "closeL"]
  );
  assert.equal(stroll.x, dest);
  assert.equal(stroll.vel, 0);
}
for (const delay of [0, 1 / 60, 0.06]) {
  const pickup = shift();
  command(pickup, "walk", -1);
  advance(pickup, 2.3, 1 / 90);
  command(pickup, "release");
  advance(pickup, delay);
  command(pickup, "use");
  until(pickup, () => {
    assert.equal(pickup.turn, 0, "unnecessary turn during pickup");
    return pickup.done.has("chip");
  });
}
console.log(
  "Passed walking starts, alternate stops and mid-stride chip pickup."
);
