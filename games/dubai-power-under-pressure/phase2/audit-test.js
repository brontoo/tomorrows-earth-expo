import assert from "node:assert/strict";
import {
  model,
  done,
  calibrate,
  adjust,
  decide,
  lightAt,
  report,
  sync,
} from "./audit-model.js";
const s = model(0.61);
assert(!sync(s));
assert.equal(report(s).before, 4016);
assert.equal(lightAt(20, 180).lux, 260);
assert.equal(lightAt(20, 180, true).power, 192);
assert.equal(lightAt(20, 420, true).power, 48);
assert.equal(calibrate(s), "bright");
adjust(s, 0);
assert.equal(calibrate(s), "dim");
adjust(s, 20);
assert.equal(calibrate(s), "match");
for (const ambient of [420, 180, 320])
  assert.equal(lightAt(20, ambient, true).lux, 500);
assert(!done(s, 0));
s.automatic = true;
const read = (a, i) => decide(s, a, i, "inspect");
assert.equal(read(2, 0), "blocked");
read(1, 1);
assert.equal(decide(s, 1, 1, "sleep"), "busy");
assert(!s.asleep[1]);
decide(s, 1, 1, "keep");
read(1, 0);
assert.equal(decide(s, 1, 0, "keep"), "idle");
decide(s, 1, 0, "sleep");
read(1, 2);
assert.equal(decide(s, 1, 2, "sleep"), "complete");
read(2, 1);
assert.equal(decide(s, 2, 1, "eco"), "measure");
read(2, 0);
read(2, 2);
assert.equal(decide(s, 2, 2, "eco"), "backup");
read(2, 0);
assert.equal(decide(s, 2, 0, "eco"), "network");
read(2, 1);
assert.equal(decide(s, 2, 1, "eco"), "complete");
read(3, 1);
assert.equal(decide(s, 3, 1, "off"), "protect");
assert.equal(decide(s, 3, 1, "lock"), "feature");
for (const i of [2, 0]) {
  read(3, i);
  assert.equal(decide(s, 3, i, "off"), "denied");
  assert.equal(report(s).rows[4][1], 772);
  decide(s, 3, i, "lock");
}
assert(!sync(s));
read(3, 1);
decide(s, 3, 1, "off");
assert(sync(s));
assert(!sync(s));
assert.equal(report(s).saved, 2512);
assert.equal(report(s).rows[4][1], 652);
assert.equal(report(s).before - report(s).saved, report(s).after);
const replay = model(0.86);
assert.equal(report(replay).after, report(replay).before - 1740);
assert(!replay.automatic && !replay.synced && !replay.eco && !replay.trim);
assert(!replay.locks.some(Boolean) && !replay.asleep.some(Boolean));
assert(!sync(replay));
console.log(
  "Passed lighting, workstations, standby, safety interlocks, load totals and sync."
);
