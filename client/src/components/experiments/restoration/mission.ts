export type Position = { x: number; z: number };
export type Tool =
  "gloves" | "grabber" | "net" | "kit" | "wrench" | "spade" | "radio";
export const tools: Record<Tool, string> = {
  gloves: "Protective gloves",
  grabber: "Litter grabber",
  net: "Collection net",
  kit: "Sampling kit",
  wrench: "Maintenance wrench",
  spade: "Planting spade",
  radio: "Field radio",
};
export type WasteKind = "plastic" | "metal" | "glass" | "gear";
type PlaceKind =
  | "station"
  | "sorting"
  | "nursery"
  | "dock"
  | "blockage"
  | "intake"
  | "pipe"
  | "sample"
  | "waste"
  | "plot"
  | "wildlife"
  | "review";
type Site = Position & {
  id: string;
  label: string;
  kind: PlaceKind;
  zone?: "damaged" | "healthy" | "mudflat";
};
type Waste = Site & {
  kind: "waste";
  category: WasteKind;
  tool: Tool;
  afloat?: true;
  sensitive?: true;
};
export const start: Position = { x: -5, z: 11 };
export const range = 2.3;
export const waste: Waste[] = [
  {
    id: "bottle",
    kind: "waste",
    label: "Discarded plastic bottle",
    x: -6,
    z: 3,
    category: "plastic",
    tool: "gloves",
  },
  {
    id: "can",
    kind: "waste",
    label: "Discarded metal can",
    x: -8,
    z: 0,
    category: "metal",
    tool: "grabber",
  },
  {
    id: "glass",
    kind: "waste",
    label: "Glass in the breathing roots",
    x: -4.5,
    z: -3,
    category: "glass",
    tool: "grabber",
    sensitive: true,
  },
  {
    id: "wrapping",
    kind: "waste",
    label: "Plastic film at the mudflat",
    x: 5.5,
    z: -12,
    category: "plastic",
    tool: "gloves",
  },
  {
    id: "floating",
    kind: "waste",
    label: "Floating plastic",
    x: 0.8,
    z: 1.5,
    category: "plastic",
    tool: "net",
    afloat: true,
  },
  {
    id: "line",
    kind: "waste",
    label: "Abandoned fishing line",
    x: -0.8,
    z: -5.5,
    category: "gear",
    tool: "net",
    afloat: true,
  },
];
export const sites: Site[] = [
  { id: "station", label: "Equipment locker", kind: "station", x: -7.8, z: 10 },
  { id: "sort", label: "Waste sorting cart", kind: "sorting", x: -5.2, z: 7 },
  {
    id: "nursery",
    label: "Native seedling nursery",
    kind: "nursery",
    x: -9,
    z: -15.1,
  },
  { id: "dock", label: "Maintenance kayak", kind: "dock", x: -3.8, z: 4 },
  {
    id: "blockage",
    label: "Blocked tidal inlet",
    kind: "blockage",
    x: -3.5,
    z: -10,
  },
  { id: "intake", label: "Stormwater outfall", kind: "intake", x: 5.4, z: 8 },
  { id: "pipe", label: "Runoff treatment pad", kind: "pipe", x: 8, z: 3 },
  {
    id: "sample",
    label: "Estuary sampling station",
    kind: "sample",
    x: 4.6,
    z: -5,
  },
  {
    id: "plot-a",
    label: "Eroded planting plot A",
    kind: "plot",
    zone: "damaged",
    x: -5.2,
    z: -13,
  },
  {
    id: "plot-b",
    label: "Eroded planting plot B",
    kind: "plot",
    zone: "damaged",
    x: -5.4,
    z: -17.5,
  },
  {
    id: "plot-c",
    label: "Healthy regenerating stand",
    kind: "plot",
    zone: "healthy",
    x: -9.8,
    z: -8,
  },
  {
    id: "plot-d",
    label: "Open feeding mudflat",
    kind: "plot",
    zone: "mudflat",
    x: 4.1,
    z: -15.5,
  },
  {
    id: "wildlife",
    label: "Entangled coastal bird",
    kind: "wildlife",
    x: 5.5,
    z: -9,
  },
  {
    id: "review",
    label: "Operations station",
    kind: "review",
    x: -8.9,
    z: 6.7,
  },
  ...waste,
];
export const plots = sites.filter(site => site.kind === "plot");
export const trees: Position[] = [
  { x: -9.9, z: -10.1 },
  { x: -11.5, z: -12.3 },
  { x: -11.3, z: -5.9 },
  { x: -11, z: -1 },
  { x: -11.8, z: 2.5 },
  { x: -8.8, z: -5.2 },
  { x: -10.1, z: -19.9 },
  { x: -7, z: -21.5 },
  { x: -3.9, z: -19.8 },
  { x: -6.3, z: -23 },
  { x: 9.9, z: -18.8 },
  { x: 10.7, z: -15 },
  { x: 12.1, z: -10 },
  { x: 10.9, z: -7.2 },
  { x: 11.6, z: -3.2 },
  { x: 9.5, z: -20.7 },
  { x: 12.7, z: 0 },
  { x: 12.8, z: 4 },
  { x: 11.9, z: 7.7 },
  { x: 9.8, z: 10.9 },
  { x: 6.9, z: -19.3 },
  { x: 3.8, z: -21 },
  { x: 12, z: -21.7 },
  { x: -12, z: -17 },
];
const buildings = [
  { x: -8.9, z: 7.1, r: 1.12 },
  { x: -9, z: -15.8, r: 0.65 },
  { x: 8.8, z: 4.0, r: 0.7 },
];
export const target = (id: string) => sites.find(site => site.id === id);
export const dist = (a: Position, b: Position) =>
  Math.hypot(a.x - b.x, a.z - b.z);
