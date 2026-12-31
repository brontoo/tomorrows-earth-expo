import { cityLife, flyover } from "./city-life.js";
import { network } from "./water-network.js";
import { daylight } from "./daylight.js";
import { works } from "./construction.js";
import * as T from "three";
import {
  landscape,
  createSea,
  parcels,
  bed,
  elevation,
  riverY,
  sin,
  cos,
  PI,
  clamp,
  tau,
  min,
  max,
  hypot,
  abs,
} from "./coast.js";
import { district } from "./district.js";

export function createWorld(host, canvas, select, fallback) {
  const context = canvas.getContext("webgl2", {
    antialias: true,
    powerPreference: "high-performance",
    alpha: false,
  });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new T.WebGLRenderer({ canvas, context });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  scene.background = new T.Color(0xa4d6e9);
  scene.fog = new T.FogExp2(0xf5ddcf, 0.00129);
  const camera = new T.PerspectiveCamera(37, 1, 2, 1100);
  const hemi = new T.HemisphereLight(0xe5eeff, 0xe4c1ac, 1.52);
  scene.add(hemi);
  const sun = new T.DirectionalLight(0xffe9cb, 2.81);
  sun.position.set(148, 104, 40);
  scene.add(sun);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -156,
    right: 156,
    top: 153,
    bottom: -153,
    near: 4,
    far: 440,
  });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00021;
  sun.shadow.normalBias = 0.098;
  sun.shadow.camera.updateProjectionMatrix();
  landscape(scene);
  const ocean = createSea(scene),
    models = district(scene),
    construction = works(scene, models),
    lighting = daylight(scene, renderer, sun, hemi, ocean, models);
  const mains = network(scene);
  let life,
    film,
    sliderImage = false,
    lastShot = "";
  const beforeView = document.getElementById("beforeView");
  function splitView() {
    // Copy a single render at the same pose and time. The live canvas holds the completed city.
    const dims = canvas.width + "x" + canvas.height;
    if (sliderImage === dims) return;
    const ctx = beforeView.getContext("2d");
    beforeView.width = canvas.width;
    beforeView.height = canvas.height;
    models.forEach(model => (model.visible = false));
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    ctx.drawImage(canvas, 0, 0);
    models.forEach(model => (model.visible = true));
    renderer.shadowMap.needsUpdate = true;
    sliderImage = dims;
  }
  renderer.localClippingEnabled = true;
  let job = null,
    previous = "";
  renderer.shadowMap.needsUpdate = true;
  const plots = parcels.map(({ x, y, z, w, d }, id) => {
    const pts = [],
      uv = [],
      idx = [];
    for (let j = 0; j <= 10; j++)
      for (let i = 0; i <= 16; i++) {
        const u = i / 16 - 0.5,
          v = j / 10 - 0.5;
        const px = x + u * w,
          pz = id === 0 ? bed(px) + v * d : z + v * d;
        pts.push(
          px,
          id !== 0 && id !== 2 ? y + 0.065 : elevation(px, pz) + 0.29,
          pz
        );
        uv.push(u + 0.5, v + 0.5);
        let a = i + j * 17;
        if (i < 16 && j < 10) idx.push(a, a + 17, a + 1, a + 17, a + 18, a + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const fill = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: {
        color: { value: new T.Color(0x12ad82) },
        chosen: { value: 0 },
        size: { value: new T.Vector2(w, d) },
      },
      vertexShader:
        "varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 v; uniform vec3 color; uniform float chosen; uniform vec2 size;
   void main(){vec2 s=min(v,1.-v)*size;float edge=min(s.x,s.y);float f=1.-smoothstep(.22,.72,edge);
   vec3 tint=mix(vec3(1.,.79,.38),color,chosen);
   gl_FragColor=vec4(mix(tint,vec3(1.),f*.46),max(f,.07+chosen*.41));
   #include <colorspace_fragment>
   }`,
    });
    const obj = new T.Mesh(g, fill);
    obj.userData.slot = id;
    scene.add(obj);
    return obj;
  });
  const flow = new T.Group();
  scene.add(flow);
  const pts = [];
  for (let x = -157; x <= 116; x += 1.1)
    pts.push(new T.Vector3(x, Math.max(0.55, riverY(x) + 0.55), bed(x)));
  const path = new T.CatmullRomCurve3(pts);
  const route = new T.Mesh(
    new T.TubeGeometry(path, 220, 0.96, 6, false),
    new T.MeshBasicMaterial({ color: 0x168ba1 })
  );
  flow.add(route);
  const arrow = new T.ConeGeometry(1.92, 4, 4);
  arrow.rotateZ(-PI / 2);
  const pulses = new T.InstancedMesh(
    arrow,
    new T.MeshBasicMaterial({ color: 0xe0ffff }),
    21
  );
  pulses.frustumCulled = false;
  flow.add(pulses);
  flow.visible = false;
  const tmp = new T.Object3D();
  function runoff(t) {
    for (let i = 0; i < 21; i++) {
      const f = (i / 21 + t * 0.035) % 1;
      tmp.position.copy(path.getPointAt(f));
      tmp.position.y += 0.96;
      const tangent = path.getTangentAt(f);
      tmp.rotation.y = -Math.atan2(tangent.z, tangent.x);
      tmp.updateMatrix();
      pulses.setMatrixAt(i, tmp.matrix);
    }
    pulses.instanceMatrix.needsUpdate = true;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false,
    mode = "intro",
    fit = 1,
    w = 0,
    h = 0,
    oldTime = 0,
    elapsed = 0,
    raf = 0,
    changed = true,
    low = false;
  const overview = { height: 5, az: 0.14, el: 0.661, scale: 1, x: -3, z: 1 };
  const aim = { ...overview },
    cam = { ...aim };
  const touch = new Map(),
    pointer = new T.Vector2(),
    ray = new T.Raycaster();
  let reserved = [],
    edge = 32;
  function measure() {
    const width = host.clientWidth,
      height = host.clientHeight;
    if (!width || !height) return;
    w = width;
    h = height;
    camera.aspect = w / h;
    fit =
      mode === "heat" || mode === "results" || mode === "leak"
        ? Math.max(h < 460 ? 298 : 254, 282 / camera.aspect)
        : Math.max(232, 345 / camera.aspect);
    camera.fov = 36;
    camera.updateProjectionMatrix();
    const ratio = min(
      devicePixelRatio || 1,
      1.7,
      Math.sqrt((low ? 860000 : 2000000) / (w * h))
    );
    if (
      renderer.getPixelRatio() !== ratio ||
      canvas.width !== Math.floor(w * ratio) ||
      canvas.height !== Math.floor(h * ratio)
    )
      renderer.setDrawingBufferSize(w, h, ratio);
    for (const item of labels) {
      item.width = item.el.offsetWidth;
      item.height = item.el.offsetHeight;
    }
    const bounds = host.getBoundingClientRect();
    edge = (document.getElementById("pin0")?.offsetWidth || 44) / 2 + 6;
    reserved = [
      "#logo",
      "nav",
      "#camera",
      "#limits",
      "#daySky",
      "#demandNow",
    ].map(selector => {
      const r = document.querySelector(selector).getBoundingClientRect();
      return [
        r.left - bounds.left - edge,
        r.top - bounds.top - edge,
        r.right - bounds.left + edge,
        r.bottom - bounds.top + edge,
      ];
    });
    changed = true;
  }
  const anchors = parcels.map(p => new T.Vector3(p.x, p.y + 0.6, p.z));
  // Anchor names above completed roofs. Skip a label if it would cover
  // another label, camera controls, or a different landmark after rotation.
  let labels = [];
  function labelRoofs() {
    const blocked = reserved.map(([l, t, r, b]) => [
      l + edge - 4,
      t + edge - 4,
      r - edge + 4,
      b - edge + 4,
    ]);
    const points = labels.map(({ anchor }) => anchor.clone().project(camera));
    for (let i = 0; i < labels.length; i++) {
      const { el, width, height } = labels[i],
        point = points[i];
      const x = ((1 + point.x) * w) / 2,
        y = ((1 - point.y) * h) / 2;
      el.style.visibility = "hidden";
      if (Math.abs(point.z) > 1 || x < 0 || x > w || y > h || y < 0) continue;
      const left = clamp(x - width / 2, 5, w - width - 5);
      for (let dy = 8; dy < 58; dy += 6) {
        const bottom = y - dy,
          top = bottom - height,
          right = left + width;
        if (top < 4) break;
        if (
          blocked.some(
            ([l, t, r, b]) => left < r && right > l && bottom > t && top < b
          )
        )
          continue;
        if (
          points.some(
            (q, j) =>
              j !== i &&
              Math.abs(((q.x - point.x) * w) / 2) < width / 2 + 9 &&
              ((1 - q.y) * h) / 2 < bottom &&
              ((1 - q.y) * h) / 2 > top - 36
          )
        )
          continue;
        el.style.transform =
          "translate(" + Math.round(left) + "px," + Math.round(top) + "px)";
        el.style.setProperty("--stem", dy + "px");
        el.style.setProperty("--anchor", x - left + "px");
        el.style.visibility = "visible";
        blocked.push([left - 5, top - 6, right + 5, bottom + 6]);
        break;
      }
    }
  }
  function pins() {
    if (labels.length) labelRoofs();
    if (mode !== "plan") return;
    const coords = anchors.map(p => {
      const v = p.clone().project(camera);
      return [w * (0.5 + v.x * 0.5), h * (0.5 - v.y * 0.5)];
    });
    // Find the nearest free position. Only displaced sites need a dashed marker.
    const blocked = reserved.slice();
    for (let i = 0; i < coords.length; i++) {
      const node = document.getElementById("pin" + i);
      if (!node) continue;
      const [u, v] = coords[i];
      const xs = [clamp(u, edge, w - edge), edge, w - edge],
        ys = [clamp(v, edge, h - edge), edge, h - edge];
      for (const [l, t, r, b] of blocked) {
        xs.push(l, r);
        ys.push(t, b);
      }
      let x = xs[0],
        y = ys[0],
        best = Infinity;
      for (const a of xs)
        for (const b of ys) {
          if (a < edge || a > w - edge || b < edge || b > h - edge) continue;
          const dist = hypot(a - u, b - v);
          if (
            dist < best &&
            !blocked.some(([l, t, r, d]) => a > l && a < r && b > t && b < d)
          ) {
            x = a;
            y = b;
            best = dist;
          }
        }
      blocked.push([x - 2 * edge, y - 2 * edge, x + 2 * edge, y + 2 * edge]);
      node.style.left = x + "px";
      node.style.top = y + "px";
      node.classList.toggle("far", hypot(x - u, y - v) > edge);
    }
  }
  function draw(moving = false) {
    if (!active || !w || !h) return;
    const radius = fit / cam.scale;
    camera.position.set(
      cam.x + radius * sin(cam.az) * cos(cam.el),
      cam.height + radius * sin(cam.el),
      cam.z + radius * cos(cam.az) * cos(cam.el)
    );
    camera.lookAt(cam.x, cam.height, cam.z);
    if (film) {
      const { time, compare, slots, paused } = film;
      flyover(camera, time, slots, compare);
      if (!compare) life.animate(time, slots);
      const hr = compare ? 3 : time < 7 ? 0 : time < 14 ? 1 : time < 22 ? 5 : 2;
      if (lastShot !== hr) {
        lighting.set(
          { hour: hr, moves: [] },
          compare || paused || reduced.matches || lastShot === "",
          hr === 2 ? 5 : 2.8
        );
        lastShot = hr;
      }
      if (!compare && time <= 5 && Math.floor(time * 5) !== film.shadow) {
        film.shadow = Math.floor(time * 5);
        renderer.shadowMap.needsUpdate = true;
      }
    }
    camera.updateMatrixWorld();
    ocean.value = elapsed;
    if (mode === "leak") mains.tick(elapsed);
    if (flow.visible) runoff(elapsed);
    if (job) {
      construction.animate(job.progress);
      // Refresh static shadows at the frame and roof milestones.
      const level = Math.floor(job.progress * 6);
      if (job.light !== level) {
        job.light = level;
        renderer.shadowMap.needsUpdate = true;
      }
    }
    if (changed || moving) pins();
    if (film?.compare) splitView();
    renderer.render(scene, camera);
    changed = false;
  }
  let slow = 0;
  function loop(now) {
    raf = 0;
    if (!active || document.hidden) return;
    // Cap idle water rendering on high refresh rate displays.
    if (
      !changed &&
      !reduced.matches &&
      now - oldTime < 31 &&
      !Object.keys(aim).some(k => abs(aim[k] - cam[k]) > 0.0004)
    ) {
      wake();
      return;
    }
    const wallTime = max(0, (now - oldTime) * 0.001);
    const dt = min(0.15, wallTime);
    if (!film?.paused)
      lighting.tick(film ? min(0.6, wallTime) : dt, reduced.matches);
    oldTime = now;
    let moving = false;
    for (const k in aim) {
      const d = aim[k] - cam[k];
      if (abs(d) > 0.0004) {
        cam[k] += d * (reduced.matches ? 1 : 1 - Math.exp(-max(0.01, dt) * 13));
        moving = true;
      } else cam[k] = aim[k];
    }
    if (!reduced.matches && !film?.paused) elapsed += dt;
    if (moving || changed || !reduced.matches || job) {
      draw(moving);
      if (!reduced.matches && dt > 0.08 && ++slow > 9 && !low) {
        low = true;
        measure();
      }
    }
    if ((!reduced.matches && !film?.paused) || moving || job) wake();
  }
  function wake() {
    if (active && !raf && !document.hidden) raf = requestAnimationFrame(loop);
  }
  // When a tour ends, take the shorter route even after several full turns.
  function nearestAngle(angle) {
    return angle + tau * Math.round((cam.az - angle) / tau);
  }
  function reset(instant = false) {
    Object.assign(aim, overview);
    if (mode === "heat" || mode === "results" || mode === "leak") {
      aim.z = -10;
      aim.x = -8;
    }
    aim.az = nearestAngle(overview.az);
    if (instant || reduced.matches) Object.assign(cam, aim);
    changed = true;
    wake();
  }
  function zoom(f) {
    aim.scale = clamp(aim.scale * f, 0.81, 4);
    changed = true;
    wake();
  }
  function rotate(dx, dy) {
    aim.az += dx;
    aim.el = clamp(aim.el + dy, 0.59, 1.39);
    changed = true;
    wake();
  }
  function focus(i, built = false, building = false) {
    const p = parcels[i];
    aim.height = building ? 10 : built ? 8.6 : 5;
    aim.x = p.x;
    aim.z = p.z + (built && i === 1 ? 4 : 0);
    aim.scale = min(
      4,
      fit /
        max(
          building ? 116 : built ? (i === 1 ? 100 : 66) : 133,
          (building ? 117 : built ? (i === 1 ? 89 : 60) : 124) / camera.aspect
        )
    );
    if (built) aim.az = nearestAngle(-0.32);
    aim.el = building ? 0.62 : built ? (i === 1 ? 0.74 : 0.605) : 0.78;
    changed = true;
    wake();
  }
  const bind = (id, fn) => (document.getElementById(id).onclick = fn);
  bind("closer", () => zoom(1.25));
  bind("wider", () => zoom(1 / 1.25));
  bind("west", () => rotate(-PI / 6, 0));
  bind("east", () => rotate(PI / 6, 0));
  bind("centre", () => reset());
  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((e.clientX - rect.left) / w) * 2 - 1,
      1 - ((e.clientY - rect.top) / h) * 2
    );
    ray.setFromCamera(pointer, camera);
  }
  let start = null,
    dragged = false;
  canvas.onpointerdown = e => {
    if (film || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    touch.set(e.pointerId, [e.clientX, e.clientY]);
    if (touch.size === 1) {
      start = [e.clientX, e.clientY];
      dragged = false;
    } else dragged = true;
  };
  canvas.onpointermove = e => {
    let old = touch.get(e.pointerId);
    if (!old) return;
    const x = e.clientX,
      y = e.clientY;
    if (hypot(x - start[0], y - start[1]) > 4) dragged = true;
    if (touch.size === 2) {
      const [a, b] = [...touch.entries()].find(([id]) => id !== e.pointerId)[1];
      zoom(hypot(a - x, b - y) / max(1, hypot(a - old[0], b - old[1])));
    } else if (dragged)
      rotate((-(x - old[0]) * 4) / w, ((y - old[1]) * 1.5) / h);
    touch.set(e.pointerId, [x, y]);
  };
  canvas.onpointerup = e => {
    if (touch.has(e.pointerId) && !dragged && mode === "plan") {
      updatePointer(e);
      const hit = ray.intersectObjects(plots, false)[0];
      if (hit) select(hit.object.userData.slot);
    }
    touch.delete(e.pointerId);
  };
  canvas.onpointercancel = canvas.onlostpointercapture = e =>
    touch.delete(e.pointerId);
  canvas.addEventListener(
    "wheel",
    e => {
      if (film) return;
      e.preventDefault();
      zoom(Math.exp(-clamp(e.deltaY, -100, 100) * 0.0026));
    },
    { passive: false }
  );
  document.addEventListener("keydown", e => {
    if (
      document.querySelector("dialog[open]") ||
      film ||
      !active ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey
    )
      return;
    const keys = {
      ArrowRight: () => rotate(0.22, 0),
      ArrowLeft: () => rotate(-0.22, 0),
      ArrowDown: () => rotate(0, -0.11),
      ArrowUp: () => rotate(0, 0.11),
      "+": () => zoom(1.15),
      "=": () => zoom(1.15),
      "-": () => zoom(1 / 1.15),
      0: () => reset(),
    };
    if (Object.hasOwn(keys, e.key)) {
      e.preventDefault();
      keys[e.key]();
    }
  });
  const observer = new ResizeObserver(() => {
    if (active) {
      measure();
      wake();
    }
  });
  observer.observe(host);
  document.addEventListener("visibilitychange", () => {
    oldTime = performance.now();
    wake();
  });
  reduced.addEventListener("change", wake);
  canvas.addEventListener("webglcontextlost", e => {
    e.preventDefault();
    active = false;
    observer.disconnect();
    fallback();
  });
  return function sync(
    stage,
    pick,
    water,
    recenter,
    plan,
    id,
    site,
    allow,
    task,
    designs,
    summerState = null
  ) {
    const before = mode;
    mode = stage;
    film = summerState?.film;
    if (film && !life) life = cityLife(scene, models);
    life?.enable(!!film && !film.compare);
    if (!film) {
      lighting.set(summerState, reduced.matches || lastShot !== "");
      if (lastShot !== "" || sliderImage) renderer.shadowMap.needsUpdate = true;
      lastShot = "";
      sliderImage = false;
      if (beforeView.width > 1) beforeView.width = 1;
    } else if (!film.compare) {
      sliderImage = false;
      if (film.paused && reduced.matches) lastShot = "";
    }

    mains.set(summerState?.network);
    active = !["intro", "walk"].includes(mode);
    if (!active) {
      job = null;
      touch.clear();
      return;
    }
    labels = Array.from(host.querySelectorAll(".landmark"), el => {
      const { x, z } = parcels[Number(el.dataset.slot)];
      const anchor = new T.Vector3(
        x,
        [18.9, 15.1, 12.3][Number(el.dataset.id)],
        z - 4
      );
      return { el, anchor, width: el.offsetWidth, height: el.offsetHeight };
    });
    job = task;
    measure();
    if (stage !== before) {
      if (stage === "construct" || stage === "built")
        focus(site, true, stage === "construct");
      else if (stage === "plan" && before === "choose") {
        /* preserve the player's survey angle */
      } else reset(before === "intro");
    }
    if (recenter) focus(pick);
    const key =
      plan.join(",") +
      ":" +
      designs.join(",") +
      (job ? "@" + id + "-" + site : "");
    if (key !== previous) {
      construction.update(plan, id, site, !!task, designs);
      previous = key;
      renderer.shadowMap.needsUpdate = true;
    }
    plots.forEach((p, i) => {
      p.visible =
        mode === "plan" ||
        (mode === "choose" && !plan.includes(i) && [1, 3, 4].includes(i));
      const u = p.material.uniforms;
      u.chosen.value = pick === i ? 1 : 0;
      u.color.value.set(allow ? 0x12ad82 : 0xf58134);
    });
    flow.visible = water && mode === "plan";
    if (film || reduced.matches) Object.assign(cam, aim);
    oldTime = performance.now();
    draw();
    wake();
  };
}
