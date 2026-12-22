import * as T from "three";
import {
  V,
  PI,
  TAU,
  min,
  max,
  abs,
  sin,
  cos,
  mix,
  clamp,
  range,
  mesh,
  group,
  blob,
} from "./world.js";

// Matching height functions for water vertices, buoyancy probes and spray impacts.
export const tide = (x, z, t) =>
  0.01 * sin(1.82 * x + 2.32 * z - 2.07 * t) +
  0.005 * sin(-2.62 * x + 3.82 * z + 2.76 * t) +
  0.0035 * cos(5.36 * x + 1.42 * z - 3.32 * t);
export const swell = `float tide(vec2 p,float time){return .010*sin(1.82*p.x+2.32*p.y-2.07*time)+.005*sin(-2.62*p.x+3.82*p.y+2.76*time)+.0035*cos(5.36*p.x+1.42*p.y-3.32*time);}`;

// A band of broken whitecaps follows previous hull positions, so a turn cannot
// swivel an old wake or drag ripple centres along behind the stern.
function trail(scene, side) {
  const N = 74,
    band = 9,
    xyz = new Float32Array(N * band * 3),
    uv = new Float32Array(N * band * 3),
    index = [];
  for (let i = 1; i < N; i++)
    for (let j = 1; j < band; j++) {
      let k = i * band + j;
      index.push(k - band - 1, k - band, k, k, k - 1, k - band - 1);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute(
    "position",
    new T.BufferAttribute(xyz, 3).setUsage(T.DynamicDrawUsage),
  );
  geo.setAttribute(
    "details",
    new T.BufferAttribute(uv, 3).setUsage(T.DynamicDrawUsage),
  );
  geo.setIndex(index);
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute vec3 details;varying vec3 spec; varying vec2 place;
 void main(){spec=details;place=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 spec;varying vec2 place;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
  float x=spec.x,t=spec.y;
  float eddy=n(place*9.+t*.7)*.7+n(place*38.-t*1.6)*.3;
  float d=x+.39*(eddy-.48);
  float curl=exp(-abs(d)*14.)+.42*exp(-abs(d+.38)*25.);
  float flecks=smoothstep(.52,.81,n(place*106.)*.42+eddy*.8);
  float wash=clamp(.57-abs(x+.067),0.,1.);
  float foam=spec.z*(curl*(.49+.62*eddy)+flecks*wash*1.17);
  gl_FragColor=vec4(mix(vec3(.29,.67,.58),vec3(.92,1.,.96),eddy),foam);
  #include <colorspace_fragment>
 }`,
  });
  const surf = mesh(scene, geo, mat);
  surf.frustumCulled = false;
  surf.layers.set(1);
  surf.renderOrder = 2;
  const samples = [];
  let last = -99;
  function draw(now, p, heading, speed) {
    let strength = clamp(abs(speed) * 0.63, 0, 1);
    const right = cos(heading) * side,
      sideZ = sin(heading) * side;
    const dir = Math.sign(speed);
    const cur = {
      x: p.x + dir * sin(heading) * 0.89,
      z: p.z - dir * cos(heading) * 0.89,
      rx: right,
      rz: sideZ,
      now,
      strength,
      dir,
    };
    if (
      samples.length &&
      (dir !== samples[0].dir ||
        Math.hypot(cur.x - samples[0].x, cur.z - samples[0].z) > 1)
    )
      last = -99;
    if (now - last > 0.046 || !samples.length) {
      if (last === -99 && samples.length) samples[0].strength = 0;
      samples.unshift({ ...cur, strength: last === -99 ? 0 : strength });
      last = now;
      if (samples.length >= N) samples.pop();
    }
    let count = 0;
    for (let i = 0; i <= samples.length; i++) {
      const row = i === 0 ? cur : samples[i - 1],
        age = now - row.now;
      if (age > 3.45) break;
      const width = 0.31 + 0.53 * age + 0.016 * sin(23 * row.now + age * 8);
      const gain =
        row.strength * Math.min(1, age * 18) * (1 - age / 3.45) ** 1.62;
      for (let j = 0; j < band; j++) {
        let k = 3 * (i * band + j),
          rel = j / 4 - 1,
          d = width + rel * (0.094 + 0.146 * age);
        let x = row.x + row.rx * d,
          z = row.z + row.rz * d;
        xyz[k] = x;
        xyz[k + 1] = tide(x, z, now) + 0.009 + gain * 0.022 * expRel(rel);
        xyz[k + 2] = z;
        uv[k] = rel;
        uv[k + 1] = age;
        uv[k + 2] = gain;
      }
      count++;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.details.needsUpdate = true;
    geo.setDrawRange(0, Math.max(0, count - 1) * (band - 1) * 6);
    surf.visible = count > 2;
  }
  const expRel = (x) => Math.exp(-28 * x * x);
  return {
    draw,
    clear() {
      samples.length = 0;
      last = -99;
    },
  };
}
export function surfaceEffects(scene) {
  const waves = [trail(scene, 1), trail(scene, -1)],
    rings = [],
    particles = [],
    hitData = Array.from({ length: 9 }, () => new T.Vector4(0, 0, 0, 0));
  let now = 0,
    pointer = 0,
    sprayPointer = 0;
  const pool = group(scene),
    sphere = new T.SphereGeometry(1, 7, 5);
  const drops = new T.InstancedMesh(
    sphere,
    new T.MeshStandardMaterial({
      color: 0xbfe8df,
      metalness: 0.12,
      roughness: 0.19,
      transparent: true,
      opacity: 0.79,
      depthWrite: false,
      emissive: 0x467c76,
    }),
    144,
  );
  drops.count = 0;
  drops.frustumCulled = false;
  drops.layers.set(1);
  drops.renderOrder = 4;
  pool.add(drops);
  const pivot = new T.Object3D(),
    axis = V(0, 1, 0);
  for (let i = 0; i < 144; i++) particles.push({ p: V(), v: V(), live: false });
  // Ripples are annuli perturbed by local waves, with a second low crest.
  const ripGeo = new T.PlaneGeometry(2, 2);
  for (let i = 0; i < 40; i++) {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { age: { value: 0 }, strength: { value: 0 } },
      vertexShader: `varying vec2 pos;void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 pos;uniform float age,strength;void main(){
    float a=atan(pos.y,pos.x);float r=length(pos)+.014*sin(a*8.+age*13.)+.018*sin(a*5.-age*6.);
    float f=max(.009,fwidth(r));float halo=1.-smoothstep(.009,.022+f,abs(r-.84));
    halo+=.48*(1.-smoothstep(.008,.019+f,abs(r-.625)));
    float highlight=clamp(.53+.28*cos(a*3.+age*2.)+.23*cos(13.*a),.14,1.);
    gl_FragColor=vec4(.60,.89,.86,halo*highlight*strength);
    #include <colorspace_fragment>
  }`,
    });
    let m = mesh(pool, ripGeo, mat);
    m.rotation.x = -PI / 2;
    m.layers.set(1);
    m.renderOrder = 3;
    m.visible = false;
    rings.push(m);
  }
  function ripple(x, z, mag = 1, life = 1.5) {
    const m = rings[pointer++ % rings.length];
    m.position.set(x, 0.01, z);
    m.mag = mag;
    m.life = life;
    m.age = 0;
    m.visible = true;
    if (mag > 0.52) {
      hitData.pop();
      hitData.unshift(new T.Vector4(x, z, now, mag));
    }
  }
  function droplet(p, v, r, secondary = false) {
    const q = particles[sprayPointer++ % particles.length];
    q.p.copy(p);
    q.v.copy(v);
    q.radius = r;
    q.live = true;
    q.secondary = secondary;
  }
  function splash(p, force, vel = V(), leaving = false) {
    ripple(p.x, p.z, force);
    let k = leaving ? 12 : 21;
    for (let i = 0; i < k; i++) {
      const a = range(0, TAU),
        sp = range(0.13, 0.66) * force,
        r = range(0.007, 0.067);
      let src = V(p.x + r * cos(a), p.y + 0.013, p.z + r * sin(a));
      droplet(
        src,
        V(
          sp * cos(a) + vel.x * 0.16,
          range(0.46, 1.82) * force,
          sp * sin(a) + vel.z * 0.16,
        ),
        range(0.0035, 0.011) * force,
      );
    }
  }
  function tick(t, dt) {
    now = t;
    for (let q of particles)
      if (q.live) {
        q.v.y -= 9.81 * dt;
        q.p.addScaledVector(q.v, dt);
        if (q.p.y <= tide(q.p.x, q.p.z, t)) {
          q.live = false;
          if (q.secondary) ripple(q.p.x, q.p.z, 0.24, 0.63);
        }
      }
    for (let m of rings)
      if (m.visible) {
        m.age += dt;
        let a = m.age / m.life;
        if (a >= 1) {
          m.visible = false;
          continue;
        }
        let r = (0.047 + 0.84 * Math.sqrt(a)) * m.mag;
        m.scale.set(r, r * 0.937, 1);
        m.position.y = tide(m.position.x, m.position.z, t) + 0.012;
        m.material.uniforms.age.value = a;
        m.material.uniforms.strength.value =
          (0.43 + m.mag * 0.28) * (1 - a) ** 1.74;
      }
  }
  function draw(t, p, heading, speed) {
    const dcount = particles.filter((q) => q.live).length;
    drops.count = dcount;
    let k = 0;
    for (let q of particles)
      if (q.live) {
        pivot.position.copy(q.p);
        pivot.quaternion.setFromUnitVectors(axis, q.v.clone().normalize());
        const r = q.radius;
        pivot.scale.set(r, r * clamp(q.v.length() * 1.46, 1, 3.6), r);
        pivot.updateMatrix();
        drops.setMatrixAt(k++, pivot.matrix);
      }
    drops.instanceMatrix.needsUpdate = true;
    for (let w of waves) w.draw(t, p, heading, speed);
  }
  function clear() {
    for (let q of particles) q.live = false;
    for (let m of rings) m.visible = false;
    for (let h of hitData) h.w = 0;
    for (let w of waves) w.clear();
  }
  scene.userData.surface = { draw, hitData, clear };
  return { splash, ripple, tick, droplet, clear };
}
