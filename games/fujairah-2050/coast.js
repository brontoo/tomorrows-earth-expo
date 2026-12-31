// Metres in the fictional district. East is +X, north is -Z.
import * as T from "three";
export const { sin, cos, abs, min, max, sqrt, pow, PI, floor, hypot } = Math;
export const tau = PI * 2;
export const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
export function smooth(a, b, v) {
  let n = clamp((v - a) / (b - a));
  return n * n * (3 - 2 * n);
}
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const rng = random(2050),
  noiseTable = Float32Array.from({ length: 65536 }, rng);
function mix(a, b, k) {
  return a + (b - a) * k;
}
export function noise(x, y) {
  const a = floor(x),
    b = floor(y),
    u = smooth(0, 1, x - a),
    v = smooth(0, 1, y - b);
  const i = (a & 255) + ((b & 255) << 8);
  return mix(
    mix(noiseTable[i], noiseTable[(i + 1) & 65535], u),
    mix(noiseTable[(i + 256) & 65535], noiseTable[(i + 257) & 65535], u),
    v
  );
}
export function coast(z) {
  return (
    94 +
    sin(z * 0.056) * 5.3 +
    sin(z * 0.127) * 1.4 +
    sin(z * 0.022 + 0.7) * 8 +
    sin(z * 0.31) * 0.46
  );
}
export function bed(x) {
  return (
    0.34 * x +
    3.65 * sin(x * 0.072) +
    2.3 * sin(x * 0.035 + 0.5) +
    sin(0.158 * x) * 0.54
  );
}
export function riverY(x) {
  return max(-0.8, 2.1 - x * 0.015 - max(0, x - 65) * 0.004);
}
export const banks = x => 9.7 + 1.7 * sin(x * 0.103) + smooth(60, 102, x) * 7;
export function mountains(x, z) {
  const slope = max(
    -x - 94 + 8 * sin(0.05 * z) + 3 * sin(0.14 * z),
    abs(z) - 128 + 8 * sin(0.048 * x) + max(0, -x * 0.15)
  );
  if (slope <= 0) return 0;
  let xx = (x + 11 * noise(x * 0.06, z * 0.05)) / 48,
    zz = (z + 20 * noise(x * 0.04, z * 0.075)) / 58;
  let y = 0,
    a = 0.55;
  for (let i = 0; i < 7; i++) {
    const ridge = 1 - abs(2 * noise(xx, zz) - 1);
    y += ridge * ridge * a;
    let p = xx;
    xx = 1.93 * xx + 0.86 * zz + 7.5;
    zz = 1.97 * zz - 0.83 * p;
    a *= 0.51;
  }
  const canyon = abs(z - bed(x));
  return (
    (min(slope * 0.62, 42) * (0.45 + y * 1.65) +
      y * 16 * smooth(0, 15, slope)) *
    smooth(0, 12, slope) *
    smooth(7, 28 + max(0, -x - 100) * 0.16, canyon) *
    smooth(94, 48, x)
  );
}
export const base = 6;
export function elevation(x, z) {
  const inland = coast(z) - x,
    dist = abs(z - bed(x));
  const rough =
    (noise(x * 0.25, z * 0.25) - 0.5) * 0.52 +
    (noise(x * 0.63, z * 0.63) - 0.5) * 0.32;
  const band = smooth(banks(x) - 3, banks(x) + 2.4, dist + rough * 3);
  let shore = clamp(inland * 0.174, -4, base) + rough * 0.43;
  shore = mix(shore, base, smooth(71, 63, x));
  return (
    mix(min(shore, riverY(x) + rough * 0.6), shore, band) + mountains(x, z)
  );
}
export const parcels = [
  { x: 19, z: bed(19), w: 32, d: 12, y: riverY(19) + 0.32 },
  { x: -45, z: 27, w: 44, d: 39, y: base + 0.12 },
  { x: 78, z: -32, w: 14, d: 32, y: 3 },
  { x: 23, z: 39, w: 36, d: 18, y: base + 0.12 },
  { x: -34, z: -65, w: 31, d: 31, y: base + 0.12 },
];
export function grainMap() {
  const n = 512,
    values = new Uint8Array(n * n * 4),
    r = random(31);
  for (let i = 0; i < n * n; i++) {
    const x = i % n,
      y = floor(i / n);
    const v = clamp(
      0.52 +
        0.35 * (r() - 0.5) +
        0.2 * (noise(x * 0.12, y * 0.1) - 0.5) +
        0.2 * (noise(0.05 * x, 0.025 * y) - 0.5)
    );
    values.set([255 * v, 255 * v, 255 * v, 255], i * 4);
  }
  let map = new T.DataTexture(values, n, n);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
export function landscape(scene) {
  const randomRock = random(970);
  const N = 330,
    M = 366;
  const positions = [],
    colors = [],
    index = [],
    uv = [];
  // Closer samples across the channel and town; stretch toward the far hills.
  function spread(s) {
    return 152 * s + 235 * pow(s, 7);
  }
  const rock = new T.Color(0x4d3d39),
    lit = new T.Color(0xdab58d),
    gravel = new T.Color(0xd7be9c),
    sand = new T.Color(0xeac492);
  const c = new T.Color();
  for (let j = 0; j <= M; j++) {
    const z0 = spread((j * 2) / M - 1);
    for (let i = 0; i <= N; i++) {
      const xx = (2 * i) / N - 1;
      const x = spread(xx) + min(0, xx) * 38 + (randomRock() - 0.5) * 0.43,
        z = z0 + (randomRock() - 0.5) * 0.44;
      const h = elevation(x, z),
        d = abs(z - bed(x)),
        m = h - base;
      let bank = smooth(banks(x) - 3, banks(x) + 1, d),
        shade = noise(x * 0.08, z * 0.085);
      c.copy(gravel)
        .lerp(sand, bank)
        .lerp(lit, 0.45 * bank);
      if (d > banks(x) - 3 && d < banks(x) + 1.7 && x < 80) c.lerp(rock, 0.55);
      if (x > 68) c.lerp(sand, smooth(68, 88, x));
      if (m > 0) {
        const strata = sin(0.79 * h + 0.73 * x + 0.39 * z + 3 * shade);
        c.lerp(
          rock
            .clone()
            .lerp(
              lit,
              clamp(0.12 + noise(0.046 * x, 0.048 * z) * 0.42 + 0.09 * strata)
            ),
          smooth(0, 4, m)
        );
      }
      c.multiplyScalar(
        0.71 + 0.29 * shade + 0.21 * randomRock() - 0.11 * smooth(1, 8, m)
      );
      positions.push(x, h, z);
      colors.push(c.r, c.g, c.b);
      uv.push((x + h * 0.63) / 45, (z + h * 0.48) / 45);
      if (j < M && i < N) {
        const a = i + j * (N + 1),
          b = a + N + 1;
        index.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geo = new T.BufferGeometry();
  for (const [key, data, size] of [
    ["position", positions, 3],
    ["color", colors, 3],
    ["uv", uv, 2],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(data, size));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    map: grainMap(),
    roughness: 1,
  });
  mat.color.setScalar(1.75);
  // Fine mineral bands and outcrop shadows in world coordinates, independent of slope.
  mat.onBeforeCompile = s => {
    s.vertexShader =
      "varying vec3 ground;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nground=position;"
      );
    s.fragmentShader =
      "varying vec3 ground;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
   #include <map_fragment>
   float cliff=smoothstep(6.0,10.5,ground.y);
   vec2 rockUV=ground.xz+vec2(.42,-.34)*ground.y;
   float grain=texture2D(map,rockUV*.013).r;
   float bedding=sin(1.12*ground.y+.83*ground.x+.27*ground.z+grain*3.);
   diffuseColor.rgb*=mix(1.,.79+.18*bedding+(grain-.5)*1.78,cliff);
  `
      );
  };

  const land = new T.Mesh(geo, mat);
  land.receiveShadow = true;
  land.castShadow = true;
  scene.add(land);
  return land;
}
export function createSea(scene) {
  // A strip with the same shoreline function as the bathymetry.
  const pos = [],
    uv = [],
    indices = [],
    count = 700,
    cols = 44;
  for (let j = 0; j <= count; j++) {
    const z = j - 350;
    for (let i = 0; i <= cols; i++) {
      const d = -7 + (i < 36 ? i * 0.92 : 33.12 + (i - 36) ** 2 * 5);
      pos.push(coast(z) + d, 0, z);
      uv.push(d, z);
      if (i < cols && j < count) {
        let a = j * (cols + 1) + i,
          b = a + cols + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  const time = { value: 0, dusk: { value: 0 } };
  const mat = new T.ShaderMaterial({
    uniforms: { clock: time, dusk: time.dusk, grain: { value: grainMap() } },
    vertexShader: `
 varying vec2 st;varying vec3 world;
 uniform float clock;
 void main(){
 st=uv;vec3 p=position;
 p.y=.11+.13*sin(uv.x*1.3+clock*1.8+.6*sin(uv.y*.3))+.09*sin(position.z*.8+position.x*.46-clock*1.25);
 world=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
    fragmentShader: `
 varying vec2 st;varying vec3 world;
 uniform float clock;uniform float dusk;uniform sampler2D grain;
 void main(){
 vec2 uv=world.xz;
 float t=clock;
 vec2 drift=vec2(.48*sin(uv.y*.12+t*.31),.52*sin(uv.x*.19+uv.y*.13-t*.38));
 uv+=drift;
 float q=texture2D(grain,uv*.026+vec2(t*.012,t*.004)).x;
 float p=texture2D(grain,uv*vec2(.014,.043)+vec2(-t*.004,t*.011)).x;
 float d=st.x+q*2.+p-1.38;
 float waves=sin(1.37*d+1.65*t+.8*sin(uv.y*.23)+3.*q+1.2*sin(.37*uv.y+.7*t)+.68*sin(.76*uv.x+.11*uv.y-.42*t));
 vec3 col=mix(vec3(.077,.57,.54),vec3(.009,.245,.31),smoothstep(0.,30.,d+q*6.));
 col=mix(col,vec3(.005,.075,.165),smoothstep(23.,115.,d));
 col*=.72+.31*p+.27*q;
 vec3 v=normalize(cameraPosition-world);
 vec3 n=normalize(vec3(.39*(q-.5)+.08*sin(uv.x+uv.y*.1+t),1.,.55*(p-.5)+.1*sin(uv.y*2.+t)));
 vec2 f=vec2(.61*uv.x+.79*uv.y,.79*uv.x-.61*uv.y);
 float ripple=texture2D(grain,f*vec2(.021,.009)+vec2(t*.0096,t*.002)).x;
 float glint=texture2D(grain,uv*vec2(.075,.043)+vec2(t*.031,-t*.015)).x;
 float spec=smoothstep(.62,.87,.46*ripple+.54*glint+.12*sin(uv.x*1.62+7.*p+t*1.9+1.9*sin(.91*uv.y)));
 spec*=.18+.85*pow(max(dot(n,normalize(v+normalize(vec3(.34,1.,-.94)))),0.),24.);
 col+=vec3(.05,.11,.1)*(2.*ripple-1.);
 col+=vec3(1.,.88,.59)*spec*.95+vec3(.025,.055,.06)*waves*.21;
 float foam=1.-smoothstep(.7,2.8,d+.76*sin(t*1.49+uv.y*.28)+1.1*(q-.5));
 foam+=smoothstep(.51,1.,waves+1.6*(p-.5))*(1.-smoothstep(0.,12.,d))*.78;
 col=mix(col,vec3(.84,.95,.90),clamp(foam*(p+.43),0.,1.));
 col=mix(col,vec3(.61,.74,.77),smoothstep(305.,605.,distance(world,cameraPosition))*.84);
 col*=mix(vec3(1.),vec3(.12,.20,.39),dusk);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  });
  const sea = new T.Mesh(geo, mat);
  sea.frustumCulled = false;
  scene.add(sea);
  return time;
}
