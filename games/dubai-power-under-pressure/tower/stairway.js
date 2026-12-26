// One clock drives the route, rig and footfalls. Each flight has five
// alternating strides, then the trailing foot comes alongside on the landing.
export const steps = 12;
export const run = 134;
export const stairSeconds = up => (up ? 2.84 : 2.72);
export function flightAt(step) {
  const back = step >= 6;
  const t = back ? step - 6 : step;
  // The centre of mass travels halfway between consecutive foot contacts.
  // Round the ends so it never moves backwards when the trailing foot closes.
  const distance = t < 1 ? (t * t) / 2 : t > 5 ? 5 - (6 - t) ** 2 / 2 : t - 0.5;
  const arc = Math.max(0, 1 - (step - 6) ** 2);
  const pivot = Math.max(0, Math.min(1, (step - 5) / 2));
  return {
    back,
    t,
    distance,
    x: run * (back ? 1 - distance / 5 : distance / 5) + 8 * arc * arc,
    yaw: pivot * pivot * (3 - 2 * pivot),
  };
}
