import * as T from "three";
import {
  V,
  box,
  blob,
  rod,
  min,
  max,
  TAU,
  sin,
  cos,
  group,
  tube,
  mesh,
  texture,
  bank,
  bake,
  shadow,
  PI,
} from "./world.js";
let seed = 2918;
const rr = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
export function beach(scene, g) {
  const map = texture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#ece4d3";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 52000; i++) {
      const a = i < 300 ? 24 : i < 3400 ? 5 : 1.6;
      let b = rr() > 0.5;
      ctx.fillStyle = b
        ? i < 300
          ? "#ffefb516"
          : "#ffffff45"
        : i < 300
          ? "#68442e09"
          : "#421e081e";
      ctx.beginPath();
      ctx.ellipse(
        rr() * 512,
        rr() * 512,
        a * rr(),
        a * 0.6 * rr(),
        rr() * TAU,
        0,
        TAU,
      );
      ctx.fill();
    }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  const sand = new T.MeshLambertMaterial({
    map,
    side: T.DoubleSide,
    vertexColors: true,
  });
  sand.onBeforeCompile = (s) => {
    s.uniforms.occlusion = { value: scene.userData.shade };
    s.vertexShader =
      "varying vec2 shoreUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nshoreUV=vec2((position.x+32.)/64.,1.-(position.z+48.)/64.);",
      );
    s.fragmentShader =
      "varying vec2 shoreUV;uniform sampler2D occlusion;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 float dapple=texture2D(occlusion,shoreUV).r;
 outgoingLight*=mix(vec3(.39,.48,.55),vec3(1.43,1.33,1.31),dapple);
 #include <opaque_fragment>`,
      );
  };

  for (const s of [-1, 1]) {
    let ps = [],
      c = [],
      ix = [],
      uv = [];
    const path = [
      [-1, -0.34, 0x805e3e],
      [-0.21, -0.052, 0x967456],
      [0.04, 0.019, 0xbd9568],
      [0.29, 0.072, 0xe3c28e],
      [0.71, 0.135, 0xf7db9e],
      [1.5, 0.202, 0xe4bf8b],
      [2.6, 0.38, 0xc59861],
      [5, 0.56, 0xb78b56],
      [10, 0.75, 0x887840],
      [23, 0.85, 0x717541],
    ];
    for (let k = 0; k <= 300; k++) {
      let z = k * 0.215 - 48,
        x = bank(z, s),
        n = path.length;
      path.forEach(([dr, y, col], j) => {
        let a =
          x +
          s * (dr + 0.07 * sin(z * 3.16) + 0.08 * sin(z * 1.63) + 0.033 * rr());
        let h =
          y + (0.02 * rr() + 0.014 * sin(5 * a - 8 * z)) * (j < 2 ? 0.2 : 1);
        ps.push(a, h, z);
        uv.push(a * 0.65, z * 0.68);
        const wt =
          (0.9 + 0.13 * rr() + 0.06 * sin(3.13 * z + j)) *
          (s < 0 && Math.abs(z + 5) < 3 ? 1.38 : 1);
        c.push(...new T.Color(col).multiplyScalar(wt).toArray());
        let i = ps.length / 3 - 1;
        if (k && j) {
          if (s === 1) ix.push(i - n - 1, i - 1, i, i - n - 1, i, i - n);
          else ix.push(i - n - 1, i, i - 1, i - n - 1, i - n, i);
        }
      });
      if ((s > 0 && Math.abs(z + 24) < 2) || rr() < 0.24) continue;
      for (let j = 0; j < 1; j++) {
        let r = rr() ** 4 * 0.069 + 0.007,
          off = rr() ** 2 * 0.9,
          a = x + s * off,
          b = z + 0.2 * rr(),
          h = off * 0.19 + 0.012;
        blob(
          g,
          [0xb49068, 0x705139, 0xd3ab72, 0xe9cf9c][k % 4],
          a,
          h,
          b,
          r * 1.5,
          r * 0.71,
          r,
          0.5,
        ).rotation.y = rr() * TAU;
      }
    }
    let geo = new T.BufferGeometry();
    for (let [name, arr, size] of [
      ["position", ps, 3],
      ["color", c, 3],
      ["uv", uv, 2],
    ])
      geo.setAttribute(name, new T.Float32BufferAttribute(arr, size));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    let land = mesh(scene, geo, sand);
    land.receiveShadow = true;
  }
  // Low shoals and seedlings close the distant reaches without blocking navigation.
  for (let z of [-43.4, 14.4]) {
    for (let j = -5; j < 6; j++) {
      let x = j * 2.65 + rr();
      blob(
        g,
        0xb5945d,
        x,
        -0.34,
        z + rr() * 0.7,
        3.5,
        0.69 + rr() * 0.43,
        4.09,
      );
      for (let k = 0; k < 4; k++) {
        let l = blob(
          g,
          k % 2 ? 0x98784e : 0x84613a,
          x + rr() * 2,
          0.28,
          z + rr(),
          0.56,
          rr() * 0.18 + 0.33,
          0.68,
        );
        l.receiveShadow = true;
      }
    }
  }
  // A series of tall reed-like breathing roots at the water's edge
  for (let s of [-1, 1])
    for (let j = 0; j < 9; j++) {
      let z = -37 + j * 5 + 1.8 * rr();
      if ((s < 0 && Math.abs(z + 5) < 4) || (s > 0 && Math.abs(z + 24) < 3))
        continue;
      let x = bank(z, s) - s * 0.25;
      for (let k = 0; k < 32; k++) {
        let d = z + (rr() - 0.5) * 1.35,
          b = bank(d, s) - s * (0.18 + rr() * 0.68),
          y = 0.05 + rr() * 0.45;
        rod(
          g,
          k % 2 ? 0x795537 : 0x483324,
          V(b, -0.11, d),
          V(b + 0.12 * (rr() - 0.5), y, d),
          0.014 + rr() * 0.026,
          0.008,
          5,
        );
      }
    }
  // Bark-coloured, rounded driftwood with a fine sand contact line
  for (let j = 0; j < 5; j++) {
    let z = -30 + rr() * 28,
      s = j % 2 ? -1 : 1,
      x = bank(z, s) + s * 0.28;
    let a = V(x, 0.093, z),
      d = V(x + s * 0.35, 0.148, z + 0.62);
    rod(g, 0x856144, a, d, 0.049, 0.031);
    rod(
      g,
      0x6f5235,
      a.clone().lerp(d, 0.46),
      V(x + s * 0.19, 0.178, z + 0.55),
      0.018,
      0.007,
    );
  }
}
export function egret(scene, where, side, scale = 1) {
  let x = bank(where, side) - side * 0.67;
  let bird = group(scene, x, 0, where);
  bird.scale.setScalar(scale);
  (scene.userData.herons ??= []).push({ bird, side, scale });
  bird.rotation.y = side < 0 ? -1.9 : 1.14;
  const white = 0xfff9e9,
    shadowwhite = 0xdee2df;
  for (let s of [-1, 1]) {
    let ankle = V(0.049 * s, 0.15, s * 0.086),
      knee = V(0.044 * s, 0.304, 0.027 + s * 0.06);
    rod(
      bird,
      0x49412f,
      ankle,
      V(0.052 * s, -0.03, s * 0.1 - 0.034),
      0.012,
      0.009,
    );
    rod(bird, 0x352f27, knee, ankle, 0.018, 0.012);
    rod(bird, 0xb5ad8b, knee, V(0.042 * s, 0.427, 0.013), 0.028, 0.017);
  }
  let torso = group(bird, 0, 0.47, 0);
  blob(torso, white, 0, 0, 0, 0.116, 0.125, 0.26, 2).rotation.x = 0.12;
  for (let s of [-1, 1]) {
    blob(
      torso,
      shadowwhite,
      s * 0.085,
      0.015,
      0.03,
      0.055,
      0.095,
      0.236,
      2,
    ).rotation.x = 0.18;
    for (let i = 0; i < 6; i++)
      blob(
        torso,
        white,
        s * (0.115 - 0.005 * i),
        0.052 - 0.017 * i,
        0.144,
        0.022,
        0.036,
        0.138 + 0.01 * i,
        1,
      ).rotation.x = 0.19;
  }
  let neck = group(torso, 0, 0, -0.16);
  tube(
    neck,
    white,
    [
      [0, 0.013, 0],
      [0, 0.106, -0.096],
      [0, 0.233, -0.095],
      [0, 0.383, 0.007],
      [0, 0.474, -0.028],
    ],
    0.047,
  );
  blob(neck, white, 0, 0.072, -0.042, 0.077, 0.139, 0.08, 2).rotation.x = -0.58;
  const head = group(neck, 0, 0.467, -0.052);
  blob(head, white, 0, 0, 0, 0.06, 0.065, 0.105, 2);
  rod(
    head,
    0xe59d3e,
    V(0, -0.01, -0.072),
    V(0, -0.043, -0.309),
    0.029,
    0.001,
    10,
  );
  rod(head, 0x533829, V(0, -0.006, -0.079), V(0, -0.043, -0.309), 0.013, 0.001);
  for (let s of [-1, 1]) {
    blob(head, 0xeeb946, s * 0.046, 0.012, -0.048, 0.014, 0.016, 0.014);
    blob(head, 0x100d09, s * 0.057, 0.012, -0.051, 0.006, 0.009, 0.009);
  }
  for (let s of [-1, 1]) {
    blob(head, 0xfffbef, s * 0.061, 0.015, -0.055, 0.0026, 0.0028, 0.0029);
    rod(
      head,
      0xdfd7b9,
      V(s * 0.031, 0.043, 0.03),
      V(s * 0.041, 0.035, 0.186),
      0.012,
      0.001,
    );
    rod(
      head,
      0xf4f2e1,
      V(s * 0.038, 0.037, 0.055),
      V(s * 0.056, 0.018, 0.165),
      0.011,
      0.001,
    );
    for (let n = 0; n < 6; n++) {
      const y = 0.104 - n * 0.022;
      const plume = blob(
        torso,
        n % 2 ? 0xf2edde : 0xf4f2e1,
        s * (0.094 + 0.017 * sin(n * 0.62)),
        y + 0.011,
        0.084 + n * 0.021,
        0.047,
        0.028,
        0.172,
        2,
      );
      plume.rotation.x = 0.27 - 0.022 * n;
    }
  }
  shadow(scene, x, where, 0.49, 0.82, 0.35);
  return (time, p) => {
    const shift = time * 0.86 + where,
      near = p.distanceTo(bird.position) < 3.7;
    let dip = (near ? 0.41 : 1) * Math.pow(max(0, sin(shift * 1.14)), 10);
    neck.rotation.x = -0.05 - 0.64 * dip + 0.024 * sin(shift * 2);
    head.rotation.x = 0.18 - 0.33 * dip;
    head.rotation.y = 0.32 * sin(shift * 1.2) + (near ? 0.43 : 0);
    torso.rotation.x = 0.05 * sin(shift * 1.1) - 0.26 * dip;
  };
}