export const bridge = (z: number) =>
  Math.abs(z - 1.2) < 0.95 || Math.abs(z + 18.5) < 0.94;
export function canMove(position: Position, boat: boolean, open: boolean) {
  const { x, z } = position;
  if (x < -13 || x > 13 || z < -23 || z > 13) return false;
  if (boat) return Math.abs(x) < 3.45 && (open || z > -9.4);
  if (Math.abs(x) < 3.35 && !bridge(z)) return false;
  return (
    !trees.some(tree => dist(position, tree) < 0.69) &&
    !buildings.some(item => dist(position, item) < item.r)
  );
}

export type Part = "straight" | "elbow" | "elbow-left" | "settle" | "filter";
export const parts: Record<Part, string> = {
  straight: "Pipe",
  elbow: "Right-turn elbow",
  "elbow-left": "Left-turn elbow",
  settle: "Sediment chamber",
  filter: "Media treatment bed",
};
export type Cell = { part: Part; turn: number };
export type Board = Record<number, Cell | undefined>;
const steps = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
export function flow(board: Board): number[] | null {
  // Grid is 4 by 3. The inlet points east from (0,0). The coastal outfall receives from west at (3,2).
  let x = 1,
    y = 0,
    incoming = 3,
    stage = 0;
  const visited: number[] = [];
  while (x >= 0 && x < 4 && y >= 0 && y < 3) {
    const index = y * 4 + x;
    if (index === 11)
      return incoming === 3 &&
        stage === 2 &&
        visited.length === Object.values(board).filter(Boolean).length
        ? visited
        : null;
    if (index === 0 || visited.includes(index)) return null;
    const cell = board[index];
    if (!cell) return null;
    const inlet = (3 + cell.turn) % 4;
    const outlet =
      ((cell.part === "elbow" ? 2 : cell.part === "elbow-left" ? 0 : 1) +
        cell.turn) %
      4;
    if (incoming !== inlet) return null;
    if (cell.part === "settle") {
      if (stage !== 0) return null;
      stage = 1;
    }
    if (cell.part === "filter") {
      if (stage !== 1) return null;
      stage = 2;
    }
    visited.push(index);
    x += steps[outlet][0];
    y += steps[outlet][1];
    incoming = (outlet + 2) % 4;
  }
  return null;
}
type Plot =
  "surveyed" | "excluded" | "prepared" | "planted" | "protected" | "monitored";
