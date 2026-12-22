import * as T from "three";
import {
  bank,
  portZ,
  V,
  Y,
  PI,
  TAU,
  min,
  max,
  sqrt,
  abs,
  sin,
  cos,
  mix,
  clamp,
  group,
  mesh,
  rod,
  blob,
  box,
  tube,
  texture,
  shadow,
} from "./world.js";
let seed = 7941;
const R = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  rr = (a, b) => mix(a, b, R()),
  C = (c) => new T.Color(c);
const tide = { value: 0 };
const skyDir = new T.Vector3(-0.57, 0.45, -1).normalize();
function surface(points, indices, colors, uv) {
  let g = new T.BufferGeometry();
  for (let [name, a, size] of [
    ["position", points, 3],
    ["color", colors, 3],
    ["uv", uv, 2],
  ])
    if (a) g.setAttribute(name, new T.Float32BufferAttribute(a, size));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
// Axial ridges and tapered sections along each branch, shared in one bank mesh.
function timber() {
  const ps = [],
    cols = [],
    ix = [],
    tex = [];
  function branch(path, start, end, n = 6, steps = 6, tint = 0xb69773) {
    let curve = new T.CatmullRomCurve3(path),
      basis = curve.computeFrenetFrames(steps, false);
    const col = C(tint).multiplyScalar(rr(0.69, 1.14)),
      base = ps.length / 3,
      phi = rr(0, TAU);
    for (let k = 0; k <= steps; k++) {
      let u = k / steps,
        p = curve.getPointAt(u),
        rad = mix(start, end, u ** 0.77) * (1 + 0.085 * sin(phi + u * 9));
      for (let j = 0; j < n; j++) {
        let a = (j * TAU) / n + 0.23 * sin(phi + u * 3.7),
          rid = sin(a * 4 + phi + u * 2),
          r = rad * (1 + 0.11 * rid);
        const v = p
          .clone()
          .addScaledVector(basis.normals[k], r * cos(a))
          .addScaledVector(basis.binormals[k], r * sin(a));
        ps.push(v.x, v.y, v.z);
        let c = col
          .clone()
          .multiplyScalar(
            (0.83 + rid * 0.17) * (0.34 + 0.66 * clamp(p.y * 1.65, 0, 1)),
          );
        if (p.y < 0.13) c.lerp(C(0x332619), 0.5);
        cols.push(c.r, c.g, c.b);
        tex.push(j / n, k * 0.18 + phi);
        let l = base + k * n + j,
          b = base + k * n + ((j + 1) % n);
        if (k) ix.push(l - n, b - n, l, l, b - n, b);
      }
    }
  }
  function done(scene) {
    let map = texture(256, 512, (g, w, h) => {
      g.fillStyle = "#ddd6cf";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1700; i++) {
        let x = R() * w,
          y = R() * h,
          r = R() * 64;
        g.strokeStyle = R() > 0.53 ? "#4a383134" : "#fff4df68";
        g.lineWidth = 0.3 + R() * 2;
        g.beginPath();
        g.moveTo(x, y);
        g.bezierCurveTo(x + 5, y + 0.3 * r, x - 7, y + 0.5 * r, x + 3, y + r);
        g.stroke();
      }
    });
    map.wrapS = map.wrapT = T.RepeatWrapping;
    let o = mesh(
      scene,
      surface(ps, ix, cols, tex),
      new T.MeshLambertMaterial({
        map,
        vertexColors: true,
        side: T.DoubleSide,
      }),
    );
    o.castShadow = o.receiveShadow = true;
    clearView(scene, o.material);
  }
  return { branch, done };
}
function foliage(scene, img, light) {
  const tex = new T.Texture(img);
  tex.colorSpace = T.SRGBColorSpace;
  tex.needsUpdate = true;
  tex.anisotropy = 2;
  const mat = new T.MeshBasicMaterial({
    map: tex,
    side: T.DoubleSide,
    vertexColors: true,
    alphaTest: 0.41,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.tide = tide;
    s.vertexShader =
      "uniform float tide;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 transformed.x+=.013*sin(tide*1.45+position.z*.61+position.x*.39)*smoothstep(.65,2.15,position.y);
 transformed.z+=.008*sin(tide*1.2+position.x*.91+position.z*.55);`,
      );
  };
  const pts = [],
    ix = [],
    uv = [],
    colors = [];
  // Bent foliage fans attach to individual twigs around the crown.
  function fan(root, heading, pitch, sz, id, bri) {
    let d = V(cos(heading), 0, sin(heading)),
      side = V(-d.z, 0, d.x),
      base = pts.length / 3;
    let len = sz * rr(0.78, 1.04),
      rise = len * cos(pitch),
      reach = len * sin(pitch),
      roll = rr(-0.26, 0.26),
      offset = [0, 0.5][id % 2],
      v0 = id < 2 ? 0.5 : 0;
    const r = light ? 1 : 2;
    for (let k = 0; k <= r; k++)
      for (let j = 0; j <= 2; j++) {
        let f = k / r,
          x = j - 1;
        let v = root
          .clone()
          .addScaledVector(side, x * sz * 0.54)
          .addScaledVector(
            d,
            reach * f + 0.19 * sz * (1 - x * x) + 0.1 * sz * sin(f * PI),
          );
        v.y += rise * f + (roll * x - 0.11 * x * x) * sz;
        pts.push(v.x, v.y, v.z);
        let val = bri * (0.29 + 1.16 * f) * (1 - 0.12 * x * x);
        colors.push(val * 1.05, val * 0.96, val * 0.93);
        uv.push(offset + 0.006 + j * 0.244, v0 + 0.009 + f * 0.48);
        let i = base + 3 * k + j;
        if (k && j) ix.push(i - 4, i - 3, i, i - 4, i, i - 1);
      }
  }
  // Curved silver blades around the lower fringe of the canopy.
  function shoot(root, d, sz) {
    let tip = root.clone().addScaledVector(d, sz);
    tip.y += 0.22 * sz;
    for (let i = 0; i < 9; i++) {
      let t = i * 0.11,
        p = root.clone().lerp(tip, t),
        a = i * 2.42;
      let side = V(-d.z, 0, d.x),
        f = d
          .clone()
          .multiplyScalar(0.41)
          .addScaledVector(side, 0.84 * sin(a));
      f.y = 0.54 + 0.72 * cos(a);
      f.normalize().multiplyScalar(rr(0.12, 0.21));
      side = V(-f.z, 0.01, f.x).normalize().multiplyScalar(0.038);
      let col = C(
        [0x8fa657, 0x456639, 0x6b813f, 0xb4b266][i % 4],
      ).multiplyScalar(0.46 + t);
      blade(p, side, f, col);
    }
  }
  const leaves = [],
    ii = [],
    cc = [];
  function blade(p, s, d, c) {
    let j = leaves.length / 3;
    for (let [t, w, h, f] of [
      [0, 0, 0, 0.63],
      [0.48, -1, 0, 0.78],
      [0.58, 0, 0.017, 1.32],
      [0.48, 1, 0, 1],
      [1, 0, -0.008, 1.27],
    ]) {
      let q = p.clone().addScaledVector(s, w).addScaledVector(d, t);
      leaves.push(q.x, q.y + h, q.z);
      cc.push(c.r * f, c.g * f, c.b * f);
    }
    ii.push(
      j,
      j + 1,
      j + 2,
      j,
      j + 2,
      j + 3,
      j + 1,
      j + 4,
      j + 2,
      j + 2,
      j + 4,
      j + 3,
    );
  }
  function done() {
    const crown = mesh(scene, surface(pts, ix, colors, uv), mat);
    crown.castShadow = true;
    const leaf = mesh(
      scene,
      surface(leaves, ii, cc),
      new T.MeshStandardMaterial({
        side: T.DoubleSide,
        vertexColors: true,
        roughness: 0.5,
      }),
    );
    leaf.receiveShadow = true;
    clearView(scene, mat);
    clearView(scene, leaf.material);
  }
  return { fan, shoot, done };
}
export function grove(scene, img, light) {
  const wood = timber(),
    { branch } = wood,
    leaves = foliage(scene, img, light);
  const shadeCtx = texture(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
  });
  shadeCtx.colorSpace = T.NoColorSpace;
  const ctx = shadeCtx.image.getContext("2d");
  function shade(x, z, r, k = 0.48) {
    ctx.save();
    ctx.translate((x + 32) * 16, (z + 48) * 16);
    ctx.scale(r * 16, r * 16);
    let grad = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 1);
    grad.addColorStop(0, "rgba(0,0,0," + k + ")");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function tree(x, z, h, near, sign) {
    let p = V(x, -0.06, z),
      v = V(-sign * rr(0.12, 0.31), 0, rr(-0.18, 0.18)).multiplyScalar(h),
      k = p.clone().addScaledVector(v, 0.45);
    k.y = h * 0.24;
    let a = k.clone().add(V(rr(-0.18, 0.18), h * 0.1, rr(-0.21, 0.21))),
      fork = a.clone().addScaledVector(v, 0.6);
    fork.y = h * 0.48;
    branch([p, k, a, fork], h * 0.09, h * 0.041, near ? 10 : 5, near ? 9 : 4);
    shade(x, z, h * 0.92, 0.74);
    if (near) {
      for (let j = 0; j < 7; j++) {
        let th = (j * TAU) / 7 + rr(-0.19, 0.19),
          d = V(cos(th), 0, sin(th)),
          reach = h * rr(0.18, 0.44),
          e = p.clone().addScaledVector(d, reach);
        let u = k.clone().addScaledVector(d, reach * 0.38);
        u.y *= rr(0.57, 1.04);
        let b = e.clone().addScaledVector(d, -reach * 0.13);
        b.y = rr(0.14, 0.45);
        branch([k, u, b, e], h * rr(0.025, 0.054), 0.025, 6, 6, 0xa48566);
        shade(e.x, e.z, 0.42, 0.78);
        if (j % 2 === 0)
          branch(
            [u, b.clone().add(V(0.24, 0, 0)), e.clone().add(V(0.28, 0, 0.29))],
            0.061,
            0.012,
            5,
            5,
          );
      }
    }
    let limbs = near ? 6 : 4;
    for (let j = 0; j < limbs; j++) {
      let th = j * 2.4 + z,
        d = V(cos(th), 0, sin(th));
      let b = fork.clone().addScaledVector(d, h * rr(0.12, 0.31));
      b.y += h * rr(-0.06, 0.16);
      let c = b.clone().addScaledVector(d, h * rr(0.12, 0.32));
      c.y = h * rr(0.58, 0.9);
      let mid = b.clone().lerp(c, 0.51);
      mid.y += rr(-0.13, 0.19);
      mid.x += rr(-0.12, 0.16);
      branch(
        [j % 2 ? k : fork, b, mid, c],
        h * 0.039,
        0.018,
        near ? 7 : 4,
        near ? 6 : 3,
      );
      let n = near ? 6 : 3;
      for (let q = 0; q < n; q++) {
        let heading = q * 2.4 + th,
          dir = V(cos(heading), 0, sin(heading)),
          twig = c.clone().addScaledVector(dir, h * rr(0.05, 0.21));
        twig.y += h * rr(-0.08, 0.14);
        if (near && q % 2 === 0) branch([mid, c, twig], 0.024, 0.007, 4, 3);
        let id = q === 0 ? 3 : Math.floor(R() * 3),
          pitch = q === 0 ? 0.14 : rr(0.41, 1.24);
        let brightness =
          (q === 0 ? 1.13 : rr(0.62, 1.08)) * (0.88 + 0.32 * dir.dot(skyDir));
        leaves.fan(
          twig,
          heading,
          pitch,
          h * rr(0.5, 0.78) * (near ? 1 : 1.37),
          id,
          brightness,
        );
        if (near && q === 2 && dir.x * sign < 0.38)
          leaves.shoot(twig, dir, 0.54);
      }
      shade(c.x + 0.6 * h, c.z + 1.26 * h, h * 0.75, 0.33);
    }
  }
  // Near shore, recessed clusters and a low fringe at the ends of the channel.
  for (let s of [-1, 1]) {
    for (let z = -44; z < 14; z += rr(2.1, 3.45)) {
      if (
        (s === 1 && abs(z - portZ) < 3.2) ||
        (s === -1 && abs(z + 5.6) < 4) ||
        (s === 1 && abs(z + 1) < 1.85)
      )
        continue;
      tree(bank(z, s) + s * rr(0.4, 1.6), z, rr(1.55, 3.15), true, s);
    }
    for (let z = -50; z < 24; z += rr(3.5, 5.25))
      tree(bank(z, s) + s * rr(4.4, 6), z, rr(3.1, 4.6), false, s);
    for (let z = -40; z < 13; z += 0.45) {
      if (
        (s === 1 && abs(z - portZ) < 2.25) ||
        (s === -1 && abs(z + 5.6) < 3.5)
      )
        continue;
      const x = bank(z, s),
        count = (light ? 7 : 11) + 4 * sin(z * 3);
      for (let i = 0; i < count; i++) {
        let dz = z + rr(-0.2, 0.2),
          dx = x + s * rr(-0.69, 0.49),
          h = rr(0.08, 0.43) * (0.83 + 0.22 * cos(z * 1.8)),
          r = rr(0.012, 0.032);
        let p = V(dx, -0.05, dz),
          tip = V(dx + rr(-0.04, 0.04), h, dz + rr(-0.03, 0.03));
        branch([p, p.clone().lerp(tip, 0.69), tip], r, 0.005, 4, 2, 0x93745a);
        shade(dx, dz, 0.123, 0.68);
        if (R() < 0.024)
          leaves.shoot(tip, V(rr(-0.18, 0.18), 0.56, 0.21), 0.28);
      }
    }
  }
  tree(bank(-1.4, 1) + 0.36, -1.4, 2.84, true, 1);
  tree(bank(-3.8, 1) + 0.38, -3.8, 2.52, true, 1);
  for (let z of [-41.5, 12.6])
    for (let x = -16; x <= 16; x += 2.6)
      tree(x, z + rr(-0.85, 0.85), rr(2.25, 3.36), false, x < 0 ? -1 : 1);

  for (let z of [-42.65, 14.4])
    for (let i = -5; i <= 5; i++)
      for (let j = 0; j < 8; j++) {
        let p = V(3 * i + rr(-1.3, 1.3), rr(0.04, 0.44), z + rr(-0.5, 0.6));
        leaves.fan(
          p,
          rr(0, TAU),
          rr(0.11, 0.64),
          rr(1.6, 3.7),
          j % 3,
          rr(0.53, 1.08),
        );
      }
  for (let z of [-44.6, 16.2])
    for (let x = -16; x < 16; x += 2.75)
      tree(x, z + rr(-1, 1), rr(2.9, 4.7), false, x < 0 ? -1 : 1);
  for (let s of [-1, 1]) {
    for (let z = -46; z < 19; z += 3.8) {
      let pos = V(bank(z, s) + s * 9, 0.35, z);
      for (let j = 0; j < 8; j++)
        leaves.fan(
          pos.clone().add(V(rr(-1, 1), 0, rr(-2, 2))),
          s * 1.5 + j,
          rr(0.14, 0.61),
          rr(2.9, 4.6),
          j % 3,
          0.73,
        );
    }
  }
  wood.done(scene);
  leaves.done();
  scene.userData.shade = shadeCtx;
  return (t) => {
    tide.value = t;
  };
}
// Thin nearby branches only inside the sightline to the tracked subject.
// Reflections and the sun shadow pass keep an uninterrupted canopy.
function clearView(scene, material) {
  const wind = material.onBeforeCompile;
  const focus = (scene.userData.focusDistance ??= { value: 0 });
  material.onBeforeCompile = function (s, renderer) {
    wind.call(this, s, renderer);
    s.uniforms.focusDistance = focus;
    s.vertexShader =
      "varying vec3 optical;\n" +
      s.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
   optical=vec3(gl_Position.xy,-mvPosition.z);`,
      );
    s.fragmentShader =
      "uniform float focusDistance; varying vec3 optical;\n" +
      s.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
   if(cameraPosition.y>.01&&optical.z<focusDistance){
     float r=length(optical.xy/optical.z);
     float dissolve=smoothstep(0.,.46,focusDistance-optical.z)*(1.-smoothstep(.78,1.36,r));
     if(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<dissolve)discard;
   }`,
      );
  };
  material.customProgramCacheKey = () => wind.toString() + "sightline";
}
