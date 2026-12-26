import { steps, flightAt, stairSeconds } from "./stairway.js";
import { answer, cases } from "./cases.js";
// Coordinates in the 1536 × 1024 cutaway, measured at the walking surface.
export const floors = [906, 636, 385],
  landing = 1281;
export const clamp = (x, l = 0, h = 1) => Math.max(l, Math.min(x, h));
export const smooth = t => clamp(t) ** 2 * (3 - 2 * clamp(t));
export const stations = [
  // id, floor, control X, pin Y, projected watts saved, calibration speed
  ["ac", 1, 666, 477, 640, 1.18],
  ["blinds", 1, 298, 493, 310, 1.32],
  ["lights", 1, 984, 483, 192, 1.36],
  ["screens", 2, 630, 262, 170, 1.65],
  ["strip", 2, 919, 312, 40, 1.56],
  ["chip", 0, 420, 773, 0, 0],
  ["sync", 0, 1090, 748, 0, 1.62],
  ["exit", 0, 142, 730, 0, 0],
  ["server", 2, 1094, 251, 0, 0],
].map(([id, f, x, y, save, speed]) => ({
  id,
  f,
  x,
  y,
  save,
  speed,
  duration: { ac: 1.6, blinds: 1.8, sync: 2 }[id] || 0,
  hidden: ["blinds", "strip"].includes(id),
  safe: ["exit", "server"].includes(id),
}));
const index = Object.fromEntries(stations.map(n => [n.id, n]));
export const initialPower = 4016;
export function shift() {
  return {
    x: 773,
    schedule: Math.random() * 16,
    visit: Math.random() * 24,
    desk: Math.random() < 0.5 ? 1 : 3,
    f: 0,
    y: floors[0],
    dir: 1,
    turn: 0,
    vel: 0,
    pace: 0,
    walk: 0,
    trip: null,
    stairs: null,
    held: 0,
    run: false,
    active: false,
    paused: false,
    end: "",
    clock: 0,
    time: 240,
    pressure: 28,
    shields: 3,
    safetyFault: false,
    scan: false,
    seen: false,
    battery: 100,
    cooldown: 0,
    done: new Set(),
    cal: null,
    choice: null,
    solved: new Set(),
    retried: new Set(),
    locks: {},
    misses: {},
    recurred: false,
    relapse: "",
    gesture: null,
    events: [],
  };
}
export const count = s =>
  stations.filter(n => n.save && s.done.has(n.id)).length;
export const power = s =>
  initialPower -
  stations.reduce((w, n) => w + (s.done.has(n.id) ? n.save : 0), 0);
