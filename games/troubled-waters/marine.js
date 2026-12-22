import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  V,
  TAU,
  PI,
  min,
  max,
  clamp,
  sin,
  cos,
  mix,
  sqrt,
  abs,
  exp,
  group,
  mesh,
  tube,
  rod,
  cyl,
  box,
  blob,
} from "./world.js";
import { spline, finish, clothMat } from "./character.js";

// Hull stations, from the lifted bow through the beam to the stern.
// z, half beam, gunwale, keel, cockpit depth, cockpit half-width, cargo recess
const stations = [
  [-1.78, 0.001, 0.286, 0.267, 0, 0, 0],
  [-1.75, 0.061, 0.282, 0.2, 0, 0, 0],
  [-1.63, 0.148, 0.272, 0.069, 0, 0, 0],
  [-1.39, 0.228, 0.264, -0.021, 0, 0, 0],
  [-1.13, 0.294, 0.267, -0.068, 0, 0, 0],
  [-1.052, 0.307, 0.269, -0.077, 0.005, 0.11, 0],
  [-1.005, 0.315, 0.27, -0.083, 0.068, 0.172, 0],
  [-0.96, 0.322, 0.271, -0.086, 0.116, 0.196, 0],
  [-0.74, 0.352, 0.271, -0.092, 0.121, 0.218, 0],
  [-0.52, 0.375, 0.262, -0.099, 0.122, 0.248, 0],
  [-0.24, 0.394, 0.253, -0.106, 0.088, 0.277, 0],
  [-0.14, 0.398, 0.248, -0.109, 0.044, 0.28, 0],
  [0.06, 0.402, 0.249, -0.108, 0.037, 0.28, 0],
  [0.28, 0.396, 0.26, -0.106, 0.038, 0.264, 0],
  [0.408, 0.382, 0.265, -0.098, 0.013, 0.193, 0],
  [0.484, 0.371, 0.259, -0.094, 0, 0, 0],
  [0.574, 0.362, 0.255, -0.089, 0, 0, 0.039],
  [0.93, 0.312, 0.242, -0.068, 0, 0, 0.04],
  [1.12, 0.265, 0.236, -0.041, 0, 0, 0.004],
  [1.29, 0.206, 0.229, 0.009, 0, 0, 0],
  [1.47, 0.13, 0.225, 0.048, 0, 0, 0],
  [1.571, 0.059, 0.223, 0.092, 0, 0, 0],
  [1.59, 0.001, 0.215, 0.146, 0, 0, 0],
];
const soft = (a, b, v) => {
  let k = clamp((v - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};
const C = (n) => new T.Color(n);
function net(parent, mat, nu, nv, point) {
  const xyz = [],
    col = [],
    ix = [];
  for (let i = 0; i <= nv; i++)
    for (let j = 0; j <= nu; j++) {
      const [x, y, z, c] = point(j / nu, i / nv);
      xyz.push(x, y, z);
      if (c) col.push(c.r, c.g, c.b);
      let k = i * (nu + 1) + j;
      if (i && j) ix.push(k - nu - 2, k - 1, k, k, k - nu - 1, k - nu - 2);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  if (col.length) g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  mat.side = T.DoubleSide;
  return mesh(parent, g, mat);
}
// Rigid details share a draw call per finish, including their smooth normals.
export function combine(root) {
  const groups = new Map();
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.material.transparent) return;
    let list = groups.get(o.material) || [];
    list.push(o);
    groups.set(o.material, list);
  });
  for (const [mat, parts] of groups) {
    if (parts.length === 1) continue;
    const gs = parts.map((m) => {
      let geo = m.geometry.index
        ? m.geometry.toNonIndexed()
        : m.geometry.clone();
      for (let k of Object.keys(geo.attributes))
        if (!["position", "normal", "color"].includes(k))
          geo.deleteAttribute(k);
      geo.applyMatrix4(
        new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld),
      );
      return geo;
    });
    const result = mergeGeometries(gs);
    if (result) {
      for (let part of parts) part.removeFromParent();
      mesh(root, result, mat);
    }
    gs.forEach((g) => g.dispose());
  }
}
function resin() {
  const mat = new T.MeshStandardMaterial({
    roughness: 0.32,
    metalness: 0.06,
    vertexColors: true,
  });
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 shellPoint;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nshellPoint=position;",
      );
    s.fragmentShader =
      "varying vec3 shellPoint;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 vec3 v=normalize(vViewPosition);
 float glancing=pow(1.-clamp(dot(normal,v),0.,1.),3.);
 vec3 reflected=inverseTransformDirection(reflect(-v,normal),viewMatrix);
 float lightbox=smoothstep(.13,.23,reflected.y)*(1.-smoothstep(.24,.32,reflected.y));
 float fleck=fract(52.982*fract(dot(floor(shellPoint*720.),vec3(.06711056,.00583715,.11369))));
 outgoingLight*=.93+.095*fleck;
 outgoingLight+=vec3(1.,.86,.48)*(.086*lightbox+.31*glancing);
 outgoingLight+=vec3(.04,.13,.116)*(1.-smoothstep(.0,.09,shellPoint.y));
 #include <opaque_fragment>`,
      );
  };
  return mat;
}
export function buildHull(parent) {
  const boat = group(parent),
    gold = resin(),
    rubber = clothMat(0x17272c, 0.074),
    graphite = finish(0x253338, 0.16, 0.45),
    bolt = finish(0xa6afa5, 0.35, 0.25),
    cord = clothMat(0x191e23, 0.093, 0.06),
    teal = clothMat(0x11383a, 0.14, 0.09),
    pad = clothMat(0x235052, 0.13, 0.16),
    cream = finish(0xf1d8ad, 0.18, 0.46),
    edge = finish(0xffe8bd, 0.18, 0.47),
    tan = finish(0xb69160, 0.09, 0.68);
  const rail = finish(0xffbd26, 0.25, 0.4),
    amber = finish(0xcd6906, 0.16, 0.49);
  const crossSections = [];
  for (let j = 0; j <= 184; j++) {
    const z = mix(-1.78, 1.59, j / 184),
      [w, h, k, well, iw, recess] = spline(stations, z);
    const top = h - k,
      depth = max(0, well),
      bay = max(0, recess),
      rim = max(0, min(iw, w * 0.76));
    let pts = [];
    function pt(x, y, col, ao = 1) {
      pts.push([x, y, z, C(col).multiplyScalar(ao)]);
    }
    pt(0, k, 0xba5405);
    pt(0.32 * w, k + 0.033 * top, 0xbf5f03);
    pt(0.58 * w, k + 0.088 * top, 0xf88408);
    pt(w * 0.76, k + 0.2 * top, 0xec7700);
    pt(w * 0.89, k + 0.426 * top, 0xf08b02);
    pt(w * 0.967, k + 0.62 * top, 0xffa608);
    pt(w * 0.983, k + 0.651 * top, 0x985108);
    pt(w * 0.997, k + 0.673 * top, 0xffb30d);
    pt(w, k + 0.812 * top, 0xffae03);
    pt(w * 0.984, k + 0.94 * top, 0xffad00);
    pt(w * 0.951, h - 0.011 * top, 0xffc638);
    pt(w * 0.909, h + 0.009 * top, 0xffcc3d);
    pt(w * 0.855, h + 0.001 * top, 0xffb809);
    const ff = max(0.67 * w, min(w * 0.796, rim + 0.026)),
      shadow = 1 - 0.41 * soft(0.02, 0.1, depth) - 0.24 * soft(0, 0.04, bay);
    const flank = max(0.036 * w, rim - 0.036);
    pt(ff, h - 0.005, 0xffb600);
    pt(
      mix(ff, max(rim, 0.45 * w), 0.34),
      h - 0.008 - 0.04 * depth - 0.15 * bay,
      0xffb417,
    );
    pt(
      mix(ff, max(rim, 0.45 * w), 0.78),
      h - 0.011 - 0.17 * depth - 0.64 * bay,
      0xfdaa0a,
      0.96,
    );
    pt(max(rim, 0.36 * w), h - 0.012 - 0.62 * depth - bay, 0xff9d00, shadow);
    pt(
      max(rim - 0.014, 0.28 * w),
      h - 0.014 - 0.95 * depth - bay,
      0xea8305,
      shadow,
    );
    pt(max(flank, 0.21 * w), h - 0.016 - depth - bay, 0xffac05, shadow * 0.83);
    for (let j = 9; j >= 0; j--) {
      let f = j / 10,
        xx = f * max(flank, 0.21 * w);
      let ribs =
        soft(0.045, 0.11, depth) * 0.007 * (0.5 + 0.5 * cos(f * PI * 6));
      const ao =
        1 -
        0.57 * exp(-((z - 0.06) ** 2) / 0.078) -
        0.67 * exp(-((z - 0.791) ** 2) / 0.074) -
        0.2 * exp(-((z + 0.71) ** 2) / 0.095);
      pt(
        xx,
        h - 0.016 - depth - bay + ribs + 0.007 * (1 - f),
        0xffb51a,
        ao * mix(1, shadow, f * f),
      );
    }
    crossSections.push(pts);
  }
  // Two sides of one watertight mould. Ridges sweep around the entire cockpit.
  const width = crossSections[0].length - 1;
  net(boat, gold, 2 * width, 184, (u, v) => {
    let i = Math.round(2 * width * u) - width,
      [x, y, z, c] = crossSections[Math.round(184 * v)][width - abs(i)];
    return [x * Math.sign(i), y, z, c];
  });
  for (let s of [-1, 1]) {
    // Foredeck foot braces, inset accessory rails, stern seat stays.
    for (let j = 0; j < 5; j++) {
      let z = -0.912 + j * 0.093,
        [w, h, k, d, r] = spline(stations, z);
      let step = box(
        boat,
        rail,
        s * (r - 0.005),
        h - 0.077,
        z,
        0.058,
        0.113,
        0.034,
        0.016,
      );
      step.rotation.z = -s * 0.29;
      step.rotation.x = -0.235;
      box(
        boat,
        amber,
        s * (r - 0.01),
        h - 0.104,
        z + 0.019,
        0.039,
        0.068,
        0.014,
        0.006,
      ).rotation.z = -s * 0.29;
    }
    for (let z of [-0.48, 0.028, 0.54]) {
      let [w, h] = spline(stations, z),
        x = s * w * 0.87;
      let fitting = group(boat, x, h + 0.003, z);
      fitting.rotation.y = s * (z > 0 ? -0.074 : 0.083);
      box(fitting, amber, 0, -0.002, 0, 0.062, 0.016, 0.155, 0.008);
      box(fitting, graphite, 0, 0.003, 0, 0.055, 0.018, 0.145, 0.009);
      box(fitting, rubber, 0, 0.013, 0, 0.035, 0.004, 0.1, 0.002);
      for (let t of [-1, 1])
        cyl(fitting, bolt, 0, 0.014, t * 0.059, 0.0052, 0.0052, 0.005);
    }
    for (let z of [-0.11, 0.17])
      cyl(boat, graphite, s * 0.245, 0.215, z, 0.018, 0.022, 0.014);
    tube(
      boat,
      graphite,
      [
        [s * 0.341, 0.274, -0.027],
        [s * 0.344, 0.305, 0.002],
        [s * 0.346, 0.309, 0.066],
        [s * 0.342, 0.275, 0.079],
      ],
      0.011,
    );
  }
  // Padded seat, rounded arched back, perimeter welting and compression grooves.
  box(boat, rubber, 0, 0.239, 0.047, 0.477, 0.072, 0.475, 0.036);
  box(boat, teal, 0, 0.277, 0.044, 0.455, 0.056, 0.446, 0.028);
  box(boat, pad, 0, 0.291, 0.004, 0.378, 0.035, 0.328, 0.017);
  for (let s of [-1, 1]) {
    box(boat, teal, s * 0.196, 0.295, 0.037, 0.048, 0.04, 0.39, 0.019);
    tube(
      boat,
      rubber,
      [
        [s * 0.195, 0.269, 0.238],
        [s * 0.239, 0.307, 0.204],
        [s * 0.26, 0.381, 0.088],
        [s * 0.247, 0.468, 0.217],
      ],
      0.019,
    );
    rod(
      boat,
      rubber,
      V(s * 0.231, 0.466, 0.216),
      V(s * 0.321, 0.242, 0.482),
      0.011,
      0.011,
    );
    rod(
      boat,
      graphite,
      V(s * 0.281, 0.345, 0.353),
      V(s * 0.297, 0.302, 0.407),
      0.018,
      0.018,
    );
    box(
      boat,
      graphite,
      s * 0.234,
      0.327,
      0.027,
      0.042,
      0.072,
      0.166,
      0.02,
    ).rotation.x = 0.26;
  }
  const back = group(boat, 0, 0.28, 0.188);
  back.rotation.x = 0.145;
  const cushion = (p, c, z, w, h, th, offset = 0) => {
    net(p, c, 54, 27, (u, v) => {
      let a = TAU * u,
        y = h * v;
      let breadth =
        w *
        (1 - 0.074 * v) *
        sqrt(max(0.00001, 1 - (max(0, v - 0.49) / 0.51) ** 2));
      let x = breadth * Math.sign(sin(a)) * abs(sin(a)) ** 0.68;
      let depth =
        th * cos(a) * sqrt(max(0.00001, 1 - v ** 9)) - 0.036 * (x / w) ** 2;
      return [x, y + offset, z + depth];
    });
  };
  cushion(back, rubber, 0, 0.22, 0.336, 0.042);
  cushion(back, teal, -0.016, 0.212, 0.327, 0.048);
  cushion(back, pad, -0.046, 0.177, 0.291, 0.029, 0.008);
  cushion(back, teal, 0.018, 0.188, 0.308, 0.031);
  for (let s of [-1, 1]) {
    let rim = [];
    for (let i = 0; i <= 13; i++) {
      let k = i / 13;
      rim.push([
        s * 0.193 * cos(PI * k * 0.5),
        0.151 + 0.168 * sin(PI * k * 0.5),
        0.028 - 0.033 * (1 - k) ** 2,
      ]);
    }
    tube(back, teal, [[s * 0.201, 0.008, -0.01], ...rim], 0.008);
    for (let y of [0.09, 0.164]) {
      tube(
        back,
        graphite,
        [
          [s * 0.164, y + 0.043, -0.079],
          [s * 0.09, y + 0.022, -0.079],
          [0, y, -0.076],
        ],
        0.003,
      );
      tube(
        back,
        rubber,
        [
          [s * 0.165, y + 0.043, 0.006],
          [s * 0.11, y + 0.028, 0.03],
          [0, y, 0.048],
        ],
        0.0055,
      );
    }
  }
  // Reinforced dry box. The lashings ride over the lid and pass through the eyelets.
  const locker = group(boat, 0, 0.207, 0.805);
  box(locker, tan, 0, 0.064, 0, 0.358, 0.133, 0.296, 0.047);
  box(locker, cream, 0, 0.063, 0, 0.348, 0.123, 0.289, 0.044);
  box(locker, rubber, 0, 0.099, 0, 0.365, 0.018, 0.298, 0.009);
  box(locker, cream, 0, 0.124, 0, 0.362, 0.051, 0.301, 0.025);
  box(locker, edge, 0, 0.145, 0, 0.304, 0.018, 0.242, 0.009);
  box(locker, cream, 0, 0.155, 0, 0.247, 0.005, 0.194, 0.002);
  for (let s of [-1, 1]) {
    for (let j of [-1, 1]) {
      box(locker, tan, s * 0.128, 0.109, j * 0.136, 0.018, 0.076, 0.026, 0.009);
      box(
        locker,
        cream,
        s * 0.127,
        0.151,
        j * 0.059,
        0.017,
        0.024,
        0.123,
        0.008,
      );
    }
    box(locker, graphite, s * 0.079, 0.087, 0.151, 0.049, 0.061, 0.019, 0.008);
    box(locker, tan, s * 0.079, 0.092, 0.162, 0.032, 0.042, 0.012, 0.005);
    box(locker, rubber, s * 0.079, 0.074, 0.167, 0.029, 0.011, 0.004, 0.002);
    box(locker, rubber, s * 0.081, 0.102, -0.15, 0.06, 0.032, 0.021, 0.008);
  }
  tube(
    locker,
    tan,
    [
      [-0.047, 0.095, 0.157],
      [-0.042, 0.108, 0.182],
      [0, 0.106, 0.187],
      [0.042, 0.108, 0.182],
      [0.047, 0.095, 0.157],
    ],
    0.007,
  );
  function anchor(x, z, size = 1) {
    let h = spline(stations, z)[1] + 0.003;
    cyl(boat, amber, x, h, z, 0.032 * size, 0.034 * size, 0.01, 22);
    cyl(boat, graphite, x, h + 0.006, z, 0.026 * size, 0.029 * size, 0.017, 22);
    cyl(boat, rubber, x, h + 0.017, z, 0.015 * size, 0.017 * size, 0.014, 16);
    cyl(boat, bolt, x, h + 0.026, z, 0.006, 0.006, 0.004);
    return [x, h + 0.021, z];
  }
  for (let s of [-1, 1]) {
    let f1 = anchor(s * 0.109, -1.564),
      f2 = anchor(s * 0.219, -1.126);
    tube(boat, cord, [f1, [s * 0.161, 0.286, -1.362], f2], 0.0064);
    tube(
      boat,
      cord,
      [f1, [-s * 0.023, 0.292 + s * 0.004, -1.381], [-f2[0], f2[1], f2[2]]],
      0.0064,
    );
    let r1 = anchor(s * 0.284, 0.565),
      r2 = anchor(s * 0.191, 1.096);
    tube(boat, cord, [r1, [s * 0.248, 0.274, 0.785], r2], 0.007);
    tube(
      boat,
      cord,
      [
        r1,
        [s * 0.156, 0.375, 0.649],
        [s * 0.102, 0.382, 0.704],
        [0, 0.38 + s * 0.007, 0.826],
        [-s * 0.108, 0.377, 0.957],
        [-r2[0], r2[1], r2[2]],
      ],
      0.0068,
    );
    let end = s > 0 ? 1.344 : -1.64;
    let a = anchor(0.076, end, 0.91),
      b = anchor(-0.076, end, 0.91);
    tube(
      boat,
      rubber,
      [
        a,
        [0.06, a[1] + 0.049, end + 0.074 * s],
        [0, a[1] + 0.053, end + 0.095 * s],
        [-0.06, a[1] + 0.049, end + 0.074 * s],
        b,
      ],
      0.013,
    );
    tube(
      boat,
      graphite,
      [
        [0.043, a[1] + 0.052, end + 0.088 * s],
        [0, a[1] + 0.053, end + 0.095 * s],
        [-0.043, a[1] + 0.052, end + 0.088 * s],
      ],
      0.018,
    );
  }
  combine(boat);
  return boat;
}

