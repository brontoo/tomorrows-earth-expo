# Before the Flood
## قبل السيل

Ras Al Khaimah · Chapter 06 · Rescue edition

Launch the mission from the UAE Eco Missions selector or the travel book. For an offline display, open `Before-the-Flood-Rescue-Edition.html` in a browser. English and Arabic are available throughout.

### The investigation

Fly Noora’s drone to a mountain rain gauge. Read the amount that fell in the last hour, trace three tributaries on the map, then photograph the tents beside the wadi. Ask students why a dry camp might already be in danger. They can try again after an incorrect reading or a late warning. Sending the warning hands control directly to the camp rescue. The Flood video shortcut opens the upstream camera separately, with replay, seeking and half-speed playback.

Choose guided flight or steer with the virtual stick, a tap on the terrain, arrow keys or WASD. Use + and − or E and Q for altitude. Tap Scan in range. Press P for flight controls and M for sound. Reduced motion shortens assisted flight. The default view uses a Three.js model and a textured 3D valley. A top-down map keeps the investigation playable without WebGL 2.

This is a fictional, compressed illustration of flash flooding inspired by the Hajar Mountains. The rainfall reading is simulated and should never be used as a real warning threshold. Follow official local alerts. Stay away from wadis during flooding and never cross floodwater on foot or by vehicle.

Original illustrations and the terrain texture in `art/` were created using OpenAI image generation. The aircraft and instruments are built in code. After the radio report, the mission moves straight to the flood lab.

### Rescue before the flood

Use Start rescue to begin at the camp, or send the early warning during the drone mission. Choose the uphill trail, then direct the group to the broad terrace away from the drop. An unsafe choice pauses the action and explains why the route would put the team at risk. Tap the matching letters on the camera or use Tab and Enter on the route buttons. Pause at any time during movement. Skip animation goes to the next decision. At the terrace, check in each of the four campers, then report their safety by radio.

The Canvas camera composites four animated hikers over the original valley illustration and a pre-rendered strip of floodwater. Each hiker uses a 25 fps sequence rendered from a jointed Three.js model. At roll call students tap jackets on a still rescue photo. Narrow screens show individual portraits from the same photo. The two walking segments share the water video clock. Each camper has a different step length, build and pace. Planted feet follow a measured trail profile and two-link inverse kinematics pose the knees. With reduced motion the view stays fixed during each leg. If the video cannot be decoded, the group continues along the trail on a local clock.

The side view uses a separate 18-second, 25 fps render with an advancing flood front, displaced water surface, rough banks, spray and sediment shading. The channel fills during the climb. Decisions pause the simulated event so students can read the guidance. The simulation does not predict evacuation time.

### Flood lab

Enter from the rescue or select **Flood lab** on the title screen. First inspect where the original storm reached. Choose a campsite and drag the gold line on the chart or use the slider and arrow keys. Green shows the amount diverted into storage in each pulse. Blue shows what continues towards the village. Test the plan, pause to inspect the flow, then compare the peak maps. For the class discussion, try the lowest and highest settings first. Ask why the lowest setting leaves too little room during the peak.

This fictional classroom model uses ten equal time steps and a basin that can store 14 units during the storm. The inlet diverts only the flow above the selected mark, up to the remaining storage space. The village edge floods above 6 units per step. The model compares each site's position to the illustrated flood extent at the peak. The high terrace and settings 5 and 6 pass. The results show the total stored over the storm and the peak flow near the village. Neither the unit scale nor these thresholds apply to real locations. No real flood forecast or engineering guidance is implied.

The map uses a generated aerial landscape, a hand-mapped channel and procedural water textures. The concrete aqueduct illustrates a diversion from the wadi to the basin. Diverted flow drives the gate, current and spray. Stored volume controls the pool level. The animated storm and results use the same water balance. The reduced-motion setting goes directly to the peak comparison. Retrying keeps the previous choices. A new plan starts from the original conditions.

