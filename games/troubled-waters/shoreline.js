import * as T from "three";
import {
  V,
  group,
  box,
  blob,
  cyl,
  rod,
  tube,
  mesh,
  bake,
  sin,
  cos,
  PI,
  clamp,
  shadow,
} from "./world.js";
import { stops } from "./fieldwork.js";

const bark = 0x694535,
  rope = 0xeac589,
  bronze = 0xf4ab43,
  steel = 0xc1d0d1,
  deep = 0x13363b,
  red = 0xcf452b;
const hoop = (p, c, x, y, z, r, w) =>
  mesh(p, new T.TorusGeometry(r, w, 8, 32), c, x, y, z);
function shoot(parent, x, y, dry = false) {
  const plant = group(parent, x, y, 0);
  const tip = dry ? 0.19 : 0.03;
  rod(plant, 0x7c7436, V(), V(tip, 0.43, 0), 0.018, 0.01);
  for (let j = 0; j < 4; j++)
    for (let s of [-1, 1]) {
      const leaf = group(plant, tip * (0.54 + j * 0.15), 0.23 + 0.068 * j, 0);
      leaf.rotation.y = j * 1.78 + (s === 1 ? PI : 0);
      leaf.rotation.z = dry ? -0.74 : 0.46 + j * 0.13;
      blob(
        leaf,
        dry ? 0xb98428 : [0x427333, 0x629632, 0x80aa34, 0xb3c746][j],
        0.094,
        0,
        0,
        0.108,
        0.018,
        0.049,
        2,
      );
      rod(leaf, 0xb2b858, V(0, 0.008, 0), V(0.17, 0.015, 0), 0.005, 0.002);
    }
  bake(plant);
  return plant;
}
function scoop(parent, x, y, z) {
  const net = group(parent, x, y, z);
  hoop(net, steel, -0.234, 0, 0, 0.178, 0.019).rotation.x = -PI / 2;
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.043,
      d = Math.sqrt(0.17 ** 2 - a * a);
    rod(net, rope, V(-0.234 + a, 0, -d), V(-0.234 + a, 0, d), 0.004);
    rod(net, rope, V(-0.234 - d, 0, a), V(-0.234 + d, 0, a), 0.004);
  }
  rod(net, steel, V(-0.076, 0, 0), V(0.45, 0, 0), 0.022);
  rod(net, deep, V(0.23, 0, 0), V(0.47, 0, 0), 0.036);
  bake(net);
  return net;
}
function pump(g) {
  for (let s of [-1, 1]) {
    cyl(g, bark, s * 0.69, 0.21, 0, 0.065, 0.08, 0.93);
    cyl(g, steel, s * 0.69, 0.53, 0, 0.072, 0.072, 0.08);
  }
  box(g, deep, 0, 0.29, 0, 1.63, 0.15, 0.79, 0.04);
  box(g, 0x33837c, 0, 0.68, 0, 1.21, 0.71, 0.48, 0.08);
  box(g, 0xede5c9, 0, 0.68, 0.23, 1.14, 0.62, 0.068, 0.03);
  const pv = group(g, 0, 1.17, 0);
  pv.rotation.x = 0.38;
  box(pv, steel, 0, 0, 0, 1.6, 0.077, 0.94, 0.026);
  for (let j = -3; j <= 3; j++)
    for (let k of [-1, 0, 1])
      box(pv, 0x143966, j * 0.218, 0.042, k * 0.294, 0.207, 0.018, 0.282);
  for (let x of [-0.56, -0.1]) {
    tube(
      g,
      steel,
      [
        [x, 0.03, 0.46],
        [x, 0.49, 0.46],
        [x, 0.68, 0.425],
        [x, 0.68, 0.24],
      ],
      0.061,
    );
    cyl(g, deep, x, 0.48, 0.46, 0.079, 0.079, 0.072);
  }
  const nut = cyl(g, bronze, -0.56, 0.56, 0.46, 0.104, 0.104, 0.098, 6);
  box(g, deep, 0.37, 0.67, 0.28, 0.24, 0.37, 0.055, 0.02);
  const lever = box(g, red, 0.37, 0.67, 0.33, 0.15, 0.23, 0.097, 0.03);
  const lamp = blob(g, red, 0.11, 0.87, 0.28, 0.049, 0.049, 0.023);
  const flow = group(g, -0.1, 0.13, 0.46);
  for (let j = 0; j < 3; j++) {
    const r = hoop(
      flow,
      new T.MeshBasicMaterial({
        color: 0xeafffc,
        transparent: true,
        depthWrite: false,
      }),
      0,
      0,
      0,
      1,
      0.018,
    );
    r.rotation.x = -PI / 2;
  }
  // Flanged outlet and pump housing
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const x = 0.025 + i * 0.061;
      box(g, deep, x, 0.532 + j * 0.054, 0.27, 0.04, 0.023, 0.011);
    }
  for (let s of [-1, 1])
    for (let j of [0.4, 0.951])
      blob(g, steel, s * 0.516, j, 0.27, 0.021, 0.021, 0.012);
  for (let j = -3; j <= 3; j++)
    for (let k of [-1, 0, 1])
      box(pv, 0x6595b2, j * 0.218, 0.052, k * 0.294, 0.003, 0.003, 0.282);

  bake(pv);
  return (n, time, dial) => {
    lever.rotation.x = n === 1 || n === 2 ? -0.49 : 0.49;
    nut.rotation.y = n >= 2 ? dial * PI * 0.61 : 0;
    lamp.material = n === 3 ? green : n ? off : warning;
    flow.visible = n === 3;
    flow.position.y = 0.027;
    flow.children.forEach((circle, i) => {
      const cycle = (time * 0.84 + i / 3) % 1;
      circle.scale.setScalar(0.09 + cycle * 0.39);
      circle.material.opacity = 0.8 * (1 - cycle);
      circle.position.z = cycle * 0.194;
    });
  };
}
const green = new T.MeshBasicMaterial({ color: 0x80ff96 }),
  warning = new T.MeshBasicMaterial({ color: 0xff6345 }),
  off = new T.MeshStandardMaterial({ color: deep });
