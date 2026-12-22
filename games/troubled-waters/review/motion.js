window.ready = (async () => {
  await Promise.all([$("#crowns").decode(), $("#noura").decode()]);
  init();
  low = false;
  resize();
  let prev = -1;
  window.movie = (i) => {
    while (prev < i) {
      prev++;
      let t = prev / 24;
      for (let j = 0; j < 4; j++)
        sim.step(
          1 / 96,
          t > 0.23 ? 1 : 0,
          t > 3.35 && t < 4.7 ? -0.17 : t > 5.3 && t < 6.27 ? 0.215 : 0,
          false,
          0,
        );
      if (prev < i)
        scene.userData.surface.draw(sim.time, sim.p, sim.heading, sim.speed);
    }
    const b = sim.p;
    let a, h, z, y, d, f;
    if (i < 54) {
      let k = i / 54;
      a = 0.53 + 0.46 * k;
      h = 1.24 + 0.26 * k;
      z = -0.17;
      y = 0.46;
      d = 4.05 + 0.29 * k;
      f = 31 + 2 * k;
    } else if (i < 108) {
      let k = (i - 54) / 54;
      a = 1.25 + 0.54 * k;
      h = 1.72 + 0.34 * k;
      z = -0.21;
      y = 0.52;
      d = 3.64;
      f = 37;
    } else {
      let k = (i - 108) / 72;
      a = 2.44 + 0.62 * k;
      h = 2.05 + 0.91 * k;
      z = 0.26 - k * 0.44;
      y = 0.35;
      d = 3.86 + 0.63 * k;
      f = 39 + k * 2;
    }
    a -= sim.heading * 0.68;
    camera.fov = f;
    camera.updateProjectionMatrix();
    camera.position.set(b.x - sin(a) * d, h, b.z + z - cos(a) * d);
    camera.lookAt(b.x, y, b.z + z);
    camera.updateMatrixWorld();
    scene.userData.focusDistance.value = camera.position.distanceTo(b) - 0.47;
    wind(sim.time, false, b);
    reflect(sim.time, b, sim.heading, sim.speed, recovery, low);
    paint(false);
    return $("#sea").toDataURL("image/jpeg", 0.97);
  };
})();
