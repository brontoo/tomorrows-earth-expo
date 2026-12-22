/** Regenerate in-repo original models: pnpm exec tsx scripts/build-abu-dhabi-world-assets.ts */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import {
  createProceduralMangrove,
  type Detail,
} from "../client/src/components/experiments/mangrove/proceduralMangrove";

// GLTFExporter expects this browser API even for geometry-only files.
class BufferReader {
  result: ArrayBuffer | null = null;
  onloadend?: () => void;
  readAsArrayBuffer(blob: Blob) {
    void blob.arrayBuffer().then(value => {
      this.result = value;
      this.onloadend?.();
    });
  }
}
Object.defineProperty(globalThis, "FileReader", {
  value: BufferReader,
  configurable: true,
});

const root = "client/public/worlds/abu-dhabi/";
const attribution =
  "Original geometry authored for Tomorrow's Earth Expo. No third-party model data, scans, textures or images.";
const botanical =
  "https://medicinalplants.doh.gov.ae/en/Encyclopedia-of-medicine-plant-of-UAE/Avicennia-marina";
const trees = new Map<string, Record<string, unknown>>();

function bakedGeometry(study: T.InstancedMesh, detail: Detail) {
  const pose = new T.Matrix4(),
    col = new T.Color();
  const base = study.geometry;
  const parts: T.BufferGeometry[] = [];
  for (let i = 0; i < study.count; i++) {
    study.getMatrixAt(i, pose);
    study.getColorAt(i, col);
    const g = base.clone().applyMatrix4(pose),
      color = g.getAttribute("color");
    // The lowest tier uses fewer blade pairs, sized to keep crown mass sensible.
    if (detail === "far") {
      const center = new T.Vector3().setFromMatrixPosition(pose);
      g.translate(-center.x, -center.y, -center.z)
        .scale(1.55, 1.34, 1.55)
        .translate(center.x, center.y, center.z);
    }
    for (let v = 0; v < color.count; v++)
      color.setXYZ(
        v,
        color.getX(v) * col.r,
        color.getY(v) * col.g,
        color.getZ(v) * col.b
      );
    parts.push(g);
  }
  const merged = mergeGeometries(parts)!;
  for (const part of parts) part.dispose();
  return merged;
}
function makeTree(detail: Detail) {
  const { tree } = createProceduralMangrove(detail);
  const leaves = tree.getObjectByName("Opposite leaves") as T.InstancedMesh;
  const baked = new T.Mesh(
    bakedGeometry(leaves, detail),
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.72,
    })
  );
  baked.name = "Avicennia foliage";
  leaves.parent!.add(baked);
  leaves.removeFromParent();
  tree.traverse(node => {
    if (!(node instanceof T.Mesh)) return;
    const m = node.material as T.MeshStandardMaterial;
    m.bumpMap = null; // glTF does not carry the runtime texture. Keep baked vertex relief/colors instead.
  });
  // Scene paths formerly consumed ~=6.4 m models. Preserve that placement scale.
  tree.scale.setScalar(2.12);
  tree.name = "Grey mangrove (Avicennia marina)";
  return tree;
}
function makeRootStudy() {
  const { tree, lateral, airRoots } = createProceduralMangrove("hero");
  tree.clear();
  tree.add(lateral, airRoots);
  // This diagnostic model exposes the horizontal roots to read as a cutaway, not aerial arches.
  tree.traverse(node => {
    if (node instanceof T.Mesh)
      (node.material as T.MeshStandardMaterial).bumpMap = null;
  });
  tree.name = "Pencil pneumatophores and shallow lateral roots, schema";
  return tree;
}
const vec = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const grey = new T.Color(0x8c9aa0),
  slate = new T.Color(0x45535a),
  pale = new T.Color(0xdce0d0),
  orange = new T.Color(0xc89652);
