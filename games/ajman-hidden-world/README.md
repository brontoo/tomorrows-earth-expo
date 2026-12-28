# The Hidden World · العالم الخفي

Ajman chapter 04 • Wildlife Explorer • Masfout, Hajar Mountains

## Play as Noora

Download The-Hidden-World.html and open it in a modern browser. This offline copy embeds the artwork, game, bilingual fonts and licences. The website uses /games/ajman-hidden-world/index.html and the shared fonts in the neighbouring Sharjah game directory.

Choose **Start mission** to meet Noora. In this fictional assignment, Noora investigates how clearing two flower patches might affect pollinators. Four illustrated scenes introduce the camera, hand lens and Nature Lab. The silent briefing runs for about 24 seconds and waits for the student to select **Open camera**.

- Pause or resume with P. Choose a scene on the progress bar or use the left and right arrows. When the last scene ends, select Replay to watch again. Reduced motion starts with static scenes that students can advance at their own pace.
- Change languages during the briefing, choose **Skip to camera** to begin observing or return to camp with the home button or Escape.
- Where shown, tap the progress indicator in the header to open Noora’s field plan. It shows what to look for and counts discoveries made so far.

For shorter expo visits, jump straight to Camera, Hand lens or Nature Lab from camp. Starting with either observation tool lets students continue with the other from the journal. All six discoveries lead into the untimed ecosystem challenge. Skipping activities leaves them uncredited.

Returning to camp or starting a new full game clears the journal. Switching languages keeps the current observations and photos. There is no account, expo stamp, persistent score or upload.

## Wildlife camera

Find a bird, a mammal and a reptile. Photograph each and answer a question about its surroundings. A branch offers a hunting perch, an overhang gives shade and a sunlit stone offers warmth.

- Drag to explore. Pinch or use the mouse wheel to zoom. Tap an animal for autofocus. Press the shutter when it turns gold.
- Use the arrows to pan, + and − to zoom and Space to shoot while the viewfinder is focused.
- The roller, fox and rock lizard move independently. Each saved photo uses the animal pose in the viewfinder at capture time.

## Hand lens

Tap a detail or drag the lens and release to inspect it. On tall phones, move the marker in the lower picture and look at the magnified view above. Keyboard players can move the lens with the arrows, hold Shift for larger steps and press Enter to inspect.

1. **Pollen express** — Examine the bee, watch it fly to the second flower and locate the centre where pollen could land.
2. **The seed trail** — Inspect the open pod, find an ant carrying a seed and follow the trail to the nest entrance without disturbing it.
3. **A cooler refuge** — Measure sunlit and shaded stone with the virtual sensor. Compare the readings and choose a shelter for the beetle. The values of 47°C and 32°C are simulated examples, independent of local weather.

H gives a clue and P pauses or resumes motion on both trails. With reduced motion enabled, the animals start still and travel steps resolve immediately. Students can retry an observation as often as they wish.

## Nature Lab — The Missing Flowers

The third activity on this branch is the first Butterfly Effect experiment. Start it from camp or open the web game at /games/ajman-hidden-world/index.html#flowers. The separate Ajman-The-Missing-Flowers.html preview starts here too. Use Home to play the entire mission.

1. **Predict.** Watch bees visit the flowers and predict how often they will visit after two patches are cleared. Every prediction can be tested.
2. **Run the first trial.** Tap the two marked patches or swipe across them. Choose Run time. Drag the timeline, use Next or select a time label to examine the meadow from day one through the following season. The seedlings are the small green plants in front of each clump.
3. **Redesign.** Rewind and choose two patches to clear. Tap a cleared patch to undo. The gold paths show short flights in the model. Leave three patches in a continuous chain to complete the challenge. You can try again after any other outcome.
4. **Compare.** Drag the divider to inspect each layout and identify the plan with more opportunities to transfer pollen. Earn the Pollinator Protector badge. Save field card downloads a PNG. A full run also includes the three wildlife photos.

The same controls support English and Arabic. On a keyboard use Tab and Enter to select patches and arrows on a focused slider. P pauses motion. With reduced motion enabled, Next advances without autoplay. Opening Help or leaving the browser tab pauses the simulation.

### Classroom model

All plots represent equal areas. The model holds the cleared area constant and varies the arrangement of the three remaining plots. A surviving patch produces one illustrative seedling. Each adjacent pair contributes an extra seedling to each of its two plots. Zero, one and two adjacent pairs produce three, five and seven seedlings respectively. The gold lines show which patches count as neighbours. The animation illustrates potential pollen transfer. It does not count individual visits to predict real seed set.

This is a teaching model. Bees can cross gaps. Species, flowering time, weather, nesting sites, water and soil affect real outcomes. Ask students what other conditions they would measure before applying their finding in the field. Keep real vegetation undisturbed.

### Art and device use

The game uses a fixed-view, layered Canvas scene. The botanical atlas provides independent flowers, leaves and shoots. The renderer models depth, moving stems, bee landings, wing strokes, seed dispersal, time of day and pollen transfer. There is no audio track. Replay resets the experiment. Returning to camp clears observations while retaining language and motion preferences. Saved cards remain on the device.

## Development and testing

The editable game files and WebP and PNG artwork are in client/public/games/ajman-hidden-world. The WebP copy of the camp portrait is small enough for the embedded CSS background. Keep its original PNG for future art work. Run the following commands from games/ajman-hidden-world.

- Run `node package.cjs` after any source change to update the standalone HTML. Use `node package.cjs Ajman-The-Missing-Flowers.html` to generate the experiment-first build. Keep the folder structure for access to the shared fonts and licences.
- Run `node check.cjs` to verify camera geometry, hit areas, pose ranges and all ten clearing combinations.
- With Playwright and Chromium installed, run `node controls.cjs` to exercise the standalone build. Set CHROMIUM to a custom browser executable if needed. Set GAME_URL to the full web game URL to test a served build.
- For release review, try a real phone in both orientations and the expo display. Check that the controls, Arabic text and readings remain legible. Test a drag onto a moving ant, pause mid-flight, swap languages and complete both trails in each order. Test both clearing patterns, the comparison slider, the badge download and replay.

This illustrated landscape is inspired by Masfout. Species, relative sizes and site details are illustrative. The game does not identify real nest or den locations. Seek a local naturalist review before classroom release.
