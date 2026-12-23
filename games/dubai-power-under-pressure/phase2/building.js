import { polishedStone, olive as plant, lobbyAccents } from "./interiors.js";
import * as T from "three";
import {
  group,
  V,
  box,
  mesh,
  cyl,
  blob,
  texture,
  bake,
  shadow,
  rod,
  tube,
  PI,
  TAU,
  rnd,
  cos,
  sin,
  mat,
} from "../../troubled-waters/world.js";
const basic = (color, map = null) => new T.MeshBasicMaterial({ color, map }),
  lit = basic(0xffebac);
const bronze = 0xb88751,
  frame = 0x493b30,
  teal = 0x165963,
  ink = 0x102e33,
  cream = 0xf0dfba;
export function grain(wood) {
  const map = texture(512, 512, (c, w, h) => {
    c.fillStyle = wood ? "#cb965f" : "#e9d7b9";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 19000; i++) {
      c.fillStyle = rnd() < 0.5 ? "#6436231a" : "#fff5db28";
      c.fillRect(
        rnd() * w,
        rnd() * h,
        wood ? rnd() * 85 : 1 + rnd() * 3,
        rnd() * 2
      );
    }
    for (let i = 0; i < 130; i++) {
      c.globalAlpha = 0.07 * rnd();
      c.strokeStyle = i % 2 ? "#633c22" : "#fff4bc";
      c.lineWidth = 1 + 5 * rnd();
      c.beginPath();
      const y = rnd() * w;
      for (let x = 0; x <= w; x += 4)
        c.lineTo(x, y + sin(x * 0.03) * rnd() * 2 + (wood ? 0 : x * 0.35));
      c.stroke();
    }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  map.repeat.set(4, 4);
  return new T.MeshStandardMaterial({ map, roughness: 0.61 });
}
export function sign(g, x, y, z, w, h, draw) {
  let canvas = texture(768, Math.round((768 * h) / w), draw);
  canvas.anisotropy = 4;
  return mesh(g, new T.PlaneGeometry(w, h), basic(0xffffff, canvas), x, y, z);
}
export function screen(g, x, y, z, w, h) {
  const m = sign(g, x, y, z, w, h, () => {}),
    map = m.material.map;
  return paint => {
    const { width, height } = map.image;
    paint(map.image.getContext("2d"), width, height);
    map.needsUpdate = true;
  };
}
function text(c, t, x, y, size, col = "#f4fff9") {
  c.fillStyle = col;
  c.font = "700 " + size + 'px "DM Sans", Arial';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(t, x, y);
}
export function windowWall(g, width, h, z) {
  box(g, frame, 0, 0.084, z, width, 0.168, 0.19);
  for (let i = -4; i <= 4; i++) {
    const x = (i * width) / 8;
    box(g, frame, x, h / 2, z, 0.055, h, 0.12);
    box(g, bronze, x + 0.026, h / 2, z + 0.01, 0.018, h, 0.135);
    if (Math.abs(i) % 3 === 0 && i !== 0) {
      const lattice = group(g, x, 0, z - 0.28);
      for (const s of [-1, 1]) {
        box(lattice, bronze, 0.315 * s, h / 2, 0, 0.055, h, 0.35);
        for (let j = 0; j < h / 0.27; j++) {
          const y = j * 0.27;
          rod(lattice, bronze, V(-0.3, y, 0), V(0.3, y + 0.65 * s, 0), 0.025);
        }
      }
    }
  }
}
export function floor(g, stone, w, d) {
  const m = box(g, stone, 0, -0.077, 0, w, 0.15, d);
  for (let i = -9; i <= 9; i++) {
    if (Math.abs(i) * 1.35 < d / 2)
      box(g, 0xcab596, 0, 0, i * 1.35, w, 0.001, 0.005);
    if (Math.abs(i) * 1.35 < w / 2)
      box(g, 0xcab596, i * 1.35, 0, 0, 0.005, 0.001, d);
  }
  m.receiveShadow = true;
}
function glazing(g, x, y, z, w, h, dy = 0) {
  const p = box(
    g,
    new T.MeshPhongMaterial({
      color: 0x7fcbd6,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    }),
    x,
    y,
    z,
    0.02,
    h,
    w
  );
  p.rotation.x = dy;
}
export function skyline(g, x, y, z, width) {
  const map = new T.Texture(document.getElementById("sky"));
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  const m = mesh(
    g,
    new T.PlaneGeometry(width, width * 0.5625),
    basic(0xffffff, map),
    x,
    y,
    z
  );
  m.userData.sky = true;
  return m;
}
function buildLobby(g, stone, oak) {
  const frozen = group(g);
  floor(frozen, stone, 14, 25.8);
  skyline(g, -2.55, 3.18, -16, 26);
  windowWall(frozen, 14, 8, -12.85);
  const left = group(frozen, -6.7, 0, 0);
  left.rotation.y = PI * 0.5;
  windowWall(left, 25.8, 8, 0);
  skyline(left, 0, 3.8, -10, 32);
  box(frozen, stone, 6.7, 3, 0, 0.2, 8, 25.8);
  box(frozen, stone, 0, 7.2, 0, 14, 0.18, 25.8);
  // Vertical fins catch the sun along the vestibule.
  for (let i = 0; i < 60; i++)
    box(
      frozen,
      i % 7 ? oak : bronze,
      6.51,
      3.45,
      -9 + i * 0.31,
      0.19,
      7,
      0.102
    );
  for (let j = 0; j < 5; j++) {
    const ring = mesh(
      frozen,
      new T.TorusGeometry(1.1 + j * 0.46, 0.032, 8, 84),
      lit,
      -2,
      5.35 + j * 0.33,
      -1.5
    );
    ring.rotation.x = PI / 2;
  }
  for (let k = 0; k < 3; k++) {
    const x = -4.73 + k * 0.92;
    box(frozen, teal, x, 0.33, 2, 0.92, 0.42, 0.89, 0.12);
    box(frozen, teal, x, 0.68, 1.62, 0.92, 0.61, 0.23, 0.11);
    shadow(frozen, x, 2, 1.6, 1.68);
  }
  plant(frozen, -3.43, -1.51, 3.53);
  lobbyAccents(frozen, oak, bronze, lit);
  plant(frozen, 4.95, 0.37, 2.45);
  box(frozen, stone, -2.89, 0.47, -5.18, 4.7, 0.94, 1, 0.16);
  box(frozen, oak, -2.89, 0.97, -5.18, 4.7, 0.09, 1.05, 0.04);
  box(frozen, lit, -2.89, 0.21, -4.672, 4.43, 0.022, 0.03);
  for (let j = 0; j < 2; j++) {
    const x = -3.75 + j * 1.88;
    box(frozen, ink, x, 1.22, -5.23, 0.57, 0.35, 0.046, 0.021);
    box(frozen, ink, x, 1.1, -5.23, 0.07, 0.22, 0.055);
  }
  const stair = group(frozen, 2.3, 0, -1.2);
  for (let i = 0; i < 20; i++) {
    const z = -0.15 - i * 0.3,
      h = 0.17 * (i + 1);
    box(stair, stone, 0, h - 0.115, z, 2.3, 0.23, 0.3);
    box(stair, oak, 0, h - 0.026, z + 0.02, 2.32, 0.05, 0.32);
    box(stair, lit, 0, h - 0.064, z + 0.153, 2.12, 0.013, 0.02);
  }
  for (const s of [-1, 1]) {
    const a = V(1.13 * s, 1.07, 0),
      b = V(1.13 * s, 4.47, -6);
    rod(stair, bronze, a, b, 0.034);
    rod(stair, frame, V(1.13 * s, 0.08, 0), V(1.13 * s, 3.48, -6), 0.049);
    glazing(stair, 1.13 * s, 2.25, -3, 6.38, 0.86, Math.atan2(3.4, 6));
    for (let i = 0; i <= 5; i++)
      rod(
        stair,
        bronze,
        V(s * 1.13, 0.08 + i * 0.68, -1.2 * i),
        V(s * 1.13, 1.07 + i * 0.68, -1.2 * i),
        0.024
      );
  }
  box(frozen, stone, 0, 3.27, -8.65, 14, 0.26, 2.9);
  const doors = [];
  box(frozen, stone, 2.3, 6.58, -9.74, 5, 1.13, 0.25);
  box(frozen, stone, 2.3, 3.34, -11.05, 2.5, 0.12, 2.9);
  // Open sightline through the upper doors into the meeting space.
  box(frozen, stone, 2.3, 6.09, -11.06, 2.6, 0.14, 2.73);
  box(frozen, stone, 2.3, 3.33, -12.49, 5, 0.14, 2.85);
  for (const s of [-1, 1]) {
    box(frozen, lit, 2.3 + s * 0.82, 6.005, -11.01, 0.033, 0.01, 2.7);
    box(frozen, oak, 2.3 + s * 0.52, 3.767, -12.16, 0.136, 0.696, 0.56);
    chair(frozen, 2.3 + s * 0.732, -11.446, Math.PI + 0.082 * s, 3.4);
  }
  box(frozen, oak, 2.3, 4.134, -12.16, 2.225, 0.077, 0.742, 0.037);
  box(frozen, bronze, 2.3, 5.323, -12.07, 1.831, 0.067, 0.061);
  box(frozen, lit, 2.3, 5.286, -12.07, 1.82, 0.019, 0.05);
  for (const s of [-1, 1])
    rod(
      frozen,
      frame,
      V(2.3 + s * 0.714, 5.36, -12.07),
      V(2.3 + s * 0.714, 6, -12.07),
      0.008
    );
  for (let s of [-1, 1]) {
    box(frozen, stone, 2.3 + 1.835 * s, 4.71, -9.74, 1.33, 2.62, 0.25);
    box(frozen, oak, 2.3 + 1.27 * s, 4.71, -10.98, 0.2, 2.62, 2.62);
    box(frozen, lit, 2.3 + 1.18 * s, 4.71, -9.58, 0.024, 2.62, 0.06);
    const slab = group(g, 2.3, 0, 0);
    doors.push([slab, s]);
    box(slab, teal, 0.59 * s, 4.72, -9.56, 1.18, 2.64, 0.06);
    for (const y of [3.5, 5.92])
      box(slab, bronze, 0.59 * s, y, -9.525, 1.16, 0.012, 0.022);
    box(slab, bronze, 0.04 * s, 4.71, -9.525, 0.023, 2.62, 0.025);
    for (let i = 0; i < 7; i++)
      box(
        slab,
        0x21696b,
        (0.92 + i * 0.028) * s,
        4.7,
        -9.522,
        0.009,
        2.38,
        0.013
      );
    for (let j = 0; j < 5; j++)
      box(frozen, lit, 2.3 + 1.14 * s, 3.54, -9.89 - 0.5 * j, 0.03, 0.03, 0.36);
  }
  // Cap the side rails on the upper landing.
  for (const s of [-1, 1]) {
    const length = s < 0 ? 8.12 : 3.48,
      x = 2.3 + s * (1.15 + length / 2);
    box(frozen, bronze, x, 4.416, -7.26, length, 0.04, 0.04);
    box(
      frozen,
      new T.MeshBasicMaterial({
        color: 0x388c8d,
        transparent: true,
        opacity: 0.21,
        depthWrite: false,
      }),
      x,
      3.91,
      -7.26,
      length,
      1,
      0.02
    );
    box(frozen, lit, x, 3.17, -7.19, length, 0.026, 0.02);
    for (let j = 0; j < length; j += 1.16)
      box(
        frozen,
        bronze,
        2.3 + s * (1.15 + j),
        3.897,
        -7.26,
        0.03,
        1.035,
        0.03
      );
  }
  sign(frozen, 2.3, 6.38, -9.57, 2, 0.64, (c, w, h) => {
    c.fillStyle = "#123338";
    c.fillRect(0, 0, w, h);
    text(c, "02", w * 0.5, h * 0.51, 165, "#ffce83");
  });
  // Touch console, slightly raked toward the player.
  const kiosk = group(frozen, -0.73, 0, 0.895);
  shadow(kiosk, 0, 0, 1.96, 1.25, 0.52);
  box(kiosk, bronze, 0, 0.439, 0, 1.02, 0.86, 0.48, 0.079);
  box(kiosk, ink, 0, 0.28, 0.244, 0.86, 0.041, 0.026);
  box(kiosk, lit, 0, 0.116, 0.245, 0.91, 0.016, 0.016);
  const pad = group(kiosk, 0, 1.123, 0.045);
  pad.rotation.x = -0.56;
  box(pad, bronze, 0, 0, 0, 1.36, 0.768, 0.097, 0.043);
  box(pad, ink, 0, 0, 0.039, 1.324, 0.733, 0.058, 0.032);
  const display = sign(pad, 0, 0, 0.071, 1.284, 0.697, (c, w, h) => {
    c.fillStyle = "#082830";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) {
      const y = 86 + i * 125,
        t = i === 1 ? "#ffbe5b" : "#7de2d2";
      text(c, "0" + (3 - i), 88, y, 49, t);
      c.strokeStyle = t;
      c.lineWidth = 4;
      c.beginPath();
      c.roundRect(168, y - 34, 359, 70, 26);
      c.stroke();
      for (let k = 0; k < (i === 1 ? 9 : 4 - i); k++) {
        c.fillStyle = t;
        c.fillRect(189 + 36 * k, y - 17, 27, 34);
      }
      text(c, [32, 91, 22][i] + "%", 640, y, 47, t);
    }
  });
  bake(frozen);
  return {
    touch: V(-0.73, 1.13, 1.019),
    screen: display,
    open(t) {
      for (const [slab, s] of doors) slab.position.x = 2.3 + s * 1.158 * t;
    },
  };
}
function chair(g, x, z, ang, height = 0) {
  const p = group(g, x, height, z);
  p.rotation.y = ang;
  shadow(p, 0, 0, 1.08, 1.13, 0.53);
  box(p, teal, 0, 0.465, 0, 0.51, 0.113, 0.51, 0.054);
  const back = group(p, 0, 0.681, 0.224);
  back.rotation.x = 0.145;
  box(back, teal, 0, 0, 0, 0.526, 0.485, 0.116, 0.055);
  box(back, 0x28676b, 0, 0.014, -0.052, 0.475, 0.409, 0.035, 0.016);
  box(back, 0x1a4850, 0, 0.002, 0.054, 0.433, 0.388, 0.025, 0.012);
  box(back, bronze, 0, 0.136, 0.07, 0.118, 0.009, 0.004);
  for (const side of [-1, 1]) {
    box(back, frame, 0.157 * side, -0.172, 0.056, 0.022, 0.163, 0.024, 0.009);
    box(p, frame, 0.157 * side, 0.393, 0, 0.022, 0.028, 0.402);
  }
  cyl(p, frame, 0, 0.246, 0, 0.032, 0.04, 0.34);
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5,
      tip = V(0.278 * cos(a), 0.075, 0.278 * sin(a));
    rod(p, frame, V(0, 0.153, 0), tip, 0.023);
    blob(p, ink, tip.x, 0.046, tip.z, 0.043, 0.046, 0.043);
  }
  for (let s of [-1, 1]) {
    box(p, frame, 0.261 * s, 0.536, 0.033, 0.021, 0.19, 0.042);
    box(p, 0x274348, 0.261 * s, 0.644, 0.03, 0.047, 0.032, 0.277, 0.014);
  }
}
function thermalMaterial(heat) {
  const m = new T.ShaderMaterial({
    uniforms: { source: { value: heat } },
    vertexShader: `varying vec3 pos; varying vec3 n;
 void main(){ vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 pos=(modelMatrix*p).xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader: `uniform float source;varying vec3 pos; varying vec3 n;
 void main(){float s=source+.057*n.y+.034*n.x+.026*sin(pos.x*2.4+pos.z*1.61);
 s+=.013*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 if(source>.7) s+=.055*sin(pos.x*2.43)-.049*pos.y;
 if(source>.3&&source<.5)s+=.081*cos(pos.z*1.44)*smoothstep(.1,2.,pos.y);
 if(source>.55 && source<.61){vec2 q=(pos.xz-vec2(-1.0,.15))*vec2(.83,1.24);s+=.48*exp(-dot(q,q)*1.56);}
 vec3 a=mix(vec3(.12,.86,1.),vec3(.12,.05,.39),smoothstep(.0,.25,s));
 a=mix(a,vec3(.69,.09,.67),smoothstep(.22,.5,s));
 a=mix(a,vec3(1.,.29,.2),smoothstep(.48,.71,s));
 a=mix(a,vec3(1.,.89,.15),smoothstep(.7,.92,s));
 a=mix(a,vec3(1.,1.,.84),smoothstep(.91,1.05,s));
 gl_FragColor=vec4(a,1.);}`,
  });
  return m;
}
function buildRoom(g, stone, oak) {
  const frozen = group(g);
  const roomFloor = group(frozen, 0, 0, 2.7);
  floor(roomFloor, stone, 11, 12.3);
  const sky = skyline(g, 1.14, 1.92, -12.3, 20);
  box(frozen, stone, 0, 3.62, 2.7, 11, 0.22, 12.3);
  box(frozen, stone, -5.27, 1.8, 2, 0.22, 3.6, 14);
  box(frozen, oak, 5.04, 1.8, 2, 0.21, 3.6, 14);
  windowWall(frozen, 10.5, 3.56, -3.41);
  const shades = group(g, 0, 3.42, -3.25);
  const fabric = texture(128, 128, c => {
    c.fillStyle = "#fff9f3";
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 128; i += 3) {
      c.fillStyle = "#93693032";
      c.fillRect(i, 0, 1, 128);
      c.fillStyle = "#8b632623";
      c.fillRect(0, i, 128, 1);
    }
  });
  fabric.wrapS = fabric.wrapT = T.RepeatWrapping;
  fabric.repeat.set(2, 4);
  const shadeCloth = new T.MeshStandardMaterial({
    map: fabric,
    color: 0xffe5c2,
    transparent: true,
    opacity: 0.71,
    emissive: 0x5e4429,
    side: T.FrontSide,
  });
  for (const s of [-1, 1]) {
    box(frozen, lit, s * 3.928, 3.499, 0.771, 0.031, 0.018, 8.5);
    box(frozen, bronze, s * 3.98, 3.492, 0.771, 0.015, 0.029, 8.5);
  }
  for (let i = 0; i < 9; i++)
    box(frozen, oak, 0, 3.475, -3.1 + i * 0.081, 10.05, 0.07, 0.046);
  for (let i = -4; i < 4; i++) {
    const x = ((i + 0.5) * 10.5) / 8;
    const blind = box(shades, shadeCloth, x, -0.5, 0, 1.294, 1, 0.018);
    blind.castShadow = true;
    const rail = box(shades, bronze, x, -1, 0.012, 1.305, 0.028, 0.044);
    rail.userData.rail = true;
    cyl(frozen, cream, x, 3.431, -3.245, 0.069, 0.069, 1.302, 24).rotation.z =
      PI / 2;
  }
  plant(frozen, -3.955, -1.69, 2.53);
  plant(frozen, 3.92, -2.28, 2.05);
  const top = group(frozen, -0.7, 0, -0.04);
  shadow(top, 0, 0, 6.02, 2.79, 0.49);
  for (let i of [-1, 1]) {
    cyl(top, oak, i * 1.02, 0.37, 0, 0.291, 0.319, 0.7, 48);
    cyl(top, bronze, i * 1.02, 0.064, 0, 0.331, 0.331, 0.069, 44);
    for (let j = 0; j < 34; j++)
      cyl(
        top,
        0x97603b,
        i * 1.02 + 0.304 * cos((j * TAU) / 34),
        0.399,
        0.304 * sin((j * TAU) / 34),
        0.009,
        0.012,
        0.612,
        7
      );
  }
  const desk = box(top, oak.clone(), 0, 0.759, 0, 4, 0.84, 1.66, 0.405);
  desk.scale.y = 0.098;
  desk.userData.heat = 0.58;
  const sunshine = { value: 1 };
  // Afternoon light through an opening between two facade screens.
  desk.material.onBeforeCompile = shader => {
    shader.uniforms.exposureToSun = sunshine;
    shader.vertexShader =
      "varying vec3 surfacePoint;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\nsurfacePoint=(modelMatrix*vec4(transformed,1.)).xyz;"
      );
    shader.fragmentShader =
      "varying vec3 surfacePoint;uniform float exposureToSun;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   vec2 q=surfacePoint.xz-vec2(-1.,.15);
   float pane=abs(q.x-.38*q.y);
   float band=1.-smoothstep(.72,.80,pane);
   float direct=band*(1.-smoothstep(.12,.19,abs(pane-.43))*.13);
   outgoingLight+=diffuseColor.rgb*vec3(1.32,1.09,.74)*exposureToSun*direct;
   #include <opaque_fragment>`
      );
  };
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      chair(top, (j - 1) * 1.195, 1.125 * s, s === 1 ? 0 : PI);
    const notebook = group(top, 1.18 * s, 0.817, 0.263 * s);
    notebook.rotation.y = s * 0.25;
    box(notebook, 0x172638, 0, 0, 0, 0.328, 0.031, 0.211, 0.01);
    box(notebook, cream, 0, 0, 0.103, 0.301, 0.019, 0.007);
    box(notebook, bronze, 0.094, 0, 0, 0.009, 0.034, 0.214);
    cyl(top, frame, 1.15 * s, 3.22, 0.37, 0.008, 0.008, 0.56);
  }
  box(top, bronze, 0, 2.94, 0.37, 2.95, 0.059, 0.076, 0.029);
  box(top, lit, 0, 2.909, 0.37, 2.91, 0.009, 0.058).userData.heat = 0.82;
  const vent = group(g, -0.43, 2.87, -2.99);
  box(vent, cream, 0, 0.25, 0, 2.86, 0.656, 0.97);
  box(vent, frame, 0, 0.032, 0.49, 2.61, 0.24, 0.036).userData.heat = 0.01;
  for (let k = 0; k < 5; k++)
    box(
      vent,
      0x82a7a5,
      0,
      -0.04 + k * 0.04,
      0.517,
      2.56,
      0.014,
      0.056
    ).userData.heat = 0.093;
  const wall = group(frozen, 2.59, 0, 1.48);
  box(wall, stone, 0, 1.75, -0.098, 1.68, 3.5, 0.196);
  for (let k = 0; k < 6; k++)
    box(wall, 0xb89c76, 0, k * 0.745, 0.001, 1.679, 0.005, 0.005);
  box(wall, bronze, -0.827, 1.76, 0, 0.03, 3.51, 0.021);
  box(wall, bronze, -0.39, 1.286, 0.034, 0.349, 0.397, 0.074, 0.036);
  box(wall, ink, -0.39, 1.286, 0.064, 0.333, 0.381, 0.061, 0.028);
  const read = screen(wall, -0.39, 1.336, 0.096, 0.288, 0.21);
  const controls = [];
  for (const i of [-1, 1]) {
    const x = -0.39 + i * 0.076;
    const key = group(wall, x, 1.175, 0.101);
    box(key, 0x2c454c, 0, 0, 0, 0.136, 0.069, 0.018, 0.009);
    sign(key, 0, 0, 0.01, 0.129, 0.061, (c, w, h) => {
      c.fillStyle = "#294047";
      c.fillRect(0, 0, w, h);
      text(c, i > 0 ? "+" : "−", w / 2, h / 2, 320);
    });
    controls.push(key);
  }
  box(wall, bronze, -0.39, 0.972, 0.029, 0.219, 0.146, 0.058, 0.013);
  const rocker = group(wall, -0.39, 0.972, 0.06);
  box(rocker, cream, 0, 0, 0, 0.197, 0.121, 0.025, 0.012);
  for (let j = -1; j <= 1; j++)
    box(rocker, frame, 0, j * 0.02, 0.014, 0.071, 0.007, 0.005);
  const updateSet = n =>
    read((c, w, h) => {
      c.fillStyle = "#04191e";
      c.fillRect(0, 0, w, h);
      text(c, "❄", w / 2, 117, 124, "#90e8fe");
      text(c, n + "°C", w / 2, 343, 256, "#b4faff");
    });
  updateSet(18);
  bake(frozen);
  const colors = new Map(),
    surfaces = [];
  g.traverse(m => {
    if (!m.isMesh) return;
    const c = m.material.color?.getHex();
    const t =
      m.userData.heat ??
      (m === sky
        ? 0.755
        : [teal, 0x28676b].includes(c)
          ? 0.23
          : c === bronze
            ? 0.45
            : 0.395);
    if (!colors.has(t)) colors.set(t, thermalMaterial(t));
    surfaces.push([m, m.material, colors.get(t)]);
  });
  return {
    sunshine,
    shades,
    feed(t) {
      const length = 0.053 + 2.54 * t;
      shades.scale.y = length;
      fabric.repeat.y = length * 1.6;
      fabric.offset.y = -fabric.repeat.y;
      for (const m of shades.children)
        if (m.userData.rail) m.scale.y = 0.028 / length;
    },
    updateSet,
    controls,
    rocker,
    thermal(enable) {
      for (const [m, a, b] of surfaces) m.material = enable ? b : a;
    },
  };
}

