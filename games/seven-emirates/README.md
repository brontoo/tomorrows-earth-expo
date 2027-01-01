# Seven Emirates · Tomorrow’s Earth
Phase 3 · Living Atlas. A private bilingual educational prototype on a separate route. The existing game hub is unchanged.

## Opening and impact scenes

The first visit opens a bilingual introduction, replayable through Map guide. Dismissal saves sevenEmirates:atlas:opening:v3 in this browser. The opening uses the same territory paths as the main map. No map geometry changed in this phase.

In the complete edition, return after completing any of the seven missions to see the corresponding scene. Revisit via See your impact or the Environmental Passport. Earned badges reuse the existing local records. The five new scenes reference artwork in sibling mission folders and offer optional sound on the web. Run node passport.cjs to check all seven scenes in English and Arabic. The standalone preview offers Preview transformation without writing awards. Reduced motion shows a still version of each scene. The illustrations depict possible outcomes of the missions. They do not show measured conditions in either city.

cinema.js and cinema.css control the introduction, progress cues and scene layout. scenes.js draws animated turtle anatomy, water, traffic and lights over the two original illustrated panoramas. Run node phase3.cjs against the integrated server or set ATLAS_URL to the portable server URL. The test uses simulated results in a new browser context.

## Opening and editing

Run `python3 build.py` in this directory, then open Atlas.html in a browser. The map, artwork and fonts are embedded. The standalone HTML preview opens online games within a frame. Browser cross-origin rules prevent reading their progress in that edition. The card number is the mission index.

For the integrated build, run `python3 build.py ../../client/public/games/seven-emirates/index.html` from this folder with Python 3.10+ and serve client/public over HTTP. Install the repository dependencies for esbuild first. Keep atlas-v7.js and the generated media directory next to the deployed HTML. The HTML includes the UAE relief map, seven clickable SVG regions and bilingual pin links. The controller uses those exact paths for the cinematic and mission views. The base map remains usable without the controller. The standalone and portable builds still embed their assets. Run `node startup.cjs` against the same server to check normal startup, restricted browser APIs and the script-free mission links. Visit /games/seven-emirates/index.html. This loads games from sibling directories, carries over the selected language and reads the games’ browser-local awards. Returning to the map closes the active frame, ends the current round and retains the selection. The direct arrow opens the independent game.

After all seven badges, choose Grand finale on the last reward or open the Environmental Passport. The UAE You Shaped uses the existing scenes and Fujairah’s skyline track. Reduced motion goes straight to the illuminated map. The certificate can be downloaded in English or Arabic as a 2400 × 1600 PNG. Entered names are cleared on close. On shared stations remove downloaded files between groups.

Expo mode is optional. Enable it on the welcome screen or map to request full screen and start monitoring input, including input inside the active game. After two minutes idle a 20-second warning appears. A timeout returns to the welcome screen and leaves badges intact. Confirm New student between visitors to clear the seven mission records on this browser. Run `node expo.cjs` against the local server on port 8179 or set ATLAS_URL to the integrated page. The test uses a fresh browser context and simulated completion records.

To package the downloadable folder, use `python3 portable.py OUTPUT_DIR ABU_DHABI DUBAI SHARJAH AJMAN UAQ RAK FUJAIRAH`. Supply paths to the seven complete self-contained HTML game exports. Only the chosen game is loaded. Launch.py is a localhost-only Python 3 fallback for browsers that restrict direct file access. Keep the games folder beside Start.html.

## Progress and testing

Dubai, Sharjah, Umm Al Quwain, Ras Al Khaimah and Fujairah use existing game records. Sharjah requires two or three stars. Pearl Diver requires history, survey and a score of 9 or 12. Abu Dhabi uses the completed inlet survey. Ajman retains a three-bit mask of Nature Lab awards. The last two are tracked during play from the integrated or portable atlas. Data is shared by the current browser profile and origin, independent of school records. No identifiers or student names are collected by the map.

Run `node test.cjs` after the standalone build to check hit testing and responsive layouts. With the integrated site served locally, run `ATLAS_URL=http://127.0.0.1:8179/games/seven-emirates/index.html node stamps.cjs` in a Playwright environment for simulated award and persistence checks. Each test uses a temporary browser context.

Use Full map and Northeast to switch scales. Tap a territory or a name. Try Ajman in Northeast to see the capital area, Manama and Masfout together. Keyboard shortcuts include 1 through 7 for missions, arrows for panning, + and − for zoom and 0 for reset. On smaller screens the overview allows vertical page scrolling. Use Northeast or zoom in to pan freely.

