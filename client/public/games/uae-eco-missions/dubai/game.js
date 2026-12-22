/**
 * Energy Smart Check: Dubai — Live Grid Shift
 * High-tension 2D Architectural Cutaway Arcade Mission (No Report Forms / Quizzes)
 */
(() => {
  'use strict';

  // =========================================================================
  // 1. CALIBRATED BUILDING GEOMETRY (normalized 0..1 of buildingWaste 1600x917)
  // =========================================================================
  // Measured directly from buildingWaste.webp:
  // - Interior floor-to-ceiling height: 0.232 of building height
  // - Standard doorway frame height:    0.154 of building height
  // - Auditor standing height:          0.126 of building height
  //   -> 54.3% of interior ceiling height (target 52%-56%)
  //   -> 81.8% of doorway frame height    (target 80%-86%, head below lintel)
  const SCALE_RATIOS = {
    interiorFloorH: 0.232,
    doorwayH: 0.154,
    auditorH: 0.126,
    pedestrianToAuditor: 1.05, // 100%-108% of auditor height (closer foreground)
    carEvLengthToPed: 2.65,    // 2.5x-2.8x ped height (roof height = 83.3% ped)
    carTaxiLengthToPed: 2.50,  // 2.5x-2.8x ped height (roof height = 88.0% ped)
  };

  const FLOORS = [
    { id: 0, name: '1F · Lobby', y: 0.948, minX: 0.058, maxX: 0.858, stairX: 0.835 },
    { id: 1, name: '2F · Office', y: 0.690, minX: 0.058, maxX: 0.858, stairX: 0.835 },
    { id: 2, name: '3F · Studio', y: 0.430, minX: 0.058, maxX: 0.858, stairX: 0.835 },
  ];

  // Exact zig-zag stair flights matching the painted right-side stairwell
  const STAIR_FLIGHTS = {
    '0-1': [
      { x: 0.835, y: 0.948 },
      { x: 0.942, y: 0.836 },
      { x: 0.835, y: 0.690 },
    ],
    '1-2': [
      { x: 0.835, y: 0.690 },
      { x: 0.942, y: 0.578 },
      { x: 0.835, y: 0.430 },
    ],
  };

  // Proximity-triggered translucent teal sliding glass doors
  const SLIDING_DOORS = [
    { id: 'lobby_entry', floor: 0, x: 0.464, y: 0.784, w: 0.074, h: 0.134, open: 0, triggerDist: 0.095 },
    { id: 'conf_entry',  floor: 1, x: 0.284, y: 0.468, w: 0.064, h: 0.222, open: 0, triggerDist: 0.095 },
    { id: 'stair_f1',    floor: 1, x: 0.766, y: 0.520, w: 0.028, h: 0.155, open: 0, triggerDist: 0.075 },
    { id: 'server_door', floor: 2, x: 0.657, y: 0.252, w: 0.065, h: 0.180, open: 0, triggerDist: 0.095 },
  ];

  // 6 Physical Faults + 1 Sensor Chip Pickup + 2 Safety-Critical Decoys
  function createNodes() {
    return [
      {
        id: 'fault_ac',
        kind: 'fault',
        floor: 1,
        x: 0.302,
        markerX: 0.295,
        markerY: 0.555,
        faceDir: 1,
        label: '2F Conference AC',
        scanTag: '18°C Overcool',
        pose: 'adjustWall',
        radius: 0.072,
        hidden: false,
        revealed: true,
        needleSpeed: 1.18,
        zoneWidth: 0.26,
        resolved: false,
        relapsed: false,
        relapseLocked: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'fault_blinds',
        kind: 'fault',
        floor: 1,
        x: 0.118,
        markerX: 0.115,
        markerY: 0.560,
        faceDir: -1,
        label: '2F Blinds Glare',
        scanTag: 'Hidden Solar Heat',
        pose: 'adjustWall',
        radius: 0.072,
        hidden: true, // Requires Scan Lens (F) to reveal
        revealed: false,
        needleSpeed: 1.32,
        zoneWidth: 0.22,
        resolved: false,
        relapsed: false,
        relapseLocked: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'fault_lights',
        kind: 'fault',
        floor: 1,
        x: 0.558,
        markerX: 0.560,
        markerY: 0.505,
        faceDir: 1,
        label: '2F Corridor LEDs',
        scanTag: 'Daylight Conflict',
        pose: 'peekRoom',
        radius: 0.082,
        hidden: false,
        revealed: true,
        needleSpeed: 1.36,
        zoneWidth: 0.22,
        resolved: false,
        relapsed: false,
        relapseLocked: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'fault_monitors',
        kind: 'fault',
        floor: 2,
        x: 0.365,
        markerX: 0.365,
        markerY: 0.335,
        faceDir: 1,
        label: '3F Studio Screens',
        scanTag: 'Idle Screensavers',
        pose: 'scanTablet',
        radius: 0.072,
        hidden: false,
        revealed: true,
        needleSpeed: 1.65,
        zoneWidth: 0.18,
        resolved: false,
        relapsed: false,
        relapseLocked: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'fault_strip',
        kind: 'fault',
        floor: 2,
        x: 0.485,
        markerX: 0.495,
        markerY: 0.405,
        faceDir: 1,
        label: '3F Standby Strip',
        scanTag: 'Hidden Phantom Load',
        pose: 'crouchCheck',
        radius: 0.068,
        hidden: true, // Requires Scan Lens (F) to reveal
        revealed: false,
        needleSpeed: 1.56,
        zoneWidth: 0.15,
        resolved: false,
        relapsed: false,
        relapseLocked: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'pickup_chip',
        kind: 'pickup',
        floor: 0,
        x: 0.345,
        markerX: 0.345,
        markerY: 0.875,
        faceDir: -1,
        label: 'Smart Sensor Chip',
        scanTag: 'Sync Keycard',
        radius: 0.068,
        collected: false,
      },
      {
        id: 'fault_sync',
        kind: 'sync',
        floor: 0,
        x: 0.642,
        markerX: 0.642,
        markerY: 0.815,
        faceDir: 1,
        label: '1F Master Sync',
        scanTag: 'Final Grid Lock',
        pose: 'turn2',
        radius: 0.075,
        needleSpeed: 1.62,
        zoneWidth: 0.16,
        resolved: false,
        lockoutTimer: 0,
        consecutiveMisses: 0,
      },
      {
        id: 'decoy_exit',
        kind: 'decoy',
        floor: 0,
        x: 0.130,
        markerX: 0.128,
        markerY: 0.765,
        faceDir: -1,
        label: '1F Emergency Exit',
        scanTag: '24/7 Protected',
        alertMessage: 'Safety-critical exit light — must stay ON 24/7 (-1 Shield).',
        radius: 0.072,
        cooldown: 0,
      },
      {
        id: 'decoy_server',
        kind: 'decoy',
        floor: 2,
        x: 0.678,
        markerX: 0.688,
        markerY: 0.315,
        faceDir: 1,
        label: '3F Server Room',
        scanTag: 'Critical IT / Fire',
        alertMessage: 'Essential fire & automation servers — do not shut down (-1 Shield).',
        radius: 0.078,
        cooldown: 0,
      },
    ];
  }

  // =========================================================================
  // 2. ENGINE STATE & ASSETS
  // =========================================================================
  const SHIFT_DURATION = 240; // 4:00 countdown
  const MAX_STRIKES = 3;

  const canvas = document.getElementById('scene-canvas');
  const ctx = canvas.getContext('2d');
  const mapIcons = {
    chip: new Path2D(document.querySelector('#icon-sensor-chip path').getAttribute('d')),
    protected: new Path2D(document.querySelector('#icon-protected path').getAttribute('d')),
  };
  const touchScan = document.querySelector('.pad-scan');
  const primaryPointerIsCoarse = window.matchMedia('(pointer: coarse)');
  const interactPrompt = () => primaryPointerIsCoarse.matches ? 'Tap E' : '[E]';

  function drawMapIcon(icon, x, y, size, color) {
    ctx.save();
    ctx.translate(x - size / 2, y - size / 2);
    ctx.scale(size / 24, size / 24);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(icon);
    ctx.restore();
  }

  const imgs = {};
  const keys = {};
  const touchCtrl = { left: false, right: false, up: false, down: false };
  let interactLatched = false; // Must release E/Space before re-triggering

  let nodes = createNodes();
  const vehicles = [];
  const pedestrians = [];
  const bursts = []; // Crisp hit/miss visual particle rings
  const activeToasts = new Map(); // key -> { el, timerId }

  const state = {
    phase: 'loading', // 'loading' | 'title' | 'playing' | 'help' | 'ended'
    time: 0,
    timeLeft: SHIFT_DURATION,
    gridLoad: 28,
    peakGridLoad: 28,
    strikesUsed: 0,
    chipCollected: false,
    relapseTriggered: false,
    relapseNodeId: null,
    // Scan lens & battery
    scanLens: false,
    scanBattery: 100, // 0..100
    scanCooldown: 0,  // >0 when depleted
    // Visual cutaway blend (0..100)
    targetVisualEff: 0,
    visualEfficiency: 0,
    // Active precision calibration bar
    calibration: null, // { node, needle: 0..1, dir: 1|-1, zoneStart, zoneEnd }
    layout: null,
  };

  const player = {
    floor: 0,
    x: 0.495,
    y: FLOORS[0].y,
    facing: 1,
    vx: 0,
    running: false,
    onStairs: false,
    stairWaypoints: [],
    stairIndex: 0,
    stairTargetFloor: 0,
    stairDir: 1,
    animTime: 0,
    poseOverride: null, // { name, timer, lockFacing }
    idleStopTimer: 0,
    turnFrame: null,
  };

  // =========================================================================
  // 3. DOM REFERENCES
  // =========================================================================
  const dom = {
    loadingScreen: document.getElementById('loading-screen'),
    loadingFill: document.getElementById('loading-fill'),
    titleScreen: document.getElementById('title-screen'),
    btnStart: document.getElementById('btn-start-mission'),
    hud: document.getElementById('hud'),
    alarmFlash: document.getElementById('alarm-flash'),
    timerBox: document.getElementById('timer-box'),
    timerVal: document.getElementById('hud-timer-val'),
    loadBox: document.getElementById('load-box'),
    loadVal: document.getElementById('hud-load-val'),
    loadFill: document.getElementById('hud-load-fill'),
    shieldsRow: document.getElementById('hud-shields'),
    faultsVal: document.getElementById('hud-faults-val'),
    chipBox: document.getElementById('hud-chip-box'),
    chipVal: document.getElementById('hud-chip-val'),
    btnScanLens: document.getElementById('btn-scan-lens'),
    battFill: document.getElementById('hud-batt-fill'),
    btnHelp: document.getElementById('btn-help'),
    objTag: document.getElementById('obj-tag'),
    objText: document.getElementById('objective-text'),
    toastStack: document.getElementById('toast-stack'),
    faultStrip: document.getElementById('fault-strip'),
    // End Summary Modal
    summaryModal: document.getElementById('summary-modal'),
    summaryBadge: document.getElementById('summary-badge'),
    summaryTitle: document.getElementById('summary-title'),
    summaryStars: document.getElementById('summary-stars'),
    statTime: document.getElementById('stat-time'),
    statPeakLoad: document.getElementById('stat-peak-load'),
    statStrikes: document.getElementById('stat-strikes'),
    statFaults: document.getElementById('stat-faults'),
    btnPlayAgain: document.getElementById('btn-play-again'),
  };

  // =========================================================================
  // 4. ASSET LOADING
  // =========================================================================
  function loadAllAssets() {
    const bundle = window.DUBAI_ASSETS || {};
    const keysToLoad = Object.keys(bundle);
    if (!keysToLoad.length) {
      return Promise.reject(new Error('DUBAI_ASSETS bundle not found.'));
    }

    let loaded = 0;
    return Promise.all(
      keysToLoad.map(
        (key) =>
          new Promise((resolve) => {
            const im = new Image();
            im.onload = () => {
              imgs[key] = im;
              loaded++;
              dom.loadingFill.style.width = `${Math.round((loaded / keysToLoad.length) * 100)}%`;
              resolve();
            };
            im.onerror = () => {
              const fb = new Image();
              fb.onload = () => {
                imgs[key] = fb;
                loaded++;
                dom.loadingFill.style.width = `${Math.round((loaded / keysToLoad.length) * 100)}%`;
                resolve();
              };
              fb.onerror = () => {
                loaded++;
                resolve();
              };
              fb.src = `assets/${key}.webp`;
            };
            im.src = bundle[key];
          })
      )
    );
  }

  // =========================================================================
  // 5. AMBIENT CITY LIFE (Proportional to Foreground Sidewalk & Road)
  // =========================================================================
  function initCityLife() {
    vehicles.length = 0;
    vehicles.push(
      { sprite: 'carEv', lane: 0, x: 0.14, dir: 1, speed: 0.086, bobOffset: 0.0 },
      { sprite: 'carTaxi', lane: 0, x: 0.68, dir: 1, speed: 0.076, bobOffset: 1.8 },
      { sprite: 'carTaxi', lane: 1, x: 0.84, dir: -1, speed: 0.094, bobOffset: 3.1 },
      { sprite: 'carEv', lane: 1, x: 0.34, dir: -1, speed: 0.104, bobOffset: 4.5 }
    );

    pedestrians.length = 0;
    pedestrians.push(
      { prefix: 'pedKandura', x: 0.18, dir: 1, speed: 0.026, animOffset: 0.0, scale: 1.02 },
      { prefix: 'pedWoman',   x: 0.78, dir: -1, speed: 0.030, animOffset: 1.3, scale: 0.98 },
      { prefix: 'pedSuit',    x: 0.46, dir: 1, speed: 0.032, animOffset: 2.7, scale: 1.01 }
    );
  }

  // =========================================================================
  // 6. RESPONSIVE LAYOUT & ARCHITECTURAL SCALING
  // =========================================================================
  function computeLayout() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bImg = imgs.buildingWaste;
    const bAspect = bImg ? bImg.width / bImg.height : 1600 / 917;

    const topSafe = Math.max(92, h * 0.12);
    const streetReserve = Math.max(82, Math.min(144, h * 0.165));
    const availH = Math.max(250, h - topSafe - streetReserve * 0.72);
    const availW = w * 0.86;

    let bw = availW;
    let bh = bw / bAspect;
    if (bh > availH) {
      bh = availH;
      bw = bh * bAspect;
    }

    const bx = (w - bw) * 0.5;
    const by = h - streetReserve * 0.68 - bh;

    const stImg = imgs.street;
    const stAspect = stImg ? stImg.width / stImg.height : 1600 / 504;
    const streetW = Math.max(w, bw * 1.24);
    const streetH = Math.min(h * 0.36, streetW / stAspect);
    const streetX = (w - streetW) * 0.5;
    const streetY = h - streetH + streetH * 0.04;

    const sidewalkY = streetY + streetH * 0.72;
    const laneFarY = streetY + streetH * 0.84;
    const laneNearY = streetY + streetH * 0.935;

    // Single consistent architectural scale calibrated to building cutaway
    const charH = bh * SCALE_RATIOS.auditorH;
    const pedH = charH * SCALE_RATIOS.pedestrianToAuditor;

    state.layout = {
      w,
      h,
      bx,
      by,
      bw,
      bh,
      streetX,
      streetY,
      streetW,
      streetH,
      sidewalkY,
      laneFarY,
      laneNearY,
      charH,
      pedH,
    };
  }

  function worldToScreen(nx, ny) {
    const L = state.layout;
    return {
      x: L.bx + nx * L.bw,
      y: L.by + ny * L.bh,
    };
  }

  // =========================================================================
  // 7. DEDUPLICATED TOAST MANAGER (Keyed, Max 2, Auto-Dismiss)
  // =========================================================================
  function showToast(key, title, body, variant = 'info', durationMs = 2900) {
    const existing = activeToasts.get(key);
    if (existing) {
      // Update & pulse in place — NEVER create a duplicate card
      clearTimeout(existing.timerId);
      existing.el.className = `toast ${variant}`;
      existing.el.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div class="toast-body">${escapeHtml(body)}</div>`;
      void existing.el.offsetWidth;
      existing.el.classList.add('pulse');
      existing.timerId = setTimeout(() => dismissToast(key), durationMs);
      return;
    }

    // Strict max 2 simultaneous visible toasts
    while (activeToasts.size >= 2) {
      const oldestKey = activeToasts.keys().next().value;
      dismissToast(oldestKey);
    }

    const el = document.createElement('div');
    el.className = `toast ${variant}`;
    el.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div class="toast-body">${escapeHtml(body)}</div>`;
    dom.toastStack.appendChild(el);

    const timerId = setTimeout(() => dismissToast(key), durationMs);
    activeToasts.set(key, { el, timerId });
  }

  function dismissToast(key) {
    const item = activeToasts.get(key);
    if (!item) return;
    clearTimeout(item.timerId);
    activeToasts.delete(key);
    item.el.style.opacity = '0';
    item.el.style.transform = 'translateX(14px)';
    item.el.style.transition = 'opacity 0.2s, transform 0.2s';
    setTimeout(() => item.el.remove(), 210);
  }

  function clearAllToasts() {
    for (const key of Array.from(activeToasts.keys())) {
      dismissToast(key);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function triggerAlarmFlash() {
    dom.alarmFlash.classList.add('active');
    setTimeout(() => dom.alarmFlash.classList.remove('active'), 240);
  }

  function spawnBurst(nx, ny, color) {
    bursts.push({ nx, ny, color, age: 0, maxAge: 0.48 });
  }

  function setPoseOverride(name, durationSec, lockFacing = null) {
    player.poseOverride = { name, timer: durationSec, lockFacing };
  }

  // =========================================================================
  // 8. MISSION RESET & START
  // =========================================================================
  function resetMissionState() {
    nodes = createNodes();
    bursts.length = 0;
    clearAllToasts();

    state.timeLeft = SHIFT_DURATION;
    state.gridLoad = 28;
    state.peakGridLoad = 28;
    state.strikesUsed = 0;
    state.chipCollected = false;
    state.relapseTriggered = false;
    state.relapseNodeId = null;
    state.scanLens = false;
    state.scanBattery = 100;
    state.scanCooldown = 0;
    state.targetVisualEff = 0;
    state.visualEfficiency = 0;
    state.calibration = null;

    player.floor = 0;
    player.x = 0.495;
    player.y = FLOORS[0].y;
    player.facing = 1;
    player.vx = 0;
    player.running = false;
    player.onStairs = false;
    player.poseOverride = null;
    player.idleStopTimer = 0;
    player.turnFrame = null;

    interactLatched = false;
    dom.btnScanLens.classList.remove('active', 'cooldown');
    dom.summaryModal.classList.add('hidden');
    updateHud();
  }

  function clearInput() {
    Object.keys(keys).forEach(k => { keys[k] = false; });
    Object.keys(touchCtrl).forEach(k => { touchCtrl[k] = false; });
    document.querySelectorAll('.pad-btn.pressed').forEach(btn => btn.classList.remove('pressed'));
    interactLatched = false;
  }

  function resumeShift() {
    clearInput();
    dom.btnStart.textContent = 'Start Shift';
    dom.titleScreen.classList.add('hidden');
    state.phase = 'playing';
    canvas.focus();
  }

  function startShift() {
    clearInput();
    resetMissionState();
    state.phase = 'playing';
    dom.titleScreen.classList.add('hidden');
    dom.hud.classList.remove('hidden');
    canvas.focus();
    updateHud();
  }

  function endShift(won, reasonBadge) {
    if (state.phase === 'ended') return;
    state.phase = 'ended';
    state.calibration = null;
    state.scanLens = false;
    dom.btnScanLens.classList.remove('active');

    if (won) {
      state.targetVisualEff = 100;
      setPoseOverride('celebrate', 5.0, 1);
    }

    // Calculate 1-3 star rating on victory (0 stars on failure)
    let stars = 0;
    if (won) {
      stars = 1;
      if (state.strikesUsed <= 1 && state.timeLeft >= 25) stars = 2;
      if (state.strikesUsed === 0 && state.timeLeft >= 45 && state.peakGridLoad < 80) stars = 3;
    }

    dom.summaryBadge.textContent = reasonBadge;
    dom.summaryBadge.classList.toggle('fail', !won);
    dom.summaryTitle.textContent = won ? 'Mission Complete' : 'Audit Failed';

    dom.summaryStars.querySelectorAll('.star').forEach((el, idx) => {
      el.classList.toggle('lit', idx < stars);
    });

    dom.statTime.textContent = formatTime(state.timeLeft);
    dom.statPeakLoad.textContent = `${Math.round(state.peakGridLoad)}%`;
    dom.statStrikes.textContent = `${state.strikesUsed} / ${MAX_STRIKES}`;
    dom.statFaults.textContent = `${getResolvedTotalCount()} / 6`;

    // Slight delay on victory so player enjoys the celebrate pose + smart cross-fade
    setTimeout(() => {
      if (state.phase === 'ended') {
        dom.summaryModal.classList.remove('hidden');
      }
    }, won ? 900 : 350);
  }

  // =========================================================================
  // 9. NODE HELPERS & PRECISION CALIBRATION INTERACTION
  // =========================================================================
  function getResolvedRoomFaultCount() {
    return nodes.filter((n) => n.kind === 'fault' && n.resolved).length;
  }

  function getResolvedTotalCount() {
    return nodes.filter((n) => (n.kind === 'fault' || n.kind === 'sync') && n.resolved).length;
  }

  function isSyncUnlocked() {
    return getResolvedRoomFaultCount() === 5 && state.chipCollected;
  }

  function isNodeRevealed(n) {
    if (n.kind !== 'fault') return true;
    if (!n.hidden) return true;
    return n.revealed || n.resolved;
  }

  function isNodeInteractable(n) {
    if (n.kind === 'fault') {
      // Hard-lock resolved faults completely
      if (n.resolved) return false;
      if (!isNodeRevealed(n)) return false;
      return true;
    }
    if (n.kind === 'pickup') {
      return !n.collected;
    }
    if (n.kind === 'sync') {
      if (n.resolved) return false;
      return isSyncUnlocked();
    }
    if (n.kind === 'decoy') {
      return true;
    }
    return false;
  }

  function getNearestNode(filter = isNodeInteractable) {
    if (player.onStairs) return null;
    let best = null;
    let bestDist = Infinity;
    for (const n of nodes) {
      if (n.floor !== player.floor) continue;
      if (!filter(n)) continue;
      const d = Math.abs(player.x - n.x);
      if (d <= n.radius && d < bestDist) {
        best = n;
        bestDist = d;
      }
    }
    return best;
  }

  function applyStrike(toastKey, title, body) {
    state.strikesUsed = Math.min(MAX_STRIKES, state.strikesUsed + 1);
    triggerAlarmFlash();
    showToast(toastKey, title, body, 'critical', 3000);
    updateHud();
    if (state.strikesUsed >= MAX_STRIKES) {
      endShift(false, '3 SAFETY STRIKES');
    }
  }

  function updateVisualTarget() {
    const resolved = getResolvedTotalCount();
    // 5 room faults advance 0 -> 82%; Final 1F Master Sync brings it to 100%
    const roomDone = getResolvedRoomFaultCount();
    const syncDone = nodes.find((n) => n.id === 'fault_sync')?.resolved ? 1 : 0;
    state.targetVisualEff = syncDone ? 100 : Math.round((roomDone / 5) * 82);
    if (resolved === 6) state.targetVisualEff = 100;
  }

  function maybeTriggerRelapse() {
    if (state.relapseTriggered) return;
    if (getResolvedRoomFaultCount() < 3) return;

    // Pick first resolved candidate from 2F AC or 2F Corridor LEDs
    const candidate = nodes.find(
      (n) => (n.id === 'fault_ac' || n.id === 'fault_lights') && n.resolved && !n.relapseLocked
    );
    if (!candidate) return;

    state.relapseTriggered = true;
    state.relapseNodeId = candidate.id;
    candidate.resolved = false;
    candidate.relapsed = true;
    candidate.consecutiveMisses = 0;
    state.gridLoad = Math.min(96, state.gridLoad + 10);
    updateVisualTarget();
    spawnBurst(candidate.markerX, candidate.markerY, '#df8630');
    updateHud();
  }

  function handleInteractPress() {
    if (state.phase !== 'playing') return;

    // 1. If precision calibration bar is currently open, lock the needle!
    if (state.calibration) {
      resolveCalibrationAttempt();
      return;
    }

    // 2. Otherwise check nearest interactable node (resolved faults are already excluded!)
    const node = getNearestNode();
    if (!node) {
      if (player.onStairs) {
        showToast('interact_hint', 'Finish the stairs first', 'Reach the next floor before interacting.', 'info', 2000);
      } else if (getNearestNode(n => n.kind === 'sync' && !n.resolved)) {
        showToast('interact_hint', 'Master Sync is locked', 'Fix all five room faults and collect the Sensor Chip first.', 'info', 2400);
      } else if (getNearestNode(n => n.kind === 'fault' && n.hidden && !isNodeRevealed(n))) {
        const scan = primaryPointerIsCoarse.matches ? 'Tap Scan' : 'Press F';
        showToast('interact_hint', 'Scan first', `${scan} to reveal hidden faults.`, 'info', 2200);
      } else {
        showToast('interact_hint', 'Nothing in reach', 'Move closer to a fault or the Sensor Chip on this floor.', 'info', 2000);
      }
      return;
    }
    dismissToast('interact_hint');

    if (node.kind === 'pickup') {
      node.collected = true;
      state.chipCollected = true;
      player.facing = node.faceDir;
      setPoseOverride('scanTablet', 0.65, node.faceDir);
      spawnBurst(node.markerX, node.markerY, '#c9a354');
      showToast('chip_pickup', 'Sensor Chip Acquired', 'Bring it to the 1F Lobby Dashboard once all 5 room faults are fixed.', 'info', 2800);
      updateHud();
      return;
    }

    if (node.kind === 'decoy') {
      if (node.cooldown > 0) return; // Per-node cooldown prevents spam bursts
      node.cooldown = 1.5;
      player.facing = node.faceDir;
      setPoseOverride('alertStop', 1.4, node.faceDir);
      spawnBurst(node.markerX, node.markerY, '#d45d4c');
      applyStrike(`decoy_${node.id}`, `Protected: ${node.label}`, node.alertMessage);
      return;
    }

    if (node.kind === 'fault' || node.kind === 'sync') {
      if (node.lockoutTimer > 0) {
        showToast('interact_hint', 'Resetting calibration', 'Try again when the marker is no longer red.', 'info', 1600);
        return;
      }
      player.facing = node.faceDir;
      // Preserve each fault's needle speed, but give at least 220ms per pass.
      const halfZone = Math.max(node.zoneWidth, node.needleSpeed * 0.22) * 0.5;
      state.calibration = {
        node,
        moveCanCancel: !hasMovementIntent(),
        needle: Math.random() < 0.5 ? 0.08 : 0.92,
        dir: 1,
        zoneStart: 0.5 - halfZone,
        zoneEnd: 0.5 + halfZone,
      };
      if (state.calibration.needle > 0.5) state.calibration.dir = -1;
    }
  }

  function resolveCalibrationAttempt() {
    const cal = state.calibration;
    if (!cal) return;
    const node = cal.node;
    const hit = cal.needle >= cal.zoneStart && cal.needle <= cal.zoneEnd;
    state.calibration = null;

    if (hit) {
      node.resolved = true;
      node.consecutiveMisses = 0;
      if (node.relapsed) {
        node.relapsed = false;
        node.relapseLocked = true;
        state.relapseNodeId = null;
      }
      state.gridLoad = Math.max(8, state.gridLoad - 12);
      setPoseOverride(node.pose === 'turn2' ? 'celebrate' : node.pose, 0.75, node.faceDir);
      spawnBurst(node.markerX, node.markerY, '#4fa9a3');
      updateVisualTarget();

      if (node.kind === 'sync') {
        updateHud();
        endShift(true, 'BUILDING OPTIMIZED');
        return;
      }

      const fixes = {
        fault_ac: 'Cooling adjusted to reduce overcooling.',
        fault_blinds: 'Blinds adjusted to reduce unwanted solar heat.',
        fault_lights: 'Unneeded corridor lights switched off.',
        fault_monitors: 'Idle screens put to sleep.',
        fault_strip: 'Unneeded standby load switched off.',
      };
      showToast('repair_success', `${node.label} fixed`, fixes[node.id], 'info', 2000);
      maybeTriggerRelapse();
      updateHud();
    } else {
      // Missed outside teal target zone
      node.lockoutTimer = 1.0;
      node.consecutiveMisses += 1;
      state.gridLoad = Math.min(100, state.gridLoad + 8);
      state.peakGridLoad = Math.max(state.peakGridLoad, state.gridLoad);
      triggerAlarmFlash();
      spawnBurst(node.markerX, node.markerY, '#df8630');

      if (node.consecutiveMisses >= 2) {
        node.consecutiveMisses = 0;
        applyStrike('cal_strike', 'Calibration Fault (-1 Shield)', 'Two misses in a row tripped a circuit breaker (+8% Grid Load).');
      } else {
        const lockInstruction = primaryPointerIsCoarse.matches ? 'Tap E' : 'Press E';
        showToast('cal_miss', 'Timing Missed (+8% Load)', `${lockInstruction} in the teal zone. Another miss costs 1 Shield.`, 'warn', 2400);
      }

      if (state.gridLoad >= 100) {
        endShift(false, 'GRID OVERLOAD');
      }
      updateHud();
    }
  }

  // =========================================================================
  // 10. INPUT BINDING (Strict Repeat Rejection & Release Latch)
  // =========================================================================
  function toggleScanLens() {
    if (state.phase !== 'playing') return;
    if (state.scanLens) {
      state.scanLens = false;
      dom.btnScanLens.classList.remove('active');
      return;
    }
    if (state.scanCooldown > 0 || state.scanBattery < 8) {
      showToast('scan_cd', 'Scanner Recharging', 'Wait for Scan Lens battery to recover.', 'warn', 1800);
      return;
    }
    state.scanLens = true;
    // Mark what the player has scanned for this shift; turning off the lens
    // still saves battery and hides detailed load tags.
    for (const node of nodes) {
      if (node.kind === 'fault' && node.hidden) node.revealed = true;
    }
    dom.btnScanLens.classList.add('active');
  }

  function bindInputs() {
    window.addEventListener('keydown', (e) => {
      // Strictly reject browser key-repeat spam
      if (e.repeat) return;

      if (state.phase === 'title' || state.phase === 'help') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          if (state.phase === 'help') resumeShift();
          else startShift();
        }
        return;
      }

      if (state.phase !== 'playing') return;

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.code === 'Escape' && state.calibration) {
        state.calibration = null;
        return;
      }

      if (e.code === 'KeyF') {
        toggleScanLens();
        return;
      }

      if (e.code === 'KeyE' || e.code === 'Space') {
        if (!interactLatched) {
          interactLatched = true;
          handleInteractPress();
        }
        return;
      }

      keys[e.code] = true;
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'KeyE' || e.code === 'Space') {
        interactLatched = false;
      }
      keys[e.code] = false;
    });

    window.addEventListener('blur', clearInput);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInput();
    });

    // On-screen touch/click buttons
    document.querySelectorAll('.pad-btn').forEach((btn) => {
      const ctrl = btn.dataset.control;
      if (ctrl === 'scan') {
        btn.addEventListener('click', () => toggleScanLens());
        return;
      }
      if (ctrl === 'interact') {
        btn.addEventListener('pointerdown', (ev) => {
          ev.preventDefault();
          btn.classList.add('pressed');
          if (!interactLatched) {
            interactLatched = true;
            handleInteractPress();
          }
        });
        const rel = () => {
          interactLatched = false;
          btn.classList.remove('pressed');
        };
        btn.addEventListener('pointerup', rel);
        btn.addEventListener('pointerleave', rel);
        btn.addEventListener('pointercancel', rel);
        return;
      }
      const press = (ev) => {
        ev.preventDefault();
        touchCtrl[ctrl] = true;
        btn.classList.add('pressed');
      };
      const release = (ev) => {
        ev.preventDefault();
        touchCtrl[ctrl] = false;
        btn.classList.remove('pressed');
      };
      btn.addEventListener('pointerdown', press);
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointerleave', release);
      btn.addEventListener('pointercancel', release);
    });

    // Direct tap on active calibration bar or nearby prompt in canvas
    canvas.addEventListener('pointerdown', () => {
      if (state.phase !== 'playing') return;
      if (state.calibration) {
        resolveCalibrationAttempt();
      }
    });

    dom.btnStart.addEventListener('click', () => state.phase === 'help' ? resumeShift() : startShift());
    dom.btnPlayAgain.addEventListener('click', startShift);
    dom.btnScanLens.addEventListener('click', toggleScanLens);
    dom.btnHelp.addEventListener('click', () => {
      if (state.phase === 'playing') {
        state.phase = 'help';
        clearInput();
        dom.btnStart.textContent = 'Resume Shift';
        dom.titleScreen.classList.remove('hidden');
        dom.btnStart.focus();
      }
    });

    window.addEventListener('resize', computeLayout);
  }

  // =========================================================================
  // 11. SIMULATION UPDATE
  // =========================================================================
  function isMoveLeft() {
    return keys.KeyA || keys.ArrowLeft || touchCtrl.left;
  }
  function isMoveRight() {
    return keys.KeyD || keys.ArrowRight || touchCtrl.right;
  }
  function isMoveUp() {
    return keys.KeyW || keys.ArrowUp || touchCtrl.up;
  }
  function isMoveDown() {
    return keys.KeyS || keys.ArrowDown || touchCtrl.down;
  }

  function hasMovementIntent() {
    return isMoveLeft() || isMoveRight() || isMoveUp() || isMoveDown();
  }

  function startStairClimb(dir) {
    const targetFloor = player.floor + dir;
    if (targetFloor < 0 || targetFloor >= FLOORS.length) return;
    const key = dir > 0 ? `${player.floor}-${targetFloor}` : `${targetFloor}-${player.floor}`;
    const pts = STAIR_FLIGHTS[key];
    if (!pts) return;

    player.onStairs = true;
    player.stairDir = dir;
    player.stairTargetFloor = targetFloor;
    player.stairWaypoints = dir > 0 ? pts.slice() : pts.slice().reverse();
    player.stairIndex = 1;
    player.poseOverride = null;
    state.calibration = null;
  }

  function update(dt) {
    state.time += dt;

    // Smooth building cutaway cross-fade
    const effDiff = state.targetVisualEff - state.visualEfficiency;
    if (Math.abs(effDiff) > 0.05) {
      state.visualEfficiency += effDiff * Math.min(1, dt * 2.4);
    } else {
      state.visualEfficiency = state.targetVisualEff;
    }

    // Update ambient vehicles & pedestrians
    for (const v of vehicles) {
      v.x += v.dir * v.speed * dt;
      if (v.dir > 0 && v.x > 1.18) v.x = -0.18;
      if (v.dir < 0 && v.x < -0.18) v.x = 1.18;
    }
    for (const p of pedestrians) {
      p.x += p.dir * p.speed * dt;
      if (p.dir > 0 && p.x > 1.08) p.x = -0.08;
      if (p.dir < 0 && p.x < -0.08) p.x = 1.08;
    }

    // Update visual bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      bursts[i].age += dt;
      if (bursts[i].age >= bursts[i].maxAge) bursts.splice(i, 1);
    }

    if (state.phase !== 'playing') return;

    // 1. Shift Countdown Timer
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft <= 0) {
      updateHud();
      endShift(false, 'SHIFT EXPIRED');
      return;
    }

    // 2. Rising Grid Load Pressure (scales with unresolved room faults)
    const unresolvedRoomFaults = 5 - getResolvedRoomFaultCount();
    const loadRate = 0.07 + unresolvedRoomFaults * 0.052; // At 5 faults, 28% to overload takes ~218s.
    state.gridLoad = Math.min(100, state.gridLoad + loadRate * dt);
    state.peakGridLoad = Math.max(state.peakGridLoad, state.gridLoad);
    if (state.gridLoad >= 100) {
      updateHud();
      endShift(false, 'GRID OVERLOAD');
      return;
    }

    // 3. Rechargeable Scan Lens Battery
    if (state.scanCooldown > 0) {
      state.scanCooldown = Math.max(0, state.scanCooldown - dt);
      state.scanBattery = Math.min(100, state.scanBattery + 22 * dt);
      dom.btnScanLens.classList.toggle('cooldown', state.scanCooldown > 0);
    } else if (state.scanLens) {
      state.scanBattery = Math.max(0, state.scanBattery - 14.5 * dt); // ~6.9s full drain
      if (state.scanBattery <= 0) {
        state.scanLens = false;
        state.scanCooldown = 2.5;
        dom.btnScanLens.classList.remove('active');
        dom.btnScanLens.classList.add('cooldown');
      }
    } else {
      state.scanBattery = Math.min(100, state.scanBattery + 18 * dt);
    }

    // 4. Node cooldowns
    for (const n of nodes) {
      if (n.cooldown > 0) n.cooldown = Math.max(0, n.cooldown - dt);
      if (n.lockoutTimer > 0) n.lockoutTimer = Math.max(0, n.lockoutTimer - dt);
    }

    // 5. Precision Calibration Needle Sweep
    if (state.calibration) {
      const cal = state.calibration;
      cal.needle += cal.dir * cal.node.needleSpeed * dt;
      if (cal.needle >= 1) {
        cal.needle = 1;
        cal.dir = -1;
      } else if (cal.needle <= 0) {
        cal.needle = 0;
        cal.dir = 1;
      }
      // A held movement key must not cancel an interaction before it renders.
      // After releasing it, a fresh direction still lets the player walk away.
      if (!hasMovementIntent()) cal.moveCanCancel = true;
      else if (cal.moveCanCancel) state.calibration = null;
    }

    // 6. Pose override tick
    if (player.poseOverride) {
      player.poseOverride.timer -= dt;
      if (player.poseOverride.timer <= 0) player.poseOverride = null;
    }

    // 7. Player Movement & Stairwell Climbing
    if (player.onStairs) {
      const targetPt = player.stairWaypoints[player.stairIndex];
      const dx = targetPt.x - player.x;
      const dy = targetPt.y - player.y;
      const dist = Math.hypot(dx, dy);
      const stairSpeed = 0.25;

      if (Math.abs(dx) > 0.002) player.facing = dx > 0 ? 1 : -1;

      if (dist <= stairSpeed * dt) {
        player.x = targetPt.x;
        player.y = targetPt.y;
        player.stairIndex++;
        if (player.stairIndex >= player.stairWaypoints.length) {
          player.onStairs = false;
          player.floor = player.stairTargetFloor;
          player.y = FLOORS[player.floor].y;
        }
      } else {
        player.x += (dx / dist) * stairSpeed * dt;
        player.y += (dy / dist) * stairSpeed * dt;
      }
      player.animTime += dt * 7.8;
    } else if (!state.calibration) {
      const floorObj = FLOORS[player.floor];
      const left = isMoveLeft();
      const right = isMoveRight();
      const up = isMoveUp();
      const down = isMoveDown();
      const shift = !!(keys.ShiftLeft || keys.ShiftRight);

      let moveDir = (right ? 1 : 0) - (left ? 1 : 0);

      if ((up && player.floor < FLOORS.length - 1) || (down && player.floor > 0)) {
        const wantDir = up && player.floor < FLOORS.length - 1 ? 1 : -1;
        if (player.x >= 0.79) {
          if (Math.abs(player.x - floorObj.stairX) < 0.025) {
            player.x = floorObj.stairX;
            startStairClimb(wantDir);
          } else {
            moveDir = player.x < floorObj.stairX ? 1 : -1;
          }
        } else if (player.x >= 0.68 && moveDir === 0) {
          moveDir = 1;
        }
      }

      if (!player.onStairs) {
        player.running = shift && moveDir !== 0;
        const speed = player.running ? 0.285 : 0.175;
        player.vx = moveDir * speed;

        if (moveDir !== 0) {
          player.facing = moveDir;
          player.x = Math.max(floorObj.minX, Math.min(floorObj.maxX, player.x + player.vx * dt));
          player.y = floorObj.y;
          player.animTime += dt * (player.running ? 11.0 : 7.4);
          player.idleStopTimer = 0;
          player.turnFrame = null;
          if (player.poseOverride && player.poseOverride.name !== 'alertStop') {
            player.poseOverride = null;
          }
        } else {
          player.idleStopTimer += dt;
          const nearDoor = SLIDING_DOORS.some(
            (d) => d.floor === player.floor && Math.abs(player.x - (d.x + d.w * 0.5)) < 0.04
          );
          const nearSync = player.floor === 0 && Math.abs(player.x - 0.642) < 0.045;
          if (nearSync && player.idleStopTimer > 0.35) {
            player.turnFrame = 2;
          } else if (nearDoor && player.idleStopTimer > 0.45 && player.idleStopTimer < 2.2) {
            player.turnFrame = 1;
          } else if (nearDoor && player.idleStopTimer >= 2.2) {
            player.turnFrame = 0;
          } else {
            player.turnFrame = null;
          }
        }
      }
    }

    // 8. Proximity Auto-Sliding Glass Doors
    for (const door of SLIDING_DOORS) {
      const center = door.x + door.w * 0.5;
      const open = !player.onStairs && player.floor === door.floor && Math.abs(player.x - center) < door.triggerDist;
      door.open += ((open ? 1 : 0) - door.open) * Math.min(1, dt * 8.5);
    }

    updateHud();
  }

  // =========================================================================
  // 12. CHARACTER ANIMATION STATE MACHINE
  // =========================================================================
  function getPlayerSprite() {
    if (player.onStairs) {
      const prefix = player.stairDir > 0 ? 'stairsUp' : 'stairsDown';
      const f = Math.floor(player.animTime) % 3;
      return { img: imgs[`${prefix}${f}`] || imgs.idle, flip: player.facing < 0 };
    }

    if (state.calibration) {
      const pose = state.calibration.node.pose || 'scanTablet';
      return { img: imgs[pose] || imgs.scanTablet || imgs.idle, flip: state.calibration.node.faceDir < 0 };
    }

    if (player.poseOverride && imgs[player.poseOverride.name]) {
      const f = player.poseOverride.lockFacing !== null ? player.poseOverride.lockFacing : player.facing;
      return { img: imgs[player.poseOverride.name], flip: f < 0 };
    }

    if (Math.abs(player.vx) > 0.001) {
      const prefix = player.running ? 'run' : 'walk';
      const f = Math.floor(player.animTime) % 3;
      return { img: imgs[`${prefix}${f}`] || imgs.idle, flip: player.facing < 0 };
    }

    const near = getNearestNode();
    if (near && near.kind === 'fault' && imgs.peekRoom) {
      return { img: imgs.peekRoom, flip: near.faceDir < 0 };
    }

    if (state.scanLens && imgs.scanTablet) {
      return { img: imgs.scanTablet, flip: player.facing < 0 };
    }

    if (player.turnFrame !== null && imgs[`turn${player.turnFrame}`]) {
      return { img: imgs[`turn${player.turnFrame}`], flip: false };
    }

    return { img: imgs.idle, flip: player.facing < 0 };
  }

  // =========================================================================
  // 13. RENDERING (BACK TO FRONT)
  // =========================================================================
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function lerpRgb(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  function render() {
    if (!state.layout) return;
    const L = state.layout;
    const eff = Math.max(0, Math.min(1, state.visualEfficiency / 100));

    ctx.clearRect(0, 0, L.w, L.h);

    // 1. Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, L.h * 0.85);
    skyGrad.addColorStop(0, lerpRgb([140, 166, 176], [86, 152, 178], eff));
    skyGrad.addColorStop(0.55, lerpRgb([204, 206, 194], [164, 212, 222], eff));
    skyGrad.addColorStop(1, lerpRgb([224, 212, 188], [218, 232, 232], eff));
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, L.w, L.h);

    // 2. Dubai Skyline Horizon
    if (imgs.skyline) {
      const skyImg = imgs.skyline;
      const scale = Math.max(L.w / skyImg.width, (L.h * 0.88) / skyImg.height);
      const sw = skyImg.width * scale;
      const sh = skyImg.height * scale;
      const sx = (L.w - sw) * 0.5 + (player.x - 0.5) * -16;
      const sy = L.streetY + L.streetH * 0.65 - sh;
      ctx.save();
      ctx.globalAlpha = lerp(0.84, 0.98, eff);
      ctx.drawImage(skyImg, sx, sy, sw, sh);
      if (eff < 0.98) {
        ctx.fillStyle = `rgba(232, 214, 184, ${(1 - eff) * 0.22})`;
        ctx.fillRect(0, 0, L.w, L.h);
      }
      ctx.restore();
    }

    // 3. Cutaway Building (Waste -> Smart incremental cross-fade)
    if (imgs.buildingWaste) {
      ctx.save();
      ctx.shadowColor = 'rgba(10, 22, 34, 0.28)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(imgs.buildingWaste, L.bx, L.by, L.bw, L.bh);
      ctx.restore();

      if (imgs.buildingSmart && eff > 0.005) {
        ctx.save();
        ctx.globalAlpha = eff;
        ctx.drawImage(imgs.buildingSmart, L.bx, L.by, L.bw, L.bh);
        ctx.restore();
      }
    }

    // Subtle live Grid Load indicator directly on the 1F Lobby Energy Dashboard screen
    drawLobbyDashboardPulse(L);

    // 4. Proximity-Triggered Auto-Sliding Glass Doors
    drawSlidingDoors(L);

    // 5. World Node Markers & Player Auditor
    drawNodeMarkers(L);
    drawPlayer(L);
    drawStairHintAndBursts(L);

    // 6. Foreground Street, Pedestrians & Vehicles (Calibrated Architectural Scale)
    drawStreetAndCityLife(L);

    // 7. Thermal / Load Scan Lens Overlay
    if (state.scanLens) {
      drawScanLensOverlay(L);
    }

    // 8. Draw the active timing control over every scan label.
    if (state.calibration) {
      drawCalibrationBar(L);
    }
  }

  function drawLobbyDashboardPulse(L) {
    const p = worldToScreen(0.642, 0.812);
    const barW = L.bw * 0.068;
    const barH = Math.max(4, L.bh * 0.009);
    const loadFrac = Math.max(0, Math.min(1, state.gridLoad / 100));
    const pulse = 0.65 + 0.35 * Math.sin(state.time * (loadFrac > 0.75 ? 9 : 3.5));

    ctx.save();
    ctx.fillStyle = 'rgba(12, 24, 36, 0.75)';
    ctx.fillRect(p.x - barW * 0.5, p.y + L.bh * 0.025, barW, barH);
    ctx.fillStyle = loadFrac > 0.75 ? `rgba(212, 93, 76, ${pulse})` : loadFrac > 0.5 ? `rgba(223, 134, 48, ${pulse})` : '#4fa9a3';
    ctx.fillRect(p.x - barW * 0.5, p.y + L.bh * 0.025, barW * loadFrac, barH);
    ctx.restore();
  }

  function drawSlidingDoors(L) {
    for (const d of SLIDING_DOORS) {
      const dx = L.bx + d.x * L.bw;
      const dy = L.by + d.y * L.bh;
      const dw = d.w * L.bw;
      const dh = d.h * L.bh;
      const half = dw * 0.5;
      const slideOffset = d.open * (half * 0.86);

      ctx.save();
      ctx.beginPath();
      ctx.rect(dx, dy, dw, dh);
      ctx.clip();
      drawGlassLeaf(dx - slideOffset, dy, half - 0.5, dh);
      drawGlassLeaf(dx + half + 0.5 + slideOffset, dy, half - 0.5, dh);
      ctx.fillStyle = 'rgba(26, 46, 62, 0.72)';
      ctx.fillRect(dx, dy, dw, Math.max(2, dh * 0.025));
      ctx.restore();
    }
  }

  function drawGlassLeaf(x, y, w, h) {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, 'rgba(92, 174, 170, 0.34)');
    grad.addColorStop(0.5, 'rgba(176, 224, 222, 0.22)');
    grad.addColorStop(1, 'rgba(54, 128, 126, 0.32)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.18, y);
    ctx.lineTo(x + w * 0.45, y);
    ctx.lineTo(x + w * 0.15, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(35, 62, 78, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  }

  function drawNodeMarkers(L) {
    const near = getNearestNode();
    const pulse = 0.5 + 0.5 * Math.sin(state.time * 4.2);

    for (const n of nodes) {
      const pos = worldToScreen(n.markerX, n.markerY);

      // Smart Sensor Chip Pickup (glowing gold/teal module on 1F reception desk)
      if (n.kind === 'pickup') {
        if (n.collected) continue;
        ctx.save();
        const bob = Math.sin(state.time * 3.5) * 3;
        ctx.fillStyle = 'rgba(201, 163, 84, 0.26)';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y + bob, 14 + pulse * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f1d2c';
        ctx.strokeStyle = '#e0be72';
        ctx.lineWidth = 2;
        roundRect(ctx, pos.x - 9, pos.y - 7 + bob, 18, 14, 3);
        ctx.fill();
        ctx.stroke();

        drawMapIcon(mapIcons.chip, pos.x, pos.y + bob, 14, '#e0be72');

        if (near && near.id === n.id && !state.calibration) {
          drawPillTag(pos.x, pos.y - 24, `${interactPrompt()} Pick Up Sensor Chip`, '#e0be72', true);
        }
        ctx.restore();
        continue;
      }

      // Resolved faults & sync: show ONLY a tiny subtle muted-teal checkmark badge (NO prompt)
      if ((n.kind === 'fault' || n.kind === 'sync') && n.resolved) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 29, 44, 0.72)';
        ctx.fill();
        ctx.strokeStyle = '#4fa9a3';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#4fa9a3';
        ctx.font = '700 9.5px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✓', pos.x, pos.y + 0.5);
        ctx.restore();
        continue;
      }

      // Hidden faults show NO marker at all until revealed by Scan Lens (F)
      if (n.kind === 'fault' && !isNodeRevealed(n)) {
        continue;
      }

      // Sync node stays subtly dimmed until all 5 room faults + chip are ready
      if (n.kind === 'sync' && !isSyncUnlocked()) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 29, 44, 0.55)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(200, 210, 216, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
        continue;
      }

      const isNear = near && near.id === n.id;
      let color = '#df8630';
      if (n.kind === 'decoy') color = '#4fa9a3';
      if (n.kind === 'sync') color = '#e0be72';

      ctx.save();
      // Extra pulsing ring if this node just relapsed
      if (n.relapsed) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 14 + pulse * 10, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(223, 134, 48, ${0.7 - pulse * 0.5})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      const r = isNear ? 11 + pulse * 2.5 : 8.5 + pulse * 1.5;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 29, 44, 0.72)';
      ctx.fill();
      ctx.strokeStyle = n.lockoutTimer > 0 ? '#d45d4c' : color;
      ctx.lineWidth = isNear ? 2.4 : 1.7;
      ctx.stroke();

      ctx.fillStyle = n.lockoutTimer > 0 ? '#d45d4c' : color;
      ctx.font = '700 10.5px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (n.kind === 'decoy') {
        drawMapIcon(mapIcons.protected, pos.x, pos.y, 14, '#79d0c9');
      } else {
        ctx.fillText(n.kind === 'sync' ? '★' : '⚡', pos.x, pos.y + 0.5);
      }

      if (isNear && state.phase === 'playing' && !state.calibration) {
        const prompt =
          n.lockoutTimer > 0
            ? 'Resetting…'
            : n.kind === 'sync'
            ? `${interactPrompt()} Master Grid Sync`
            : n.kind === 'decoy'
            ? `${interactPrompt()} ${n.label}`
            : `${interactPrompt()} Calibrate ${n.label}`;
        // Clamp prompt X inside viewport so left-edge nodes never clip off-screen
        const clampedX = Math.max(95, Math.min(L.w - 95, pos.x));
        drawPillTag(clampedX, pos.y - 24, prompt, color, true);
      }
      ctx.restore();
    }
  }

  function drawCalibrationBar(L) {
    const cal = state.calibration;
    const pos = worldToScreen(cal.node.markerX, cal.node.markerY - 0.055);
    const barW = 144;
    const barH = 18;
    const cx = Math.max(barW * 0.5 + 14, Math.min(L.w - barW * 0.5 - 14, pos.x));
    const cy = Math.max(120, pos.y);
    const x = cx - barW * 0.5;
    const y = cy - barH * 0.5;

    ctx.save();
    // Outer frame
    ctx.fillStyle = 'rgba(13, 25, 38, 0.94)';
    roundRect(ctx, x - 6, y - 22, barW + 12, barH + 30, 9);
    ctx.fill();
    ctx.strokeStyle = 'rgba(201, 163, 84, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Compact label
    ctx.fillStyle = '#f4efe6';
    ctx.font = '700 10.5px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(primaryPointerIsCoarse.matches ? 'TAP E IN TEAL ZONE' : 'PRESS [E] IN TEAL ZONE', cx, y - 10);

    // Track background
    ctx.fillStyle = '#1b2e40';
    roundRect(ctx, x, y, barW, barH, 5);
    ctx.fill();

    // Muted-teal target zone
    const zx = x + cal.zoneStart * barW;
    const zw = (cal.zoneEnd - cal.zoneStart) * barW;
    ctx.fillStyle = 'rgba(79, 169, 163, 0.82)';
    ctx.fillRect(zx, y + 1, zw, barH - 2);

    // Sweeping needle
    const nx = x + cal.needle * barW;
    const inside = cal.needle >= cal.zoneStart && cal.needle <= cal.zoneEnd;
    ctx.fillStyle = inside ? '#f4efe6' : '#f2a957';
    ctx.fillRect(nx - 2.5, y - 3, 5, barH + 6);
    ctx.restore();
  }

  function drawPlayer(L) {
    const { img, flip } = getPlayerSprite();
    if (!img) return;

    const pos = worldToScreen(player.x, player.y);
    // Exact normalized sprite scale (328px canonical standing canvas height)
    const scale = L.charH / 328;
    const drawW = img.width * scale;
    const drawH = img.height * scale;

    ctx.save();
    ctx.fillStyle = 'rgba(14, 27, 41, 0.28)';
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.y - 1, drawW * 0.34, Math.max(2.5, L.charH * 0.032), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(pos.x, pos.y);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW * 0.5, -drawH + 2, drawW, drawH);
    ctx.restore();
  }

  function drawStairHintAndBursts(L) {
    // Stairwell hint cleanly above auditor's head
    if (!player.onStairs && player.x > 0.74 && state.phase === 'playing' && !state.calibration) {
      const p = worldToScreen(0.885, FLOORS[player.floor].y - 0.165);
      const up = primaryPointerIsCoarse.matches ? 'Hold ▲' : '▲ W';
      const down = primaryPointerIsCoarse.matches ? 'Hold ▼' : '▼ S';
      const hint =
        player.floor === 0
          ? `${up} to 2F`
          : player.floor === 1
          ? `${up} (3F) · ${down} (1F)`
          : `${down} to 2F`;
      drawPillTag(Math.min(L.w - 75, p.x), p.y, hint, '#4fa9a3', false);
    }

    // Relapse directional floor indicator on stairwell if player is on another floor
    if (state.relapseNodeId) {
      const rn = nodes.find((n) => n.id === state.relapseNodeId);
      if (rn && rn.relapsed && rn.floor !== player.floor) {
        const p = worldToScreen(0.885, FLOORS[rn.floor].y - 0.11);
        drawPillTag(Math.min(L.w - 78, p.x), p.y, '⚡ 2F RELAPSE', '#df8630', true);
      }
    }

    // Crisp hit/miss particle bursts
    for (const b of bursts) {
      const p = worldToScreen(b.nx, b.ny);
      const t = b.age / b.maxAge;
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 10 + t * 34, 0, Math.PI * 2);
      ctx.strokeStyle = b.color;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 3 * (1 - t);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawStreetAndCityLife(L) {
    if (imgs.street) {
      ctx.drawImage(imgs.street, L.streetX, L.streetY, L.streetW, L.streetH);
    }

    // Foreground Street Pedestrians: 100%-108% of auditor standing height (closer to camera!)
    for (const p of pedestrians) {
      const frame = Math.floor(state.time * 6.0 + p.animOffset) % 3;
      const sp = imgs[`${p.prefix}${frame}`];
      if (!sp) continue;

      const px = p.x * L.w;
      const py = L.sidewalkY;
      const scale = (L.pedH * p.scale) / 272;
      const dw = sp.width * scale;
      const dh = sp.height * scale;

      ctx.save();
      ctx.fillStyle = 'rgba(15, 25, 35, 0.25)';
      ctx.beginPath();
      ctx.ellipse(px, py, dw * 0.34, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(px, py);
      if (p.dir < 0) ctx.scale(-1, 1);
      ctx.drawImage(sp, -dw * 0.5, -dh + 2, dw, dh);
      ctx.restore();
    }

    // Foreground Street Vehicles: proportional to pedestrian height (roof ~83%-88%, length ~2.5x-2.65x)
    const sortedCars = vehicles.slice().sort((a, b) => a.lane - b.lane);
    for (const v of sortedCars) {
      const sp = imgs[v.sprite];
      if (!sp) continue;

      const laneScale = v.lane === 0 ? 0.96 : 1.03;
      const lenRatio = v.sprite === 'carEv' ? SCALE_RATIOS.carEvLengthToPed : SCALE_RATIOS.carTaxiLengthToPed;
      const carW = L.pedH * lenRatio * laneScale;
      const carH = carW * (sp.height / sp.width);
      const cx = v.x * L.w;
      const bob = Math.sin(state.time * 12 + v.bobOffset) * 0.7;
      const cy = (v.lane === 0 ? L.laneFarY : L.laneNearY) + bob;

      ctx.save();
      ctx.fillStyle = 'rgba(10, 18, 26, 0.34)';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, carW * 0.44, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(cx, cy);
      if (v.dir < 0) ctx.scale(-1, 1);
      ctx.drawImage(sp, -carW * 0.5, -carH + 4, carW, carH);
      ctx.restore();
    }
  }

  function drawScanLensOverlay(L) {
    ctx.save();
    ctx.fillStyle = 'rgba(12, 34, 48, 0.20)';
    ctx.fillRect(0, 0, L.w, L.h);

    ctx.fillStyle = 'rgba(79, 169, 163, 0.045)';
    for (let y = 0; y < L.h; y += 6) {
      ctx.fillRect(0, y, L.w, 1);
    }

    // Architectural scanner corner brackets
    const m = 18;
    const len = 26;
    ctx.strokeStyle = 'rgba(79, 169, 163, 0.76)';
    ctx.lineWidth = 2;
    const corners = [
      [m, m + len, m, m, m + len, m],
      [L.w - m - len, m, L.w - m, m, L.w - m, m + len],
      [m, L.h - m - len, m, L.h - m, m + len, L.h - m],
      [L.w - m - len, L.h - m, L.w - m, L.h - m, L.w - m, L.h - m - len],
    ];
    for (const [x1, y1, x2, y2, x3, y3] of corners) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();
    }

    // Highlight active faults & protected decoys with compact tags
    for (const n of nodes) {
      if (n.kind === 'pickup' && n.collected) continue;
      if ((n.kind === 'fault' || n.kind === 'sync') && n.resolved) continue;
      if (n.kind === 'sync' && !isSyncUnlocked()) continue;

      const pos = worldToScreen(n.markerX, n.markerY);
      const isWaste = n.kind === 'fault';
      const accent = isWaste ? '#e5953b' : n.kind === 'pickup' || n.kind === 'sync' ? '#e0be72' : '#4fa9a3';

      const grad = ctx.createRadialGradient(pos.x, pos.y, 4, pos.x, pos.y, 40);
      grad.addColorStop(0, isWaste ? 'rgba(229, 149, 59, 0.34)' : 'rgba(79, 169, 163, 0.28)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 40, 0, Math.PI * 2);
      ctx.fill();

      const clampedX = Math.max(84, Math.min(L.w - 84, pos.x));
      drawPillTag(clampedX, pos.y + 20, n.scanTag, accent, false);
    }

    ctx.restore();
  }

  function drawPillTag(cx, cy, text, accentColor, bold) {
    ctx.save();
    ctx.font = `${bold ? '600' : '500'} 11px "Inter", sans-serif`;
    const padX = 9;
    const tw = ctx.measureText(text).width + padX * 2;
    const th = 22;
    const x = cx - tw * 0.5;
    const y = cy - th * 0.5;

    ctx.fillStyle = 'rgba(13, 25, 38, 0.90)';
    roundRect(ctx, x, y, tw, th, 7);
    ctx.fill();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#f4efe6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  // =========================================================================
  // 14. HUD UPDATES
  // =========================================================================
  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function updateHud() {
    // Timer
    dom.timerVal.textContent = formatTime(state.timeLeft);
    dom.timerBox.classList.toggle('warn', state.timeLeft <= 45 && state.timeLeft > 20);
    dom.timerBox.classList.toggle('danger', state.timeLeft <= 20);

    // Grid Load
    const loadPct = Math.round(state.gridLoad);
    dom.loadVal.textContent = `${loadPct}%`;
    dom.loadFill.style.width = `${loadPct}%`;
    dom.loadBox.classList.toggle('danger', loadPct >= 80);

    // Safety Shields
    const remaining = MAX_STRIKES - state.strikesUsed;
    dom.shieldsRow.querySelectorAll('.shield').forEach((el, idx) => {
      el.classList.toggle('lost', idx >= remaining);
    });

    const shieldLabel = `${remaining} of ${MAX_STRIKES} safety shields remaining`;
    if (dom.shieldsRow.getAttribute('aria-label') !== shieldLabel) {
      dom.shieldsRow.setAttribute('aria-label', shieldLabel);
    }

    // Faults & Sensor Chip
    dom.faultsVal.textContent = `${getResolvedTotalCount()} / 6`;
    dom.chipBox.classList.toggle('collected', state.chipCollected);
    dom.chipVal.textContent = state.chipCollected ? 'Ready ✓' : '1F Desk';

    // Scanner Battery
    const scanPressed = String(state.scanLens);
    if (dom.btnScanLens.getAttribute('aria-pressed') !== scanPressed) {
      dom.btnScanLens.setAttribute('aria-pressed', scanPressed);
      touchScan.setAttribute('aria-pressed', scanPressed);
    }
    dom.battFill.style.width = `${Math.round(state.scanBattery)}%`;
    dom.battFill.style.background =
      state.scanCooldown > 0 ? '#d45d4c' : state.scanBattery < 28 ? '#f2a957' : '#4fa9a3';

    // Bottom Fault Chips
    dom.faultStrip.querySelectorAll('.ev-chip').forEach((chip) => {
      const n = nodes.find((item) => item.id === chip.dataset.id);
      if (!n) return;
      chip.classList.toggle('resolved', Boolean(n.resolved));
      chip.classList.toggle('relapsed', Boolean(n.relapsed));
      chip.classList.toggle('revealed', n.kind === 'fault' && n.hidden && isNodeRevealed(n));
    });

    // Dynamic Objective Strip
    if (state.relapseNodeId) {
      dom.objTag.textContent = 'RELAPSE';
      dom.objTag.classList.add('relapse');
      dom.objText.textContent = '2F fault relapsed! Return to the 2nd Floor and re-lock it permanently.';
    } else if (isSyncUnlocked()) {
      dom.objTag.textContent = 'FINAL SYNC';
      dom.objTag.classList.remove('relapse');
      dom.objText.textContent = 'All 5 room faults fixed + Sensor Chip ready — lock the 1F Lobby Energy Dashboard!';
    } else if (getResolvedRoomFaultCount() === 5 && !state.chipCollected) {
      dom.objTag.textContent = 'CHIP NEEDED';
      dom.objTag.classList.remove('relapse');
      dom.objText.textContent = 'All 5 room faults fixed! Grab the glowing Sensor Chip on the 1F Reception Desk.';
    } else {
      dom.objTag.textContent = 'SHIFT LIVE';
      dom.objTag.classList.remove('relapse');
      const scanInstruction = primaryPointerIsCoarse.matches ? 'tap Scan' : 'press F';
      dom.objText.textContent = `Fix 5 room faults (${scanInstruction} to reveal hidden leaks), grab the 1F Sensor Chip, then sync the 1F Dashboard.`;
    }
  }

  // =========================================================================
  // 15. MAIN LOOP & BOOTSTRAP
  // =========================================================================
  let lastTs = 0;
  function frame(ts) {
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  async function boot() {
    bindInputs();
    initCityLife();
    try {
      await loadAllAssets();
    } catch (err) {
      console.error(err);
    }
    computeLayout();
    state.phase = 'title';
    dom.loadingScreen.classList.add('hidden');
    dom.titleScreen.classList.remove('hidden');
    requestAnimationFrame(frame);
  }

  boot();
})();
