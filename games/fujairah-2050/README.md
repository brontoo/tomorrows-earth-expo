# Fujairah 2050 · Build Tomorrow

Phase 2 of the seventh Tomorrow’s Earth mission. This is a stylised 3D planning exercise set in a fictional neighbourhood on the Gulf of Oman. The blue path illustrates runoff through a dry wadi. It does not model flood depths or certify a real building site.

## Play as Noora

Choose a school site close to homes and shared transport. Explore the wadi, raised lot and protected shore. Trace the rain from the foothills, through the bridges and out to the sea. A and C explain why building there could cause harm. B places a courtyard school by a shaded bus stop. Replan to try again, or visit the gate and investigate three features before finishing.

The survey and completed campus use a real-time 3D camera. The opening and close-up school visit retain the Phase 1 illustrations. Without WebGL 2 or after a graphics context loss, the same choices remain available on an illustrated map. No network, account, timer, audio or passport stamp is required. The school appears as a finished model. Construction sequencing, the wider city economy and expo integration are future work.

## Controls

- Drag horizontally to orbit and vertically to change elevation. Use a mouse wheel or a two-finger pinch to zoom. The five camera buttons turn, zoom and restore the overview.
- Tap a plot or its letter. A dashed marker brings a displaced site back into view. Choose **Trace the rain** to show or hide the runoff route.
- Use arrow keys to turn or tilt, + and − to zoom and 0 to reset the view. Keys 1–3 select markers in order. Tab and Enter operate the buttons. Escape returns to the opening.
- Switch language at any point. Geography stays fixed when the page changes direction. The device’s reduced-motion setting freezes the water and arrows and makes camera changes immediate.

## Build and verify

Keep the two folders under games together. The source index.html is a packaging template. Open the built HTML in a modern browser. To build from the source archive, run the following in games/fujairah-2050 with Node and npm installed.

```sh
npm install --no-save --no-package-lock three@0.186.1 esbuild@0.25.10 playwright@1.62.1
node pack.cjs Fujairah-2050-3D.html
node check.cjs Fujairah-2050-3D.html
node check-world.cjs Fujairah-2050-3D.html
```

Tests use a local Chromium executable. Set CHROMIUM to its path if it differs from /usr/bin/chromium. check.cjs exercises the illustrated fallback across ten viewport sizes. check-world.cjs uses software WebGL 2 for offline camera, gesture, water, site selection, Arabic, replay and context-loss checks. These tests simulate phone input. Check performance on physical expo hardware before release.

## Files

- city.js and city.css manage the bilingual activity, responsive controls and illustrated fallback.
- coast.js generates a seeded elevation grid, mineral surfaces, the wadi, land parcels and a time-varying sea shader.
- district.js builds instanced homes, roofs, bridges, pavements, vehicles, palms and the school.
- world.js handles lighting, camera interpolation, ray picking, projected markers, runoff and graphics fallback.
- pack.cjs embeds the scene, artwork, fonts and licences in one offline file. Three.js uses the MIT licence. The shared DM Sans, Fraunces and Noto Sans Arabic fonts have their licences in the sibling troubled-waters/assets folder.
