import * as T from "three";
import { dampAngle, damping } from "./kayakMotion";

/**
 * Stable explorer controller.
 *
 * The source GLB has only Idle_Neutral, Walk and Interact clips. It DOES NOT
 * include a seated or paddling clip, so avoid synthetic joint rotations that
 * accumulate on bones not keyed by the mixer. A real seated/paddle animation
 * must be retargeted and verified before adding more skeletal motion.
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

  let mixer: T.AnimationMixer | undefined;
  let idle: T.AnimationAction | undefined;
  let walk: T.AnimationAction | undefined;
  let interact: T.AnimationAction | undefined;
  let rigMount: T.Group | undefined;
  let boarded = false;
  let seatBlend = 0;
  let locomotion = 0;
  let actionFrame = -1;

  return {
    root,
    install(model: T.Group, clips: T.AnimationClip[]) {
      // Keep the same source model and licensed animations. Do not pretend
      // a material palette or improvised rig is a replacement hero asset.
      const bounds = new T.Box3().setFromObject(model, true);
      const size = bounds.getSize(new T.Vector3());
      const mount = new T.Group();
      model.position.y -= bounds.min.y;
      mount.scale.setScalar(1.89 / Math.max(size.y, 0.01));
      mount.rotation.y = Math.PI;
      mount.add(model);
      root.add(mount);
      rigMount = mount;
      mark.visible = false;

      model.traverse(object => {
        if (!(object instanceof T.Mesh)) return;
        object.castShadow = true;
        object.receiveShadow = true;
        // Animated bounds can lag when attaching a skinned model to the kayak.
        if (object instanceof T.SkinnedMesh) object.frustumCulled = false;
      });

      mixer = new T.AnimationMixer(model);
      const action = (name: string) => {
        const clip = clips.find(clip => clip.name === name);
        return clip ? mixer?.clipAction(clip) : undefined;
      };
      idle = action("Idle_Neutral");
      walk = action("Walk");
      interact = action("Interact");
      idle?.reset().play().setEffectiveWeight(1);
      walk?.reset().play().setEffectiveWeight(0);
      interact?.setLoop(T.LoopOnce, 1);
      if (interact) interact.clampWhenFinished = false;
      mixer.update(0.001);
    },
    setBoarded(next: boolean) {
      boarded = next;
      if (next) interact?.stop();
    },
    setPaddle(_strength: number, _wave: number) {
      // Deliberate no-op: the source GLB has no paddle clips. The boat itself
      // still animates; do not corrupt the player's skeleton with fake motion.
    },
    update(dt: number, moving: boolean, motionReduced: boolean, repairs: number) {
      const delta = T.MathUtils.clamp(dt, 0, 0.05);
      seatBlend += (Number(boarded) - seatBlend) * damping(
        motionReduced ? 16 : 7, delta
      );
      if (Math.abs(seatBlend - Number(boarded)) < 0.001)
        seatBlend = Number(boarded);

      // A safe temporary seated silhouette: lower the whole intact skinned
      // model behind the kayak coaming. No individual bone is rotated and
      // nothing is hidden, destroyed or cloned on boarding.
      if (rigMount) rigMount.position.y = -0.87 * seatBlend;

      if (boarded) {
        root.position.lerp(new T.Vector3(), damping(9, delta));
        root.rotation.y = dampAngle(root.rotation.y, 0, damping(11, delta));
      }

      const target = !boarded && moving ? 1 : 0;
      locomotion += (target - locomotion) * damping(11, delta);
      if (Math.abs(locomotion - target) < 0.001) locomotion = target;
      walk?.setEffectiveWeight(locomotion);
      idle?.setEffectiveWeight(1 - locomotion);

      if (actionFrame !== repairs) {
        if (actionFrame >= 0 && repairs > actionFrame && !moving &&
            !motionReduced && !boarded)
          interact?.reset().setEffectiveWeight(0.72).play();
        actionFrame = repairs;
      }
      if (moving || boarded) interact?.stop();
      if (mixer && (moving || boarded || seatBlend > 0.001 ||
                    locomotion > 0.001 || !motionReduced))
        mixer.update(delta);
    },
    dispose() {
      mixer?.stopAllAction();
    },
  };
}
