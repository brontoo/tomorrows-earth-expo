import * as T from "three";
import { parcels, smooth, clamp, tau } from "./coast.js";

// The camera follows the chosen plots, including a swapped market and hub.
// Lift during travel to clear the intermediate roofs, then ease down to street level.
export function flyover(camera, time, slots, compare) {
  const a = parcels[slots[1]],
    b = parcels[slots[2]];
  // time, centre x/z, target height, distance, bearing, elevation, frame width
  const track = [
    [0, -45, 38, 8, 99, -0.46, 0.68, 83],
    [3, -45, 42, 8, 58, -0.19, 0.48, 55],
    [6.5, -45, 42, 8, 50, 0.13, 0.42, 49],
    [9.5, a.x, a.z + 3, 8, 47, 0.29, 0.47, 42],
    [13.5, a.x, a.z + 5, 8, 36, -0.18, 0.35, 35],
    [16.5, b.x, b.z + 3, 8, 43, -0.31, 0.43, 40],
    [20.5, b.x, b.z + 3, 8, 36, 0.15, 0.35, 35],
    [24, 8, 11, 6, 226, 0.36, 0.76, 196],
    [32, 9, 9, 6, 265, -0.12, 0.76, 219],
  ];
  const end = track.findIndex(k => k[0] > time),
    i = end === -1 ? track.length - 1 : end;
  const from = track[i - 1],
    to = track[i];
  const u = clamp((time - from[0]) / (to[0] - from[0]));
  const f = smooth(0, 1, u),
    lift = i === 3 || i === 5 ? Math.sin(Math.PI * u) ** 2 : 0;
  const [, x, z, y, d, az, el, span] = compare
    ? [0, -10, -8, 6, 237, 0.07, 0.94, 163]
    : from.map((v, k) => v + (to[k] - v) * f);
  const r = Math.max(d, span / (camera.aspect * 0.65)) + lift * 85;
  const pitch = el + lift * 0.39;
  camera.position.set(
    x + r * Math.cos(pitch) * Math.sin(az),
    y + r * Math.sin(pitch),
    z + r * Math.cos(pitch) * Math.cos(az)
  );
  camera.lookAt(x, y, z);
}

