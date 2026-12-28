# The Hidden World · العالم الخفي

Ajman chapter 04 • Wildlife Explorer • Masfout, Hajar Mountains

## Play as Noora

Download The-Hidden-World.html and open it in a modern browser. This offline copy embeds the artwork, game, bilingual fonts and licences. The website uses /games/ajman-hidden-world/index.html and the shared fonts in the neighbouring Sharjah game directory.

Choose **Start mission** to meet Noora. In this fictional assignment, hikers need a route through Masfout that protects wildlife. Four illustrated scenes introduce the camera, hand lens and trail map. The silent briefing runs for about 24 seconds and waits for the student to select **Open camera**.

- Pause or resume with P. Choose a scene on the progress bar or use the left and right arrows. When the last scene ends, select Replay to watch again. Reduced motion starts with static scenes that students can advance at their own pace.
- Change languages during the briefing, choose **Skip to camera** to begin observing or return to camp with the home button or Escape.
- In each activity, tap the progress indicator in the header to open Noora’s field plan. It shows what to look for and counts discoveries made so far.

For shorter expo visits, jump straight to Camera, Hand lens or Trail from camp. Starting with either observation tool lets students continue with the other from the journal. All six discoveries lead into the untimed ecosystem challenge. Skipping activities leaves them uncredited.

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

## Balance the ecosystem

Students plan a walking trail through an illustrated Masfout clearing.

1. **Build the food web** — Arrows point from food to eater. Two links are drawn at the start. Tap the highlighted food source and its consumer or drag between them. Five more links complete the model. Both orders work for the two beetle hunters. The journal gives evidence for each step.
2. **Predict the impact** — Imagine that a path through a shady refuge leaves fewer beetles in the area. Select the two hunters directly affected and check the prediction. The feedback distinguishes direct feeding links from possible effects further along the web.
3. **Reroute the trail** — Protect wildflowers, shaded stone and acacia seeds. Tap near the guides or move the numbered markers. Keyboard players can use Tab and the arrows, Shift for larger moves, and Home or End for the limits. The path must clear all three marked areas along its entire length. Test and adjust as often as needed.

The food web shows a selection of possible feeding links and the route uses simulated protection zones. This fictional exercise does not predict actual population changes or prescribe a route for a real site.

## Field report and expo use

Open Field report to review the route and explore the three habitat notes. Save field card creates a PNG on the visitor’s device. Full visits include the student's three in-game photos and hand-lens findings. A direct visit gives a route card with no unearned discoveries. No camera permissions, student names or server storage are used.

Use Try another route to repeat the map. Select Next visitor to clear the journal, return to English and restore the device motion preference. Saved files remain in the browser’s download location. On a shared kiosk, manage downloads according to the venue’s normal practice.

## Development and testing

The editable game files and WebP and PNG artwork are in client/public/games/ajman-hidden-world. The WebP copy of the camp portrait is small enough for the embedded CSS background. Keep its original PNG for future art work. Run the following commands from games/ajman-hidden-world.

- Run `node package.cjs` after any source change to update the standalone HTML. Keep the folder structure for access to the shared fonts and licences.
- Run `node check.cjs` to verify camera geometry, hit areas and pose ranges.
- With Playwright and Chromium installed, run `node controls.cjs` to exercise the standalone build. Set CHROMIUM to a custom browser executable if needed. Set GAME_URL to the full web game URL to test a served build.
- For release review, try a real phone in both orientations and the expo display. Check that the controls, Arabic text and readings remain legible. Test a drag onto a moving ant, pause mid-flight, swap languages and complete both trails in each order. Check that a path cutting a protected area between markers fails and that a safe route passes. Test card downloads and the next visitor reset.

This illustrated landscape is inspired by Masfout. Species, relative sizes and site details are illustrative. The game does not identify real nest or den locations. Seek a local naturalist review before classroom release.
