import * as T from "three";
import {
  group,
  mesh,
  blob,
  V,
  PI,
  TAU,
  sin,
  cos,
  sqrt,
  exp,
  clamp,
  mix,
  abs,
  tube,
  box,
  rod,
  mat,
} from "./world.js";
export function finish(color, rim = 0.16, rough = 0.72, fiber = 0.0) {
  let m = new T.MeshStandardMaterial({ color, roughness: rough });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.5);
 vec3 ray=normalize(mat3(viewMatrix)*vec3(-.57,.45,-1.));
 float rimlight=smoothstep(-.2,.74,dot(ray,normal));
 outgoingLight += vec3(1.,.69,.36)*edge*rimlight*${rim.toFixed(3)};
 outgoingLight += diffuseColor.rgb*vec3(.12,.18,.23)*max(0.,normal.y+.35);
 outgoingLight *= 1.+${fiber.toFixed(3)}*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 #include <opaque_fragment>`,
    );
  };
  m.customProgramCacheKey = () => [rim, fiber].join("x");
  return m;
}
function grid(m, n, point) {
  let a = [],
    i = [],
    c = [],
    uv = [];
  for (let y = 0; y <= n; y++)
    for (let x = 0; x <= m; x++) {
      let { p, col, tex } = point(x / m, y / n);
      a.push(p.x, p.y, p.z);
      if (tex) uv.push(...tex);
      if (col) c.push(col.r, col.g, col.b);
      let k = x + y * (m + 1);
      if (x * y) i.push(k - m - 2, k - 1, k, k, k - m - 1, k - m - 2);
    }
  let geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(a, 3));
  if (uv.length) geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  if (c.length) geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  geo.setIndex(i);
  geo.computeVertexNormals();
  return geo;
}
function shape(p, color, sections, fn) {
  let m = typeof color === "number" ? mat(color) : color;
  m.side = T.DoubleSide;
  return mesh(p, grid(...sections, fn), m);
}
function gauss(x, y) {
  return exp(-x * x - y * y);
}
export function cuff(parent, sleeve, lower, skin) {
  // Along the bone, -Y is proximal and +Y is the grip.
  let g = grid(22, 28, (u, v) => {
    let a = u * TAU;
    let r = lower
      ? 1.0 - 0.365 * v + 0.08 * sin(v * 5)
      : 1.0 - 0.28 * v + 0.046 * sin(v * 7);
    let wrinkles = lower
      ? exp(-v * 4) + 0.72 * exp(-(1 - v) * 8)
      : exp(-(1 - v) * 4) + 0.38 * exp(-v * 7);
    r *=
      1 +
      wrinkles * (0.098 * sin(39 * v + 2 * a) + 0.051 * cos(56 * v - 3 * a));
    return {
      p: V(sin(a) * r, (lower && skin ? 0.852 : 1) * v - 0.5, -cos(a) * r),
    };
  });
  parent.geometry = g;
  parent.material = sleeve;
  parent.material.side = T.DoubleSide;
  if (lower && skin) {
    mesh(
      parent,
      new T.CylinderGeometry(0.59, 0.536, 0.18, 24),
      skin,
      0,
      0.415,
      0,
    );
  }
  if (lower)
    for (let [y, r, c] of [
      [0.435, 0.695, 0x7c9386],
      [0.457, 0.7, 0xa6baa7],
      [0.481, 0.693, 0x7c9386],
    ]) {
      let cuff = mesh(
        parent,
        new T.CylinderGeometry(r, r, 0.023, 20),
        c,
        0,
        y - (skin ? 0.148 : 0),
        0,
      );
    }
}

// Catmull interpolation across the cross sections of the character.
export function spline(rows, t) {
  let i = 0;
  while (i < rows.length - 2 && t > rows[i + 1][0]) i++;
  const l = rows[Math.max(i - 1, 0)],
    a = rows[i],
    b = rows[i + 1],
    r = rows[Math.min(i + 2, rows.length - 1)];
  const h = b[0] - a[0],
    s = clamp((t - a[0]) / h, 0, 1);
  return a.slice(1).map((q, j) => {
    let k = j + 1;
    return (
      mix(q, b[k], s * s * (3 - 2 * s)) +
      s *
        (1 - s) *
        h *
        (((1 - s) * (b[k] - l[k])) / (b[0] - l[0]) -
          (s * (r[k] - q)) / (r[0] - a[0]))
    );
  });
}
// Dimensions are in metres, with the head origin under the chin. The vertical
// landmarks go from the hairline to the chin. Depth follows the profile view.
const SX = 0.000258,
  SY = 0.000231,
  SZ = 0.001665;
