import { buildHull, blades } from "./marine.js";
import { shadow, group } from "./world.js";
window.ready = (async () => {
  const studio = new T.Scene();
  const lens = new T.OrthographicCamera(
    -1.79,
    1.79,
    1.0069,
    -1.0069,
    0.05,
    100,
  );
  const renderer = new T.WebGLRenderer({
    canvas: $("#sea"),
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(1920, 1080);
  studio.background = new T.Color(0xfff5e7);
  studio.add(new T.HemisphereLight(0xfff6e9, 0xaebac3, 1.21));
  const sun = new T.DirectionalLight(0xffebca, 2.21);
  sun.position.set(-1.2, 2, -1);
  studio.add(sun);
  const edge = new T.DirectionalLight(0xfffaef, 2.46);
  edge.position.set(1, 1, 1.3);
  studio.add(edge);
  buildHull(studio);
  for (let [w, h, o] of [
    [1.04, 3.72, 0.27],
    [0.67, 3.09, 0.52],
    [0.52, 2.85, 0.48],
  ]) {
    const so = shadow(studio, -0.018, -0.12, w, h, o, -0.107);
    so.material.color.set(0x532810);
  }
  const showcase = group(studio);
  const paddle = group(showcase);
  blades(paddle);
  for (const s of [-1, 0, 1]) {
    const contact = shadow(
      showcase,
      0.94 * s,
      0,
      s ? 0.61 : 1.73,
      s ? 0.206 : 0.05,
      s ? 0.26 : 0.22,
    );
    contact.material.color.set(0x632b18);
    contact.rotation.x = 0;
    contact.position.set(0.94 * s, -0.09, -0.081);
  }
  window.shot = (a = 2.05, h = 3.54, y = -0.031, height = -0.763) => {
    lens.position.set(-sin(a) * 5, h, -0.094 + cos(a) * 5);
    lens.lookAt(0, y, -0.094);
    lens.updateMatrixWorld();
    showcase.quaternion.copy(lens.quaternion);
    showcase.position
      .set(0, height, 0)
      .applyQuaternion(lens.quaternion)
      .add(V(0, y, -0.094));
    renderer.render(studio, lens);
    return renderer.domElement.toDataURL("image/jpeg", 0.976);
  };
})();
