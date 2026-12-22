export type Quality = "auto" | "balanced" | "reduced";
export type RenderQuality = "balanced" | "standard" | "reduced";

export function initialQuality(coarsePointer: boolean): Quality {
  return coarsePointer ? "reduced" : "auto";
}

// Start without the expensive effects. Only try them once per Auto session;
// if a device cannot sustain them, avoid cycling back into the same stutter.
export function createAutoQuality() {
  let quality: RenderQuality = "standard";
  let triedBalanced = false;
  let elapsed = 0,
    smooth = 0,
    slow = 0,
    settling = 650;
  function resetSample() {
    elapsed = smooth = slow = 0;
  }
  function choose(next: RenderQuality) {
    quality = next;
    settling = 650;
    resetSample();
  }
  return {
    current: () => quality,
    clearSample: resetSample,
    observe(ms: number) {
      if (!Number.isFinite(ms) || ms <= 0 || quality === "reduced") return;
      if (settling > 0) {
        settling -= ms;
        return;
      }
      // Track time, not frame count: very long frames must count against the preset.
      const duration = Math.min(ms, 300);
      elapsed += duration;
      if (ms <= 20) smooth += duration;
      if (ms >= 28) slow += duration;
      if (elapsed >= 1200 && slow >= elapsed * 0.6) {
        choose(quality === "balanced" ? "standard" : "reduced");
      } else if (elapsed >= 2400) {
        if (
          quality === "standard" &&
          !triedBalanced &&
          smooth >= elapsed * 0.9
        ) {
          triedBalanced = true;
          choose("balanced");
        } else resetSample();
      }
    },
  };
}