Edit the mission list and map logic in atlas.js, the structure in index.tpl and the styles in style.css and motion.css. motion.js draws wavelets along the mapped coastline using sea.json. fx.js adds destination-specific effects. journey.js handles awards, entry and return. The generated vector coordinates are in paths.json. The shaded terrain is in relief.webp. Mission artwork is derived from the seven Tomorrow’s Earth games. Fonts are DM Sans, Fraunces and Noto Sans Arabic. See licenses.

## Geography and review before publication

* The land geometry follows the [Emirates layer](https://www.arcgis.com/home/item.html?id=62dd7abecb3f42cd80719cfd14797933) published on ArcGIS by daldogom_mbrsclab, with MOID in the source agency field and record dates in 2019. Public access alone does not confirm redistribution rights. Check reuse terms and obtain an up-to-date approved UAE boundary reference before publishing. This concept is unsuitable for legal, survey, navigation or maritime use.
* The [geoBoundaries ARE ADM1 comparison layer](https://www.geoboundaries.org/api/current/gbOpen/ARE/ADM1/) represents 2017 OpenStreetMap data via Wambacher, ODbL. Used for comparison only. It assigns a test point at 56.015° E, 25.331° N to Fujairah while the MOID-attributed layer includes it in Ajman’s Manama enclave. This concept follows the latter. Check the coastal islands and the small detached polygons during official review. The overview frames the principal territory and nearby islands. A distant, very small source polygon west of the main group falls outside that frame.
* Geometry was repaired for validity, projected into Lambert conformal conic with standard parallels 23° and 26° N, central meridian 54° E and latitude of origin 24.5° N, WGS84. Coordinates are kilometres east and south of this origin. The display is north up. SVG outlines and interactive hit tests use the same paths, including interior rings. The source has about 1,116 square metres of residual overlap between regions, below the map’s visual resolution. Do not use the display to infer property boundaries.
* Relief uses [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) via AWS Terrarium, including NASA SRTM elevation. [Natural Earth](https://www.naturalearthdata.com/) provides the surrounding land context. Dune textures, coastal glow, sea colours and lighting are illustrative. The scale bar is approximate.
* qa.txt records the 20 location checks. IDs 0 through 6 follow the mission order in urls, and −1 represents Oman at Madha. For repeat browser testing, run node test.cjs with Playwright and Chromium installed, adjusting the Chromium path as needed. Browser checks do not replace student testing on physical phones and the expo screen.

## Pop-up book integration

On /eco-journey?heritage=1 the compass opens the atlas with a book query parameter, for example /games/seven-emirates/index.html?book=dubai. A supported page bypasses the opening for that visit. The atlas sends atlas:ready and atlas:book messages to its own origin. The book accepts only the active frame and known chapter IDs. Back to book returns to the selected emirate. A direct link works outside the frame as well. Invalid chapter names follow normal map startup. Local game badges stay separate from verified school progress.

Run `node book.cjs` against a production build served on port 8237, or set BOOK_URL to the full /eco-journey route. This exercises all seven chapter and game links in an isolated browser context. An Abu Dhabi result fixture checks that the local badge appears in the book.

## Map-first journey

The main Gaming Experience at `/eco-journey` hosts `/games/seven-emirates/index.html?journey=1`. Add `&lang=ar` to the map URL or use `/eco-journey?lang=ar` for Arabic. The standalone map URL and the original chapter links still work. Use `/eco-journey?heritage=1` for the complete book and library.

Select Use hands to load the existing hand model and request camera permission. With both hands in view, pinch with both hands and spread them apart. On the map, point with one index finger and pinch to open a chapter, or spread two hands to zoom. The compass enters the selected mission. Select Light up the map for the same reveal without a camera. Tab and Enter work throughout. Skip to mission bypasses the pop-up. The book waits at the question so the student controls reading time. Reduced motion and failed video playback use the matching still. Entering a game, hiding the page or leaving the journey releases the camera. To use gestures again after a mission, select Use hands.

The web build command above generates the atlas and the optional hands-v1.js using the existing book runtime. The chapter films and stills live in client/public/book. Run `python3 build.py Preview.html --journey` for a downloadable demonstration with embedded art, gestures and clips. The preview uses online missions and omits the full library and cross-origin award integration. Camera mode requires a supported secure context, model network access and camera permission.

Run `BOOK_URL=http://127.0.0.1:8246/eco-journey node combined.cjs` and `ATLAS_URL=http://127.0.0.1:8246/games/seven-emirates/index.html node hands.cjs` against the served build. Tests use a temporary browser profile, simulated completion and simulated landmarks. Check physical camera placement, light and responsiveness at the expo before opening to visitors.