function tube(points: T.Vector3[], widths: number[], base: T.Color) {
  const path = new T.CatmullRomCurve3(points),
    g = new T.TubeGeometry(path, points.length * 3, 1, 8, false),
    p = g.attributes.position,
    uv = g.attributes.uv;
  const colors: number[] = [],
    center = vec(0, 0, 0),
    v = vec(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    const t = uv.getX(i),
      u = t * (widths.length - 1),
      size = T.MathUtils.lerp(
        widths[Math.floor(u)],
        widths[Math.min(widths.length - 1, Math.floor(u) + 1)],
        u % 1
      );
    v.fromBufferAttribute(p, i)
      .sub(path.getPointAt(t, center))
      .multiplyScalar(size)
      .add(center);
    p.setXYZ(i, v.x, v.y, v.z);
    const c = base
      .clone()
      .multiplyScalar(0.86 + 0.2 * Math.sin(uv.getY(i) * Math.PI));
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}
function ellipsoid(center: T.Vector3, size: T.Vector3, color: T.Color) {
  const g = new T.SphereGeometry(1, 16, 10)
    .scale(size.x, size.y, size.z)
    .translate(center.x, center.y, center.z);
  const colors: number[] = [];
  for (let i = 0; i < g.attributes.position.count; i++) {
    const c = color
      .clone()
      .multiplyScalar(0.83 + g.attributes.normal.getY(i) * 0.24);
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return g;
}
function makeBird() {
  const heron = new T.Group();
  heron.name = "Stylized grey heron in flight";
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.84,
  });
  const parts = [
    ellipsoid(vec(0, 0.03, 0), vec(0.105, 0.113, 0.229), grey),
    tube(
      [
        vec(0, 0.075, 0.083),
        vec(0, 0.139, 0.16),
        vec(0, 0.215, 0.143),
        vec(0, 0.236, 0.211),
      ],
      [0.077, 0.061, 0.053, 0.043],
      pale
    ),
    ellipsoid(vec(0, 0.245, 0.221), vec(0.057, 0.048, 0.086), pale),
    ellipsoid(vec(0, 0.279, 0.202), vec(0.05, 0.016, 0.074), slate),
    tube(
      [vec(0, 0.23, 0.274), vec(0, 0.228, 0.36), vec(0, 0.225, 0.45)],
      [0.027, 0.013, 0.001],
      orange
    ),
    ellipsoid(vec(0, -0.006, -0.254), vec(0.087, 0.032, 0.16), slate),
  ];
  for (const sign of [-1, 1]) {
    parts.push(
      ellipsoid(vec(0.047 * sign, 0.253, 0.258), vec(0.01, 0.01, 0.011), slate)
    );
    parts.push(
      tube(
        [
          vec(0.046 * sign, -0.058, -0.122),
          vec(0.056 * sign, -0.074, -0.291),
          vec(0.069 * sign, -0.069, -0.52),
        ],
        [0.012, 0.008, 0.005],
        orange
      )
    );
  }
  const body = new T.Mesh(mergeGeometries(parts)!, mat);
  body.name = "Heron body";
  heron.add(body);
  for (const direction of [-1, 1]) {
    const wing = new T.Group();
    wing.name = direction < 0 ? "Heron wing left" : "Heron wing right";
    wing.position.set(direction * 0.052, 0.078, 0.036);
    heron.add(wing);
    const pos: number[] = [],
      colors: number[] = [],
      ix: number[] = [];
    const sections = [
      [0, 0, 0.127, -0.17],
      [0.18, 0.036, 0.177, -0.18],
      [0.34, 0.092, 0.156, -0.13],
      [0.5, 0.105, 0.048, -0.18],
      [0.65, 0.077, -0.041, -0.2],
      [0.79, 0.046, -0.15, -0.2],
    ];
    for (const [span, h, front, back] of sections) {
      for (const [j, z] of [front, (front + back) / 2, back].entries()) {
        pos.push(direction * span, h + (j === 1 ? 0.045 : 0), z);
        const c = (j === 2 || span > 0.55 ? slate : grey)
          .clone()
          .multiplyScalar(j === 1 ? 1.08 : 0.86);
        colors.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < sections.length - 1; i++)
      for (let j = 0; j < 2; j++) {
        const a = i * 3 + j;
        ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
      }
    // Separate narrowing distal primaries give the outer wing a rounded, fingered silhouette.
    for (let i = 0; i < 6; i++) {
      const u = i / 5,
        x = 0.37 + 0.22 * u,
        z = -0.102 - 0.04 * u,
        span = 0.56 + 0.27 * u,
        tip = -0.329 + 0.121 * u;
      const n = pos.length / 3;
      pos.push(
        direction * x,
        0.075,
        z,
        direction * (span - 0.007),
        0.057,
        tip,
        direction * span,
        0.05,
        tip + 0.022,
        direction * (x + 0.082),
        0.09,
        z + 0.017
      );
      for (let j = 0; j < 4; j++) {
        const c = slate.clone().multiplyScalar(0.83 + i * 0.02 + j * 0.035);
        colors.push(c.r, c.g, c.b);
      }
      ix.push(n, n + 1, n + 3, n + 1, n + 2, n + 3);
    }
    const geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geom.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geom.setIndex(ix);
    geom.computeVertexNormals();
    wing.add(new T.Mesh(geom, mat));
  }
  return heron;
}
async function save(
  file: string,
  model: T.Group,
  extra: Record<string, unknown>
) {
  model.userData = { ...model.userData, provenance: attribution };
  let triangles = 0;
  model.traverse(node => {
    if (node instanceof T.Mesh)
      triangles +=
        (node.geometry.index?.count ??
          node.geometry.attributes.position.count) / 3;
  });
  const result = (await new GLTFExporter().parseAsync(model, {
    binary: true,
  })) as ArrayBuffer;
  const bytes = new Uint8Array(result);
  await writeFile(root + file, bytes);
  trees.set(file, {
    file,
    source: attribution,
    format: "GLB",
    triangles,
    textureDimensions: [],
    bytes: bytes.byteLength,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    license:
      "Project-owned original geometry; no third-party redistribution restriction",
    ...extra,
  });
  console.log(`${file}: ${triangles} triangles, ${bytes.byteLength} bytes`);
}
async function build() {
  for (const detail of ["hero", "low", "far"] as const) {
    await save(`grey-mangrove-${detail}.glb`, makeTree(detail), {
      id: `grey-mangrove-${detail}`,
      sourceUrl: botanical,
      use: `${detail} geometry tier for the Abu Dhabi grey mangrove`,
      animation: "Static model; restoration and placement driven by runtime",
      optimisation: "Baked vertex colors and merged geometry; no textures",
      scientificReview:
        "Botanically referenced schematic. Independent ecological review still pending.",
    });
  }
  await save("grey-mangrove-roots.glb", makeRootStudy(), {
    id: "grey-mangrove-roots",
    sourceUrl: botanical,
    use: "Schematic lateral roots and upright pneumatophores",
    animation: "Static",
    optimisation: "Textureless merged geometry",
    scientificReview:
      "Illustrative. Lateral roots are exposed to explain anatomy, not shown as aerial stilts.",
  });
  await save("wildlife/coastal-heron.glb", makeBird(), {
    id: "coastal-heron",
    use: "Illustrative grey-heron shape for both forest scenes",
    animation: "Named wing pivots allow runtime wing beats",
    optimisation: "Textureless vertex colors and small mesh",
    scientificReview:
      "Stylized flight model, not a field-identification specimen.",
  });
  const path = root + "asset-report.json",
    report = JSON.parse(await readFile(path, "utf8"));
  const swaps: Record<string, string> = {
    "mangrove-hero": "grey-mangrove-hero.glb",
    "mangrove-low": "grey-mangrove-low.glb",
    "mangrove-far": "grey-mangrove-far.glb",
    "roots-study": "grey-mangrove-roots.glb",
    "little-bird": "wildlife/coastal-heron.glb",
  };
  report.provenance =
    "Project-original geometry and credited third-party assets. See individual records.";
  report.licensing =
    "See individual entries. Original grey-mangrove, roots and coastal heron models replace legacy prototype files. Archive fish rights remain unverified.";
  const past = new Set(trees.keys());
  report.assets = report.assets.map(
    (entry: { id: string; file: string }) =>
      trees.get(swaps[entry.id] ?? entry.file) ?? entry
  );
  for (const entry of report.assets) past.delete(entry.file);
  for (const file of past) report.assets.push(trees.get(file));
  await writeFile(path, JSON.stringify(report, null, 2) + "\n");
}
void build().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
