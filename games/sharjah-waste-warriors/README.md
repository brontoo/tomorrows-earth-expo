# Waste Warriors · Sharjah

Play as Noora in a simulated materials recovery facility. The target counts individual decisions in this game. Real facilities measure diversion by weight and follow local acceptance rules. This simulation is independent of any operator.

## Stage 1 — Sort

Tap one of six bins. You can also drag from the framed item or press 1–6. Scan with the button, a tap on the object or S. Use Pause, P or Escape for help. Belt speed affects automatic motion only. The timed game allows 105 seconds of decisions. The clock stops during reading, feedback, pauses and automatic motion. The summary shows decision time in either mode.

| Order | Item | Route |
| --- | --- | --- |
| 1 | Plastic bottle | Plastic |
| 2 | Glass bottle | Glass |
| 3 | Metal can | Metal |
| 4 | Clean paper | Paper |
| 5 | Banana peel | Organics |
| 6 | Dirty cup | Plastic for inspection at this plant. Remove the contaminated cup at the quality check. |
| 7 | Greasy pizza box | Scan, separate the clean lid, then choose Paper. Keep the greasy base out. |
| 8 | Batteries | Isolate for battery collection |
| 9 | Broken phone | Isolate the whole device for electronics collection |

A pass requires 7 correct choices including both items marked Isolate. A safety system blocks unsafe destinations and sends the device or batteries to specialist collection. Only a correct student choice earns the point. In a timed game, mistakes cost the point immediately. Try without a timer gives one correction per item, including a shared retry for the box and lid.

## Stage 2 — Recycle

A pass unlocks recycling. Practice also offers a guided route after a failed sort. Recover a missed bottle in Plastic without changing the score. Tap the dirty cup to remove it. Quality checks allow unlimited attempts. Tap once each to wash, shred and mould the plastic into a plant pot.

Scored play awards one star for passing the sort, a second for finishing recycling and a third for 9 correct decisions plus a first-try quality check. The expo stamp is saved after both stages. Practice awards no stars or stamp. Replay starts a fresh round in the same mode. The best completed scored run stays in browser storage where available. The book reads the v2 key, leaving earlier scores untouched. The stamp is separate from verified school challenges.

## Build and verify

Use Node 22 or newer. In the full project, install its dependencies. For the source archive alone, install esbuild and Playwright locally and use a Chromium executable. In this directory run the following commands.

- `node build.js` writes the web entry into `client/public/games/sharjah-waste-warriors` and an offline single file into `dist/index.html`. The public folder holds the WebP artwork. Shared DM Sans and Noto Sans Arabic fonts and their licence notices come from Troubled Waters. No network requests are required for offline play.
- `node test.js` checks every pattern of correct and missed answers in each mode, the time limit and recycling logic.
- `node controls.cjs` runs Chromium playthroughs against the offline file. Set CHROMIUM to the executable path, GAME_URL to test a served build, or SHOTS to an existing folder for screenshots.
- Use the pilot sheet on the actual devices with students before choosing a shorter time limit.
