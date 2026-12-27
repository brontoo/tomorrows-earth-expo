# Waste Warriors · Sharjah

This bilingual simulation is an optional game in the Sharjah chapter and the UAE Eco Missions hub. It has no affiliation with a waste operator. A score counts correctly routed items in a fictional load, not real diversion by weight. Material acceptance varies locally. The plant's rules send only the pizza box's clean lid to Paper and the greasy base to general waste. The battery collection unit and the electronics specialist are separate off-line destinations. Players do not dismantle hazardous items.

## Play

1. **Sort.** Choose “Try without a timer” or “Timed shift.” Tap a bin, drag the framed object, or press keys 1–6. Tap the object or press S to scan. The reject tray (or R) is for contaminated items that this plant won't accept. P and Escape pause, and 1×/2× changes the machine animation speed. The existing timed decision allowance is 105 seconds, pending observation of students at the expo. Scanning, reading, and automatic machine movement don't use decision time. Sort at least **7 of 9, including both hazards**. A correct rejection can earn a point; in Practice a wrong answer gets one correction per item. An unsafe hazard attempt is always blocked. In Timed mode, a wrong answer is a miss, not an opportunity to earn the point on a retry.
2. **Recycle.** Pick any untimed station. Prepare and crush PET, rinse it, spin the fibres and hold to weave fabric. Pulp, drain and press paper. Remelt, roll and form aluminium. Melt, mould and cool glass. Mix, aerate and mature compost. Hold the main control or use the tap-to-start/pause option. Space or Enter can operate the hold control. The game labels sorted batches and practice samples separately; samples never change the score. Leaving a station pauses it and keeps progress until you leave the run. Inspect each product to finish the workshop. The battery collection unit and whole-phone specialist route have a separate display and do not feed the machines.

A timed run gets one star for passing sorting, another for finishing all five stations, and a third for a clean first-try sort. The stamp requires both stages. Practice and demo do not change the best timed score. Replay clears the run, not the saved best. The chapter's storage key is unchanged; the saved stamp is a browser souvenir, not a verified school record.

## Development and review

With repository dependencies installed, run these from `games/sharjah-waste-warriors/`:

- `node test.js` checks the model and scoring boundaries.
- `node build.js` builds the web entry and copies workshop art to `client/public/games/sharjah-waste-warriors/rich/`. It also writes standalone `dist/index.html` with the artwork and fonts embedded. Do not commit `dist/`. React and esbuild are repository dependencies.
- With Playwright installed, use `CHROMIUM=/path/to/chrome node controls.cjs`. The default runs cover English desktop, 390px Arabic touch and 320px English touch, including specialist routing, sorted vs sample inputs, hold, touch cancellation, tap-to-pause, slider, material changes, finished products, scoring and replay. `CASE` selects one run, `SHOTS` is an existing screenshot directory, and `GAME_URL` points at an optional served copy.
- Before publishing, watch students try the first-turn instructions and time a few shifts. Retest on the actual expo screen and a physical phone including iOS Safari. The preview used Chromium emulation, not physical devices. The preview is separate from production.

**Background for the lesson:** [Association of Plastic Recyclers: The plastic recycling process](https://plasticsrecycling.org/how-recycling-works/the-plastic-recycling-process/) [Recycling Today: recycled plastic bottle fibre](https://www.recyclingtoday.com/article/weaving-a-plastics-sustainability-story/), [AF&PA: paper recycling process](https://www.afandpa.org/priorities/recycling/paper-recycling-process), [Novelis: aluminium can recycling](https://www.novelisrecycling.co.uk/corporate-social-responsibility/the-recycling-process/), [Glass Packaging Institute: glass recycling facts](https://www.gpi.org/facts-about-glass) and [US EPA: composting](https://www.epa.gov/recycle/composting-home).

DM Sans and Noto Sans Arabic are shared with Troubled Waters and attributed by the builder. The original canvas, box artwork and audio remain in use, with residue drawn on the contaminated bottle. No external connections are needed during play.

The illustrated workshop backdrops and material sprites were generated for this prototype and are educational illustrations rather than photographs of a real plant. Stage 1 retains its original game artwork. No network access is required to play or to use the standalone package.
