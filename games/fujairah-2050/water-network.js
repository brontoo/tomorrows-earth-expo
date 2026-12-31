import * as T from "three";

// Project an underground utility overlay onto the streets. The shared main
// crosses the wadi on the bridge and serves the three actual plot entrances.
export function network(scene) {
  const group = new T.Group();
  group.visible = false;
  scene.add(group);
  const paths = {
    main: [
      [-11, -88],
      [-11, -40],
      [-11, 54],
    ],
    1: [
      [-11, 54],
      [-45, 54],
      [-45, 45],
    ],
    3: [
      [-11, 54],
      [23, 54],
      [23, 46],
    ],
    4: [
      [-11, -40],
      [-34, -40],
      [-34, -56],
    ],
  };
  const moving = { value: 0 };
  const lines = Object.entries(paths).map(([slot, pts]) => {
    const points = pts.map(([x, z]) => new T.Vector3(x, 6.48, z));
    const curve = new T.CurvePath();
    for (let i = 1; i < points.length; i++)
      curve.add(new T.LineCurve3(points[i - 1], points[i]));
    const material = new T.ShaderMaterial({
      uniforms: {
        moving,
        tint: { value: new T.Color() },
        distanceScale: { value: curve.getLength() },
        flowing: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      depthTest: false,
      vertexShader:
        "varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 coord;uniform float moving,distanceScale,flowing;uniform vec3 tint;
     void main(){
       float phase=fract((coord.x*distanceScale-moving*8.)/10.);
       float pulse=flowing*smoothstep(0.48,0.84,phase)*(1.-smoothstep(0.84,1.,phase));
       gl_FragColor=vec4(mix(tint,vec3(.93,1.,1.),pulse*.85),.88);
       #include <colorspace_fragment>
     }`,
    });
    const line = new T.Mesh(
      new T.TubeGeometry(curve, 120, 0.62, 8, false),
      material
    );
    line.renderOrder = 12;
    group.add(line);
    const ring = new T.Mesh(
      new T.RingGeometry(1.4, 2.36, 32),
      new T.MeshBasicMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: T.DoubleSide,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(slot === "main" ? points[0] : points.at(-1));
    ring.renderOrder = 13;
    group.add(ring);
    return { slot: Number(slot), material, ring };
  });
  return {
    set(state) {
      group.visible = !!state;
      if (!state) return;
      for (const { slot, material, ring } of lines) {
        const selected = slot === state.slot;
        const colour = state.fixed ? 0x71f8ba : selected ? 0xffb451 : 0x35ceff;
        material.uniforms.tint.value.set(colour);
        material.uniforms.flowing.value = selected && state.closed ? 0 : 1;
        ring.material.color.set(colour);
        ring.scale.setScalar(selected ? 1.46 : 1);
      }
    },
    tick(time) {
      moving.value = time;
    },
  };
}
