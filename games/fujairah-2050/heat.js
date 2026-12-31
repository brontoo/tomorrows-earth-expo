import { evaluate, limits } from "./resources.js";

// Illustrative demand at three moments, in the same classroom points as
// the planning exercise. Moving charging shifts the peak to a quieter hour.
export const hours = [8, 14, 19];
export const capacity = limits[1];
export const changes = [
  [0, -9, 0],
  [0, -7, -5],
  [8, -5, -10],
];
export function forecast(slots, designs, actions) {
  const city = evaluate(slots, designs);
  const load = city.totals[1];
  const before = [
    load - 10,
    load + 15 - (designs[0] === 1 ? 4 : 0) - (designs[1] === 1 ? 3 : 0),
    load + 9 - (designs[2] === 1 ? 5 : 0),
  ];
  const demand = before.map((v, hour) =>
    actions.reduce((sum, on, id) => sum + (on ? changes[id][hour] : 0), v)
  );
  const peak = Math.max(...demand);
  const worst = demand.indexOf(peak);
  const used = actions.filter(Boolean).length;
  const success = city.success && used <= 2 && peak <= capacity;
  return { before, demand, peak, worst, used, success };
}
