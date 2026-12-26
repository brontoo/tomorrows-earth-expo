# Power Under Pressure • Dubai

## Phase 3 · Building energy investigation

Noura investigates a sudden rise in electricity demand at a Dubai office. This bilingual, guided 3D prototype runs independently of the Expo site. The source stays in the existing phase2 directory so the previous build instructions and shared asset paths still work.

Open the standalone HTML in a WebGL 2 browser. All assets and code are embedded. The sound button mutes the fan, blind motor and instrument cues. Noura moves silently. The language switch preserves progress.

### Play

1. Walk to the display. Compare each floor's share of its available capacity and select the highest one. Select the illuminated stairs.
2. Raise the scanner. Toggle visible and thermal views to examine the room. Tap both the sunlit table and the cool vent, then walk to the controls.
3. Tap the wall buttons or the on-screen controls to set the target for this meeting to 24°C. Lower the shades and check the change in demand.
4. Check the corridor sensor. Drag the dimmer or use the plus and minus buttons. Aim for 500–530 lux. When a cloud passes, compare the effect of a fixed setting with automatic dimming.
5. Inspect the three studio computers. Use the screens and task information to decide which can sleep without interrupting work.
6. Measure the router, printer and backup drive. Identify where eco mode can reduce standby demand while preserving the upload and backup.
7. Protect the circuits that keep the evacuation route lit and the servers cool. Switch off the decorative light sculpture.
8. Return to the lobby, review the changes and select **Sync building**. The display compares monitored power before and after the investigation. Restart resets the readings and returns to the initial lobby.

Use touch, a mouse or the keyboard. Tab and Enter activate buttons. E advances the current guided action, F switches scanner modes and the arrow keys adjust the thermostat or dimmer. At the studio stations, tap the objects or their markers, or use 1, 2 and 3 to select them from left to right. Movement follows a fixed route between stations. Approach the automatic doors at the top of the stairs to enter the meeting room. The camera fades as Noura passes the threshold.

### Animation and scene review

- Noura takes shorter opening and closing steps and follows a curve through corners. Her gaze leads her shoulders. Her hips and shoulders rotate in opposite directions, and the forearms follow the swing of the upper arms. The camera follows her path independently of the weight shift on each step.
- The walking rig anchors the supporting shoe. On level ground the free foot rolls from toe-off to heel-first contact. On stairs the knee lifts before the shoe crosses each step edge. The lower front of the jacket follows the rising thigh.
- Each lobby and wall control has a contact point in world space. The finger extends toward it, with a short retraction between consecutive taps. Six fast increases can run in sequence.
- The scanner travels between Noura’s belt and her hand. Both clues must be recorded before she stows it and walks to the wall panel.
- The blinds unroll with a fixed bottom rail thickness. The weave and direct sunlight follow the moving fabric. Reflections come from a second, low-resolution camera beneath the floor. The two rooms share a distant skyline image and use separate lighting.
- The camera and control layout adapt to portrait screens. A device with hardware-accelerated WebGL 2 is recommended for smooth motion.

### Interpretation

The dashboard percentages compare the loads to each floor's own capacity. The room meter displays instantaneous simulated electrical power in kW. The temperature display separates the requested setpoint from the air reading. The educational model accelerates the air response. Its coefficients, percentages, thermal colours and power values are illustrative. They cannot establish actual building savings. The dynamic shades, thermal materials and character are real-time geometry. The distant skyline and opening illustration are image assets.

The lighting task uses a fictional target for this sensor. In full daylight, 420 lux comes through the windows and the LEDs add up to 400 lux at 240 W. A cloud reduces daylight to 180 lux. The controller uses 192 W during the cloud and 48 W as daylight returns. The report uses the same daylight conditions for the two lighting readings.

The lobby total includes only the five monitored groups. It starts at 4,016 W and uses the meeting room reading captured when you review the room. Time spent at the controls can change the final value. The percentage is the reduction in instantaneous demand for these groups. The exercise does not estimate annual energy use, cost or whole-building savings. Safety interlocks prevent the simulated player from cutting essential power.

### Build from source

Keep the sibling folders in the archive together. From the directory containing `dubai-power-under-pressure` and `troubled-waters`, run the following commands with Node.js 20 or later.

```sh
cd dubai-power-under-pressure/phase2
npm ci
npm test
npm run build
```

The result is `dist/index.html`. The tests check foot contacts, shoe clearance at five points on each sole, leg reach, gait continuity, the turn away from the thermostat, stair count and thermal response. The implementation reuses the earlier Noura portrait, garment geometry, utilities, face map and licensed fonts. The character adapter checks the shared garment topology so that changes to its mesh layout cannot silently move the wrong pieces.

The audit tests cover light levels and controller response, out-of-order actions, unsafe shutdown attempts, monitored power totals, starting a fresh run and repeated synchronization. The additional environments are created when the corridor is first opened and reused on replay.

### Walking and stairs

The level walk uses CMU trial [07_02](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/007/07_02.bvh). The climb uses [83_32](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/083/83_32.bvh). Each clip contributes one complete cycle. The samples drive weight transfer, pelvis and shoulder angles, individual arm swings, head movement, ankle travel and foot pitch. The route controls direction and step length. Inverse kinematics keeps the support foot planted and fits the free foot to each tread. Noura's gaze, pivots, finger gestures and equipment handling remain procedural.

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. Bruce Hahne produced the BVH conversion. See the [usage terms](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/READMEFIRST.txt).

The build embeds the attribution and the compact curves in the standalone page. It needs no external animation requests. To regenerate the curves locally, save the two linked raw BVH files as `07_02.bvh` and `83_32.bvh` in the same directory, then run `node import-gait.mjs /path/to/recordings` from this folder. The converter samples the two halves of each cycle separately, removes translation and posture offsets, filters the loop seam and writes `gait-data.js`.
