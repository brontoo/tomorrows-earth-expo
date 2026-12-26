/** A browser souvenir, independent of any signed-in student's passport. */
const key = "sevenEmirates:powerUnderPressure:best:v1";
export function dubaiBest(): number {
  try {
    const value = localStorage.getItem(key);
    return value && /^[123]$/.test(value) ? Number(value) : 0;
  } catch {
    return 0;
  }
}

export function saveDubaiWin(stars: number): number {
  if (!Number.isInteger(stars) || stars < 1 || stars > 3) return 0;
  try {
    const best = dubaiBest();
    if (best >= stars) return best;
    localStorage.setItem(key, String(stars));
    return dubaiBest();
  } catch {
    return 0;
  }
}