const sections = [
  [179, 0, 65, 0],
  [191, 60, 65, 2],
  [220, 114, 66, 5],
  [268, 169, 67, 9],
  [320, 212, 68.2, 14],
  [374, 242, 68.6, 21],
  [425, 257, 67.9, 25],
  [493, 266, 66.4, 29],
  [567, 271, 67, 31],
  [623, 267, 67.25, 30],
  [685, 254, 67.7, 27],
  [742, 229, 68.4, 24],
  [782, 201, 66.7, 19],
  [819, 165, 66, 14],
  [856, 117, 65, 9],
  [888, 61, 62.4, 3],
  [905, 0, 57.6, 0],
];
function feature(x, y, dims = spline(sections, y)) {
  const [r, z, bend] = dims,
    ax = abs(x),
    g = (cx, cy, w, h) => gauss((ax - cx) / w, (y - cy) / h);
  const xn = clamp(ax / Math.max(r, 0.1), 0, 1);
  const depth =
    z -
    (0.9 * bend * (1 - sqrt(1 - 0.839 * xn * xn))) / 0.599 +
    2.85 * g(178, 584, 88, 85) -
    2.85 * g(145, 458, 91, 46) +
    2.45 * g(139, 493, 72, 44) +
    1.05 * g(135, 384, 99, 32) +
    4.15 * g(0, 548, 41, 103) +
    7.95 * g(0, 627, 51, 45) +
    2.55 * g(47, 651, 21, 25) -
    1.28 * g(31, 669, 14, 10) +
    1.85 * g(0, 736, 103, 65) +
    1.2 * g(24, 731, 54, 15) +
    1.55 * g(0, 756, 82, 17) -
    1.25 * g(119, 718, 20, 19) +
    1.8 * g(0, 844, 80, 38);
  return V(x * SX, (905 - y) * SY, -depth * SZ);
}
export function clothMat(color, rim = 0.085, fiber = 0.042, ambient = 0.34) {
  const m = finish(color, rim, 0.8, fiber),
    old = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    old(s);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
  outgoingLight=mix(outgoingLight,diffuseColor.rgb,${ambient.toFixed(3)});
  #include <opaque_fragment>`,
    );
  };
  m.customProgramCacheKey = () => ["textile", rim, fiber, ambient].join(":");
  return m;
}
export function portrait(root) {
  const head = group(root, 0, 0.476, -0.017);
  head.name = "Noura • head";
  const skin = clothMat(0xffffff, 0.021, 0, 0.7);
  if (typeof document !== "undefined") {
    let map = new T.Texture(document.querySelector("#noura"));
    map.colorSpace = T.SRGBColorSpace;
    map.needsUpdate = true;
    map.anisotropy = 4;
    skin.map = map;
  }
  // Conformal facial UVs. Eyes are tucked under the brow ridge.
  const uv = (x, y) => [(626 - x) / 1254, 1 - y / 1254];
  const face = shape(head, skin, [108, 108], (u, v) => {
    const y = 542 - 363 * cos(PI * v),
      dims = spline(sections, y);
    const x = (sin((u - 0.5) * 2.36) / sin(1.18)) * dims[0];
    return { p: feature(x, y, dims), tex: uv(x, y) };
  });
  face.name = "Noura • face";
  // Moving lids follow the curvature of the sockets and meet along the lash line.
  const lids = [],
    lashes = [];
  for (const side of [-1, 1]) {
    for (const upper of [true, false]) {
      const lid = shape(head, skin, [30, 8], (u, v) => {
        const k = 2 * u - 1,
          x = side * (145 + 96 * k);
        return {
          p: feature(x, 490),
          tex: uv(x, upper ? 414 + 12 * v : 563 - 13 * v),
        };
      });
      lid.frustumCulled = false;
      lid.visible = false;
      const a = lid.geometry.attributes.position,
        ends = [];
      for (let j = 0; j <= 8; j++)
        for (let l = 0; l <= 30; l++) {
          const u = l / 30,
            k = 2 * u - 1,
            x = side * (145 + 96 * k),
            v = j / 8;
          const start = upper ? 416 + 50 * k * k : 556 - 8 * k * k;
          const edge = upper ? 433 + 46 * k * k - 10 * k : 545 - 8 * k * k;
          const closed = 524 - 16 * k * k - 8 * k + (upper ? 3 : -3);
          const p = feature(x, mix(start, edge, v)),
            q = feature(x, mix(start, closed, v));
          p.z -= 0.00065;
          q.z -= 0.0011;
          ends.push([p, q]);
        }
      lids.push({ lid, a, ends });
      if (upper) {
        const lash = shape(
          head,
          clothMat(0x301914, 0.01, 0.015, 0.85),
          [34, 3],
          (u, v) => ({ p: V() }),
        );
        lash.frustumCulled = false;
        lash.visible = false;
        const ends = [];
        for (let j = 0; j < 4; j++)
          for (let l = 0; l <= 34; l++) {
            const u = l / 34,
              k = 2 * u - 1,
              x = side * (149 + 86 * k);
            const line = (j / 3 - 0.5) * 13 * sin(PI * u) ** 0.52;
            let p = feature(x, 437 + 45 * k * k - 8 * k + line);
            let q = feature(x, 521 - 23 * k * k - 9 * k + line);
            p.z -= 0.00195;
            q.z -= 0.00227;
            ends.push([p, q]);
          }
        lashes.push({ lid: lash, a: lash.geometry.attributes.position, ends });
      }
    }
  }
  const fabric = clothMat(0x114b51, 0.083, 0.095, 0.23);
  fabric.vertexColors = true;
  // Radial loops run from the curved opening around the brow and temples,
  // through the ridge of the binding to the pleats behind the ears and nape.
  function cross(a, v) {
    let ca = cos(a),
      sa = sin(a),
      y = 542 - 363 * ca,
      side = sa < 0 ? -1 : 1;
    let p = feature(side * spline(sections, y)[0], y);
    let crown = (1 + ca) * 0.5,
      pleat = sin(a * 7 - 5 * v + 0.4) + 0.44 * cos(a * 12 + v * 4);
    let d = clamp((0.88 - ca) * 0.55, 0.02, 1);
    let fold = pleat * d * clamp((1 - v) * 3.3, 0, 1);
    const rows = [
      [0, p.x * 0.962, p.y, -p.z - 0.002, 0.34],
      [0.025, p.x + 0.003 * sa, p.y + 0.003 * ca, -p.z + 0.002, 0.68],
      [0.054, p.x + 0.007 * sa, p.y + 0.007 * ca, -p.z + 0.001, 0.98],
      [0.13, p.x + 0.014 * sa, p.y + 0.012 * ca, -p.z - 0.006, 1.05],
      [
        0.21,
        0.09 * sa * (1 + 0.075 * fold),
        0.088 + 0.107 * ca + 0.004 * fold,
        0.053 + 0.011 * ca + 0.008 * fold,
        0.9,
      ],
      [
        0.24,
        0.091 * sa * (1 + 0.075 * fold),
        0.091 + 0.108 * ca + 0.004 * fold,
        0.046 + 0.01 * ca + 0.008 * fold,
        0.69,
      ],
      [
        0.266,
        0.094 * sa * (1 + 0.075 * fold),
        0.091 + 0.109 * ca + 0.004 * fold,
        0.043 + 0.009 * ca + 0.008 * fold,
        1.05,
      ],
      [
        0.4,
        0.096 * sa * (1 + 0.065 * fold),
        0.093 + 0.112 * ca + 0.005 * fold,
        0.012 + 0.009 * fold,
        0.96,
      ],
      [
        0.55,
        0.094 * sa * (1 + 0.084 * fold),
        0.089 + 0.11 * ca + 0.006 * fold,
        -0.037 + 0.008 * fold,
        0.95,
      ],
      [
        0.72,
        0.073 * sa * (1 + 0.084 * fold),
        0.08 + 0.093 * ca + 0.008 * fold,
        -0.075 + 0.007 * fold,
        0.93,
      ],
      [
        0.88,
        0.041 * sa * (1 + 0.06 * fold),
        0.074 + 0.058 * ca + 0.004 * fold,
        -0.096 + 0.005 * fold,
        0.91,
      ],
      [1, 0, 0.071, -0.106, 1],
    ];
    let [x, h, z, value] = spline(rows, v);
    const ripple =
      sin(v * 29 + a * 3 + sin(a * 3)) * d * exp(-((v - 0.57) ** 2) / 0.086);
    x *= 1 + 0.046 * ripple;
    z -= 0.004 * ripple;
    value *= 1 + 0.16 * ripple;
    return {
      p: V(x, h, -z),
      col: new T.Color().setScalar(
        value * (0.88 + 0.09 * fold + 0.095 * crown),
      ),
    };
  }
  shape(head, fabric, [108, 54], (u, v) => cross(TAU * (u - 0.5), v));
  const binding = clothMat(0x174e52, 0.09);
  for (let s of [-1, 1])
    tube(
      head,
      binding,
      Array.from({ length: 18 }, (_, i) =>
        cross((s * i * PI) / 17, 0.263).p.toArray(),
      ),
      0.0015,
    );
  // A soft cowl follows the torso instead of rotating rigidly with the head.
  const collar = group(root, 0, 0.465, -0.016);
  shape(collar, fabric, [80, 52], (u, v) => {
    const a = TAU * u,
      ca = cos(a),
      sa = sin(a),
      q = TAU * 3 * v + 0.79 * sin(a * 2) + 0.4 * cos(a * 3);
    const [rx, rz, shift] = spline(
      [
        [0, 0.062, 0.072, 0.008],
        [0.14, 0.089, 0.095, 0.005],
        [0.4, 0.081, 0.092, 0.003],
        [0.72, 0.074, 0.086, 0],
        [1, 0.067, 0.08, -0.001],
      ],
      v,
    );
    let ring = 0.0068 * cos(q) + 0.0019 * sin(q * 2),
      rise = 0.014 * sa + 0.006 * sin(2 * a - 2 * v);
    let y =
      -0.081 +
      0.122 * v -
      0.009 * ca +
      0.003 * sa * sa +
      rise * clamp(0.35 + 3 * v, 0, 1);
    let c = 0.76 + 0.3 * cos(q + 0.32);
    return {
      p: V(sa * (rx + ring), y, -ca * (rz + ring) - shift),
      col: new T.Color(c, c, c),
    };
  });
  return {
    head,
    blink(t) {
      const k = exp(-(((t % 4.32) - 2.11) ** 2) / 0.0044);
      for (const { lid, a, ends } of [...lids, ...lashes]) {
        lid.visible = k > 0.055;
        if (!lid.visible) continue;
        for (let i = 0; i < ends.length; i++) {
          const [p, q] = ends[i];
          a.setXYZ(i, mix(p.x, q.x, k), mix(p.y, q.y, k), mix(p.z, q.z, k));
        }
        a.needsUpdate = true;
        lid.geometry.computeVertexNormals();
      }
    },
  };
}