export type State = {
  phase: "brief" | "active" | "paused" | "ended";
  duration: number;
  spent: number;
  since: number;
  ended: "time" | "submitted" | null;
  bag: string[];
  disposed: string[];
  packed: string[];
  tool: Tool | null;
  stocked: boolean;
  boat: boolean;
  opened: boolean;
  outfall: boolean;
  preSample: boolean;
  baselineWater: number | null;
  followupWater: number | null;
  postSample: boolean;
  board: Board;
  tested: boolean;
  plots: Record<string, Plot | undefined>;
  seedlings: number;
  supply: number;
  replants: number;
  nutrient: boolean;
  nutrientSurveyed: boolean;
  stakes: number;
  reportedAt: number | null;
  contained: boolean;
  disturbed: number;
  trips: number;
  wrongSort: number;
  evidence: boolean;
  log: string[];
  note: string;
};
export function initial(duration = 30): State {
  return {
    phase: "brief",
    duration,
    spent: 0,
    since: 0,
    ended: null,
    bag: [],
    disposed: [],
    packed: [],
    tool: null,
    stocked: false,
    boat: false,
    opened: false,
    outfall: false,
    preSample: false,
    baselineWater: null,
    followupWater: null,
    postSample: false,
    board: {},
    tested: false,
    plots: {},
    seedlings: 0,
    supply: 2,
    replants: 0,
    nutrient: false,
    nutrientSurveyed: false,
    stakes: 2,
    reportedAt: null,
    contained: false,
    disturbed: 0,
    trips: 0,
    wrongSort: 0,
    evidence: false,
    log: [],
    note: "Collect your equipment at the locker.",
  };
}
export const remaining = (s: State, now: number) =>
  Math.max(
    0,
    s.duration * 60_000 -
      s.spent -
      (s.phase === "active" ? Math.max(0, now - s.since) : 0)
  );
export const activeElapsed = (s: State, now: number) =>
  s.duration * 60_000 - remaining(s, now);
export const responseDone = (s: State, now: number) =>
  s.reportedAt !== null && activeElapsed(s, now) - s.reportedAt >= 15_000;
export function ecology(s: State, now: number) {
  const litter = waste.length - s.disposed.length;
  const tidal = s.opened ? 84 : 24;
  const water = Math.min(100, 34 + (s.opened ? 13 : 0) + (s.tested ? 37 : 0));
  const plantCount = Object.values(s.plots).filter(
    p => p === "planted" || p === "protected" || p === "monitored"
  ).length;
  const secured = Object.values(s.plots).filter(
    p => p === "protected" || p === "monitored"
  ).length;
  const habitat = Math.max(
    0,
    48 + (s.opened ? 15 : 0) + secured * 6 - s.disturbed * 7
  );
  const floatingRemoved = waste.filter(
    w => w.afloat && s.disposed.includes(w.id)
  ).length;
  const safety = Math.max(
    0,
    Math.min(
      100,
      28 +
        floatingRemoved * 8 +
        (s.contained ? 10 : 0) +
        (responseDone(s, now) ? 16 : 0) +
        Math.round((water - 34) * 0.37) -
        s.disturbed * 4
    )
  );
  return { litter, tidal, water, habitat, safety, plantCount, secured };
}
export function outcomes(s: State, now: number) {
  const e = ecology(s, now);
  const excluded = Object.values(s.plots).filter(p => p === "excluded").length;
  const monitored = Object.values(s.plots).filter(
    p => p === "monitored"
  ).length;
  const scores = [
    Math.round((s.disposed.length / waste.length) * 20),
    (s.opened ? 10 : 0) +
      (s.tested ? 12 : 0) +
      (s.preSample && s.postSample ? 3 : 0),
    Math.max(
      0,
      Math.min(
        20,
        e.secured * 4 + excluded * 4 + monitored * 2 - s.disturbed * 3
      )
    ),
    Math.min(
      15,
      (responseDone(s, now) ? 8 : 0) +
        (s.contained ? 3 : 0) +
        (e.safety >= 70 ? 4 : 0)
    ),
    (s.outfall ? 2 : 0) + (s.nutrient ? 2 : 0) + (s.evidence ? 6 : 0),
    Math.max(
      0,
      (s.spent > 0 || s.phase === "active" ? 4 : 0) +
        (remaining(s, now) > s.duration * 60000 * 0.1 ? 4 : 0) +
        2 -
        s.wrongSort -
        Math.max(0, s.trips - 2) -
        s.replants
    ),
  ];
  const complete =
    s.disposed.length === waste.length &&
    s.opened &&
    s.tested &&
    s.preSample &&
    s.postSample &&
    monitored >= 2 &&
    excluded >= 2 &&
    s.contained &&
    responseDone(s, now) &&
    s.evidence;
  return {
    score: scores.reduce((sum, value) => sum + value, 0),
    scores,
    complete,
    ...e,
  };
}
export function future(s: State, now: number, months: 6 | 12 | 36) {
  const e = ecology(s, now);
  const change =
    s.opened && s.tested
      ? months === 6
        ? 4
        : months === 12
          ? 9
          : 18
      : months === 6
        ? -2
        : months === 12
          ? -4
          : -7;
  return {
    habitat: Math.max(0, Math.min(100, e.habitat + change)),
    established: e.secured,
    label:
      s.opened && s.tested
        ? "Recovery possible if tidal exchange and runoff treatment are maintained."
        : "Persistent water or tidal stress could limit both planting and natural regeneration.",
  };
}
export type Command =
  | { type: "begin" | "pause" | "resume" | "tick"; now: number }
  | { type: "choose"; now: number; tool: Tool }
  | {
      type: "act";
      now: number;
      pos: Position;
      id: string;
      verb: string;
      value?: string;
      cell?: number;
      part?: Part;
      turn?: number;
    };

