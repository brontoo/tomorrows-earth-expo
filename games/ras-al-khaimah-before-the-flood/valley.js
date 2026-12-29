import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const { sin, cos, abs, PI } = Math;
// Local coordinates in metres. The camera faces downstream along -Z.
export const posts = [
  [18, 82],
  [7, 19],
  [10, -56],
];
export const goals = posts.map(([x, z]) => [x, z + 23]);
const bends = [
  533, 595, 551, 403, 314, 337, 431, 556, 589, 552, 429, 342, 348, 398, 467,
  482, 503,
];
function channel(z) {
  const v = clamp((768 - z * 5) / 96, 0, 15.998),
    k = Math.floor(v),
    t = v - k;
  return (512 - T.MathUtils.lerp(bends[k], bends[k + 1], t)) / 5;
}
function smooth(v) {
  v = clamp(v, 0, 1);
  return v * v * (3 - 2 * v);
}
function height(x, z) {
  const d = Math.abs(x - channel(z)),
    k = smooth((d - 11) / 70),
    r =
      sin(z * 0.178 + x * 0.077 + 1.6 * sin(x * 0.099)) +
      sin(z * 0.24 - x * 0.16) +
      sin(0.68 * x + 0.42 * z) * 0.48;
  const rough =
    (sin(1.4 * x + z) * cos(0.8 * z - 1.6 * x) +
      sin(2.9 * x + z * 2) * 0.6 +
      cos(0.63 * x - z * 0.79)) *
    0.64;
  const cliff =
    Math.max(0, d - 14) * 0.39 +
    k * (11 + r * 4 + rough * 2.85) +
    smooth((d - 7) / 10) * 1.45;
  const ground = 0.062 * z + rough * 0.09;
  const flat = Math.min(
    (Math.hypot(x - 10, z + 56) - 10) / 13,
    (Math.hypot(x - 18, z - 82) - 4) / 6
  );
  return ground + cliff * smooth(flat) + Math.max(0, abs(x) - 100) * 0.49;
}
function randomSequence() {
  let state = 3367;
  return () =>
    (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const metal = (color, roughness = 0.52, metalness = 0.1) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });
