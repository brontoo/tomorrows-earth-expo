import * as T from "three";
import {
  V,
  box,
  cyl,
  mesh,
  group,
  blob,
  rod,
  shadow,
  bake,
  PI,
  sin,
  cos,
} from "../../troubled-waters/world.js";
import { grain, sign, screen, windowWall, floor, skyline } from "./building.js";
import { olive, polishedStone } from "./interiors.js";
import { desks, loads, lightAt, daylight } from "./audit-model.js";
import { mix } from "./motion.js";
const ink = 0x152932,
  steel = 0x435864,
  brass = 0xbc8545,
  navy = 0x103840,
  ivory = 0xf4e6c9;
const basic = color => new T.MeshBasicMaterial({ color }),
  mint = basic(0x77f7df),
  amber = basic(0xffc075),
  white = basic(0xfff6db);
const location = [0, -5, 0, 5],
  spacing = 1.33;
export function station(n) {
  return location[n];
}
export const target = (area, i) =>
  V(
    location[area] + (i - 1) * spacing,
    [1.21, 1.27, 1.18, 1.47][area],
    area === 3 ? -0.45 : 0.22
  );
function txt(c, value, x, y, size, color = "#ffffff") {
  c.fillStyle = color;
  c.font = "bold " + size + 'px "DM Sans",sans-serif';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(value, x, y);
}
function plate(c, w, h, bg = "#09232b") {
  const f = c.createLinearGradient(0, 0, w, h);
  f.addColorStop(0, bg);
  f.addColorStop(1, "#092431");
  c.fillStyle = f;
  c.fillRect(0, 0, w, h);
}
function zone(g, x, y, z, n) {
  const tag = group(g, x, y, z);
  box(tag, ink, 0, 0, 0, 0.89, 0.29, 0.043, 0.018);
  sign(tag, 0, 0, 0.023, 0.848, 0.25, (c, w, h) => {
    plate(c, w, h);
    txt(c, "0" + n, w * 0.5, h * 0.5, 158, "#ffe1a6");
  });
}
function ribbon(g, x, y, z, w) {
  box(g, brass, x, y, z, w, 0.055, 0.089);
  box(g, white, x, y - 0.03, z + 0.009, w - 0.03, 0.024, 0.077);
  for (const d of [-1, 1])
    rod(g, ink, V(x + d * w * 0.33, y, z), V(x + d * w * 0.33, 3.72, z), 0.006);
}
function reading(draw, label, sub, ratio, color = "#72ecd6") {
  draw((c, w, h) => {
    plate(c, w, h);
    txt(c, label, w / 2, h * 0.34, Math.min(h * 0.39, 144), color);
    txt(c, sub, w / 2, h * 0.66, Math.min(h * 0.2, 69), "#f6eddb");
    c.fillStyle = "#325259";
    c.fillRect(62, h * 0.85, w - 124, 15);
    c.fillStyle = color;
    c.fillRect(62, h * 0.85, (w - 124) * ratio, 15);
  });
}
function corridor(scene, stone, oak) {
  const room = group(scene),
    g = group(room);
  floor(g, stone, 9, 16);
  box(g, stone, 0, 3.74, 0, 9, 0.19, 16);
  const glass = group(g, -3.32, 0, 0);
  glass.rotation.y = PI / 2;
  windowWall(glass, 16, 3.7, 0);
  const backdrop = skyline(glass, 1, 2, -8, 49);
  box(g, stone, 2.95, 1.85, 0, 0.15, 3.7, 16);
  for (let i = 0; i < 80; i++) {
    const z = -7.9 + i * 0.2;
    box(g, i % 10 ? oak : brass, 2.835, 1.84, z, 0.103, 3.68, 0.069);
  }
  box(g, stone, 0, 1.85, -7.61, 8, 3.7, 0.22);
  for (let j = 0; j < 2; j++) {
    const x = -1.55 + 2.8 * j;
    box(g, navy, x, 1.38, -7.44, 2.11, 2.76, 0.13, 0.025);
    for (const k of [-1, 1]) {
      box(g, steel, x + 0.46 * k, 1.25, -7.36, 0.915, 2.49, 0.045);
      box(g, brass, x + 0.038 * k, 1.25, -7.334, 0.033, 2.45, 0.015);
    }
    zone(g, x, 2.95, -7.4, 3);
  }
  for (const x of [-2.22, 1.77]) {
    box(g, brass, x, 0.002, 0, 0.023, 0.003, 15.5);
    box(g, navy, x, 3.631, 0, 0.182, 0.045, 15.8);
  }
  const fixture = basic(0xfff2c7);
  for (let i = 0; i < 6; i++) {
    const z = 4.4 - i * 2.02;
    for (const x of [-2.22, 1.77]) {
      box(g, fixture, x, 3.6, z, 0.127, 0.034, 1.72);
    }
    box(g, navy, -0.23, 3.545, z, 1.58, 0.125, 0.45, 0.042);
    box(g, fixture, -0.23, 3.474, z, 1.44, 0.037, 0.372, 0.018);
  }
  olive(g, -2.52, -3.68, 2.48);
  for (const z of [-4.4, 2.82]) {
    box(g, oak, 2.27, 0.366, z, 0.842, 0.115, 2.2, 0.044);
    box(g, navy, 2.27, 0.485, z, 0.814, 0.152, 2.22, 0.069);
    for (const s of [-1, 1])
      box(g, brass, 2.32, 0.159, z + s * 0.775, 0.654, 0.317, 0.065);
  }
  // A calibrated lux meter on a floor pedestal, with a frosted sensor.
  const p = group(g, 0.82, 0, 0);
  shadow(p, 0, 0, 1.32, 0.95, 0.57);
  box(p, navy, 0, 0.057, 0, 0.706, 0.113, 0.509, 0.04);
  box(p, brass, 0, 0.497, 0, 0.336, 0.924, 0.198, 0.071);
  box(p, ink, 0, 1.199, 0, 0.891, 0.631, 0.165, 0.068);
  box(p, brass, 0, 1.199, 0.07, 0.867, 0.603, 0.061, 0.026);
  const draw = screen(p, 0, 1.244, 0.102, 0.798, 0.433);
  for (const i of [-1, 0, 1])
    box(
      p,
      i ? steel : mint,
      i * 0.217,
      0.993,
      0.101,
      0.18,
      0.042,
      0.022,
      0.009
    );
  cyl(p, ink, 0, 1.522, 0, 0.089, 0.089, 0.059, 32);
  blob(p, ivory, 0, 1.557, 0, 0.086, 0.068, 0.086, 3);
  const lamp = new T.PointLight(0xffdfa3, 8, 8);
  lamp.position.set(0, 3.05, 1.02);
  room.add(lamp);
  const trim = polishedStone(room, 8, 15, 0);
  bake(g);
  finish(g);
  let last = "";
  return {
    room,
    trim,
    update(s, cloud, response) {
      const ambient = Math.round(mix(daylight, 180, cloud));
      const setpoint = lightAt(s.level, ambient, s.automatic).percent;
      const light = lightAt(mix(s.level, setpoint, response), ambient);
      lamp.intensity = 0.35 + light.percent * 0.091;
      fixture.color.setRGB(
        0.11 + (0.89 * light.percent) / 100,
        0.114 + (0.798 * light.percent) / 100,
        0.102 + (0.598 * light.percent) / 100
      );
      backdrop.material.color.setScalar(1 - cloud * 0.57);
      const label = light.lux + " lx",
        sub = Math.round(light.percent) + "%   /   " + light.power + " W";
      if (label + sub !== last) {
        reading(
          draw,
          label,
          sub,
          light.percent / 100,
          light.lux >= 500 && light.lux <= 530 ? "#76ffdf" : "#ffcc76"
        );
        last = label + sub;
      }
      return light;
    },
  };
}
function desktop(g, live, i) {
  const p = group(g, target(1, i).x, 0, 0);
  const frame = group(p, 0, 1.278, 0);
  box(frame, ink, 0, 0, 0, 1.18, 0.736, 0.081, 0.037);
  box(frame, steel, 0, -0.337, 0.032, 1.141, 0.041, 0.022, 0.008);
  const panel = screen(frame, 0, 0.018, 0.043, 1.119, 0.624);
  const led = box(
    group(live, p.position.x, 1.278, 0),
    mint,
    0.48,
    -0.34,
    0.054,
    0.039,
    0.008,
    0.003
  );
  box(p, steel, 0, 0.931, -0.042, 0.113, 0.341, 0.067, 0.018);
  box(p, steel, 0, 0.803, -0.039, 0.435, 0.027, 0.259, 0.014);
  box(p, ink, 0, 0.791, 0.351, 0.627, 0.029, 0.218, 0.014);
  for (let row = 0; row < 4; row++)
    for (let n = 0; n < 14; n++)
      box(
        p,
        steel,
        (n - 6.5) * 0.042,
        0.81,
        0.287 + row * 0.043,
        0.036,
        0.016,
        0.031
      );
  blob(p, ink, 0.448, 0.797, 0.356, 0.059, 0.033, 0.093, 2);
  shadow(p, 0, 0, 1.55, 0.88, 0.47, 0.774);
  // A thin sweep follows the live transfer trace without repainting the canvas.
  const pulse =
    i === 1
      ? box(live, mint, p.position.x, 1.333, 0.046, 0.007, 0.257, 0.002)
      : null;
  const label = ["A", "B", "C"][i];
  const draw = sleep =>
    panel((c, w, h) => {
      plate(c, w, h, i === 1 ? "#115b60" : "#15526b");
      if (sleep) {
        c.fillStyle = "#0a1920";
        c.fillRect(0, 0, w, h);
        txt(c, "☾", w * 0.5, h * 0.4, 93, "#85b5ba");
        txt(c, "5 W", w * 0.5, h * 0.72, 53, "#aad8d6");
        return;
      }
      if (i === 1) {
        for (let x = 0; x < 37; x++) {
          const v =
            53 + 103 * (0.5 + 0.5 * sin(x * 0.73)) * Math.abs(cos(x * 0.122));
          c.fillStyle = x < 25 ? "#50f5d2" : "#398080";
          c.fillRect(85 + 16 * x, h * 0.44 - v * 0.5, 10, v);
        }
        txt(c, "↑   68%   /   145 W", w * 0.5, h * 0.8, 49);
      } else {
        const grad = c.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, i ? "#663e66" : "#064154");
        grad.addColorStop(1, i ? "#ed9969" : "#35bcb4");
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);
        c.fillStyle = "#ffe19c";
        c.beginPath();
        c.arc(543, 127, 76, 0, 2 * PI);
        c.fill();
        for (let z = 0; z < 4; z++) {
          c.beginPath();
          c.moveTo(0, h);
          for (let x = 0; x < w + 10; x += 10)
            c.lineTo(x, h * 0.57 + z * 51 + 49 * sin(x * 0.006 + z + i));
          c.lineTo(w, h);
          c.fillStyle = ["#388285", "#215d6a", "#163e51", "#0b2839"][z];
          c.fill();
        }
        txt(c, desks[i].idle + " min", 172, 118, 70);
        txt(c, desks[i].watts + " W", 172, 202, 45, "#ffd88b");
      }
      txt(c, label, 711, 51, 55);
    });
  let last;
  return (s, time) => {
    if (pulse)
      pulse.position.x = p.position.x - 0.45 + 0.89 * ((time * 0.45) % 1);
    if (last !== s.asleep[i]) {
      last = s.asleep[i];
      draw(last);
      led.material = last ? amber : mint;
    }
  };
}
function appliance(g, live, i) {
  const x = target(2, i).x,
    p = group(g, x, 0, 0);
  shadow(p, 0, 0, 1.32, 0.92, 0.53, 0.775);
  if (i === 0) {
    for (const s of [-1, 1]) {
      rod(
        p,
        ink,
        V(0.33 * s, 1, -0.146),
        V(0.44 * s, 1.61, -0.146),
        0.021,
        0.013
      );
      cyl(p, brass, 0.33 * s, 1, -0.146, 0.036, 0.036, 0.071);
    }
    box(p, navy, 0, 0.911, 0, 0.873, 0.236, 0.475, 0.058);
    box(p, ink, 0, 0.909, 0.219, 0.805, 0.153, 0.055, 0.025);
    for (let j = 0; j < 7; j++)
      box(
        p,
        j % 3 ? mint : amber,
        -0.27 + 0.09 * j,
        0.914,
        0.248,
        0.041,
        0.018,
        0.01
      );
    for (let j = 0; j < 3; j++) {
      const wave = mesh(
        p,
        new T.TorusGeometry(0.074 + j * 0.065, 0.012, 6, 21, PI * 0.51),
        mint,
        0,
        1.123,
        0.051
      );
      wave.rotation.z = PI * 0.245;
    }
  } else if (i === 1) {
    box(p, navy, 0, 0.942, 0, 0.911, 0.311, 0.588, 0.041);
    box(p, ivory, 0, 1.207, -0.038, 0.98, 0.29, 0.582, 0.047);
    box(p, steel, 0, 1.378, -0.032, 0.888, 0.057, 0.57, 0.021);
    box(p, ink, 0, 1.118, 0.26, 0.609, 0.091, 0.046, 0.009);
    box(p, ivory, 0, 1.102, 0.319, 0.457, 0.018, 0.19);
    box(p, ink, 0.267, 1.249, 0.261, 0.271, 0.071, 0.024);
  } else {
    box(p, steel, 0, 1.105, 0, 0.604, 0.654, 0.418, 0.05);
    for (let j = 0; j < 3; j++) {
      box(p, ink, (j - 1) * 0.18, 1.119, 0.201, 0.167, 0.536, 0.055, 0.02);
      box(p, mint, (j - 1) * 0.18, 1.274, 0.231, 0.057, 0.013, 0.014);
      for (let k = 0; k < 6; k++)
        box(
          p,
          steel,
          (j - 1) * 0.18,
          0.927 + 0.029 * k,
          0.234,
          0.099,
          0.009,
          0.009
        );
    }
  }
  const meter = group(live, x, 0, 0.577);
  box(meter, navy, 0, 0.885, 0, 0.631, 0.295, 0.103, 0.033);
  const draw = screen(meter, 0, 0.887, 0.053, 0.558, 0.218);
  let last = "";
  return s => {
    const label = s.metered[i]
      ? (i === 1 && s.eco ? 2 : loads[i].watts) + " W"
      : "– –";
    if (last === label) return;
    last = label;
    draw((c, w, h) => {
      plate(c, w, h);
      txt(c, label, w / 2, h / 2, 168, s.metered[i] ? "#83f8d8" : "#fdeccc");
    });
  };
}
function services(g) {
  const lamps = [];
  for (let i = 0; i < 3; i++) {
    const x = target(3, i).x,
      p = group(g, x, 0, -0.96);
    box(p, ink, 0, 1.335, 0, 1.277, 2.67, 0.199, 0.04);
    if (i === 0) {
      for (let s of [-1, 1]) {
        box(p, steel, s * 0.277, 1.068, 0.12, 0.55, 2.14, 0.04);
        box(p, brass, s * 0.275, 1.01, 0.178, 0.46, 0.049, 0.064);
      }
      sign(p, 0, 2.348, 0.109, 1.11, 0.339, (c, w, h) => {
        c.fillStyle = "#07834f";
        c.fillRect(0, 0, w, h);
        txt(c, "EXIT    ←", w / 2, h / 2, 141);
      });
      box(p, mint, 0, 0.142, 0.159, 0.978, 0.036, 0.048);
    } else if (i === 1) {
      box(p, navy, 0, 1.346, 0.094, 1.123, 2.51, 0.082);
      const colors = [0xfebc58, 0x75f0dc, 0xe78e4c].map(basic);
      lamps.push(...colors);
      for (let j = 0; j < 8; j++) {
        mesh(
          p,
          new T.TorusGeometry(0.266, 0.017, 8, 52),
          colors[j % 3],
          0.189 * sin(j * 0.92),
          0.525 + j * 0.245,
          0.177 + j * 0.005
        );
      }
    } else {
      box(p, steel, 0, 1.318, 0.174, 1.061, 2.436, 0.158, 0.046);
      for (let j = 0; j < 7; j++) {
        const y = 0.36 + j * 0.296;
        box(p, ink, 0, y, 0.259, 0.938, 0.26, 0.061, 0.014);
        for (let k = 0; k < 4; k++)
          box(
            p,
            steel,
            -0.133,
            y - 0.063 + 0.041 * k,
            0.297,
            0.523,
            0.018,
            0.008
          );
        for (let k = 0; k < 3; k++)
          box(
            p,
            k === 2 ? amber : mint,
            0.23 + k * 0.071,
            y,
            0.303,
            0.034,
            0.047,
            0.01
          );
      }
      box(p, mint, 0, 2.344, 0.262, 0.94, 0.027, 0.016);
    }
  }
  const original = lamps.map(m => m.color.clone());
  return s =>
    lamps.forEach((m, i) =>
      m.color.copy(original[i]).multiplyScalar(s.trim ? 0.036 : 1)
    );
}
function finish(g) {
  g.traverse(m => {
    if (!m.isMesh || m.material.transparent || m.material.isMeshBasicMaterial)
      return;
    m.receiveShadow = true;
    m.castShadow = m.position.y < 3.6 || m.isInstancedMesh;
  });
}
function studio(scene, stone, oak) {
  const room = group(scene),
    g = group(room),
    updates = [];
  floor(g, stone, 17, 17);
  box(g, stone, 0, 3.794, 1, 17, 0.175, 16);
  skyline(g, -1.4, 2.68, -15, 33);
  windowWall(g, 17, 3.74, -3.67);
  for (const x of [-7.91, -2.5, 2.5, 7.91]) {
    box(g, oak, x, 1.841, -1.49, 0.271, 3.715, 4.38);
    for (const s of [-1, 1])
      box(g, brass, x + s * 0.112, 1.82, 0.722, 0.021, 3.64, 0.044);
    box(g, white, x, 1.819, 0.709, 0.05, 3.58, 0.029);
  }
  for (const x of [-5, 0, 5]) {
    ribbon(g, x, 2.985, -0.149, 3.736);
    for (const s of [-1, 1])
      box(g, brass, x + s * 1.943, 0.002, 1.3, 0.02, 0.005, 9);
    if (x === 5) continue;
    box(g, oak, x, 0.722, 0.061, 4.392, 0.104, 1.168, 0.049);
    box(g, brass, x, 0.643, 0.062, 4.307, 0.06, 1.055);
    for (const s of [-1, 1])
      box(g, navy, x + s * 1.795, 0.32, 0.041, 0.222, 0.64, 0.976, 0.081);
    shadow(g, x, 0, 5.166, 2.33, 0.54);
  }
  olive(g, -6.71, -2.31, 2.42);
  olive(g, 1.64, -2.22, 2.79);
  for (let i = 0; i < 3; i++)
    updates.push(desktop(g, room, i), appliance(g, room, i));
  updates.push(services(g));
  const trim = polishedStone(room, 17, 17, 0);
  bake(g);
  finish(g);
  return {
    room,
    trim,
    update: (s, time) => updates.forEach(update => update(s, time)),
  };
}
export function environments(scene) {
  const stone = grain(false),
    oak = grain(true);
  const hall = corridor(scene, stone, oak),
    floor3 = studio(scene, stone, oak);
  hall.room.visible = floor3.room.visible = false;
  return { hall, floor3 };
}
