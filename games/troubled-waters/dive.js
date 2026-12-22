import * as T from "three";
import { V, sin, cos, PI, TAU, group, mesh, mix, clamp } from "./world.js";

// A small, independent 3D observation tank. It illustrates the visibility at a
// station, with the same bed and fish in all three conditions for comparison.
export function subsurface(renderer) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(44, 1, 0.024, 24);
  const clock = { value: 0 },
    mud = { value: 0 };
  let seed = 125;
  const uniform = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const rand = (a, b) => mix(a, b, uniform()),
    C = (h) => new T.Color(h);
  const water = new T.ShaderMaterial({
    uniforms: { clock, mud },
    side: T.DoubleSide,
    vertexShader: `
   attribute vec3 hue;
   attribute float kind;
   uniform float clock;
   varying vec3 wp,n,base;
   varying float mat;
   void main(){
    vec3 p=position;
    if(kind>2.5&&kind<3.5){
      p.x+=.25*p.y*p.y*sin(2.3*clock+2.*p.z+p.x);
    }
    wp=(modelMatrix*vec4(p,1.)).xyz;
    n=mat3(modelMatrix)*normal; base=hue;mat=kind;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,
    fragmentShader: `
   uniform float clock,mud;
   varying vec3 wp,n,base;
   varying float mat;
   float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
   float noise(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
   }
   float caustics(vec2 p){
    vec3 q=vec3(p*3.1,clock*.32);
    mat3 m=mat3(-2.,-1.,2.,3.,-2.,1.,1.,2.,2.);
    vec3 a=fract(q*m*.47)-.5;
    vec3 b=fract(q*m*m*.26)-.5;
    vec3 c=fract(q*m*m*m*.081)-.5;
    return pow(clamp(min(length(a),min(length(b),length(c)))*1.77,0.,1.),5.);
   }
   void main(){
    vec3 dir=wp-cameraPosition;float d=length(dir);dir/=d;
    vec3 light=normalize(vec3(-.45,1.,.21)),N=normalize(n);
    if(!gl_FrontFacing)N=-N;
    vec2 q=wp.xz+.18*wp.y;
    q+=.027*sin(q.yx*12.+clock)+.067*cos(q*.28+clock*.46);
    float sun=caustics(q);
    float shafts=(dir.x+.61*dir.y)*4.6;
    float rays=pow(noise(vec2(shafts+.057*clock,clock*.037+7.81)),3.);
    rays+=.36*pow(noise(vec2(shafts*3.1-.1*clock,clock*.14)),3.);
    float l=clamp(.51+.49*dot(light,N),0.,1.);
    float shine=pow(max(0.,dot(N,normalize(light-dir))),29.);
    vec3 col=base*(.29+.75*l+1.17*sun*l);
    if(mat<.5){
      float silt=noise(wp.xz*215.);
      float ripple=sin(wp.z*36.+wp.x*9.+sin(wp.x*6.+wp.z*2.));
      col*=.61+.46*silt+.11*ripple;
      col*=.94-.49*smoothstep(1.,2.95,abs(wp.x)+.52*noise(wp.xz*6.));
    }else if(mat<1.5){
      vec2 a=wp.xz*vec2(4.,13.);
      float r=noise(a+clock*.26)*.7+noise(1.72*a-clock*.42)*.3;
      col=mix(vec3(.034,.32,.31),vec3(.96,.99,.72),smoothstep(.18,.85,r+.26*sun));
    }else if(mat>3.5){
      col+=vec3(.8,1.,.96)*(.27*shine+.093*pow(1.-abs(dot(N,dir)),3.));
    }
    vec3 bg=mix(vec3(.022,.228,.238),vec3(.217,.157,.068),mud);
    bg*=.69+.62*smoothstep(-.54,.47,dir.y);
    vec3 ext=mix(vec3(.44,.225,.24),vec3(1.32,1.37,1.54),mud);
    vec3 trans=exp(-ext*d);
    col=mix(bg,col,trans)+(.11+.13*dir.y)*rays*(1.-exp(-d))*(1.-.63*mud)*vec3(.79,1.,.82);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`,
  });
  function model() {
    let xyz = [],
      colors = [],
      types = [],
      ix = [];
    function grid(u, v, type, fn) {
      for (let i = 0; i <= v; i++)
        for (let j = 0; j <= u; j++) {
          const [p, c] = fn(j / u, i / v);
          const n = xyz.length / 3;
          xyz.push(...p);
          colors.push(c.r, c.g, c.b);
          types.push(type);
          if (i && j) ix.push(n - u - 2, n - u - 1, n, n, n - 1, n - u - 2);
        }
    }
    function add(parent) {
      const g = new T.BufferGeometry();
      for (let [k, buf, w] of [
        ["position", xyz, 3],
        ["hue", colors, 3],
        ["kind", types, 1],
      ])
        g.setAttribute(k, new T.Float32BufferAttribute(buf, w));
      g.setIndex(ix);
      g.computeVertexNormals();
      return mesh(parent, g, water);
    }
    function ellipsoid(x, y, z, s, h, d, color, type = 2) {
      grid(10, 7, type, (u, v) => {
        let a = TAU * u,
          b = PI * v;
        return [
          [x + s * sin(b) * cos(a), y + h * cos(b), z + d * sin(b) * sin(a)],
          color,
        ];
      });
    }
    return { grid, add, ellipsoid };
  }
  const bed = model();
  const floor = (x, z) =>
    0.014 * sin(x * 4.2 - z * 4) +
    0.014 * cos(z * 6.27 + x) +
    0.025 * sin(x * 2 + z * 3) +
    0.018 * x * x;
  bed.grid(104, 118, 0, (u, v) => {
    let x = (u - 0.5) * 12,
      z = 3 - 14 * v;
    return [[x, floor(x, z), z], C(0xe7c88f)];
  });
  bed.grid(1, 1, 1, (u, v) => [
    [(u - 0.5) * 32, 1.11, 3 - v * 20],
    C(0x96e9cd),
  ]);
  bed.grid(1, 1, 2, (u, v) => [[(u - 0.5) * 29, 3 * v, -9], C(0x468376)]);
  for (let i = 0; i < 275; i++) {
    let x = rand(-2.6, 2.6),
      z = rand(-3.5, 1.28),
      r = 0.007 + 0.058 * uniform() ** 3;
    bed.ellipsoid(
      x,
      floor(x, z),
      z,
      r,
      r * rand(0.26, 0.53),
      r * 0.68,
      C(0x887453).lerp(C(0xf5ddb8), uniform()),
    );
  }
  // Narrow breathing roots of grey mangroves in the shallows.
  for (let i = 0; i < 255; i++) {
    const s = i % 2 ? 1 : -1,
      z = rand(-5.9, 0.8),
      x = s * rand(z < -1.34 ? 0.16 : 1.15, 3.4);
    const h = 0.18 + 0.86 * uniform() ** 2,
      r = rand(0.018, 0.077),
      bend = rand(-0.147, 0.147),
      k = C(0x3c3631).lerp(C(0xaa7845), uniform());
    bed.grid(8, 9, 2, (u, v) => {
      let a = u * TAU,
        d = r * (1.07 - 0.83 * v) * (v === 1 ? 0.2 : 1);
      return [
        [
          x + d * cos(a) + bend * v * v,
          floor(x, z) + h * v - 0.033,
          z + d * sin(a) + 0.03 * sin(v * 6),
        ],
        k.clone().multiplyScalar((0.34 + v * 0.8) * rand(0.72, 1.19)),
      ];
    });
  }
  for (let i = 0; i < 94; i++) {
    let x = (i % 2 ? 1 : -1) * rand(0.53, 2.65),
      z = rand(-3.4, 1.38),
      y = floor(x, z) - 0.012;
    for (let n = 0; n < 11; n++) {
      let a = uniform() * TAU,
        h = rand(0.07, 0.4),
        w = rand(0.008, 0.024),
        b = rand(0.08, 0.23),
        tint = C(0xa6c150).lerp(C(0x226148), uniform());
      bed.grid(2, 6, 3, (u, v) => {
        let reach = b * (0.16 + v * v) + 0.3 * h * v,
          span = w * (u * 2 - 1) * (1 - v ** 4);
        return [
          [
            x + cos(a) * reach - sin(a) * span,
            y + h * v - absorb(span),
            z + sin(a) * reach + cos(a) * span,
          ],
          tint.clone().multiplyScalar(0.22 + 0.84 * v),
        ];
      });
    }
  }
  function absorb(v) {
    return Math.abs(v) * 0.31;
  }
  bed.add(scene);
  // Forked tails pivot about the peduncle. The rest of the shoal uses the same geometry.
  const body = model(),
    tail = model();
  body.grid(48, 36, 4, (u, v) => {
    let a = v * TAU,
      x = 0.158 - 0.3 * u,
      shape = Math.pow(sin(PI * u), 0.63) * (1.47 - u) + 0.11 * u,
      y = cos(a),
      z = sin(a);
    let color = C(0xf9eac2)
      .lerp(C(0x93c1bc), clamp(y + 0.56, 0, 1))
      .lerp(C(0x234e55), clamp(y * 1.45 - 0.47, 0, 1));
    const stripe = Math.cos(38 * u + 0.34 * y);
    if (u > 0.19 && u < 0.825 && y > -0.46)
      color.multiplyScalar(
        1 -
          0.48 *
            clamp((stripe - 0.1) * 1.88, 0, 1) *
            clamp((y + 0.46) * 2, 0, 1),
      );
    return [
      [x, 0.059 * shape * y + 0.004 * sin(u * PI), 0.026 * shape * z],
      color,
    ];
  });
  for (let s of [-1, 1]) {
    for (let [r, c, d] of [
      [0.0125, 0x384340, 0.0167],
      [0.0102, 0xeeb845, 0.0197],
      [0.0078, 0x0b1315, 0.0219],
      [0.0025, 0xfffbd2, 0.0248],
    ])
      body.ellipsoid(
        0.113,
        0.012 + (d > 0.024 ? 0.003 : 0),
        s * d,
        r,
        r,
        r * 0.58,
        C(c),
        4,
      );
    body.grid(6, 3, 4, (u, v) => [
      [0.069 - 0.06 * u, -0.003 - 0.029 * u * v, s * (0.023 + 0.021 * u)],
      C(0xe4a544),
    ]);
    body.grid(9, 4, 4, (u, v) => [
      [
        0.066 - 0.166 * u - 0.024 * v,
        s * (0.036 + 0.048 * v) * sin(u * PI) ** 0.48 + 0.005,
        0,
      ],
      C(s === 1 ? 0x55757a : 0xe3ad45),
    ]);
  }
  tail.grid(10, 14, 4, (u, v) => {
    let k = v * 2 - 1;
    return [
      [
        -u * (0.041 + 0.04 * Math.abs(k)),
        k * (0.008 + 0.042 * u),
        0.005 * u * sin(k * PI),
      ],
      C(0xc68732).lerp(C(0xfcea88), 0.82 * u),
    ];
  });
  const fish = group(scene);
  body.add(fish);
  const fin = tail.add(fish);
  fin.position.x = -0.139;
  const school = Array.from({ length: 11 }, (_, i) => {
    const o = i ? fish.clone() : fish;
    if (i) scene.add(o);
    o.scale.setScalar(i === 0 ? 1.24 : rand(0.49, 1.01));
    return {
      o,
      tail: o.children[1],
      phase: i * 0.77,
      height: i === 0 ? 0.48 : rand(0.21, 0.78),
      depth: i === 0 ? 0.36 : rand(-1.7, 0.19),
    };
  });
  const particles = new T.BufferGeometry(),
    points = [];
  for (let j = 0; j < 2700; j++)
    points.push(rand(-2.5, 2.5), rand(0.045, 1.07), rand(-3.2, 1.88));
  particles.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const marks = new T.Points(
    particles,
    new T.ShaderMaterial({
      uniforms: { mud, clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `
 uniform float clock,mud;varying float size;
 void main(){
  vec3 p=position; p.x=mod(p.x+.035*clock+2.5,5.)-2.5;p.y+=.021*sin(p.x*6.+clock+p.z);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  size=fract(47.81*position.y);
  gl_PointSize=clamp((.46+size*2.)/-mv.z,1.,7.);
  size*=smoothstep(.12,.6,-mv.z)*(1.-smoothstep(.7,3.,-mv.z));
 }`,
      fragmentShader: `
 varying float size;uniform float mud;
 void main(){gl_FragColor=vec4(mix(vec3(.97,1.,.82),vec3(.93,.78,.54),mud),size*.61*(1.-smoothstep(.09,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  scene.add(marks);
  return (t, aspect, zoom, sediment, fixed) => {
    clock.value = t;
    mud.value = sediment;
    particles.setDrawRange(0, 306 + Math.round(sediment * 2320));
    camera.aspect = aspect;
    camera.fov = (aspect < 0.82 ? 54 : 38) + 17 * (1 - zoom);
    camera.position.set(
      fixed ? 0 : 0.085 * sin(0.3 * t),
      0.485 + (fixed ? 0 : 0.029 * sin(0.41 * t)),
      1.88,
    );
    camera.lookAt(0, 0.418, -0.12);
    camera.updateProjectionMatrix();
    school.forEach(({ o, phase, height, depth, tail }, i) => {
      let a = phase + t * (i === 0 ? 0.23 : 0.177 + 0.003 * i);
      let radius = i === 0 ? (aspect < 0.82 ? 0.26 : 0.82) : 1.24,
        dz = 0.32 * sin(a),
        dx = radius * cos(a);
      o.position.set(
        radius * sin(a),
        height + 0.036 * cos(1.26 * t + phase),
        depth - 0.32 * cos(a),
      );
      o.rotation.y = Math.atan2(-dz, dx) + 0.079 * sin(9 * t + phase);
      o.rotation.z = 0.049 * sin(1.26 * t + phase);
      tail.rotation.y = 0.52 * sin(9 * t + phase - 1.15);
    });
    renderer.render(scene, camera);
  };
}
