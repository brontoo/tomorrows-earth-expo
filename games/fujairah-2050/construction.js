import * as T from "three";
import { Parts } from "./district.js";
import { parcels, base, smooth } from "./coast.js";

// Each payload finishes on a real roof. The height is the centre of the solar module.
const targets = [
  [-45, 17, 13.68, 29.9, 6.6],
  [0, -0.25, 11.57, 2.68, 11.98],
  [7.1, -2.32, 11.04, 12.17, 8.36],
];
function panel(w, d) {
  const a = new Parts();
  a.put("box", 0, 0, 0, w, 0.19, d, 0x203855);
  const cols = Math.max(2, Math.round(w / 3)),
    rows = Math.max(2, Math.round(d / 2.4));
  for (let i = 0; i <= cols; i++)
    a.put("box", w * (i / cols - 0.5), 0.115, 0, 0.055, 0.04, d, 0x9eafb7);
  for (let i = 0; i <= rows; i++)
    a.put("box", 0, 0.115, d * (i / rows - 0.5), w, 0.04, 0.055, 0xc4d1dc);
  return a.finish();
}
function tower() {
  let a = new Parts();
  const yellow = 0xffae26,
    steel = 0x304453;
  const box = (...v) => a.put("box", ...v);
  box(0, 0.32, 0, 3.5, 0.64, 3.5, 0x86735e);
  for (const s of [-1, 1])
    for (const j of [-1, 1]) {
      box(s * 0.86, 12.6, j * 0.86, 0.19, 25.2, 0.19, yellow);
      for (let i = 0; i < 11; i++) {
        const y = 1.7 + i * 2.15,
          ang = (i % 2 ? 1 : -1) * 0.89;
        if (j === 1) box(0, y, s * 0.86, 2.76, 0.13, 0.12, yellow, 0, ang);
        else box(s * 0.86, y, 0, 2.76, 0.13, 0.12, yellow, Math.PI / 2, ang);
      }
    }
  const baseFrame = a.finish();
  a = new Parts();
  box(0, 24.8, 0, 2.4, 1.25, 2.4, steel);
  box(1.92, 25, 0, 1.78, 2.57, 1.88, yellow);
  box(1.93, 25.3, 0, 1.83, 1.45, 1.91, steel);
  box(0, 28.36, 0, 0.44, 5.8, 0.44, yellow);
  for (const z of [-0.65, 0.65]) {
    for (const y of [26.6, 27.68]) box(10.5, y, z, 36, 0.16, 0.17, yellow);
    for (let i = 0; i < 30; i++)
      box(
        -6.9 + i * 1.2,
        27.15,
        z,
        1.62,
        0.126,
        0.12,
        yellow,
        0,
        (i % 2 ? 1 : -1) * 0.74
      );
    for (const end of [-7, 12, 24]) {
      box(
        end / 2,
        29.42,
        z,
        Math.hypot(end, 3.56),
        0.085,
        0.085,
        steel,
        0,
        Math.atan2(-3.56, end)
      );
    }
  }
  box(-6.1, 26.45, 0, 2.8, 2.54, 2.54, 0x56616a);
  return { baseFrame, mast: a.finish() };
}
function hoist() {
  const rig = new T.Group(),
    { baseFrame, mast } = tower(),
    trolley = new T.Group();
  const block = new T.Mesh(
    new T.BoxGeometry(1.54, 0.62, 1.83),
    new T.MeshStandardMaterial({ color: 0xbb5125 })
  );
  block.position.y = 26.42;
  trolley.add(block);
  const line = new T.Mesh(
    new T.CylinderGeometry(0.072, 0.072, 1, 6),
    new T.MeshBasicMaterial({ color: 0x18222c })
  );
  const hook = new T.Mesh(
    new T.BoxGeometry(0.78, 1, 0.8),
    new T.MeshStandardMaterial({ color: 0xffb02c })
  );
  trolley.add(line, hook);
  mast.add(trolley);
  rig.add(baseFrame, mast);
  const sling = new T.LineSegments(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({ color: 0x192c33 })
  );
  sling.frustumCulled = false;
  rig.add(sling);
  const vertices = new T.BufferAttribute(new Float32Array(24), 3);
  sling.geometry.setAttribute("position", vertices);
  rig.visible = false;
  rig.traverse(m => {
    m.castShadow = false;
  });
  function pose(id, site, p, load) {
    const { x, z } = parcels[site];
    const [tx, tz, ty, w, d] = targets[id];
    const mx = id === 0 ? -65.9 : -16.3,
      mz = tz + 2;
    rig.position.set(id === 0 ? 0 : x, base, id === 0 ? 0 : z);
    mast.position.set(mx, 0, mz);
    baseFrame.position.copy(mast.position);
    const turn = smooth(0.47, 0.75, p),
      drop = smooth(0.75, 0.91, p),
      release = smooth(0.92, 1, p);
    const yaw = Math.atan2(mz - tz, tx - mx) + 0.4 * (1 - turn);
    mast.rotation.y = yaw;
    const arm = Math.hypot(tx - mx, tz - mz) - 2.5 * (1 - turn);
    trolley.position.x = arm;
    const px = mx + Math.cos(yaw) * arm,
      pz = mz - Math.sin(yaw) * arm;
    const py = 20 + (ty - 20) * drop;
    const lift = py - base + 4.12 + 9 * release;
    line.scale.y = 26.4 - lift;
    line.position.y = (26.4 + lift) / 2;
    hook.position.y = lift;
    if (p < 0.92) load.position.set(px, py, pz);
    else load.position.set(tx, ty, tz);
    sling.visible = p < 0.92;
    for (let i = 0; i < 4; i++) {
      vertices.setXYZ(i * 2, px, lift, pz);
      vertices.setXYZ(
        i * 2 + 1,
        px + (i % 2 ? 1 : -1) * w * 0.38,
        py - base + 0.15,
        pz + (i > 1 ? 1 : -1) * d * 0.38
      );
    }
    vertices.needsUpdate = true;
    rig.visible = p < 1;
  }
  return { rig, pose };
}
export function works(scene, models) {
  const crane = hoist();
  scene.add(crane.rig);
  const projects = models.map((model, id) => {
    const cut = new T.Plane(new T.Vector3(0, -1, 0), 6);
    const load = panel(...targets[id].slice(3));
    const pieces = [];
    model.traverse(mesh => {
      if (mesh.isMesh) {
        pieces.push(mesh);
        mesh.material.clippingPlanes = [cut];
        mesh.material.clipShadows = true;
      }
    });
    model.add(load);
    return { model, load, cut, pieces };
  });
  let current = -1,
    lot = -1;
  function update(plan, id, site, building) {
    crane.rig.visible = false;
    current = building ? id : -1;
    lot = site;
    projects.forEach(({ model, load, cut, pieces }, i) => {
      const slot = i === current ? site : plan[i];
      model.visible = slot >= 0;
      if (!model.visible) return;
      if (i !== 0) model.position.set(parcels[slot].x, 0, parcels[slot].z);
      const [tx, tz, ty] = targets[i];
      load.position.set(tx, ty, tz);
      for (const m of pieces) m.castShadow = true;
      load.traverse(m => {
        if (m.isMesh) m.castShadow = i !== current;
      });
      cut.constant = 100;
    });
  }
  function animate(progress) {
    if (current < 0) return;
    const { load, cut } = projects[current];
    // Reveal the slabs, structure and finish without stretching walls or windows.
    cut.constant =
      6 +
      0.26 * smooth(0.06, 0.21, progress) +
      (current === 0 ? 8.5 : 6.2) * smooth(0.22, 0.72, progress);
    crane.pose(current, lot, progress, load);
  }
  return { update, animate };
}
