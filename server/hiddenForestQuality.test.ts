import { describe, expect, it } from "vitest";
import {
  createAutoQuality,
  initialQuality,
} from "../client/src/components/book/worlds/forestMission/quality";

describe("Hidden Forest graphics", () => {
  function run(
    auto: ReturnType<typeof createAutoQuality>,
    ms: number,
    duration: number
  ) {
    for (let t = 0; t < duration; t += ms) auto.observe(ms);
  }
  it("preserves the touch default and starts desktop without full effects", () => {
    expect(initialQuality(true)).toBe("reduced");
    expect(initialQuality(false)).toBe("auto");
    expect(createAutoQuality().current()).toBe("standard");
  });
  it("promotes on sustained smooth motion and does not re-try failed effects", () => {
    const auto = createAutoQuality();
    run(auto, 16.67, 3400);
    expect(auto.current()).toBe("balanced");
    run(auto, 40, 2200);
    expect(auto.current()).toBe("standard");
    run(auto, 16.67, 5000);
    expect(auto.current()).toBe("standard");
  });
  it("falls back to Reduced when the lighter preset remains slow", () => {
    const auto = createAutoQuality();
    run(auto, 40, 2100);
    expect(auto.current()).toBe("reduced");
    run(auto, 16.67, 5000);
    expect(auto.current()).toBe("reduced");
  });
  it("does not change preset for a one-off hitch or intervals across a pause", () => {
    const auto = createAutoQuality();
    run(auto, 16.67, 1000);
    auto.observe(1500);
    run(auto, 16.67, 1650);
    expect(auto.current()).toBe("standard");
    auto.clearSample();
    run(auto, 16.67, 1000);
    expect(auto.current()).toBe("standard");
  });
});
