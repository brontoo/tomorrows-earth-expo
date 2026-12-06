import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import spec from "./mangroveSpec.json";

export type Detail = "hero" | "low" | "far";

const p = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const up = p(0, 1, 0);

function barkRelief() {
  const bytes = new Uint8Array(64 * 128 * 4);
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 64; x++) {
      const wind = Math.sin(y * 0.123 + Math.sin(x * 0.34));
      const ridge =
        Math.sin(x * 0.77 + wind * 0.56) *
        (0.65 + Math.sin(y * 0.29 + x * 0.48) * 0.31);
      const flake =
        Math.sin(x * 1.33 + y * 0.63) * Math.cos(y * 0.94 - x * 0.25);
      const index = (y * 64 + x) * 4;
      bytes.fill(130 + ridge * 34 + flake * 19, index, index + 3);
      bytes[index + 3] = 255;
    }
  }
  const texture = new T.DataTexture(bytes, 64, 128, T.RGBAFormat);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function leafGeometry(detail: Detail) {
  // Opposite blades are instanced from a curved, entire-margin leaf with a raised midrib.
  const points = [
    0, 0, 0, -0.28, 0.22, 0.025, -0.47, 0.5, 0.04, -0.31, 0.76, 0.02, 0, 1,
    -0.04, 0.31, 0.76, 0.02, 0.47, 0.5, 0.04, 0.28, 0.22, 0.025, 0, 0.49, 0.105,
  ];
  const outline = detail === "far" ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6, 7];
  const indices = outline.flatMap((value, index) => [
    value,
    8,
    outline[(index + 1) % outline.length],
  ]);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geometry.setAttribute(
    "color",
    new T.Float32BufferAttribute(
      points.map((_, i) => (i >= 24 ? 0.96 : 0.71 + (i % 3) * 0.045)),
      3
    )
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function leafMaterial() {
  const foliage = new T.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.47,
  });
  foliage.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      `
      #include <color_fragment>
      if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30,.37,.26), .68);
    `
    );
  };
  return foliage;
}

