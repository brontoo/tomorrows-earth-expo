// Extra shots from the same game world, ordered in a 36 second audio demonstration.
// Frames 72..251 use review/motion.js at the same 24 Hz.
window.ready = (async () => {
  await Promise.all([
    $("#noura").decode(),
    $("#crowns").decode(),
    document.fonts.ready,
  ]);
  init();
  low = false;
  resize();
  let last = -1,
    filmDive = null;
  window.movie = (i) => {
    const elapsed = i / 24;
    if ((i >= 360 && i < 504) || (i >= 612 && i < 720)) {
      filmDive ??= subsurface(renderer);
      const a = i < 504 ? elapsed - 15 : elapsed - 25.5;
      const sediment = i < 504 ? smoothstep(1.6, 4.5, a) : 0.17;
      filmDive(12.15 + a, 16 / 9, 0.74 + 0.25 * sin(a * 0.44), sediment, false);
    } else {
      let b = sim.p;
      const t = elapsed + 5.65;
      recovery = +(i >= 720);
      rig.boat.visible = rig.ao.visible = i >= 720;
      if (i < 72) {
        let { bird, side, scale } = scene.userData.herons[0],
          q = bird.position;
        b.set(0, 0, -2);
        camera.position.set(
          q.x + scale * (1.58 + 0.1 * elapsed),
          0.71,
          q.z + scale * (2.24 - 0.25 * elapsed),
        );
        camera.lookAt(q.x + 0.14, 0.52 * scale, q.z);
        camera.fov = 34.5;
      } else if (i < 360) {
        const r = (i - 252) / 108,
          q = sites[1];
        b.copy(q).add(V(-1, 0, 3));
        camera.position.set(
          q.x - 3.45 + 1.29 * r,
          1.54 - 0.47 * r,
          q.z + 0.32 + 0.76 * r,
        );
        camera.lookAt(q.x + 0.12, 0.47, q.z - 0.39 + 0.26 * r);
        camera.fov = 36;
      } else if (i < 612) {
        const r = (i - 504) / 108;
        b.copy(sites[1]);
        camera.position.set(
          portX - 4.1 + 0.72 * r,
          1.48 - 0.56 * r,
          portZ + 1.18 - 1.12 * r,
        );
        camera.lookAt(portX, 0.64 - 0.13 * r, portZ);
        camera.fov = 40 - 3 * r;
      } else {
        const r = (i - 720) / 144;
        if (last < 0) {
          sim.reset();
          b.set(-0.26, 0, -21.7);
          last = 719;
        }
        while (last < i) {
          last++;
          for (let j = 0; j < 4; j++)
            sim.step(1 / 96, last < 810 ? 1 : 0, 0, false, 0);
          if (last < i)
            scene.userData.surface.draw(sim.time, b, sim.heading, sim.speed);
        }
        let d = 3.7 + 2.8 * r * r,
          a = -1.02 + 1.17 * r;
        camera.position.set(
          b.x + sin(a) * d,
          1.47 + 2.21 * r * r,
          b.z + cos(a) * d,
        );
        camera.lookAt(b.x - 0.34 * r, 0.5, b.z - 0.24 - 1.35 * r);
        camera.fov = 37 + 7 * r;
      }
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      scene.userData.focusDistance.value =
        i < 72 ? 1.92 : i >= 720 ? camera.position.distanceTo(b) - 0.5 : 0;
      for (let f of scene.userData.buoys) {
        f.g.visible = i >= 252 && i < 360;
        let a = Math.atan2(
          camera.position.x - f.g.position.x,
          camera.position.z - f.g.position.z,
        );
        f.sign.rotation.y = a;
        f.sign.position.set(0.045 * sin(a), 0.84, 0.045 * cos(a));
        f.g.position.y = 0.017 * sin(t * 2);
        f.g.rotation.z = 0.046 * sin(t * 1.95);
      }
      wind(t, !!recovery, b);
      reflect(
        i >= 720 ? sim.time : t,
        b,
        sim.heading,
        sim.speed,
        recovery,
        false,
      );
      paint(false);
    }
    return $("#sea").toDataURL("image/jpeg", 0.97);
  };
  function smoothstep(a, b, t) {
    let r = clamp((t - a) / (b - a), 0, 1);
    return r * r * (3 - 2 * r);
  }
})();
