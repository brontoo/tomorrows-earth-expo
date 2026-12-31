import * as T from "three";
import { Parts } from "./district.js";

// Morning sun from the sea, strong overhead light, then blue hour.
// The last preset restores the planner's original lighting.
const presets = [
  [
    166, 76, 45, 0xffd19b, 2.7, 0xfff5e5, 0xe6bb9c, 1.45, 0xffdebb, 0xbad9eb,
    0.00142, 0,
  ],
  [
    -84, 193, 62, 0xfff1d6, 3, 0xf3f4ff, 0xe2bb9c, 1.61, 0xffebcb, 0xc7e6f6,
    0.00147, 0,
  ],
  [
    -194, 28, 36, 0xff914b, 0.62, 0x9fbaff, 0x817d9e, 0.92, 0x807ea7, 0x304370,
    0.0016, 1,
  ],
  [
    148, 104, 40, 0xffe9cb, 2.81, 0xe5eeff, 0xe4c1ac, 1.52, 0xf5ddcf, 0xa4d6e9,
    0.00129, 0,
  ],
  // Midnight, cool diffuse light and street lamps.
  [
    -142, 133, -54, 0x99baff, 0.46, 0x87a6ea, 0x53699c, 0.79, 0x324766,
    0x0c2440, 0.00152, 1,
  ],
  // Late afternoon. Keep the light above the western ridge.
  [
    -169, 72, 88, 0xffaf66, 2.6, 0xffeedb, 0xe2a078, 1.36, 0xffba86, 0xeaa58a,
    0.0017, 0.06,
  ],
].map(
  ([
    x,
    y,
    z,
    light,
    power,
    sky,
    ground,
    ambient,
    haze,
    background,
    density,
    dusk,
  ]) => ({
    direction: new T.Vector3(x, y, z),
    light: new T.Color(light),
    power,
    sky: new T.Color(sky),
    ground: new T.Color(ground),
    ambient,
    haze: new T.Color(haze),
    background: new T.Color(background),
    density,
    dusk,
  })
);

export function daylight(scene, renderer, sun, hemi, ocean, models) {
  const lamps = scene.getObjectByName("eveningLights");
  const blinds = new Parts(),
    doors = new Parts(),
    charging = new Parts();
  for (const x of [-58, -32])
    for (const s of [-1, 1])
      for (const y of [8.2, 11.53]) {
        blinds.put(
          "box",
          x + s * 5.15,
          y + 0.19,
          31,
          0.05,
          1.76,
          15.97,
          0xeac88b
        );
        blinds.put(
          "box",
          x,
          y + 0.19,
          31 + s * 8.66,
          9.17,
          1.76,
          0.05,
          0xeac88b
        );
      }
  for (const s of [-1, 1]) {
    // The insulated loading doors face the service side of the market.
    doors.put("box", s * 7, 8.21, -6.68, 4.8, 3.83, 0.18, 0x9ececc);
    doors.put("box", s * 7, 8.21, -6.81, 0.12, 3.83, 0.08, 0x26545e);
    for (const j of [-1, 1])
      doors.put(
        "box",
        s * 7 + 0.41 * j,
        8.21,
        -6.85,
        0.14,
        1.21,
        0.14,
        0x334454
      );
    charging.put("box", s * 10.49, 13.96, 5.48, 2.8, 0.37, 1.3, 0x48ffd5);
  }
  const indicators = [blinds.finish(), doors.finish(), charging.finish()];
  indicators.forEach((group, i) => {
    group.visible = false;
    models[i].add(group);
    group.children.forEach(mesh => {
      mesh.castShadow = false;
      if (i === 2) mesh.material = new T.MeshBasicMaterial();
    });
  });
  let duration = 1,
    index = 3,
    remaining = 0,
    sinceShadow = 0;
  function tick(dt, instant) {
    if (!remaining) return;
    remaining = instant ? 0 : Math.max(0, remaining - dt / duration);
    const a = remaining ? 1 - Math.exp((-dt * 5) / duration) : 1;
    const target = presets[index],
      blend = (v, b) => v + (b - v) * a;
    sun.position.lerp(target.direction, a);
    sun.color.lerp(target.light, a);
    sun.intensity = blend(sun.intensity, target.power);
    hemi.color.lerp(target.sky, a);
    hemi.groundColor.lerp(target.ground, a);
    hemi.intensity = blend(hemi.intensity, target.ambient);
    scene.fog.color.lerp(target.haze, a);
    scene.fog.density = blend(scene.fog.density, target.density);
    scene.background.lerp(target.background, a);
    const dusk = blend(ocean.dusk.value, target.dusk);
    ocean.dusk.value = dusk;
    lamps.visible = dusk > 0.018;
    for (const light of lamps.children)
      light.material.opacity = dusk * dusk * 0.87;
    sinceShadow += dt;
    if (sinceShadow > 0.1 || !remaining) {
      renderer.shadowMap.needsUpdate = true;
      sinceShadow = 0;
    }
  }
  function set(state, instant, seconds = 1) {
    indicators.forEach(
      (m, i) => (m.visible = !!state?.moves[i] && (i !== 2 || state.hour === 0))
    );
    const next = state?.hour ?? 3;
    if (next !== index) {
      duration = seconds;
      index = next;
      remaining = 1;
    }
    if (instant || !state) tick(0, true);
  }
  return { tick, set };
}
