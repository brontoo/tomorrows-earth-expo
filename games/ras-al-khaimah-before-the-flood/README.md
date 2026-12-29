# Before the Flood
## قبل السيل

Ras Al Khaimah · Chapter 06 · Phase 3 · Rescue Before the Flood

Launch the mission from the UAE Eco Missions selector or the travel book. For an offline display, open `Before-the-Flood-Rescue.html` in a browser. English and Arabic are available throughout.

### The investigation

Fly Noora’s drone to a mountain rain gauge. Read the amount that fell in the last hour, trace three tributaries on the map, then photograph the tents beside the wadi. Ask students why a dry camp might already be in danger. They can try again after an incorrect reading or a late warning. Sending the warning hands control directly to the camp rescue. The Flood video shortcut opens the upstream camera separately, with replay, seeking and half-speed playback.

Choose guided flight or steer with the virtual stick, a tap on the terrain, arrow keys or WASD. Use + and − or E and Q for altitude. Tap Scan in range. Press P for flight controls and M for sound. Reduced motion shortens assisted flight. The default view uses a Three.js model and a textured 3D valley. A top-down map keeps the investigation playable without WebGL 2.

This is a fictional, compressed illustration of flash flooding inspired by the Hajar Mountains. The rainfall reading is simulated and should never be used as a real warning threshold. Follow official local alerts. Stay away from wadis during flooding and never cross floodwater on foot or by vehicle.

Original illustrations and the terrain texture in `art/` were created using OpenAI image generation. The aircraft and instruments are built in code. The rescue and radio report finish this phase.

### Rescue before the flood

Use Start rescue to begin at the camp, or send the early warning during the drone mission. Choose the uphill trail, then direct the group to the broad terrace away from the drop. An unsafe choice pauses the action and explains why the route would put the team at risk. Tap the matching letters on the camera or use Tab and Enter on the route buttons. Pause at any time during movement. Skip animation goes to the next decision. At the terrace, check in each of the four campers, then report their safety by radio.

The Canvas camera draws the group in real time over the original valley illustration and a pre-rendered strip of floodwater. The two walking segments share the water video clock. Each camper has a different step length, build and pace. Planted feet follow a measured trail profile and two-link inverse kinematics pose the knees. With reduced motion the view stays fixed during each leg. If the video cannot be decoded, the group continues along the trail on a local clock.

The side view uses a separate 18-second, 25 fps render with an advancing flood front, displaced water surface, rough banks, spray and sediment shading. The channel fills during the climb. Decisions pause the simulated event so students can read the guidance. The simulation does not predict evacuation time.

### Storm film

The 18-second film runs at 24 fps with 1,664 × 936 pixels. The landscape is a painted reference plate. The C++ renderer projects an animated three-dimensional water surface into the shot using hand-mapped channel boundaries. It computes surface normals, reflections, breaking crests, ballistic droplets, rain and changing illumination. The turbulent surge is procedurally animated for storytelling. It is not a calibrated hydraulic model. The stereo soundtrack uses synthesized wind, delayed thunder, rain and water noise. The film includes a brief lightning effect.

| Time | Cue |
| --- | --- |
| 0–4 s | Wind rises over dry gravel. A distant flash lights the ridges. |
| 4–9 s | Thunder arrives. The gully darkens and the first muddy water appears between the trees. |
| 9–14 s | The approaching surge fills the channel. Sediment, spray and foam become visible. |
| 14–18 s | The current occupies the foreground. Low rumble gives way to the turbulent rush of water. |

### Build and verify

Keep the sibling `games/troubled-waters/assets` directory for fonts and licences. The web package also uses the sibling Sharjah and Umm Al Quwain public font assets. From `games/ras-al-khaimah-before-the-flood`, use Node, ImageMagick, Three.js 0.186.1, esbuild 0.25.10 and Playwright with Chromium. Set CHROMIUM to your Chromium executable if needed. The film and overhead drone image are included. Run `node pose.cjs` to regenerate the overhead image after changing the drone model.

```sh
node package.cjs --web
node package.cjs Before-the-Flood-Rescue.html
node check.cjs Before-the-Flood-Rescue.html
WEBGL=1 SHORT=1 node check.cjs Before-the-Flood-Rescue.html
```

The default test runs offline at six simulated screen sizes. Set GAME_URL to the full hosted game URL to check the website and mission selector. WEBGL=1 tests 3D flight and SHORT=1 limits the run to two viewport sizes.

To render the movies again, run `cd render && bash render.sh && bash crossing.sh` with a C++ compiler supporting OpenMP, FFmpeg with libx264, ImageMagick, Python, NumPy and SciPy. This rebuilds `wadi.mp4` and `surge.mp4`. Then run the packaging step again.
