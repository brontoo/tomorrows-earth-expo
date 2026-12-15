import * as T from "three";

/** Scaled for the 1.89 m explorer and the existing 2.85 m kayak hull. */
export function createKayakSeat(kayak: T.Group) {
  const seat = new T.Group();
  seat.name = "ExplorerSeatAnchor";
  // The hull waterline is approximately +0.17 m; raise the seated
  // character's hip anchor above it instead of submerging the avatar.
  seat.position.set(0, 0.29, -0.04);
  kayak.add(seat);
  return seat;
}

/** Keep the exact same visible skinned avatar while boarding and paddling. */
export function boardExplorer(avatar: T.Group, seat: T.Group) {
  if (avatar.parent !== seat) seat.attach(avatar);
  avatar.visible = true;
}

/** Preserve the world-space pose when exiting the boat. */
export function disembarkExplorer(avatar: T.Group, scene: T.Scene) {
  if (avatar.parent !== scene) scene.attach(avatar);
  avatar.visible = true;
}
