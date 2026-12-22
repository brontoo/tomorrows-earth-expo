import { combine } from "./marine.js";
import { surfaceEffects, swell, tide } from "./foam.js";
import * as T from "three";
import {
  V,
  bank,
  mesh,
  box,
  cyl,
  sites,
  portX,
  portZ,
  PI,
  TAU,
  min,
  max,
  clamp,
  sin,
  cos,
  rnd,
  range,
  group,
  blob,
  rod,
  shadow,
  texture,
  abs,
} from "./world.js";
export function sea(scene, camera, renderer) {
  const reflect = new T.PerspectiveCamera(),
    rt = new T.WebGLRenderTarget(736, 414),
    matrix = new T.Matrix4(),
    u = {
      impulses: { value: scene.userData.surface.hitData },
      shade: { value: scene.userData.shade },
      t: { value: 0 },
      plume: { value: 1 },
      boat: { value: V() },
      velocity: { value: 0 },
      mirror: { value: rt.texture },
      projection: { value: matrix },
      outlet: { value: V(portX, 0, portZ) },
    };
  let water = mesh(
    scene,
    new T.PlaneGeometry(65, 88, 240, 320),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: `
 varying vec3 world;uniform float t;
 ${swell}
 void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=tide(p.xz,t);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `
 uniform sampler2D mirror,shade;
 uniform mat4 projection;
 uniform float t,plume,velocity;
 uniform vec3 boat,outlet;uniform vec4 impulses[9];
 varying vec3 world;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 float lattice(vec2 p){
 vec2 a=floor(p),b=fract(p);float d1=10.,d2=10.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
 vec2 x=vec2(float(i),float(j));vec2 v=x+.5+.395*sin(t*.71+6.28*vec2(hash(x+a),hash(x+a+33.3)))-b;
 float d=dot(v,v);d2=min(d2,max(d1,d));d1=min(d1,d);
 }
 float r=sqrt(d2)-sqrt(d1);
 return .002/(r*r+.002);
 }
 void main(){
 vec3 eye=normalize(cameraPosition-world);vec2 p=world.xz;
 float dist=length(world-cameraPosition);
 float a=noise(p*vec2(2.3,5.8)+vec2(.53,.66)*t),b=noise(p*vec2(3.,9.9)-t*.59),c=noise(p*vec2(5.6,19.2)+t*.77);
 vec2 grad=vec2(a+b-1.,b+c-1.)+.23*vec2(sin(12.*p.y+t*3.7+p.x),cos(p.y*17.+p.x*3.8-t*2.));
 vec2 q=p-boat.xz;
 vec2 loc=vec2(dot(q,vec2(cos(boat.y),sin(boat.y))),dot(q,vec2(-sin(boat.y),cos(boat.y))));
 float along=loc.y*(velocity<0.?-1.:1.);float v=abs(velocity);
 float w=abs(loc.x)-.253-.212*(along+1.13)+grad.y*.053;
 float wake=exp(-abs(w)*8.)*smoothstep(-1.53,-.74,along)*(1.-smoothstep(.32,1.38,along))*min(1.,v*.56);
 grad+=wake*vec2(sign(loc.x)*sin(w*28.),cos(w*19.+t*3.));
 if(dist<17.){
 for(int i=0;i<9;i++){
  vec4 d=impulses[i];float age=t-d.z;
  if(d.w<.1||age>1.6)continue;
  vec2 vq=p-d.xy;float r=length(vq);
  float dr=r-(.04+.71*sqrt(max(.0,age/1.5)))*d.w;
  float env=exp(-abs(dr)*8.)*(1.-smoothstep(.05,1.6,age));
  grad+=.87*(vq/max(.007,r))*sin(dr*56.)*env*d.w;
 }
 }
 grad+=vec2(.08,.135)*cos(dot(p,vec2(1.82,2.32))-2.07*t);
 vec4 uv=projection*vec4(world,1.);
 vec2 st=uv.xy/uv.w*.5+.5+grad*vec2(.012,.036)/(1.+dist*.05);
 vec3 reflection=texture2D(mirror,clamp(st,vec2(.002),vec2(.998))).rgb;
 float shore=8.2+1.17*sin(p.y*.29)+.85*cos(p.y*.53)-3.45*exp(-pow(abs(p.y+2.),2.)/31.)+2.08*exp(-pow(abs(p.y+24.),2.)/28.)-abs(p.x+1.1+2.6*sin(p.y*.098));
 shore=min(shore,min(11.-p.y,p.y+41.));
 float depth=smoothstep(.05,7.45,shore+noise(p)*.48);
 vec2 sand=p+grad*.077+vec2(.07*sin(4.*p.y+t*.76),.075*cos(p.x*5.+t*.5));
 float sh=texture2D(shade,vec2((sand.x+32.)/64.,1.-(sand.y+48.)/64.)).r;
 float sandbar=smoothstep(.52,.9,noise(sand*.37));
 depth=clamp(depth*.94-.23*sandbar,0.,1.);
 vec2 lens=sand+vec2(.099*sin(7.3*sand.x+4.2*sand.y+.7*t),.067*cos(7.*sand.y+3.5*sand.x-.55*t))+.048*grad;
 float caustics=lattice(lens*2.05+vec2(.084*t,-.034*t))*(.16+noise(p*3.4)*.94)*(.18+1.05*noise(p*1.3+t*.056));
 
 float patches=noise(p*.66)+.32*noise(p*2.7);
 vec3 bottom=mix(vec3(.39,.53,.237),vec3(.006,.141,.122),smoothstep(-.02,.86,depth));
 bottom*=.74+.34*patches;bottom+=vec3(1.,.97,.42)*caustics*(.72-.694*depth)*smoothstep(.04,.82,shore);
 bottom+=(.034*sin(sand.y*34.+sin(sand.x*4.))+.048*(noise(p*90.)-.5))*(1.-depth);bottom*=.43+.57*sh;
 vec2 delta=p-outlet.xz;
 float mud=(1.-smoothstep(.1,1.35,length((delta+vec2(1.7,-.8))/vec2(5.,4.))+.24*(noise(p*.86-t*.15)-.5)))*plume;
 float extinction=exp(-mud*(2.3+2.2*depth));
 vec3 sediment=vec3(.37,.225,.094)*(.83+.26*patches+.06*noise(p*5.+t*.3));
 bottom=mix(sediment,bottom,extinction);
 bottom+=.019*vec3(.35,.89,.9)*(1.-depth)*(1.-mud);
 bottom*= .33+.67*smoothstep(-.35,2.4,shore+.52*patches-.55);
 vec3 normal=normalize(vec3(grad.x*.135,1.,grad.y*.145));
 float f=pow(1.-max(0.,dot(eye,normal)),3.);
 vec3 light=normalize(vec3(-.49,.38,-1.));
 float shine=pow(max(0.,dot(light,reflect(-eye,normal))),753.);
 vec3 color=mix(bottom,reflection,clamp(.045+f*.77+.065*(1.-sh),.068,.91));
 color+=vec3(1.,.81,.41)*(shine*4.*sh+wake*.215*(a+c));
 color+=vec3(.061,.092,.064)*max(0.,grad.x*.37+grad.y*.22);
 float radius=length(vec2(loc.x*2.,loc.y*.56));
 color*=.5+.5*smoothstep(.32,1.36,radius);
 float rim=abs(radius-.74-.026*grad.y);
 color+=vec3(.32,.41,.31)*(1.-smoothstep(0.,.021,rim))*max(.18,v*.29)*smoothstep(.1,.7,a);
 color+=vec3(1.,.79,.33)*pow(max(0.,dot(light,reflect(-eye,normal))),33.)*.17*sh;
 color+=vec3(.48,.56,.43)*(1.-smoothstep(.02,.16,shore))*(.3+.35*b);
 
 color=mix(color,vec3(1.,.83,.59),smoothstep(13.,90.,dist)*.67);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
    }),
    0,
    0,
    -12,
  );
  water.rotation.x = -PI / 2;
  let stamp = -1;
  return (time, p, yaw, speed, recovery, low) => {
    scene.userData.surface.draw(time, p, yaw, speed);
    scene.userData.recovery = recovery;
    u.t.value = time;
    u.plume.value = 1 - recovery * 0.9;
    u.boat.value.set(p.x, yaw, p.z);
    u.velocity.value = speed;
    if (time >= stamp && time - stamp < (low ? 0.156 : 0.023) && stamp >= 0)
      return;
    stamp = time;
    if (low && rt.width > 360) rt.setSize(320, 180);
    else if (!low && rt.width < 360) rt.setSize(576, 320);
    reflect.copy(camera);
    reflect.layers.set(0);
    reflect.position.y *= -1;
    let aim = camera.getWorldDirection(V());
    aim.y *= -1;
    reflect.up.set(0, -1, 0);
    reflect.lookAt(aim.add(reflect.position));
    reflect.updateMatrixWorld();
    matrix.multiplyMatrices(
      reflect.projectionMatrix,
      reflect.matrixWorldInverse,
    );
    water.visible = false;
    renderer.setRenderTarget(rt);
    renderer.render(scene, reflect);
    renderer.setRenderTarget(null);
    water.visible = true;
  };
}
export function ecology(scene) {
  const fx = group(scene),
    fish = [],
    birds = [],
    floats = [],
    foam = surfaceEffects(scene);
  fx.layers.set(1);
  for (let i = 0; i < 18; i++) {
    let f = group(fx);
    let c = 0x1e5349;
    blob(f, c, 0, 0.022, 0, 0.038, 0.013, 0.14);
    blob(f, 0x54846a, 0.006, 0.031, 0, 0.014, 0.007, 0.106);
    let tail = group(f, 0, 0, 0.085);
    blob(tail, c, 0, 0.024, 0.061, 0.024, 0.007, 0.092);
    for (let sign of [-1, 1])
      blob(tail, c, sign * 0.018, 0.026, 0.14, 0.013, 0.005, 0.055).rotation.y =
        sign * 0.56;
    let x = range(-1.4, 1.4),
      z = range(-1.7, 1.7);
    let home = V([3, -5, 3][i % 3] + x, 0, [-2, -15, -24][i % 3] + z);
    const scales = new T.MeshBasicMaterial({
      color: 0x13534c,
      transparent: true,
      depthWrite: false,
      opacity: 0.4,
    });
    f.traverse((m) => {
      if (m.isMesh) {
        m.material = scales;
        m.renderOrder = 1;
      }
    });
    f.position.copy(home);
    fish.push({ f, tail, home, angle: 0, v: 0.35, scales });
  }
  // articulated broad wings. Birds fly in a loose formation above the trees.
  for (let j = 0; j < 6; j++) {
    let g = group(scene),
      wings = [];
    blob(g, 0xfff6de, 0, 0, 0, 0.09, 0.095, 0.31);
    rod(g, 0xfff8df, V(0, 0, -0.2), V(0, 0.038, -0.46), 0.052, 0.03);
    blob(g, 0xffefda, 0, 0.04, -0.47, 0.061, 0.058, 0.103);
    rod(g, 0xc88b34, V(0, 0.04, -0.54), V(0, 0.032, -0.75), 0.027, 0.003);
    for (let s of [-1, 1]) {
      let inner = group(g),
        outer = group(inner, 0.38 * s, 0, 0);
      blob(inner, 0xfff5db, 0.2 * s, 0.0, 0, 0.25, 0.04, 0.168);
      blob(outer, 0xfff6ea, 0.19 * s, 0, 0.06, 0.26, 0.026, 0.14);
      for (let i = 0; i < 4; i++)
        blob(
          outer,
          0xe2ded0,
          (0.39 - i * 0.033) * s,
          0,
          i * 0.064,
          0.146,
          0.014,
          0.04,
        ).rotation.y = -s * (0.27 + i * 0.1);
      wings.push({ inner, outer, s });
    }
    birds.push({ g, wings });
  }
  sites.forEach((p, j) => {
    const g = group(scene, ...p.toArray()),
      body = group(g);
    g.name = "buoy";
    const color = j ? 0xf49b22 : 0x16aaa1;
    const shell = new T.MeshStandardMaterial({ color, roughness: 0.35 });
    const rubber = 0x142e33,
      reflector = 0xfaf1cb;
    const steel = new T.MeshStandardMaterial({
      color: 0x93b0ae,
      metalness: 0.37,
      roughness: 0.33,
    });
    shadow(scene, p.x, p.z, 0.9, 0.9);
    // Moulded flotation collar. The rubber rub rail stays just above the water.
    const profile = [
      [0.001, -0.108],
      [0.158, -0.1],
      [0.222, -0.054],
      [0.241, 0.024],
      [0.244, 0.092],
      [0.237, 0.12],
      [0.221, 0.127],
      [0.198, 0.21],
      [0.178, 0.234],
      [0.126, 0.265],
      [0.119, 0.279],
      [0.001, 0.279],
    ];
    mesh(
      body,
      new T.LatheGeometry(
        profile.map((v) => new T.Vector2(...v)),
        52,
      ),
      shell,
    );
    const rim = (y, r, section, c) => {
      mesh(
        body,
        new T.TorusGeometry(r, section, 8, 48),
        c,
        0,
        y,
        0,
      ).rotation.x = PI / 2;
    };
    cyl(body, rubber, 0, 0.065, 0, 0.249, 0.248, 0.047, 48);
    rim(0.087, 0.243, 0.009, rubber);
    rim(0.044, 0.243, 0.009, rubber);
    rim(0.127, 0.224, 0.0047, reflector);
    cyl(body, reflector, 0, 0.188, 0, 0.201, 0.212, 0.034, 48);
    rim(0.232, 0.177, 0.005, shell);
    cyl(body, rubber, 0, 0.282, 0, 0.094, 0.123, 0.036, 36);
    cyl(body, steel, 0, 0.296, 0, 0.075, 0.09, 0.021, 32);
    cyl(body, 0x234448, 0, 0.638, 0, 0.023, 0.032, 0.72, 22);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8,
        dx = sin(a),
        dz = cos(a);
      cyl(body, steel, 0.097 * dx, 0.299, 0.097 * dz, 0.008, 0.008, 0.01, 6);
      let pad = box(
        body,
        shell,
        0.218 * dx,
        0.146,
        0.218 * dz,
        0.032,
        0.032,
        0.01,
        0.004,
      );
      pad.rotation.y = a;
    }
    for (let y of [0.326, 0.586]) {
      cyl(body, rubber, 0, y, 0, 0.042, 0.044, 0.045, 22);
      rim(y + 0.015, 0.041, 0.003, steel);
    }
    for (let y of [0.41, 0.46])
      cyl(body, reflector, 0, y, 0, 0.032, 0.032, 0.028, 22);
    combine(body);
    const sign = group(g, 0, 0.84, 0.045);
    box(sign, rubber, 0, 0, -0.022, 0.457, 0.457, 0.056, 0.027);
    let label = texture(512, 512, (ctx) => {
      const rounded = (a, r, c) => {
        ctx.beginPath();
        ctx.roundRect(a, a, 512 - a * 2, 512 - a * 2, r);
        ctx.fillStyle = c;
        ctx.fill();
      };
      rounded(0, 42, "#133134");
      rounded(8, 35, "#fff0ce");
      const fill = ctx.createLinearGradient(0, 0, 120, 512);
      fill.addColorStop(0, j ? "#ffa52b" : "#10a99d");
      fill.addColorStop(1, j ? "#d55c11" : "#00605f");
      rounded(15, 30, fill);
      ctx.textAlign = "center";
      ctx.font = '700 322px "DM Sans",sans-serif';
      ctx.fillStyle = "#fffced";
      ctx.fillText("AB"[j], 256, 368);
      for (let x of [41, 471])
        for (let y of [41, 471]) {
          for (let [r, c] of [
            [9, "#223435"],
            [6, "#c6cfc7"],
            [2, "#566d6d"],
          ]) {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, TAU);
            ctx.fillStyle = c;
            ctx.fill();
          }
        }
    });
    mesh(
      sign,
      new T.PlaneGeometry(0.447, 0.447),
      new T.MeshBasicMaterial({
        map: label,
        transparent: true,
        alphaTest: 0.31,
      }),
      0,
      0,
      0.007,
    );
    floats.push({ g, sign });
  });
  scene.userData.buoys = floats;
  fx.traverse((o) => o.layers.set(1));
  function tick(t, dt, boat, vel) {
    foam.tick(t, dt);
    fish.forEach(({ f, tail, home }, i) => {
      let d = f.position.distanceTo(boat),
        away = d < 2.5,
        sp = fish[i];
      let goal = away
        ? f.position.clone().sub(boat)
        : V(
            home.x + sin(t * 0.32) * 1.6 - f.position.x,
            0,
            home.z + cos(t * 0.32) * 1.6 - f.position.z,
          );
      let target = Math.atan2(-goal.x, -goal.z),
        dd = target - f.rotation.y;
      f.rotation.y += clamp(
        Math.atan2(sin(dd), cos(dd)),
        -dt * (away ? 7 : 3),
        dt * (away ? 7 : 3),
      );
      sp.v += ((away ? 1.8 : 0.46) - sp.v) * Math.min(1, dt * 5);
      f.translateZ(-dt * sp.v);
      tail.rotation.y = 0.45 * sin(t * 12 + i + sp.v * 3);
      const mud =
        clamp(
          1 -
            Math.hypot(
              (f.position.x - portX + 1.7) / 5,
              (f.position.z - portZ - 0.8) / 4,
            ) *
              0.72,
          0,
          1,
        ) *
        (1 - 0.9 * (scene.userData.recovery || 0));
      let visibility =
        (0.43 + 0.16 * sin(t * 0.91 + i * 7)) * Math.exp(-4.1 * mud);
      sp.scales.opacity = visibility;
      f.visible = visibility > 0.042;
      f.position.y = tide(f.position.x, f.position.z, t) - 0.005;
      f.position.x = clamp(
        f.position.x,
        bank(f.position.z, -1) + 0.8,
        bank(f.position.z, 1) - 0.8,
      );
    });
    birds.forEach(({ g, wings }, j) => {
      let phase = t * 0.075 - j * 0.045;
      g.position.set(
        35 * sin(phase),
        7 + 1.18 * sin(phase * 1.3) + j * 0.13,
        -9 - 30 * cos(phase) - abs(j - 2) * 1.1,
      );
      g.rotation.y = -PI / 2 - phase;
      g.rotation.z = -0.11;
      let power = 0.15 + 0.85 * Math.max(0, Math.sin(t * 1.27 + j * 0.85));
      for (let { inner, outer, s } of wings) {
        inner.rotation.z = s * (0.14 + 0.57 * power * sin(t * 15 + j));
        outer.rotation.z = s * (-0.16 + 0.42 * power * sin(t * 15 + j - 1.1));
      }
    });
    floats.forEach(({ g, sign }, j) => {
      g.position.y = 0.02 * sin(t * 2 + j);
      g.rotation.z = 0.049 * sin(t * 1.9 + j);
    });
  }
  return { ...foam, tick };
}