// Garment panels are lofted from horizontal sections. The vest narrows across
// the upper ribs for the two armholes, leaving room for each shoulder to turn.
export function outfit(torso, sleeve) {
  const pfd = clothMat(0xf15c19, 0.062, 0.107, 0.32);
  pfd.vertexColors = true;
  const tape = clothMat(0x20222a, 0.048, 0.07, 0.26),
    rim = clothMat(0x30343e, 0.048, 0.045, 0.27);
  const buckle = clothMat(0x18191e, 0.073),
    thread = clothMat(0xd9460c, 0.045);
  const body = [
    [0.004, 0.129, 0.095, 0],
    [0.032, 0.131, 0.103, 0],
    [0.108, 0.111, 0.085, 0],
    [0.23, 0.102, 0.08, -0.008],
    [0.305, 0.094, 0.073, -0.012],
    [0.36, 0.103, 0.059, -0.014],
    [0.409, 0.069, 0.042, -0.013],
    [0.447, 0.043, 0.047, -0.01],
  ];
  const coat = [
    [0.078, 0.103, 0.076, 0],
    [0.084, 0.122, 0.099, 0],
    [0.094, 0.128, 0.104, 0],
    [0.157, 0.126, 0.103, 0],
    [0.236, 0.126, 0.103, -0.003],
    [0.274, 0.123, 0.106, -0.008],
    [0.327, 0.102, 0.103, -0.013],
    [0.368, 0.104, 0.093, -0.016],
    [0.387, 0.126, 0.073, -0.015],
    [0.402, 0.114, 0.065, -0.014],
    [0.415, 0.083, 0.05, -0.012],
    [0.418, 0.024, 0.032, -0.013],
  ];
  const superN = (x, e = 0.86) => Math.sign(x) * abs(x) ** e;
  function cross(rows, h, a, extra = 0) {
    const [rx, rz, offset] = spline(rows, h);
    return V(
      (rx + extra) * superN(sin(a)),
      h,
      offset - (0.925 * rz + extra) * superN(cos(a)),
    );
  }
  shape(torso, sleeve, [56, 32], (u, v) => {
    const a = u * TAU,
      h = 0.02 + v * 0.427;
    let q = cross(body, h, a, 0.002 * sin(a * 6 + v * 4) + 0.001 * cos(a * 9));
    q.y += 0.004 * sin(2 * a) * exp(-5 * v);
    return { p: q };
  });
  const seam = (fabric, points, width = 0.0016) =>
    mesh(
      torso,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points),
        points.length * 2,
        width,
        6,
      ),
      fabric,
    );
  const ring = (h, m, r, rows = coat, extra = 0) =>
    seam(
      m,
      Array.from({ length: 65 }, (_, i) =>
        cross(rows, h, (TAU * i) / 64, extra),
      ),
      r,
    );
  ring(0.03, 0x6b8576, 0.0014, body, 0.0012);
  shape(torso, pfd, [68, 54], (u, v) => {
    let a = TAU * u,
      h = 0.078 + 0.34 * v,
      p = cross(coat, h, a);
    let val =
      (0.92 + 0.085 * sin(a * 3 + 3)) * clamp(0.66 + 3 * (0.48 - h), 0.63, 1);
    val *=
      1 -
      0.21 * exp(-((h - 0.167) ** 2) / 0.00053) -
      0.18 * exp(-((h - 0.244) ** 2) / 0.0005);
    val *= 0.69 + 0.32 * clamp((h - 0.074) / 0.025, 0, 1);
    return { p, col: new T.Color().setScalar(val) };
  });
  ring(0.089, tape, 0.0035, coat, 0.0004);
  ring(0.096, thread, 0.001, coat, 0.0008);
  for (const s of [-1, 1]) {
    // Bound armhole edge from front panel, around the shoulder to the back.
    let line = [];
    for (let i = 0; i <= 44; i++) {
      let k = i / 44,
        a = PI * k;
      let y = 0.266 + 0.133 * sin(a) ** 0.81;
      let az = s * (1.29 + 0.18 * a - 0.306 * sin(2 * a));
      line.push(cross(coat, y, az, 0.001));
    }
    for (let j = 1; j <= 18; j++) {
      let q = j / 18;
      line.push(
        cross(
          coat,
          0.266 - 0.005 * sin(q * PI),
          s * mix(1.29 + 0.18 * PI, 1.29, q),
          0.001,
        ),
      );
    }
    seam(tape, line, 0.0031);
    seam(
      thread,
      line.map((p) => p.clone().add(V(-s * 0.005, 0, -0.001))),
      0.0014,
    );
    for (const a of [1.29, 1.855, PI - 0.33])
      seam(
        thread,
        Array.from({ length: 22 }, (_, i) =>
          cross(coat, 0.096 + i * 0.0138, s * a, 0.0006),
        ),
        0.00105,
      );
  }
  // Two continuous webbing straps, four strap keepers and a two-piece clasp.
  for (const h of [0.155, 0.233]) {
    shape(torso, tape, [72, 9], (u, v) => ({
      p: cross(
        coat,
        h - 0.016 + 0.032 * v,
        u * TAU,
        0.004 + 0.0012 * sin(PI * v),
      ),
    }));
    for (let dir of [-1, 1]) {
      ring(h + 0.015 * dir, rim, 0.0014, coat, 0.005);
      for (let a of [0.77, PI - 0.64, 1.77]) {
        let pp = cross(coat, h, dir * a, 0.009);
        let keeper = box(
          torso,
          rim,
          ...pp.toArray(),
          0.022,
          0.051,
          0.009,
          0.003,
        );
        keeper.rotation.y = -dir * a;
      }
      let p = cross(coat, h, 0, 0.011);
      box(torso, buckle, dir * 0.017, h, p.z, 0.032, 0.034, 0.016, 0.005);
      box(torso, rim, dir * 0.022, h, p.z - 0.007, 0.009, 0.026, 0.004, 0.001);
    }
    let c = cross(coat, h, 0, 0.018);
    box(torso, buckle, 0.001, h, c.z, 0.023, 0.025, 0.006, 0.002);
  }
  const zip = Array.from({ length: 35 }, (_, i) =>
    cross(coat, 0.09 + 0.0086 * i, 0, 0.001),
  );
  seam(tape, zip, 0.006);
  seam(
    rim,
    zip.map((p) => p.clone().add(V(0, 0, -0.005))),
    0.0023,
  );
  const pull = cross(coat, 0.333, 0, 0.009);
  box(torso, tape, ...pull.toArray(), 0.015, 0.03, 0.006, 0.002);
  box(torso, 0x6e6c64, 0, pull.y + 0.005, pull.z - 0.004, 0.006, 0.009, 0.002);
}
export function trousers(parent, s, hip, knee, ankle, standing = false) {
  const navy = clothMat(0x252f42, 0.039, 0.14, 0.31),
    stitch = clothMat(0x354052, 0.069, 0.075, 0.34);
  const charcoal = clothMat(0x212f36, 0.045, 0.063, 0.28),
    teal = clothMat(0x14505a),
    sole = clothMat(0x747a77, 0.024);
  const pole = V(s, 0, 0);
  function segment(a, b, radii, kind) {
    const axis = b.clone().sub(a).normalize();
    const x = pole.clone().addScaledVector(axis, -pole.dot(axis)).normalize();
    const z = x.clone().cross(axis).multiplyScalar(s).normalize();
    const at = (angle, v, extra = 0) => {
      const [rad, depth] = spline(radii, v);
      let fold =
        0.0038 *
        (0.21 + exp(-v * 9) + exp(-8 * (1 - v))) *
        (sin(31 * v - 3 * angle) + cos(44 * v + angle));
      let center = a.clone().lerp(b, v);
      return center
        .addScaledVector(x, (rad + fold + extra) * cos(angle))
        .addScaledVector(z, (depth + fold + extra) * sin(angle));
    };
    shape(parent, navy, [32, 34], (u, v) => ({ p: at(u * TAU, v) }));
    tube(
      parent,
      stitch,
      Array.from({ length: 13 }, (_, i) => at(0.08, i / 12, 0.0008).toArray()),
      0.0013,
    );
    if (kind === "thigh") {
      shape(parent, navy, [22, 16], (u, v) => ({
        p: at(
          -0.42 + u * 1.19,
          0.23 + 0.48 * v,
          0.0042 + 0.0034 * sin(PI * u) * sin(PI * v),
        ),
      }));
      shape(parent, stitch, [22, 10], (u, v) => ({
        p: at(
          -0.44 + u * 1.22,
          0.22 + 0.135 * v,
          0.0096 + 0.0015 * sin(PI * v),
        ),
      }));
      for (let t of [0.355, 0.707])
        tube(
          parent,
          charcoal,
          Array.from({ length: 13 }, (_, i) =>
            at(-0.42 + (1.19 * i) / 12, t, t < 0.4 ? 0.01 : 0.005).toArray(),
          ),
          0.001,
        );
      for (let angle of [-0.42, 0.77])
        tube(
          parent,
          stitch,
          Array.from({ length: 11 }, (_, i) =>
            at(angle, 0.23 + 0.048 * i, 0.0045).toArray(),
          ),
          0.0016,
        );
    } else
      shape(parent, navy, [30, 6], (u, v) => ({
        p: at(TAU * u, 0.895 + 0.094 * v, 0.0017),
      }));
  }
  segment(
    hip,
    knee,
    [
      [0, 0.07, 0.071],
      [0.1, 0.072, 0.078],
      [0.36, 0.069, 0.075],
      [0.8, 0.054, 0.057],
      [1, 0.051, 0.054],
    ],
    "thigh",
  );
  blob(parent, navy, ...knee.toArray(), 0.052, 0.056, 0.055, 3);
  blob(parent, navy, ...hip.toArray(), 0.071, 0.069, 0.066, 2);
  segment(
    knee,
    ankle,
    [
      [0, 0.05, 0.053],
      [0.24, 0.054, 0.056],
      [0.52, 0.049, 0.05],
      [0.81, 0.041, 0.042],
      [0.93, 0.033, 0.034],
      [1, 0.03, 0.03],
    ],
    "shin",
  );
  const trainer = group(parent, ...ankle.toArray());
  trainer.rotation.x = standing ? 0 : 1.055;
  trainer.rotation.y = standing ? -0.12 * s : 0;
  // Toe cap, textile upper, contrasting welt and rubber outsole.
  const last = [
    [-0.17, 0, 0.013, -0.046],
    [-0.157, 0.035, 0.018, -0.043],
    [-0.118, 0.047, 0.027, -0.038],
    [-0.075, 0.044, 0.031, -0.029],
    [-0.023, 0.04, 0.036, -0.018],
    [0.029, 0.042, 0.045, -0.015],
    [0.058, 0.033, 0.038, -0.019],
    [0.062, 0, 0.027, -0.021],
  ];
  shape(trainer, charcoal, [36, 29], (u, v) => {
    let z = -0.17 + 0.232 * v,
      [w, h, y] = spline(last, z);
    return { p: V(w * sin(TAU * u), y - h * cos(TAU * u), z) };
  });
  for (let [y, m] of [
    [-0.059, sole],
    [-0.07, charcoal],
  ]) {
    shape(trainer, m, [32, 23], (u, v) => {
      let z = -0.172 + 0.236 * v,
        [w] = spline(last, -0.17 + 0.232 * v);
      return {
        p: V(
          (w + 0.003 * clamp(22 * Math.min(v, 1 - v), 0, 1)) * sin(TAU * u),
          y + 0.0105 * cos(TAU * u) + 0.009 * (1 - v) ** 9,
          z,
        ),
      };
    });
  }
  for (let s of [-1, 1]) {
    tube(
      trainer,
      teal,
      [
        [s * 0.034, -0.029, 0.05],
        [s * 0.044, -0.027, 0.016],
        [s * 0.042, -0.018, -0.018],
        [s * 0.04, -0.021, -0.05],
        [s * 0.043, -0.038, -0.079],
      ],
      0.0045,
    );
    tube(
      trainer,
      sole,
      [
        [s * 0.035, -0.052, 0.053],
        [s * 0.044, -0.046, 0.02],
        [s * 0.043, -0.05, -0.041],
        [s * 0.046, -0.051, -0.092],
        [s * 0.04, -0.044, -0.142],
      ],
      0.004,
    );
    for (let i = 0; i < 7; i++)
      box(
        trainer,
        charcoal,
        s * 0.035,
        -0.075,
        0.026 - 0.023 * i,
        0.015,
        0.009,
        0.011,
        0.003,
      );
  }
  tube(
    trainer,
    teal,
    [
      [0.036, 0.009, -0.009],
      [0.04, 0.017, 0.016],
      [0, 0.025, 0.056],
      [-0.04, 0.017, 0.016],
      [-0.036, 0.009, -0.009],
    ],
    0.0064,
  );
  for (let i = 0; i < 4; i++)
    tube(
      trainer,
      teal,
      [
        [-0.028, -0.008 + 0.005 * i, -0.089 + i * 0.016],
        [0, 0.003 + 0.006 * i, -0.084 + i * 0.016],
        [0.028, -0.008 + 0.005 * i, -0.089 + i * 0.016],
      ],
      0.0028,
    );
}
