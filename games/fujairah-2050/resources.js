// Classroom points in the order cost, grid electricity, fresh water, emissions.
// These are targets for a draft plan, not prices or measurements for Fujairah.
export const limits = [100, 60, 40, 25];
export const projects = [
  [
    [34, 26, 21, 9],
    [42, 17, 21, 6],
    [39, 26, 13, 8],
  ],
  [
    [25, 20, 18, 9],
    [32, 13, 16, 6],
    [31, 20, 10, 7],
  ],
  [
    [21, 23, 6, 9],
    [29, 13, 6, 5],
    [25, 22, 2, 6],
  ],
];
export function evaluate(slots, choices) {
  const rows = slots.map((slot, id) => {
    if (slot < 0) return [0, 0, 0, 0];
    const values = projects[id][choices[id]].slice();
    // More shopping trips by car or a detour into the neighbourhood.
    if ((id === 1 && slot === 4) || (id === 2 && slot === 3)) values[3] += 2;
    return values;
  });
  const totals = limits.map((_, i) =>
    rows.reduce((sum, row) => sum + row[i], 0)
  );
  const over = limits.map((max, i) => Math.max(0, totals[i] - max));
  const ok = !over.some(Boolean);
  const complete = slots.every(i => i >= 0);
  return { rows, totals, over, ok, complete, success: ok && complete };
}
// Find the fewest design changes that work, reserving room for unbuilt projects.
// Students only receive one hint at a time, and keep control of their plan.
export function hint(slots, choices) {
  const future = slots.slice();
  future[0] = 1;
  if (future[1] < 0) future[1] = slots[2] === 3 ? 4 : 3;
  future[2] = 7 - future[1];
  let best = null;
  for (let i = 0; i < 27; i++) {
    const candidate = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
    if (!evaluate(future, candidate).ok) continue;
    const changes = candidate.map((v, j) => v !== choices[j] && slots[j] >= 0);
    const score = changes.filter(Boolean).length;
    if (!best || score < best.score) best = { score, changes, candidate };
  }
  if (!best || !best.score) return null;
  const indices = [0, 1, 2].filter(j => best.changes[j]);
  const severity = j => {
    const next = choices.slice();
    next[j] = best.candidate[j];
    return evaluate(slots, next).over.reduce(
      (sum, v, i) => sum + v / limits[i],
      0
    );
  };
  const id = indices.sort((a, b) => severity(a) - severity(b))[0];
  return [id, best.candidate[id]];
}

// Preserve the design IDs used by scoring and equipment. Draw distinct card
// orders for the three projects, then keep them fixed for the whole run.
export function deal(previous = [], random = Math.random) {
  const permutations = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ];
  const result = [];
  for (let id = 0; id < projects.length; id++) {
    const pool = permutations.filter(
      order => !result.includes(order) && order.join() !== previous[id]?.join()
    );
    result.push(pool[Math.floor(random() * pool.length)]);
  }
  return result;
}

// Count legal completions, keeping all confirmed or previewed sites and
// designs fixed. Include both possible layouts when neither lot is taken.
export function routes(slots, choices) {
  let count = 0;
  for (const layout of [
    [1, 3, 4],
    [1, 4, 3],
  ]) {
    if (slots.some((slot, id) => slot >= 0 && layout[id] !== slot)) continue;
    for (let n = 0; n < 27; n++) {
      const design = [n % 3, Math.floor(n / 3) % 3, Math.floor(n / 9)];
      if (slots.some((slot, id) => slot >= 0 && choices[id] !== design[id]))
        continue;
      if (evaluate(layout, design).success) count++;
    }
  }
  return count;
}

// Early on favour flexibility. When several options allow the same number
// of completions, keep the most budget available for the neighbourhood.
export function compare(slots, values, active) {
  const options = projects[active].map((_, i) => {
    const trial = values.slice();
    trial[active] = i;
    return { result: evaluate(slots, trial), paths: routes(slots, trial) };
  });
  const most = Math.max(...options.map(o => o.paths));
  const leaders = options.filter(o => o.paths === most);
  if (most > 0) {
    const best = leaders.reduce((a, b) =>
      a.result.totals[0] < b.result.totals[0] ? a : b
    );
    best.reason = best.result.complete
      ? "cost"
      : leaders.length > 1
        ? "tie"
        : "flexibility";
  }
  return options;
}
