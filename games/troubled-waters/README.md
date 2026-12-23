# Troubled Waters · 0.7.0

The Seven Emirates · Abu Dhabi · Mangrove Guardians · Mission 01

Open the [bundled game](../../client/public/games/troubled-waters/index.html) in a recent WebGL 2 browser with hardware acceleration. All runtime assets are embedded in that file. The title illustration is from the concept artwork. The lagoon, trees, paddler, boat, wildlife and reflections render in 3D during play.

## Shoreline restoration

The four activities follow the original Abu Dhabi journal in order. The eight stops are part of the same 3D lagoon. Noura approaches each site by kayak. The close-up lets students inspect and operate equipment by tapping a numbered marker, choosing its label or pressing 1–3. Blue markers identify searches and gold markers identify restoration sites.

| Search | Restoration |
| --- | --- |
| Find the waterproof wrench in the roots at Tidal Sandbar | At Filtration Bank isolate the pump, seat the coupling, tighten it, restart and check the flow |
| Recover the cutters from the wooden post at Eastern Creek | Call the rescue team and guide them to the two loops outside the turtle’s flippers |
| Open the old crate at Filtration Bank to get the scoop net | Remove the bottle and cup from Eastern Creek, leaving the breathing roots intact |
| Collect two healthy seedlings at Nursery Point | Plant both in the ranger-marked mud pockets |

Use **Back to kayak** or Esc to leave an unfinished activity. Collected items and partial work remain available during this run. The journal tracks tasks and the current tool. Each completed restoration fills one quarter of the task bar. This records work completed. It does not measure ecological health. Buoy A becomes available after planting. The separate inlet investigation still requires evidence from both buoys and a follow-up visit.

### Filtration Bank

The camera cuts from the kayak to Noura on the service platform. The kayak is moored beside her. She has a fixed stance on the platform. Boarding and walking are outside this scene.

1. Look for the drip at the joint. Select the red switch to stop the simulated pump.
2. Select the coupling. Noura seats it against the seal and fits the ring spanner.
3. Drag the gold handle down to the green mark. Alternatively tap the handle, select **Turn wrench 15°**, or press **E** or **Down** four times. You can leave and resume a partial turn. The 60° target is specific to this puzzle.
4. Once Noura removes the tool, restart the pump. Watch the gauge and return stream. Select the observation the evidence supports to log the repair. Flow alone cannot establish whether the water is safe to drink.

The red switch and coupling are part of a classroom simulation. Only trained staff should service real pumps. The later turbidity study is a separate activity.

The service scene uses the same face, garments, arm geometry and hull as the paddling scene. In solar.js the grip, collar and wrench share a pivot and angle. The pose solver keeps both arm segments at their modelled lengths. The service-test.js checks exercise 1,205 pose samples, the power and tool sequence, partial turns, reduced motion and replay. The bilingual cue check covers the observation question and the transition to the other restoration sites and water investigation.

## Tidal Light · interactive music

Click **Launch kayak** or open the speaker on the title screen. Browsers require a gesture to start sound. The speaker opens two independent sliders, with music at 56% and environment and effects at 74% by default. **M** toggles master mute. The pause menu also opens the mixer. The sliders are labelled in English and Arabic and work with touch or a keyboard. Preferences stay on the same browser when local storage is available. They fall back to the current session if storage is blocked.

Try Guided paddle, complete the restoration stops, visit the inlet at B and open the Underwater view. Take the two samples and investigate the drain. After taking corrective action, collect the follow-up reading to hear the resolution.

| Moment | Sound |
| --- | --- |
| Opening and heron view | A rising plucked melody answers the strings |
| Paddling | The hand drum and shaker enter under the melody |
| Inlet and drain | A darker bass pattern takes the foreground |
| Shoreline work, sampling and field journal | Piano and harp leave space for the questions |
| Underwater | Filtered strings, soft high notes and a deeper water sound |
| Follow-up | The melody returns over the strings |
| Completion | A 12-second resolution plays once, then the score settles |

The five backing tracks share a downbeat at 80 bpm. Three run for 48 seconds and two run for 24 seconds. Web Audio keeps them synchronized while each changes volume independently. The 12-second conclusion uses a separate buffer. Opening another view or changing the volume does not start a second set of loops. Backgrounding the page suspends the audio context. The page makes no streaming requests.

