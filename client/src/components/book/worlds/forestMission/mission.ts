import { forestChannel } from "../forestTerrain";

export const DURATION = 300_000;
export const STREAK_WINDOW = 20_000;
export const REACH = 2.85;
export type Position = { x: number; z: number };
export const START = { x: forestChannel(17) - 6.4, z: 17 };
export const stations = [
  {
    bank: "west",
    name: "Runoff Trail",
    z: 15.1,
    offset: 6.15,
    kind: "runoff",
    discovery: "Cloudy water leads back to a blocked stormwater outlet.",
    repair: "Remove the outlet blockage",
    result: "The outlet flows again. The silt plume here starts to fade.",
  },
  {
    bank: "west",
    name: "Plastic Snare",
    z: 12.9,
    offset: 7.6,
    kind: "litter",
    discovery: "Loose packing straps can trap shore animals.",
    repair: "Collect the discarded straps",
    result: "The straps are gone and the bank is safer for wildlife.",
  },
  {
    bank: "east",
    name: "Silt Trap",
    z: 10.6,
    offset: 6.05,
    kind: "runoff",
    discovery: "A broken silt screen lets sediment wash into the creek.",
    repair: "Reset the silt screen",
    result: "The repaired screen catches sediment before it reaches the water.",
  },
  {
    bank: "east",
    name: "Clearwater Bend",
    z: 8.25,
    offset: 6.2,
    kind: "runoff",
    discovery:
      "A clogged treatment bed is still feeding cloudy water into the bend.",
    repair: "Clear the treatment bed",
    result: "The main channel clears as less muddy runoff reaches it.",
  },
  {
    bank: "west",
    name: "Breathing Roots",
    z: 5.85,
    offset: 6.05,
    kind: "habitat",
    discovery:
      "Grey mangrove roots take in oxygen above the mud. Foot traffic can crush them.",
    repair: "Mark a no-step buffer",
    result: "A visible buffer protects the exposed roots.",
  },
  {
    bank: "west",
    name: "Tidal Gate",
    z: 3.55,
    offset: 6,
    kind: "runoff",
    discovery: "Downed debris keeps the tide from reaching the shallows.",
    repair: "Reopen the tidal passage",
    result: "Water reaches more of the shallow margin again.",
  },
  {
    bank: "east",
    name: "Turtle Rescue",
    z: 1.1,
    offset: 6.15,
    kind: "turtle",
    discovery:
      "A hawksbill turtle is tangled in drifting plastic rings on the mudflat.",
    repair: "Free the turtle",
    result: "The turtle slips back into the creek, rings removed.",
  },
  {
    bank: "east",
    name: "Nursery Channel",
    z: -1.15,
    offset: 6.05,
    kind: "habitat",
    discovery: "Juvenile fish use roots and tidal channels as shelter.",
    repair: "Open the nursery connection",
    result: "Mullet return to the shallows and crabs reappear on the banks.",
  },
  {
    bank: "west",
    name: "Shorebird Haven",
    z: -3.65,
    offset: 7.15,
    kind: "habitat",
    discovery:
      "Wading birds need quiet shallows where they can feed undisturbed.",
    repair: "Mark a quiet feeding area",
    result: "Coastal birds return to the protected shallows.",
  },
  {
    bank: "west",
    name: "Seedling Plot",
    z: -6.3,
    offset: 6.15,
    kind: "plant",
    discovery:
      "A surveyed creek-edge plot has suitable shelter and tidal flow.",
    repair: "Plant a grey mangrove seedling",
    result: "A seedling is now visible where you planted it.",
  },
  {
    bank: "east",
    name: "Young Mangroves",
    z: -8.8,
    offset: 7.15,
    kind: "plant",
    discovery:
      "New seedlings need room to establish and protection from disturbance.",
    repair: "Protect the young mangroves",
    result: "The young stand gains a protective boundary.",
  },
  {
    bank: "east",
    name: "Living Creek",
    z: -11.35,
    offset: 6,
    kind: "habitat",
    discovery: "A healthy creek connects the water, mangroves and mudflat.",
    repair: "Record the recovery plan",
    result:
      "See how the habitat could recover over time if the work is maintained.",
  },
].map((station, id) => ({
  ...station,
  id,
  x:
    forestChannel(station.z) +
    (station.bank === "east" ? station.offset : -station.offset),
}));

