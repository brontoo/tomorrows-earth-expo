import {
  V,
  abs,
  cos,
  sin,
  min,
  max,
  clamp,
  PI,
  smooth,
  mix,
  limit,
  sites,
  center,
  portX,
  portZ,
  atan2,
} from "./world.js";
export const angle = (a) => atan2(sin(a), cos(a));
export function dynamics(rig, fx, landings = []) {
  const obstacles = [...sites, ...landings];
  let heading = 0,
    turn = 0,
    speed = 0,
    time = 0,
    accel = 0,
    slip = 0,
    boat = rig.boat,
    p = boat.position,
    hit = false;
  function reset() {
    rig.reset();
    fx.clear?.();
    heading = turn = speed = accel = slip = 0;
    p.set(0, 0, 3);
    boat.rotation.y = 0;
  }
  reset();
  function step(
    dt,
    drive,
    steer,
    auto,
    idx,
    freeze = false,
    goal = sites[idx],
  ) {
    time += dt;
    const d = Math.hypot(p.x - goal.x, p.z - goal.z);
    if (auto) {
      // Follow intermediate channel points on long runs. Ease off before the sampling radius.
      let dz = goal.z - p.z;
      let tx = goal.x,
        tz = goal.z;
      if (abs(dz) > 11) {
        tz = p.z + Math.sign(dz) * 7;
        tx = center(tz);
      }
      let offset = angle(atan2(tx - p.x, p.z - tz) - heading);
      steer = clamp((offset - turn * 0.36) * 2.25, -1, 1);
      drive =
        abs(offset) > 1.1 ? 0 : clamp((d - 1.85 - speed * 0.56) / 2.3, 0, 1);
      if (d < 2.3) steer = drive = 0;
    }
    if (freeze) drive = steer = 0;
    boat.rotation.y = -heading;
    const wet = rig.pose(
      time,
      dt,
      drive,
      steer,
      fx,
      freeze,
      speed,
      turn,
      accel,
    );
    const thrust = rig.driveState.push,
      torque = rig.driveState.yaw;
    const oldSpeed = speed;
    if (!freeze)
      speed +=
        dt *
        (thrust * (drive > 0 ? 5.72 : drive < 0 ? 4.22 : 0.33) -
          speed * (0.237 + 0.132 * abs(speed) + 0.12 * abs(turn)));
    if (freeze || (auto && d < 2.85)) speed *= Math.exp(-dt * 3.8);
    accel = mix(accel, (speed - oldSpeed) / dt, smooth(6, dt));
    turn = mix(
      turn,
      steer * (0.731 + 0.574 * wet) +
        torque * (abs(drive) > 0.06 ? 0.15 : 0.67),
      smooth(4.1, dt),
    );
    if (freeze) turn = 0;
    heading += turn * dt;
    boat.rotation.y = -heading;
    const dx = sin(heading),
      dz = -cos(heading);
    slip = mix(slip, -turn * speed * 0.18, smooth(4.6, dt));
    p.x += dt * (speed * dx - dz * slip);
    p.z += dt * (speed * dz + dx * slip);
    // Both ends and the beam push off the curved shore. Preserve yaw at rest.
    hit = false;
    for (let k of [-1.4, 0, 1.57]) {
      let test = V(p.x + k * dx, 0, p.z + k * dz),
        bound = limit(test.clone(), k === 0 ? 1.52 : 1.05);
      let correction = bound.sub(test);
      if (correction.lengthSq() > 1e-9) {
        p.add(correction);
        hit = true;
      }
      for (let b of obstacles) {
        let bx = test.x - b.x,
          bz = test.z - b.z,
          r = Math.hypot(bx, bz);
        const clearance = sites.includes(b) ? 0.74 : 1.12;
        if (r < clearance && r > 0.0001) {
          p.x += (bx * (clearance - r)) / r;
          p.z += (bz * (clearance - r)) / r;
          hit = true;
        }
      }
    }
    if (hit) speed *= Math.exp(-dt * 7);
    if (hit) slip *= Math.exp(-dt * 8);
    fx.tick(time, dt, p, speed);
  }
  return {
    step,
    reset,
    p,
    get heading() {
      return heading;
    },
    get time() {
      return time;
    },
    get speed() {
      return speed;
    },
    get turn() {
      return turn;
    },
    get slip() {
      return slip;
    },
    get hit() {
      return hit;
    },
  };
}