function model(parent) {
  function obj(g, m, x, y, z) {
    const o = new T.Mesh(g, typeof m === "number" ? metal(m) : m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function box(x, y, z, w, h, l, m, r = 0) {
    return obj(
      r ? new RoundedBoxGeometry(w, h, l, 2, r) : new T.BoxGeometry(w, h, l),
      m,
      x,
      y,
      z
    );
  }
  function axle(x, y, z, r, h, m, n = 18) {
    return obj(new T.CylinderGeometry(r, r, h, n), m, x, y, z);
  }
  function strut(a, b, w, m) {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      v = B.clone().sub(A);
    const o = axle(...A.addScaledVector(v, 0.5).toArray(), w, v.length(), m, 9);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    return o;
  }
  return { obj, box, axle, strut };
}
export function craft(scene) {
  const rig = new T.Group();
  scene.add(rig);
  const { box, axle, strut, obj } = model(rig),
    amber = metal(0xff7813, 0.29, 0.28),
    carbon = metal(0x242831, 0.45, 0.32),
    trim = metal(0x545660, 0.37, 0.5),
    gold = metal(0xffb34a, 0.38, 0.21);
  box(0, 0, 0, 0.253, 0.109, 0.393, carbon, 0.045);
  box(0, 0.058, -0.012, 0.256, 0.097, 0.383, amber, 0.044);
  box(0, 0.108, 0.012, 0.151, 0.013, 0.216, carbon, 0.006);
  box(0, 0.117, 0.012, 0.139, 0.008, 0.205, amber, 0.004);
  box(0, 0.124, -0.006, 0.076, 0.008, 0.07, carbon, 0.003);
  box(0, 0.129, -0.006, 0.047, 0.003, 0.014, 0xffe8c7);
  box(0, 0.129, -0.006, 0.014, 0.003, 0.047, 0xffe8c7);
  box(0, 0.024, 0.194, 0.196, 0.076, 0.022, carbon, 0.011);
  for (let i = -4; i <= 4; i++)
    box(i * 0.017, 0.022, 0.207, 0.008, 0.042, 0.007, trim, 0.003);
  for (let s of [-1, 1]) {
    box(0.113 * s, 0.044, 0, 0.03, 0.038, 0.299, gold, 0.009);
    box(0.127 * s, 0.014, 0, 0.007, 0.027, 0.218, carbon);
    strut([s * 0.064, -0.018, -0.14], [s * 0.064, -0.1, -0.14], 0.014, carbon);
  }
  box(0, -0.092, -0.139, 0.116, 0.091, 0.109, trim, 0.019);
  axle(0, -0.091, -0.205, 0.043, 0.043, carbon).rotation.x = PI / 2;
  const props = [];
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const x = i * 0.316,
        z = j * 0.249;
      strut([i * 0.07, 0.008, j * 0.097], [x, 0.027, z], 0.029, carbon);
      strut([i * 0.084, 0.033, j * 0.112], [x, 0.05, z], 0.009, amber);
      axle(x, 0.028, z, 0.046, 0.09, carbon);
      axle(x, 0.067, z, 0.047, 0.012, amber);
      axle(x, 0.085, z, 0.031, 0.021, trim);
      axle(x, 0.101, z, 0.018, 0.019, carbon);
      axle(x, -0.046, z, 0.019, 0.083, carbon);
      const led = new T.MeshBasicMaterial({
        color: i > 0 ? 0x4bffd1 : 0xff4a32,
      });
      axle(x, -0.017, z, 0.042, 0.016, led);
      const blade = box(
        x,
        0.104,
        z,
        0.36,
        0.003,
        0.025,
        new T.MeshBasicMaterial({
          color: 0x1b222a,
          transparent: true,
          opacity: 0.34,
          depthWrite: false,
        })
      );
      const disk = obj(
        new T.RingGeometry(0.026, 0.185, 48),
        new T.MeshBasicMaterial({
          color: 0x202630,
          transparent: true,
          opacity: 0.22,
          side: T.DoubleSide,
          depthWrite: false,
        }),
        x,
        0.105,
        z
      );
      disk.rotation.x = -PI / 2;
      const rim = obj(
        new T.RingGeometry(0.177, 0.184, 48),
        new T.MeshBasicMaterial({
          color: 0xffd399,
          transparent: true,
          opacity: 0.33,
          side: T.DoubleSide,
          depthWrite: false,
        }),
        x,
        0.106,
        z
      );
      rim.rotation.x = -PI / 2;
      props.push([blade, i * j]);
    }
  return { rig, props };
}
function decorate(scene) {
  const rng = randomSequence(),
    group = new T.Group();
  const { box, axle, strut, obj } = model(group);
  const dark = 0x232732,
    yellow = 0xf99322,
    white = 0xf2eee1;
  // Cone roofs, tent skirts, seams, entrance flaps and a parked response vehicle.
  for (const [x, z] of [
    [7, -54],
    [12, -57],
  ]) {
    const y = height(x, z);
    const shell = obj(
      new T.SphereGeometry(1.68, 22, 12, 0, PI * 2, 0, PI / 2),
      yellow,
      x,
      y - 0.13,
      z
    );
    shell.scale.set(1, 1.22, 1.19);
    axle(x, y + 0.08, z, 1.72, 0.25, dark).scale.z = 1.18;
    for (const a of [-1, 1])
      for (let k = 0; k < 10; k++) {
        const side = t => [
          x + 1.7 * sin(t) * a,
          y - 0.11 + 2.06 * cos(t),
          z + 0.03,
        ];
        strut(side(k * 0.157), side((k + 1) * 0.157), 0.03, dark);
      }
    const flap = obj(
      new T.ConeGeometry(0.85, 1.65, 4),
      dark,
      x,
      y + 0.8,
      z + 1.35
    );
    flap.scale.z = 1.29;
  }
  let x = 17,
    z = -55,
    y = height(x, z);
  box(x, y + 0.86, z, 2.1, 1.15, 4.55, white, 0.18);
  box(x, y + 1.68, z + 0.34, 1.96, 0.82, 3.19, 0x2b3841, 0.12);
  box(x, y + 2.07, z + 0.36, 2.06, 0.15, 3.25, white, 0.06);
  for (const s of [-1, 1]) {
    box(x + s * 0.99, y + 1.67, z + 0.31, 0.07, 0.76, 0.15, white);
    for (const k of [-1, 1])
      axle(x + s * 1.03, y + 0.5, z + k * 1.43, 0.46, 0.29, dark).rotation.z =
        PI / 2;
  }
  x = 18;
  z = 82;
  y = height(x, z);
  axle(x, y + 2, z, 0.094, 4.8, white);
  box(x, y + 0.98, z, 0.96, 1.36, 0.65, white);
  box(x, y + 1.21, z + 0.4, 0.67, 0.37, 0.15, dark);
  box(x, y + 2.2, z, 2.53, 0.12, 1.25, 0x293e57).rotation.x = 0.36;
  for (let j = -3; j <= 3; j++)
    box(x + 0.34 * j, y + 2.27, z, 0.018, 0.014, 1.26, white).rotation.x = 0.36;
  axle(x, y + 4.28, z, 0.39, 0.45, yellow);
  axle(x, y + 4.52, z, 0.32, 0.04, dark);
  for (const s of [-1, 1])
    strut([x + 1.4 * s, y, z + 0.8], [x, y + 2.01, z], 0.04, white);
  // Compact geometry for the static structures.
  group.updateMatrixWorld();
  const geo = group.children.map(o => {
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    g.applyMatrix4(o.matrixWorld);
    const col = [];
    for (let i = 0; i < g.attributes.position.count; i++)
      col.push(...o.material.color.toArray());
    g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
    return g;
  });
  scene.add(
    new T.Mesh(
      mergeGeometries(geo),
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.76 })
    )
  );
  function scatter(geometry, instances, flat = false) {
    const mesh = new T.InstancedMesh(
        geometry,
        new T.MeshLambertMaterial({ flatShading: true }),
        instances.length
      ),
      m = new T.Object3D();
    instances.forEach(([x, y, z, w, h, l, shade, angle], i) => {
      m.position.set(x, y, z);
      m.rotation.set(flat ? 0 : rng() * 0.23, angle || 0, 0);
      m.scale.set(w, h, l);
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
      mesh.setColorAt(i, new T.Color(shade));
    });
    scene.add(mesh);
  }
  const rocks = [],
    leaves = [],
    trunks = [],
    shadows = [];
  for (let k = 0; k < 1730; k++) {
    x = rng() * 192 - 96;
    z = rng() * 283 - 141;
    const bank = Math.abs(x - channel(z));
    y = height(x, z);
    if (
      Math.hypot(x - 10, z + 56) < 11 ||
      Math.hypot(x - 18, z - 82) < 4 ||
      bank < 9
    )
      continue;
    const size = 0.15 + rng() ** 4 * 1.15;
    rocks.push([
      x,
      y - 0.41 * size,
      z,
      size,
      size * (0.75 + rng() * 0.9),
      size * 1.27,
      [0x71655f, 0x837061, 0x50473e, 0xa89683, 0x655953][k % 5],
      rng() * PI,
    ]);
    shadows.push([
      x - 0.39 * size,
      y + 0.09,
      z + 0.1 * size,
      size * 1.18,
      0.07,
      size,
      0x403932,
    ]);
    if (bank > 13 && bank < 30 && rng() < 0.21) {
      const r = 1 + rng() * 0.9;
      trunks.push([x, y + r * 0.48, z, 0.114, 1.41 * r, 0.123, 0x4e3926]);
      shadows.push([
        x - 0.77 * r,
        y + 0.06,
        z,
        r * 1.35,
        0.08,
        r * 0.99,
        0x423c31,
      ]);
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          v = r * rng();
        leaves.push([
          x + cos(a) * v,
          y + r * (1.02 + 0.38 * rng()) - 0.24 * v,
          z + sin(a) * v,
          r * 0.55,
          r * 0.31,
          r * 0.57,
          [0x62673e, 0x494f2c, 0x817944][i % 3],
          a,
        ]);
      }
    }
  }
  scatter(new T.DodecahedronGeometry(1), rocks);
  scatter(new T.IcosahedronGeometry(1), leaves);
  scatter(new T.CylinderGeometry(1, 1, 1, 7), trunks, true);
  scatter(new T.IcosahedronGeometry(1), shadows, true);
}
function terrain(scene, img) {
  const tex = new T.Texture(img);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.MirroredRepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  const land = new T.PlaneGeometry(384, 440, 216, 248);
  land.rotateX(-PI / 2);
  const { position: p, uv } = land.attributes;
  const colors = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      z = p.getZ(i) - 36,
      y = height(x, z);
    p.setXYZ(i, x, y, z);
    uv.setXY(i, 0.5 - x / 204.8, 0.5 + z / 307.2);
    const occlusion =
      1 -
      0.52 * Math.exp(-Math.pow((x - 9) / 8, 2) - Math.pow((z + 55) / 3, 2)) -
      0.43 * Math.exp(-Math.pow((x - 17) / 3, 2) - Math.pow((z - 82) / 1.8, 2));
    const lit =
      0.86 + 0.14 * sin(0.06 * z + 0.026 * x) + 0.08 * sin(0.15 * x + 0.13 * z);
    colors.push(lit * occlusion, lit * occlusion, (lit + 0.04) * occlusion);
  }
  land.computeVertexNormals();
  land.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const m = new T.MeshLambertMaterial({ map: tex, vertexColors: true });
  // Reuse the rock albedo at a smaller scale for the stones seen on approach.
  m.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `#include <map_fragment>
 vec3 detailRock = texture2D(map,vMapUv*5.3).rgb;
 vec3 grit = texture2D(map,vMapUv*13.91).rgb;
 float detail=clamp(.64+.88*detailRock.g+.54*grit.r,.65,1.45);
 diffuseColor.rgb *= detail;`
    );
  };
  scene.add(new T.Mesh(land, m));
}
export function flight3d(canvas, img) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(53, 1, 0.07, 440);
  scene.background = new T.Color(0x8390a1);
  scene.fog = new T.FogExp2(0xa0a8b4, 0.0059);
  const sun = new T.DirectionalLight(0xffe2b7, 2.55);
  sun.position.set(8, 7, 3);
  scene.add(sun, new T.HemisphereLight(0xdce7ff, 0x998477, 2.15));
  terrain(scene, img);
  decorate(scene);
  const { rig, props } = craft(scene);
  const target = new T.Vector3(),
    ray = new T.Raycaster();
  const pin = new T.Mesh(
    new T.RingGeometry(5.5, 5.74, 72),
    new T.MeshBasicMaterial({
      color: 0xffca65,
      transparent: true,
      opacity: 0.87,
      side: T.DoubleSide,
    })
  );
  pin.rotation.x = -PI / 2;
  scene.add(pin);
  const p = new T.Vector3();
  let w,
    h,
    quality = 1,
    slow = 0;
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const resolution = Math.min(
      1.55,
      devicePixelRatio,
      1720 / w,
      1120 / h,
      Math.sqrt((quality * 1850000) / (w * h))
    );
    renderer.setSize(
      Math.round(w * resolution),
      Math.round(h * resolution),
      false
    );
    camera.aspect = w / h;
    camera.fov = clamp(59 / Math.sqrt(camera.aspect), 47, 72);
    camera.updateProjectionMatrix();
  }
  function hit(u, v) {
    ray.setFromCamera({ x: u * 2 - 1, y: 1 - v * 2 }, camera);
    const r = ray.ray;
    for (let d = 1; d <= 200; d += 0.75) {
      r.at(d, p);
      if (p.y <= height(p.x, p.z)) return [p.x, p.z + 22];
    }
    r.at(190, p);
    return [p.x, p.z];
  }
  function draw(s, index, t, quiet) {
    if (s.dt > 0.068 && ++slow === 8 && quality === 1) {
      quality = 0.23;
      resize();
    }
    const [x, z] = posts[index],
      alt = height(x, z) + 1.35;
    pin.position.set(x, alt + 0.7, z);
    pin.scale.setScalar(quiet ? 1 : 1 + 0.05 * sin(t * 3));
    const dist = Math.hypot(s.x - x, s.z - z);
    const pitch = clamp(Math.atan2(s.h - alt, Math.max(dist, 17)), 0.56, 1.18);
    s.angle ??= pitch;
    s.angle += (pitch - s.angle) * (quiet ? 1 : 1 - Math.exp(-s.dt * 4));
    const bob = quiet ? 0 : 0.018 * sin(3 * t);
    rig.position.set(s.x, s.h + bob, s.z);
    rig.rotation.set(
      s.vz * 0.012 + 0.012 * (quiet ? 0 : sin(2 * t)),
      -s.vx * 0.015,
      -s.vx * 0.019,
      "YXZ"
    );
    const len = clamp(5.4 / camera.aspect, 3.24, 5.15);
    camera.position.set(
      s.x - s.vx * 0.009,
      s.h + len * sin(s.angle - 0.195),
      s.z + len * cos(s.angle - 0.195)
    );
    camera.rotation.x = -s.angle;
    for (const [blade, sign] of props)
      blade.rotation.y = sign * (quiet ? 0.48 : t * 79);
    renderer.render(scene, camera);
    target.set(x, alt, z).project(camera);
    return [target.x * 0.5 + 0.5, 0.5 - target.y * 0.5];
  }
  return { draw, resize, hit };
}
export function overhead(canvas, img) {
  const ctx = canvas.getContext("2d"),
    craft = document.getElementById("airframe");
  let w, h, scale, left, top;
  function resize() {
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
  }
  function draw(s, index, t, quiet) {
    scale = Math.max(
      w / 196,
      h / 222,
      Math.min(w, h) / (88 + (s.alt - 30) * 1.5)
    );
    left = clamp(w * 0.5 - s.x * scale, w - 102.4 * scale, 102.4 * scale);
    top = clamp(h * 0.56 - s.z * scale, h - 307 * scale, 153.6 * scale);
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(-scale, -scale);
    ctx.drawImage(img, -102.4, -153.6, 204.8, 307.2);
    ctx.scale(1, -1);
    ctx.drawImage(img, -102.4, 153.6, 204.8, 307.2);
    ctx.restore();
    const [x, z] = posts[index];
    const X = left + s.x * scale,
      Y = top + s.z * scale;
    ctx.save();
    ctx.translate(X, Y);
    ctx.rotate(s.vx * 0.03);
    ctx.shadowColor = "rgba(15,18,21,.55)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 8;
    const r = clamp(Math.min(w, h) * 0.16, 78, 164);
    if (craft.naturalWidth)
      ctx.drawImage(craft, -r / 2, -r * 0.39, r, r * 0.78);
    ctx.restore();
    return [(left + x * scale) / w, (top + z * scale) / h];
  }
  return {
    draw,
    resize,
    hit: (u, v) => [(u * w - left) / scale, (v * h - top) / scale],
  };
}
export const safeHeight = (x, z, alt) =>
  Math.max(alt + 0.062 * z, height(x, z) + 11);
