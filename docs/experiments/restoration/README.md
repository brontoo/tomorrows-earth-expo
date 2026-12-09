# Mangrove Rescue — Operation Restore

Experimental route `/experiments/abu-dhabi-restoration`. The Abu Dhabi production world and scientific inspection route are separate from the game. The game runs locally in the browser and keeps its mission state in memory.

## Play the mission

1. Choose 20, 30 or 45 minutes and a graphics quality. Start once you are ready. Use WASD or arrows, drag to rotate, scroll to zoom, and use E or the on-screen interaction button near a landmark. Turn, zoom and move controls are also available on touch screens.
2. Collect the field kit. Carry individual shore litter using gloves or the grabber. Launch the kayak from the landing to net floating plastic and loose fishing line. Return to the landing, sort each item into a matching container, and dispatch the cart at the sorting station. The carrier holds three waste items.
3. Use the sampling kit at the estuary and then at the outfall. Use the wrench to open the blocked inlet. On the treatment pad, place and rotate the components from the inlet to the coastal outfall. Test the system once the line runs through sediment pretreatment and then media treatment. Record a follow-up sample.
4. Load two grey mangrove seedlings at the nursery. Survey the planting plots, healthy stand, and open mudflat. Record unsuitable sites for protection. Use the spade only on suitable plots after restoring tidal exchange. Mark a buffer around each planted seedling and monitor it with the sampling kit. The optional nutrient screening and decision can earn scientific credit.
5. Establish a buffer at the bird site and report the entangled animal by radio. A trained response is displayed after a short period of active mission time. Removal of loose fishing material and successful runoff treatment affect habitat safety separately from the report.
6. At Operations, interpret the sampling observations and submit the assessment. A partial assessment is allowed. Running out of time automatically produces a report. Explore the 6-month, 1-year and 3-year scenarios or restart.

### Treatment pad walkthrough

For the default four-by-three pad, count tiles from left to right and top to bottom.

| Tile | Component | Rotation from default |
| --- | --- | --- |
| 2 | Sediment chamber | None |
| 3 | Right-turn elbow | None |
| 7 | Media treatment bed | One clockwise turn |
| 11 | Left-turn elbow | One clockwise turn |

The boundary tiles are the inlet at tile 1 and outfall at tile 12. Check the orientation shown on the pad before placing each tile.

## Architecture and rendering

The preview uses a lazy React route and the portal’s existing Three.js runtime. `mission.ts` owns deterministic transitions, capabilities, collision predicates, scoring and projections. The scene module owns third-person movement, collision stepping, pointer hit tests, terrain, instancing, and visual feedback from the mission state. React renders the timer, equipment panels, map, assessments and report. Pickups, containers, barriers, planting props, and response characters are reused scene objects. Their visibility follows mission state.

The launch clock starts with the explicit Start action. Panel interactions use the same monotonic clock as movement, including additional stated handling time per action. Pausing stores consumed active time and blocks game actions. The timer continues in ordinary equipment panels. A graphics interruption blocks the game and pauses the clock. Movement is bounded, uses tree and structure colliders, and separates water routes from boardwalk access.

The baseline inspection benchmark measured 7.9 FPS for 12 trees and 2.7 FPS for 48 trees in Chromium software rendering. The restoration route limits GLB batches to relevant frustum and distance cells, swaps distant trees to lower-detail instances, streams the existing GLB after the simplified scene draws, and batches static scenery by material and area. The presets change pixel ratio and tree detail budgets. Contact shading and a bounded water shader avoid dynamic shadow-map passes. The scene releases its listeners, renderer and GPU resources when leaving the route. [Inspection baseline](../img2threejs/inspection/inspection-metrics.json)

## Environmental simulation and scientific matrix

