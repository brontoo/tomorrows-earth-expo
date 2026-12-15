import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { dampAngle, damping } from "./kayakMotion";

const X = new T.Vector3(1, 0, 0);
const ORIGIN = new T.Vector3();
const SEATED_BONES = [
  ["UpperLeg.L", -1.05],
  ["UpperLeg.R", -1.05],
  ["LowerLeg.L", 1.27],
  ["LowerLeg.R", 1.27],
  ["Torso", -0.1],
  ["Chest", 0.08],
  ["UpperArm.L", -0.54],
  ["UpperArm.R", -0.54],
  ["LowerArm.L", -0.37],
  ["LowerArm.R", -0.37],
] as const;

/** Restrained equipment detailing; the existing skinned rig and its animation clips stay intact. */
function flotationVest() {
  const vest = new T.Group();
  vest.name = "CoastalFieldSafetyVest";
  vest.position.set(0, 1.19, -0.255);
  const fabric = new T.MeshStandardMaterial({
    color: 0xcf6b39,
    roughness: 0.91,
    metalness: 0,
  });
  const edging = new T.MeshStandardMaterial({
    color: 0x283f36,
    roughness: 0.95,
  });
  const reflector = new T.MeshStandardMaterial({
    color: 0xe4dbad,
    roughness: 0.58,
    metalness: 0.05,
  });
  const panelGeometry = new RoundedBoxGeometry(0.15, 0.43, 0.095, 3, 0.026);
  for (const side of [-1, 1]) {
    const panel = new T.Mesh(panelGeometry, fabric);
    panel.position.set(side * 0.105, 0.02, 0);
    panel.castShadow = true;
    vest.add(panel);

    const reflectiveStrip = new T.Mesh(
      new T.BoxGeometry(0.11, 0.025, 0.006),
      reflector
    );
    reflectiveStrip.position.set(side * 0.105, 0.125, -0.051);
    vest.add(reflectiveStrip);

    const shoulder = new T.Mesh(
      new RoundedBoxGeometry(0.084, 0.15, 0.08, 2, 0.013),
      edging
    );
    shoulder.position.set(side * 0.12, 0.285, 0.065);
    shoulder.rotation.z = side * 0.18;
    vest.add(shoulder);
  }

  const belt = new T.Mesh(new T.BoxGeometry(0.37, 0.038, 0.12), edging);
  belt.position.set(0, -0.185, 0.02);
  vest.add(belt);
  const buckle = new T.Mesh(
    new RoundedBoxGeometry(0.073, 0.039, 0.014, 2, 0.006),
    reflector
  );
  buckle.position.set(0, -0.185, -0.051);
  vest.add(buckle);

  // A small three-colour UAE field badge, constructed from geometry rather
  // than an external flag texture or a network-dependent decorative asset.
  const badge = new T.Group();
  badge.position.set(-0.105, 0.045, -0.053);
  const palette = [
    new T.MeshBasicMaterial({ color: 0x16844b, side: T.DoubleSide }),
    new T.MeshBasicMaterial({ color: 0xf9f6e9, side: T.DoubleSide }),
    new T.MeshBasicMaterial({ color: 0x222525, side: T.DoubleSide }),
    new T.MeshBasicMaterial({ color: 0xbe312d, side: T.DoubleSide }),
  ];
  for (let i = 0; i < 3; i++) {
    const stripe = new T.Mesh(new T.PlaneGeometry(0.047, 0.016), palette[i]);
    stripe.position.set(0.014, 0.017 - i * 0.016, -0.001);
    badge.add(stripe);
  }
  const red = new T.Mesh(new T.PlaneGeometry(0.013, 0.048), palette[3]);
  red.position.set(-0.017, 0.001, -0.002);
  badge.add(red);
  vest.add(badge);
  vest.visible = false;
  return vest;
}

function finishHeroMaterials(model: T.Group) {
  const seen = new Set<T.Material>();
  model.traverse(object => {
    if (!(object instanceof T.Mesh)) return;
    object.castShadow = true;
    object.receiveShadow = true;
    // Skinned meshes change their world bounds substantially while sitting.
    // Prevent the character from vanishing because of a stale bind-pose bound.
    if (object instanceof T.SkinnedMesh) object.frustumCulled = false;
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      if (seen.has(material) || !(material instanceof T.MeshStandardMaterial))
        continue;
      seen.add(material);
      const name = material.name.toLowerCase();
      if (name === "skin") {
        material.color.setHex(0xb88c6c);
        material.roughness = 0.76;
        material.metalness = 0;
      } else if (name === "hair" || name === "eyebrows") {
        material.color.setHex(0x211c19);
        material.roughness = 0.85;
      } else if (name.includes("bodygreen")) {
        material.color.setHex(0xd1b98c);
        material.roughness = 0.94;
      } else if (name.includes("bodylightgreen")) {
        material.color.setHex(0x9c875f);
        material.roughness = 0.95;
      } else if (name.includes("legsbrown")) {
        material.color.setHex(0x3c5140);
        material.roughness = 0.97;
      } else if (name.includes("backpack")) {
        material.roughness = 0.92;
      } else if (name === "eye") {
        material.color.setHex(0x24201b);
        material.roughness = 0.35;
      }
      material.envMapIntensity = 0.6;
      material.needsUpdate = true;
    }
  });
}

/**
 * Uses the verified source skeleton (Head, UpperLeg.L/R, LowerLeg.L/R and
 * shoulders) to create a seated paddling pose. We do not substitute a second
 * avatar or require animations that the existing GLB does not contain.
 */
