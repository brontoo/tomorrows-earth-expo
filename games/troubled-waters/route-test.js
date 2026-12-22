import assert from "node:assert/strict";
import { Scene } from "three";
import { craft } from "./kayak.js";
import { dynamics } from "./simulation.js";
import { shorelinePoints } from "./fieldwork.js";
import { sites } from "./world.js";

const rig = craft(new Scene());
for (const early of [false, true])
  for (const fps of [24, 60]) {
    const sim = dynamics(
      rig,
      { splash() {}, ripple() {}, tick() {} },
      shorelinePoints,
    );
    const sub = Math.ceil(90 / fps),
      dt = 1 / fps / sub;
    for (const goal of [...shorelinePoints, ...sites]) {
      const gap = () => Math.hypot(sim.p.x - goal.x, sim.p.z - goal.z);
      let frames = 0;
      while (
        (early ? gap() >= 4.1 : gap() >= 2.98 || Math.abs(sim.speed) >= 0.45) &&
        frames < fps * 25
      ) {
        for (let i = 0; i < sub; i++) sim.step(dt, 0, 0, true, 0, false, goal);
        frames++;
      }
      assert.ok(frames < fps * 25, "Unreachable waypoint " + goal.toArray());
      assert.ok(gap() < 4.1);
      for (let i = 0; i < fps * sub * 3; i++)
        sim.step(dt, 0, 0, false, 0, true, goal);
    }
  }
console.log(
  "Guided route passed at 24 and 60 fps, including early interaction.",
);
