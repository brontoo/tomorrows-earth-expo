// Power is in watts. All readings refer to the simulated equipment in scope.
// The essential loads never go offline, even for an incorrect selection.
export const desks = [
  { watts: 85, idle: 47, sleep: 5 },
  { watts: 145, idle: 0, sleep: 145 },
  { watts: 95, idle: 62, sleep: 5 },
];
export const loads = [
  { watts: 28, eco: 28 },
  { watts: 42, eco: 2 },
  { watts: 9, eco: 9 },
];
export const circuits = [
  { watts: 12, critical: true },
  { watts: 120, critical: false },
  { watts: 640, critical: true },
];
export function model(roomKW) {
  return {
    roomW: Math.round(roomKW * 1000),
    level: 100,
    automatic: false,
    solvedLight: false,
    choice: -1,
    checked: [false, false, false],
    asleep: [false, false, false],
    metered: [false, false, false],
    eco: false,
    locks: [false, false, false],
    trim: false,
    synced: false,
  };
}
export const daylight = 420;
export function lightAt(level, ambient = daylight, automatic = false) {
  const percent = automatic
    ? Math.min(100, Math.max(0, (500 - ambient) / 4))
    : level;
  return {
    percent,
    lux: Math.round(ambient + percent * 4),
    power: Math.round(percent * 2.4),
  };
}
export function adjust(s, level) {
  if (s.solvedLight || !Number.isFinite(level)) return;
  s.level = Math.max(0, Math.min(100, Math.round(level / 10) * 10));
}
export function calibrate(s) {
  const { lux } = lightAt(s.level);
  if (lux < 500) return "dim";
  if (lux > 530) return "bright";
  s.solvedLight = true;
  return "match";
}
export function done(s, n) {
  if (n === 0) return s.solvedLight && s.automatic;
  if (n === 1)
    return (
      s.checked.every(Boolean) &&
      s.asleep.every((v, i) => v === desks[i].idle > 0)
    );
  if (n === 2) return s.eco && s.metered.every(Boolean);
  return (
    n === 3 && s.trim && s.locks.every((v, i) => v === circuits[i].critical)
  );
}
export function decide(s, area, i, action) {
  if (
    !Number.isInteger(i) ||
    i < 0 ||
    i >= 3 ||
    !done(s, area - 1) ||
    done(s, area)
  )
    return "blocked";
  if (action === "inspect") {
    s.choice = i;
    if (area === 2) s.metered[i] = true;
    return "read";
  }
  if (s.choice !== i) return "blocked";
  if (area === 1) {
    if (action !== "sleep" && action !== "keep") return "blocked";
    if (action === "sleep" && !desks[i].idle) return "busy";
    if (action === "keep" && desks[i].idle) return "idle";
    s.checked[i] = true;
    s.asleep[i] = action === "sleep";
  } else if (area === 2) {
    if (action !== "eco") return "blocked";
    if (!s.metered.every(Boolean)) return "measure";
    if (loads[i].eco === loads[i].watts) return i === 0 ? "network" : "backup";
    s.eco = true;
  } else if (area === 3) {
    const safety = circuits[i].critical;
    if (action === "lock") {
      if (!safety) return "feature";
      s.locks[i] = true;
    } else if (action === "off") {
      if (safety) return "denied";
      if (!circuits.every((c, j) => !c.critical || s.locks[j]))
        return "protect";
      s.trim = true;
    } else return "blocked";
  } else return "blocked";
  s.choice = -1;
  return done(s, area) ? "complete" : "saved";
}
export function report(s) {
  const sum = (a, get) => a.reduce((total, x, i) => total + get(x, i), 0);
  const rows = [
    [2600, s.roomW],
    [240, lightAt(s.level, daylight, s.automatic).power],
    [
      sum(desks, d => d.watts),
      sum(desks, (d, i) => (s.asleep[i] ? d.sleep : d.watts)),
    ],
    [sum(loads, d => d.watts), sum(loads, d => (s.eco ? d.eco : d.watts))],
    [
      sum(circuits, d => d.watts),
      sum(circuits, d => (s.trim && !d.critical ? 0 : d.watts)),
    ],
  ];
  const before = sum(rows, x => x[0]),
    after = sum(rows, x => x[1]);
  return {
    rows,
    before,
    after,
    saved: before - after,
    percent: Math.round((100 * (before - after)) / before),
  };
}
export function sync(s) {
  if (s.synced || ![0, 1, 2, 3].every(n => done(s, n))) return false;
  s.synced = true;
  return true;
}