export function explorer() {
  const root = new T.Group();
  root.name = "AbuDhabiFieldExplorer";
  const mark = new T.Mesh(
    new T.RingGeometry(0.27, 0.33, 28).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0xb7a175,
      transparent: true,
      opacity: 0.65,
    })
  );
  mark.position.y = 0.035;
  root.add(mark);
  const vest = flotationVest();
  root.add(vest);
  let mixer: T.AnimationMixer | undefined;
  let idle: T.AnimationAction | undefined;
  let walk: T.AnimationAction | undefined;
  let act: T.AnimationAction | undefined;
  const bones = new Map<string, T.Bone>();
  const deltaRotation = new T.Quaternion();
  let actionFrame = -1;
  let locomotion = 0;
  let seated = false;
  let seatBlend = 0;
  let strokePower = 0;
  let strokePhase = 0;
  let loaded = false;
  let rigMount: T.Group | undefined;

  return {
    root,
    install(model: T.Group, clips: T.AnimationClip[]) {
      if (loaded) return;
      loaded = true;
      finishHeroMaterials(model);
      const bounds = new T.Box3().setFromObject(model, true);
      const size = bounds.getSize(new T.Vector3());
      const mount = new T.Group();
      model.position.y -= bounds.min.y;
      mount.scale.setScalar(1.89 / Math.max(size.y, 0.01));
      // The source rig faces +Z. Walking and the kayak use local -Z.
      mount.rotation.y = Math.PI;
      mount.add(model);
      root.add(mount);
      rigMount = mount;
      mark.visible = false;

      model.traverse(object => {
        if (object instanceof T.Bone) bones.set(object.name, object);
      });
      mixer = new T.AnimationMixer(model);
      const action = (name: string) => {
        const clip = clips.find(clip => clip.name === name);
        return clip ? mixer?.clipAction(clip) : undefined;
      };
      idle = action("Idle_Neutral");
      walk = action("Walk");
      act = action("Interact");
      idle?.reset().play().setEffectiveWeight(1);
      walk?.reset().play().setEffectiveWeight(0);
      act?.setLoop(T.LoopOnce, 1);
      if (act) act.clampWhenFinished = false;
      mixer.update(0.001);
    },
    setBoarded(next: boolean) {
      if (seated === next) return;
      seated = next;
      strokePower = 0;
      act?.stop();
      if (next) locomotion = 0;
    },
    setPaddle(strength: number, wave: number) {
      strokePower = T.MathUtils.clamp(strength, 0, 1);
      strokePhase = wave;
    },
    update(dt: number, moving: boolean, motionReduced: boolean, repairs: number) {
      const delta = T.MathUtils.clamp(dt, 0, 0.05);
      const blend = damping(motionReduced ? 15 : 7.5, delta);
      seatBlend = T.MathUtils.lerp(seatBlend, seated ? 1 : 0, blend);
      if (Math.abs(seatBlend - Number(seated)) < 0.001)
        seatBlend = Number(seated);
      vest.visible = seatBlend > 0.02;
      vest.scale.setScalar(0.96 + seatBlend * 0.04);
      // The existing rig is standing-height in bind pose. Lower the rig
      // while knees flex to place its hips near the seat, not above the rail.
      const seatedDrop = 0.54 * seatBlend;
      if (rigMount) rigMount.position.y = -seatedDrop;
      vest.position.y = 1.19 - seatedDrop;

      if (seated) {
        // The root is attached to the kayak seat by the scene controller.
        // Smoothly complete the boarding translation and local rotation.
        root.position.lerp(ORIGIN, damping(motionReduced ? 15 : 8, delta));
        root.rotation.y = dampAngle(root.rotation.y, 0, damping(9, delta));
      }

      const walkingTarget = !seated && moving ? 1 : 0;
      locomotion = T.MathUtils.lerp(locomotion, walkingTarget, damping(11, delta));
      if (Math.abs(locomotion - walkingTarget) < 0.001)
        locomotion = walkingTarget;
      walk?.setEffectiveWeight(locomotion);
      idle?.setEffectiveWeight(1 - locomotion);

      if (actionFrame !== repairs) {
        if (actionFrame >= 0 && repairs > actionFrame && !moving &&
            !motionReduced && !seated) {
          act?.reset().setEffectiveWeight(0.7).fadeIn(0.13).play();
        }
        actionFrame = repairs;
      }
      if (moving || seated) act?.stop();
      // Always update on boarding or leaving so the skin never freezes.
      if (mixer && (moving || seated || seatBlend > 0.001 ||
                    locomotion > 0.001 || !motionReduced))
        mixer.update(delta);

      if (seatBlend < 0.001 || bones.size === 0) return;
      const paddle = seated && !motionReduced ? strokePower : 0;
      const swing = Math.sin(strokePhase);
      for (const [name, value] of SEATED_BONES) {
        const bone = bones.get(name);
        if (!bone) continue;
        const arm = name.includes("Arm");
        const side = name.endsWith(".L") ? 1 : -1;
        const stroke = arm ? swing * side * paddle * 0.24 : 0;
        deltaRotation.setFromAxisAngle(X, (value + stroke) * seatBlend);
        bone.quaternion.premultiply(deltaRotation);
        if (arm && paddle > 0) {
          deltaRotation.setFromAxisAngle(Z, side * paddle * 0.1 * seatBlend);
          bone.quaternion.premultiply(deltaRotation);
        }
      }
    },
    dispose() {
      mixer?.stopAllAction();
    },
  };
}
