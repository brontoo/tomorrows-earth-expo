// A game souvenir on this browser, independent of verified school records.
const key = "sevenEmirates:fujairah2050:best:v1";
export function fujairahBest(): number {
  try {
    const value = localStorage.getItem(key);
    return value && /^[123]$/.test(value) ? Number(value) : 0;
  } catch {
    return 0;
  }
}
export function saveFujairahWin(stars: number): number {
  if (!Number.isInteger(stars) || stars < 1 || stars > 3) return 0;
  try {
    const best = fujairahBest();
    if (best >= stars) return best;
    localStorage.setItem(key, String(stars));
    return fujairahBest();
  } catch {
    return 0;
  }
}
