// A route starts and ends with a half stride. Fit the full strides between
// them to the destination so the last contact always returns to double support.
const stepSize = 61.5;
function plan(from, to, fast) {
  const length = Math.abs(to - from);
  const count = Math.max(1, Math.round(length / stepSize));
  return {
    from,
    to,
    count,
    stride: length / count,
    phase: 0,
    rate: fast ? 1.36 : 1,
  };
}

function position(g) {
  const t = g.phase,
    n = g.count;
  if (t < 1) return (t * t) / 2;
  if (t >= n) return n - (n + 1 - t) ** 2 / 2;
  return t - 0.5;
}

// A released key or a changed destination must not snap the legs together.
// Finish transferring weight to the landing foot, then close the other leg.
function brake(s, g, to, dt) {
  if (!g.stop) {
    const phase = g.phase;
    const last = Math.min(g.count, Math.ceil(phase));
    const duration = Math.min(0.39, (last + 1 - phase) * 0.26);
    const reach = to === null ? -1 : (to - s.x) * s.dir;
    // A control selected while walking can be inside the braking distance.
    // Plant at that control rather than overshooting and turning twice.
    const travel = 0.5 * s.vel * duration;
    const vel =
      duration > 0 && reach >= 0 && reach <= travel + 5
        ? (2 * reach) / duration
        : s.vel;
    g.stop = { phase, last, elapsed: 0, duration, x: s.x, vel };
  }
  const b = g.stop;
  b.elapsed += dt;
  const u = Math.min(1, b.elapsed / b.duration);
  g.count = b.last;
  g.phase = b.phase + (b.last + 1 - b.phase) * u;
  s.vel = b.vel * (1 - u);
  s.x = s.dir * b.vel * b.duration * u * (1 - u / 2) + b.x;
  s.x = s.dir > 0 ? Math.min(s.x, g.to) : Math.max(s.x, g.to);
  if (u >= 1) s.gait = null;
}
export function advanceWalk(s, to, dt) {
  const g = (s.gait ??= plan(s.x, to, s.run));
  const previous = Math.floor(g.phase);
  if (g.stop || to !== g.to) {
    brake(s, g, to, dt);
  } else {
    g.rate += ((s.run ? 1.36 : 1) - g.rate) * (1 - Math.exp(-dt * 8));
    const old = s.x;
    // Small timing variations preserve foot contacts because pelvis travel
    // and the rendered pose use the same phase.
    const rhythm =
      1 +
      0.025 * Math.sin(g.phase * Math.PI) +
      0.026 * Math.sin(2 * Math.PI * g.phase);
    const cadence = Math.min(2.62, 156 / g.stride) * g.rate;
    g.phase = Math.min(g.count + 1, g.phase + dt * cadence * rhythm);
    s.x = g.from + s.dir * position(g) * g.stride;
    s.vel = Math.abs(s.x - old) / dt;
    if (g.phase >= g.count + 1) {
      s.x = to;
      s.vel = 0;
      s.gait = null;
    }
  }
  if (Math.floor(g.phase) > previous) {
    s.pace++;
    return true;
  }
  return false;
}
export function walkPose({ phase, count }) {
  if (phase < 1) return ["launch", phase];
  if (phase >= count) return [count % 2 ? "closeR" : "closeL", phase - count];
  return ["walk", ((phase - 1) / 2) % 1];
}
