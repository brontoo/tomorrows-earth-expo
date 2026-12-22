import { describe, expect, it } from "vitest";
import * as T from "three";
import { boardExplorer, createKayakSeat, disembarkExplorer } from "./kayakSeat";

describe("kayak rider persistence", () => {
  it("keeps the single existing avatar visible and attached to the kayak", () => {
    const scene = new T.Scene();
    const kayak = new T.Group();
    kayak.position.set(3, 0.17, 5);
    scene.add(kayak);
    const seat = createKayakSeat(kayak);
    const rider = new T.Group();
    rider.position.set(2.7, 0.64, 5.1);
    scene.add(rider);
    const originalId = rider.uuid;

    boardExplorer(rider, seat);
    expect(rider.parent).toBe(seat);
    expect(rider.visible).toBe(true);
    expect(rider.uuid).toBe(originalId);
    expect(seat.position.y).toBeGreaterThan(0);
    const firstPosition = new T.Vector3();
    rider.getWorldPosition(firstPosition);
    expect(firstPosition.y).toBeCloseTo(0.64, 4);

    rider.position.lerp(new T.Vector3(), 1);
    rider.getWorldPosition(firstPosition);
    expect(firstPosition.y).toBeGreaterThan(0.17);

    kayak.position.z += 2;
    rider.getWorldPosition(firstPosition);
    expect(firstPosition.z).toBeCloseTo(7 - 0.04, 3);

    disembarkExplorer(rider, scene);
    expect(rider.parent).toBe(scene);
    expect(rider.visible).toBe(true);
    const footPosition = new T.Vector3();
    rider.getWorldPosition(footPosition);
    expect(footPosition.distanceTo(firstPosition)).toBeLessThan(0.0001);

    kayak.position.z += 1;
    const detachedPosition = new T.Vector3();
    rider.getWorldPosition(detachedPosition);
    expect(detachedPosition.z).toBeCloseTo(footPosition.z, 4);
  });
});
