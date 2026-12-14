import * as T from "three";

const weather = /* glsl */ `
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float field(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),u.x),mix(hsh(i+vec2(0,1)),hsh(i+1.),u.x),u.y);}
float ripple(vec2 p){return sin(p.x*1.8+p.y*3.1+field(p*1.3)*2.)*.54+sin(p.x*3.6-p.y*4.+field(p*.7)*4.)*.28;}
`;
// Shared sky gradient so the water can mirror the same sky the dome draws.
const skyTone = /* glsl */ `
vec3 skyTone(vec3 d){
  float height=max(0.,d.y);
  vec3 line=vec3(.72,.74,.66), zenith=vec3(.22,.42,.57);
  vec3 sunDir=normalize(vec3(-.54,.31,-.77));
  float horizon=1.-smoothstep(.015,.48,height);
  float glow=pow(max(0.,dot(d,sunDir)),5.);
  vec3 c=mix(line,zenith,smoothstep(0.,.73,height));
  c=mix(c,vec3(.95,.64,.39),horizon*.25);
  c=mix(c,vec3(1.,.76,.48),glow*.43);
  float disc=pow(max(0.,dot(d,sunDir)),380.);
  c+=vec3(1.,.88,.65)*disc*.92;
  return c;
}
`;
export const haze = 0xb7c8bd;
export function addAtmosphere(world: T.Scene) {
  const background = new T.Mesh(
    new T.SphereGeometry(134, 20, 14),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 d;${weather}${skyTone}
      void main(){vec3 sky=normalize(d);float height=max(0.,sky.y);
      vec3 c=skyTone(sky);
      float veil=field(sky.xz*7.+sky.y*5.)*field(sky.xz*19.+sky.y*9.);
      float clouds=smoothstep(.36,.69,veil)*smoothstep(.08,.38,height)*.27;
      c=mix(c,vec3(.91,.84,.69),clouds);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    })
  );
  world.add(background);
  background.renderOrder = -10;
}
export function coastSand() {
  const sand = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.91,
  });
  sand.onBeforeCompile = s => {
    s.vertexShader = "varying vec3 ground;\n" + s.vertexShader;
    s.vertexShader = s.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nground=position;"
    );
    s.fragmentShader = "varying vec3 ground;\n" + weather + s.fragmentShader;
    s.fragmentShader = s.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec2 g=ground.xz;
      float damp=1.-smoothstep(.16,.49,ground.y);
      float mult=.72+field(g*.48)*.33+field(g*5.)*.155;
      float ridges=.5+.5*ripple(g*.95);
      float grain=field(g*27.);
      mult+=ridges*.085+smoothstep(.66,.94,grain)*.07;
      diffuseColor.rgb*=mult;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.72,.65),damp*.58);
      diffuseColor.rgb+=vec3(.07,.16,.12)*(.72+ridges*.28)*(1.-smoothstep(-.75,.19,ground.y))*.56;
    `
    );
  };
  return sand;
}
export function coastWater(sites: T.Vector2[]) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: {
      clock: { value: 0 },
      clarity: { value: 0 },
      repaired: { value: 0 },
      sites: { value: sites },
      quality: { value: 1 },
    },
    vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec3 p;uniform float clock,clarity,repaired,quality;uniform vec2 sites[12];${weather}${skyTone}
    void main(){
      float d=abs(p.x-2.2*sin(p.z*.16));
      float bed=.66-1.59*exp(-pow(d/4.55,2.));
      float depth=max(0.,.17-bed);
      float local=0.; for(int i=0;i<12;i++){ if(float(i)<repaired){vec2 site=sites[i];local=max(local,.27*(1.-smoothstep(.7,3.4,distance(p.xz,site))));}}
      float recovery=clamp(clarity+local,0.,1.);
      vec2 a=p.xz;float small=field(a*1.17+vec2(clock*.16,clock*.21));
      float soft=field(a*vec2(.67,.33)+vec2(clock*.09,-clock*.21));
      vec3 dirty=mix(vec3(.062,.085,.043),vec3(.20,.16,.080),soft*.88);
      vec3 fresh=mix(vec3(.045,.48,.38),vec3(.025,.26,.31),smoothstep(.05,.96,depth));
      vec3 c=mix(dirty,fresh,recovery);
      float wave1=ripple(a*.81+vec2(clock*.14,-clock*.3));
      float wave2=sin(a.x*4.5+a.y*11.+small*5.-clock*1.4);
      float micro=sin(a.x*13.1+a.y*7.7-clock*2.2)*sin(a.y*10.7-a.x*4.8+clock*1.3);
      vec3 n=normalize(vec3(-wave1*.054+micro*.012,1.,wave2*.034+micro*.011));
      vec3 v=normalize(cameraPosition-p);float grazing=pow(1.-clamp(dot(n,v),0.,1.),3.);
      float foam=pow(.5+.5*sin(a.y*5.2+small*5.6+a.x*1.2-clock*.7),13.)*(.32+soft*.68);
      float lap=1.-smoothstep(.0,.10,depth);
      float lapWave=pow(.5+.5*sin(depth*95.-clock*1.6+small*4.2),6.);
      foam=min(1.,foam+lap*lapWave*.85);
      float caustic=pow(.5+.5*sin(a.x*15.+a.y*9.+small*5.),8.)*pow(.5+.5*sin(a.x*7.-a.y*14.3+soft*4.+clock),7.);
      float glint=pow(max(0.,dot(reflect(-normalize(vec3(-.54,.36,-.77)),n),v)),27.);
      vec3 mirror=skyTone(reflect(-v,n));
      c=mix(c,mirror,grazing*mix(.10,.46,recovery));
      c=mix(c,mirror*vec3(1.05,1.04,1.),grazing*grazing*mix(.04,.22,recovery));
      float sunLane=pow(max(0.,dot(reflect(-normalize(vec3(-.54,.36,-.77)),n),v)),62.);
      c=mix(c,vec3(.94,.97,.87),(foam*.17+glint*.19+sunLane*.10)*(recovery*.8+.2));
      float shallow=smoothstep(.6,.03,depth)*recovery;
      c+=vec3(.035,.065,.037)*shallow*(.4+.6*small);
      c+=recovery*quality*caustic*vec3(.23,.38,.32)*(1.-smoothstep(.2,1.2,depth));
      c=mix(c,vec3(.55,.64,.60),smoothstep(29.,104.,distance(p,cameraPosition))*.92);
      float alpha=mix(.99,mix(.13,.63,smoothstep(.0,1.17,depth)),recovery)+grazing*.06;
      alpha=mix(alpha,1.,smoothstep(27.,56.,-p.z));
      gl_FragColor=vec4(c,clamp(alpha,0.,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
}
