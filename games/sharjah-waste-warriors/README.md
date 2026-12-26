# Waste Warriors · Sharjah

This bilingual simulation is an optional game in the Sharjah chapter and the UAE Eco Missions hub. It has no affiliation with a waste operator. The recovery target counts correctly routed items in one fictional load. It is a game rule, independent of real diversion rates measured by weight. Material acceptance varies locally. For the pizza box the simulation credits recovery of the clean lid only. Isolate represents separate specialist collection for batteries and electronic devices. Players do not dismantle hazardous items.

## Play

Use a mouse, touch or keys 1–6 to choose the bin for the framed object. Tap the object or press S to scan it. P and Escape pause the line. Use 1× or 2× to set the speed of the machinery. The timed mode gives 105 seconds of decision time. Reading, safety checks and automatic movement pause the clock. Practice has no time limit.

The load contains 15 items in three shuffled groups. Correctly route 12, including both hazards. A suspect item triggers an inspection before it can move. Incorrect ordinary routes divert an item to secondary sorting and earn no credit. The safety interlock prevents an unsafe item from entering a normal bin. Pick a product made from a recovered stream, then hold and release the processing control. Partial holds can be resumed.

A successful timed shift saves the highest star count in local storage where available. One star is for completion, one for all 15 items and one for error-free safety and production decisions. Practice leaves the saved score alone. Scores are browser souvenirs, separate from verified school challenges.

## Development

With the repository dependencies installed, run these commands in this folder.

- `node build.js` builds the web entry in `client/public/games/sharjah-waste-warriors` and a standalone HTML file in `dist`. The four WebP files in the public directory are the source artwork. All code, fonts and images for the offline version are embedded.
- `node test.js` covers the model and scoring. `node controls.cjs` uses Playwright with Chromium for desktop, tablet and phone playthroughs. Set CHROMIUM to select the binary, GAME_URL to test a served version or SHOTS to capture frames.
- The DM Sans and Noto Sans Arabic fonts are shared with Troubled Waters. Their licence notices are embedded by the builder. Noora's original Dubai portrait informed the new safety uniform artwork. Short sound effects use Web Audio. No external connections are needed during play.
