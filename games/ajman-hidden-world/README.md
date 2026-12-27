# The Hidden World · العالم الخفي

Ajman chapter 04 • Wildlife Explorer • Masfout, Hajar Mountains

## Play as Noora

Download The-Hidden-World.html and open it in a modern browser. This offline copy embeds the artwork, game, bilingual fonts and licences. The website uses /games/ajman-hidden-world/index.html and the shared fonts in the neighbouring Sharjah game directory.

Two untimed trails lead to a six-entry field journal. Choose either tool at camp. Complete one trail and use the first button in the journal to continue with the other. Returning to camp or starting a new full game clears the journal. Switching languages keeps the current observations and photos. There is no account, expo stamp, persistent score or upload.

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

## Development and testing

The editable game files and WebP and PNG artwork are in client/public/games/ajman-hidden-world. The WebP copy of the camp portrait is small enough for the embedded CSS background. Keep its original PNG for future art work. Run the following commands from games/ajman-hidden-world.

- Run `node package.cjs` after any source change to update the standalone HTML. Keep the folder structure for access to the shared fonts and licences.
- Run `node check.cjs` to verify camera geometry, hit areas and pose ranges.
- With Playwright and Chromium installed, run `node controls.cjs` to exercise the standalone build. Set CHROMIUM to a custom browser executable if needed. Set GAME_URL to the full web game URL to test a served build.
- For release review, try a real phone in both orientations and the expo display. Check that the controls, Arabic text and readings remain legible. Test a drag onto a moving ant, pause mid-flight, swap languages and complete both trails in each order.

This illustrated landscape is inspired by Masfout. Species, relative sizes and site details are illustrative. The game does not identify real nest or den locations. Seek a local naturalist review before classroom release.
