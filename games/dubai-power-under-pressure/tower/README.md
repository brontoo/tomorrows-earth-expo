# Power Under Pressure · Dubai

The Dubai mission uses one interactive three-storey cutaway throughout the shift. The English and Arabic briefing introduces Noura as the building's energy engineer. The four-minute timer waits for Start mission. Select equipment on any floor to route Noura there, tap the floor to walk, or use arrows or WASD. Up and down use the stairs. Hold Shift to hurry. Use E at equipment. For lights, screens and standby power, tap Lock or E when the needle is in the green band. For cooling, blinds and the final sync, hold the action button or E until the meter fills (1.6, 1.8 and 2 seconds respectively). Releasing or pausing preserves progress at that control. Leaving cancels it. Scan with F. Escape cancels a destination or calibration, then pauses. Touch controls offer the same actions.

## Shift rules

Follow the numbered gold button or choose individual markers. Collect the sensor chip at reception, then scan to reveal the blinds and standby strip for the rest of the shift. Repair cooling, blinds, corridor lighting, screens and standby power in any order. A surge can reset the AC or lights after at least three fixes. The alert shows the demand changes for both the new repair and the reset, with a shortcut to the affected room. Restore the reset device and synchronize the lobby console once all five faults are resolved.

The shift clock and grid load freeze while Noura inspects a room. For cooling, turn the dial with a finger, mouse, arrow keys or the plus and minus buttons. Try different temperatures to see how comfort and projected demand change. The team asks for the midpoint of 23–25°C. Select 24°C and hold to apply. Only the completed hold reduces demand by 640 W. The preview linearly interpolates an illustrative load change from the 18°C baseline, independent of the other repairs.

For other investigations, select a response by button or number key. An unsuitable choice offers a hint. The first timed Lock moves more slowly and misses carry no penalty until the first successful Lock. Enable Expo Assist in the briefing or pause menu to replace timed Locks with Confirm. Hold actions still require a sustained press. A missed calibration or surge does not repeat a solved question. The results show how many of the five decisions were correct on the first attempt.

A colleague visits the meeting room and returns to the corridor. After calibration the corridor lights respond to movement. A worker moves between desks 1 and 3. The live chart stays on its source screen during the walk and moves across when the worker sits down. The evidence and answers freeze together during each decision. Select only the two idle displays. Once configured, sleep follows desk use automatically. The servers and exit light must stay online. Inspecting them is safe. Attempting to switch off either costs a shield. Two consecutive failed calibrations on one device also cost a shield. The shift ends after four minutes, three safety strikes or grid overload.

The power reading represents an illustrative instantaneous load. The starting 4,016 W falls to 2,664 W after all five fixes. The separate grid load percentage represents game pressure. It is not a measured reading or an estimate of annual savings.

## Movement

A normal floor change takes 2.84 seconds up and 2.72 seconds down from the first step to the exit. Holding Shift speeds the stair cadence by 15% and releasing it eases back to normal. The approach, landing and walk to the selected device are part of each route. A new destination during a climb takes effect at the next safe floor.

The route in `stairway.js` and the articulated poses in `../phase2/tower-poses.js` share the same foot-contact clock. Forward and downhill foot trajectories differ. The character turns in depth through the half-landing and rolls each shoe from heel to toe. On level ground, `gait.js` fits the step length to each route. A launch, alternating steps and a final left or right foot placement share a clock with the distance travelled. Releasing a direction key finishes the weight transfer before stopping.

Task markers, floor numbers and rewards share a fixed row above each walking path. Narrow screens retain the full button hit areas while showing instructions in the action bar.

## Audio

Open the speaker in the briefing or **Pause → Sound settings** during play. The in-game speaker and **M** toggle mute. Music and office effects have independent levels that persist in this browser when storage is available. No audio starts until Start mission. Pausing or hiding the tab suspends the audio clock. During a question, the score and office ambience play quietly so the decision feedback remains audible.

Walking, hurrying, turning, reaching and stairs are silent. Air conditioning, servers, distant meeting-room noise and occasional keyboard activity run on the audio clock. Scans, controls, holds, answers, warnings and repairs have distinct cues. Reducing cooling and standby demand softens the equipment noise. The server stays on.

The Dubai arrangement uses the project's original Tidal Light recordings in `../../troubled-waters/music/`. Piano and harp, plucked strings and the lower piano layer play in sync at about 95 bpm. Grid pressure and repairs change their balance. The separate arrival theme plays once on victory. The acoustic samples come from VSCO 2 Community Edition by Sam Gossner and Simon Dalzell, with sample cutting by Elan Hickler of Soundemote, CC0 1.0. See the Troubled Waters studio folder for sample details. No music from the current Abu Dhabi game is used.

## Stars and Dubai stamp

Completing the console sync earns one star. Keep both protected systems online for a second star. Answer all five energy decisions correctly on the first attempt for another star. A missed calibration or interrupted hold never changes the decision score. An unfinished shift earns no stars.

The results show the same rooms and occupants before and after the changes. Drag the comparison or focus it and use the arrow keys. Reduced motion skips the automatic reveal. The Dubai stamp records the highest completed score on this browser when storage is available. Anyone sharing the browser can see this score. The travel book shows it separately from the seven verified challenges.

## Build and test

Use Node 20 or later. Install the shared dependencies with `npm ci --prefix ../phase2` and run `npm test` and `npm run build` in this folder. The standalone `dist/index.html` embeds all art, motion frames, music, fonts and code. For production, run `node build.cjs --web` and copy the contents of `dist/web/` to `client/public/games/dubai-power-under-pressure/`. The web build serves reusable assets alongside the HTML. The earlier guided prototype remains in the sibling phase2 directory. The original Live Grid Shift files are unchanged.

Run `node audio-check.cjs` after building to check actual browser output, pause, mute, both volume settings, preference retention and silent movement. Run `node controls.cjs` after building to play through both languages with Playwright and Chromium. This checks pointer, keyboard and emulated touch input, including the dial, chip and scan order, practice, Expo Assist, surge recovery, interrupted holds, the comparison slider, the Dubai stamp and replay. Run `node clearance.cjs` to check the walking path against visible markers, labels and floor numbers on four viewport sizes. Set GAME_URL to test a hosted build. Set `CHROMIUM` to change the browser executable.

The engineer portrait, office cutaway and daylight street were generated for this mission. The exterior curb follows the lobby floor on resize, including when portrait shortcuts are visible. The action atlas contains 599 transparent frames rendered from the existing Noura rig with the CMU walk and stair data credited in `../phase2/assets/mocap.txt`. The standard build uses the included atlas. To render it again, make Playwright and Chromium available to Node and run `node bake-tower.cjs` from phase2. Set CHROMIUM to the browser executable if it differs from /usr/bin/chromium. The rendering script supersamples at 384 × 512 per frame and crops the transparent margins before downsampling into 160 × 224 cells. It samples the 3D rig, including the contact poses for reaching, scanning and climbing. The game advances the walk frames by distance travelled.

Run `node bake-staff.cjs` from tower to rebuild the separate 160-frame staff atlas. The office characters use procedural Three.js models and the existing phase2 gait samples for the corridor walk. The room detail view captures the current office canvas before drawing the player and markers.
