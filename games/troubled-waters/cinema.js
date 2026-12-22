import * as T from "three";
import { V, PI, clamp, min, max, cos, sin } from "./world.js";
// Linear frame, local glow from mip levels, warm highlights with a cool shadow toe.
export function cinema(renderer, scene, camera) {
  const buffer = new T.WebGLRenderTarget(4, 4, {
    type: renderer.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    generateMipmaps: true,
    minFilter: T.LinearMipMapLinearFilter,
    samples: Math.min(renderer.capabilities.maxSamples, 2),
  });
  const size = new T.Vector2(),
    post = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    frame: { value: buffer.texture },
    sun: { value: new T.Vector3() },
    pixel: { value: new T.Vector2() },
  };
  const screen = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: `
 varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
 varying vec2 st;uniform sampler2D frame;uniform vec3 sun;uniform vec2 pixel;
 vec3 lin(float level){return textureLod(frame,st,level).rgb;}
 void main(){
 vec3 rgb=lin(0.);
 vec3 avg=lin(1.25);
 vec3 blur=lin(3.3)*.52+lin(5.5)*.48;
 float lum=dot(rgb,vec3(.23,.67,.1));
 vec2 ray=(sun.xy-st)*vec2(1.35,1.);
 float sunveil=sun.z*exp(-3.9*length(ray));
 float vignette=dot(st-.5,st-.5);
 vec3 halo=max(blur-.43,vec3(0.))*.26+sunveil*vec3(.39,.19,.046);
 rgb=rgb*1.04+clamp((rgb-avg)*.11,-.045,.042);
 rgb=mix(vec3(lum),rgb,1.06);
 rgb=rgb*(1.-.50*vignette)+halo;
 rgb+=vec3(.002,.011,.016)*(1.-smoothstep(.035,.26,lum));
 rgb*=vec3(1.034,1.0,.94);
 rgb=pow(max(rgb,vec3(.0001)),vec3(1.075,1.065,1.05));
 rgb=rgb/(1.+.35*max(vec3(0.),rgb-.56));
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  screen.frustumCulled = false;
  post.add(screen);
  return (low) => {
    if (low) {
      renderer.render(scene, camera);
      return;
    }
    renderer.getDrawingBufferSize(size);
    if (buffer.width !== size.x || buffer.height !== size.y) {
      buffer.setSize(size.x, size.y);
      uniforms.pixel.value.set(1 / size.x, 1 / size.y);
    }
    let s = V(-0.57, 0.45, -1).normalize(),
      intensity = Math.max(0, s.dot(camera.getWorldDirection(V()))),
      q = s.multiplyScalar(80).add(camera.position).project(camera);
    uniforms.sun.value.set(0.5 + 0.5 * q.x, 0.5 + 0.5 * q.y, intensity);
    renderer.setRenderTarget(buffer);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(post, lens);
  };
}
