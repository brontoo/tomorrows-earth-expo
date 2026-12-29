# Before the Flood
## قبل السيل

Ras Al Khaimah · Chapter 06 · Visual concept and first playable scene

Open `Before-the-Flood.html` in a browser. It includes the bilingual interface, the field kit, Noora’s first observation exercise and the storm film with stereo sound. The standalone version works offline. A landscape display shows the whole valley.

### The student’s first decision

Ask the student to find the distant rain, follow the winding dry channel and find the camp. The road high on the slope is a distractor. The three discoveries build toward one question. Should Noora warn people while the camp is still dry? Choosing to wait gives a reason to reconsider. Choosing an early warning sends the simulated radio alert and cuts to a fixed camera above the channel. The film ends with a field report. Students can replay it, scrub the timeline or switch to half speed.

Students can tap the scene or use Tab and Enter. The number keys 1 to 4 select the four markers. Escape returns to the title. M toggles sound. In a classroom, pause the film just before the surge and ask what looks safe from the campsite. After playback ask why rain in a different part of the mountains can change that answer.

This is a fictional, compressed illustration of flash flooding inspired by the Hajar Mountains. It does not depict a particular recorded flood or surveyed channel. Follow official local alerts and emergency guidance. Stay away from wadis during flooding. Never cross floodwater on foot or by vehicle.

### Visual direction

| View | Design decision |
| --- | --- |
| Lookout | Last warm light on fractured grey limestone. Noora’s navy rescue jacket and orange helmet contrast with the blue storm front. The dark left ridge carries the title. |
| Equipment | Noora wears her familiar headscarf under a climbing helmet. A gimbal camera shows the valley, the controller displays the terrain, and the radio links her to the rescue team. |
| Drone observation | A sunlit camp remains visible beside a gravel channel while rain obscures the distant ridges. Small markers float above the points of interest. Mint ticks record discoveries. |
| Wadi monitor | The camera stays still so the banks and boulders give the viewer fixed references for water speed and depth. |
| Report | One takeaway about higher ground, with immediate replay. |

The four original illustrations in `art/` were generated with OpenAI image generation using Noora’s earlier character sheet for continuity. The route and character poses are concept art. A steerable drone, simulated evacuees, defence placement, persistent rewards and integration with the main expo remain future phases.

### Storm film

The 18-second film runs at 24 fps with 1,664 × 936 pixels. The landscape is a painted reference plate. The C++ renderer projects an animated three-dimensional water surface into the shot using hand-mapped channel boundaries. It computes surface normals, reflections, breaking crests, ballistic droplets, rain and changing illumination. The turbulent surge is procedurally animated for storytelling. It is not a calibrated hydraulic model. The stereo soundtrack uses synthesized wind, delayed thunder, rain and water noise. The film includes a brief lightning effect.

| Time | Cue |
| --- | --- |
| 0–4 s | Wind rises over dry gravel. A distant flash lights the ridges. |
| 4–9 s | Thunder arrives. The gully darkens and the first muddy water appears between the trees. |
| 9–14 s | The approaching surge fills the channel. Sediment, spray and foam become visible. |
| 14–18 s | The current occupies the foreground. Low rumble gives way to the turbulent rush of water. |

### Build and verify

Keep the sibling `games/troubled-waters/assets` directory for the DM Sans, Fraunces and Noto Sans Arabic fonts and licenses. From `games/ras-al-khaimah-before-the-flood`, run the following commands with Node and ImageMagick installed. The pre-rendered MP4 is included.

```sh
node package.cjs Before-the-Flood.html
node check.cjs Before-the-Flood.html
```

The test uses Playwright with Chromium. Set CHROMIUM to the browser executable if necessary. The test loads the packaged game with network access disabled. It checks six simulated screen sizes, both languages, corrections, language switching, playback, mute, seeking, half speed and replay.

To render the movie again, run `cd render && bash render.sh` with a C++ compiler supporting OpenMP, FFmpeg with libx264, ImageMagick, Python, NumPy and SciPy. The script rebuilds `wadi.mp4`. Then run the packaging step again.
