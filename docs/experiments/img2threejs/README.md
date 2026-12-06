# Abu Dhabi grey mangrove experiment

The branch adds a lazy-loaded specimen viewer at `/experiments/abu-dhabi-mangrove`. It uses the portal's existing Three.js r186 and GLTFLoader. The original Abu Dhabi scene, book navigation, and database code are outside the experiment. See the [procedural specification](../../../client/src/components/experiments/mangrove/mangroveSpec.json).

## Compatibility and scope

The original `AbuDhabiWorld.tsx` owns React state, exploration controls and progress. `mangroveScene.ts` owns the WebGL scene, camera, tide and asset lifecycle. `forestModels.ts` makes educational close-ups. The original hero, low and far trees are different GLBs derived from a shared source. The experimental viewer loads those same files on demand and compares them with a standalone code-generated specimen under the same lights and camera.

- The img2threejs checkout was pinned to `0c0c49bc168e648dbaf9c8c080474de0b3a941b6`. Its toolchain is Apache-2.0, Node 18+ for installation, and Python 3.10+ standard library for forge. The downloaded checkout and existing portal dependencies were sufficient on Linux with Node 24.22.1 and Python 3.12.14. The portal added zero packages.
- Native Windows is unsupported by the upstream installer. On Windows, run the forge checkout and the portal in a WSL2 Linux distribution. Use the portal's existing lockfile and a compatible Node version. The experimental page is a standard WebGL 2 browser client.
- Profile preflight, workflow state, local spec search, the generic strict validator and comparison-sheet tooling were exercised. Visual intake was conditional for a species-level reconstruction. The stock pipeline requires usable pixel-derived PBR evidence for a reference-matched material. The reference was visible through web search, while the Cloud shell could not download the source pixels. The generic template did not pass strict validation. The experiment uses the toolkit's intake, topology, material, LOD and visual-review methods with a hand-authored deterministic Three.js factory. The upstream generator and full per-pass acceptance were outside the verified workflow.

[img2threejs pinned source](https://github.com/img2threejs/img2threejs/tree/0c0c49bc168e648dbaf9c8c080474de0b3a941b6) · [Install requirements](https://github.com/img2threejs/img2threejs/blob/0c0c49bc168e648dbaf9c8c080474de0b3a941b6/docs/INSTALL.md)

## Reference interpretation

The Abu Dhabi field images support a spreading crown, open branch gaps and slender upright roots over tidal sediment. The UAE plant description supports pale grey bark, opposite leathery blades with entire margins, darker upper surfaces and greyish undersides. The tree uses those visible characteristics. Branch forks, leaf distributions and buried lateral roots are illustrative. The photos lack measured dimensions, back and overhead views, material calibration and direct views of the buried roots. A local botanist should review the cutaway and the relation of the lateral roots to the emergent shoots before classroom release. [GRID-Arendal field photograph](https://www.grida.no/resources/8939) · [UNFCCC workshop photograph](https://unfccc.int/files/adaptation/application/pdf/kauffman_mangrove.pdf#page=4) · [Abu Dhabi Department of Health species description](https://medicinalplants.doh.gov.ae/en/Encyclopedia-of-medicine-plant-of-UAE/Avicennia-marina)

## Prototype

- Grey vertex-colour bark with a generated bump field on the hero tier, tapered curved branch sweeps, and instanced curved leaves with a raised midrib and lighter back faces.
- Exposed pneumatophores grow from the generated lateral root curves. The Roots view hides the sediment surface so students can inspect the modelled connections.
- Three explicit detail tiers control the branch sides, twig subdivisions and leaf repetitions. The lab provides orbit and zoom plus Whole tree, Branching and Roots camera buttons. A resize observer redraws on viewport changes, and the page renders on demand outside the benchmark.

## Build and reproduce

```sh
npm run build
npm run preview -- --host 0.0.0.0 --port 4298
```

Open `/experiments/abu-dhabi-mangrove` on the preview server. Switch Model and Level of detail, reset to Whole tree, then select Measure render time. The performance samples use the same fixed whole-tree camera, an identical 3.2 m display height above ground, and matching lighting. Every row is one renderer and one specimen. Counts exclude the two shared backdrop meshes and the hidden lateral roots. Median and p95 come from 30 post-warm-up synchronous static render calls. Setup measures construction or same-machine fetch, decode, then first render submission. GLB payload shows file bytes before intermediary compression. The procedural chunks still have a JavaScript download cost. These figures cannot predict interactive frame rate.

## Evidence

Chromium 156 using SwiftShader at 1320 × 850 with device pixel ratio 1. Build and the four existing Hidden Forest progress tests passed. TypeScript reported the same five baseline diagnostics in AdminDashboard, EcoGuide, SDK and the seed script. The procedural mesh check verified finite positions and normals, in-bounds indices, paired leaf counts and the three triangle budgets.

| Specimen | Triangles | Draw calls | GLB bytes | Setup | Static median / p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Procedural hero | 39,078 | 3 | 0 B | 254.1 ms | 0.6 ms / 5.1 ms |
| Procedural low | 12,402 | 3 | 0 B | 184.2 ms | 0.5 ms / 7.1 ms |
| Procedural far | 4,348 | 3 | 0 B | 105.5 ms | 0.6 ms / 5.1 ms |
| Existing hero | 136,186 | 1 | 5,396,520 B | 252.7 ms | 0.4 ms / 4.4 ms |
| Existing low | 22,697 | 1 | 1,054,244 B | 182.5 ms | 0.4 ms / 3.9 ms |
| Existing far | 5,402 | 1 | 552,088 B | 222.2 ms | 0.4 ms / 1.1 ms |

The procedural hero reduces triangles by 71% and presents interpretable root anatomy. The baseline hero retains a fuller crown and a more organic canopy silhouette. The procedural tiers add two model draw calls relative to their GLB matches. The route-specific JavaScript chunk is 5.65 kB gzip, excluding the shared Three.js chunk.

The before-and-after sheet was assembled with img2threejs. The existing hero is at left. The species prototype is at right. [Before and after](before-after.jpg) · [Branching](procedural-branching.jpg) · [Root cutaway](procedural-roots.jpg) · [Mobile touch](mobile-roots.jpg) · [Raw measurements](metrics.json)

## Recommendation

Continue with a controlled pilot for scientific close-ups. Use the cutaway views to review root interpretation with a botanist, then obtain clearer multi-angle crown, bark and leaf images with explicit reference rights. Run the stock toolkit's reference material and full per-pass gates on that intake. Retest on the school Windows laptops and tablets with a full mangrove stand before considering broader scene integration. Current single-tree timings and visual evidence support continuing the experiment. Classroom suitability and forest-scale performance remain open.
