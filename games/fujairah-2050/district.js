import {
  campus,
  marketRoof,
  solarPlaza,
  schoolBus,
  sign,
} from "./landmarks.js";
import * as T from "three";
import {
  parcels,
  base,
  bed,
  elevation,
  banks,
  random,
  tau,
  cos,
  sin,
  PI,
  abs,
  hypot,
  min,
  max,
} from "./coast.js";

// Reuse a few meshes for all of the district's small architectural details.
export class Parts {
  constructor() {
    this.items = {};
    this.m = new T.Object3D();
  }
  put(type, x, y, z, w, h, d, color, angle = 0, roll = 0, pitch = 0) {
    const m = this.m;
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.set(pitch, angle, roll, "YXZ");
    m.updateMatrix();
    (this.items[type] ??= []).push([m.matrix.clone(), color]);
  }
  finish() {
    const group = new T.Group();
    for (const [kind, list] of Object.entries(this.items)) {
      const g = {
        box: () => new T.BoxGeometry(),
        rock: () => new T.DodecahedronGeometry(0.5),
        leaf: () => new T.IcosahedronGeometry(0.5),
        round: () => new T.CylinderGeometry(0.5, 0.5, 1, 14),
        post: () => new T.CylinderGeometry(0.4, 0.5, 1, 7),
      }[kind]();
      const mesh = new T.InstancedMesh(
        g,
        new T.MeshStandardMaterial({
          roughness: 0.83,
          flatShading: kind !== "round",
        }),
        list.length
      );
      const c = new T.Color();
      list.forEach(([matrix, color], i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, c.set(color));
      });
      if (kind === "leaf") mesh.name = "palmCrowns";
      mesh.receiveShadow = mesh.castShadow = true;
      group.add(mesh);
    }
    return group;
  }
}
export function district(scene) {
  let batch = new Parts();
  const lamps = new Parts(),
    pools = [];
  const r = random(3277),
    choose = a => a[Math.floor(r() * a.length)];
  const box = (...p) => batch.put("box", ...p),
    cyl = (...p) => batch.put("round", ...p);
  const cream = 0xfaf1d9,
    copper = 0xb86234,
    sand = 0xe4c29d,
    dark = 0x253940,
    glass = 0x2b515d,
    pave = 0xdcbf9f;

  function palm(x, z, h = 6, y = base) {
    batch.put("post", x, y + h / 2, z, 0.34, h, 0.34, 0x826146);
    const rot = r() * 5;
    for (let i = 0; i < 11; i++) {
      const a = rot + 2.4 * i,
        l = (0.3 + r() * 0.12) * h,
        dy = i < 6 ? -0.24 : 0.52;
      const mid = [x + cos(a) * l * 0.44, y + h + 0.23, z + sin(a) * l * 0.44];
      const color = choose([0x657632, 0x879335, 0x3c5923, 0x536c21, 0x788738]);
      batch.put("leaf", ...mid, l * 1.23, 0.31, l * 0.31, color, -a, dy + 0.15);
      if (i < 6)
        batch.put(
          "leaf",
          x + cos(a) * l * 0.95,
          y + h - 0.28,
          z + sin(a) * l * 0.95,
          l * 0.72,
          0.24,
          l * 0.22,
          color,
          -a,
          -0.61
        );
    }
  }
  function tree(x, z, s, y = base) {
    batch.put(
      "post",
      x,
      y + 1.45 * s,
      z,
      0.36 * s,
      3.1 * s,
      0.36 * s,
      0x64432d
    );
    for (let i = 0; i < 7; i++) {
      const a = (tau * i) / 7;
      batch.put(
        "rock",
        x + cos(a) * 1.45 * s,
        y + s * (3.3 + r()),
        z + sin(a) * 1.45 * s,
        3.6 * s,
        (1.9 + r()) * s,
        3 * s,
        choose([0x757c30, 0x5c7527, 0x425b26, 0x8a903c]),
        a
      );
    }
  }
  // Fractured scree, river cobbles and sparse scrub. Keep the beaches open.
  for (let i = 0; i < 5300; i++) {
    let x = r() * 284 - 177,
      z = r() * 255 - 140;
    if (i < 2500) z = bed(x) + (r() - 0.5) * 23;
    let d = abs(z - bed(x)),
      h = elevation(x, z);
    if (
      h < 0.36 ||
      ((abs(x + 11) < 5.6 || abs(x - 57) < 5.6) && d > banks(x) - 2)
    )
      continue;
    const river = d < banks(x) + 0.4;
    if (!river && x > -88 && x < 68 && h < 6.55 && abs(z) < 112) continue;
    const s = river
      ? 0.17 + 1.85 * r() ** 4
      : h > 7
        ? 0.75 + 2.9 * r()
        : 0.24 + 2 * r() ** 3;
    const scrub = !river && r() < 0.15 && h < 13;
    const shade = scrub
      ? choose([0x898343, 0x58612d, 0x847437])
      : choose(
          river
            ? [0xead9bd, 0xbfa28c, 0xc7b6a7, 0x9e8370, 0xd2b68c]
            : [0x856652, 0x96755d, 0x745342, 0x977863]
        );
    batch.put(
      "rock",
      x,
      h + (h > 10 ? -0.19 : 0.08) * s,
      z,
      s,
      s * (0.6 + r() * 0.38),
      s * 1.28,
      shade,
      r() * 6,
      r() * 0.5
    );
  }
  const streets = [],
    junctions = [-91, -40, 54, 96];
  function road(x, z, len, across = false, bridge = false) {
    const a = across ? 0 : PI / 2;
    const strip = (l, t, y, w, h, d, c) =>
      box(
        x + cos(a) * l + sin(a) * t,
        base + y,
        z - sin(a) * l + cos(a) * t,
        w,
        h,
        d,
        c,
        a
      );
    strip(0, 0, 0.052, len, 0.14, 7.8, 0x525359);
    for (const sign of [-1, 1]) {
      // Break the curb only where this side meets a cross street.
      const through =
        across || (x === -77 && sign < 0) || (x === 57 && sign > 0);
      const entrance =
        across &&
        sign === -1 &&
        ((x === 23 && z === 54) || (x === -44 && z === -40));
      const breaks = entrance ? [z === 54 ? 0 : 10] : through ? [] : junctions;
      let start = -len / 2;
      for (const end of [...breaks.map(t => t - 3.9), len / 2]) {
        const center = (across ? 1 : -1) * (start + end) * 0.5,
          span = end - start;
        strip(center, sign * 3.37, 0.128, span, 0.018, 0.11, 0xf7d294);
        strip(center, sign * 4.73, 0.115, span, 0.27, 1.76, pave);
        strip(center, sign * 3.92, 0.245, span, 0.09, 0.22, cream);
        start = end + 7.8;
      }
    }
    if (across && ((x === 23 && z === 54) || (x === -44 && z === -40)))
      strip(z === 54 ? 0 : 10, -4.73, 0.026, 7.8, 0.19, 1.76, 0xa8987e);
    for (let u = -len / 2 + 2.2; u < len / 2; u += 5)
      strip(u, 0, 0.132, 2.6, 0.018, 0.12, 0xeae0bf);
    if (bridge) {
      const origin = bed(x);
      box(x, 5.57, origin, 11.24, 1.02, 39, 0xcbac86);
      for (const s of [-1, 1]) {
        for (const u of [-1, 1]) {
          box(x + u * 3, 3, origin + 13 * s, 1.7, 5.9, 3.4, 0xb79e80);
        }
        const from = max(-34, origin - 19),
          to = min(48, origin + 19);
        box(x + s * 5.46, 6.54, (from + to) / 2, 0.38, 0.61, to - from, cream);
        box(x + s * 5.46, 7.16, (from + to) / 2, 0.115, 0.13, to - from, dark);
        for (let j = from; j <= to; j += 2)
          box(x + s * 5.46, 6.95, j, 0.094, 0.44, 0.094, dark);
      }
    }
    streets.push([x, z, len, across]);
  }
  for (const x of [-77, -11, 57]) {
    road(x, 0, 207, false, true);
    for (let side of [-1, 1]) {
      cyl(x, 6.075, side * 104, 13, 0.135, 13, 0x525359);
      cyl(x, 6.18, side * 104, 6.8, 0.21, 6.8, pave);
      palm(x, side * 104, 6.2);
    }
  }
  // Cross streets meet each bridge approach at grade.
  for (const z of junctions)
    for (const x of [-44, 23]) road(x, z, x === -44 ? 58.16 : 60.16, true);
  for (const x of [-77, -11, 57])
    for (const z of junctions) {
      for (const sign of [-1, 1]) {
        if ((x === -77 && sign === -1) || (x === 57 && sign === 1)) continue;
        for (let j = -3; j <= 3; j++)
          box(
            x + sign * 7,
            0.152 + base,
            z + j * 0.84,
            2.2,
            0.025,
            0.41,
            cream
          );
        for (let i of [-1, 1])
          box(x + sign * 4.8, base + 0.17, z + i * 3.94, 1.9, 0.39, 0.2, cream);
      }
    }
  function solar(x, y, z, w, d, charging = false) {
    box(x, y, z, w, 0.19, d, charging ? 0x194e92 : 0x32485e);
    for (let a = -w * 0.5; a <= w * 0.5 + 0.05; a += w / 5)
      box(x + a, y + 0.115, z, 0.052, 0.043, d, 0x98aec3);
    for (const a of [-0.5, 0, 0.5])
      box(x, y + 0.115, z + a * d, w, 0.041, 0.065, 0xc4d1dc);
  }
  function block(x, z, w, d, floors, school = false) {
    const h = floors * 3.32 + 0.48,
      roof = base + h;
    const wall = choose([
      0xf5ddb6, 0xfaead4, 0xe8c89e, 0xe6aa7e, 0xe8d1af, 0xffefd3,
    ]);
    const c = school ? cream : wall;
    box(x, base + h / 2, z, w, h, d, c);
    box(x, roof - 0.18, z, w + 0.55, 0.34, d + 0.55, cream);
    box(x, roof + 0.05, z, w - 0.45, 0.14, d - 0.45, 0xd4ba98);
    for (let side of [-1, 1]) {
      box(x, roof + 0.32, z + side * (d / 2 - 0.1), w, 0.65, 0.24, c);
      box(x + side * (w / 2 - 0.1), roof + 0.32, z, 0.24, 0.65, d, c);
    }
    if (school && z === 17) {
      /* The crane sets the main solar array. */
    } else if (r() < 0.21) {
      solar(x, roof + 0.56, z, w * 0.83, d * 0.66);
    } else {
      box(x - w * 0.2, roof + 0.84, z - 1, w * 0.4, 1.6, d * 0.45, sand);
      cyl(x + w * 0.24, roof + 0.74, z, 1.7, 1.6, 1.7, cream);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2,
        n = i % 2 ? d : w,
        extent = (i % 2 ? w : d) / 2;
      const face = (u, v, y, width, height, depth, col) =>
        box(
          x + cos(a) * u + sin(a) * (extent + v),
          y,
          z - sin(a) * u + cos(a) * (extent + v),
          width,
          height,
          depth,
          col,
          a
        );
      const count = max(1, Math.round(n / 3.4));
      const slot = (n - 1.2) / count;
      for (let j = 0; j < count; j++) {
        const u = slot * (j - (count - 1) / 2),
          screen = (i + j) % 4 === 1;
        for (let k = 0; k < floors; k++) {
          const y = base + 1.9 + 3.32 * k;
          face(u, 0.06, y, slot * 0.82, 2.32, 0.14, 0x6b5543);
          face(u, 0.15, y, slot * 0.74, 2.13, 0.09, glass);
          if (!school && (i + j + 2 * k) % 3 !== 0)
            lamps.put(
              "box",
              x + cos(a) * u + sin(a) * (extent + 0.205),
              y,
              z - sin(a) * u + cos(a) * (extent + 0.205),
              slot * 0.73,
              2.06,
              0.019,
              (i + k) % 2 ? 0xffc36e : 0xffe4ab,
              a
            );
          face(u, 0.24, y + 0.99, slot * 0.86, 0.2, 0.67, cream);
          face(u, 0.22, y, 0.075, 2.18, 0.09, 0xf7cd91);
          if (!screen && k > 0 && (j % 3 === 0 || school)) {
            face(u, 0.46, y - 1.2, slot, 0.24, 1.18, cream);
            face(u, 0.93, y - 0.72, slot, 0.75, 0.1, copper);
          }
        }
        if (screen) {
          for (let k = -2; k <= 2; k++)
            face(
              u + k * slot * 0.16,
              0.41,
              base + h * 0.51,
              0.16,
              h * 0.88,
              0.44,
              copper
            );
          for (let k = 1; k < 4 * floors; k++)
            face(
              u,
              0.41,
              base + 0.5 + k * 0.77,
              slot * 0.8,
              0.094,
              0.38,
              copper
            );
        }
      }
    }
  }
  // Houses with shared courtyards and sheltered pedestrian lanes.
  function house(x, z, w, d, n) {
    box(x, base + 0.04, z, w + 4, 0.12, d + 4, 0xe3c9a7);
    block(x, z, w, d, n);
    if (r() < 0.55) palm(x - w * 0.5 - 0.8, z + d * 0.31, 5 + 3 * r());
    else tree(x - w * 0.5 - 0.72, z + d * 0.4, 0.74);
    tree(x + w * 0.5 + 0.54, z - d * 0.4, 0.68);
  }
  for (const x of [-60, -30, 6, 39])
    for (const z of [-108, -79, -54, 68, 84, 109]) {
      if (z > -90 && z < -40 && x >= -30) continue;
      // Leave the school crossing visible from the main approach.
      if (x === -60 && z === 68) {
        box(-58, 6.07, 68, 21, 0.16, 13, 0x819850);
        box(-58, 6.18, 68, 21, 0.09, 1.22, 0xeacb9c);
        for (const u of [-66, -60, -54, -49]) {
          tree(u, 72, 0.65);
          tree(u, 64, 0.61);
        }
        continue;
      }
      if (x < -55 && z > 70 && r() < 0.55) continue;
      house(x + r() * 2 - 1, z, 13 + r() * 5, 9 + r() * 2, 2 + floorRand(3));
    }
  function floorRand(n) {
    return Math.floor(r() * n);
  }
  for (const x of [5, 25, 43]) {
    house(x, -25, 11, 11, 2 + floorRand(2));
    if (x > 10) house(x, -8, 10, 9, 2);
  }
  // Match the plaza and residential lots to the same ground geometry as the picker.
  for (const i of [3, 4]) {
    const { x, z, w, d } = parcels[i];
    box(x, 6.01, z, w, 0.16, d, 0xd9ab78);
    for (const sign of [-1, 1]) {
      box(x + sign * (w / 2 - 0.16), 6.18, z, 0.32, 0.32, d, cream);
      box(
        x + sign * (w / 4 + 1.8),
        6.175,
        z + d / 2,
        (w - 7.2) / 2,
        0.32,
        0.33,
        cream
      );
    }
    box(x, 6.18, z - d / 2, w, 0.32, 0.32, cream);
    const end = (i === 3 ? 54 : -40) - 5.6;
    box(x, 6.04, (end + z + d / 2) / 2, 7.2, 0.17, end - z - d / 2, pave);
    if (i === 4) {
      box(x, 6.12, z + 11.85, 7.2, 0.13, 7.5, pave);
      for (const sign of [-1, 1]) {
        box(x + sign * 9.3, 6.18, z + 12.3, 10.8, 0.25, 4.33, 0xc89868);
        for (let j = 0; j < 3; j++) {
          box(
            x + sign * (5.68 + 3.55 * j),
            6.4,
            z + 12.3,
            3.35,
            0.38,
            3.87,
            0x818341
          );
          if (j === 1) palm(x + sign * 9.22, z + 12.3, 5.33, 6.5);
          else tree(x + sign * (5.68 + 3.55 * j), z + 12.3, 0.53, 6.4);
        }
      }
    }
  }
  house(-61, -2, 11, 7, 2);
  for (let z of [15, 39, 67, -53, -78]) tree(-85, z, 1.4);
  // Sun court. Folded copper roof panels around an open oculus.
  const cx = 23,
    cz = -65;
  cyl(cx, 6.16, cz, 46, 0.4, 46, pave);
  for (let k = 0; k < 3; k++)
    cyl(cx, 6.34 + k * 0.25, cz, 39 - 1.3 * k, 0.32, 39 - 1.3 * k, cream);
  const geo = new T.BufferGeometry(),
    pos = [],
    colors = [];
  for (let i = 0; i < 96; i++) {
    const a = (i * tau) / 96,
      b = ((i + 1) * tau) / 96;
    const top = (u, j) => [
      cx + u * cos(j),
      14 + (u === 8 ? 1.25 : 0) + 0.55 * Math.round(Math.cos(j * 48)),
      cz + u * sin(j),
    ];
    const color = new T.Color(i % 2 ? 0xbf653b : 0xe59858);
    for (const p of [
      top(8, a),
      top(8, b),
      top(20, a),
      top(20, a),
      top(8, b),
      top(20, b),
    ]) {
      pos.push(...p);
      colors.push(color.r, color.g, color.b);
    }
    if (i % 4 === 0) {
      cyl(
        cx + 16.9 * cos(a),
        10.45,
        cz + 16.9 * sin(a),
        0.69,
        7.75,
        0.69,
        0xcc9b66
      );
      if (i % 8 === 0) palm(cx + 23 * cos(a), cz + 23 * sin(a), 6);
    }
  }
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const canopy = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true })
  );
  canopy.castShadow = canopy.receiveShadow = true;
  scene.add(canopy);
  tree(cx, cz, 1.55, 7);
  for (const radius of [8, 20]) {
    const edge = new T.Mesh(
      new T.TorusGeometry(radius, 0.27, 6, 96),
      new T.MeshStandardMaterial({ color: 0xe5a15c })
    );
    edge.rotation.x = PI / 2;
    edge.position.set(cx, radius === 8 ? 15.4 : 14, cz);
    scene.add(edge);
  }
  for (let x of [-68, -20, -3, 48, 65]) {
    for (let z = -97; z < 96; z += 8.8) {
      if (
        abs(z - bed(x)) < 15 ||
        [-91, -40, 54, 96].some(zz => abs(z - zz) < 6)
      )
        continue;
      if ((x === -3 || x === -20) && z < -46 && z > -88) continue;
      if (x === 65 && z > -50 && z < -10) continue;
      if (r() < 0.57) palm(x, z, 4 + r() * 3);
      else tree(x, z, 0.8 + r() * 0.22);
    }
  }
  // Walled school plot, a short stair down to the pavement and a bus shelter.
  box(-45, 6.01, 27, 44, 0.17, 39, 0xd9ab78);
  for (let i = 0; i < 320; i++) {
    let u = r() * 41 - 20.5,
      v = r() * 37 - 18.5;
    box(
      -45 + u,
      6.099,
      27 + v,
      0.2 + r() * 0.47,
      0.01,
      0.16 + r() * 0.14,
      choose([0xd0a673, 0xe4b885, 0xce9f72]),
      r() * 6
    );
  }
  for (let j = 0; j < 3; j++) {
    box(-45, 6.17 + 0.05 * j, 46.7 - 0.5 * j, 7.5, 0.11, 0.54, cream);
  }
  // A continuous school entrance and marked crossing in front of the bus.
  box(-45, 6.085, 47.85, 7.5, 0.18, 1.8, pave);
  for (let j = -4; j <= 4; j++)
    box(-46, 6.165, 54 + j * 0.81, 2.8, 0.04, 0.42, cream);
  // Shelter, lamp posts and planting along the school path.
  for (let i = 0; i < 8; i++) {
    box(-58 + 1.5 * i, 6.24, 43.8, 1.36, 0.21, 1.37, pave);
  }
  for (let i = 0; i < 5; i++) {
    box(-64 + i * 2.1, 6.29, 43.4, 1.98, 0.46, 1.2, 0x86664b);
    batch.put("rock", -64 + i * 2.1, 6.78, 43.4, 2.22, 1.1, 1.36, 0x697332, i);
  }
  for (const x of [-71, -17, 51]) {
    for (let z = -79; z < 95; z += 19) {
      if (abs(z - bed(x)) < 16 || [-91, -40, 54, 96].some(k => abs(k - z) < 5))
        continue;
      const sign = x === -71 ? -1 : 1;
      box(x, 8.26, z, 0.135, 4.51, 0.135, dark);
      box(x + sign * 0.67, 10.5, z, 1.62, 0.13, 0.19, dark);
      box(x + sign * 1.3, 10.4, z, 0.62, 0.12, 0.31, cream);
      lamps.put("box", x + sign * 1.3, 10.38, z, 0.75, 0.19, 0.38, 0xffcc87);
      pools.push([x + sign * 4.6, z]);
    }
  }
  for (let x of [-67, -23]) box(x, 6.38, 27, 0.39, 0.85, 39, cream);
  box(-45, 6.38, 7.5, 44, 0.85, 0.42, cream);
  for (let x of [-58, -32]) box(x, 6.38, 46.5, 18, 0.85, 0.4, cream);
  for (let x of [-42, -34]) {
    box(x, 7.56, 48.8, 0.14, 3, 0.13, dark);
  }
  box(-38, 7.9, 48.8, 8, 2.35, 0.13, 0x6d9995);
  box(-38, 6.77, 49.1, 7, 0.26, 0.62, copper);
  solar(-38, 9.22, 48.85, 9, 2.54);
  function car(x, z, angle = 0, paint) {
    const len = 4.38,
      w = 1.87,
      color = paint ?? choose([cream, cream, 0xad5631, 0x334454, 0xb8b9ae]);
    const piece = (u, y, v, l, h, d, c) =>
      box(
        x + cos(angle) * u + sin(angle) * v,
        base + y,
        z - sin(angle) * u + cos(angle) * v,
        l,
        h,
        d,
        c,
        angle
      );
    piece(0, 0.79, 0, len, 0.73, w, color);
    piece(0, 1.38, 0, len * 0.61, 0.53, w - 0.05, dark);
    piece(0, 1.69, 0, len * 0.52, 0.19, w - 0.13, color);
    for (const v of [-0.59, 0.59]) {
      piece(2.2, 0.89, v, 0.05, 0.24, 0.43, 0xffefbf);
      piece(-2.2, 0.89, v, 0.05, 0.24, 0.43, 0xad210f);
    }
    for (let a of [-1, 1])
      for (let b of [-1, 1]) {
        piece(len * 0.335 * a, 0.54, b * w * 0.5, 0.73, 0.67, 0.17, 0x24272a);
        piece(
          len * 0.335 * a,
          0.54,
          b * (w * 0.5 + 0.099),
          0.37,
          0.37,
          0.04,
          0xc9c8bb
        );
      }
  }
  const districtParts = batch;
  batch = new Parts();
  for (let [x, z, l, across] of streets) {
    for (let j = -l * 0.43; j < l * 0.46; j += 21 + r() * 23) {
      if (r() > 0.67 || (across && z === 54 && x < 0)) continue;
      let side = r() > 0.5 ? 1 : -1;
      if (across) car(x + j, z + 1.74 * side);
      else if ([-91, -40, 54, 96].every(k => abs(k - j) > 8))
        car(x + 1.74 * side, j, PI / 2);
    }
  }
  const parked = batch.finish();
  parked.name = "ordinaryTraffic";
  scene.add(parked);
  const traffic = new T.Group();
  traffic.name = "tourTraffic";
  traffic.visible = false;
  scene.add(traffic);
  for (let i = 0; i < 10; i++) {
    batch = new Parts();
    const side = i % 2 ? 1 : -1;
    for (const lane of [-77, -11, 57])
      car(
        lane + 1.74 * side,
        side * (lane === -77 ? -4 : lane === 57 ? 4 : 0),
        (side * PI) / 2,
        [cream, 0xd25c35, 0x086d76, 0x304660, 0xd0c1b3][(i + lane + 100) % 5]
      );
    const fleet = batch.finish();
    fleet.children.forEach(m => (m.castShadow = false));
    traffic.add(fleet);
  }
  batch = districtParts;
  // Small paved courtyards and a canopy beside the civic plaza.
  for (let i = 0; i < 9; i++) {
    const x = 4 + i * 4.7;
    if (i !== 4) tree(x, 27, 0.52 + r() * 0.24);
  }
  for (let i = 0; i < 20; i++) {
    const a = (tau * i) / 20;
    box(
      cx + 20.7 * cos(a),
      6.51,
      cz + 20.7 * sin(a),
      2.4,
      0.32,
      0.68,
      0xb97c51,
      -a + PI / 2
    );
  }
  scene.add(batch.finish());
  batch = new Parts();
  box(-45, 6.15, 27, 43.7, 0.17, 38.7, 0xeed7b5);
  block(-45, 17, 36, 10, 2, true);
  campus(batch);
  const buses = new T.Group();
  buses.name = "arrivals";
  for (const x of [-55.8, -37]) {
    const parts = new Parts();
    schoolBus(parts, x, 51.92);
    buses.add(parts.finish());
  }
  for (const x of [-58, -32]) palm(x, 43, 6);
  const arch = new T.Mesh(
    new T.TorusGeometry(4.95, 0.73, 9, 30, PI),
    new T.MeshStandardMaterial({ color: cream })
  );
  arch.position.set(-45, 8.13, 39.33);
  arch.castShadow = true;
  arch.receiveShadow = true;
  const school = batch.finish();
  school.add(arch, buses);
  sign(
    school,
    -45,
    13.9,
    41.01,
    10.67,
    2.03,
    "مدرسة الفجيرة|FUJAIRAH SCHOOL",
    "#0b5252"
  );
  sign(school, -45, 16.91, 41.01, 3.42, 3.42, "clock", "#fff0cd", "#114253");
  school.visible = false;
  scene.add(school);
  const projects = [school];
  for (const market of [true, false]) {
    // Local coordinates. Both designs fit either secondary parcel.
    batch = new Parts();
    box(0, 6.14, 0, 29.5, 0.19, 16.5, 0xe8ccb0);
    if (market) {
      marketRoof(batch);
      // Two shops, a central arcade, striped canvas awnings and produce counters.
      for (const s of [-1, 1]) {
        const x = s * 7;
        box(x, 8.56, -2, 11.6, 4.72, 9.2, 0xf6d4a1);
        box(x, 8.19, 2.65, 10.6, 3.8, 0.23, glass);
        for (let j = -2; j <= 2; j++)
          box(x + j * 2.44, 8.24, 2.85, 0.18, 4, 0.29, cream);
        for (let j = 0; j < 13; j++) {
          const col = j % 2 ? cream : s < 0 ? 0xcc3224 : 0x0d8050;
          batch.put(
            "box",
            x - 5.4 + j * 0.9,
            9.85,
            4.05,
            0.915,
            0.15,
            2.89,
            col,
            0,
            0,
            0.25
          );
          box(x - 5.4 + j * 0.9, 9.32, 5.42, 0.91, 0.43, 0.15, col);
        }
        for (let j = -1; j <= 1; j++) {
          const u = x + j * 2.98;
          box(u, 6.84, 4.56, 2.76, 1.18, 1.24, copper);
          box(u, 7.47, 4.56, 2.82, 0.15, 1.28, 0xf3b966);
          for (let k = 0; k < 4; k++)
            for (let q = 0; q < 2; q++)
              batch.put(
                "rock",
                u - 1 + k * 0.65,
                7.65,
                4.23 + q * 0.55,
                0.61,
                0.55,
                0.58,
                [0xe25120, 0x85ad36, 0xffb722][j + 1]
              );
        }
        box(x, 11.05, -2, 12.3, 0.48, 10.1, cream);
        for (const x2 of [x - 5.82, x + 5.82])
          box(x2, 8.47, 5.1, 0.23, 4.69, 0.23, copper);
        for (let k = 0; k < 9; k++)
          box(x - 5.61 + k * 1.4, 10.87, 4.1, 0.26, 0.21, 3.35, copper);

        palm(s * 13.6, 6.18, 4.75, 6.23);
      }
      box(0, 11.28, -0.25, 3.1, 0.27, 13.6, cream);
      for (const s of [-1, 1])
        box(s * 1.3, 8.74, 5.52, 0.24, 5.13, 0.27, cream);
    } else {
      solarPlaza(batch);
      // Paired solar carports with working lanes between the bays.
      box(0, 6.23, 0.2, 27, 0.07, 15.6, 0x777f7e);
      for (const s of [-1, 1]) {
        const x = s * 7.1;

        for (let i = -1; i <= 1; i++) {
          const u = x + i * 4.8;
          box(u, 8.37, -2.85, 0.36, 4.3, 0.48, 0x135864);
          for (const a of [-1, 1])
            batch.put(
              "box",
              u,
              9.46,
              -2.85 + a * 1.45,
              0.25,
              0.26,
              3.63,
              0x217786,
              0,
              0,
              -a * 0.54
            );
          box(u, 7.47, -0.86, 0.89, 2.4, 0.57, cream);
          box(u, 7.93, -0.54, 0.66, 0.74, 0.11, dark);
          box(u, 7.99, -0.47, 0.42, 0.19, 0.05, 0x39e6ba);
        }
        box(x, 10.56, -2.32, 12.85, 0.36, 8.94, 0x117a7e);
        box(x, 10.82, -2.32, 12.7, 0.19, 8.87, cream);
        if (s < 0) solar(x, 11.01, -2.32, 12.17, 8.36, true);
        car(x + s * 1.53, 1.19, PI / 2, s < 0 ? 0xfff8e6 : 0x50c7df);
        for (let k = 0; k < 3; k++)
          box(x + 2 * k - 2, 6.56, 6.93, 1.8, 0.6, 1.4, 0x667c3b);
        palm(s * 12.66, 6.33, 4.18, 6.22);
      }
    }
    const model = batch.finish();
    if (market)
      sign(
        model,
        0,
        10.2,
        5.78,
        4.98,
        2.07,
        "سوق الفجيرة|FRESH MARKET",
        "#16523d"
      );
    else
      for (const s of [-1, 1]) {
        sign(
          model,
          s * 10.49,
          11.52,
          6.03,
          2.48,
          3.72,
          "bolt",
          "#00665e",
          "#c8ff7d"
        );
        sign(
          model,
          s * 4.83,
          6.36,
          1.74,
          2.38,
          3.5,
          "bolt",
          "#247864",
          "#f6fff0",
          true
        );
      }
    model.visible = false;
    scene.add(model);
    projects.push(model);
  }
  const glow = lamps.finish();
  glow.name = "eveningLights";
  glow.visible = false;
  for (const light of glow.children) {
    light.material = new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
    light.castShadow = light.receiveShadow = false;
  }
  // One transparent instanced draw for the soft pools of light on the roads.
  const size = 64,
    pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const r = hypot((i % size) - 31.5, Math.floor(i / size) - 31.5) / 32;
    pixels.set([255, 179, 85, Math.round(117 * max(0, 1 - r * r) ** 3)], 4 * i);
  }
  const map = new T.DataTexture(pixels, size, size);
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  const pavement = new T.InstancedMesh(
    new T.PlaneGeometry(7.4, 10).rotateX(-PI / 2),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    pools.length
  );
  pools.forEach(([x, z], i) =>
    pavement.setMatrixAt(i, new T.Matrix4().makeTranslation(x, 6.16, z))
  );
  pavement.name = "streetLightPools";
  glow.add(pavement);
  scene.add(glow);
  return projects;
}
