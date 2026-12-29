/** Local game keepsake only. The education API owns verified chapter stamps. */
export type PearlRecord = {
  history: boolean;
  survey: boolean;
  score: 9 | 12;
};
const key = "sevenEmirates:pearlDiver:best:v1";
function valid(value: unknown): value is PearlRecord {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<PearlRecord>;
  return (
    typeof data.history === "boolean" &&
    typeof data.survey === "boolean" &&
    (data.score === 9 || data.score === 12)
  );
}
export function readPearl(): PearlRecord | null {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || "null");
    return valid(data) ? data : null;
  } catch {
    return null;
  }
}
export function hasPearlStamp() {
  const record = readPearl();
  return record?.history && record.survey ? 3 : 0;
}
function rank(record: PearlRecord) {
  return 10 * (Number(record.history) + Number(record.survey)) + record.score;
}
export function keepPearl(record: PearlRecord) {
  if (!valid(record)) return false;
  try {
    const old = readPearl();
    if (!old || rank(record) > rank(old)) {
      localStorage.setItem(key, JSON.stringify(record));
    }
    return true;
  } catch {
    return false;
  }
}
