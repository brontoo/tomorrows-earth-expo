import { Scene } from "three";
import { craft } from "./kayak.js";
import { dynamics } from "./simulation.js";
import { sites } from "./world.js";
import assert from "node:assert/strict";
const kayak = craft(new Scene());
let measured = [];
for (let fps of [15, 24, 30, 60, 90, 120, 144]) {
  let hits = 0;
  const sim = dynamics(kayak, {
    splash() {
      hits++;
    },
    ripple() {},
    tick() {},
  });
  function frame(d, s, auto = false, station = 0, dt = 1 / fps) {
    const n = Math.ceil(dt * 90);
    for (let j = 0; j < n; j++) sim.step(dt / n, d, s, auto, station);
  }
  for (let k = 0; k < fps * 6; k++) frame(+(k < 5 * fps), 0);
  let run = 3 - sim.p.z,
    drift = sim.p.x;
  measured.push(run);
  console.log(
    fps + " fps",
    run.toFixed(3) + " m forward",
    drift.toFixed(3) + " m lateral offset",
    hits + " entry/exit events",
  );
  assert.equal(hits, 12);
  assert.ok(Math.abs(drift) < 0.55);
  sim.reset();
  for (let station of [0, 1]) {
    let k = 0;
    do {
      frame(0, 0, true, station);
      k++;
    } while (
      k < 23 * fps &&
      (sim.p.distanceTo(sites[station]) > 2.98 || Math.abs(sim.speed) > 0.45)
    );
    assert.ok(k < 23 * fps);
  }
}
const spread = Math.max(...measured) - Math.min(...measured);
console.log("Distance spread in metres", spread);
assert.ok(spread < 0.075);
