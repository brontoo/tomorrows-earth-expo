import * as T from "three";
import { craft } from "./kayak.js";
import { sites, V, bank } from "./world.js";
import { dynamics } from "./simulation.js";
let scene = new T.Scene(),
  rig = craft(scene),
  sim = dynamics(rig, { splash: () => {}, ripple: () => {}, tick: () => {} });
let low = 1,
  hi = 0,
  submerged = 0,
  frames = 0,
  arm = 0,
  sh = 0;
for (let i of [0, 1]) {
  for (let n = 0; n < 90 * 36; n++) {
    sim.step(1 / 90, 0, 0, true, i);
    let p = sim.p,
      dist = p.distanceTo(sites[i]);
    frames++;
    for (let a of rig.arms) {
      low = Math.min(low, a.tip.y);
      hi = Math.max(hi, a.tip.y);
      arm = Math.max(arm, a.b.scale.y);
      sh = Math.max(sh, a.a.scale.y);
      if (a.tip.y < 0) submerged++;
    }
    if (n % 360 === 0)
      console.log(
        n / 90,
        p.toArray().map((x) => x.toFixed(2)),
        sim.speed.toFixed(2),
        sim.heading.toFixed(2),
        dist.toFixed(2),
      );
    if (dist < 3.1 && sim.speed < 0.36) {
      console.log("stop", n / 90, dist);
      break;
    }
  }
}
console.log({ low, hi, submerged: submerged / frames, arm, sh });
if (
  arm > 0.26 ||
  sh > 0.217 ||
  low < -0.32 ||
  low > -0.12 ||
  hi > 1.82 ||
  submerged / frames < 0.26 ||
  submerged / frames > 0.54
)
  throw new Error("Stroke outside expected limits");
let a = sim.p.clone();
for (let k = 0; k < 200; k++) sim.step(1 / 90, 0, 0, false, 1);
if (sim.speed > 0.35 || sim.p.distanceTo(a) < 0.02)
  throw new Error("Expected momentum and drag");