export const unlocked = s => count(s) === 5 && s.done.has("chip");
export const visible = (s, n) => !n.hidden || s.seen;
export function nearest(s) {
  if (s.stairs) return null;
  return (
    stations
      .filter(n => s.f === n.f && !s.done.has(n.id) && Math.abs(n.x - s.x) < 91)
      .sort((a, b) => Math.abs(a.x - s.x) - Math.abs(b.x - s.x))[0] || null
  );
}
function tell(s, key, id) {
  s.events.push({ key, id });
}
function stop(s, reason) {
  s.end = reason;
  s.held = 0;
  s.scan = false;
  s.cal = null;
  s.trip = null;
  s.gesture = null;
  tell(s, reason);
}
function strike(s, n) {
  if (n.safe) s.safetyFault = true;
  s.shields--;
  tell(s, "strike", n.id);
  if (!s.shields) stop(s, "safety");
}
export const turnTime = 0.265;
function face(s, d) {
  if (s.turn || !d || s.dir === d) return;
  s.turn = turnTime;
  s.vel = 0;
}
function scan(s) {
  if (s.scan) {
    s.scan = false;
    return;
  }
  if (s.battery < 8 || s.cooldown > 0) return tell(s, "charging");
  s.scan = true;
  s.seen = true;
  tell(s, "scan");
}
function finish(s, n) {
  s.done.add(n.id);
  s.misses[n.id] = 0;
  if (n.id === "chip") {
    tell(s, "chip", n.id);
    if (unlocked(s)) tell(s, "ready", "sync");
    return;
  }
  s.pressure = Math.max(8, s.pressure - 12);
  if (n.id === "sync") return stop(s, "won");
  if (n.id === s.relapse) s.relapse = "";
  tell(s, "fixed", n.id);
  if (!s.recurred && count(s) >= 3) {
    const id = ["ac", "lights"].find(k => s.done.has(k));
    if (id) {
      s.done.delete(id);
      s.relapse = id;
      s.recurred = true;
      s.pressure = Math.min(96, s.pressure + 10);
      tell(s, "relapse", id);
    }
  }
  if (unlocked(s)) tell(s, "ready", "sync");
}
function lock(s) {
  if (s.cal.node.duration) return tell(s, "hold", s.cal.node.id);
  const { node: n, needle, half } = s.cal;
  s.cal = null;
  if (Math.abs(needle - 0.5) <= half) {
    s.gesture = { n, t: 0 };
    tell(s, "hit", n.id);
  } else {
    s.locks[n.id] = s.clock + 1;
    s.pressure = Math.min(100, s.pressure + 8);
    s.misses[n.id] = (s.misses[n.id] || 0) + 1;
    tell(s, "miss", n.id);
    if (s.misses[n.id] === 2) {
      s.misses[n.id] = 0;
      strike(s, n);
    }
    if (!s.end && s.pressure >= 100) stop(s, "overload");
  }
}
function interact(s, n) {
  if (!n) return tell(s, "closer");
  if (!visible(s, n)) return tell(s, "hidden");
  if (s.done.has(n.id)) return;
  if (s.locks[n.id] > s.clock) return tell(s, "wait", n.id);
  if (n.id === "sync" && !unlocked(s)) return tell(s, "locked");
  s.vel = 0;
  s.held = 0;
  s.trip = null;
  if (cases[n.id] && !s.solved.has(n.id)) {
    s.walk = 0;
    s.choice = { node: n, wrong: null };
    tell(s, "inspect", n.id);
    return;
  }
  if (n.id === "chip") {
    s.gesture = { n, t: 0 };
    return;
  }
  s.cal = {
    node: n,
    pressing: false,
    reach: 0,
    elapsed: 0,
    needle: 0.04,
    half: Math.max(0.13, n.speed * 0.11),
    dir: 1,
  };
  tell(s, "calibrate", n.id);
}
function decide(s, index) {
  const n = s.choice.node;
  if (!Number.isInteger(index) || !cases[n.id].options[index]) return;
  const correct = index === answer(s, n.id);
  if (n.safe) {
    s.choice = null;
    s.locks[n.id] = s.clock + 1.5;
    if (!correct) strike(s, n);
    else tell(s, "protected", n.id);
    return;
  }
  if (!correct) {
    s.retried.add(n.id);
    s.choice.wrong = index;
    tell(s, "reconsider", n.id);
    return;
  }
  s.choice = null;
  s.solved.add(n.id);
  interact(s, n);
}
// Click-to-walk and direct controls share proximity checks and the stair path.
export function command(s, cmd, arg) {
  if (cmd === "lift") {
    if (s.cal) s.cal.pressing = false;
    return;
  }
  if (s.paused || s.end) return;
  if (s.choice) {
    if (cmd === "choose") decide(s, arg);
    if (cmd === "cancel") s.choice = null;
    return;
  }
  if (cmd === "press") {
    if (s.cal?.node.duration) s.cal.pressing = true;
    return;
  }
  if (cmd === "release") {
    s.held = 0;
    return;
  }
  s.active = true;
  if (cmd === "scan") return scan(s);
  // Record a new destination during the reach. Travel runs after hand retraction.
  if (
    s.gesture &&
    (cmd === "use" || (cmd === "node" && arg === s.gesture.n.id))
  )
    return;
  if (cmd === "use") {
    if (s.cal) return lock(s);
    if (s.stairs) return;
    const n = nearest(s);
    if (n && visible(s, n) && !n.safe && !(n.id === "sync" && !unlocked(s))) {
      s.trip = destination(n);
      s.held = 0;
      return;
    }
    return interact(s, n);
  }
  if (cmd === "cancel") {
    s.cal = null;
    s.trip = null;
    s.held = 0;
    return;
  }
  if (cmd === "node") {
    const n = index[arg];
    if (!n || s.done.has(n.id) || !visible(s, n)) return;
    if (s.cal?.node === n) return lock(s);
    if (n.id === "sync" && !unlocked(s)) return tell(s, "locked");
    s.cal = null;
    s.held = 0;
    s.trip = destination(n);
    return;
  }
  if (cmd === "floor") {
    const to = (s.stairs?.to ?? s.f) + arg;
    if (to < 0 || to > 2) return tell(s, "limit");
    s.cal = null;
    s.held = 0;
    s.trip = { f: to, x: landing - 47 };
    return;
  }
  s.cal = null;
  if (cmd === "walk") {
    s.trip = null;
    s.held = arg;
    return;
  }
  s.held = 0;
  if (cmd === "point")
    s.trip = { f: clamp(arg.f, 0, 2), x: clamp(arg.x, 116, landing) };
}
function destination(n) {
  const d = ["exit", "blinds", "chip", "lights"].includes(n.id) ? -1 : 1;
  return { f: n.f, x: n.x - d * 47, n, d };
}
// The dark steps at the edge of each office join its floor to the
// recessed flight. The half-landing spans two depths in the cutaway.
const threshold = [906, 606, 370];
function floorY(s) {
  return (
    floors[s.f] +
    (threshold[s.f] - floors[s.f]) * smooth((s.x - 1219) / (landing - 1219))
  );
}
function stair(s, dt) {
  const a = s.stairs,
    up = a.to > s.f,
    prev = a.step;
  // Ease into a quicker cadence when Shift is held, including mid-flight.
  a.rate += ((s.run ? 1.15 : 1) - a.rate) * (1 - Math.exp(-dt * 10));
  a.step = Math.min(steps, prev + (dt * a.rate * steps) / stairSeconds(up));
  const { back, distance, x } = flightAt(a.step);
  const low = Math.min(s.f, a.to);
  const near = low === 0 ? 766 : 520,
    far = near - 54;
  const depth = smooth((a.step - 5) / 2);
  const mid = up ? near + (far - near) * depth : far + (near - far) * depth;
  const start = back ? mid : threshold[s.f],
    end = back ? threshold[a.to] : mid;
  s.x = landing + x;
  const recessed = up ? depth : 1 - depth;
  s.y =
    start +
    ((end - start) * distance) / 5 -
    10 * recessed * Math.sin((Math.PI * distance) / 5);
  s.dir = back ? -1 : 1;
  if (Math.floor(a.step) !== Math.floor(prev)) tell(s, "step", "stairs");
  if (a.step >= steps) {
    s.stairs = null;
    s.f = a.to;
    s.y = threshold[s.f];
    s.x = landing;
    s.pace = 0;
    s.walk = 0;
  }
}
function travel(s, dt) {
  if (s.stairs) return stair(s, dt);
  if (s.turn > 0) {
    s.turn = Math.max(0, s.turn - dt);
    if (!s.turn) s.dir *= -1;
    return;
  }
  const dest = s.trip,
    between = dest && dest.f !== s.f;
  let gap = dest ? (between ? landing : dest.x) - s.x : 0;
  if (dest && Math.abs(gap) < 0.65) {
    s.vel = 0;
    s.x += gap;
    if (between) {
      if (s.dir < 0) return face(s, 1);
      s.stairs = {
        to: s.f + Math.sign(dest.f - s.f),
        step: 0,
        rate: s.run ? 1.15 : 1,
      };
      return;
    }
    if (dest.d && s.dir !== dest.d) return face(s, dest.d);
    s.trip = null;
    if (dest.n) interact(s, dest.n);
    return;
  }
  const d = dest ? Math.sign(gap) : s.held;
  // Let the current foot take the weight before the body turns.
  const reversing = d && d !== s.dir;
  if (reversing && s.vel < 1) return face(s, d);
  const target =
    d && !reversing
      ? Math.min(
          s.run ? 233 : 162,
          dest ? Math.sqrt(2 * 960 * Math.abs(gap)) : Infinity
        )
      : 0;
  s.vel += clamp(target - s.vel, -1070 * dt, 860 * dt);
  const delta = Math.min(s.vel * dt, dest ? Math.abs(gap) : Infinity);
  const next = clamp(s.x + delta * s.dir, 116, landing),
    distance = Math.abs(next - s.x);
  if (!distance) s.vel = 0;
  const old = s.pace;
  s.pace += distance / 50;
  s.x = next;
  if (Math.floor(old) !== Math.floor(s.pace)) tell(s, "step", "floor");
}
export function tick(s, dt) {
  if (s.paused || s.end || s.choice) return;
  s.clock += dt;
  if (!s.active) return;
  s.time = Math.max(0, s.time - dt);
  if (!s.time) return stop(s, "expired");
  s.pressure = Math.min(100, s.pressure + (0.07 + (5 - count(s)) * 0.052) * dt);
  if (s.pressure >= 100) return stop(s, "overload");
  s.cooldown = Math.max(0, s.cooldown - dt);
  s.battery = clamp(
    s.battery + dt * (s.scan ? -14.5 : s.cooldown ? 22 : 18),
    0,
    100
  );
  if (!s.battery) {
    s.scan = false;
    s.cooldown = 2.5;
  }
  if (s.cal) {
    const c = s.cal;
    if (c.node.duration) {
      // Partial work survives a release at this station. A new route cancels it.
      c.reach = clamp(c.reach + (c.pressing ? dt : -dt) / 0.32);
      if (!c.pressing) return;
      c.elapsed = Math.min(c.node.duration, c.elapsed + dt);
      if (c.elapsed >= c.node.duration - 1e-8) {
        s.cal = null;
        s.gesture = { n: c.node, t: 0.38, applied: true };
        tell(s, "hit", c.node.id);
        finish(s, c.node);
      }
      return;
    }
    c.needle += c.dir * c.node.speed * dt;
    if (c.needle > 1 || c.needle < 0) {
      c.dir *= -1;
      c.needle = c.needle > 1 ? 2 - c.needle : -c.needle;
    }
  } else if (s.gesture) {
    const g = s.gesture;
    g.t += dt;
    if (g.t >= 0.38 && !g.applied) {
      g.applied = true;
      finish(s, g.n);
    }
    if (g.t >= 0.82) s.gesture = null;
  } else travel(s, dt);
  if (!s.stairs) s.y = floorY(s);
  s.walk = smooth(s.vel / 162);
}
