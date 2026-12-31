import { evaluate, limits } from "./resources.js";

// Pipes use clockwise connector bits, starting at north. A valid repair
// has one continuous run from the left inlet to the right outlet.
export const ports = [1, 2, 4, 8];
export function twist(mask) {
  return ((mask << 1) & 15) | (mask >> 3);
}
function neighbour(cell, port) {
  if ((port === 8 && cell % 3 === 0) || (port === 2 && cell % 3 === 2))
    return -1;
  return cell + [-3, 1, 3, -1][ports.indexOf(port)];
}
const routes = [
  [0, 1, 2, 5, 4, 3, 6, 7, 8],
  [0, 3, 6, 7, 4, 1, 2, 5, 8],
  [6, 7, 8, 5, 4, 3, 0, 1, 2],
  [6, 3, 0, 1, 4, 7, 8, 5, 2],
];
export function trace({ tiles, start, end }) {
  const fed = [];
  let cell = start,
    entry = 8;
  while (cell >= 0 && cell < 9 && !fed.includes(cell)) {
    if (!(tiles[cell] & entry)) break;
    fed.push(cell);
    const exit = tiles[cell] ^ entry;
    if (cell === end && exit === 2 && fed.length === 9)
      return { fed, complete: true };
    entry = twist(twist(exit));
    cell = neighbour(cell, exit);
  }
  return { fed, complete: false };
}
export function incident(slots, designs, previous = -1, random = Math.random) {
  const plan = evaluate(slots, designs);
  if (!plan.success) throw new Error("A balanced plan is required");
  const choose = list => list[Math.floor(random() * list.length)];
  const branch = choose([0, 1, 2].filter(i => i !== previous));
  const normal = plan.rows.map(row => row[2]);
  const loss =
    Math.max(6, limits[2] - plan.totals[2] + 2) + Math.floor(random() * 4);
  const live = normal.map((n, i) => n + (branch === i ? loss : 0));
  const route = choose(routes),
    start = route[0],
    end = route[8];
  const solution = Array(9).fill(0);
  route.forEach((cell, i) => {
    const edge = next => ports.find(p => neighbour(cell, p) === next);
    solution[cell] =
      (i ? edge(route[i - 1]) : 8) | (i === 8 ? 2 : edge(route[i + 1]));
  });
  const tiles = solution.slice(),
    order = route.slice();
  const count = 4 + Math.floor(random() * 3);
  for (let n = 0; n < count; n++) {
    const [i] = order.splice(Math.floor(random() * order.length), 1);
    const turns =
      tiles[i] === 5 || tiles[i] === 10 ? 1 : 1 + Math.floor(random() * 3);
    for (let j = 0; j < turns; j++) tiles[i] = twist(tiles[i]);
  }
  return {
    start,
    end,
    solution,
    tiles,
    route,
    original: tiles.slice(),
    normal,
    live,
    loss,
    branch,
    total: plan.totals[2],
  };
}