| System | Rule in the game | Scope and source |
| --- | --- | --- |
| Waste | Physical pickup reduces visible waste. Only sorted dispatch reduces the mission’s waste burden. Grabbers protect sensitive root areas and floating debris requires the kayak and net. | Waste streams are training categories. Real classification and handling depend on the material and local collection rules. |
| Tidal connectivity | Clearing a physical obstruction improves exchange. The directional graph accepts only a continuous, correctly ordered path through sediment pretreatment and treatment to the coastal outfall. | The pipe grid represents stormwater treatment concepts. Inlet flow and treatment efficiencies are uncalibrated and cannot guide engineering decisions. |
| Water condition | Baseline and follow-up readings record the training index. Tidal exchange and validated runoff treatment affect the index. Visual clarity is a separate graphical proxy and solid waste cleanup alone leaves the water index unchanged. | The index is dimensionless and provides no measured pollutant concentration, turbidity or compliance result. |
| Habitat and growth | The field kit checks sites before planting. Restored exchange is required at damaged plots. The healthy stand and mudflat should be protected. Two seedlings progress from preparation to planting, protection and monitoring. | The plots, eligibility and site readings are authored. The optional nutrient sample does not justify fertilization in this scenario. |
| Wildlife | Report the entangled bird and keep people back. The player can collect loose material from the water. A trained responder is shown. Disturbance and changing water conditions affect the safety index. | The bird and fish are schematic coastal wildlife. Animal handling is outside the playable role. The response duration is illustrative. |
| Future outcomes | The indexed scenarios depend on restored exchange, verified treatment and recorded habitat protection. The milestones display potential changes instead of advancing the mission clock. | The six-month, one-year and three-year outputs are illustrative trajectories with no measured survival, growth or adoption probabilities. |

[UAE Mangrove Restoration Guidelines](https://www.ead.gov.ae/-/media/Project/EAD/EAD/Documents/KnowledgeHub/Resources-and-Materials/EAD6735_MANGROVE-INITIATIVE-GUIDELINES_v10b.pdf) · [FAO restoration and management module](https://www.fao.org/sustainable-forest-management-toolbox/modules/mangrove-ecosystem-restoration-and-management/en) · [NOAA protected wildlife reporting guidance](https://www.fisheries.noaa.gov/report) · [US EPA stormwater treatment resources](https://www.epa.gov/npdes/stormwater-discharges-municipal-sources)

## Reproducible checks

```sh
npm run build
npm run preview -- --host 0.0.0.0 --port 4298
npm test -- server/restorationMission.test.ts server/hiddenForest.test.ts
python scripts/qa-mangrove-restoration.py --output /tmp/restoration-qa
```

The mission tests cover a full successful session, direction and treatment-order errors, proximity, collision, wrong tools and sorting, distinct water and waste pressures, and timer expiry. The browser checks use guest fixtures and the built application. Their 3D controls operate through normal keyboard, pointer or touch input.

The Vite build passed. All five restoration tests and four existing Hidden Forest tests passed. The full suite recorded 184 passes and three existing project-submission failures. TypeScript reported five existing diagnostics in the admin dashboard, EcoGuide, SDK and seed script. The browser walkthrough completed without runtime or shader errors and captured the expiry outcome. The successful outcome and final score were exercised in the deterministic mission tests.

## Full-scene benchmark

Chromium 156, 1280 × 800, pixel ratio 1, ANGLE SwiftShader software rendering. These readings use the same opening camera and full playable scene, with the session active and the graphics overlay open. Frame times include the browser animation frame cadence. First submission covers scene creation through the first renderer call and excludes page load, download and streamed GLB parsing. Heap is approximate JavaScript heap usage, and the geometry and texture counters are resource counts. GPU memory was unavailable.

| Preset | FPS | p95 frame time | Triangles | Draw calls | First submission | JS heap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Balanced | 6.9 | 333 ms | 34,526 | 77 | 150 ms | 12.6 MiB |
| Reduced | 10.5 | 183 ms | 12,918 | 77 | 299 ms | 14.4 MiB |

Reduced used 63% fewer submitted triangles at this camera. Draw calls stayed at 77, so the remaining render cost includes the static world and other passes shared by both presets. This short sample showed higher first submission time and heap in Reduced. Those values include browser timing variability and do not establish a startup or memory gain. Both software-rendered runs fell short of 30 FPS. Test Balanced and Reduced with native GPU rendering on representative school devices before classroom rollout. If the capture still misses 30 FPS, profile the terrain, water and static scene batches separately before adding scenery.

[Gameplay screenshots](./gameplay.jpg) · [Raw browser verification and metrics](./benchmark.json)

## Known limitations

The art is stylized, and the fauna, terrain, and training inputs are simplified. The game uses one site layout and one scenario. The treatment flow is demonstrated in the planner and by a generic operating indicator at the field station. It uses no hydraulic solver, concentration model or survival prediction. The local game does not persist attempts beyond the current session. No classroom science or device validation has been performed.
