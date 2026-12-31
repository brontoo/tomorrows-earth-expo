# Fujairah 2050 · Build Tomorrow

Updated Phase 4 of the seventh Tomorrow’s Earth mission. This untimed city planning exercise uses a fictional district on the Gulf of Oman. The runoff overlay illustrates a route through a wadi. It does not model flood depths or certify a real building site.

## Mission briefing

Choose **See your mission** to meet the residents, learn why the district needs each project and see the limits. Choose **Start planning** to enter the map. Finished buildings have bilingual signs and labels in the city overview. Two yellow school buses stop on either side of the crossing once the school is finished.

## Plan the neighbourhood

Build a school, a fresh market and a solar charging hub in any order. Select a project, inspect a marker or a 3D plot, then choose **Compare designs**. Select a design and confirm with **Build here**. Watch the foundations, structure and roof installation, or skip the animation. Finished projects stay visible on the map. The counter shows how many of the three projects are complete.

| Plot | Planning decision |
| --- | --- |
| A | Keep the wadi clear. Trace runoff from the foothills to the coast. |
| B | Place the school on the large raised lot near the bus stop. Visit its gate to explore solar power, shade and shared transport. |
| C | Protect the beach as nesting habitat. |
| D | Choose between easier walks to the market and charging closer to home. |
| E | Use the main road for delivery trucks or passing drivers. |

After placing the last project, choose **View city** or **Check plan** to see the outcome. To compare both layouts, open **Review projects**, select the market or chargers, choose **Replan**, then tap the other site, compare designs and confirm **Swap sites**. Returning to Projects before confirmation preserves the current plan. The final summary reflects the chosen layout. Replay clears all three projects and school discoveries.

## Balance the city

Finish all three projects without going over any limit. Numbers are fictional classroom points. The budget represents a single construction plan. Power is grid electricity demand after on-site generation, water is fresh water use, and emissions include energy and local traffic. These scores are teaching assumptions.

| Budget | Grid power | Fresh water | Emissions |
| --- | --- | --- | --- |
| 100 | 60 | 40 | 25 |

Each project gets a shuffled order for the three designs. The order stays stable during a run and changes on replay. **Best fit** favours the most ways to complete the neighbourhood without changing any other chosen sites or designs. A way is one valid combination of remaining sites and designs. Ties go to the lower cost. When all sites are set, the badge marks the cheapest design for this project that fits with the other two. When no single change works, use the hint to revise another choice. A tick in the corner shows the current selection.

Compare the basic design against two upgrades per project. The city totals update as you change cards. Switch project tabs to adjust more than one design. The market on E adds two emissions points for longer shopping trips. Charging on D adds two points for traffic entering the neighbourhood. The cards include the location effect.

Choose the top bars to review the plan. Closing the comparison or pressing Escape discards edits. Applying a revision replaces the previous costs and equipment. Students can try an over-limit plan and use **Adjust designs** to fix it. A hint highlights one choice without selecting it. No additional penalty applies when revising a draft. A plan only passes when every limit is met, including equality.

A classroom example uses the school at B, market at D and chargers at E. All three basic designs total 80, 69, 45 and 27 points. Choose shaded classrooms and smart washing to reach 94, 60, 37 and 22. Ask students why they might spend more up front to reduce the need for grid power and water.

## Controls and access

- Drag to orbit or tilt. Use a mouse wheel or pinch to zoom. The five camera buttons turn, zoom and restore the overview.
- Select a plot or its letter. A dashed marker brings a displaced site back into view. **Trace the rain** toggles runoff.
- Use arrow keys to turn or tilt, + and − to zoom and 0 to reset. Keys 1–3 choose projects or school discoveries. Keys 1–5 choose plots. Tab and Enter operate the buttons. Escape closes the comparison or returns from the site survey to Projects. Elsewhere Escape starts over.
- Switching between English and Arabic preserves progress and site coordinates. Reduced motion skips construction, stops water animation and makes camera changes immediate.
- The survey, construction and final city use WebGL 2. The opening and school visit remain illustrated. If WebGL 2 is unavailable, the illustrated map supports the same decisions with instant placement.
- No account or network connection is required. The game has no sound or expo stamp at this phase.

## Build and verify

Keep both folders under games together. The source index.html is a packaging template. Open the packaged HTML in a modern browser. To build from the archive, run the following in games/fujairah-2050 with Node and npm installed.

```sh
npm install --no-save --no-package-lock three@0.186.1 esbuild@0.25.10 playwright@1.62.1
node pack.cjs Fujairah-2050-Phase-4.html
node check-resources.mjs
node check-planner.cjs Fujairah-2050-Phase-4.html
node check.cjs Fujairah-2050-Phase-4.html
node check-world.cjs Fujairah-2050-Phase-4.html
```

The scoring test enumerates all 54 plans and tests hint recovery. The planner test verifies previews, cancellation, failure and revision. Browser tests use a local Chromium executable. Set CHROMIUM to its path if it differs from /usr/bin/chromium. check.cjs tests the offline illustrated fallback in ten viewport sizes, including both languages, site restrictions, swap cancellation and confirmation, and replay. check-world.cjs uses software WebGL 2 for camera movement, touch gestures, water animation, project placement, swaps, a school visit, replay and context loss. Verify performance on physical expo hardware before release.

## Web release

Run `node games/fujairah-2050/pack.cjs --web` from the repository root with ImageMagick's `convert` available. Commit the generated `client/public/games/fujairah-2050` files with the source. The production build copies these files to `/games/fujairah-2050/`.

## Files

- city.js and city.css manage the bilingual activity, responsive controls and illustrated fallback.
- resources.js defines the four limits, nine designs, travel effects and hint search.
- coast.js generates the terrain, wadi, five parcels and sea shader.
- landmarks.js models the school, buses, market, charging equipment and bilingual signs.
- district.js builds the district and project models with instanced geometry.
- construction.js places the selected upgrades and animates the staged structure, tower crane, trolley, rigging and roof panels.
- world.js handles lighting, camera interpolation, ray picking, projected markers, runoff and graphics fallback.
- pack.cjs embeds the scene, artwork, fonts and licences in one offline file. Three.js uses the MIT licence. The shared DM Sans, Fraunces and Noto Sans Arabic fonts have their licences in the sibling troubled-waters/assets folder.
