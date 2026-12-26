// The live chart remains on its source desk until the worker sits down.
// Read this same assignment from the renderer, evidence card and answer key.
function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}
export function staffAt(s) {
  const elapsed = s.clock + s.schedule;
  const cycle = Math.floor(elapsed / 24);
  const from = cycle % 2 ? 4 - s.desk : s.desk;
  const time = (elapsed % 24) - 18;
  const progress = ease((time - 1) / 4);
  const direction = (from === 1 ? 1 : -1) * (time >= 0 ? 1 : -1);
  const desk = time >= 5.45 ? 4 - from : from;
  const x = from === 1 ? 466 + progress * 326 : 792 - progress * 326;
  const frame =
    time <= 0 || time >= 6
      ? 40 + (Math.floor(s.clock * 9) % 20)
      : time < 1 || time >= 5
        ? 100 + Math.round(23 * (time < 1 ? time : 6 - time))
        : 124 + (Math.floor(progress * 144) % 36);
  const standing = ease(Math.min(time, 6 - time));
  const visit = (s.clock + s.visit) % 24;
  // Enter, join the discussion briefly, then return to the water station.
  const passage = visit < 12 ? visit : 24 - visit;
  const corridor = Math.max(0, Math.min(1, (passage - 1) / 6.5));
  const u =
    corridor < 0.1
      ? corridor ** 2 / 0.18
      : corridor > 0.9
        ? 1 - (1 - corridor) ** 2 / 0.18
        : (corridor - 0.05) / 0.9;
  const walkerX = 1172 - 617 * u;
  const meeting = walkerX < 624;
  return { desk, frame, x, standing, direction, walkerX, meeting, visit, u };
}
