import { describe, expect, it } from "vitest";
import {
  damping,
  dampAngle,
  kayakMotion,
} from "../client/src/components/book/worlds/forestMission/kayakMotion";

describe("Hidden Forest kayak presentation", () => {
  it("damps by elapsed time rather than frame count", () => {
    const half = damping(11, 1 / 60);
    expect(1 - (1 - half) ** 2).toBeCloseTo(damping(11, 1 / 30));
  });
  it("takes the shortest turn across the angle wrap", () => {
    expect(dampAngle(Math.PI - 0.1, -Math.PI + 0.1, 0.5)).toBeCloseTo(Math.PI);
  });
  it("uses traveled distance for alternating contact and holds heading when stopped", () => {
    const motion = kayakMotion();
    motion.reset(Math.PI / 2);
    expect(motion.advance(-1, 0, 0.1).contact).toBe(0);
    expect(motion.advance(-0.12, 0, 0.1).contact).toBe(-1);
    const stop = motion.advance(0, 0, 0.1);
    expect(stop.contact).toBe(0);
    expect(stop.yaw).toBeCloseTo(Math.PI / 2);
    expect(motion.advance(-2.2, 0, 0.1).contact).toBe(1);
  });
});