// All walkers share just two draw calls. A stance foot stays on its spot for
// half a stride. The other swings past it, with knee flexion and arm counter-swing.
function pedestrians(group) {
  const mesh = new T.InstancedMesh(
    new T.SphereGeometry(0.5, 10, 8),
    new T.MeshStandardMaterial({ roughness: 0.88 }),
    420
  );
  const shadow = new T.InstancedMesh(
    new T.CircleGeometry(0.5, 12).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0x25182a,
      opacity: 0.32,
      transparent: true,
      depthWrite: false,
    }),
    22
  );
  mesh.frustumCulled = shadow.frustumCulled = false;
  group.add(mesh, shadow);
  const bone = new T.Object3D(),
    root = new T.Object3D(),
    m = new T.Matrix4(),
    c = new T.Color();
  let n = 0,
    num = 0;
  function part(x, y, z, w, h, d, color, pitch = 0, roll = 0) {
    bone.position.set(x, y, z);
    bone.scale.set(w, h, d);
    bone.rotation.set(pitch, 0, roll);
    bone.updateMatrix();
    mesh.setMatrixAt(n, m.multiplyMatrices(root.matrix, bone.matrix));
    mesh.setColorAt(n++, c.set(color));
  }
  function limb(x, y, z, X, Y, Z, width, color) {
    const len = Math.hypot(X - x, Y - y, Z - z);
    part(
      (x + X) / 2,
      (y + Y) / 2,
      (z + Z) / 2,
      width,
      len + 0.064,
      width,
      color,
      Math.atan2(z - Z, y - Y),
      Math.asin((X - x) / len)
    );
  }
  function walk(x, y, z, angle, dist, size, shirt, bag, index, weight = 1) {
    const skin = [0x995639, 0xc08255, 0x78432c, 0xde995d][index % 4],
      pants = index % 2 ? 0x142c45 : 0x374754;
    root.position.set(x, y, z);
    root.rotation.y = angle;
    root.scale.setScalar(size);
    root.updateMatrix();
    bone.position.set(0.08, 0.019, -0.08);
    bone.rotation.set(0, 0, 0);
    bone.scale.set(0.57, 1, 0.79);
    bone.updateMatrix();
    shadow.setMatrixAt(num++, m.multiplyMatrices(root.matrix, bone.matrix));
    const phase = dist / (1.3 * size) + index * 0.37,
      s = Math.sin(phase * tau),
      hip = 0.86 - 0.042 * s * s * weight;
    part(0, hip + 0.25, 0.02, 0.46, 0.69, 0.32, shirt, 0.085, -0.03 * s);
    part(0, hip + 0.46, 0.032, 0.5, 0.23, 0.29, shirt);
    part(0, hip + 0.69, 0.073, 0.295, 0.372, 0.318, skin);
    part(0, hip + 0.785, 0.03, 0.318, 0.256, 0.334, 0x2d1e1c);
    if (bag) {
      part(0, hip + 0.24, -0.17, 0.405, 0.525, 0.225, bag);
      part(0, hip + 0.15, -0.275, 0.32, 0.17, 0.057, 0xffd150);
    }
    for (const side of [-1, 1]) {
      const p = (phase + (side < 0 ? 0.5 : 0)) % 1,
        q = (p - 0.5) * 2;
      const foot =
        (p < 0.5 ? 0.325 - 1.3 * p : -0.325 + 0.65 * smooth(0, 1, q)) * weight;
      const ankle =
        0.096 + (p < 0.5 ? 0 : 0.144 * Math.sin(q * Math.PI) * weight);
      const len = Math.hypot(foot, hip - ankle),
        bend = Math.sqrt(Math.max(0.002, 0.414 ** 2 - (len * len) / 4));
      const ky = (hip + ankle) / 2 + (bend * foot) / len,
        kz = foot / 2 + (bend * (hip - ankle)) / len;
      const u = side * 0.112;
      limb(u, hip, 0, u, ky, kz, 0.164, pants);
      limb(u, ky, kz, u, ankle, foot, 0.125, pants);
      part(u, ankle - 0.033, foot + 0.05, 0.156, 0.129, 0.281, 0x172233);
      limb(
        side * 0.213,
        hip + 0.45,
        0.02,
        side * 0.28,
        hip + 0.18,
        -foot * 0.59,
        0.155,
        shirt
      );
      limb(
        side * 0.28,
        hip + 0.18,
        -foot * 0.59,
        side * 0.29,
        hip - 0.055,
        0.094 - foot * 0.94,
        0.109,
        skin
      );
      part(
        side * 0.29,
        hip - 0.065,
        0.094 - foot * 0.94,
        0.12,
        0.14,
        0.12,
        skin
      );
      if (bag) part(side * 0.142, hip + 0.35, 0.155, 0.05, 0.34, 0.081, bag);
    }
  }
  return function update(t, market) {
    n = num = 0;
    // Two files of pupils approach the open gate from the bus stop pavement.
    for (let i = 0; i < 8; i++) {
      const d = (i % 2 ? 1.14 : 1.17) * Math.min(t, 9.8);
      const z = 44.3 + Math.floor(i / 2) * 1.4 - d + (i % 2 ? 0.34 : 0);
      const y = z > 47 ? 6.19 : z > 46.1 ? 6.25 : z < 34.5 ? 6.39 : 6.24;
      walk(
        -45 + (i % 2 ? 0.74 : -0.69) + 0.18 * Math.sin(i * 2.6 + d * 0.34),
        y,
        z,
        Math.PI,
        d,
        0.81 + (i % 3) * 0.037,
        i % 3 ? 0xfaf7ed : 0x53bac9,
        [0xf1862d, 0x027280, 0x335fa4, 0xcc3e56][i % 4],
        i,
        1 - smooth(9, 10, t)
      );
    }
    for (let i = 0; i < 6; i++) {
      const k = i % 3,
        dir = i < 3 ? 1 : -1;
      const d = Math.min(5.15, Math.max(0, t - 6.4) * 0.91);
      const along = -3.12 + d - k * 0.85;
      const small = k === 1;
      walk(
        market.x + dir * along,
        6.25,
        market.z + (dir === 1 ? 6.48 : 7.67),
        (dir * Math.PI) / 2,
        d,
        small ? 0.75 : 1.035,
        [0x134d56, 0xffbf29, 0xfff8e0, 0x983f43, 0x51c0ca, 0xead7b6][i],
        small ? 0x284354 : 0,
        i + 2,
        smooth(6.4, 7, t) * (1 - smooth(11.6, 12.13, t))
      );
    }
    mesh.count = n;
    shadow.count = num;
    mesh.instanceMatrix.needsUpdate =
      shadow.instanceMatrix.needsUpdate =
      mesh.instanceColor.needsUpdate =
        true;
  };
}
export function cityLife(scene, models) {
  const group = new T.Group();
  group.visible = false;
  scene.add(group);
  const walkers = pedestrians(group),
    buses = models[0].getObjectByName("arrivals");
  const traffic = scene.getObjectByName("tourTraffic"),
    parked = scene.getObjectByName("ordinaryTraffic");
  const power = new T.Group();
  group.add(power);
  const green = new T.MeshBasicMaterial({ color: 0x89ffbc });
  const dots = [];
  for (const side of [-1, 1]) {
    const path = new T.CatmullRomCurve3([
      new T.Vector3(side * 7.1, 7.83, -0.45),
      new T.Vector3(side * 7.22, 6.65, 0.2),
      new T.Vector3(side * 7.56, 6.7, 0.87),
      new T.Vector3(side * 7.66, 7.07, 1.04),
    ]);
    power.add(
      new T.Mesh(
        new T.TubeGeometry(path, 20, 0.068, 7, false),
        new T.MeshStandardMaterial({ color: 0x112432 })
      )
    );
    const charge = new T.Mesh(new T.SphereGeometry(0.109, 8, 6), green);
    power.add(charge);
    dots.push({ path, charge });
    for (let i = 0; i < 3; i++) {
      const block = new T.Mesh(new T.BoxGeometry(0.32, 0.58, 0.1), green);
      block.position.set(side * 10.49 + (i - 1) * 0.53, 8.47, 6.19);
      block.userData.step = i;
      power.add(block);
    }
  }
  const fronds = [],
    dummy = new T.Object3D(),
    mat = new T.Matrix4();
  scene.traverse(o => {
    if (o.name === "palmCrowns") {
      const home = o.instanceMatrix.array.slice();
      fronds.push({ o, home });
    }
  });
  // Window panels and small light pools turn on in the three completed projects at dusk.
  const lit = new T.Group();
  group.add(lit);
  const warm = new T.MeshBasicMaterial({
    color: 0xffdb93,
    transparent: true,
    depthWrite: false,
  });
  const pale = new T.MeshBasicMaterial({
    color: 0x8bffe0,
    transparent: true,
    depthWrite: false,
  });
  const lobby = new T.Group(),
    kiosk = new T.Group();
  lit.add(lobby, kiosk);
  function windowLight(parent, mat, x, y, z, w, h) {
    const panel = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    panel.position.set(x, y, z);
    parent.add(panel);
  }
  for (const x of [-58, -32])
    for (let i = -1; i <= 1; i++)
      for (const y of [8.2, 11.53])
        windowLight(lit, warm, x + i * 2.2, y, 39.64, 1.88, 1.73);
  for (const s of [-1, 1]) {
    windowLight(lobby, warm, s * 7, 8.27, 5.41, 9.14, 0.13);
    windowLight(lobby, warm, s * 7, 10.68, 5.79, 10, 0.24);
    windowLight(kiosk, pale, s * 7.1, 10.53, 2.455, 13.5, 0.26);
    windowLight(kiosk, pale, s * 10.49, 13.93, 6.1, 2.72, 0.26);
  }
  const bulb = new T.SpriteMaterial({
    map: scene.getObjectByName("streetLightPools").material.map,
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    color: 0xffeac4,
  });
  for (const [parent, x, y, z] of [
    [lit, -51, 12.3, 41.3],
    [lit, -39, 12.3, 41.3],
    [lobby, -7, 10.7, 5.81],
    [lobby, 7, 10.7, 5.81],
    [kiosk, 10.49, 14, 6.2],
    [kiosk, -10.49, 14, 6.2],
  ]) {
    const halo = new T.Sprite(bulb);
    halo.position.set(x, y, z);
    halo.scale.setScalar(13);
    parent.add(halo);
  }
  function animate(t, slots) {
    const dusk = smooth(22.6, 26, t);
    lit.visible = dusk > 0;
    warm.opacity = pale.opacity = dusk * 0.91;
    bulb.opacity = dusk;
    const centre = parcels[slots[1]];
    lobby.position.set(centre.x, 0, centre.z);
    kiosk.position.set(parcels[slots[2]].x, 0, parcels[slots[2]].z);
    walkers(t, parcels[slots[1]]);
    const hub = parcels[slots[2]];
    power.position.set(hub.x, 0, hub.z);
    power.children.forEach(o => {
      if (o.userData.step != null)
        o.visible = o.userData.step <= Math.floor((t * 2.2) % 4);
    });
    dots.forEach(({ charge, path }) =>
      path.getPointAt((t * 1.15) % 1, charge.position)
    );
    buses.children.forEach((bus, i) => {
      bus.position.x =
        (i ? 14 : 13) * Math.max(0, 1 - t / (i ? 4.8 : 3.6)) ** 2;
    });
    traffic.children.forEach((car, i) => {
      const side = i % 2 ? 1 : -1;
      // Decelerate before the evening panorama so cars stay on the visible roads.
      const clock = t < 21 ? t : 21 + 3 * (1 - Math.exp(-(t - 21) / 3));
      const speed = side === 1 ? 8.1 : 7.4;
      const distance = (clock - 21) * speed + 38.4 * Math.floor(i / 2) + 8;
      car.position.z = side * (96 - ((distance + 192) % 192));
    });
    for (const { o, home } of fronds) {
      for (let i = 0; i < o.count; i++) {
        mat.fromArray(home, i * 16);
        mat.decompose(dummy.position, dummy.quaternion, dummy.scale);
        const p = dummy.position;
        dummy.rotateZ(0.066 * Math.sin(t * 2.34 + p.x * 0.19 + p.z * 0.17));
        dummy.updateMatrix();
        o.setMatrixAt(i, dummy.matrix);
      }
      o.instanceMatrix.needsUpdate = true;
    }
  }
  function enable(on) {
    if (group.visible === on) return;
    group.visible = traffic.visible = on;
    parked.visible = !on;
    if (!on) {
      for (const bus of buses.children) bus.position.x = 0;
      for (const { o, home } of fronds) {
        o.instanceMatrix.array.set(home);
        o.instanceMatrix.needsUpdate = true;
      }
    }
  }
  return { animate, enable };
}