### Storm film

The 18-second film runs at 24 fps with 1,664 × 936 pixels. The landscape is a painted reference plate. The C++ renderer projects an animated three-dimensional water surface into the shot using hand-mapped channel boundaries. It computes surface normals, reflections, breaking crests, ballistic droplets, rain and changing illumination. The turbulent surge is procedurally animated for storytelling. It is not a calibrated hydraulic model. The stereo soundtrack uses synthesized wind, delayed thunder, rain and water noise. The film includes a brief lightning effect.

| Time | Cue |
| --- | --- |
| 0–4 s | Wind rises over dry gravel. A distant flash lights the ridges. |
| 4–9 s | Thunder arrives. The gully darkens and the first muddy water appears between the trees. |
| 9–14 s | The approaching surge fills the channel. Sediment, spray and foam become visible. |
| 14–18 s | The current occupies the foreground. Low rumble gives way to the turbulent rush of water. |

### Sound and rewards

Audio starts on interaction. The title and briefing use the quiet opening of JoelFazhari’s “Toward the Mountains (Epic Adventure)” with mountain wind. The opening plays once before a 24-second loop. The rain grows over 1.5 seconds as the drone takes off. Drone flight uses the first 16 bars of Sonican’s “Cinematic Adventurous World Music Loop No. 2”. The climb returns to a fuller orchestral passage from “Toward the Mountains”. Scans, evidence cards, route decisions and roll call lower the music without lowering the radio, thunder or confirmation sounds. The planning exercise retains its quieter original music. The closing cue plays once. The archive film retains its own synchronized sound at both playback speeds. The mute button or M controls the whole mix. Reduced motion suppresses the extra rescue flashes, moving rain and reward transitions.

The two credited tracks were supplied for this project and edited for timing, looping and loudness. The wind, planning music, closing music, weather bed, distant thunder, radio chirp and stamp impact were generated with OpenAI Sound. The web game requests MP3s when needed. The offline package embeds them. The original video soundtracks, interactive rotor and reservoir are procedural.

Finish all three stages from Fly the drone to earn a browser-local passport stamp. Guided flight counts. One star is for completion, one for an immediate warning and safe first choices on both trails, and one for protecting both sites on the first test. Starting directly in the rescue or lab is practice. Browser scores remain separate from verified school records.

### Build and verify

Keep the sibling `games/troubled-waters/assets` directory for fonts and licences. The web package also uses the sibling Sharjah and Umm Al Quwain public font assets. From `games/ras-al-khaimah-before-the-flood`, use Node, ImageMagick, Three.js 0.186.1, esbuild 0.25.10 and Playwright with Chromium. Set CHROMIUM to your Chromium executable if needed. The film and overhead drone image are included. Run `node pose.cjs` to regenerate the overhead image after changing the drone model. Run `node render/bake-party.cjs` after changes to the hiking rig or route to regenerate the four WebP sheets.

```sh
node test-storm.mjs
node package.cjs --web
node package.cjs Before-the-Flood-Rescue-Edition.html
node check.cjs Before-the-Flood-Rescue-Edition.html
WEBGL=1 SHORT=1 node check.cjs Before-the-Flood-Rescue-Edition.html
```

Use `GAME_URL` with `node reward-check.cjs` for the full travel-book test or `node check-mix.cjs` to verify audible playback, transitions, pauses and muting through a real-time rescue.

The default test runs offline at six simulated screen sizes. Set GAME_URL to the full hosted game URL to check the website and mission selector. WEBGL=1 tests 3D flight and SHORT=1 limits the run to two viewport sizes.

To render the movies again, run `cd render && bash render.sh && bash crossing.sh` with a C++ compiler supporting OpenMP, FFmpeg with libx264, ImageMagick, Python, NumPy and SciPy. This rebuilds `wadi.mp4` and `surge.mp4`. Then run the packaging step again.
