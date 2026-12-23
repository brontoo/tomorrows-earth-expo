import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import {
  V,
  group,
  cyl,
  mesh,
  box,
  rod,
  blob,
  shadow,
  TAU,
  sin,
  cos,
  rnd,
} from "../../troubled-waters/world.js";

// Oblique reflection through a thin rough topcoat. The reflected camera
// shares the main frustum, including portrait view offsets.
export function polishedStone(scene, width, depth, z) {
  const floor = new Reflector(new T.PlaneGeometry(width, depth), {
    clipBias: 0.002,
    textureWidth: 384,
    textureHeight: 256,
    multisample: 0,
    shader: {
      ...Reflector.ReflectorShader,
      fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    void main(){
      vec2 st=vUv.xy/vUv.w;
      float stone=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float radius=.004+.0018*min(6.,vUv.w);
      vec3 c=texture2D(tDiffuse,st).rgb*2.;
      for(int i=0;i<8;i++){
        float a=float(i)*2.4+stone*.9;
        vec2 o=vec2(cos(a)*.46,sin(a))*sqrt((float(i)+1.)*.125)*radius;
        c+=texture2D(tDiffuse,st+o).rgb;
      }
      gl_FragColor=vec4(c*.10, .11+min(.18,.023*vUv.w));
      #include <colorspace_fragment>
    }`,
    },
  });
  floor.getRenderTarget().texture.type = T.UnsignedByteType;
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.0008, z);
  floor.material.transparent = true;
  floor.material.depthWrite = false;
  floor.renderOrder = -3;
  const pass = floor.onBeforeRender;
  let last = null;
  floor.onBeforeRender = function (r, s, c, ...args) {
    const view = c.projectionMatrix.clone().multiply(c.matrixWorldInverse);
    if (last && last.equals(view) && this.userData.settled) return;
    last = view;
    pass.call(this, r, s, c, ...args);
  };
  scene.add(floor);
  return floor;
}

export function olive(g, x, z, h) {
  const p = group(g, x, 0, z);
  const hpot = 0.163 * h,
    w = 0.181 * h;
  cyl(p, 0x69472a, 0, 0.036, 0, w * 0.92, w * 0.91, 0.072, 48);
  cyl(
    p,
    new T.MeshBasicMaterial({ color: 0xffdb8e }),
    0,
    0.074,
    0,
    w * 0.948,
    w * 0.948,
    0.018,
    48
  );
  cyl(p, 0xe5cba2, 0, hpot / 2 + 0.04, 0, w, w * 0.94, hpot - 0.08, 48);
  cyl(p, 0xbb8753, 0, hpot, 0, w * 1.01, w * 1.01, 0.023, 48);
  cyl(p, 0x443526, 0, hpot + 0.014, 0, w * 0.978, w * 0.978, 0.025, 48);
  shadow(p, 0, 0, w * 4, w * 3.8, 0.59);
  for (let j = 0; j < 42; j++) {
    let a = rnd() * TAU,
      r = w * (0.43 + 0.41 * rnd()),
      q = 0.024 + 0.055 * rnd();
    blob(
      p,
      [0x90816a, 0xbaa58b, 0x6c6457][j % 3],
      r * cos(a),
      hpot + 0.029,
      r * sin(a),
      q,
      q * 0.68,
      q * 0.85
    );
  }
  const bark = 0x584029;
  const positions = [],
    tints = [],
    indices = [];
  // Every leaf is a tapered, folded blade. Branch and crown height both
  // influence colour, giving sheltered foliage a cooler underside.
  function leaf(base, direction, len, width, shade) {
    const side = direction
      .clone()
      .cross(V(0.06, 1, 0.05))
      .normalize()
      .multiplyScalar(width);
    const end = base.clone().addScaledVector(direction, len);
    const mid = base.clone().lerp(end, 0.51),
      ridge = mid.clone().add(V(0, width * 0.38, 0));
    const first = positions.length / 3;
    const col = new T.Color().setHSL(
      0.194 + rnd() * 0.062,
      0.38 + rnd() * 0.29,
      0.18 + 0.155 * rnd() + 0.087 * shade,
      T.SRGBColorSpace
    );
    for (const [v, b] of [
      [base, 0.46],
      [mid.clone().sub(side), 0.81],
      [ridge, 1.27],
      [mid.clone().add(side), 1],
      [end, 1.24],
    ]) {
      positions.push(v.x, v.y, v.z);
      tints.push(col.r * b, col.g * b, col.b * b);
    }
    for (const i of [0, 1, 2, 0, 2, 3, 1, 4, 2, 2, 4, 3])
      indices.push(first + i);
  }
  for (let i = 0; i < 260; i++) {
    const a = rnd() * TAU,
      r = w * (0.34 + 0.5 * rnd());
    leaf(
      V(r * cos(a), hpot + 0.022, r * sin(a)),
      V(0.85 * cos(a), 0.44 + rnd(), 0.85 * sin(a)).normalize(),
      h * (0.031 + 0.056 * rnd()),
      h * 0.01,
      rnd()
    );
  }
  const root = V(-0.04 * h, 0.426 * h, 0.015 * h),
    bend = V(0.012 * h, 0.295 * h, -0.017 * h);
  rod(p, bark, V(0, hpot, 0), bend, 0.052 * h, 0.038 * h, 15);
  rod(p, bark, bend, root, 0.038 * h, 0.026 * h, 15);
  blob(p, bark, bend.x, bend.y, bend.z, 0.039 * h, 0.043 * h, 0.039 * h, 2);
  blob(p, bark, root.x, root.y, root.z, 0.027 * h, 0.03 * h, 0.027 * h, 2);
  for (let j = 0; j < 12; j++) {
    const a = j * 2.4,
      rad = h * (j < 8 ? 0.19 + 0.095 * rnd() : 0.14 * rnd());
    const fork = V(
      cos(a) * rad * 0.43,
      h * (0.497 + 0.08 * rnd()),
      sin(a) * rad * 0.48
    );
    const end = V(
      cos(a) * rad,
      h * (j < 8 ? 0.67 + 0.16 * rnd() : 0.87 + 0.1 * rnd()),
      sin(a) * rad
    );
    rod(p, bark, root, fork, 0.017 * h, 0.009 * h);
    rod(p, bark, fork, end, 0.01 * h, 0.002 * h);
    for (let k = 0; k < 10; k++) {
      const q = fork.clone().lerp(end, 0.34 + k * 0.07),
        angle = k * 2.4 + a;
      const twig = q
        .clone()
        .add(
          V(
            cos(angle) * 0.093,
            0.045 + 0.043 * rnd(),
            sin(angle) * 0.093
          ).multiplyScalar(h)
        );
      rod(p, bark, q, twig, h * 0.0033, h * 0.0006);
      for (let i = 0; i < 24; i++) {
        const theta = angle + 2.4 * i;
        const dir = V(cos(theta), rnd() * 1.2 - 0.36, sin(theta)).normalize();
        const base = q.clone().lerp(twig, 0.2 + (0.8 * i) / 24);
        leaf(
          base,
          dir,
          h * (0.022 + 0.032 * rnd()),
          h * (0.005 + 0.005 * rnd()),
          (base.y / h - 0.45) * 1.85
        );
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const leaves = mesh(
    p,
    geo,
    new T.MeshLambertMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      emissive: 0x141803,
    })
  );
  leaves.userData.heat = 0.31;
}

export function lobbyAccents(g, oak, gold, lit) {
  const warm = new T.MeshBasicMaterial({ color: 0xffd790 });
  // Inlaid bronze lines and built-in strip lighting follow the balcony.
  for (const x of [-3.4, 0.64, 4.03])
    box(g, gold, x, 0.002, 3.2, 0.016, 0.004, 12);
  for (let i = 0; i < 3; i++) {
    const x = -4.73 + i * 0.92;
    const cushion = box(
      g,
      i === 1 ? 0xe2bc7a : 0xefe2c8,
      x + 0.06,
      0.758,
      1.89,
      0.49,
      0.49,
      0.21,
      0.088
    );
    cushion.rotation.set(-0.35, 0.19, 0.28 * (i - 1));
    box(g, 0xe9c285, x, 0.134, 2, 0.86, 0.042, 0.81);
    box(g, 0x2f7271, x, 0.565, 2.02, 0.87, 0.09, 0.8, 0.044);
  }
  const table = group(g, -3.91, 0, 3.29);
  cyl(table, gold, 0, 0.16, 0, 0.218, 0.29, 0.304, 48);
  cyl(table, oak, 0, 0.365, 0, 0.592, 0.592, 0.08, 56);
  cyl(table, gold, 0, 0.329, 0, 0.587, 0.587, 0.009, 48);
  box(table, 0x144044, 0.176, 0.426, 0, 0.26, 0.042, 0.325, 0.01).rotation.y =
    0.3;
  shadow(table, 0, 0, 1.67, 1.37, 0.5);
  // Articulated balcony fascia and diffused stair lights.
  for (let i = 0; i < 60; i++)
    box(g, 0xb27b44, -6.93 + i * 0.232, 3.278, -7.18, 0.175, 0.18, 0.048);
  box(g, lit, 0, 3.156, -7.148, 13.92, 0.018, 0.03);
  for (let i = 0; i < 20; i++)
    for (const s of [-1, 1]) {
      box(
        g,
        warm,
        2.3 + s * 0.96,
        0.17 * (i + 1) - 0.085,
        -1.195 - i * 0.3,
        0.233,
        0.024,
        0.015
      );
    }
  for (const side of [-1, 1]) {
    const p = group(g, 2.3 + side * 1.85, 0, -9.5);
    for (let i = 0; i < 9; i++)
      box(p, oak, (i - 4) * 0.109, 4.72, 0.0, 0.074, 2.65, 0.095);
    box(p, warm, side * 0.526, 4.71, 0.0, 0.026, 2.55, 0.08);
    box(p, gold, side * 0.572, 4.71, 0.033, 0.031, 2.6, 0.065);
  }
  for (let i = 0; i < 3; i++) {
    const p = group(g, 4.58 + 0.44 * i, 0, -4.5);
    const h = 1.3 + i * 0.29;
    cyl(p, gold, 0, h / 2, 0, 0.016, 0.031, h);
    cyl(p, lit, 0, h, 0, 0.109, 0.109, 0.45, 24);
    for (const j of [-1, 1])
      cyl(p, gold, 0, h + 0.226 * j, 0, 0.112, 0.112, 0.022, 24);
    cyl(p, gold, 0, 0.046, 0, 0.151, 0.163, 0.083, 24);
  }
}
