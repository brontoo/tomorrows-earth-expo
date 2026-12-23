# Power Under Pressure • Dubai

## Phase 2 · Motion and environment refinement

Noura investigates excess cooling in a Dubai office. This guided 3D prototype covers the lobby, stair climb and second-floor meeting room. It has a standalone build and does not change the travel book, existing Dubai mission or Abu Dhabi mission.

Open the standalone HTML in a WebGL 2 browser. All assets and code are embedded. The sound button mutes the fan, motor, footsteps and instrument cues. The language switch preserves progress.

### Play

1. Walk to the display. Compare each floor's share of its available capacity and select the highest one. Select the illuminated stairs.
2. Raise the scanner. Toggle visible and thermal views to examine the room. Tap both the sunlit table and the cool vent, then walk to the controls.
3. Tap the wall buttons or the on-screen controls to set the target for this meeting to 24°C. Lower the shades and check the change in demand.
4. Review the result. The restart button resets all readings and returns to the lobby.

Use touch, a mouse or the keyboard. Tab and Enter activate buttons. E advances the current guided action, F switches scanner modes and the arrow keys adjust the thermostat. Movement follows a fixed route between stations. Approach the automatic doors at the top of the stairs to enter the meeting room. The camera fades as Noura passes the threshold.

### Animation and scene review

- The walking rig anchors the supporting shoe to each tread. The forward shoe lifts before it crosses the step edge. The arms swing opposite the legs, and the lower front of the jacket follows the rising thigh.
- Each lobby and wall control has a contact point in world space. The finger extends toward it, with a short retraction between consecutive taps. Six fast increases can run in sequence.
- The scanner travels between Noura’s belt and her hand. Both clues must be recorded before she stows it and walks to the wall panel.
- The blinds unroll with a fixed bottom rail thickness. The weave and direct sunlight follow the moving fabric. Reflections come from a second, low-resolution camera beneath the floor. The two rooms share a distant skyline image and use separate lighting.
- The camera and control layout adapt to portrait screens. A device with hardware-accelerated WebGL 2 is recommended for smooth motion.

### Interpretation

The dashboard percentages compare the loads to each floor's own capacity. The room meter displays instantaneous simulated electrical power in kW. The temperature display separates the requested setpoint from the air reading. The educational model accelerates the air response. Its coefficients, percentages, thermal colours and power values are illustrative. They cannot establish actual building savings. The dynamic shades, thermal materials and character are real-time geometry. The distant skyline and opening illustration are image assets.

### Build from source

Keep the sibling folders in the archive together. From the directory containing `dubai-power-under-pressure` and `troubled-waters`, run the following commands with Node.js 20 or later.

```sh
cd dubai-power-under-pressure/phase2
npm ci
npm test
npm run build
```

The result is `dist/index.html`. The tests check foot contacts, shoe clearance at five points on each sole, leg reach, gait continuity, the turn away from the thermostat, stair count and thermal response. The implementation reuses the earlier Noura portrait, garment geometry, utilities, face map and licensed fonts. The character adapter checks the shared garment topology so that changes to its mesh layout cannot silently move the wrong pieces.

Remaining work for the full Dubai mission includes daylight controls, workstation sleep, standby loads, critical-system protection and final building synchronization.
