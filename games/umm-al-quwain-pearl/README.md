# The Pearl Diver’s Secret
## سرّ غوّاص اللؤلؤ

Umm Al Quwain · Chapter 05 · Guided water tests and oyster rescue

## Expo and rewards

Open `Pearl-Diver-Guided.html` for the standalone game. The expo build adds a mission card at `/games/uae-eco-missions/index.html` and a launch button in the Umm Al Quwain chapter of both travel books. Return from the cover with **All missions** or **Travel book**. The standalone file omits these links.

1. Choose **Start the adventure** to follow the journal, or **Find clues** to enter the historical dive. Record all three clues and choose **Next · Test the water** in the log.
2. Use the gold button after each test to swim to the next one. Flag the two unusual readings and choose **Next · Save the oysters**. The rescue map shows what the repeat tests found.
3. Keep at least 9 of 12 oysters alive and choose **Collect your pearl**. The pearl celebrates the successful trial. Finishing all three activities earns the Umm Al Quwain game stamp and three game stars. Starting with a later activity leaves the skipped activities open. Follow the prompts to finish those activities without rerunning a successful trial.
4. **Save field card** downloads a PNG in the selected language. **My travel stamps** opens the expo collection. **Home** returns to the cover. Choose **Start the adventure** for the next student or **My pearl** to revisit the best result.

The browser stores the two activity flags and survivor count together under `sevenEmirates:pearlDiver:best:v1`. The best run has the most activities completed, then the most survivors. The game never combines separate runs. On a shared display, anyone using the same browser can see this souvenir. It carries no student identity and does not change the teacher-verified total. With storage blocked, save the card before leaving. Offline browsers differ in how they handle storage for local files.

The source archive includes the standalone game and the changed expo files. Running the full selector and travel books requires the parent Tomorrow’s Earth Expo project. The shared `shared/pearlPassport.ts` file must stay in place when building the game.

## Expo equipment check

On the venue display, use the event browser at its actual zoom and resolution. Tap the mission card, play through the three activities, check touch alignment and read the journal from the student viewing position. Check music and effects on the venue speakers, verify mute, then try saving a card. Return to the travel book, check the stamp and start a fresh run for the next visitor.

## Sound and movement

Open `Pearl-Diver-Guided.html` and choose an activity, or tap the speaker to listen on the cover. Music starts after a gesture. Use the speaker to set music and effects separately, or press **M** to mute both. The game remembers the mix where browser storage is available. The dive pause menu silences the mix, and hiding the tab suspends audio. All clues can be solved with the sound off.

| Scene | Music and environmental cues |
| --- | --- |
| Prologue | The oud and flute accompany the chest and journal. Shore sounds give way to the plunge as the waterline passes the camera. |
| Dive into History | Harp and strings over a submerged ambience. Breathing drives the bubble stream, movement and sound together. The torch fades as the fish come out. |
| Test the Water | A quieter pulse under the instruments. Probe travel, calibration, oxygen values and verified readings have distinct cues. |
| Save the Oysters | Plucked strings and flute build as clusters settle and the next school of fish arrives. A brief harp flourish closes the field journal. |

The original instrumental cues and field effects were created with Sound for this fictional experience. The game uses the eight MP3 files in `sound/`. Keep the effect offsets in `sound.js` aligned with the cue sheet there if you edit `touch.mp3`. Web builds fetch tracks as the player reaches each chapter. Standalone builds embed the tracks and require no internet access. The score softens while the student reads. No sound or microphone permission is needed apart from normal browser playback.



## Save the Oysters

Open **Save the Oysters** from the cover, finish the present-day survey or go directly to `/games/umm-al-quwain-pearl/index.html#restore`. The standalone file includes all three activities and works offline.

1. Tap a site to see the team’s follow-up results. Look for steady temperatures and enough oxygen for six months. Confirm the site to start placing oysters.
2. Find three rocks on the seabed. Tap **+** to place four young oysters at a time. Tap **−** to move a cluster. Sand can bury young oysters. Use Tab and Enter for keyboard play.
3. Run the trial. Pause it, step through individual months or skip to the results. With reduced motion the trial starts paused.
4. Compare survival with the target of nine out of twelve. **Try another place** keeps the layout and last result so students can change one thing and compare. **Review months** steps through the same trial. A successful trial opens a field journal with a downloadable card in the selected language. **Retry trial** clears the trial and comparison while preserving completed investigations.

The artwork shows a representative plot, with the same layout at each site to isolate the effect of changing water conditions. The classroom model in `restore.js` assigns losses from shifting sand in months one and two, then from sustained heat at the ledge or recurring low oxygen at the hollow in months three and five. The channel has stable follow-up readings in this fictional scenario. A single oyster can only be counted as lost once. The numbers illustrate the effect of two decisions. They have no predictive value for actual restoration work.


