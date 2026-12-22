(function () {
  // Ensure Three.js is loaded even if external tag was delayed
  if (typeof THREE === 'undefined') {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = initGame;
    document.head.appendChild(s);
  } else {
    initGame();
  }

  function initGame() {
    const canvas = document.getElementById('game-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;

    const scene = new THREE.Scene();
    const pollutedSky = new THREE.Color(0x88939c);
    const healthySky = new THREE.Color(0x7ccae8);
    scene.background = pollutedSky.clone();
    scene.fog = new THREE.FogExp2(0x88939c, 0.013);

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 260);
    camera.position.set(-28, 12, 26);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b4a3f, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff3d1, 1.15);
    sunLight.position.set(28, 45, 25);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Game State
    const state = {
      health: 0,
      visualHealth: 0,
      missionsDone: 0,
      px: -26,
      pz: 8,
      vx: 0,
      vz: 0,
      facing: 1,
      onLand: false,
      actionState: 'idle', // idle | walk | search | fix | celebrate
      actionTimer: 0,
      searchProgress: 0,
      modalOpen: false,
      keys: {},
      textures: {},
      walkFrames: [],
      toolTextures: {},
      inventory: { wrench: false, cutter: false, net: false, sapling: false },
      usedTools: { wrench: false, cutter: false, net: false, sapling: false }
    };

    // Focus window on click so WASD/Arrows work immediately in CodePen iframe
    window.addEventListener('pointerdown', () => window.focus());

    // 1. Dynamic 3D Water Surface (X and Z depth)
    const waterGeo = new THREE.PlaneGeometry(160, 80, 64, 32);
    waterGeo.rotateX(-Math.PI / 2);
    const pollutedWaterColor = new THREE.Color(0x3a432e);
    const healthyWaterColor = new THREE.Color(0x00a3c4);
    const waterMat = new THREE.MeshStandardMaterial({
      color: pollutedWaterColor.clone(),
      roughness: 0.22,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    scene.add(waterMesh);

    // Sandy Lagoon Floor beneath translucent water
    const seabedGeo = new THREE.PlaneGeometry(160, 80);
    seabedGeo.rotateX(-Math.PI / 2);
    const seabedMat = new THREE.MeshStandardMaterial({ color: 0xc2b280, roughness: 0.9 });
    const seabedMesh = new THREE.Mesh(seabedGeo, seabedMat);
    seabedMesh.position.y = -0.85;
    scene.add(seabedMesh);

    // 2. Abu Dhabi Far Horizon Skyline (Sheikh Zayed Mosque, Louvre Abu Dhabi, Towers)
    const skylineGroup = new THREE.Group();
    skylineGroup.position.set(0, 0, -34);
    scene.add(skylineGroup);

    // Horizon Backdrop Plane (for Google Flow Abu_Dhabi_city_skyline_background)
    const skylinePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(145, 36),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })
    );
    skylinePlane.position.set(0, 15, -2);
    skylineGroup.add(skylinePlane);

    // 3D Procedural Abu Dhabi Landmarks (visible immediately)
    const landmarks3D = new THREE.Group();
    skylineGroup.add(landmarks3D);
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.25 });

    // Sheikh Zayed Grand Mosque (Left)
    const mosqueBase = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 5), marbleMat);
    mosqueBase.position.set(-34, 1.6, 0);
    landmarks3D.add(mosqueBase);
    [-38, -34, -30].forEach((dx, i) => {
      const r = i === 1 ? 2.4 : 1.6;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), marbleMat);
      dome.position.set(dx, 3.2, 0);
      landmarks3D.add(dome);
    });
    [-42.5, -25.5].forEach((mx) => {
      const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 9.5, 12), marbleMat);
      minaret.position.set(mx, 4.75, 0);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 12), goldMat);
      finial.position.set(mx, 10, 0);
      landmarks3D.add(minaret, finial);
    });

    // Louvre Abu Dhabi Dome (Center)
    const louvreDome = new THREE.Mesh(
      new THREE.SphereGeometry(7.2, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.65, roughness: 0.25, wireframe: false })
    );
    louvreDome.position.set(-2, -1.6, 1);
    landmarks3D.add(louvreDome);

    // Abu Dhabi Corniche Towers (Right)
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.6, roughness: 0.2 });
    [
      { x: 24, w: 3.2, h: 14 },
      { x: 29, w: 3.6, h: 18 },
      { x: 34.5, w: 3.0, h: 12 },
      { x: 39.5, w: 3.8, h: 16 }
    ].forEach((t) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, 3.2), glassMat);
      tower.position.set(t.x, t.h / 2, 0);
      landmarks3D.add(tower);
    });

    // 3. Four Mangrove Islands with X + Z Depth Positions
    const islands = [
      { id: 'island1', name: 'Filtration Bank', x: -32, z: -4, rx: 8.5, rz: 6.5 },
      { id: 'island2', name: 'Tidal Sandbar', x: -10, z: 6, rx: 8.0, rz: 5.5 },
      { id: 'island3', name: 'Eastern Creek', x: 14, z: -5, rx: 9.0, rz: 6.5 },
      { id: 'island4', name: 'Nursery Point', x: 36, z: 3, rx: 9.0, rz: 6.5 }
    ];

    const foliageMeshes = [];
    const pollutedLeafColor = new THREE.Color(0x78744c);
    const healthyLeafColor = new THREE.Color(0x1e7e48);
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xd9c79e, roughness: 0.88 });
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });

    islands.forEach((isl, idx) => {
      const islandGeo = new THREE.CylinderGeometry(1, 1.18, 0.9, 28);
      const islandMesh = new THREE.Mesh(islandGeo, sandMat);
      islandMesh.scale.set(isl.rx, 1, isl.rz);
      islandMesh.position.set(isl.x, 0.05, isl.z);
      islandMesh.receiveShadow = true;
      scene.add(islandMesh);

      // Mangrove Trees & Breathing Roots (Pneumatophores)
      const treeCount = idx === 3 ? 2 : 4;
      for (let t = 0; t < treeCount; t++) {
        const angle = (t / treeCount) * Math.PI * 2 + 0.4;
        const tx = isl.x + Math.cos(angle) * (isl.rx * 0.48);
        const tz = isl.z + Math.sin(angle) * (isl.rz * 0.45) - 0.8;

        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 2.6, 8), barkMat);
        trunk.position.set(tx, 1.7, tz);
        scene.add(trunk);

        const canopyMat = new THREE.MeshStandardMaterial({ color: pollutedLeafColor.clone(), roughness: 0.75 });
        const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(1.75, 1), canopyMat);
        canopy.scale.set(1.25, 0.85, 1.1);
        canopy.position.set(tx, 3.3, tz);
        scene.add(canopy);
        foliageMeshes.push(canopyMat);

        // Pencil-like breathing roots around shoreline
        for (let r = 0; r < 6; r++) {
          const rx = tx + (Math.random() - 0.5) * 3.2;
          const rz = tz + (Math.random() - 0.5) * 2.6;
          const root = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.65, 5), barkMat);
          root.position.set(rx, 0.55, rz);
          scene.add(root);
        }
      }
    });

    // Optional Google Flow Mangrove Environment Backdrop Planes
    const envHealthyPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 32),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    envHealthyPlane.position.set(0, 12.5, -22);
    scene.add(envHealthyPlane);

    const envWitheredPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 32),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    envWitheredPlane.position.set(0, 12.5, -21.8);
    scene.add(envWitheredPlane);

    // 4. Mission Props & Hidden Searchables in (X, Z) Space
    // Solar Water Purification Station on Island 1
    const stationGroup = new THREE.Group();
    stationGroup.position.set(-34, 0.5, -3);
    scene.add(stationGroup);

    const stationBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 2.2, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.4 })
    );
    stationBox.position.y = 1.1;
    const stationStatusLight = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    stationStatusLight.position.set(0, 2.4, 0.4);
    const solarPanel = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.12, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.7, roughness: 0.2 })
    );
    solarPanel.position.set(0, 2.65, 0);
    solarPanel.rotation.x = 0.35;
    stationGroup.add(stationBox, stationStatusLight, solarPanel);

    const stationSprite = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 3.6),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, alphaTest: 0.15, side: THREE.DoubleSide })
    );
    stationSprite.position.set(-34, 2.3, -2.2);
    scene.add(stationSprite);

    // Hawksbill Sea Turtle in Channel near Island 2
    const turtleGroup = new THREE.Group();
    turtleGroup.position.set(-2, -0.1, 8.5);
    scene.add(turtleGroup);

    const turtleShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0x2e6f40, roughness: 0.5 })
    );
    turtleShell.scale.set(1.25, 0.45, 0.95);
    const turtleNetTrap = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.12, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, wireframe: true })
    );
    turtleNetTrap.rotation.x = Math.PI / 2;
    turtleGroup.add(turtleShell, turtleNetTrap);

    const turtleSprite = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.3),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, alphaTest: 0.15, side: THREE.DoubleSide })
    );
    turtleSprite.position.y = 0.4;
    turtleGroup.add(turtleSprite);

    // Choked Roots Debris on Island 3
    const debrisGroup = new THREE.Group();
    debrisGroup.position.set(11.5, 0.65, -2.5);
    scene.add(debrisGroup);
    for (let i = 0; i < 7; i++) {
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.55, 8),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xe2e8f0 : 0x38bdf8, transparent: true, opacity: 0.85 })
      );
      bottle.rotation.z = Math.PI / 2;
      bottle.rotation.y = i * 0.9;
      bottle.position.set((Math.random() - 0.5) * 2.4, 0.1, (Math.random() - 0.5) * 1.8);
      debrisGroup.add(bottle);
    }

    // Reforestation Plot on Island 4
    const plantedSaplingsGroup = new THREE.Group();
    plantedSaplingsGroup.position.set(38.5, 0.5, 1.5);
    plantedSaplingsGroup.visible = false;
    scene.add(plantedSaplingsGroup);
    for (let s = 0; s < 5; s++) {
      const sap = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.9, 8), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
      sap.position.set((s - 2) * 1.1, 0.95, (s % 2) * 0.9);
      plantedSaplingsGroup.add(sap);
    }

    // 5. Wildlife Entities (Flamingos, Fish School, Eagle Ray, Reef Heron)
    const wildlife = {
      flamingos: [],
      fish: [],
      ray: null,
      heron: null
    };

    // Greater Flamingos (wading near Island 3 & 4)
    const flamingoMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.4 });
    [
      { x: 22, z: -1 },
      { x: 24.2, z: 0.8 },
      { x: 26, z: -1.5 }
    ].forEach((pos) => {
      const fg = new THREE.Group();
      fg.position.set(pos.x, 0.2, pos.z);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), flamingoMat);
      body.scale.set(1.3, 0.8, 0.8);
      body.position.y = 1.1;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.0, 8), flamingoMat);
      neck.position.set(0.42, 1.65, 0);
      neck.rotation.z = -0.35;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 6), flamingoMat);
      leg.position.y = 0.55;
      fg.add(body, neck, leg);
      fg.visible = false;
      scene.add(fg);
      wildlife.flamingos.push(fg);
    });

    // School of Fish swimming under water
    const fishMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.2 });
    for (let f = 0; f < 10; f++) {
      const fish = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.65, 8), fishMat);
      fish.rotation.z = -Math.PI / 2;
      fish.position.set(-18 + f * 3.5, -0.32, 3 + (f % 4) * 2.5);
      fish.visible = false;
      scene.add(fish);
      wildlife.fish.push({ mesh: fish, phase: f * 0.7, speed: 2.2 + (f % 3) * 0.4 });
    }

    // Spotted Eagle Ray gliding near seabed
    const rayMesh = new THREE.Mesh(
      new THREE.ConeGeometry(1.35, 1.8, 4),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4 })
    );
    rayMesh.rotation.x = -Math.PI / 2;
    rayMesh.scale.set(1.5, 1, 0.15);
    rayMesh.position.set(6, -0.55, 11);
    rayMesh.visible = false;
    scene.add(rayMesh);
    wildlife.ray = rayMesh;

    // 6. Player Rig (Kayak on Water + Walking Student on Land)
    const playerGroup = new THREE.Group();
    playerGroup.position.set(state.px, 0.2, state.pz);
    scene.add(playerGroup);

    // 3D Kayak Hull & Paddler
    const kayakMesh = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.35, 3.4, 12),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
    );
    hull.rotation.z = Math.PI / 2;
    hull.scale.set(1, 0.55, 1.15);
    const vestTorso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.34, 0.9, 10),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
    );
    vestTorso.position.y = 0.55;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfdba74 })
    );
    head.position.y = 1.22;
    kayakMesh.add(hull, vestTorso, head);
    playerGroup.add(kayakMesh);

    // 3D Walking Student Mesh
    const walkerMesh = new THREE.Group();
    const wTorso = vestTorso.clone();
    wTorso.position.y = 1.15;
    const wHead = head.clone();
    wHead.position.y = 1.82;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.75, 0.2), new THREE.MeshStandardMaterial({ color: 0xa8a29e }));
    legL.position.set(0.1, 0.4, 0.14);
    const legR = legL.clone();
    legR.position.z = -0.14;
    walkerMesh.add(wTorso, wHead, legL, legR);
    walkerMesh.visible = false;
    playerGroup.add(walkerMesh);

    // Billboard Sprite Plane for Google Flow Character Textures
    const playerSpriteMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      alphaTest: 0.15,
      side: THREE.DoubleSide
    });
    const playerSprite = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.9), playerSpriteMat);
    playerSprite.position.y = 1.45;
    playerGroup.add(playerSprite);

    // Glowing Search Beacons on Islands
    const beacons = {};
    function createBeacon(x, z, colorHex) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.85, 24),
        new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.54, z);
      scene.add(ring);
      return ring;
    }

    // Interactive Nodes (Search Spots + Restoration Targets)
    const nodes = [
      // Search spots (hidden tools on land)
      {
        id: 'find_wrench',
        type: 'search',
        tool: 'wrench',
        x: -8.5,
        z: 4.5,
        label: 'Search Behind Roots (Wrench)',
        done: false,
        beacon: createBeacon(-8.5, 4.5, 0x38bdf8)
      },
      {
        id: 'find_cutter',
        type: 'search',
        tool: 'cutter',
        x: 16.5,
        z: -7.5,
        label: 'Search Wooden Post (Wire Cutter)',
        done: false,
        beacon: createBeacon(16.5, -7.5, 0x38bdf8)
      },
      {
        id: 'find_net',
        type: 'search',
        tool: 'net',
        x: -29.5,
        z: -7.0,
        label: 'Search Old Crate (Scoop Net)',
        done: false,
        beacon: createBeacon(-29.5, -7.0, 0x38bdf8)
      },
      {
        id: 'find_sapling',
        type: 'search',
        tool: 'sapling',
        x: 33.5,
        z: 5.0,
        label: 'Collect Healthy Mangrove Saplings',
        done: false,
        beacon: createBeacon(33.5, 5.0, 0x38bdf8)
      },
      // Restoration Targets
      {
        id: 'fix_station',
        type: 'restore',
        reqTool: 'wrench',
        x: -34.0,
        z: -3.0,
        label: 'Repair Water Filtration Station',
        done: false,
        beacon: createBeacon(-34.0, -3.0, 0xf59e0b),
        title: 'Solar Filtration Station Restored!',
        desc: 'Clean, oxygenated water is now circulating through the western Abu Dhabi mangrove channels.',
        fact: 'Mangrove tidal channels act as natural bio-filters, trapping heavy metals and coastal sediments to keep Arabian Gulf waters crystal clear.'
      },
      {
        id: 'free_turtle',
        type: 'restore',
        reqTool: 'cutter',
        x: -2.0,
        z: 8.5,
        label: 'Cut Nets & Free Sea Turtle',
        done: false,
        beacon: createBeacon(-2.0, 8.5, 0xf59e0b),
        title: 'Hawksbill Sea Turtle Rescued!',
        desc: 'You cut away the ghost fishing nets. The turtle is now swimming freely through the lagoon!',
        fact: 'Endangered Hawksbill turtles rely on Abu Dhabi seagrass beds and mangrove creeks as sheltered nurseries before migrating across the Gulf.'
      },
      {
        id: 'clean_roots',
        type: 'restore',
        reqTool: 'net',
        x: 11.5,
        z: -2.5,
        label: 'Clear Plastic From Breathing Roots',
        done: false,
        beacon: createBeacon(11.5, -2.5, 0xf59e0b),
        title: 'Pneumatophore Roots Cleared!',
        desc: 'With plastic removed from the aerial roots, Greater Flamingos and Reef Herons have returned to feed!',
        fact: 'Grey mangroves (Avicennia marina) breathe through vertical pencil-like roots called pneumatophores; suffocating them with plastic kills the tree.'
      },
      {
        id: 'plant_trees',
        type: 'restore',
        reqTool: 'sapling',
        x: 38.5,
        z: 1.5,
        label: 'Plant Mangrove Saplings',
        done: false,
        beacon: createBeacon(38.5, 1.5, 0xf59e0b),
        title: 'Abu Dhabi Mangroves Restored (100%)!',
        desc: 'New mangrove saplings are rooted in clean tidal mud, completing the ecosystem recovery!',
        fact: 'Abu Dhabi has planted tens of millions of mangrove trees as part of its Blue Carbon climate strategy to protect coastlines and boost biodiversity.'
      }
    ];

    // Input Handling
    window.addEventListener('keydown', (e) => {
      state.keys[e.code] = true;
      if ((e.code === 'KeyE' || e.code === 'Space') && !state.modalOpen) {
        triggerInteract();
      }
    });
    window.addEventListener('keyup', (e) => {
      state.keys[e.code] = false;
      if (e.code === 'KeyE' || e.code === 'Space') {
        state.searchProgress = 0;
      }
    });

    document.querySelectorAll('.pad-btn[data-key]').forEach((btn) => {
      const code = btn.getAttribute('data-key');
      btn.addEventListener('pointerdown', () => (state.keys[code] = true));
      btn.addEventListener('pointerup', () => (state.keys[code] = false));
      btn.addEventListener('pointerleave', () => (state.keys[code] = false));
    });

    const btnInteract = document.getElementById('btn-interact');
    btnInteract.addEventListener('pointerdown', () => {
      state.keys.KeyE = true;
      triggerInteract();
    });
    btnInteract.addEventListener('pointerup', () => {
      state.keys.KeyE = false;
      state.searchProgress = 0;
    });

    document.getElementById('modal-continue').addEventListener('click', () => {
      document.getElementById('eco-modal').classList.add('hidden');
      state.modalOpen = false;
    });

    function getNearestNode() {
      let best = null;
      let bestDist = 3.6;
      for (const n of nodes) {
        if (n.done) continue;
        const d = Math.hypot(state.px - n.x, state.pz - n.z);
        if (d < bestDist) {
          bestDist = d;
          best = n;
        }
      }
      return best;
    }

    function triggerInteract() {
      const node = getNearestNode();
      if (!node) return;
      if (node.type === 'restore') {
        if (!state.inventory[node.reqTool]) {
          updateObjective(`You need the ${node.reqTool.toUpperCase()} first! Explore the islands and press E on glowing blue rings.`);
          return;
        }
        completeRestoreNode(node);
      }
    }

    function completeSearchNode(node) {
      node.done = true;
      node.beacon.visible = false;
      state.inventory[node.tool] = true;
      state.actionState = 'celebrate';
      state.actionTimer = 1.0;

      const slot = document.querySelector(`.inv-slot[data-tool="${node.tool}"]`);
      if (slot) slot.classList.add('collected');

      updateObjective(`Collected ${node.tool.toUpperCase()}! Navigate (X + Z) to its matching orange target marker.`);
    }

    function completeRestoreNode(node) {
      node.done = true;
      node.beacon.visible = false;
      state.usedTools[node.reqTool] = true;
      state.missionsDone += 1;
      state.health = Math.min(100, state.missionsDone * 25);
      state.actionState = 'celebrate';
      state.actionTimer = 1.4;

      const slot = document.querySelector(`.inv-slot[data-tool="${node.reqTool}"]`);
      if (slot) slot.classList.add('used');

      // Apply World Effects
      if (node.id === 'fix_station') {
        stationStatusLight.material.color.setHex(0x10b981);
        if (state.textures.stationRepaired) {
          stationSprite.material.map = state.textures.stationRepaired;
          stationSprite.material.needsUpdate = true;
        }
        wildlife.fish.forEach((f) => (f.mesh.visible = true));
      } else if (node.id === 'free_turtle') {
        turtleNetTrap.visible = false;
        if (state.textures.turtleFree) {
          turtleSprite.material.map = state.textures.turtleFree;
          turtleSprite.material.needsUpdate = true;
        }
      } else if (node.id === 'clean_roots') {
        debrisGroup.visible = false;
        wildlife.flamingos.forEach((fg) => (fg.visible = true));
      } else if (node.id === 'plant_trees') {
        plantedSaplingsGroup.visible = true;
        if (wildlife.ray) wildlife.ray.visible = true;
      }

      document.getElementById('health-val').textContent = `${state.health}%`;
      document.getElementById('health-fill').style.width = `${state.health}%`;
      document.getElementById('missions-val').textContent = `${state.missionsDone} / 4`;

      document.getElementById('modal-tag').textContent = `MISSION ${state.missionsDone}/4 COMPLETE (+25%)`;
      document.getElementById('modal-title').textContent = node.title;
      document.getElementById('modal-desc').textContent = node.desc;
      document.getElementById('modal-fact').textContent = node.fact;
      document.getElementById('eco-modal').classList.remove('hidden');
      state.modalOpen = true;

      if (state.missionsDone === 4) {
        updateObjective('Congratulations! Abu Dhabi Mangroves are 100% restored. Explore freely in 3D!');
      } else {
        updateObjective('Great work! Search the remaining islands (WASD / Arrows) for the next hidden tool.');
      }
    }

    function updateObjective(text) {
      document.getElementById('objective-text').textContent = text;
    }

    // 7. Zero-Dependency ZIP & Google Flow Asset Loader
    document.getElementById('asset-upload').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      updateObjective('Processing Google Flow assets...');

      for (const file of files) {
        if (file.name.toLowerCase().endsWith('.zip')) {
          const entries = await extractZipEntries(file);
          for (const entry of entries) {
            await ingestImageBlob(entry.name, entry.blob);
          }
        } else if (file.type.startsWith('image/')) {
          await ingestImageBlob(file.name, file);
        }
      }
      applyLoadedTextures();
      updateObjective('Google Flow assets loaded into 3D scene! Use WASD / Arrows to explore.');
    });

    async function extractZipEntries(zipFile) {
      const buf = await zipFile.arrayBuffer();
      const view = new DataView(buf);
      const u8 = new Uint8Array(buf);
      const results = [];
      let offset = 0;

      while (offset + 30 < u8.length) {
        const sig = view.getUint32(offset, true);
        if (sig !== 0x04034b50) break;
        const compression = view.getUint16(offset + 8, true);
        const compSize = view.getUint32(offset + 18, true);
        const nameLen = view.getUint16(offset + 26, true);
        const extraLen = view.getUint16(offset + 28, true);
        const name = new TextDecoder().decode(u8.slice(offset + 30, offset + 30 + nameLen));
        const dataStart = offset + 30 + nameLen + extraLen;
        const compData = u8.slice(dataStart, dataStart + compSize);
        offset = dataStart + compSize;

        if (!/\.(jpg|jpeg|png|webp)$/i.test(name)) continue;

        let rawBytes = compData;
        if (compression === 8 && typeof DecompressionStream !== 'undefined') {
          const ds = new DecompressionStream('deflate-raw');
          const writer = ds.writable.getWriter();
          writer.write(compData);
          writer.close();
          rawBytes = new Uint8Array(await new Response(ds.readable).arrayBuffer());
        }
        results.push({ name, blob: new Blob([rawBytes], { type: 'image/jpeg' }) });
      }
      return results;
    }

    function ingestImageBlob(filename, blob) {
      return new Promise((resolve) => {
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const lower = filename.toLowerCase();
          if (lower.includes('skyline') || lower.includes('abu_dhabi')) {
            const tex = new THREE.Texture(img);
            tex.needsUpdate = true;
            state.textures.skyline = tex;
          } else if (lower.includes('mangrove_forest')) {
            const c = stripWhiteToAlpha(img, 232);
            const tex = new THREE.CanvasTexture(c);
            if (!state.textures.envHealthy) state.textures.envHealthy = tex;
            else state.textures.envWithered = tex;
          } else if (lower.includes('walking')) {
            // Slice 3-frame walk sheet
            const fw = Math.floor(img.width / 3);
            state.walkFrames = [0, 1, 2].map((idx) => {
              const sub = document.createElement('canvas');
              sub.width = fw;
              sub.height = img.height;
              sub.getContext('2d').drawImage(img, idx * fw, 0, fw, img.height, 0, 0, fw, img.height);
              return new THREE.CanvasTexture(stripWhiteToAlpha(sub, 238));
            });
          } else {
            const cleanCanvas = stripWhiteToAlpha(img, 238);
            const tex = new THREE.CanvasTexture(cleanCanvas);
            if (lower.includes('kayak')) state.textures.kayak = tex;
            else if (lower.includes('idle')) state.textures.idle = tex;
            else if (lower.includes('search')) state.textures.search = tex;
            else if (lower.includes('fix')) state.textures.fix = tex;
            else if (lower.includes('celebrat')) state.textures.celebrate = tex;
            else if (lower.includes('turtle')) {
              if (!state.textures.turtleFree) state.textures.turtleFree = tex;
              else state.textures.turtleTrapped = tex;
            } else if (lower.includes('station') || lower.includes('purification')) {
              if (!state.textures.stationRepaired) state.textures.stationRepaired = tex;
              else state.textures.stationBroken = tex;
            } else if (lower.includes('flamingo')) state.textures.flamingo = tex;
            else if (lower.includes('fish')) state.textures.fish = tex;
            else if (lower.includes('ray')) state.textures.ray = tex;
          }
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = url;
      });
    }

    function stripWhiteToAlpha(source, threshold) {
      const c = document.createElement('canvas');
      c.width = source.width;
      c.height = source.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(source, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] >= threshold && d[i + 1] >= threshold && d[i + 2] >= threshold) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      return c;
    }

    function applyLoadedTextures() {
      if (state.textures.skyline) {
        skylinePlane.material.map = state.textures.skyline;
        skylinePlane.material.opacity = 1;
        skylinePlane.material.needsUpdate = true;
        landmarks3D.visible = false;
      }
      if (state.textures.envHealthy) {
        envHealthyPlane.material.map = state.textures.envHealthy;
        envHealthyPlane.material.opacity = 0.25;
        envHealthyPlane.material.needsUpdate = true;
      }
      if (state.textures.envWithered) {
        envWitheredPlane.material.map = state.textures.envWithered;
        envWitheredPlane.material.opacity = 0.85;
        envWitheredPlane.material.needsUpdate = true;
      }
      if (state.textures.kayak || state.textures.idle) {
        kayakMesh.visible = false;
        walkerMesh.visible = false;
        playerSpriteMat.opacity = 1;
      }
      if (state.textures.stationBroken || state.textures.stationRepaired) {
        stationBox.visible = false;
        solarPanel.visible = false;
        stationSprite.material.map = state.textures.stationBroken || state.textures.stationRepaired;
        stationSprite.material.opacity = 1;
        stationSprite.material.needsUpdate = true;
      }
      if (state.textures.turtleTrapped || state.textures.turtleFree) {
        turtleShell.visible = false;
        turtleSprite.material.map = state.textures.turtleTrapped || state.textures.turtleFree;
        turtleSprite.material.opacity = 1;
        turtleSprite.material.needsUpdate = true;
      }
      if (state.textures.flamingo) {
        wildlife.flamingos.forEach((fg) => {
          fg.children.forEach((ch) => (ch.visible = false));
          const sp = new THREE.Mesh(
            new THREE.PlaneGeometry(2.2, 2.6),
            new THREE.MeshBasicMaterial({ map: state.textures.flamingo, transparent: true, alphaTest: 0.15, side: THREE.DoubleSide })
          );
          sp.position.y = 1.2;
          fg.add(sp);
        });
      }
    }

    // 8. Main Animation & Physics Loop
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smoothly interpolate visual ecosystem restoration (0 -> 100)
      state.visualHealth += (state.health - state.visualHealth) * dt * 2.5;
      const hRatio = state.visualHealth / 100;

      scene.background.lerpColors(pollutedSky, healthySky, hRatio);
      scene.fog.color.copy(scene.background);
      scene.fog.density = 0.013 - hRatio * 0.0085;
      waterMat.color.lerpColors(pollutedWaterColor, healthyWaterColor, hRatio);
      foliageMeshes.forEach((m) => m.color.lerpColors(pollutedLeafColor, healthyLeafColor, hRatio));

      if (state.textures.envHealthy) {
        envHealthyPlane.material.opacity = 0.2 + hRatio * 0.8;
      }
      if (state.textures.envWithered) {
        envWitheredPlane.material.opacity = Math.max(0, (1 - hRatio) * 0.85);
      }

      // Animate 3D Water Waves
      const posAttr = waterGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        posAttr.setY(i, Math.sin(vx * 0.25 + elapsed * 2.0) * 0.07 + Math.cos(vz * 0.3 + elapsed * 1.6) * 0.06);
      }
      posAttr.needsUpdate = true;

      // Player Movement in 2 Horizontal Dimensions (X = Left/Right, Z = Depth Forward/Backward)
      if (!state.modalOpen) {
        let ax = 0;
        let az = 0;
        if (state.keys.KeyA || state.keys.ArrowLeft) ax -= 1;
        if (state.keys.KeyD || state.keys.ArrowRight) ax += 1;
        if (state.keys.KeyW || state.keys.ArrowUp) az -= 1;
        if (state.keys.KeyS || state.keys.ArrowDown) az += 1;

        if (ax !== 0 || az !== 0) {
          const len = Math.hypot(ax, az);
          ax /= len;
          az /= len;
          if (ax !== 0) state.facing = ax > 0 ? 1 : -1;
        }

        const speed = state.onLand ? 7.5 : 10.5;
        state.vx += (ax * speed - state.vx) * dt * 8;
        state.vz += (az * speed - state.vz) * dt * 8;

        state.px = THREE.MathUtils.clamp(state.px + state.vx * dt, -46, 46);
        state.pz = THREE.MathUtils.clamp(state.pz + state.vz * dt, -13, 15);
      }

      // Check if player is on one of the 4 Mangrove Islands (Walking Mode vs Kayak Mode)
      let onAnyIsland = false;
      for (const isl of islands) {
        const norm = Math.pow((state.px - isl.x) / isl.rx, 2) + Math.pow((state.pz - isl.z) / isl.rz, 2);
        if (norm <= 1.0) {
          onAnyIsland = true;
          break;
        }
      }
      state.onLand = onAnyIsland;
      document.getElementById('mode-val').textContent = state.onLand ? 'Walking (Land)' : 'Kayak (Water)';

      // Update Player Position & Sprite/Mesh State
      const moveSpeed = Math.hypot(state.vx, state.vz);
      const targetY = state.onLand ? 0.5 : 0.14 + Math.sin(elapsed * 3.2) * 0.05;
      playerGroup.position.set(state.px, targetY, state.pz);

      if (state.actionTimer > 0) {
        state.actionTimer -= dt;
      } else {
        state.actionState = moveSpeed > 0.6 ? 'walk' : 'idle';
      }

      // Handle Continuous Search Hold (Key E)
      const nearNode = getNearestNode();
      const promptEl = document.getElementById('interact-prompt');
      const searchWrap = document.getElementById('search-bar-wrap');
      const searchFill = document.getElementById('search-bar-fill');

      if (nearNode && !state.modalOpen) {
        promptEl.classList.remove('hidden');
        document.getElementById('interact-label').textContent = nearNode.label;
        nearNode.beacon.scale.setScalar(1 + Math.sin(elapsed * 6) * 0.15);

        if (nearNode.type === 'search') {
          searchWrap.classList.remove('hidden');
          if (state.keys.KeyE || state.keys.Space) {
            state.actionState = 'search';
            state.searchProgress += dt * 0.95;
            searchFill.style.width = `${Math.min(100, state.searchProgress * 100)}%`;
            if (state.searchProgress >= 1) {
              state.searchProgress = 0;
              completeSearchNode(nearNode);
            }
          } else {
            searchFill.style.width = '0%';
          }
        } else {
          searchWrap.classList.add('hidden');
        }
      } else {
        promptEl.classList.add('hidden');
        state.searchProgress = 0;
      }

      // Switch Procedural or Google Flow Sprite Appearance
      if (playerSpriteMat.opacity > 0) {
        playerSprite.scale.x = state.facing * 3.8;
        let activeTex = state.textures.kayak || state.textures.idle;
        if (state.onLand) {
          if (state.actionState === 'search' && state.textures.search) activeTex = state.textures.search;
          else if (state.actionState === 'celebrate' && state.textures.celebrate) activeTex = state.textures.celebrate;
          else if (state.actionState === 'walk' && state.walkFrames.length) {
            const frameIdx = Math.floor(elapsed * 8) % state.walkFrames.length;
            activeTex = state.walkFrames[frameIdx];
          } else if (state.textures.idle) {
            activeTex = state.textures.idle;
          }
        }
        if (activeTex && playerSpriteMat.map !== activeTex) {
          playerSpriteMat.map = activeTex;
          playerSpriteMat.needsUpdate = true;
        }
      } else {
        kayakMesh.visible = !state.onLand;
        walkerMesh.visible = state.onLand;
        playerGroup.rotation.y = state.facing === 1 ? 0 : Math.PI;
        if (state.onLand && moveSpeed > 0.6) {
          legL.rotation.z = Math.sin(elapsed * 12) * 0.55;
          legR.rotation.z = -Math.sin(elapsed * 12) * 0.55;
        } else {
          legL.rotation.z = 0;
          legR.rotation.z = 0;
        }
      }

      // Animate Wildlife (Fish, Turtle, Flamingos, Eagle Ray)
      wildlife.fish.forEach((f) => {
        if (!f.mesh.visible) return;
        f.mesh.position.x += f.speed * dt;
        if (f.mesh.position.x > 44) f.mesh.position.x = -44;
        f.mesh.position.y = -0.3 + Math.sin(elapsed * 4 + f.phase) * 0.08;
      });

      if (state.missionsDone >= 2) {
        turtleGroup.position.x = -2 + Math.sin(elapsed * 0.6) * 6;
        turtleGroup.position.z = 8.5 + Math.cos(elapsed * 0.6) * 2.5;
      }

      if (wildlife.ray && wildlife.ray.visible) {
        wildlife.ray.position.x = Math.sin(elapsed * 0.4) * 24;
      }

      // Smooth 3D Follow Camera with Depth Parallax
      const targetCamX = state.px * 0.85;
      const targetCamY = 10.5 + (state.pz + 13) * 0.14;
      const targetCamZ = state.pz + 20.5;
      camera.position.x += (targetCamX - camera.position.x) * dt * 4.5;
      camera.position.y += (targetCamY - camera.position.y) * dt * 4.5;
      camera.position.z += (targetCamZ - camera.position.z) * dt * 4.5;
      camera.lookAt(state.px * 0.88, 2.2, state.pz - 6);

      renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
  }
})();