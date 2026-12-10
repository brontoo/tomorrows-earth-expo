import * as T from "three";

/** Low-poly explorer, built from shared primitives so a fourth GLB is unnecessary. */
export function explorer() {
  const root = new T.Group();
  const cloth = (color: number) =>
    new T.MeshStandardMaterial({ color, roughness: 0.86 });
  const coat = cloth(0xb28238),
    olive = cloth(0x45534a),
    sole = cloth(0x2e2921),
    skin = cloth(0xaa7957),
    pack = cloth(0x384b38),
    trim = cloth(0x82714b);
  const dummy = new T.BoxGeometry(1, 1, 1),
    ball = new T.SphereGeometry(1, 10, 7),
    tube = new T.CylinderGeometry(0.5, 0.64, 1, 8);
  function part(
    parent: T.Group,
    geo: T.BufferGeometry,
    mat: T.Material,
    y: number,
    sx: number,
    sy: number,
    sz: number,
    x = 0,
    z = 0
  ) {
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    parent.add(mesh);
    return mesh;
  }
  const body = new T.Group();
  root.add(body);
  part(body, tube, coat, 1.16, 0.68, 0.66, 0.39);
  part(body, dummy, olive, 0.83, 0.5, 0.27, 0.34);
  part(body, ball, skin, 1.61, 0.17, 0.21, 0.16);
  part(body, ball, olive, 1.72, 0.198, 0.132, 0.19);
  part(body, ball, olive, 1.686, 0.175, 0.035, 0.19, 0, -0.105);
  part(body, dummy, pack, 1.225, 0.45, 0.47, 0.22, 0, 0.26);
  part(body, ball, pack, 1.417, 0.225, 0.085, 0.128, 0, 0.263);
  part(body, dummy, pack, 1.115, 0.32, 0.2, 0.08, 0, 0.385);
  part(body, dummy, trim, 1.28, 0.06, 0.43, 0.032, -0.141, 0.38);
  part(body, dummy, trim, 1.28, 0.06, 0.43, 0.032, 0.141, 0.38);
  const badge = part(
    body,
    ball,
    cloth(0xcdbe79),
    1.33,
    0.058,
    0.081,
    0.017,
    0,
    0.392
  );
  badge.rotation.z = -0.45;
  const limbs: T.Group[] = [];
  for (const side of [-1, 1]) {
    const hip = new T.Group();
    hip.position.set(side * 0.16, 0.78, 0);
    body.add(hip);
    part(hip, tube, olive, -0.19, 0.235, 0.44, 0.23);
    const shin = new T.Group();
    shin.position.y = -0.4;
    hip.add(shin);
    part(shin, tube, olive, -0.13, 0.19, 0.31, 0.21);
    part(shin, dummy, sole, -0.29, 0.185, 0.15, 0.295, 0, -0.045);
    const shoulder = new T.Group();
    shoulder.position.set(side * 0.369, 1.4, 0);
    body.add(shoulder);
    shoulder.rotation.z = side * 0.1;
    part(shoulder, tube, coat, -0.155, 0.21, 0.41, 0.22);
    part(shoulder, ball, skin, -0.417, 0.09, 0.115, 0.08);
    limbs.push(hip, shin, shoulder);
  }
  return {
    root,
    pose(angle: number, strength: number) {
      body.position.y = Math.abs(Math.sin(angle)) * strength * 0.055;
      for (let i = 0; i < 2; i++) {
        const a = angle + i * Math.PI;
        limbs[i * 3].rotation.x = Math.sin(a) * strength * 0.61;
        limbs[i * 3 + 1].rotation.x =
          Math.max(0, -Math.cos(a)) * strength * 0.6;
        limbs[i * 3 + 2].rotation.x = -Math.sin(a) * strength * 0.48;
      }
    },
  };
}
