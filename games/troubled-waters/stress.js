import * as T from "three";
import { craft } from "./kayak.js";
import { sites, center, limit, bank } from "./world.js";
import { dynamics } from "./simulation.js";
const rig = craft(new T.Scene()),
  fx = { splash: () => {}, ripple: () => {}, tick: () => {} };
let n = 0,
  fails = [];
for (let x of [-22, -5, 0, 4, 21])
  for (let z of [-38, -23, -18, -7, 1, 9])
    for (let i of [0, 1]) {
      const sim = dynamics(rig, fx);
      for (let j = 0; j < 30 * (n % 4); j++)
        sim.step(0.025, 0, n % 2 ? 1 : -1, false, i);
      sim.p.x = x;
      sim.p.z = z;
      limit(sim.p, 1.55);
      let j = 0;
      for (; j < 1200; j++) {
        sim.step(0.027, 0, 0, true, i);
        if (sim.p.distanceTo(sites[i]) < 3.96) break;
      }
      n++;
      if (j === 1200)
        fails.push([x, z, i, ...sim.p.toArray().map((a) => +a.toFixed(2))]);
    }
console.log(n, "trials", fails.length, "failures", fails);
if (fails.length) throw new Error("Guided navigation failed");
