import * as T from "three";

export const WATERLINE = 0.17;
const STROKE_DISTANCE = 4.4;
const TAU = Math.PI * 2;
export const damping = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
export function dampAngle(current: number, target: number, weight: number) {
  const delta = target - current;
  return current + Math.atan2(Math.sin(delta), Math.cos(delta)) * weight;
}

export function kayakMotion() {
  let phase = 0,
    strength = 0,
    yaw = 0;
  return {
    reset(heading: number) {
      yaw = heading;
      phase = strength = 0;
    },
    advance(dx: number, dz: number, dt: number) {
      const distance = Math.hypot(dx, dz);
      const moving = distance > 0.0001;
      if (moving) yaw = dampAngle(yaw, Math.atan2(-dx, -dz), damping(13, dt));
      strength = T.MathUtils.lerp(strength, moving ? 1 : 0, damping(10, dt));
      const before = phase;
      phase += distance / STROKE_DISTANCE;
      // The low blade reaches the water near a quarter turn on each side.
      const stroke = Math.floor((phase + 0.25) * 2);
      const contact = Math.floor((before + 0.25) * 2) !== stroke;
      const wave = phase * TAU;
      if (phase >= 1) phase %= 1;
      return {
        yaw,
        strength,
        wave,
        contact: contact ? (stroke % 2 ? -1 : 1) : 0,
      };
    },
  };
}

export function paddleWater(world: T.Scene) {
  // A small, preallocated wake pool: no geometries or meshes are created during paddling.
  const ringPool = Array.from({ length: 16 }, () => ({ x: 0, z: 0, life: 0, strength: 1 }));
  const dropPool = Array.from({ length: 24 }, () => ({
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    life: 0,
  }));
  let nextRing = 0,
    nextDrop = 0;
  const dummy = new T.Object3D();
  const ringGeometry = new T.RingGeometry(0.76, 1, 20).rotateX(-Math.PI / 2);
  const ring = new T.InstancedMesh(
    ringGeometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute float fade; varying float opacity; void main(){opacity=fade;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float opacity; void main(){gl_FragColor=vec4(.84,.94,.90,opacity);\n#include <colorspace_fragment>\n}`,
    }),
    ringPool.length
  );
  const fade = new T.InstancedBufferAttribute(
    new Float32Array(ringPool.length),
    1
  ).setUsage(T.DynamicDrawUsage);
  ringGeometry.setAttribute("fade", fade);
  const drop = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 4),
    new T.MeshBasicMaterial({ color: 0xdaf6ee }),
    dropPool.length
  );
  for (const mesh of [ring, drop]) {
    mesh.count = 0;
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    world.add(mesh);
  }
  return {
    splash(x: number, z: number, dx: number, dz: number) {
      Object.assign(ringPool[nextRing++ % ringPool.length], {
        x,
        z,
        life: 0.8,
        strength: 1,
      });
      for (let i = 0; i < 4; i++) {
        const angle = i * 2.4 + nextRing;
        Object.assign(dropPool[nextDrop++ % dropPool.length], {
          x,
          y: WATERLINE + 0.035,
          z,
          vx: Math.cos(angle) * 0.56 - dx * 0.42,
          vy: 0.68 + i * 0.095,
          vz: Math.sin(angle) * 0.56 - dz * 0.42,
          life: 0.37,
        });
      }
    },
    // Gentle stern wake between strokes. Reuses the same batched ripple mesh
    // without spawning the spray particles reserved for paddle contact.
    wake(x: number, z: number) {
      Object.assign(ringPool[nextRing++ % ringPool.length], {
        x,
        z,
        life: 0.8,
        strength: 0.38,
      });
    },
    update(dt: number) {
      let r = 0,
        d = 0;
      for (const p of ringPool) {
        if ((p.life = Math.max(0, p.life - dt)) === 0) continue;
        const age = 1 - p.life / 0.8;
        dummy.position.set(p.x, WATERLINE + 0.009, p.z);
        dummy.scale.setScalar((0.14 + 0.71 * age) * (p.strength < 1 ? 0.78 : 1));
        dummy.updateMatrix();
        // Soft ease-out makes the ripples dissolve rather than disappear abruptly.
        fade.setX(r, (1 - age) * (1 - age) * 0.49 * p.strength);
        ring.setMatrixAt(r++, dummy.matrix);
      }
      for (const p of dropPool) {
        if ((p.life = Math.max(0, p.life - dt)) === 0) continue;
        p.vy -= 4 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        if (p.y < WATERLINE) {
          p.life = 0;
          continue;
        }
        dummy.position.set(p.x, p.y, p.z);
        dummy.scale.setScalar(0.023 * Math.min(1, p.life * 8));
        dummy.updateMatrix();
        drop.setMatrixAt(d++, dummy.matrix);
      }
      ring.count = r;
      drop.count = d;
      ring.visible = r > 0;
      drop.visible = d > 0;
      if (r) {
        ring.instanceMatrix.needsUpdate = true;
        fade.needsUpdate = true;
      }
      if (d) drop.instanceMatrix.needsUpdate = true;
    },
    clear() {
      if (!ring.visible && !drop.visible) return;
      for (const p of ringPool) p.life = 0;
      for (const p of dropPool) p.life = 0;
      ring.visible = drop.visible = false;
      ring.count = drop.count = 0;
    },
  };
}
