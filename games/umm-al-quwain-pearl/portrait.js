import * as T from "three";

// The face is a continuous cheek, nose and jaw surface. Coordinates on the
// portrait run along the arc of the head, so the features wrap on a turn.
function sculpt() {
  const position = [],
    uv = [],
    index = [];
  const cols = 80,
    rows = 64;
  for (let j = 0; j <= rows; j++) {
    const v = j / rows,
      y = 110 - 237 * v;
    const radius = Math.sqrt(Math.max(0, 1 - ((y + 8.5) / 118.5) ** 2));
    const jaw = T.MathUtils.smoothstep(-y, 33, 117);
    for (let i = 0; i <= cols; i++) {
      const u = i / cols,
        a = (u - 0.5) * Math.PI;
      const z = 97 * radius * (1 - 0.15 * jaw) * Math.sin(a);
      const bump = (center, h, offset, width) =>
        Math.exp(
          -(((y - center) / h) ** 2 + ((Math.abs(z) - offset) / width) ** 2)
        );
      const detail =
        13 * bump(0, 33, 0, 11) +
        18 * bump(-21, 13, 0, 14) +
        5 * bump(-22, 17, 42, 24) -
        3 * bump(15, 13, 38, 22) +
        4 * bump(33, 12, 36, 31);
      const x = 26 + 25 * jaw + (105 * radius + detail) * Math.cos(a);
      position.push(x * 0.001, y * 0.001, z * 0.001);
      uv.push(u, 1 - v);
      if (i && j) {
        const k = j * (cols + 1) + i;
        index.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function paint(open) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const c = canvas.getContext("2d");
  c.scale(512 / 300, 512 / 237);
  c.translate(150, 110);
  function dot(x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fillStyle = color;
    c.fill();
  }
  function wash(x, y, w, h, color) {
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    dot(0, 0, 1, g);
    c.restore();
  }
  function shape(d, color) {
    const p = new Path2D(d);
    c.fillStyle = color;
    c.fill(p);
    return p;
  }
  const base = c.createLinearGradient(0, -110, 0, 127);
  for (const [y, col] of [
    [0, "#804125"],
    [0.22, "#c87549"],
    [0.48, "#ffb279"],
    [0.59, "#ffad78"],
    [0.79, "#cb6749"],
    [1, "#8f4630"],
  ])
    base.addColorStop(y, col);
  c.fillStyle = base;
  c.fillRect(-150, -110, 300, 237);
  wash(0, -41, 66, 60, "#ffce8885");
  wash(0, 30, 22, 12, "#7d301f80");
  wash(0, 19, 12, 10, "#ffdb9cb5");
  wash(0, 69, 64, 32, "#511f239a");
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    wash(113, 12, 55, 145, "#692c23b0");
    wash(55, 18, 45, 31, "#e9584590");
    wash(42, 8, 33, 17, "#ffc89084");
    wash(42, -21, 43, 25, "#84302288");
    wash(13, 6, 8, 27, "#89382445");
    wash(10, 26, 4, 2, "#692817ad");
    for (const [x, y, r] of [
      [29, 14, 1.3],
      [40, 17, 1.4],
      [54, 13, 1],
      [60, 21, 1.6],
      [71, 15, 1.3],
      [46, 25, 1],
      [20, 18, 0.9],
    ])
      dot(x, y, r, "#ae45315a");
    // An arched brow with a soft inner end and a tapered outer end.
    shape(
      "M16 -39 Q15 -44 22 -45 C42 -49 60 -46 71 -31 Q56 -41 42 -39 Q32 -39 22 -36 Q16 -35 16 -39",
      "#51261c"
    );
    const y = -2 - 11 * open,
      lower = -2 + 6 * open,
      peak = -1 - 33 * open;
    const lid = "M17 -4 C26 " + peak + " 48 " + peak + " 64 " + y;
    wash(40, -4, 30, 13, "#85311e64");
    c.save();
    c.clip(
      shape(
        lid +
          " Q48 " +
          (lower + 6 * open) +
          " 31 " +
          lower +
          " Q23 " +
          lower +
          " 18 -4",
        "#ffe7ce"
      )
    );
    const x = 40;
    dot(x, -11, 16, "#381716");
    const iris = c.createLinearGradient(0, -18, 0, 4);
    iris.addColorStop(0, "#271313");
    iris.addColorStop(0.62, "#753416");
    iris.addColorStop(1, "#bc712e");
    dot(x, -11, 13.6, iris);
    dot(x, -12, 9.5, "#160f14");
    dot(x - 5 * side, -16, 3.9, "#fff6db");
    dot(x + 5 * side, -7, 1.65, "#ffeec2");
    c.restore();
    shape(
      lid +
        " Q68 " +
        (y + 1) +
        " 70 " +
        (y - 4) +
        " Q68 " +
        (y + 4) +
        " 60 " +
        (y + 4) +
        " C46 " +
        (peak + 4) +
        " 30 " +
        (peak + 5) +
        " 18 -4",
      "#2d1415"
    );
    c.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function portrait(head) {
  // Keep the warm fill under the visor. Passing caustics on the tank and
  // suit should never blow out the eyelids or turn the pupils white.
  const lids = [1, 0.82, 0.54, 0.24, 0].map(paint);
  const skin = new T.MeshLambertMaterial({
    map: lids[0],
    color: 0x999999,
    emissive: 0xffffff,
    emissiveMap: lids[0],
    emissiveIntensity: 0.66,
  });
  const face = new T.Mesh(sculpt(), skin);
  // Keep the UV-bearing face separate from the untextured equipment batch.
  const features = new T.Group();
  head.add(features);
  features.add(face);
  return {
    update(t) {
      const phase = t % 10.8;
      // A quick closure, then a gentler return. The still pose uses t=0.
      const delta = phase - (phase < 6 ? 3.34 : 9.03);
      const amount =
        1 -
        T.MathUtils.smoothstep(
          Math.abs(delta),
          0.014,
          delta < 0 ? 0.106 : 0.16
        );
      const lid = lids[Math.round(amount * (lids.length - 1))];
      if (skin.map !== lid) skin.map = skin.emissiveMap = lid;
    },
    dispose() {
      for (const map of lids) map.dispose();
    },
  };
}
