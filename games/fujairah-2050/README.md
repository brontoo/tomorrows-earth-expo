# Fujairah 2050 · Build Tomorrow

Phase 1 is an illustrated bilingual interaction study for chapter 7 of Tomorrow’s Earth. The geography, protected beach and neighbourhood are fictional. The rain path illustrates a concept, without modelling flood depths or certifying a safe building site.

## Student experience

Play as Noora, the city planner. Inspect three candidate school sites, trace runoff and see how each choice affects families or habitat. The raised site by the bus stop leaves the wadi and shore open. Place the school and visit its gate. Explore the roof, courtyard and shared transport, then consider a change to your own school journey. The visit is untimed and repeatable. It does not award a passport stamp.

Use touch, mouse or Tab and Enter. Number keys 1–3 follow the markers in order. Escape returns to the opening. The language switch keeps the current choice. The reduced motion setting freezes the flow arrows and removes crossfades.

## Art direction

| View | Visual direction | Function in the future 3D scene |
| --- | --- | --- |
| Lookout | Noora’s teal scarf, canvas jacket and tablet stand out against silver-blue hills. Sunlight enters from the sea. | Establish the coastline and Noora’s role before the first choice. |
| District | The pale gravel wadi cuts across the street grid. The copper pavilion, bridge, bus stop and sheltered homes orient the player. | Keep the wadi continuous from ridge to shore. Build roads and lots around it. |
| Built site | A two-storey courtyard campus occupies the raised block. The roadway, rock retaining wall and nearby homes stay in place. | Maintain the same camera and anchors during construction. |
| School gate | Terracotta screens, shaded arcades and deep indigo solar panels. An electric bus pulls up beside a shaded pavement. | Show each planning decision at a child’s eye level. |

Use warm stone and dusty mountain colours in the landscape. Reserve amber for interaction, sea green for confirmed choices and cyan for the water overlay. Keep type and controls separate from the artwork. Use Fraunces, DM Sans and Noto Sans Arabic from the existing expo package. English and Arabic share world coordinates. The page direction changes independently of geography.

Phase 2 can use these four illustrations as art references for terrain, a connected channel, coastline, camera and a buildable lot. The current implementation uses fixed camera illustrations. Resource simulation, animated construction, free camera movement, sound, passport integration and release are outside this concept.

## Packaging

Run from this folder with the sibling troubled-waters assets in place. Use Node and Playwright with Chromium. Set CHROMIUM to change the browser executable.

```sh
node pack.cjs Fujairah-2050.html
node check.cjs Fujairah-2050.html
```

The standalone HTML includes all four PNGs, fonts and licences. It needs no service, account or network connection.