function result(
  s: State,
  note: string,
  patch: Partial<State> = {},
  cost = 0
): State {
  return {
    ...s,
    ...patch,
    spent: s.spent + cost * 1000,
    note,
    log: [note, ...s.log].slice(0, 16),
  };
}
function finish(s: State, now: number, reason: "time" | "submitted"): State {
  return { ...s, spent: activeElapsed(s, now), phase: "ended", ended: reason };
}
export function mission(s: State, c: Command): State {
  if (s.phase === "active" && remaining(s, c.now) === 0)
    return finish(s, c.now, "time");
  if (c.type === "begin" && s.phase === "brief")
    return { ...s, phase: "active", since: c.now };
  if (c.type === "pause" && s.phase === "active")
    return { ...s, phase: "paused", spent: activeElapsed(s, c.now) };
  if (c.type === "resume" && s.phase === "paused")
    return { ...s, phase: "active", since: c.now };
  if (s.phase !== "active") return s;
  if (c.type === "choose")
    return s.stocked
      ? { ...s, tool: c.tool }
      : result(s, "Pick up your field kit at the equipment locker.");
  if (c.type !== "act") return s;
  const item = target(c.id);
  if (!item || dist(item, c.pos) > range)
    return result(s, "Move closer to use this site.");
  const { verb, value } = c;
  const needs = (tool: Tool) =>
    result(s, `Select ${tools[tool]} to carry out this activity.`);
  switch (item.kind) {
    case "station":
      return result(
        s,
        s.stocked
          ? "Field kit checked. Tools are available."
          : "Field kit collected. Select the tool that matches the job.",
        { stocked: true, tool: s.tool ?? "gloves" }
      );
    case "dock":
      return result(
        s,
        s.boat
          ? "Kayak secured. Continue on foot."
          : "Kayak launched. Use the collection net for floating debris.",
        { boat: !s.boat }
      );
    case "waste": {
      const object = waste.find(w => w.id === item.id)!;
      if (
        s.bag.includes(item.id) ||
        s.disposed.includes(item.id) ||
        s.packed.includes(item.id)
      )
        return s;
      if (Boolean(object.afloat) !== s.boat)
        return result(
          s,
          object.afloat
            ? "Launch the kayak and approach with the collection net."
            : "Go ashore to reach this object."
        );
      if (!s.stocked || s.tool !== object.tool)
        return object.sensitive && s.tool === "gloves"
          ? result(
              s,
              "Root disturbance recorded. Reach into the root field with the grabber.",
              { disturbed: s.disturbed + 1 },
              4
            )
          : needs(object.tool);
      if (s.bag.length === 3)
        return result(s, "Carrier full. Sort the load at the waste cart.");
      return result(
        s,
        `${item.label} collected.`,
        { bag: [...s.bag, item.id] },
        3
      );
    }
    case "sorting": {
      if (verb === "haul") {
        if (!s.packed.length)
          return result(s, "Sort waste into the cart before dispatching it.");
        return result(
          s,
          "Sorted waste cart dispatched to the licensed collection point.",
          {
            disposed: [...s.disposed, ...s.packed],
            packed: [],
            trips: s.trips + 1,
          },
          5
        );
      }
      const object = waste.find(w => w.id === value);
      if (!object || !s.bag.includes(object.id)) return s;
      if (object.category !== verb)
        return result(
          s,
          "Wrong waste stream. Inspect the item and choose the matching container.",
          { wrongSort: s.wrongSort + 1 },
          4
        );
      return result(
        s,
        `Sorted into the ${verb} container.`,
        {
          bag: s.bag.filter(id => id !== value),
          packed: [...s.packed, object.id],
        },
        2
      );
    }
    case "blockage":
      if (s.tool !== "wrench") return needs("wrench");
      return s.opened
        ? s
        : result(
            s,
            "The obstruction is clear. Tidal exchange can resume through the natural inlet.",
            { opened: true },
            8
          );
    case "intake":
      if (s.tool !== "kit") return needs("kit");
      return s.outfall
        ? s
        : result(
            s,
            "Runoff source confirmed. Collect and treat the stormwater before discharge.",
            { outfall: true },
            5
          );
    case "sample":
      if (s.tool !== "kit") return needs("kit");
      return s.tested
        ? result(
            s,
            "Follow-up sample logged after treatment. Compare the two observations at Operations.",
            { postSample: true, followupWater: ecology(s, c.now).water },
            5
          )
        : result(
            s,
            "Baseline sample logged. Loose litter and runoff are separate pressures.",
            {
              preSample: true,
              baselineWater: s.baselineWater ?? ecology(s, c.now).water,
            },
            5
          );
    case "pipe":
      if (s.tool !== "wrench") return needs("wrench");
      if (verb === "pipe-test") {
        if (!s.preSample || !s.outfall)
          return result(
            s,
            "First log a baseline water sample and identify the runoff outfall."
          );
        if (!flow(s.board))
          return result(
            s,
            "No valid flow. Check port direction and route through sediment pretreatment before media treatment.",
            {},
            5
          );
        return s.tested
          ? s
          : result(
              s,
              "Flow test passed. Treated runoff has an outlet and the modelled pollutant pressure falls.",
              { tested: true },
              9
            );
      }
      if (
        c.cell === undefined ||
        ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(c.cell)
      )
        return s;
      if (s.tested) return result(s, "The tested treatment line is operating.");
      if (verb === "pipe-remove")
        return result(
          s,
          "Component returned to the supply rack.",
          { board: { ...s.board, [c.cell]: undefined } },
          1
        );
      if (!c.part || ![0, 1, 2, 3].includes(c.turn ?? -1)) return s;
      if (
        Object.entries(s.board).filter(
          ([key, tile]) => Number(key) !== c.cell && tile?.part === c.part
        ).length >= (c.part === "elbow" || c.part === "straight" ? 2 : 1)
      )
        return result(s, "That component type is out of stock.");
      return result(
        s,
        "Component seated. Its arrow shows the permitted flow direction.",
        { board: { ...s.board, [c.cell]: { part: c.part, turn: c.turn! } } },
        2
      );
    case "nursery":
      if (!s.stocked)
        return result(s, "Collect the field kit before handling seedlings.");
      if (verb === "replenish")
        return s.supply
          ? result(s, "Use the current tray first.")
          : result(
              s,
              "One additional native seedling is available. Replacement use counts toward efficiency.",
              { supply: 1, replants: s.replants + 1 },
              7
            );
      if (!s.supply || s.seedlings >= 2)
        return result(
          s,
          s.seedlings >= 2
            ? "Seedling carrier full."
            : "The nursery tray is empty."
        );
      return result(
        s,
        "Loaded one locally appropriate grey mangrove seedling.",
        { seedlings: s.seedlings + 1, supply: s.supply - 1 },
        5
      );
    case "plot": {
      const progress = s.plots[item.id];
      const set = (p: Plot) => ({ ...s.plots, [item.id]: p });
      if (verb === "survey") {
        if (s.tool !== "kit") return needs("kit");
        const reading =
          item.zone === "healthy"
            ? "Natural regeneration present. Leave this stand alone."
            : item.zone === "mudflat"
              ? "Open mudflat and feeding habitat. Leave it unplanted."
              : "Sheltered former mangrove ground. Suitable elevation and sediment in this scenario after tidal exchange is restored.";
        return result(
          s,
          reading,
          { plots: progress ? s.plots : set("surveyed") },
          3
        );
      }
      if (verb === "nutrient") {
        if (s.tool !== "kit") return needs("kit");
        return s.nutrientSurveyed
          ? s
          : result(
              s,
              "The screening found no evidence of nutrient limitation. Record the justified decision.",
              { nutrientSurveyed: true },
              3
            );
      }
      if (verb === "nutrient-decision") {
        if (!s.nutrientSurveyed)
          return result(
            s,
            "Assess nutrients before recommending an intervention."
          );
        if (value !== "withhold")
          return result(
            s,
            "Unnecessary additions could harm water quality. Reconsider the evidence.",
            {},
            3
          );
        return s.nutrient
          ? s
          : result(
              s,
              "Nutrients withheld. Current evidence does not justify adding fertilizer.",
              { nutrient: true },
              2
            );
      }
      if (!progress)
        return result(
          s,
          "Survey tidal elevation and sediment with the sampling kit first."
        );
      if (verb === "exclude")
        return item.zone !== "damaged" && progress === "surveyed"
          ? result(
              s,
              "Recorded for protection and natural processes.",
              { plots: set("excluded") },
              3
            )
          : s;
      if (item.zone !== "damaged")
        return result(
          s,
          "This intervention would disturb valuable habitat. Protect this area instead.",
          { disturbed: s.disturbed + 1 },
          5
        );
      if (verb === "prepare" && progress === "surveyed") {
        if (!s.opened)
          return result(s, "Restore tidal exchange before preparing soil.");
        if (s.tool !== "spade") return needs("spade");
        return result(
          s,
          "Prepared a spaced planting position on the eligible plot.",
          { plots: set("prepared") },
          6
        );
      }
      if (verb === "plant" && progress === "prepared") {
        if (s.tool !== "spade") return needs("spade");
        if (!s.seedlings)
          return result(s, "Carry a grey mangrove seedling from the nursery.");
        return result(
          s,
          "Seedling planted. Establishment will require follow-up.",
          { plots: set("planted"), seedlings: s.seedlings - 1 },
          7
        );
      }
      if (verb === "protect" && progress === "planted") {
        if (!s.stakes)
          return result(s, "Collect replacement buffer markers at Operations.");
        return result(
          s,
          "Marked a buffer to protect the new seedling.",
          { plots: set("protected"), stakes: s.stakes - 1 },
          4
        );
      }
      if (verb === "monitor" && progress === "protected") {
        if (s.tool !== "kit") return needs("kit");
        return result(
          s,
          "Initial condition recorded. Long-term survival remains uncertain.",
          { plots: set("monitored") },
          4
        );
      }
      return result(s, "Follow the next field step for this plot.");
    }
    case "wildlife":
      if (verb === "handle")
        return result(
          s,
          "Unsafe approach recorded. Keep clear of the bird and notify trained responders.",
          { disturbed: s.disturbed + 1 },
          5
        );
      if (verb === "buffer")
        return s.contained
          ? s
          : result(
              s,
              "An exclusion buffer keeps visitors clear of the feeding and response area.",
              { contained: true },
              4
            );
      if (s.tool !== "radio") return needs("radio");
      return s.reportedAt !== null
        ? s
        : result(
            s,
            "Location and entanglement reported. A trained wildlife team will respond.",
            { reportedAt: activeElapsed(s, c.now) },
            3
          );
    case "review":
      if (verb === "resupply") {
        if (s.stakes > 0)
          return result(
            s,
            "Use the current buffer markers before drawing replacements."
          );
        return result(
          s,
          "Collected two spare buffer markers from Operations.",
          { stakes: 2, replants: s.replants + 1 },
          6
        );
      }
      if (verb === "evidence") {
        if (!s.preSample || !s.postSample)
          return result(
            s,
            "Collect the baseline and follow-up samples before interpreting results."
          );
        if (value !== "both")
          return result(
            s,
            "Compare the two records. Removal reduces solid waste and treatment addresses runoff pressure separately.",
            {},
            4
          );
        return result(
          s,
          "Assessment recorded. Litter removal and runoff treatment addressed different pressures.",
          { evidence: true },
          3
        );
      }
      if (verb === "submit") return finish(s, c.now, "submitted");
      return s;
  }
}

export function objective(s: State, now: number) {
  if (!s.stocked) return "Collect equipment from the locker";
  if (!s.preSample) return "Collect the baseline water sample";
  if (!s.outfall) return "Trace runoff to the stormwater outfall";
  if (!s.opened) return "Clear the blocked tidal inlet";
  if (!s.tested) return "Assemble and test the treatment line";
  if (!s.postSample) return "Collect a follow-up water sample";
  if (s.disposed.length < waste.length)
    return "Collect, sort and dispatch the remaining waste";
  if (plots.some(p => p.zone === "damaged" && s.plots[p.id] !== "monitored"))
    return "Assess, plant, protect and monitor eligible plots";
  if (plots.some(p => p.zone !== "damaged" && s.plots[p.id] !== "excluded"))
    return "Identify sites to leave unplanted";
  if (!s.contained || !responseDone(s, now))
    return "Protect the bird and coordinate professional response";
  return "Complete the assessment at Operations";
}
