/** Shared creek centerline and tidal-bank profile for both Hidden Forest experiences. */
export const forestChannel = (z: number) => 2.2 * Math.sin(z * 0.16);
export function forestBankY(x: number, z: number) {
  const distance = Math.abs(x - forestChannel(z));
  return (
    0.66 -
    1.59 * Math.exp(-Math.pow(distance / 4.55, 2)) +
    0.055 * Math.sin(x * 0.83) * Math.cos(z * 0.43)
  );
}