function rescue(g) {
  const turtle = group(g, 0, 0.084, 0),
    flippers = [],
    loops = [];
  const body = group(turtle);
  blob(body, 0xf9cf82, 0, 0, 0, 0.305, 0.119, 0.396, 3);
  blob(body, 0x66522a, 0, 0.031, 0, 0.303, 0.124, 0.39, 3);
  for (let j = -1; j <= 1; j++)
    for (let k = -1; k <= 1; k++) {
      let q = blob(
        body,
        j === 0 ? 0x847336 : 0x907835,
        0.155 * j,
        0.143 - 0.022 * (j * j + k * k),
        0.193 * k,
        0.092,
        0.026,
        0.112,
        2,
      );
      q.rotation.z = -j * 0.25;
      q.rotation.x = k * 0.26;
    }
  blob(body, 0x979447, 0, 0.023, 0.377, 0.084, 0.077, 0.162, 2);
  blob(body, 0xafa25f, 0, 0.069, 0.503, 0.101, 0.092, 0.122, 3);
  blob(body, 0xf2db99, 0, 0.036, 0.532, 0.099, 0.057, 0.103, 2);
  for (const s of [-1, 1]) {
    blob(body, 0x1f251f, s * 0.075, 0.095, 0.568, 0.024, 0.027, 0.024, 2);
    blob(body, 0xffffff, s * 0.078, 0.103, 0.586, 0.007, 0.007, 0.007);
    for (let k = 0; k < 4; k++)
      blob(
        body,
        0x5f603a,
        s * 0.044,
        0.155 - k * 0.004,
        0.467 + k * 0.024,
        0.014,
        0.009,
        0.009,
      );
    const fin = group(turtle, s * 0.22, 0.007, 0.176);
    flippers.push(fin);
    blob(
      fin,
      0x888846,
      s * 0.132,
      0,
      -0.057,
      0.203,
      0.036,
      0.079,
      2,
    ).rotation.y = s * 0.48;
    for (let j = 0; j < 5; j++)
      blob(
        fin,
        0xbbac65,
        s * (0.064 + j * 0.043),
        0.032,
        -j * 0.017,
        0.017,
        0.006,
        0.018,
      );
    blob(
      body,
      0x888846,
      s * 0.198,
      0,
      -0.289,
      0.087,
      0.033,
      0.138,
      2,
    ).rotation.y = -s * 0.47;
    const net = group(g);
    loops.push(net);
    for (let j = -2; j <= 2; j++) {
      tube(
        net,
        0xe79242,
        [
          [0, 0.321, j * 0.115],
          [s * 0.29, 0.233, j * 0.115],
          [s * 0.61, 0.083, j * 0.119],
        ],
        0.008,
      );
      tube(
        net,
        rope,
        [
          [s * (3 + j) * 0.108, 0.085, -0.35],
          [s * (3 + j) * 0.108, 0.328 - (3 + j) * 0.038, 0],
          [s * (3 + j) * 0.108, 0.093, 0.35],
        ],
        0.008,
      );
    }
    hoop(net, bronze, 0.618 * s, 0.103, 0, 0.102, 0.018).rotation.x = -PI / 2;
    cyl(net, red, s * 0.747, 0.05, 0, 0.052, 0.052, 0.14);
  }
  bake(body);
  return (has, time, age) => {
    loops[0].visible = !has(0);
    loops[1].visible = !has(2);
    const free = has(0) && has(2),
      travel = free ? age : 0;
    turtle.visible = travel < 4.5;
    turtle.position.z = 0.65 * (travel - 0.4 * (1 - Math.exp(-travel * 2.5)));
    turtle.position.y =
      0.095 + sin(time * 2.8) * 0.012 - Math.max(0, travel - 1.43) * 0.23;
    turtle.rotation.x = free ? clamp((travel - 1.22) * 0.56, 0, 0.48) : 0;
    turtle.rotation.z = sin(time * 1.9) * 0.038;
    flippers.forEach(
      (f, i) =>
        (f.rotation.z =
          (i ? 1 : -1) * (0.16 + sin(time * 3.87) * (free ? 0.66 : 0.07))),
    );
  };
}