export function createLeafStudy() {
  const specimen = new T.Group();
  const twig = new T.Mesh(
    new T.CylinderGeometry(0.003, 0.005, 0.18, 9),
    new T.MeshStandardMaterial({ color: 0x86745b, roughness: 0.84 })
  );
  twig.rotation.z = Math.PI * 0.5;
  specimen.add(twig);
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const green = new T.Color(0x537040);
  const spine = new T.Color(0x8e9a55);
  const rows = 13;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    // Small basal node and narrow tip keep the three strips well defined.
    const width =
      0.00015 + 0.034 * Math.sin(Math.PI * t) ** 0.88 * (1.13 - 0.39 * t);
    for (let side = -1; side <= 1; side++) {
      positions.push(
        width * side,
        t * 0.155,
        0.016 * Math.sin(Math.PI * t) * (side === 0 ? 1 : 0.43) - t * t * 0.017
      );
      const color = side === 0 ? spine : green;
      colors.push(color.r, color.g, color.b);
    }
    if (i < rows) {
      const a = i * 3;
      indices.push(
        a,
        a + 1,
        a + 3,
        a + 1,
        a + 4,
        a + 3,
        a + 1,
        a + 2,
        a + 4,
        a + 2,
        a + 5,
        a + 4
      );
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = leafMaterial();
  for (const side of [-1, 1]) {
    const stalk = new T.Mesh(
      new T.CylinderGeometry(0.0015, 0.002, 0.031, 6),
      twig.material
    );
    stalk.position.z = side * 0.015;
    stalk.rotation.x = side * Math.PI * 0.5;
    const blade = new T.Mesh(geometry, material);
    blade.position.z = side * 0.029;
    blade.rotation.set(side * 1.33, 0, -0.22);
    specimen.add(stalk, blade);
  }
  return specimen;
}

export function createProceduralMangrove(detail: Detail) {
  const { sides, twigCount, pairs, shoots, rootCount } = spec.lod[detail];
  let seed = spec.seed;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tree = new T.Group();
  const woody = new T.Group();
  const lateral = new T.Group();
  const airRoots = new T.Group();
  tree.add(woody, lateral, airRoots);
  woody.name = "Trunk and crown";
  lateral.name = "Lateral roots";
  airRoots.name = "Pneumatophores";

  const bark = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.87,
    bumpMap: detail === "hero" ? barkRelief() : null,
    bumpScale: 0.038,
  });
  const foliage = leafMaterial();
  const branchParts: T.BufferGeometry[] = [];
  const rootParts: T.BufferGeometry[] = [];
  const tipParts: T.BufferGeometry[] = [];
  const leafMatrices: { matrix: T.Matrix4; color: T.Color }[] = [];
  const grey = new T.Color(0x969181);
  const silt = new T.Color(0x4b4334);

  function sweep(
    parts: T.BufferGeometry[],
    line: T.CatmullRomCurve3,
    start: number,
    end: number,
    steps: number,
    base: T.Color,
    edges: number = sides
  ) {
    const g = new T.TubeGeometry(line, steps, 1, edges, false);
    const positions = g.attributes.position;
    const uv = g.attributes.uv;
    const colors: number[] = [];
    const center = p(0, 0, 0);
    const position = p(0, 0, 0);
    for (let i = 0; i < positions.count; i++) {
      const t = uv.getX(i);
      line.getPointAt(t, center);
      const ripple = 1 + 0.08 * Math.cos(5 * Math.PI * uv.getY(i) + t * 6);
      const radius = T.MathUtils.lerp(start, end, t) * ripple;
      position
        .fromBufferAttribute(positions, i)
        .sub(center)
        .multiplyScalar(radius)
        .add(center);
      positions.setXYZ(i, position.x, position.y, position.z);
      const zone = base
        .clone()
        .multiplyScalar(
          0.72 + 0.42 * t + 0.085 * Math.cos(uv.getY(i) * 21 + t * 2.3)
        );
      colors.push(zone.r, zone.g, zone.b);
      uv.setXY(i, uv.getY(i), t * line.getLength() * 1.6);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    parts.push(g);
  }

  const stem = new T.CatmullRomCurve3([
    p(-0.1, -0.2, 0),
    p(-0.025, 0.64, 0.02),
    p(0.27, 1.3, -0.08),
    p(0.15, 2.14, 0.035),
  ]);
  sweep(branchParts, stem, 0.17, 0.036, 11, grey);

  // Scaffold azimuths and heights are asymmetric and constant across LODs.
  const scaffolds = [
    [0.22, 1.18, 1.12, 0.65],
    [1.08, 0.92, 1.85, 0.53],
    [2.02, 1.12, 2.1, 0.64],
    [2.85, 1.28, 1.58, 0.56],
    [3.61, 1.18, 1.32, 0.52],
    [4.43, 1.02, 1.87, 0.48],
    [5.28, 1.43, 1.58, 0.6],
    [5.93, 1.15, 1.2, 0.43],
    [0.77, 1.66, 0.91, 0.75],
    [3.73, 1.89, 0.82, 0.85],
  ];
  const marker = new T.Object3D();
  const rotation = new T.Matrix4();
  for (const [limbIndex, [angle, height, length, raise]] of Array.from(
    scaffolds.entries()
  )) {
    const outward = p(Math.cos(angle), 0, Math.sin(angle));
    const across = p(-outward.z, 0, outward.x);
    const joint = stem.getPoint((height + 0.2) / 2.34);
    const tip = joint
      .clone()
      .addScaledVector(outward, length)
      .addScaledVector(up, raise);
    const branch = new T.CatmullRomCurve3([
      joint,
      joint
        .clone()
        .addScaledVector(outward, length * 0.29)
        .addScaledVector(up, 0.2),
      tip
        .clone()
        .addScaledVector(outward, -length * 0.31)
        .addScaledVector(up, -0.18),
      tip,
    ]);
    sweep(branchParts, branch, 0.075, 0.009, 9, grey);
    for (let index = 0; index < twigCount; index++) {
      const station = Math.round((index * 7) / (twigCount - 1));
      const twigSeed = spec.seed + limbIndex * 18311 + station * 2459;
      seed = twigSeed;
      const side = station % 2 ? -1 : 1;
      const fraction = 0.31 + station * 0.09;
      const node = branch.getPoint(fraction);
      const extent = 0.34 + random() * 0.35;
      const twigEnd = node
        .clone()
        .addScaledVector(across, side * extent)
        .addScaledVector(outward, 0.23 + random() * 0.2)
        .addScaledVector(up, 0.26 + random() * 0.44);
      const twig = new T.CatmullRomCurve3([
        node,
        node.clone().lerp(twigEnd, 0.52).addScaledVector(up, 0.1),
        twigEnd,
      ]);
      sweep(branchParts, twig, 0.013, 0.003, 4, grey, Math.max(4, sides - 3));
      for (let shoot = 0; shoot < shoots; shoot++) {
        seed = twigSeed + 3001 * (shoot + 1);
        const split = twig.getPoint(0.4 + shoot * 0.33);
        const end = twigEnd
          .clone()
          .addScaledVector(across, side * (shoot ? -0.22 : 0.24))
          .addScaledVector(up, 0.17 + random() * 0.15);
        const shootLine = new T.CatmullRomCurve3([
          split,
          split.clone().lerp(end, 0.6).addScaledVector(up, 0.04),
          end,
        ]);
        if (detail === "hero")
          sweep(branchParts, shootLine, 0.005, 0.001, 3, grey, 4);
        for (let pair = 0; pair < pairs; pair++) {
          const attachment = shootLine.getPoint(0.12 + (pair / pairs) * 0.84);
          const axis = shootLine
            .getTangent(0.12 + (pair / pairs) * 0.84)
            .normalize();
          const sideAxis = across
            .clone()
            .applyAxisAngle(axis, pair * Math.PI * 0.5 + 0.17);
          for (const sign of [-1, 1]) {
            const length = 0.105 + random() * 0.103;
            const blade = axis
              .clone()
              .multiplyScalar(0.5)
              .addScaledVector(sideAxis, sign * 0.71)
              .addScaledVector(up, (random() - 0.63) * 0.57)
              .normalize();
            const normal = up
              .clone()
              .addScaledVector(blade, -up.dot(blade))
              .normalize();
            const horizontal = blade.clone().cross(normal).normalize();
            marker.position.copy(attachment);
            marker.quaternion.setFromRotationMatrix(
              rotation.makeBasis(horizontal, blade, normal)
            );
            marker.scale.set(
              length * (0.55 + random() * 0.19),
              length,
              length * 0.85
            );
            marker.updateMatrix();
            leafMatrices.push({
              matrix: marker.matrix.clone(),
              color: new T.Color().setHSL(
                0.222 + random() * 0.045,
                0.3 + random() * 0.21,
                0.24 + random() * 0.2,
                T.SRGBColorSpace
              ),
            });
          }
        }
      }
    }
  }

  // Root spokes descend beneath the mud. Visible shoots start on those exact curves.
  for (let spoke = 0; spoke < 13; spoke++) {
    seed = spec.seed + 700001 + spoke * 13931;
    const angle = spoke * 2.39996 + (random() - 0.5) * 0.44;
    const radius = 1.47 + random() * 1.35;
    const direction = p(Math.cos(angle), 0, Math.sin(angle));
    const side = p(direction.z, 0, -direction.x);
    const root = new T.CatmullRomCurve3([
      p(-0.08, -0.075, 0),
      direction
        .clone()
        .multiplyScalar(radius * 0.32)
        .add(p(0, -0.21, 0)),
      direction
        .clone()
        .multiplyScalar(radius * 0.76)
        .addScaledVector(side, 0.2)
        .add(p(0, -0.13, 0)),
      direction
        .clone()
        .multiplyScalar(radius)
        .add(p(0, -0.17, 0)),
    ]);
    sweep(rootParts, root, 0.069, 0.007, 8, silt);
    for (let index = 0; index < rootCount; index++) {
      const foot = root.getPoint(
        0.14 + ((index + random() * 0.65) / rootCount) * 0.84
      );
      const height = 0.069 + random() ** 1.9 * 0.25;
      const lean = (random() - 0.5) * 0.085;
      const shaft = new T.CatmullRomCurve3([
        foot,
        p(foot.x, 0, foot.z),
        p(foot.x + lean * 0.4, height * 0.63, foot.z),
        p(foot.x + lean, height, foot.z + lean * 0.31),
      ]);
      sweep(
        tipParts,
        shaft,
        0.009 + random() * 0.006,
        0.0018,
        detail === "hero" ? 5 : detail === "low" ? 3 : 2,
        silt,
        5
      );
    }
  }

  for (const [parts, parent] of [
    [branchParts, woody],
    [rootParts, lateral],
    [tipParts, airRoots],
  ] as const) {
    const mesh = new T.Mesh(mergeGeometries(parts)!, bark);
    for (const part of parts) part.dispose();
    parent.add(mesh);
  }
  const leaves = new T.InstancedMesh(
    leafGeometry(detail),
    foliage,
    leafMatrices.length
  );
  leafMatrices.forEach(({ matrix, color }, i) => {
    leaves.setMatrixAt(i, matrix);
    leaves.setColorAt(i, color);
  });
  leaves.name = "Opposite leaves";
  woody.add(leaves);
  return { tree, lateral, airRoots, leaves: leafMatrices.length };
}