export const TIP = 1.166;
export function blades(paddle) {
  const shaft = finish(0x22242b, 0.064, 0.32),
    ivory = finish(0xffe4b5, 0.18, 0.43),
    tip = finish(0x074455, 0.14, 0.29);
  const core = finish(0xffefcc, 0.19, 0.32);
  rod(paddle, shaft, V(-0.767, 0, 0), V(0.767, 0, 0), 0.014, 0.014, 24);
  rod(paddle, 0x41464b, V(-0.027, 0, 0), V(0.023, 0, 0), 0.015, 0.015, 24);
  for (let s of [-1, 1]) {
    const profile = [
      [0.679, 0.015, 0.014],
      [0.727, 0.022, 0.015],
      [0.82, 0.051, 0.013],
      [0.9, 0.081, 0.012],
      [1.013, 0.092, 0.009],
      [1.089, 0.08, 0.007],
      [1.14, 0.052, 0.005],
      [TIP, 0.001, 0.002],
    ];
    // The blade is spooned across the face. The teal tip meets it on a bias.
    function edge(u, v, end) {
      const a = TAU * v,
        k = sin(a),
        cut = 1.065 - 0.027 * k;
      let r = end ? mix(cut, TIP, u) : mix(0.679, cut, u);
      let [w, d] = spline(profile, r);
      return [
        s * r,
        w * k,
        d * cos(a) + 0.016 * k * k * (w / 0.09) - 0.018 * (r - 0.68),
      ];
    }
    net(paddle, ivory, 38, 28, (u, v) => edge(u, v, false));
    net(paddle, tip, 18, 28, (u, v) => edge(u, v, true));
    for (let z of [-1, 1]) {
      rod(
        paddle,
        core,
        V(s * 0.743, 0, z * 0.008),
        V(s * 0.991, 0, z * 0.008 - 0.006),
        0.0095,
        0.002,
        12,
      );
    }
    rod(
      paddle,
      shaft,
      V(0.664 * s, 0, 0),
      V(0.704 * s, 0, 0),
      0.022,
      0.022,
      22,
    );
    rod(
      paddle,
      0x101e21,
      V(0.669 * s, 0, 0),
      V(0.681 * s, 0, 0),
      0.035,
      0.033,
      20,
    );
  }
  combine(paddle);
}