export type MissionPhase =
  | "brief"
  | "active"
  | "paused"
  | "expired"
  | "restored";
export type Notice = {
  station: number;
  type: "discovery" | "repair";
  points: number;
};
export type Mission = {
  phase: MissionPhase;
  since: number;
  elapsed: number;
  found: number;
  fixed: number;
  score: number;
  combo: number;
  lastFixAt: number | null;
  notice: Notice | null;
};
export type Command =
  | { type: "start" | "pause" | "resume" | "tick"; now: number }
  | {
      type: "inspect" | "repair";
      now: number;
      station: number;
      position: Position;
    };
export const initial = (): Mission => ({
  phase: "brief",
  since: 0,
  elapsed: 0,
  found: 0,
  fixed: 0,
  score: 0,
  combo: 1,
  lastFixAt: null,
  notice: null,
});
export const activeTime = (s: Mission, now: number) =>
  Math.min(
    DURATION,
    s.elapsed + (s.phase === "active" ? Math.max(0, now - s.since) : 0)
  );
export const remaining = (s: Mission, now: number) =>
  DURATION - activeTime(s, now);
export const forestHealth = (s: Mission) =>
  Math.round(12 + (88 * s.fixed) / stations.length);
export const liveCombo = (s: Mission, now: number) =>
  s.phase === "active" &&
  s.lastFixAt !== null &&
  activeTime(s, now) - s.lastFixAt > STREAK_WINDOW
    ? 1
    : s.combo;
export const canReach = (position: Position, station: number) => {
  const target = stations[station];
  return (
    !!target &&
    Number.isFinite(position.x) &&
    Number.isFinite(position.z) &&
    Math.hypot(position.x - target.x, position.z - target.z) <= REACH
  );
};
export const WATER_HALF = 4.85;
export const canWalk = ({ x, z }: Position) =>
  Number.isFinite(x) &&
  Number.isFinite(z) &&
  z >= -15 &&
  z <= 20 &&
  x >= -16 &&
  x <= 16 &&
  Math.abs(x - forestChannel(z)) >= WATER_HALF;
export const canPaddle = ({ x, z }: Position) =>
  Number.isFinite(x) &&
  Number.isFinite(z) &&
  z >= -14.6 &&
  z <= 19.6 &&
  Math.abs(x - forestChannel(z)) <= WATER_HALF - 0.42;

export function advance(s: Mission, c: Command): Mission {
  const elapsed = activeTime(s, c.now);
  if (s.phase === "active" && elapsed >= DURATION)
    return { ...s, elapsed, phase: "expired" };
  if (c.type === "start" && s.phase === "brief")
    return { ...s, phase: "active", since: c.now };
  if (c.type === "resume" && s.phase === "paused")
    return { ...s, phase: "active", since: c.now };
  if (c.type === "pause" && s.phase === "active")
    return { ...s, phase: "paused", elapsed };
  if (
    s.phase !== "active" ||
    (c.type !== "inspect" && c.type !== "repair") ||
    c.station !== s.fixed ||
    !canReach(c.position, c.station)
  )
    return s;
  if (c.type === "inspect" && s.found === s.fixed)
    return {
      ...s,
      found: s.found + 1,
      score: s.score + 40,
      notice: { station: c.station, type: "discovery", points: 40 },
    };
  if (c.type !== "repair" || s.found !== s.fixed + 1) return s;
  const combo =
    s.lastFixAt !== null && elapsed - s.lastFixAt <= STREAK_WINDOW
      ? Math.min(3, s.combo + 1)
      : 1;
  const points = 80 * combo;
  const fixed = s.fixed + 1;
  const restored = fixed === stations.length;
  return {
    ...s,
    fixed,
    combo,
    lastFixAt: elapsed,
    score: s.score + points,
    phase: restored ? "restored" : s.phase,
    elapsed: restored ? elapsed : s.elapsed,
    notice: { station: c.station, type: "repair", points },
  };
}
