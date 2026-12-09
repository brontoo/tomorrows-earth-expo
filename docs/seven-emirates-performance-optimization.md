# Seven Emirates book performance

## Scope

The comparison starts at `1fbd92ca1d6753fb8136df14621413def1d95a59`, the first main revision with the restored Gateway and Expo. The optimization is limited to the book player, gesture presentation and media tooling. The existing Gateway, Expo, chapter ranges, hand classifiers and commands, Full HD manifests, source images, and student progress operations are preserved.

## Frame pipeline

Pointer events update the imperative timeline with the latest target. The timeline coalesces frame work on animation frames. The scheduler prioritizes the requested frame, retains nearby work across reversals, and releases a distant network transfer when it is blocking a newer foreground seek. Old or disallowed responses can never repaint over the current intent. Verified encoded bytes can still be reused. Individual image sizes, SHA-256, and decoded dimensions are validated.

The decoded cache counts actual RGBA bitmap dimensions. Full HD and 720p use different byte budgets. Decode concurrency stays bounded. React status updates are limited during movement, and the canvas remains stable across seeks. A quality change restarts loading at the current frame and retains the preceding valid canvas image until the new profile paints. The camera cursor updates in the DOM and uses a short visual interpolation when reduced motion is off. Gesture targeting continues to use the existing smoothed controller coordinates.

## Immutable 720p media

The separate 1280 × 720 WebP release contains 1,673 book frames and 1,078 library frames. Export verified every original frame's byte size, SHA-256, and 1920 × 1080 dimensions, then decoded and hashed every derived WebP. The output manifest pins the two original manifest digests and maps each derived frame to the original source index. Chapter and intro-zone semantics remain in the original manifests.

- Release directory `motion-24b19f81dae08db4`
- Manifest SHA-256 `24b19f81dae08db46b1793834d53b18d662bd5797026fd1faac336d4085d516e`
- Frame payloads total 163,387,876 bytes, compared with 428,075,748 source bytes, a 61.8% reduction.
- A decoded 720p bitmap uses about 3.52 MiB of RGBA storage versus 7.91 MiB for Full HD.

A build can offer Auto, Full HD, and Motion after the immutable release is hosted. Set the public build inputs `VITE_BOOK_MOTION_MANIFEST_URL` to the hosted versioned manifest URL and `VITE_BOOK_MOTION_MANIFEST_SHA256` to the hash above. The host must serve the referenced WebPs under the same release directory. Auto prefers 720p with Save-Data, a reported device memory of 2 GiB or less, or a 3G or slower effective connection. At the time of these benchmarks, builds without a hosted release used the optimized Full HD path. The current default is described below. This change does not write to the asset bucket or alter Vercel settings.

To reproduce the export in an isolated directory:

```sh
python scripts/media/prepare_book_motion.py \
  --book /path/to/original-book-release \
  --library /path/to/original-library-release \
  --output /path/to/derived-releases
```

## Validation method

The browser benchmark replays the pinned original assets and generated motion assets through Chromium interception. Identical baseline and optimized scenarios traverse the library join and all six chapter boundaries in both directions, rapidly reverse a sustained mouse drag, and finish with a native CDP touch gesture. The two configurations report 8 and 2 GiB to the app. The constrained configuration also uses 3× CPU throttling and a slower per-request network fixture. Both use the same cloud machine and Chromium version. These are software measurements with emulated device conditions.

The pointer-to-exact-display sample starts at the native pointer event timestamp and ends when the matching canvas submission is observed. It excludes desktop compositor and monitor latency. Counts accompany the percentiles because seeks can be superseded during fast movement. Decoded bytes are retained bitmap estimates and the browser JS heap excludes GPU and WASM memory. The benchmark also monitors canvas visibility and clear calls.

The camera benchmark uses Chromium's generated video device, synthetic landmark samples, and a fixed 4 ms recognizer workload in disposable fixture builds. It exercises explicit camera opt-in, frame motion, cursor activation and tracking loss, and track shutdown. The real pinned model endpoint is blocked from the Cloud environment and no physical webcam is available here. The fixture does not measure true MediaPipe inference speed or physical recognition accuracy. The diagnostic trial uses `?bookDiagnostics=1&gestureCadence=85`; the normal setting remains 68 ms pending physical validation.