The 102-second listening track is an arrangement of the interactive music. The 36-second preview uses the same audio graph and staged camera shots from the game, with accelerated changes in water clarity to make the comparison easy to hear and see. In the game, the simulated improvement happens after the two-week follow-up. The motion preview uses the original kayak shot between the new scenes.

### Score production

The instrumental composition and arrangement were created for this mission. The plucked melody uses synthesized oud-like double courses and qanun-like triple courses. The high shimmer, percussion accents and moving water are synthesized. The string sections, piano, harp, hand drum and shaker use recordings from [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) under CC0 1.0. Recordings by Sam Gossner and Simon Dalzell, with sample cutting by Elan Hickler of Soundemote. See studio/VSCO-CC0.txt and studio/instruments.json for credits, individual filenames and digests.

The ready-to-play music/ tracks ship with the project. To change the composition, use Python 3 with NumPy and SciPy, FFmpeg with libmp3lame, and curl. Only the optional fetch step needs the sample library download. It retrieves about 85 MB. The game and normal build need no raw samples.

    python3 studio/fetch.py
    python3 studio/compose.py
    npm run build

## Kayak and camera update

Start the mission and select Guided paddle, then press V or tap the camera icon. Switch to Wide and drag sideways to see Noura's hands, the paddle and the water during a stroke. Back to kayak restores the navigation controls.

- **Kayak** follows Noura, including while the guide is steering. Try holding a turn, then release the controls to see the previous wake widen and dissipate along its original path.
- **Heron** cuts to the closest of the three birds in the lagoon. The head, neck and body move as the bird scans the shallows. Wide shows more of the bank.
- **Underwater** shows a simulated underwater habitat. Try the same view in the open channel, within 6.6 metres of B and again after returning two weeks later. The visibility changes while the habitat layout stays fixed. Watch how far back you can see fish and roots. These are illustrations of the simulated conditions. They cannot be used to measure NTU.
- When looking at the bird or underwater, the boat slows to a stop and guidance is suspended. Return to Kayak to resume guidance. The camera automatically approaches a buoy when sampling and then frames the outlet when tracing the sediment.

## Reviewing Noura

- Start the mission and tap the camera or press V for a three-quarter portrait. Drag horizontally to change angles. Choose Wide to inspect her posture, Close up to see her expression, or Orbit to rotate automatically. Escape, V or Back to kayak returns to navigation.
- Choose Guided paddle before entering camera mode to see the paddle stroke. The guide continues toward the current site in the Kayak view. Movement keys return to the chase camera.
- The pause menu cycles through Auto, Light and Full graphics. Full enables higher resolution, highlight glow and the color treatment in the motion clip. Light lowers the drawing resolution and skips the final color pass. Auto uses Light on detected SwiftShader and llvmpipe renderers.
- The character is a 3D interpretation of the supplied front and side illustrations. The original sheet was used to estimate the silhouette, relative lengths and clothing fit. The generated face texture in assets/noura.png is projected onto the modeled face. Eyelids, lashes, the headscarf, vest, long sleeves, trousers and shoes are separate geometry. The game uses a seated pose and gripping hands. The studio sheet shows the same facial mesh and wardrobe in a standing pose with relaxed hands.
- character.js defines the head, garment sections, cloth materials and footwear. kayak.js assembles Noura and drives the stroke. posture.js samples the rig at 96 Hz through forward and reverse strokes, turns and coasting. It checks the grips and segment lengths and estimates shaft clearance using tapered leg volumes. This checks the pose numerically. It does not simulate soft fabrics, human biomechanics or every triangle collision.
- The forest combines procedural branch geometry, individual leaves and a foliage texture on curved surfaces. The terrain, vegetation, birds, lighting and water are defined in habitat.js, terrain.js, world.js, cinema.js and water.js.

## Playing

- Hold W or Up to paddle. Use S or Down to reverse. A, D or the horizontal arrows turn the kayak. Hold the on-screen directions on a touch device.
- G or Guided paddle steers to the next stop. Manual steering cancels guidance. E opens the nearby activity or sampling meter within 4.1 metres. Let the boat slow before taking a reading.
- J opens the field journal. Esc pauses during navigation. The pause menu includes a language switch. Questions and readings stay in the current session only.
- Test open water and the inlet, compare the readings, inspect the drain and recommend a response. Return two simulated weeks later, recheck the inlet and continue in free exploration or start again.

