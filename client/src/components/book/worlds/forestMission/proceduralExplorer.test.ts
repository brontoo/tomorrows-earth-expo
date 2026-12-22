import { describe, expect, it } from "vitest";
import * as T from "three";
import { createProceduralExplorer } from "./proceduralExplorer";

describe("Original Three.js explorer", () => {
  it("creates one visible character with meaningful face, limbs and equipment", () => {
    const explorer = createProceduralExplorer();
    expect(explorer.root.visible).toBe(true);
    expect(explorer.root.name).toBe("OriginalUAEFieldExplorer");
    const groups: string[] = [];
    explorer.root.traverse(child => {
      if (child.name) groups.push(child.name);
    });
    expect(groups).toContain("EmiratiExplorerHead");
    expect(groups).toContain("PaddleHeldByExplorer");
    expect(groups).toContain("KayakLifeVest");
  });

  it("transitions between walking, boarding, paddling and walking without disappearing", () => {
    const explorer = createProceduralExplorer();
    const scene = new T.Scene();
    scene.add(explorer.root);
    const parts = new Map<string, T.Object3D>();
    explorer.root.traverse(part => {
      if (part.name) parts.set(part.name, part);
    });
    const paddle = parts.get("PaddleHeldByExplorer")!;
    const vest = parts.get("KayakLifeVest")!;

    explorer.update(0.016, true, false, 0);
    expect(explorer.root.visible).toBe(true);
    expect(paddle.visible).toBe(false);

    explorer.setBoarded(true);
    for (let i = 0; i < 85; i++) explorer.update(1 / 60, false, false, 0);
    expect(explorer.isTransitioning()).toBe(false);
    expect(explorer.root.visible).toBe(true);
    expect(paddle.visible).toBe(true);
    expect(vest.visible).toBe(true);

    const one = explorer.paddleBladeWorld(-1, new T.Vector3()).clone();
    explorer.setPaddle(1, Math.PI / 2);
    explorer.update(1 / 60, true, false, 0);
    const two = explorer.paddleBladeWorld(-1, new T.Vector3());
    expect(one.distanceTo(two)).toBeGreaterThan(0.01);

    explorer.setBoarded(false);
    for (let i = 0; i < 85; i++) explorer.update(1 / 60, false, false, 0);
    expect(explorer.root.visible).toBe(true);
    expect(paddle.visible).toBe(false);
    expect(vest.visible).toBe(false);
  });

  it("never produces nonfinite joint transforms across repeated transitions", () => {
    const explorer = createProceduralExplorer();
    for (let round = 0; round < 6; round++) {
      explorer.setBoarded(round % 2 === 0);
      for (let i = 0; i < 90; i++) {
        explorer.setPaddle(0.7, i / 4);
        explorer.update(1 / 60, i % 3 === 0, false, 0);
      }
      explorer.root.traverse(part => {
        expect([part.position.x, part.position.y, part.position.z,
          part.rotation.x, part.rotation.y, part.rotation.z,
          part.scale.x, part.scale.y, part.scale.z].every(Number.isFinite)).toBe(true);
      });
    }
  });
});
