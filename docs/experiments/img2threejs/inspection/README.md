# Abu Dhabi scientific inspection

This builds on the [first grey mangrove experiment](../README.md) at commit `d8039fc`. The same preview route, `/experiments/abu-dhabi-mangrove`, opens a GLB grove in which students can select a tree. They can inspect five structures, reveal the shallow roots, compare three illustrative tide levels, and reset the scene. A direct inspection button and camera buttons provide keyboard alternatives to canvas selection, orbit and zoom. Reduced motion uses immediate camera and tide changes.

## Rendering design

The grove repeats the original far GLB with instanced meshes. The tree count changes between 12 and 48 using the same downloaded asset and material. Pointer hit testing uses lightweight canopy bounds and chooses the closest hit. The camera moves toward the selected tree before the procedural specimen takes its place. The specimen and the original GLB asset use distinct views in the experiment. The Compare models view still offers all three original GLB and procedural detail tiers under matched lighting and camera settings.

The procedural specimen keeps distinct crown, lateral root and pneumatophore groups. The visuals use a more muted olive palette, finer bark breakup and jittered root spokes with slimmer emergent tips. The leaf view shows an enlarged opposite pair with a raised midrib. The cutaway removes the sediment surface to expose the root connections. The rendering loop runs during motion and benchmarking, then the scene returns to on-demand rendering. Canvas, controls, pending fetches and GPU resources are released when leaving the view. Runtime packages were reused.

## Scientific accuracy checklist

| Feature | Reference-backed description | Model interpretation and review status |
| --- | --- | --- |
| Canopy | Grey mangrove is an evergreen shrub or tree. Branches and leaves form the crown. | Spacing, branch angles and density depict one illustrative tree. A site survey is needed for stand-level realism. |
| Leaves | The leaves grow in opposite pairs, with entire margins, a pointed tip, and a paler lower surface. Salt glands can secrete excess salt. | The isolated pair shows blade geometry and top/bottom colour differences. Its scale is enlarged. Glands, salt crystals and microscopic tissue are outside the rendered model. |
| Trunk | Regional descriptions note fine pale grey scales on the stem. | Taper, colour and generated bump detail are visual approximations. The marks are uncalibrated. |
| Lateral roots | Shallow lateral roots run through the sediment and support the upright pneumatophores. | The cutaway depicts the connection. Spoke count, depth, branching and dimensions are illustrative. Fine absorbing and anchoring roots are simplified. |
| Pneumatophores | Exposed lenticels admit air, and internal air spaces help oxygen reach roots in poorly aerated sediment. | The model shows upright shapes and how many tips are exposed. Lenticel anatomy and oxygen flux are outside the simulation. |
| Intertidal setting | In Abu Dhabi, grey mangroves grow in sheltered coastal intertidal habitat. | The presets illustrate the relation of the waterline to the sediment and root tips. Heights are schematic. Currents, tide timing, salinity and physiology are outside the simulation. |

The checklist documents a source review. Expert botanical and classroom review are pending. [Abu Dhabi Department of Health](https://www.medicinalplants.doh.gov.ae/en/Encyclopedia-of-medicine-plant-of-UAE/Avicennia-marina) · [Royal Botanic Gardens Sydney PlantNET](https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?lvl=sp&name=Avicennia~marina&page=nswfl) · [Australian Society of Plant Scientists](https://asps.org.au/publications/plants-in-action/edition2/content/1843-specialised-roots-flooded-environments.html) · [Environment Agency – Abu Dhabi](https://ead.gov.ae/en/discover-our-biodiversity/plants/mangroves)

## Preview and reproducibility

```sh
npm run build
npm run preview -- --host 0.0.0.0 --port 4298
python scripts/qa-mangrove-inspection.py --output /tmp/mangrove-inspection
```

Open `/experiments/abu-dhabi-mangrove` on the preview server. The smoke script requires Chromium and Python Playwright. It selects an actual tree through the canvas, opens every structure, toggles cutaway and all tide presets, resets the grove, and captures the matched hero GLB and procedural tree at two angles. It also covers touch with reduced motion in a 390 px browser viewport. It runs against guest API fixtures.

## Measured performance

Chromium 156 used ANGLE SwiftShader software rendering in the Linux Cloud workspace at 1320 × 870 with device pixel ratio 1. Each sample represents a three-second rendered camera orbit after 450 ms of warm-up. Frame rates and p95 intervals are from animation frame callback timestamps. Triangle and draw counts include the visible environment and water. JS heap is Chromium’s page-wide estimate and can move with garbage collection. WebGL resource counts are object counts. GPU memory in bytes was unavailable.

| Scenario | Triangles | Draw calls | Frame rate | p95 interval | JS heap | WebGL geometries / textures |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 12-tree grove | 83,258 | 3 | 7.9 FPS | 183.3 ms | 11.5 MiB | 3 / 1 |
| 48-tree grove | 277,730 | 3 | 2.7 FPS | 916.6 ms | 11.9 MiB | 3 / 1 |
| Canopy inspection | 39,160 | 5 | 5.4 FPS | 400.0 ms | 21 MiB | 7 / 2 |
| Root cutaway at high water | 40,952 | 5 | 9.8 FPS | 166.6 ms | 20.6 MiB | 12 / 2 |

The mounted grove took 433.2 ms to fetch and decode the 552,088-byte GLB and submit the first loaded render. The browser observed the entry control ready about 1,022 ms after navigation. The 48-tree view retained three draw calls but submitted more triangles. These software-rendered samples are unsuitable for estimating school-device performance.

The build, four existing Hidden Forest tests, and inspection browser checks passed. Type checking has the same five pre-existing diagnostics as Task 01. School-device and expert botanical review are pending. Before considering classroom use, test the representative hardware with the grove, root cutaway, and tide controls active.

[Inspection screenshots](inspection-screens.jpg) · [Matched camera comparison](matched-views.jpg) · [Raw browser measurements](inspection-metrics.json)
