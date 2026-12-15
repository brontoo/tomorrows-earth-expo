import * as T from "three";
import {
  forestBankY as bank,
  forestChannel as channel,
} from "../forestTerrain";
import type { Position } from "./mission";
import type { RenderQuality } from "./quality";

function noise(n: number) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}
const lower = new T.Color(0xa39776),
  stress = new T.Color(0x979553),
  lush = new T.Color(0x7db065);

export function createGrove(world: T.Scene) {
  const spots = Array.from({ length: 60 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1,
      j = Math.floor(i / 2),
      z = 16.4 - j * 1.57 + noise(i + 103) * 2.4;
    // Keep canopies off the station walking lines on both banks so the chase
    // camera never passes through foliage on the crossing routes.
    const offset =
      (side < 0 ? 11.4 : 10.9) + noise(i * 19 + 4) * (side < 0 ? 5.6 : 4.6);
    return {
      x: channel(z) + side * offset,
      z,
      size: 0.51 + noise(i + 401) * 0.65,
      rot: noise(i + 89) * 6.3,
      order: i,
      initial: j % 4 === 1 || j % 6 === 0,
    };
  });
  spots[0] = {
    ...spots[0],
    x: channel(16.5) - 11.6,
    z: 16.5,
    size: 1.12,
    rot: 0.67,
  };
  spots[1] = {
    ...spots[1],
    x: channel(15.3) + 10.9,
    z: 15.3,
    size: 1.22,
    rot: 1.05,
  };
  const treeList = [...spots].sort(
    (a, b) =>
      Number(b.initial) - Number(a.initial) ||
      ((a.order * 37) % 53) - ((b.order * 37) % 53)
  );
  // Deterministic ranks evenly distribute new trees up both banks without filling the protected mudflat.
  const pre = treeList.filter(t => t.initial).length;
  const batches: { lod: number; mesh: T.InstancedMesh; source: T.Matrix4 }[] =
    [];
  const transform = new T.Object3D(),
    matrix = new T.Matrix4(),
    color = new T.Color();
  const ranks = treeList.map((_, i) => i),
    visible: number[] = [];
  const shadowGeometry = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
  const shadowMaterial = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv;void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.17,.16,.1,.29*(1.-smoothstep(.12,1.,r)));}`,
  });
  const spotsShadow = new T.InstancedMesh(
    shadowGeometry,
    shadowMaterial,
    spots.length
  );
  spotsShadow.count = 0;
  spotsShadow.frustumCulled = false;
  world.add(spotsShadow);
  const point = new T.Vector3(),
    last = new T.Vector3(Infinity, 0, 0);
  let lastCount = -1,
    lastMode: RenderQuality | undefined,
    version = 0,
    lastVersion = -1;

  function add(source: T.Group, lod: number) {
    source.updateMatrixWorld(true);
    const bounds = new T.Box3().setFromObject(source, true);
    source.position.y -= bounds.min.y;
    source.updateMatrixWorld(true);
    source.traverse(node => {
      if (!(node instanceof T.Mesh)) return;
      const material = new T.MeshStandardMaterial({
        vertexColors: !!node.geometry.getAttribute("color"),
        roughness: 0.89,
        metalness: 0,
        side: T.DoubleSide,
      });
      // Low/hero meshes ship without normals; add normals once off the draw loop.
      if (!node.geometry.getAttribute("normal"))
        node.geometry.computeVertexNormals();
      const geom = node.geometry,
        pos = geom.getAttribute("position");
      const leaves = node.name === "Avicenniafoliage";
      // Separate exported foliage from the woody parts; never thin branches or breathing roots.
      const mask = new Float32Array(pos.count).fill(leaves ? 1 : 0);
      geom.setAttribute("forestLeaf", new T.BufferAttribute(mask, 1));
      material.onBeforeCompile = shader => {
        shader.uniforms.uSway = { value: 0 };
        material.userData.sway = shader.uniforms.uSway;
        shader.vertexShader =
          "uniform float uSway; attribute float forestLeaf; varying float vForestLeaf; varying vec3 vTreeCoord; varying float vForestHealth;\n" +
          shader.vertexShader;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vForestLeaf=forestLeaf; vTreeCoord=position; vForestHealth=instanceColor.r;
          float swayW=vForestLeaf*smoothstep(.4,2.2,position.y);
          transformed.x+=sin(uSway*1.35+position.x*1.7+position.z*2.3)*.024*swayW;
          transformed.z+=cos(uSway*1.12+position.z*1.9+position.x*1.1)*.018*swayW;`
        );
        shader.fragmentShader =
          "varying float vForestLeaf; varying vec3 vTreeCoord; varying float vForestHealth;\n" +
          shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float health=clamp((vForestHealth-.34)/.65,0.,1.);
          float cells=fract(sin(dot(floor(vTreeCoord*4.7),vec3(14.73,62.39,10.41)))*43758.53);
          if(vForestLeaf>.54 && cells> .38+health*.63)discard;
          diffuseColor.r /= max(.34,vForestHealth);
          diffuseColor.gb *= 1.8;
          diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.9,.75,.61), diffuseColor.rgb*vec3(.88,1.47,.81),health*vForestLeaf);`
        );
      };
      const mesh = new T.InstancedMesh(geom, material, spots.length);
      mesh.count = 0;
      // Allocate instance colors before Three compiles even an empty LOD batch.
      mesh.setColorAt(0, color);
      mesh.frustumCulled = false;
      // Full-quality devices light the grove with real sun shadows.
      mesh.castShadow = true;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      world.add(mesh);
      batches.push({ lod, mesh, source: node.matrixWorld.clone() });
    });
    version++;
  }
  function update(
    recovery: number,
    quality: RenderQuality,
    camera: T.Camera,
    position: Position
  ) {
    point.set(position.x, 0, position.z);
    const healthSteps = Math.round(recovery * 4);
    if (
      last.distanceToSquared(point) < 0.52 &&
      lastCount === healthSteps &&
      lastMode === quality &&
      version === lastVersion
    )
      return;
    last.copy(point);
    lastCount = healthSteps;
    lastMode = quality;
    lastVersion = version;
    const reduced = quality === "reduced";
    const density = Math.min(
      ranks.length,
      pre + Math.floor(recovery * (reduced ? 1.23 : 2.15))
    );
    const available = ranks.slice(0, density);
    visible.length = 0;
    visible.push(
      ...available.sort((a, b) => {
        const ta = treeList[a],
          tb = treeList[b];
        return (
          Math.hypot(ta.x - camera.position.x, ta.z - camera.position.z) -
          Math.hypot(tb.x - camera.position.x, tb.z - camera.position.z)
        );
      })
    );
    const hasHero = quality === "balanced" && batches.some(b => b.lod === 2),
      hasLow = !reduced && batches.some(b => b.lod === 1);
    for (const batch of batches) {
      let count = 0;
      for (let j = 0; j < visible.length; j++) {
        const t = treeList[visible[j]],
          dist = Math.hypot(t.x - camera.position.x, t.z - camera.position.z);
        const desired =
          hasHero && j < 2 && dist < 13.5
            ? 2
            : hasLow && j < (quality === "standard" ? 2 : 6) && dist < 24
              ? 1
              : 0;
        if (desired !== batch.lod) continue;
        const fade = T.MathUtils.clamp(recovery / 11, 0, 1),
          young = t.initial ? 1 : Math.min(1.08, 0.63 + fade * 0.49);
        transform.position.set(t.x, bank(t.x, t.z) - 0.08, t.z);
        transform.rotation.set(0, t.rot, 0);
        transform.scale.setScalar(t.size * young);
        transform.updateMatrix();
        batch.mesh.setMatrixAt(
          count,
          matrix.multiplyMatrices(transform.matrix, batch.source)
        );
        color.copy(lower).lerp(t.initial ? stress : lush, fade * 0.89 + 0.1);
        color.r = 0.34 + fade * 0.65; // Shader reads the instance channel to transition foliage coverage.
        batch.mesh.setColorAt(count++, color);
      }
      batch.mesh.count = count;
      batch.mesh.visible = count > 0;
      batch.mesh.instanceMatrix.needsUpdate = true;
      if (batch.mesh.instanceColor) batch.mesh.instanceColor.needsUpdate = true;
    }
    for (let i = 0; i < visible.length; i++) {
      const t = treeList[visible[i]],
        shade = t.size * (1 + recovery * 0.032);
      transform.position.set(
        t.x + shade * 0.85,
        bank(t.x, t.z) + 0.017,
        t.z - shade * 0.31
      );
      transform.rotation.set(0, 0.45, 0);
      transform.scale.set(shade * 3.85, 1, shade * 0.93);
      transform.updateMatrix();
      spotsShadow.setMatrixAt(i, transform.matrix);
    }
    spotsShadow.count = visible.length;
    spotsShadow.instanceMatrix.needsUpdate = true;
  }
  function sway(time: number) {
    for (const batch of batches) {
      const uniform = (batch.mesh.material as T.MeshStandardMaterial).userData
        .sway as { value: number } | undefined;
      if (uniform) uniform.value = time;
    }
  }
  return { add, update, sway, shade: spotsShadow };
}


/**
 * A lightweight, locally appropriate saltmarsh fringe for the upper banks.
 * Geometry is shared between hundreds of clumps. Wind runs in the vertex
 * shader instead of reallocating or uploading per-instance matrices.
 *
 * The exposed tidal mudflat and station paths intentionally stay clear.
 */
export function createShorelineLife(world: T.Scene) {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let blade = 0; blade < 3; blade++) {
    const angle = (blade * Math.PI) / 3;
    const alongX = Math.cos(angle);
    const alongZ = Math.sin(angle);
    const base = vertices.length / 3;
    const point = (lateral: number, y: number, bend: number) => {
      vertices.push(
        lateral * alongX + bend * alongZ,
        y,
        lateral * alongZ - bend * alongX
      );
    };
    point(-0.086, 0, 0);
    point(0.086, 0, 0);
    point(-0.061, 0.30, 0.055);
    point(0.061, 0.30, 0.055);
    point(0, 0.68, 0.13);
    indices.push(
      base, base + 1, base + 2,
      base + 1, base + 3, base + 2,
      base + 2, base + 3, base + 4
    );
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const breeze = { value: 0 };
  const material = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    roughness: 0.96,
    metalness: 0,
  });
  material.onBeforeCompile = shader => {
    shader.uniforms.uMangroveBreeze = breeze;
    shader.vertexShader =
      "uniform float uMangroveBreeze;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\n" +
      "float tuftPhase = instanceMatrix[3].x*.53 + instanceMatrix[3].z*.47;\n" +
      "transformed.x += sin(uMangroveBreeze*1.12+tuftPhase)*.078*position.y;\n" +
      "transformed.z += cos(uMangroveBreeze*.86+tuftPhase)*.045*position.y;"
    );
  };

  const total = 860;
  const mesh = new T.InstancedMesh(geometry, material, total);
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.instanceMatrix.setUsage(T.StaticDrawUsage);
  const dummy = new T.Object3D();
  const colors = [
    new T.Color(0x637e50),
    new T.Color(0x8c9666),
    new T.Color(0x687d62),
    new T.Color(0xa39b65),
    new T.Color(0x507468),
  ];

  for (let i = 0; i < total; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -29.2 + noise(i * 19.73 + 63) * 50.8;
    const distance = 8.7 + noise(i * 23.17 + 4) * 4.2;
    const x = channel(z) + side * distance;
    // Match the actual terrain ridges. Never position clumps on tidal roots.
    const ridge =
      T.MathUtils.smoothstep(distance, 8.3, 15) *
      (0.38 * Math.sin(x * 0.64 + z * 0.25) +
        0.22 * Math.sin(z * 0.88));
    dummy.position.set(x, bank(x, z) + ridge - 0.02, z);
    dummy.rotation.set(0, noise(i * 11.3 + 9) * Math.PI * 2, 0);
    const size = 0.48 + noise(i * 37.1 + 24) * 0.98;
    dummy.scale.set(size, size * (0.82 + noise(i + 163) * 0.54), size);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, colors[Math.floor(noise(i * 7.3 + 30) * colors.length)]);
  }

  mesh.count = 510;
  world.add(mesh);
  let lastQuality: RenderQuality | undefined;
  return {
    update(time: number, quality: RenderQuality, reducedMotion: boolean) {
      if (lastQuality !== quality) {
        lastQuality = quality;
        mesh.count =
          quality === "balanced" ? total :
          quality === "standard" ? 510 : 170;
      }
      breeze.value = reducedMotion ? 0 : time;
    },
  };
}
