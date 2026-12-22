import { beach, egret } from "./terrain.js";
import { grove } from "./habitat.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const { sin, cos, PI, abs, min, max, sqrt, atan2, exp, hypot } = Math,
  TAU = 2 * PI,
  clamp = T.MathUtils.clamp,
  V = (...v) => new T.Vector3(...v),
  Y = V(0, 1, 0),
  smooth = (rate, d) => 1 - exp(-rate * d),
  mix = (a, b, t) => a + (b - a) * t;
let seed = 77;
export const rnd = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296,
  range = (a, b) => mix(a, b, rnd()),
  pick = (a) => a[Math.floor(rnd() * a.length)];
export function put(p, o, x = 0, y = 0, z = 0) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
export const group = (p, ...xyz) => put(p, new T.Group(), ...xyz);
const geometries = {},
  materials = {};
export function mat(c) {
  return c?.isMaterial
    ? c
    : (materials[c] ??
        (materials[c] = new T.MeshStandardMaterial({
          color: c,
          roughness: 0.8,
        })));
}
export function mesh(p, g, c, x = 0, y = 0, z = 0) {
  return put(p, new T.Mesh(g, mat(c)), x, y, z);
}
export function blob(p, c, x, y, z, a, b, d, detail = 1) {
  const geo = (geometries["b" + detail] ??= new T.SphereGeometry(
    1,
    8 * detail,
    6 * detail,
  ));
  let m = mesh(p, geo, c, x, y, z);
  m.scale.set(a, b, d);
  return m;
}
export function box(p, c, x, y, z, w, h, d, r = 0) {
  const g = r
    ? new RoundedBoxGeometry(w, h, d, 2, r)
    : (geometries.cube ??= new T.BoxGeometry());
  let m = mesh(p, g, c, x, y, z);
  if (!r) m.scale.set(w, h, d);
  return m;
}
export function cyl(p, c, x, y, z, rt, rb, h, n = 12) {
  return mesh(p, new T.CylinderGeometry(rt, rb, h, n), c, x, y, z);
}
export function span(m, a, b, r) {
  let v = b.clone().sub(a);
  m.position.lerpVectors(a, b, 0.5);
  m.scale.set(r, v.length(), r);
  m.quaternion.setFromUnitVectors(Y, v.normalize());
  return m;
}
export function rod(p, c, a, b, r, e = r, n = 8) {
  let k = n + ":" + (e / r).toFixed(1),
    g = (geometries[k] ??= new T.CylinderGeometry(e / r, 1, 1, n));
  return span(mesh(p, g, c), a, b, r);
}
export function tube(p, c, points, r) {
  return mesh(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map((a) => V(...a))),
      12,
      r,
      7,
    ),
    c,
  );
}
export function bake(g) {
  const sets = new Map();
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert();
  g.traverse((m) => {
    if (m.isMesh) {
      let key = m.geometry.uuid + m.material.uuid;
      let v = sets.get(key) || [];
      v.push(m);
      sets.set(key, v);
    }
  });
  for (const v of sets.values()) {
    if (v.length < 2) continue;
    let o = new T.InstancedMesh(v[0].geometry, v[0].material, v.length);
    v.forEach((m, i) => {
      o.setMatrixAt(i, new T.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      m.removeFromParent();
    });
    g.add(o);
  }
}
export function texture(w, h, draw) {
  const a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  draw(a.getContext("2d"), w, h);
  let map = new T.CanvasTexture(a);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
export function shadow(p, x, z, w, d, opacity = 0.42, y = 0.012) {
  let map = (geometries.ao ??= texture(128, 128, (ctx) => {
    let grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.5, "#ffffffa0");
    grad.addColorStop(1, "#ffffff00");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }));
  let m = mesh(
    p,
    new T.PlaneGeometry(w, d),
    new T.MeshBasicMaterial({
      map,
      color: 0x01282c,
      transparent: true,
      depthWrite: false,
      opacity,
    }),
    x,
    y,
    z,
  );
  m.rotation.x = -PI / 2;
  return m;
}
export const center = (z) => 2.6 * sin(-z * 0.098) - 1.1,
  width = (z) =>
    8.2 +
    1.17 * sin(z * 0.29) +
    0.85 * cos(z * 0.53) -
    3.45 * exp(-((z + 2) ** 2) / 31) +
    2.08 * exp(-((z + 24) ** 2) / 28),
  bank = (z, s) => center(z) + s * width(z);
export const portZ = -24,
  portX = bank(portZ, 1) - 0.7;
export const sites = [V(-1, 0, -10), V(portX - 3.6, 0, portZ + 1.4)];
export function limit(p, margin = 1.35) {
  p.z = clamp(p.z, -39 + margin, 10 - margin);
  p.x = clamp(p.x, bank(p.z, -1) + margin, bank(p.z, 1) - margin);
  if (p.z > -8.7 - margin && p.z < -6.5 + margin) p.x = max(p.x, -5.5 + margin);
  return p;
}
export function sky(scene) {
  scene.background = new T.Color(0xffe8ba);
  scene.fog = new T.FogExp2(0xffe6ba, 0.017);
  scene.add(new T.HemisphereLight(0xfff7ef, 0x77bece, 1.41));
  let sun = put(scene, new T.DirectionalLight(0xffdb97, 3.5), -27, 22, -62);
  sun.target.position.set(0, 0, -14);
  scene.add(sun.target);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -31,
    right: 31,
    top: 31,
    bottom: -31,
    near: 0.5,
    far: 105,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.027;
  sun.shadow.bias = -0.00045;
  let dome = mesh(
    scene,
    new T.SphereGeometry(175, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
 varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 dir;void main(){
 vec3 p=normalize(dir);float h=max(0.,p.y);float s=max(0.,dot(p,normalize(vec3(-.53,.28,-1.))));
 vec3 sky=mix(vec3(1.,.82,.55),vec3(.19,.52,.77),smoothstep(-.03,.47,h));
 sky+=vec3(1.,.65,.27)*(.45*pow(s,9.)+.66*pow(s,210.)+2.*smoothstep(.9994,.9996,s));
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  dome.renderOrder = -1;
  let city = group(scene);
  for (let i = 0; i < 44; i++) {
    let x = range(-53, 40),
      z = range(-88, -74),
      h = range(4, 12),
      w = range(1.1, 3.8);
    if (i < 5) {
      x = 5 + i * 3.3;
      h = [18, 21, 17, 16, 14][i];
      w = 2.7;
    }
    let tower = box(city, 0x64828b, x, h / 2, z, w, h, w);
    tower.rotation.z = i < 5 ? 0.06 : 0;
    for (let l = 1; l < h; l += 1.15)
      box(
        city,
        0x98acaf,
        x + (h / 2 - l) * tower.rotation.z,
        l,
        z,
        w + 0.03,
        0.1,
        w + 0.04,
      );
  }
  bake(city);
}
export function grow(scene, light = false) {
  let g = group(scene),
    foliage = grove(scene, document.querySelector("#crowns"), light);
  beach(scene, g);
  const herons = [
    egret(scene, -4.92, -1, 1.06),
    egret(scene, -16.2, 1, 0.83),
    egret(scene, -31, -1, 0.9),
  ];
  // Boardwalk, rope rails and tide poles
  for (let j = 0; j < 26; j++)
    box(
      g,
      pick([0xb78956, 0xa77646, 0x986536]),
      -5.61 - j * 0.22,
      0.62,
      -7.6,
      0.212,
      0.13,
      2.2,
    );
  for (let z of [-8.67, -6.53])
    for (let j = 0; j < 4; j++) {
      let x = -5.74 - 1.75 * j;
      rod(g, 0x694631, V(x, -0.3, z), V(x, 1.6, z), 0.096);
      rod(g, 0xf18832, V(x, 1.35, z), V(x, 1.49, z), 0.1);
      if (j)
        for (let k = 0; k < 6; k++) {
          let at = (f) => V(x + f * 1.75, 1.33 - 0.21 * sin(PI * f), z);
          rod(g, 0xdec495, at(k / 6), at((k + 1) / 6), 0.022);
        }
    }
  // Stormwater channel. Two open wing walls, an outlet and a sediment baffle.
  let station = group(g, portX, 0.0, portZ);
  box(station, 0xa59676, 1.4, 0.42, 0, 2.8, 0.96, 3.7);
  for (let s of [-1, 1]) {
    box(station, 0xc7b595, -0.55, 0.29, s * 1.14, 1.6, 0.66, 0.24);
    for (let j = 0; j < 4; j++) {
      box(station, 0x695340, j * 0.78, 1.4, s * 1.62, 0.09, 0.94, 0.09);
    }
    box(station, 0xdc873e, 1.2, 1.68, s * 1.62, 2.8, 0.11, 0.12);
  }
  rod(station, 0x878473, V(0.25, 0.45, 0), V(-0.29, 0.45, 0), 0.55, 0.55, 24);
  rod(station, 0x3e392f, V(-0.3, 0.45, 0), V(-0.31, 0.45, 0), 0.44, 0.44, 24);
  for (let j = -2; j < 3; j++)
    rod(
      station,
      0x797364,
      V(-0.34, 0.08, j * 0.14),
      V(-0.34, 0.81, j * 0.14),
      0.021,
    );
  for (let j = 0; j < 16; j++)
    blob(
      station,
      0xa97842,
      range(2.7, 4.4),
      0.88,
      range(-1.6, 1.6),
      0.87,
      range(0.42, 1.1),
      0.96,
    );
  let flow = group(scene, portX, 0, portZ);

  // Sheet of runoff follows a ballistic arc from the lip of the outlet.
  const flowClock = { value: 0 },
    clean = { value: 0 };
  const stream = `
 uniform float clock,clean;
 varying vec2 v;
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.00584))));}
 float n(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);}
 `;
  const flowMat = new T.ShaderMaterial({
    uniforms: { clock: flowClock, clean },
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader:
      stream +
      `
 void main(){
  v=uv;float x=uv.x-.5,h=v.y;
  float rough=n(vec2(10.*x,3.*(h-clock*2.8)))-.5;
  vec3 p=vec3(-.315-.69*h,.384-.437*h*h-.041*x*x+.042*rough,x*(.51+.19*h+.027*rough));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
    fragmentShader:
      stream +
      `
 void main(){
  vec2 uvf=vec2(v.x,v.y-clock*2.72);
  uvf.x+=.035*n(uvf*vec2(6.,5.));
  float r=n(uvf*vec2(12.,3.))*.55+n(uvf*vec2(33.,8.))*.30+n(uvf*vec2(41.,19.))*.15;
  float edge=abs(v.x-.5)*2.;
  vec3 earth=mix(vec3(.276,.112,.043),vec3(.543,.294,.105),r);
  vec3 fresh=mix(vec3(.052,.27,.26),vec3(.29,.52,.39),r);
  vec3 albedo=mix(earth,fresh,clean)*(.37+.68*smoothstep(.0,.63,v.y));
  float white=smoothstep(.55,.85,r+.16*edge+.13*v.y)*.39;
  float glint=smoothstep(.68,.80,n(uvf*vec2(27.,4.)))*.11*smoothstep(.04,.33,v.y);
  vec3 color=mix(albedo,vec3(1.,.86,.64),white+glint);
  gl_FragColor=vec4(color,(1.-smoothstep(.81,1.06,edge))*(.95-clean*.29));
  #include <colorspace_fragment>
 }`,
  });
  const cascade = mesh(flow, new T.PlaneGeometry(1, 1, 28, 22), flowMat);
  cascade.frustumCulled = false;
  const foam = mesh(
    flow,
    new T.PlaneGeometry(0.97, 0.76),
    new T.ShaderMaterial({
      uniforms: flowMat.uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader:
        stream +
        `
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        stream +
        `
 void main(){
  vec2 q=(v-.5)*vec2(2.,3.);vec2 eddy=vec2(q.x,q.y-clock*1.4);
  float a=n(eddy*3.)*.48+n(eddy*7.)*.3+n(eddy*36.)*.22;
  float r=length(q)*(.83+a*.31);
  float foam=(1.-smoothstep(.3,1.02,r))*(.29+smoothstep(.34,.7,a)*.7);
  foam+=.32*(1.-smoothstep(.015,.076,abs(r-.91)))*smoothstep(.41,.68,a);
  gl_FragColor=vec4(mix(vec3(.57,.31,.097),vec3(.96,.91,.71),a+clean*.24),foam);
  #include <colorspace_fragment>
 }`,
    }),
    -1.069,
    0.021,
    0,
  );
  foam.rotation.order = "YXZ";
  foam.rotation.set(-PI * 0.5, -PI * 0.5, 0);
  const spray = group(flow);
  const beads = [];
  for (let i = 0; i < 52; i++) {
    let phase = (i * 0.381966) % 1,
      across = 0.61 * sin(i * 7.44) * 0.5,
      reach = 0.076 + 0.29 * (0.5 + 0.5 * cos(8.2 * i)),
      rise = 0.13 + reach * 0.61;
    let bead = blob(
      spray,
      i % 3 ? 0xdfbd88 : 0xfff2c9,
      0,
      0,
      0,
      0.008,
      0.009,
      0.008,
    );
    beads.push({ bead, phase, across, reach, rise });
  }
  function animateStream(time, closed) {
    flowClock.value = time;
    clean.value = +closed;
    flow.scale.z = closed ? 0.63 : 1;
    for (let { bead, phase, across, reach, rise } of beads) {
      let t = (time / rise + phase) % 1;
      let r = (0.005 + 0.006 * phase) * (0.43 + 0.57 * sin(t * PI));
      bead.position.set(
        -0.946 - reach * t,
        0.018 + 4.905 * rise * rise * t * (1 - t),
        across * (0.9 + 0.31 * t),
      );
      bead.scale.set(r, r * (1 + 0.8 * abs(1 - 2 * t)), r);
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = (TAU * i) / 12,
      y = 0.45 + 0.5 * sin(a),
      z = 0.5 * cos(a);
    rod(station, 0x433d34, V(-0.314, y, z), V(-0.34, y, z), 0.029, 0.029, 7);
    rod(station, 0xaba48c, V(-0.339, y, z), V(-0.351, y, z), 0.017, 0.017, 6);
  }
  for (let col of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      box(
        station,
        0x6b6558,
        -0.18,
        0.29 + j * 0.22,
        col * 1.138,
        0.1,
        0.016,
        0.28,
      );
    for (let j = 0; j < 5; j++)
      box(
        station,
        j % 2 === 0 ? 0x393f42 : 0xffab10,
        -1.361,
        0.4 + j * 0.041,
        col * 1.14,
        0.03,
        0.041,
        0.245,
      );
    for (let j = 0; j < 20; j++)
      blob(
        station,
        pick([0x77705c, 0x928366, 0x7e6a53]),
        range(-0.65, 1.4),
        0.125,
        col * range(1.53, 2),
        range(0.14, 0.37),
        range(0.125, 0.29),
        range(0.14, 0.37),
      );
  }
  let sign = texture(256, 112, (c) => {
    c.fillStyle = "#144144";
    c.fillRect(0, 0, 256, 112);
    c.strokeStyle = "#eac57c";
    c.lineWidth = 5;
    c.strokeRect(6, 6, 244, 100);
    c.font = "bold 43px sans-serif";
    c.textAlign = "center";
    c.fillStyle = "#fff4d3";
    c.fillText("SW  01", 128, 71);
  });
  mesh(
    station,
    new T.PlaneGeometry(1.1, 0.49),
    new T.MeshBasicMaterial({ map: sign }),
    0.17,
    1.37,
    0.15,
  ).rotation.y = -PI / 2;
  rod(station, 0x533a2a, V(0.24, 0.76, 0.14), V(0.24, 1.53, 0.14), 0.049);

  let cover = group(scene, portX, 0, portZ);
  // Impermeable sheet strapped over the soil pile upstream, with the drain left open.
  const coverG = new T.PlaneGeometry(4.12, 4.45, 20, 20),
    ps = coverG.attributes.position;
  for (let i = 0; i < ps.count; i++) {
    let u = ps.getX(i),
      v = ps.getY(i);
    const h =
      0.83 +
      1.68 * (1 - Math.pow(u / 2.06, 6)) * (1 - Math.pow(v / 2.225, 6)) +
      0.046 * sin(v * 12.7 + u * 0.8);
    ps.setXYZ(i, u + 3.45, h, v);
  }
  coverG.computeVertexNormals();
  mesh(
    cover,
    coverG,
    new T.MeshStandardMaterial({
      color: 0x127d70,
      roughness: 0.69,
      side: T.DoubleSide,
    }),
  );
  for (let j of [3, 10, 17]) {
    let a = Array.from({ length: 21 }, (_, i) => [
      ps.getX(i * 21 + j),
      ps.getY(i * 21 + j) + 0.022,
      ps.getZ(i * 21 + j),
    ]);
    tube(cover, 0xecd495, a, 0.027);
  }

  // Quantize geometry keys for repeated breathing roots.
  bake(g);
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return (time, closed, p) => {
    foliage(time);
    herons.forEach((f) => f(time, p));
    cover.visible = closed;
    animateStream(time, closed);
  };
}