export function building(scene) {
  const stone = grain(false),
    oak = grain(true),
    lobby = group(scene),
    room = group(scene);
  const directory = buildLobby(lobby, stone, oak),
    office = buildRoom(room, stone, oak);
  for (const g of [lobby, room])
    g.traverse(m => {
      if (!m.isMesh || m.material.transparent || m.material.isMeshBasicMaterial)
        return;
      m.receiveShadow = true;
      if (m.position.y < 3.49 || m.isInstancedMesh) m.castShadow = true;
    });
  room.visible = false;
  scene.background = new T.Color(0xffecd0);
  const sun = new T.DirectionalLight(0xffd397, 3.27);
  const polish = [
    polishedStone(lobby, 14, 25.8, 0),
    polishedStone(room, 11, 12.3, 2.7),
  ];
  const warm = new T.PointLight(0xffb85b, 6.6, 5.4);
  warm.position.set(-2.81, 2.39, -2.6);
  lobby.add(warm);
  const bounce = new T.PointLight(0xffd79c, 2.2, 4.6);
  bounce.position.set(0.3, 2.51, 1.62);
  room.add(bounce);
  const brass = mat(bronze);
  brass.metalness = 0.22;
  brass.roughness = 0.335;
  sun.position.set(-4.1, 5.55, -11);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 0.1,
    far: 32,
  });
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.013;
  sun.shadow.bias = -0.00024;
  sun.shadow.radius = 2;
  const fill = new T.DirectionalLight(0xffedd8, 0.92);
  fill.position.set(3, 5, 5);
  scene.add(
    sun,
    sun.target,
    fill,
    new T.HemisphereLight(0xe0f2ff, 0xd69d76, 1.35)
  );
  return { lobby, room, directory, office, sun, polish };
}
