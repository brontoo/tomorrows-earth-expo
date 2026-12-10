import * as T from "three";

/** The rig is loaded independently of the landscape so its clips can be reused. */
export function explorer() {
  const root = new T.Group();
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
  let mixer: T.AnimationMixer | undefined,
    idle: T.AnimationAction | undefined,
    walk: T.AnimationAction | undefined,
    act: T.AnimationAction | undefined;
  let walked = false,
    actionFrame = -1,
    reduce = false;
  return {
    root,
    install(model: T.Group, clips: T.AnimationClip[]) {
      const bounds = new T.Box3().setFromObject(model, true);
      const size = bounds.getSize(new T.Vector3());
      const mount = new T.Group();
      model.position.y -= bounds.min.y;
      mount.scale.setScalar(1.89 / Math.max(size.y, 0.01));
      // The source faces +Z; steering and camera use -Z as the forward axis.
      mount.rotation.y = Math.PI;
      mount.add(model);
      root.add(mount);
      mark.visible = false;
      mixer = new T.AnimationMixer(model);
      const action = (name: string) => {
        const clip = clips.find(x => x.name === name);
        return clip ? mixer?.clipAction(clip) : undefined;
      };
      idle = action("Idle_Neutral");
      walk = action("Walk");
      act = action("Interact");
      idle?.play();
      walk?.play().setEffectiveWeight(0);
      act?.setLoop(T.LoopOnce, 1);
      if (act) act.clampWhenFinished = false;
      mixer.update(0.001);
    },
    update(
      dt: number,
      moving: boolean,
      motionReduced: boolean,
      repairs: number
    ) {
      if (!mixer) return;
      if (walked !== moving || reduce !== motionReduced) {
        walked = moving;
        reduce = motionReduced;
        if (walk) walk.enabled = true;
        if (idle) idle.enabled = true;
        walk?.setEffectiveWeight(moving ? 1 : 0);
        idle?.setEffectiveWeight(moving ? 0 : 1);
      }
      if (actionFrame !== repairs) {
        if (
          actionFrame >= 0 &&
          repairs > actionFrame &&
          !moving &&
          !motionReduced
        )
          act?.reset().setEffectiveWeight(0.72).play();
        actionFrame = repairs;
      }
      if (moving) act?.stop();
      // Reduced motion keeps essential walking while removing idle/gesture motion.
      if (moving || !motionReduced) mixer.update(dt);
    },
    dispose() {
      mixer?.stopAllAction();
    },
  };
}