export function shoreline(scene) {
  const landings = stops.map(({ point, yaw }) => {
    const g = group(scene, point.x, 0, point.z);
    g.rotation.y = yaw;
    return g;
  });
  const [roots, station, post, channel, crate, litter, tray, plot] = landings;
  for (let i of [0, 4, 5, 7]) {
    let g = landings[i];
    blob(g, 0x765337, 0, -0.057, -0.16, 1.14, 0.214, 0.86, 3);
    for (let j = 0; j < 27; j++) {
      let a = j * 2.399,
        r = 0.5 + 0.44 * sin(j * 35);
      blob(
        g,
        [0xa67a50, 0x54362a, 0xb6936b][j % 3],
        r * cos(a),
        0.097,
        0.51 * r * sin(a),
        0.028,
        0.021,
        0.035,
      );
    }
    if (i === 0 || i === 5)
      for (let j = 0; j < 33; j++) {
        let x = sin(j * 3.45) * 0.86,
          z = 0.35 * cos(j * 1.57) - 0.13;
        rod(
          g,
          j % 2 ? bark : 0x996840,
          V(x, 0.06, z),
          V(x + 0.045 * sin(j), 0.19 + 0.114 * (1 + sin(j * 67)), z + 0.03),
          0.022,
          0.009,
        );
      }
    bake(g);
  }
  for (let i = -1; i <= 1; i++)
    tube(
      roots,
      bark,
      [
        [i * 0.73, 0.09, 0.27],
        [i * 0.51, 0.38, -0.12],
        [i * 0.24, 0.23, -0.35],
        [i * 0.16, 0.12, -0.64],
      ],
      0.048,
    );
  blob(roots, 0x8dae40, 0.58, 0.18, 0.21, 0.16, 0.035, 0.064).rotation.z = 0.25;
  const wrench = group(roots, 0, 0.16, 0.28);
  wrench.rotation.z = -0.37;
  box(wrench, steel, 0, 0.207, 0, 0.05, 0.36, 0.038, 0.012);
  box(wrench, bronze, 0, 0.114, 0, 0.073, 0.216, 0.063, 0.018);
  mesh(
    wrench,
    new T.TorusGeometry(0.063, 0.023, 8, 24, 4.63),
    steel,
    0,
    0.416,
    0,
  ).rotation.z = 2.36;
  const repair = pump(station),
    release = rescue(channel);
  cyl(post, bark, 0, 0.45, 0, 0.145, 0.17, 1.43, 18);
  cyl(post, bronze, 0, 1.125, 0, 0.149, 0.149, 0.095, 18);
  for (let j = 0; j < 5; j++)
    hoop(post, rope, 0, 0.29 + 0.039 * j, 0, 0.165, 0.025).rotation.x = -PI / 2;
  tube(
    post,
    rope,
    [
      [0.12, 0.37, 0],
      [0.51, 0.14, 0],
      [0.9, 0.34, 0],
    ],
    0.026,
  );
  box(post, bark, -0.28, 0.56, 0, 0.65, 0.11, 0.2, 0.02);
  cyl(post, bark, 0.9, 0.135, 0, 0.063, 0.084, 0.62);
  cyl(post, bronze, 0.9, 0.39, 0, 0.071, 0.071, 0.04);
  const kit = group(post, -0.426, 0.679, 0.046);
  box(kit, red, 0, 0, 0, 0.437, 0.33, 0.19, 0.045);
  box(kit, deep, 0, 0.179, 0, 0.21, 0.066, 0.09, 0.02);
  for (let s of [-1, 1])
    box(kit, steel, s * 0.124, 0, 0.089, 0.035, 0.326, 0.03);
  const lid = group(crate, 0, 0.531, -0.283);
  for (let i = -2; i <= 2; i++) {
    for (let s of [-1, 1])
      box(
        crate,
        i % 2 ? 0xae713e : 0xb77e4d,
        i * 0.218,
        0.314,
        s * 0.261,
        0.211,
        0.409,
        0.033,
      );
    box(crate, 0x5f3926, i * 0.218, 0.14, 0, 0.217, 0.033, 0.555);
    box(lid, 0xc39056, i * 0.218, 0.021, 0.281, 0.211, 0.068, 0.582);
  }
  for (let s of [-1, 1]) {
    box(crate, 0x8a522b, s * 0.526, 0.31, 0, 0.033, 0.406, 0.534);
    for (let z of [-0.278, 0.278])
      box(crate, deep, s * 0.42, 0.32, z, 0.065, 0.42, 0.03);
    for (let h of [0.196, 0.448])
      blob(crate, steel, s * 0.42, h, 0.293, 0.013, 0.013, 0.009);
    box(lid, deep, s * 0.42, 0.024, 0.28, 0.065, 0.081, 0.6);
  }
  box(lid, bronze, 0, -0.026, 0.576, 0.132, 0.16, 0.033, 0.012);
  const net = scoop(crate, 0, 0.365, 0);
  const skimmer = scoop(litter, 0, 0, 0);
  const bottle = group(litter, -0.56, 0.22, 0.21);
  bottle.rotation.z = 1.32;
  cyl(bottle, 0x70cde0, 0, 0, 0, 0.088, 0.088, 0.31);
  cyl(bottle, 0xe5f5ec, 0, 0, 0, 0.092, 0.092, 0.127);
  cyl(bottle, 0x70cde0, 0, 0.181, 0, 0.037, 0.084, 0.058);
  cyl(bottle, red, 0, 0.231, 0, 0.041, 0.041, 0.048);
  const cup = group(litter, 0.55, 0.224, 0.23);
  cup.rotation.z = -0.83;
  cyl(cup, red, 0, 0, 0, 0.112, 0.071, 0.222);
  cyl(cup, 0xf4ece0, 0, 0.116, 0, 0.121, 0.121, 0.038);
  box(tray, deep, 0, 0.124, 0, 1.89, 0.19, 0.64, 0.034);
  const plants = [],
    young = [];
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 0.55;
    cyl(tray, 0x9d4830, x, 0.32, 0, 0.157, 0.127, 0.221);
    cyl(tray, 0xc96a42, x, 0.411, 0, 0.17, 0.17, 0.062);
    cyl(tray, bark, x, 0.446, 0, 0.151, 0.151, 0.019);
    plants.push(shoot(tray, x, 0.45, j === 2));
    if (j === 0) {
      for (let k = 0; k < 6; k++)
        blob(
          plot,
          0x998978,
          x + 0.17 * sin(k),
          0.142,
          0.16 * cos(k),
          0.116,
          0.084 + 0.031 * sin(k),
          0.114,
          2,
        );
    } else {
      cyl(plot, 0x402d20, x, 0.147, 0, 0.173, 0.173, 0.026, 24);
      rod(
        plot,
        rope,
        V(x + 0.12, 0.12, -0.15),
        V(x + 0.12, 0.43, -0.15),
        0.013,
      );
      box(plot, bronze, x + 0.18, 0.39, -0.15, 0.134, 0.076, 0.015);
      young.push(shoot(plot, x, 0.16));
    }
  }
  // Contact shadows and rough shoreline edges.
  for (let i of [0, 4, 5, 7]) {
    const edge = group(landings[i]);
    for (let j = 0; j < 110; j++) {
      const a = 2.4 * j,
        r = 0.56 + 0.44 * cos(9.5 * j),
        x = 1.08 * r * cos(a),
        z = 0.83 * r * sin(a) - 0.16;
      const y = 0.214 * Math.sqrt(1 - r * r) - 0.058;
      blob(
        edge,
        [0x99714e, 0x553823, 0x855d3d][j % 3],
        x,
        y,
        z,
        0.018 + 0.033 * r,
        0.009,
        0.014 + 0.022 * r,
      );
    }
    for (let j = 0; j < 26; j++) {
      const x = 1.024 * cos(j * 2.4),
        z = 0.734 * sin(j * 2.4) - 0.16;
      blob(
        edge,
        j % 3 === 0 ? 0x866347 : 0x704f37,
        x,
        -0.018,
        z,
        0.061 + 0.088 * cos(j) ** 2,
        0.076,
        0.132,
      );
    }
    bake(edge);
  }
  shadow(crate, 0, 0, 1.86, 1.16, 0.72, 0.169);
  shadow(station, 0, 0, 2.8, 1.96, 0.51, 0.022);
  shadow(post, 0, 0, 1.02, 1.03, 0.52, 0.023);
  shadow(tray, 0, 0, 2.9, 1.23, 0.45, 0.023);
  for (let j = -1; j <= 1; j++)
    shadow(tray, j * 0.55, 0, 0.55, 0.49, 0.84, 0.224);
  for (let s of [-1, 1]) shadow(litter, s * 0.55, 0.2, 0.81, 0.66, 0.53, 0.157);
  const ring = mesh(
    scene,
    new T.RingGeometry(0.94, 1, 64),
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.77,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  ring.rotation.x = -PI / 2;
  shadow(channel, 0, 0, 1.42, 1.36, 0.42);
  let freed = null;
  const startTimes = new Map();
  const ease = (k, j, d = 0.55) => {
    const key = k * 10 + j;
    if (!has(k, j)) {
      startTimes.delete(key);
      return 0;
    }
    if (!startTimes.has(key)) startTimes.set(key, time);
    const u =
      reduce || step > k ? 1 : clamp((time - startTimes.get(key)) / d, 0, 1);
    return u * u * (3 - 2 * u);
  };
  let step, has, reduce, time;

  return (field, clock, studying, reduced = false) => {
    step = field.step;
    time = clock;
    reduce = reduced;
    has = (k, j) => step > k || (step === k && field.hits.includes(j));
    const grab = ease(0, 1);
    wrench.visible = grab < 1;
    wrench.position.y = 0.16 + 0.58 * grab;
    wrench.rotation.z = -0.37 + 0.37 * grab;
    repair(step > 1 ? 3 : step === 1 ? field.hits.length : 0, time, ease(1, 0));
    const lift = ease(2, 0);
    kit.visible = lift < 1;
    kit.position.y = 0.75 + 0.43 * lift;
    kit.position.z = 0.046 + 0.58 * lift;
    if (has(3, 2) && has(3, 0)) freed ??= time;
    else freed = null;
    release((j) => has(3, j), time, time - freed);
    const open = ease(4, 1, 0.84);
    lid.rotation.x = -1.53 * Math.min(1, open * 2);
    net.position.y = 0.33 + 0.38 * Math.max(0, open * 2 - 1);
    net.visible = step <= 4;
    skimmer.visible = false;
    [bottle, cup].forEach((item, j) => {
      const u = ease(5, j * 2, 0.75);
      item.visible = u < 1;
      item.position.y = 0.22 + 0.81 * u * u;
      item.position.z = 0.22 + 0.4 * u;
      if (u > 0 && u < 1) {
        skimmer.visible = true;
        skimmer.position.set(
          item.position.x + 0.234,
          item.position.y - 0.065,
          item.position.z,
        );
        skimmer.rotation.y = -0.57;
        skimmer.rotation.x = -0.16;
      }
    });
    for (let j = 0; j < 2; j++) {
      const take = ease(6, j);
      plants[j].visible = take < 1;
      plants[j].position.y = 0.45 + take * 0.49;
      young[j].visible = has(7, j + 1);
      young[j].position.y = 0.16 + 0.42 * (1 - ease(7, j + 1, 0.78));
    }
    ring.visible = field.active && !studying;
    if (ring.visible) {
      ring.position.copy(field.site.point).y = 0.069;
      ring.material.color.set(step % 2 ? 0xffbc48 : 0x55ddff);
      ring.scale.setScalar(1 + 0.049 * sin(time * 3));
    }
  };
}
