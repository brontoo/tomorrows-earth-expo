import { stations, count, initialPower, power, unlocked } from "./shift.js";

// Only a successful sync makes this a completed shift. Calibration errors
// affect shields, but they do not switch off a protected system.
export function report(s) {
  const won = s.end === "won" && s.done.has("sync") && unlocked(s);
  const first = stations.filter(
    n => n.save && s.solved.has(n.id) && !s.retried.has(n.id)
  ).length;
  const awards = [won, won && !s.safetyFault, won && first === 5];
  const watts = initialPower - power(s);
  return {
    won,
    awards,
    first,
    fixes: count(s),
    stars: awards.filter(Boolean).length,
    watts,
    percent: Math.round((watts * 100) / initialPower),
    before: (initialPower / 1000).toFixed(3),
    after: (power(s) / 1000).toFixed(3),
  };
}
