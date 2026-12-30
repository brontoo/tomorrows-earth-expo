/** A browser souvenir, independent of any signed-in student's passport. */
const key = "sevenEmirates:beforeTheFlood:best:v1";
export function floodBest(): number {
  try {
    const value = localStorage.getItem(key);
    return value && /^[123]$/.test(value) ? Number(value) : 0;
  } catch {
    return 0;
  }
}

export function saveFloodWin(stars: number): number {
  if (!Number.isInteger(stars) || stars < 1 || stars > 3) return 0;
  try {
    const best = floodBest();
    if (best >= stars) return best;
    localStorage.setItem(key, String(stars));
    return floodBest();
  } catch {
    return 0;
  }
}