A worker capability probe successfully transferred a camera ImageBitmap into a classic Worker, loaded the existing MediaPipe WASM loader, and painted into an OffscreenCanvas. This establishes the browser primitives. It does not establish worker-mode Model B initialization or inference correctness across browsers. The application continues to use its verified main-thread implementation with the existing GPU-to-CPU fallback.

## Reproduction

Run the browser benchmark using `scripts/qa-book-performance.py` and `scripts/qa-book-camera-performance.py`. Both accept targets for before/after, plus the verified local book and library directories. For a generated-camera test, run `--install-fixture` only on a disposable `git archive` export, then build and serve that copy. Production builds do not include the synthetic recognizer.

## Results

All figures are milliseconds except samples and MiB. The sample count reports moves that presented the exact requested frame following a browser pointer event.

| Test configuration | Profile | Pointer p50 / p95 | Exact pointer samples | Decode p50 / p95 | Bitmap peak | Transferred |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 8 GiB, baseline | Full HD | 10.2 / 22.1 | 131 | 19.6 / 43.7 | 237.30 MiB | 65.30 MiB |
| 8 GiB, optimized | Full HD | 9.1 / 17.4 | 134 | 19.9 / 42.6 | 237.30 MiB | 66.87 MiB |
| 8 GiB, optimized | 720p | 8.1 / 17.2 | 143 | 14.5 / 23.9 | 84.38 MiB | 14.51 MiB |
| 2 GiB, baseline | Full HD | 7.6 / 43.8 | 23 | 20.4 / 40.8 | 31.64 MiB | 18.18 MiB |
| 2 GiB, optimized | Full HD | 11.0 / 130.4 | 21 | 23.0 / 42.4 | 31.64 MiB | 18.34 MiB |
| 2 GiB, optimized | 720p | 9.2 / 44.6 | 77 | 12.1 / 34.3 | 21.09 MiB | 8.14 MiB |

The constrained 720p run displayed more exact frames, delivered 55% fewer bytes, and cut median decode time by 41% compared with the corresponding baseline. Pointer-to-exact-display p95 was similar, with more than three times as many measured pointer matches. Full HD showed a lower pointer p95 in the 8 GiB run and a higher tail in the 2 GiB run with few matches. The constrained Full HD result does not establish a speedup. SHA-256 p95 stayed at or below 1.6 ms and draw-call p95 stayed at or below 0.9 ms. Fetch and decode queueing were the larger costs. No run showed a blank or cleared canvas after first paint. Profile reversal to Full HD retained the same canvas and current frame.

The camera fixture's 68 ms setting produced an 83.3 ms median sampling interval before and after. The 85 ms trial produced 100 ms between samples. Gesture processing p50/p95 measured 0.3/2.7 ms before and 0.2/1.4 ms after at the default cadence. The slower trial's requested-to-exact-paint tail was higher in this small sample. Keep the existing cadence and use physical-device results to decide whether a worker or slower sampling is appropriate.

The delayed-seam test held the exact canvas pixel while the next response was delayed, then verified reverse navigation, budget enforcement and a 121-event slider burst. The Vercel-equivalent build and all 215 unit tests passed. The existing project submission tests use an explicit open-season clock and an approved reviewer fixture so they no longer depend on the current date or database. TypeScript still reports five baseline diagnostics in unrelated files. [Raw measurements](./qa/seven-emirates-performance-optimization.json)

## Current default

The continuous book now starts in 960 × 540 motion quality. The original Full HD release is still available from the Book quality control. Both profiles keep the current frame when switching. The default release is served directly from `client/public/book-motion/motion-d5d5eef956124913` with no project settings or external upload required. The two source manifests are mirrored there and verified before use, so default playback has no dependency on the Full HD media host. An explicitly configured hosted motion profile takes precedence when it validates.

The 2,751 derived WebPs total 80,560,562 bytes versus 428,075,748 source bytes, an 81.2% reduction. Each decoded 540p bitmap needs one quarter of the RGBA space of the original Full HD bitmap. The 540p manifest SHA-256 is `d5d5eef956124913bfb0e2a5a02ca31349c1560ab333f5af1f5d4a29a65315c9`. Reproduce the 540p release by adding `--height 540` to the exporter command. Copy the two verified source manifests into `source` within that release under their source-version filenames.

The desktop and mobile browser tests started and navigated with the Full HD host blocked, confirmed actual 960 × 540 decodes, and switched to Full HD and back on the same canvas. The build and 215 unit tests passed.