## Science and simulation

The scenario uses fictional sampling locations and illustrative turbidity values in nephelometric turbidity units (NTU). Higher turbidity means more light scattering. These samples cannot establish toxicity, identify a pollutant or certify water for drinking. The visual plume is a clue. The runoff observation and the two-week follow-up support a hypothesis, with more sampling needed for long-term conclusions.

Each blade follows the same rigid shaft as the two hand targets. Two-bone arm solutions preserve reach as the torso twists and the wrists follow the shaft. The simulation samples the blade position against the wave height and estimates the thrust from immersion and rearward speed relative to the water. Water drag, yaw damping and lateral slip govern coasting and turning. Four wave-height probes support pitch, roll and heave. The result is a game approximation of paddling and buoyancy.

- marine.js builds the golden hull, molded footwell, seat, crossed deck cords, hardware, storage case and double-ended paddle.
- foam.js and water.js use the same surface height function as kayak.js. Spray and falling droplets generate local disturbances. Two world-space trails store recent hull positions. The water surface combines reflections, a simulated bed and light scattering near the outfall.
- dive.js builds the separate underwater scene when first requested. It reuses the fish geometry and applies depth-dependent attenuation, moving light patterns and suspended particles. Turbidity states are qualitative. The simulation does not model runoff transport or measure real water quality.
- main.js runs the cameras, controls, story, captions and audio. Reduced motion in device settings removes the animated camera cuts and eases. The paddling simulation still runs.

## Build and checks

Use Node.js 22 or newer. Run these commands in this directory.

    npm ci
    npm run build
    npm test

The build bundles Three.js, the score, fonts, face and foliage textures and the title illustration into index.html. Font and Three.js licence notices are included. The simulation checks cover stroke depth, arm length, coast-down, 2,592 arm poses and 60 guided approaches. The route test checks the eight stops and both buoys at 24 and 60 fps, including an early interaction at the edge of each stop. The contact tests also check alternating entries and exits, droplet timing, stopping, reverse drive, turning direction and reset state. pacing.js simulates the same six seconds of travel with seven frame schedules between 15 and 144 Hz. It checks the difference in distance and includes a guided arrival at each station for every schedule.

Optional browser checks use Playwright. Install with npm install --no-save --package-lock=false playwright and npx playwright install chromium. The script uses /usr/bin/chromium if present. To select another browser executable, set CHROMIUM_PATH. These checks start a temporary loopback server and save screenshots in the current directory.

    node browser-check.cjs
    node browser-check.cjs mobile

The first run checks desktop English. The second checks Arabic in a portrait viewport with touch input. Actual frame rates vary with browser and GPU. A software renderer can be much slower than a hardware-accelerated device.

## Audio and video review

The following extra checks require Playwright and Chromium, as described above.

    node audio-check.cjs
    node cue-check.cjs
    node review/audio.cjs check

The first opens the built game, verifies that the five parts start together, checks the sliders and mute, and checks saved values after a reload. The second moves the kayak directly between stations and exercises mission logic in both languages without drawing the GPU scene. The last test measures the offline mix for isolated music, isolated effects, muted output and resumption.

To render the 102-second suite and 36-second preview from source, use these commands. The shots run at 24 fps. Sequence rendering can take several minutes on software graphics. The last step uses Bash and FFmpeg with libx264 and AAC.

    node render-study.cjs motion
    node render-study.cjs sequence
    node review/audio.cjs film suite
    bash review/export.sh

For the optional studio sheets run these commands.

    node render-study.cjs sheet
    node render-study.cjs gear

The files in review/ are excluded from the game bundle.


## Expo integration

The playable page is served at `/games/troubled-waters/index.html`. Use **Play Troubled Waters** on the Abu Dhabi page in the travel book or the Abu Dhabi card in `/games/uae-eco-missions/index.html`. The game links back to `/eco-journey?chapter=abu-dhabi`. It does not require a login or write to the passport. Existing mission progress is independent.

Run the following from the repository root after editing the game.

    cd games/troubled-waters
    npm ci
    npm test
    npm run build:site

Commit the updated static page along with the source changes. The site build copies the committed page into dist. For a standalone build only, run `npm run build` here. Local test output and the standalone copy are ignored.

[Artwork, model sheets, score and gameplay preview](../../docs/troubled-waters/README.md)
