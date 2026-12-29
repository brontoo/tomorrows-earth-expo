# The Pearl Diver’s Secret
## سرّ غوّاص اللؤلؤ

Umm Al Quwain · Chapter 05 · Phase 2

## Play the opening

Open `Pearl-Diver-Opening.html` in a browser and select **Begin the story**. The standalone file works offline. Choose عربي for Arabic or EN for English. Changing language keeps your place.

You play as Noora, a marine researcher looking for the oyster bed described in a fictional journal. Open the chest, match each clue to an object and study the three sketches. Which landmark would you expect to remain in place? Follow the dhow back in time and locate the same landmark on the seabed.

Tap an object or use Tab and Enter. Incorrect choices give feedback and you can try again without a timer. Use the light bulb or H for a hint. The motion control or P toggles animation and the story honours the device’s reduced motion setting. Skip advances a single transition. Escape opens a leave prompt. Replay starts a new investigation.

The prologue ends at the historical oyster bank. The scene transitions and environmental effects are animated over illustrations. Swimming controls, rigged characters, the modern survey, restoration and sound are future work.

## Phase 1 gallery

Select Gallery on the cover. Use the gallery to jump between illustrations, or start at the journal and turn the pages with the arrows. Select عربي for Arabic. On a computer, the left and right keys move between views. Escape closes the enlarged view.

On **One bank, two eras**, move the divider to reveal the same rocky ledge at two moments in the story. Tap either era to fill the frame and repeat to return to the split. On **Tools across time**, choose any number to examine an object. Choose it again to hide its caption.

## Story and visual direction

Noora’s first clue is a shape. A split in a rock on the journal page echoes the notch on the bank. A bend in the pale sand helps her line up a second view. The student should recognise the site by looking carefully, without markers drawn across the water.

The story draws inspiration from Umm Al Quwain’s pearling heritage. The journal, family, rock, historic voyage and survey are fictional. The pictures cannot establish a change at Al Sinniyah, a cause for oyster loss or an expected rate of recovery. For a later evidence task, identify the dates, depth, season, location and source of any measurements. Label simulated records separately. Ask students to name one observation and one question the illustrations leave open.

## Plate guide

| Artwork | Role in the story | Visual cue to preserve |
| --- | --- | --- |
| house.png | Noora’s discovery | The brass clasp is the first interaction. |
| lid.png | Hinged lid | The top edge stays fixed as the inside of the chest comes into view. |
| chest.png | Inside the chest | The Fitaam, Dayyeen and pearl are clues to the diver’s work. |
| spread.png | The diver’s sketches | The notch on the right page leads to the historical bank. |
| first-light.png | Key art | Noora’s gaze, torch and shell form a triangle. Keep text clear of all three. |
| journal.png | The discovery | An ink sail echoes the dhow outside. The next shot can match the angle of its yard. |
| dhow.png | Crossing into memory | Light passes through the sailcloth. The warm reflection on the sea motivates the cut below the surface. |
| diver.png | A remembered dive | The line to the crew and woven bag distinguish the historical diver. |
| old-bank.png | The diver’s account | The notch, winding channel and ledges orient the viewer. |
| survey.png | Noora’s return | The same landmarks frame exposed stone, scattered shells and fewer fish. |
| recovery.png | A possible outcome | Patchy recolonisation leaves parts of the ledge exposed. A passing ray adds motion to the composition. |
| noora.png | Character reference | Retain natural proportions, teal hood, brass mask rim and the single cylinder silhouette. |
| tools.png | Prop reference | Wear at the edges of the journal and basket contrasts with sealed rubber and glass on the survey kit. |

## Lighting and motion targets for production

- On shore, carry warm side light from the shutters to the book. Keep the ink readable when Noora leans in. Turn one page with fingers in contact and a moving shadow across the paper.
- Below the surface, the same waves that bend the sunlight should move the bright patterns across sand, shells, fabric and skin. Darken those patterns under ledges and the hull. Reduce red light, contrast and detail with distance. Keep the background soft and the nearest shell edges crisp.
- The torch restores a little warmth at close range. Keep the beam faint in clear water. It should end on the first surface it meets. Light suspended grains sparingly within the beam.
- Hold a steady camera when comparing the bank. Vary fish spacing and depth. Let small fish use gaps between rocks. Do not slide the entire seabed or stretch painted figures to simulate swimming.
- In a later 3D pass, give Noora near-horizontal trim with small breathing adjustments. Drive her kick from the hip, allow knee and ankle follow-through, and delay fin flex. Her bubbles rise in uneven groups with each exhalation. The historical diver moves without a constant bubble stream. Keep his line, bag and fabric responsive to drag.
- Before final modelling, review period clothing, diving implements, dhow construction and vocabulary with an Emirati maritime heritage specialist. Check the modern regulator, mask seal, hose connections, fish and pearl oyster anatomy against specialist references. The illustrations guide art direction, not equipment use.

## Palette

| Colour | Use |
| --- | --- |
| Deep inlet · #061E25 | Interface and underwater shadow |
| Gulf teal · #11636B | Midwater and Noora’s fabric |
| Sea glass · #8DBDB1 | Reflected skylight |
| Aged brass · #B98345 | Journal hardware and diving details |
| Low sun · #FFDB9C | Light accents and controls |
| Nacre · #FFF6E2 | Shell glints and titles |

## Files

The art folder contains thirteen original PNG illustrations generated with OpenAI image generation for this project. The viewer uses compressed WebP copies and the project’s DM Sans, Fraunces and Noto Sans Arabic fonts. Font licences are included. The gallery retains the nine original plates. Four new images support the opening.

To rebuild the viewer from the source package, run `node package.cjs Pearl-Diver-Opening.html` in games/umm-al-quwain-pearl with Node and ImageMagick installed. Keep the included sibling font directory in place.

Run `node package.cjs --web` after story or gallery changes to refresh the web version at `/games/umm-al-quwain-pearl/index.html`. The web build loads the artwork on demand and shares the DM Sans and Noto Sans Arabic fonts with Sharjah.

## Browser checks

With Playwright and Chromium installed, run `node controls.cjs Pearl-Diver-Opening.html` from the source directory after rebuilding. To test a served version, set `GAME_URL` to the game URL and run `node controls.cjs`. The checks cover English and Arabic, desktop and mobile viewports, reduced motion, incorrect choices, hints, language switching, replay, exiting and the comparison gallery.