## Test the Water

Choose **Next · Test the water** after finding all three historical clues, select **Test the Water** on the cover or open `/games/umm-al-quwain-pearl/index.html#survey`. Compare the split rock in the two illustrated scenes. Choose **Swim to the thermometer** to follow the guided route. **Explore on my own** allows free swimming in any order.

| Site | Student action | Fictional reading | Previous seven mornings |
| --- | --- | --- | --- |
| Ledge | Match the probe depth to the reference | 35.2 °C | 31–33 °C |
| Channel | Calibrate a meter against a 35.0 g/kg standard, then test a sample | 40.2 g/kg | 39–41 g/kg |
| Hollow | Read the overnight oxygen record and identify its minimum | 3.1 mg/L | 5.4–6.2 mg/L |

The readings in `survey.js` represent an invented 4 September survey at 06:00 and 3 m depth. The ranges describe the preceding seven mornings at each simulated station. They do not establish tolerance limits, real conditions at Al Sinniyah or the cause of a change in oyster abundance. Students tap the two dots outside the green bands. Temperature is above its usual range and oxygen is below it. The salt reading falls inside its band. Incorrect taps explain how to compare the numbers. Students can try again freely.

Each instrument supports retries, language changes and reduced motion. Its reading enters the log only on completion. Restarting the survey clears all three. The team repeats all tests at all three places before the rescue. Students use that evidence to choose a home.

## Dive into History

Open `Pearl-Diver-Guided.html` in a browser. Choose **Find clues** to try the swim immediately. **Start the adventure** starts at Noora’s sea chest and leads to the same dive. This is an untimed fictional reconstruction of an oyster bank.

Tap open water or drag to guide Noora. Use the arrow keys or WASD to steer. The three site buttons also work as shortcuts, or press 1, 2 or 3. Press Enter to investigate a nearby site. P or Escape pauses the dive and L opens the log. Reduced motion uses instant travel for selected destinations. You can turn it on or off in the pause menu.

| Site | Investigation |
| --- | --- |
| Oyster ledge | Tell attached oysters apart from an empty shell or seagrass. |
| Dive line | Trace the diver’s lifeline to his partner aboard the dhow. Distinguish it from the weighted line used on descent. |
| Shelter | Dim the light, wait for three fish to emerge and take an in-game photo. |

Discoveries work in any order. The photo stays in memory for the current dive and is cleared on replay. The final log invites the student to consider how to study the bank today. Choose **Next · Test the water** to begin the survey.

## Phase 2 opening

Select **Start the adventure**. The standalone file works offline. Choose عربي for Arabic or EN for English. Changing language keeps your place.

You play as Noora, a marine researcher looking for the oyster bed described in a fictional journal. Open the chest, match each clue to an object and study the three sketches. Which landmark would you expect to remain in place? Follow the dhow back in time and locate the same landmark on the seabed.

Tap an object or use Tab and Enter. Incorrect choices give feedback and you can try again without a timer. Use the light bulb or H for a hint. The motion control or P toggles animation and the story honours the device’s reduced motion setting. Skip advances a single transition. Escape opens a leave prompt. Replay starts a new investigation.

When the book opens, the camera pulls back to Noora’s eye line. The reading and inspection shots share `art/journal.png`. The left wristwatch, leather edges, page fold and drawings stay in place as the view moves closer. Thumb motion and contact shadows stop in reduced motion. The positions of the knuckles and camera windows in `opening.js` refer to the 1672 × 941 artwork. Keep the scene left-to-right when translating the interface so the hands stay anatomically correct.

The prologue ends at the historical oyster bank. Select Dive into History to swim beyond the landmark.

## Phase 1 gallery

Select Gallery on the cover. Use the gallery to jump between illustrations, or start at the journal and turn the pages with the arrows. Select عربي for Arabic. On a computer, the left and right keys move between views. Escape closes the enlarged view.

On **One bank, two eras**, move the divider to reveal the same rocky ledge at two moments in the story. Tap either era to fill the frame and repeat to return to the split. On **Tools across time**, choose any number to examine an object. Choose it again to hide its caption.

## Story and visual direction

Noora’s first clue is a shape. A split in a rock on the journal page echoes the notch on the bank. A bend in the pale sand helps her line up a second view. The student should recognise the site by looking carefully, without markers drawn across the water.

The story draws inspiration from Umm Al Quwain’s pearling heritage. The journal, family, rock, historic voyage and survey are fictional. The pictures cannot establish a change at Al Sinniyah, a cause for oyster loss or an expected rate of recovery. For a later evidence task, identify the dates, depth, season, location and source of any measurements. Label simulated records separately. Ask students to name one observation and one question the illustrations leave open.

## Plate guide

