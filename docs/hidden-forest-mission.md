# The Hidden Forest: timed restoration mission

Open the Abu Dhabi chapter and choose **Play the timed mission**, or open
`/eco-journey/abu-dhabi-world/mission` directly. The existing untimed Hidden
Forest explorer and its saved discoveries remain separate. The timed game is
English-only, sign-in is optional, and a run stays in the current tab.

- Start the five-minute clock explicitly. Use WASD or arrows to walk, drag the
  scene or use Q/R to turn the camera, and use E or the on-screen action to
  inspect and fix each marked station. Touch controls appear on touch devices.
- Inspect to earn 40 points; complete the fix to earn 80 × the current combo.
  Fixes within 20 active seconds build a combo up to ×3. Discoveries and fixes
  are counted independently. An expired run keeps its exact partial state.
- Each fix changes its station and raises forest health. The creek clears
  noticeably after the fourth fix. Mullet and crabs return after the eighth;
  birds appear when their feeding area is protected. The 12th fix starts a short
  illustrative recovery time-lapse. Reduced motion skips the animation.
- Use the pause menu to select Balanced or Reduced graphics. Reduced graphics
  limits resolution, scenery and wildlife instances, and draw frequency. It
  does not alter scoring, rules or outcomes. Hardware testing on representative
  school devices is still needed.

`forestMission/mission.ts` is a deterministic state transition module. React
renders the HUD and briefing/results. The mission scene reuses the interactive
forest's creek profile and existing mangrove, bird, mullet and crab GLBs. It
adds a rigged and animated CC0 field explorer and a schematic Corniche
skyline, not a geographic reconstruction. See [visual asset credits](abu-dhabi-hidden-forest.md#mission-01-visual-asset-credits) for source and redistribution notes. Fixes are short inspect-and-act interactions, not
standalone minigames, and forest health is a gameplay index.

Verification: `pnpm build`, `pnpm exec vitest run`, and
`python scripts/qa-hidden-forest-mission.py` against `pnpm preview` on port 4298.
The browser script uses the actual built scene and keyboard controls, with a
signed-out API fixture. Its default run records early, middle and completed
states in Balanced. Run it again with `--partial-only` to test Reduced, pause,
and expiry with partial progress. Use different `--output` directories to
retain captures from both runs.
