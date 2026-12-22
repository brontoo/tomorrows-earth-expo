import { group, blob, box, tube, span, shadow } from "./world.js";
import { trousers, clothMat } from "./character.js";
window.ready = (async () => {
  await document.querySelector("#noura").decode();
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1.28, 1.28, 0.836, -0.836, 0.1, 50);
  const renderer = new T.WebGLRenderer({
    canvas: document.getElementById("sea"),
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(2048, 1338);
  scene.background = new T.Color(0xfff4e5);
  scene.add(new T.HemisphereLight(0xfff7ef, 0xe1d5c4, 1.53));
  let sun = new T.DirectionalLight(0xffe8d5, 2.6);
  sun.position.set(1.2, 1.3, -1.6);
  scene.add(sun);
  let edge = new T.DirectionalLight(0xffffff, 2.9);
  edge.position.set(-1, 1, 1.3);
  scene.add(edge);
  const skin = clothMat(0xc47c47, 0.049, 0.038, 0.42),
    navy = clothMat(0x252f42, 0.039, 0.14, 0.31);
  const poses = [];
  function upright(x, a, tilt) {
    const parent = group(scene, x, 0, 0),
      rig = craft(new T.Scene());
    const { torso, head, arms } = rig;
    parent.rotation.y = a;
    parent.add(torso);
    torso.position.set(0, 0.793, 0);
    head.rotation.y = tilt;
    head.rotation.z = -tilt * 0.59;
    head.rotation.x = -0.069;
    blob(parent, navy, 0, 0.759, 0.011, 0.132, 0.093, 0.085, 3);
    for (const { s, a, b, c, d } of arms) {
      parent.add(a, b, c, d);
      b.children.length = 0;
      b.geometry.scale(1, 1 / 0.852, 1);
      b.geometry.translate(0, 0.5 / 0.852 - 0.5, 0);
      const shoulder = V(s * 0.13, 1.152, -0.013),
        elbow = V(s * 0.168, 0.941, 0.008),
        wrist = V(s * 0.197, 0.733, -0.036);
      span(a, shoulder, elbow, 0.042);
      span(b, elbow, wrist, 0.034);
      c.position.copy(elbow);
      d.position.copy(shoulder);
      for (let [y, r, c] of [
        [0.433, 0.678, 0x809888],
        [0.45, 0.675, 0xaac5ae],
        [0.48, 0.672, 0x809888],
      ]) {
        let cuff = new T.Mesh(
          new T.CylinderGeometry(r, r, 0.032, 20),
          clothMat(c),
        );
        cuff.position.y = y;
        b.add(cuff);
      }
      const hand = group(parent, ...wrist.toArray());
      hand.rotation.x = 0.08;
      hand.rotation.y = -s * 0.18;
      blob(hand, skin, 0, -0.023, 0.003, 0.02, 0.046, 0.031, 3);
      blob(hand, skin, 0, -0.001, 0.001, 0.017, 0.026, 0.021, 3);
      for (let i = 0; i < 4; i++) {
        let z = (i - 1.5) * 0.015,
          l = [0.103, 0.109, 0.107, 0.096][i];
        tube(
          hand,
          skin,
          [
            [0, -0.032, z],
            [s * 0.006, -0.068, z],
            [s * 0.004, -0.093, z],
            [-s * 0.007, -l, z - 0.004],
          ],
          0.0079,
        );
        blob(hand, skin, -s * 0.007, -l, z - 0.004, 0.0074, 0.0074, 0.0074, 2);
      }
      tube(
        hand,
        skin,
        [
          [0, -0.014, -0.009],
          [-s * 0.01, -0.036, -0.028],
          [-s * 0.021, -0.062, -0.035],
        ],
        0.0105,
      );
      blob(hand, skin, -s * 0.021, -0.062, -0.035, 0.0104, 0.0104, 0.0104, 2);
      const shift = s === 1 ? 0.026 : 0;
      const hip = V(s * 0.064, 0.77, 0.01),
        knee = V(s * (0.081 + shift), 0.435, -0.024 + shift * 2),
        foot = V(s * (0.088 + shift * 1.7), 0.082, 0.008 + shift * 4);
      trousers(parent, s, hip, knee, foot, true);
      shadow(parent, foot.x, foot.z - 0.04, 0.28, 0.52, 0.56, 0.002);
    }
    shadow(parent, 0, 0.04, 1.01, 0.6, 0.16, 0.001);
    poses.push(parent);
  }
  upright(0.981, 0.495, -0.135);
  upright(0.395, 1.56, 0);
  upright(-0.1, 2.64, -0.02);
  const rig = craft(new T.Scene()),
    parent = group(scene, -0.813, 0, 0);
  parent.rotation.y = 0.42;
  parent.scale.setScalar(2.47);
  parent.add(rig.torso);
  rig.torso.position.set(0, -0.229, 0);
  rig.head.rotation.z = 0.091;
  rig.head.rotation.x = -0.07;
  for (let { s, a, b, c, d } of rig.arms) {
    parent.add(a, b, c, d);
    const shoulder = V(s * 0.13, 0.13, -0.013),
      elbow = V(s * 0.164, -0.084, 0.005),
      wrist = V(s * 0.174, -0.335, -0.032);
    span(a, shoulder, elbow, 0.042);
    span(b, elbow, wrist, 0.034);
    c.position.copy(elbow);
    d.position.copy(shoulder);
  }
  parent.position.y = 0.274;
  window.shot = () => {
    camera.position.set(0, 1, -6);
    camera.lookAt(0, 0.746, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL("image/jpeg", 0.965);
  };
})();