| Artwork | Role in the story | Visual cue to preserve |
| --- | --- | --- |
| nursery.png | Restoration plot | Keep the four rock surfaces aligned with the placement controls. |
| spat.png | Oyster clusters | Four transparent quadrants supply the individual shells. |
| return.png | Field card | Noora revisits the trial. |
| field.png | Field briefing | Noora investigates the empty shells with her sensor. |
| silent.png | Return to the reef | Preserve the channel, ledge and hollow from the earlier panorama. |
| reef.png | Swimming corridor | One panorama from the oyster ledge to the hollow. |
| ledge.png | Oyster study | A cluster shares rock beside a detached shell and seagrass. |
| hollow.png | Photography | A shaded recess opens into water where the fish emerge. |
| swim.png | WebGL fallback | 48 transparent poses rendered from the 3D swimmer. |
| house.png | Noora’s discovery | The brass clasp is the first interaction. |
| lid.png | Hinged lid | The top edge stays fixed as the inside of the chest comes into view. |
| chest.png | Inside the chest | The Fitaam, Dayyeen and pearl are clues to the diver’s work. |
| spread.png | Concept reference | The painted studies informed the new journal. |
| first-light.png | Key art | Noora’s gaze, torch and shell form a triangle. Keep text clear of all three. |
| journal.png | Reading through Noora’s eyes | The dhow is on the left. The split rock and shells share the right page. |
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
- For the swimmer, give Noora near-horizontal trim with small breathing adjustments. Drive her kick from the hip, allow knee and ankle follow-through, and delay fin flex. Her bubbles rise in uneven groups with each exhalation. The historical diver moves without a constant bubble stream. Keep his line, bag and fabric responsive to drag.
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

## Animation and build

The three-dimensional swimmer in `swimmer.js` uses articulated joints, independently bending blades and a hose with moving endpoints. She turns through the camera and coasts between kick bursts. The background is an illustrated side-view panorama. `sea.js` draws schools of fish, suspended particles, surface glints, shafts of light, bubbles and the torch beam. Three.js runs in a transparent canvas over these layers. Browsers without WebGL 2 use a sprite sheet rendered from the same model. They have fewer intermediate poses.

The diver’s face in `portrait.js` wraps the eyes and brows around a single curved surface. The live model blinks and uses a soft fill behind the visor. Reduced motion and the 48 fallback poses keep the eyes open. The fallback sheet uses eight columns and six rows. Its 512-pixel frames keep it within 4096 pixels across. Rebuild the sheet after any change to the portrait or mask.

The art folder includes PNG illustrations generated for the game with OpenAI image generation and the rendered pose sheet. The original nine plates remain in the gallery. The standalone page embeds the images, scripts and three typefaces. The web build shares fonts with Sharjah. Font and Three.js licence notices are included.

From the source package, keep the sibling font paths in place. Install Node, ImageMagick with `convert` and WebP support, then in `games/umm-al-quwain-pearl` run the following commands.

```sh
npm install --no-save --package-lock=false --prefix . three@0.186.1 esbuild@0.25.10 playwright
node package.cjs Pearl-Diver-Guided.html
node package.cjs --web
```

The full repository already supplies Three.js and esbuild. The web route is `/games/umm-al-quwain-pearl/index.html`. If you modify the rig, run `node render-swim.cjs` before rebuilding to refresh the fallback sheet and the matching mask and torch coordinates.

## Browser checks

Run `node expo-check.cjs Pearl-Diver-Guided.html` for a complete offline journey. With `GAME_URL` set to the served game, run `node expo-check.cjs` to test the normal sequence, starting with restoration or survey, the partial award, stamp persistence, replay, blocked storage and the Arabic card. The test uses simulated touch at 1920 × 1080, 3840 × 2160 and 390 × 844.

Run `node sound-check.cjs Pearl-Diver-Guided.html` to test the offline mix or set `GAME_URL` and omit the filename to test served audio. This checks real decoding, signal levels, mute, independent controls, pause, replay and saved settings.

With Playwright and Chromium installed, run `node controls.cjs Pearl-Diver-Guided.html` for the prologue and gallery and `node dive-check.cjs Pearl-Diver-Guided.html` for the swim. Run `node survey-check.cjs Pearl-Diver-Guided.html` to cover the survey, handoff, wrong answers, cancelled measurements and replay. Run `node restore-check.cjs Pearl-Diver-Guided.html` to check all three sites, the 9/12 boundary, monthly review, comparison, replay and both card downloads. Set `CHROMIUM` to an installed Chromium binary if needed. To run any test against a server, set `GAME_URL` to the full game URL. Tests simulate touch and keyboard controls, both languages, WebGL and fallback rendering, incorrect guesses, the photo challenge, replay and reduced motion.
