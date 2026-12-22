/* =====================================================================
   Mangrove Guardians: Abu Dhabi — 2.5D (HD-2D style) remake
   Three.js world + hand-painted billboard sprites from the Google Flow pack
   ===================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const ASSETS = window.GAME_ASSETS || {};
  const META = window.GAME_ASSET_META || {};
  const params = new URLSearchParams(location.search);

  function showError(msg) {
    const b = $('error-box');
    b.classList.remove('hidden');
    b.textContent = msg;
  }
  window.addEventListener('error', (e) => showError('Error: ' + e.message + ' @ ' + (e.filename || '') + ':' + (e.lineno || '')));
  window.addEventListener('unhandledrejection', (e) => showError('Error: ' + ((e.reason && (e.reason.stack || e.reason.message)) || e.reason)));

  /* ------------------------------------------------------------------ */
  /*  I18N                                                               */
  /* ------------------------------------------------------------------ */
  const I18N = {
    ar: {
      loading: 'جارٍ تحميل عالم القرم…',
      kicker: 'أبوظبي · مغامرة بيئية ثنائية ونصف الأبعاد',
      tagline: 'أنقذ غابات القرم في أبوظبي، أعد الحياة إلى البحيرة، وحرّر كائناتها.',
      start: 'ابدأ المغامرة', howto: 'طريقة اللعب', titleHint: 'WASD / الأسهم للتحرك · E للتفاعل',
      howtoTitle: 'مهمتك يا حارس القرم',
      story: 'التلوث خنق جزر القرم الأربع. محطة التنقية معطّلة، سلحفاة عالقة في شباك الصيد، والبلاستيك يخنق الجذور التنفسية. جدّف بقاربك بين الجزر، ابحث عن الأدوات المخبّأة، وأعد للنظام البيئي عافيته.',
      hMove: 'التجديف والمشي', hInteract: 'اضغط مطوّلاً للبحث · اضغط للإصلاح', hSprint: 'تجديف سريع', hJournal: 'دفتر المهام · الخريطة',
      legendSearch: 'دائرة زرقاء = مكان أداة مخبّأة', legendRestore: 'دائرة ذهبية = هدف إصلاح', legendBeam: 'عمود الضوء = هدفك التالي',
      letsGo: 'هيا بنا!', gameName: 'حُرّاس القرم', gameSub: 'أبوظبي', ecoHealth: 'صحّة النظام البيئي', journal: 'دفتر المهام',
      found: 'عثرت على', ecoFact: '🔬 معلومة بيئية من أبوظبي', continue: 'تابع الاستكشاف',
      victoryKicker: 'النظام البيئي استعاد عافيته 100%', victoryTitle: 'أنت حارس القرم الحقيقي!',
      victoryDesc: 'عادت المياه صافية، وتحررت السلحفاة، ورجعت طيور النحام، ونمت شتلات القرم الجديدة على شواطئ أبوظبي.',
      statTime: 'الوقت', statMissions: 'المهام', statSpecies: 'كائنات عادت', exploreFree: 'استكشف بحرّية', replay: 'العب من جديد',
      modeKayak: '🛶 قارب الكاياك', modeWalk: '🥾 على اليابسة',
      tools: { wrench: 'مفتاح الربط', cutter: 'قاطعة الأسلاك', net: 'شبكة الالتقاط', sapling: 'شتلات القرم' },
      islands: ['ضفّة الترشيح', 'الكثيب المدّي', 'الخور الشرقي', 'رأس المشتل', 'القناة المائية'],
      objFind: (tool, place) => `ابحث عن ${tool} في ${place} — اتبع عمود الضوء واضغط E مطوّلاً على الدائرة الزرقاء.`,
      objUse: (tool, label, place) => `معك ${tool}! توجّه إلى ${place}: ${label}.`,
      objDone: 'أحسنت! غابات القرم في أبوظبي تعافت بالكامل — استكشف بحرّية.',
      needTool: (tool, place) => `تحتاج إلى ${tool} أولاً — ابحث عنه في ${place}.`,
      missionTag: (n) => `المهمة ${n}/4 اكتملت · ‎+25%`,
      stepFind: 'ابحث عن الأداة', stepUse: 'استخدم الأداة', stepDone: 'اكتملت',
      holdSearch: 'اضغط مطوّلاً للبحث', toolReady: 'جاهز!',
      missions: [
        {
          name: 'محطة التنقية', search: 'ابحث بين الجذور', restore: 'أصلح محطة التنقية الشمسية',
          title: 'محطة التنقية الشمسية تعمل من جديد!',
          desc: 'تتدفق الآن مياه نظيفة غنية بالأكسجين عبر قنوات القرم الغربية في أبوظبي، وعادت أسراب الأسماك إلى البحيرة.',
          fact: 'تعمل قنوات المدّ في غابات القرم كمرشّحات حيوية طبيعية، تحتجز المعادن الثقيلة والرواسب الساحلية لتبقى مياه الخليج العربي صافية.'
        },
        {
          name: 'السلحفاة العالقة', search: 'ابحث عند العمود الخشبي', restore: 'اقطع الشباك وحرّر السلحفاة',
          title: 'تحرّرت السلحفاة الخضراء!',
          desc: 'قطعتَ شباك الصيد المهملة («شباك الأشباح»)، والسلحفاة تسبح الآن بحرّية بين خيران القرم!',
          fact: 'تعتمد السلاحف البحرية المهددة على مروج الأعشاب البحرية وخيران القرم في أبوظبي كحاضنات آمنة، وتضم مياه الإمارة واحدة من أكبر مروج الأعشاب البحرية في المنطقة.'
        },
        {
          name: 'الجذور المخنوقة', search: 'ابحث في الصندوق القديم', restore: 'أزِل البلاستيك عن الجذور التنفسية',
          title: 'تحرّرت الجذور التنفسية!',
          desc: 'بعد إزالة البلاستيك عن الجذور الهوائية، عادت طيور النحام (الفلامنجو) ومالك الحزين لتتغذى هنا!',
          fact: 'يتنفس القرم الرمادي (Avicennia marina) عبر جذور عمودية تشبه الأقلام تُسمّى الجذور التنفسية؛ وخنقها بالبلاستيك يقتل الشجرة.'
        },
        {
          name: 'زراعة القرم', search: 'اجمع شتلات القرم السليمة', restore: 'ازرع الشتلات في الطين',
          title: 'غابات القرم تعود إلى الحياة!',
          desc: 'ترسّخت شتلات القرم الجديدة في الطين النظيف المدّي، واكتمل تعافي النظام البيئي!',
          fact: 'زرعت أبوظبي عشرات الملايين من أشجار القرم ضمن استراتيجيتها للكربون الأزرق لحماية السواحل وتعزيز التنوع البيولوجي.'
        }
      ]
    },
    en: {
      loading: 'Loading the mangrove world…',
      kicker: 'Abu Dhabi · A 2.5D eco-adventure',
      tagline: "Save Abu Dhabi's mangroves, bring the lagoon back to life, and free its creatures.",
      start: 'Start Adventure', howto: 'How to Play', titleHint: 'WASD / Arrows to move · E to interact',
      howtoTitle: 'Your mission, Guardian',
      story: 'Pollution is choking the four mangrove islands. The purification station is broken, a sea turtle is trapped in a ghost net, and plastic is smothering the breathing roots. Paddle between the islands, find the hidden tools and restore the ecosystem.',
      hMove: 'Paddle & walk', hInteract: 'Hold to search · Press to repair', hSprint: 'Fast paddle', hJournal: 'Journal · Map',
      legendSearch: 'Blue ring = hidden tool', legendRestore: 'Gold ring = restoration target', legendBeam: 'Light beam = your next objective',
      letsGo: "Let's go!", gameName: 'Mangrove Guardians', gameSub: 'ABU DHABI', ecoHealth: 'Ecosystem Health', journal: 'Mission Journal',
      found: 'You found', ecoFact: '🔬 Abu Dhabi Eco-Fact', continue: 'Continue Exploring',
      victoryKicker: 'Ecosystem restored to 100%', victoryTitle: 'You are a true Mangrove Guardian!',
      victoryDesc: "The water is clear, the turtle is free, the flamingos are back and new mangrove saplings are growing on Abu Dhabi's shores.",
      statTime: 'Time', statMissions: 'Missions', statSpecies: 'Species returned', exploreFree: 'Explore Freely', replay: 'Play Again',
      modeKayak: '🛶 Kayak', modeWalk: '🥾 On land',
      tools: { wrench: 'Waterproof Wrench', cutter: 'Wire Cutter', net: 'Scoop Net', sapling: 'Mangrove Saplings' },
      islands: ['Filtration Bank', 'Tidal Sandbar', 'Eastern Creek', 'Nursery Point', 'the Channel'],
      objFind: (tool, place) => `Find the ${tool} on ${place} — follow the light beam and hold E on the blue ring.`,
      objUse: (tool, label, place) => `You have the ${tool}! Head to ${place}: ${label}.`,
      objDone: "Congratulations! Abu Dhabi's mangroves are fully restored — explore freely.",
      needTool: (tool, place) => `You need the ${tool} first — search ${place}.`,
      missionTag: (n) => `MISSION ${n}/4 COMPLETE · +25%`,
      stepFind: 'Find the tool', stepUse: 'Use the tool', stepDone: 'Complete',
      holdSearch: 'Hold to search', toolReady: 'Ready!',
      missions: [
        {
          name: 'Filtration Station', search: 'Search the roots', restore: 'Repair the solar filtration station',
          title: 'Solar Filtration Station Restored!',
          desc: 'Clean, oxygenated water is circulating through the western mangrove channels again — and the fish are back!',
          fact: 'Mangrove tidal channels act as natural bio-filters, trapping heavy metals and coastal sediments to keep Arabian Gulf waters crystal clear.'
        },
        {
          name: 'Trapped Turtle', search: 'Search the wooden post', restore: 'Cut the nets & free the turtle',
          title: 'Green Sea Turtle Rescued!',
          desc: 'You cut away the ghost fishing net. The turtle is now swimming freely through the mangrove creeks!',
          fact: "Endangered sea turtles rely on Abu Dhabi's seagrass meadows and mangrove creeks as sheltered nurseries — the emirate hosts one of the region's largest seagrass beds."
        },
        {
          name: 'Choked Roots', search: 'Search the old crate', restore: 'Clear plastic from the breathing roots',
          title: 'Breathing Roots Cleared!',
          desc: 'With the plastic removed from the aerial roots, Greater Flamingos and Western Reef Herons have returned to feed!',
          fact: 'Grey mangroves (Avicennia marina) breathe through pencil-like roots called pneumatophores; smothering them with plastic kills the tree.'
        },
        {
          name: 'Replanting', search: 'Collect healthy mangrove saplings', restore: 'Plant the saplings in the mud',
          title: 'The Mangroves Are Alive Again!',
          desc: 'New saplings are rooted in clean tidal mud — the ecosystem recovery is complete!',
          fact: 'Abu Dhabi has planted tens of millions of mangroves as part of its Blue Carbon strategy to protect coastlines and boost biodiversity.'
        }
      ]
    }
  };
  let lang = params.get('lang') || localStorage.getItem('mg-lang') || 'ar';
  const T = () => I18N[lang];

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = T()[el.dataset.i18n];
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('.chip[data-lang]').forEach((c) => c.classList.toggle('active', c.dataset.lang === lang));
    try { localStorage.setItem('mg-lang', lang); } catch (e) { /* ignore */ }
    if (window.__mgRefresh) window.__mgRefresh();
  }
  applyLang();

  /* ------------------------------------------------------------------ */
  /*  Utilities                                                          */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  function noise2(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
  }

  // Title screen decoration (works even before Three.js arrives)
  document.querySelector('.title-layer.withered').style.backgroundImage = `url(${ASSETS.envWithered})`;
  document.querySelector('.title-layer.healthy').style.backgroundImage = `url(${ASSETS.envHealthy})`;
  document.querySelector('.mc-hero-img.withered').style.backgroundImage = `url(${ASSETS.envWithered})`;
  document.querySelector('.mc-hero-img.healthy').style.backgroundImage = `url(${ASSETS.envHealthy})`;
  document.querySelector('.victory-bg').style.backgroundImage = `url(${ASSETS.envHealthy})`;
  (function motes() {
    const box = $('title-motes');
    for (let i = 0; i < 34; i++) {
      const m = document.createElement('i');
      m.style.left = Math.random() * 100 + '%';
      m.style.animationDuration = 8 + Math.random() * 12 + 's';
      m.style.animationDelay = -Math.random() * 20 + 's';
      const s = 3 + Math.random() * 6;
      m.style.width = m.style.height = s + 'px';
      box.appendChild(m);
    }
  })();

  /* ------------------------------------------------------------------ */
  /*  Audio (procedural WebAudio)                                        */
  /* ------------------------------------------------------------------ */
  const Sound = {
    ctx: null, master: null, on: true, health: 0, musicT: 0, birdT: 3,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = (this.ctx = new AC());
      this.master = ctx.createGain();
      this.master.gain.value = 0.8;
      this.master.connect(ctx.destination);
      // Noise buffer
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      this.noiseBuf = buf;
      const wb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const wd = wb.getChannelData(0);
      for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;
      this.whiteBuf = wb;
      // Waves ambience
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
      const g = ctx.createGain(); g.gain.value = 0.35;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
      const lfoG = ctx.createGain(); lfoG.gain.value = 0.18;
      lfo.connect(lfoG); lfoG.connect(g.gain);
      src.connect(lp); lp.connect(g); g.connect(this.master);
      src.start(); lfo.start();
      // Drone
      this.droneG = ctx.createGain(); this.droneG.gain.value = 0.0;
      this.droneG.connect(this.master);
      [73.42, 110, 146.83].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sine'; o.frequency.value = f;
        const og = ctx.createGain(); og.gain.value = i === 2 ? 0.012 : 0.03;
        o.connect(og); og.connect(this.droneG); o.start();
      });
      this.droneG.gain.linearRampToValueAtTime(1, ctx.currentTime + 4);
    },
    toggle() {
      this.on = !this.on;
      if (this.master) this.master.gain.setTargetAtTime(this.on ? 0.8 : 0, this.ctx.currentTime, 0.1);
      return this.on;
    },
    tone(freq, dur, type = 'triangle', vol = 0.12, when = 0, glide = 0) {
      if (!this.ctx || !this.on) return;
      const t = this.ctx.currentTime + when;
      const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
      if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
    },
    noise(dur, freq, q = 1, vol = 0.2, type = 'bandpass', when = 0, sweepTo = 0) {
      if (!this.ctx || !this.on) return;
      const t = this.ctx.currentTime + when;
      const s = this.ctx.createBufferSource(); s.buffer = this.whiteBuf;
      const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
      if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.05);
    },
    splash() { this.noise(0.35, 900 + Math.random() * 500, 0.8, 0.12); },
    step() { this.noise(0.08, 500 + Math.random() * 200, 1.2, 0.05, 'lowpass'); },
    pickup() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.1, i * 0.07)); },
    success() {
      [293.66, 369.99, 440, 587.33].forEach((f) => this.tone(f, 2.2, 'sine', 0.06));
      [880, 1108.7, 1318.5, 1760].forEach((f, i) => this.tone(f, 0.6, 'triangle', 0.05, 0.25 + i * 0.09));
      this.noise(1.6, 300, 0.7, 0.08, 'bandpass', 0, 4000);
    },
    error() { this.tone(150, 0.22, 'square', 0.05); this.tone(110, 0.25, 'square', 0.04, 0.1); },
    click() { this.tone(880, 0.08, 'triangle', 0.06); },
    fixTick() { this.tone(300 + Math.random() * 200, 0.06, 'square', 0.025); },
    update(dt, health) {
      if (!this.ctx || !this.on) return;
      // Hijaz-flavoured plucks
      this.musicT -= dt;
      if (this.musicT <= 0) {
        const scale = [293.66, 311.13, 369.99, 392, 440, 466.16, 523.25, 587.33];
        const f = scale[Math.floor(Math.random() * scale.length)] * (Math.random() < 0.3 ? 0.5 : 1);
        this.tone(f, 1.4, 'triangle', 0.025 + health * 0.02);
        if (Math.random() < 0.3) this.tone(f * 1.5, 1.0, 'sine', 0.015, 0.18);
        this.musicT = 0.7 + Math.random() * (1.6 - health * 0.7);
      }
      if (health > 0.3) {
        this.birdT -= dt;
        if (this.birdT <= 0) {
          const base = 2400 + Math.random() * 1600; const n = 2 + Math.floor(Math.random() * 4);
          for (let i = 0; i < n; i++) this.tone(base, 0.09, 'sine', 0.025 * health, i * 0.12, base * 1.35);
          this.birdT = 2 + Math.random() * (7 - health * 4);
        }
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Boot                                                               */
  /* ------------------------------------------------------------------ */
  const setLoad = (p) => { $('loading-fill').style.width = Math.round(p * 100) + '%'; };
  setLoad(0.04);

  boot().catch((e) => showError('Failed to start: ' + (e && (e.stack || e.message) || e) + '\n\nTip: the game needs an internet connection the first time to load Three.js from the CDN.'));

  async function boot() {
    const THREE = await import('three');
    setLoad(0.15);
    const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { ShaderPass }, { OutputPass }, { mergeGeometries }] = await Promise.all([
      import('three/addons/postprocessing/EffectComposer.js'),
      import('three/addons/postprocessing/RenderPass.js'),
      import('three/addons/postprocessing/UnrealBloomPass.js'),
      import('three/addons/postprocessing/ShaderPass.js'),
      import('three/addons/postprocessing/OutputPass.js'),
      import('three/addons/utils/BufferGeometryUtils.js')
    ]);
    setLoad(0.3);

    /* ---------------- textures ---------------- */
    const TEX = {};
    const keys = Object.keys(ASSETS);
    const loader = new THREE.TextureLoader();
    let loaded = 0;
    await Promise.all(keys.map(async (k) => {
      const tex = await loader.loadAsync(ASSETS[k]);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      TEX[k] = tex;
      loaded++;
      setLoad(0.3 + 0.55 * (loaded / keys.length));
    }));

    startGame(THREE, TEX, { EffectComposer, RenderPass, UnrealBloomPass, ShaderPass, OutputPass, mergeGeometries });
  }

  /* ================================================================== */
  /*  GAME                                                               */
  /* ================================================================== */
  function startGame(THREE, TEX, X) {
    const V3 = THREE.Vector3;
    const C = (hex) => new THREE.Color(hex);

    /* ---------------- renderer / scene ---------------- */
    let quality = params.get('q') === 'low' ? 0 : 1;
    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    const prFor = () => (quality ? Math.min(window.devicePixelRatio || 1, 1.75) : 1);
    renderer.setPixelRatio(prFor());
    renderer.setSize(innerWidth, innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    $('stage').appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x9a988a, 30, 170);
    const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 900);
    camera.position.set(-26, 30, 60);

    const hemi = new THREE.HemisphereLight(0xdfeeff, 0x4a5a3a, 0.7);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe2b0, 2);
    const SUN_OFF = new V3(-26, 38, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    scene.add(sun, sun.target);

    /* ---------------- world data ---------------- */
    const ISLANDS = [
      { x: -32, z: -4, rx: 8.5, rz: 6.5 },
      { x: -10, z: 6, rx: 8.0, rz: 5.5 },
      { x: 14, z: -5, rx: 9.0, rz: 6.5 },
      { x: 36, z: 3, rx: 9.0, rz: 6.5 }
    ];
    const BG_ISLANDS = [
      { x: -62, z: -30, rx: 14, rz: 5 }, { x: -22, z: -34, rx: 18, rz: 5 }, { x: 22, z: -32, rx: 16, rz: 5 },
      { x: 62, z: -29, rx: 15, rz: 5 }, { x: -78, z: -4, rx: 9, rz: 14 }, { x: 80, z: -2, rx: 10, rz: 14 }
    ];
    const MISSIONS = [
      { id: 'station', tool: 'wrench', search: { x: -8.5, z: 4.5, isl: 1, prop: 'roots' }, target: { x: -34, z: -3, isl: 0 } },
      { id: 'turtle', tool: 'cutter', search: { x: 16.5, z: -7.5, isl: 2, prop: 'post' }, target: { x: 1.5, z: 10.2, isl: 4 } },
      { id: 'roots', tool: 'net', search: { x: -28.5, z: -7.2, isl: 0, prop: 'crate' }, target: { x: 11.5, z: -2.5, isl: 2 } },
      { id: 'plant', tool: 'sapling', search: { x: 32.5, z: 5.2, isl: 3, prop: 'nursery' }, target: { x: 39, z: 1.2, isl: 3 } }
    ];
    MISSIONS.forEach((m) => (m.state = 0));

    function islandH(isl, x, z) {
      const nx = (x - isl.x) / isl.rx, nz = (z - isl.z) / isl.rz;
      const r = Math.sqrt(nx * nx + nz * nz);
      const n = (noise2(x * 0.35, z * 0.35) - 0.5) * 0.35 + (noise2(x * 1.1, z * 1.1) - 0.5) * 0.08;
      let h = 0.62 * smooth(1.02, 0.3, r) - 0.04 + n * (1 - Math.min(r, 1));
      if (r > 1) h -= (r - 1) * 3.2;
      return Math.max(h, -1.8);
    }
    function groundHeight(x, z) {
      let h = -9;
      for (const isl of ISLANDS) h = Math.max(h, islandH(isl, x, z));
      return h;
    }
    function waveH(x, z, t) {
      return Math.sin(x * 0.35 + t * 1.3) * 0.1 + Math.sin(z * 0.42 - t * 1.1) * 0.08 + Math.sin((x + z) * 0.8 + t * 2.1) * 0.035;
    }

    /* ---------------- shared uniforms ---------------- */
    const U = {
      uTime: { value: 0 },
      uHealth: { value: 0 },
      uFogColor: { value: C(0x9a988a) },
      uFogNear: { value: 30 },
      uFogFar: { value: 170 },
      uCamPos: { value: new V3() },
      uSunDir: { value: SUN_OFF.clone().normalize() },
      uHeal: { value: new THREE.Vector4(0, 0, 0, 0) }
    };

    /* ---------------- sky ---------------- */
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uTime: U.uTime, uHealth: U.uHealth, uSunDir: U.uSunDir,
        uZenA: { value: C(0x6f7a82) }, uZenB: { value: C(0x5cb6e6) },
        uHorA: { value: C(0xa6a292) }, uHorB: { value: C(0xf7dfbf) }
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }`,
      fragmentShader: `
        uniform float uTime, uHealth; uniform vec3 uSunDir, uZenA, uZenB, uHorA, uHorB; varying vec3 vDir;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y); }
        float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.07; a*=.5; } return v; }
        void main(){
          vec3 d = normalize(vDir);
          float y = clamp(d.y, -0.1, 1.);
          vec3 zen = mix(uZenA, uZenB, uHealth), hor = mix(uHorA, uHorB, uHealth);
          vec3 col = mix(hor, zen, pow(smoothstep(0., .55, y), .7));
          float sd = max(dot(d, normalize(uSunDir)), 0.);
          col += vec3(1.,.82,.55) * (pow(sd, 8.) * .35 + pow(sd, 400.) * 3.) * mix(.4, 1., uHealth);
          // clouds
          vec2 cp = d.xz / (d.y + .18) * 1.3 + vec2(uTime * .012, 0.);
          float c = smoothstep(.5, .85, fbm(cp));
          vec3 cc = mix(vec3(.62,.62,.58), vec3(1.,.93,.86), uHealth);
          col = mix(col, cc, c * smoothstep(.02, .25, y) * mix(.85, .6, uHealth));
          // pollution haze band
          col = mix(col, vec3(.55,.53,.46), (1. - uHealth) * .35 * (1. - smoothstep(0., .4, y)));
          gl_FragColor = vec4(col, 1.);
        }`
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat);
    sky.renderOrder = -10;
    scene.add(sky);

    /* ---------------- Abu Dhabi skyline backdrop ---------------- */
    const SKY_W = 150, SKY_H = SKY_W * (META.skyline.h / META.skyline.w), V0 = 0.235;
    const skylineGeo = new THREE.PlaneGeometry(SKY_W, SKY_H * (1 - V0), 1, 1);
    skylineGeo.translate(0, (SKY_H * (1 - V0)) / 2, 0);
    {
      const uv = skylineGeo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setY(i, V0 + uv.getY(i) * (1 - V0));
    }
    const skylineMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false,
      uniforms: { map: { value: TEX.skyline }, uHealth: U.uHealth, uFogColor: U.uFogColor },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `
        uniform sampler2D map; uniform float uHealth; uniform vec3 uFogColor; varying vec2 vUv;
        void main(){
          vec4 c = texture2D(map, vUv);
          float edge = smoothstep(0., .16, vUv.x) * smoothstep(1., .84, vUv.x);
          float top = smoothstep(1., .82, vUv.y);
          float bot = smoothstep(${V0.toFixed(3)}, ${(V0 + 0.03).toFixed(3)}, vUv.y);
          float l = dot(c.rgb, vec3(.299,.587,.114));
          vec3 col = mix(c.rgb, vec3(l) * vec3(.95,.93,.85), (1. - uHealth) * .8);
          col = mix(uFogColor, col, mix(.42, .95, uHealth));
          gl_FragColor = vec4(col, edge * top * mix(.85, 1., bot));
        }`
    });
    const skyline = new THREE.Mesh(skylineGeo, skylineMat);
    skyline.position.set(0, -0.6, -118);
    skyline.renderOrder = -5;
    scene.add(skyline);

    /* ---------------- seabed ---------------- */
    const seabedGeo = new THREE.PlaneGeometry(420, 260, 140, 90);
    seabedGeo.rotateX(-Math.PI / 2);
    {
      const p = seabedGeo.attributes.position; const cols = [];
      const sandC = C(0xcbb38a), deepC = C(0x51706b);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i);
        let shore = 99;
        for (const isl of ISLANDS) { const k = Math.hypot((x - isl.x) / isl.rx, (z - isl.z) / isl.rz); shore = Math.min(shore, (k - 1) * Math.min(isl.rx, isl.rz)); }
        const depth = smooth(0, 12, shore);
        p.setY(i, -1.2 - depth * 1.6 + (noise2(x * 0.3, z * 0.3) - 0.5) * 0.5);
        const c = sandC.clone().lerp(deepC, depth * 0.85);
        cols.push(c.r, c.g, c.b);
      }
      seabedGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      seabedGeo.computeVertexNormals();
    }
    const seabed = new THREE.Mesh(seabedGeo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    seabed.receiveShadow = true;
    scene.add(seabed);

    /* ---------------- water ---------------- */
    const islU = ISLANDS.map((i) => new THREE.Vector4(i.x, i.z, i.rx, i.rz));
    const waterMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true,
      uniforms: Object.assign({}, U, {
        uIsl: { value: islU },
        uDeepA: { value: C(0x3a4430) }, uDeepB: { value: C(0x0a7a99) },
        uShalA: { value: C(0x6b7149) }, uShalB: { value: C(0x34d8cf) },
        uSkyA: { value: C(0x9fa39a) }, uSkyB: { value: C(0xcdeaf3) }
      }),
      vertexShader: `
        uniform float uTime; varying vec3 vW; varying vec3 vN;
        float wh(vec2 p, float t){ return sin(p.x*.35+t*1.3)*.1 + sin(p.y*.42-t*1.1)*.08 + sin((p.x+p.y)*.8+t*2.1)*.035 + sin(p.x*1.7-p.y*1.3+t*2.7)*.018; }
        void main(){
          vec4 w = modelMatrix*vec4(position,1.);
          float h = wh(w.xz, uTime); float e = .2;
          float hx = wh(w.xz+vec2(e,0.), uTime) - h, hz = wh(w.xz+vec2(0.,e), uTime) - h;
          vN = normalize(vec3(-hx/e, 1., -hz/e));
          w.y += h; vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w;
        }`,
      fragmentShader: `
        uniform float uTime, uHealth, uFogNear, uFogFar; uniform vec3 uFogColor, uCamPos, uSunDir;
        uniform vec4 uIsl[4]; uniform vec4 uHeal;
        uniform vec3 uDeepA, uDeepB, uShalA, uShalB, uSkyA, uSkyB;
        varying vec3 vW; varying vec3 vN;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y); }
        float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }
        void main(){
          vec2 p = vW.xz;
          float d = 1e4;
          for(int i=0;i<4;i++){ vec2 q=(p-uIsl[i].xy)/uIsl[i].zw; d=min(d,(length(q)-1.)*min(uIsl[i].z,uIsl[i].w)); }
          d += (fbm(p*.5)-.5)*.9;
          vec3 N = normalize(vN + vec3(n(p*2.6+uTime*.5)-.5, 0., n(p*2.4-uTime*.45)-.5)*.35);
          vec3 V = normalize(uCamPos - vW);
          float dT = smoothstep(0., 10., d);
          vec3 col = mix(mix(uShalA,uShalB,uHealth), mix(uDeepA,uDeepB,uHealth), dT);
          // caustic light
          float c = pow(abs(sin(p.x*1.2 + sin(p.y*1.1+uTime)*1.3) * sin(p.y*1.35 + sin(p.x*.9-uTime*.8)*1.4)), 5.);
          col += c * (1.-dT) * .22 * mix(.25, 1., uHealth);
          float fres = pow(1. - max(dot(N,V),0.), 4.);
          col = mix(col, mix(uSkyA,uSkyB,uHealth), clamp(fres*.75, 0., 1.));
          vec3 H = normalize(normalize(uSunDir) + V);
          float nh = max(dot(N,H),0.);
          col += vec3(1.,.93,.78) * pow(nh, 280.) * mix(.5, 1.7, uHealth);
          col += vec3(1.,.97,.9) * step(.99, n(p*7.+uTime*1.3)) * pow(nh, 24.) * 1.4 * uHealth;
          // pollution: scum + oil sheen
          float pol = 1. - uHealth;
          float scum = smoothstep(.52, .74, fbm(p*.22 + vec2(uTime*.015, uTime*.006)));
          vec3 oil = .5 + .5*cos(6.2831*(fbm(p*.7+uTime*.02)*2. + vec3(0.,.33,.67)));
          col = mix(col, mix(vec3(.24,.23,.14), oil*.55, .3), scum*pol*.7);
          // shoreline foam (softened to avoid harsh glare)
          float band = smoothstep(1.35, 0., d) * (.45 + .55*sin(d*6.0 - uTime*2.2 + fbm(p*1.4)*5.));
          float fN = smoothstep(.46, .76, n(p*2.6 + uTime*.35));
          float foam = clamp(band*fN*1.15 + smoothstep(.22, -.08, d) * (.45 + .55*fN), 0., 1.);
          col = mix(col, vec3(.84,.88,.90) * mix(.62, .94, uHealth), foam*.58);
          // healing wave
          float hd = length(p - uHeal.xy);
          col += vec3(.45,1.,.75) * smoothstep(1.8, 0., abs(hd - uHeal.z)) * uHeal.w * 1.6;
          float a = mix(.56, .91, dT);
          a = max(a, foam*.72); a = mix(a, .95, pol*.35);
          float dist = length(uCamPos - vW);
          col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, dist));
          gl_FragColor = vec4(col, a);
        }`
    });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(420, 234, 210, 120).rotateX(-Math.PI / 2), waterMat);
    water.renderOrder = 2;
    scene.add(water);

    /* ---------------- islands ---------------- */
    const islandMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
    const islandMeshes = [];
    function buildIsland(isl, seed) {
      const geo = new THREE.PlaneGeometry(isl.rx * 2.9, isl.rz * 2.9, Math.round(isl.rx * 9), Math.round(isl.rz * 9));
      geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position;
      const dry = [], lush = [];
      const wet = C(0x8a7350), sand = C(0xe6d2a2), sand2 = C(0xd8bf8a), mud = C(0x6f5a3c), grass = C(0x6fae4f), grass2 = C(0x3f8a45), dead = C(0x9c8a5a);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) + isl.x, z = p.getZ(i) + isl.z;
        const hh = islandH(isl, x, z);
        p.setY(i, hh);
        const nz = noise2(x * 0.5 + seed, z * 0.5);
        const base = sand.clone().lerp(sand2, noise2(x * 1.7, z * 1.7));
        let c = base.clone();
        if (hh < 0.12) c.lerp(wet, smooth(0.12, -0.05, hh));
        if (hh < -0.1) c.lerp(mud, smooth(-0.1, -0.6, hh));
        const top = smooth(0.2, 0.45, hh);
        const dc = c.clone().lerp(dead, top * smooth(0.45, 0.75, nz) * 0.7);
        const lc = c.clone().lerp(grass.clone().lerp(grass2, noise2(x * 2.3, z * 2.3)), top * smooth(0.35, 0.65, nz));
        dry.push(dc.r, dc.g, dc.b); lush.push(lc.r, lc.g, lc.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(dry.slice(), 3));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, islandMat);
      mesh.position.set(isl.x, 0, isl.z);
      mesh.receiveShadow = true;
      mesh.userData = { dry: new Float32Array(dry), lush: new Float32Array(lush) };
      scene.add(mesh);
      return mesh;
    }
    ISLANDS.forEach((isl, i) => islandMeshes.push(buildIsland(isl, i * 13.7)));
    // Background islands (simple)
    BG_ISLANDS.forEach((isl, i) => {
      const geo = new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: 0xcdb487 }));
      m.scale.set(isl.rx, 0.7, isl.rz);
      m.position.set(isl.x, -0.25, isl.z);
      scene.add(m);
    });

    /* ---------------- procedural mangroves ---------------- */
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x8a7f4a, roughness: 0.8, vertexColors: true });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x8a7f4a, roughness: 0.8, vertexColors: true });
    const LEAF_A = [C(0x8a7d48), C(0x7a6e45)], LEAF_B = [C(0x3f9e45), C(0x2f8a52)];

    function makeMangroveVariant(rng) {
      const wood = [], leaves = [];
      const trunkH = 2.0 + rng() * 1.4;
      const lean = (rng() - 0.5) * 0.8;
      const hub = 1.0 + rng() * 0.4;
      const top = new V3(lean, hub + trunkH, (rng() - 0.5) * 0.4);
      const trunk = new THREE.CatmullRomCurve3([new V3(0, hub - 0.2, 0), new V3(lean * 0.3, hub + trunkH * 0.5, 0), top]);
      wood.push(new THREE.TubeGeometry(trunk, 8, 0.2 + rng() * 0.06, 6, false).toNonIndexed());
      // prop roots
      const nR = 7 + Math.floor(rng() * 4);
      for (let i = 0; i < nR; i++) {
        const a = (i / nR) * Math.PI * 2 + rng() * 0.5;
        const reach = 1.2 + rng() * 1.1;
        const sy = hub - 0.1 + rng() * 0.7;
        const p0 = new V3((rng() - 0.5) * 0.1, sy, (rng() - 0.5) * 0.1);
        const p1 = new V3(Math.cos(a) * reach * 0.55, sy + 0.25 + rng() * 0.3, Math.sin(a) * reach * 0.5);
        const p2 = new V3(Math.cos(a) * reach, -0.35, Math.sin(a) * reach * 0.85);
        wood.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p0, p1, p2), 8, 0.055 + rng() * 0.03, 5, false).toNonIndexed());
      }
      // branches + canopy
      const tips = [top.clone()];
      const nB = 3 + Math.floor(rng() * 3);
      for (let i = 0; i < nB; i++) {
        const t = 0.5 + rng() * 0.45;
        const s = trunk.getPoint(t);
        const a = rng() * Math.PI * 2;
        const len = 1.1 + rng() * 1.2;
        const e = new V3(s.x + Math.cos(a) * len, s.y + 0.6 + rng() * 0.9, s.z + Math.sin(a) * len * 0.8);
        const m = s.clone().lerp(e, 0.5); m.y += 0.25;
        wood.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(s, m, e), 6, 0.08, 5, false).toNonIndexed());
        tips.push(e);
      }
      const center = new V3();
      tips.forEach((t) => center.add(t));
      center.divideScalar(tips.length);
      center.y += 0.5;
      const dark = C(0x7a7a7a), light = C(0xffffff);
      tips.forEach((tp, i) => {
        const n = i === 0 ? 2 : 1 + Math.floor(rng() * 2);
        for (let k = 0; k < n; k++) {
          const r = 0.85 + rng() * 0.6;
          const g = new THREE.IcosahedronGeometry(r, 1);
          const pos = g.attributes.position;
          for (let v = 0; v < pos.count; v++) {
            const j = 1 + (hash2(pos.getX(v) * 3.1 + i, pos.getZ(v) * 2.7 + k) - 0.5) * 0.35;
            pos.setXYZ(v, pos.getX(v) * j, pos.getY(v) * j, pos.getZ(v) * j);
          }
          g.scale(1.35, 0.78, 1.2);
          g.translate(tp.x + (rng() - 0.5) * 0.8 - center.x, tp.y + 0.35 + (rng() - 0.3) * 0.5 - center.y, tp.z + (rng() - 0.5) * 0.6 - center.z);
          g.computeVertexNormals();
          const cols = [];
          const nrm = g.attributes.normal;
          for (let v = 0; v < pos.count; v++) {
            const c = dark.clone().lerp(light, clamp(nrm.getY(v) * 0.5 + 0.5, 0, 1));
            cols.push(c.r * 1.1, c.g * 1.1, c.b * 1.1);
          }
          g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
          leaves.push(g);
        }
      });
      return { wood: X.mergeGeometries(wood), leaves: X.mergeGeometries(leaves), center };
    }
    const treeRng = mulberry32(7);
    const VARIANTS = Array.from({ length: 12 }, () => makeMangroveVariant(treeRng));
    const trees = [];
    function addTree(x, z, scale, opts = {}) {
      const v = VARIANTS[Math.floor(treeRng() * VARIANTS.length)];
      const g = new THREE.Group();
      const gy = opts.y !== undefined ? opts.y : Math.max(groundHeight(x, z), -0.4);
      g.position.set(x, gy, z);
      g.rotation.y = treeRng() * Math.PI * 2;
      g.scale.setScalar(scale);
      const w = new THREE.Mesh(v.wood, woodMat);
      const baseLeafMat = treeRng() < 0.5 ? leafMat : leafMat2;
      const ownLeafMat = opts.noShadow ? baseLeafMat : baseLeafMat.clone();
      const l = new THREE.Mesh(v.leaves, ownLeafMat);
      l.position.copy(v.center);
      w.castShadow = l.castShadow = !opts.noShadow;
      w.receiveShadow = true;
      g.add(w, l);
      scene.add(g);
      const t = { group: g, leaves: l, leafMat: ownLeafMat, baseLeafMat, canFade: !opts.noShadow, opacity: 1, phase: treeRng() * 10, grow: opts.grow ? 0 : 1, growTarget: 1 };
      trees.push(t);
      return t;
    }

    const AVOID = [];
    MISSIONS.forEach((m) => { AVOID.push(m.search, m.target); });
    const farFrom = (x, z, d) => AVOID.every((a) => Math.hypot(a.x - x, a.z - z) > d);
    ISLANDS.forEach((isl, i) => {
      const n = 9;
      let placed = 0, tries = 0;
      while (placed < n && tries < 200) {
        tries++;
        const a = treeRng() * Math.PI * 2;
        // prefer the back half (away from camera) so props stay visible
        if (Math.sin(a) > 0.35 && treeRng() < 0.8) continue;
        const r = 0.5 + treeRng() * 0.42;
        const x = isl.x + Math.cos(a) * isl.rx * r, z = isl.z + Math.sin(a) * isl.rz * r;
        if (!farFrom(x, z, 3.2)) continue;
        if (trees.some((t) => Math.hypot(t.group.position.x - x, t.group.position.z - z) < 2.6)) continue;
        addTree(x, z, 0.85 + treeRng() * 0.45);
        placed++;
      }
    });
    // Far mangrove belts on background islands
    BG_ISLANDS.forEach((isl) => {
      const n = Math.round(isl.rx * 0.9);
      for (let i = 0; i < n; i++) {
        const a = treeRng() * Math.PI * 2, r = Math.sqrt(treeRng()) * 0.8;
        addTree(isl.x + Math.cos(a) * isl.rx * r, isl.z + Math.sin(a) * isl.rz * r, 1.2 + treeRng() * 0.8, { y: 0, noShadow: true });
      }
    });

    // Pneumatophores (breathing roots)
    {
      const geo = new THREE.ConeGeometry(0.035, 0.5, 4); geo.translate(0, 0.25, 0);
      const count = 1100;
      const inst = new THREE.InstancedMesh(geo, woodMat, count);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new V3(), p = new V3(), e = new THREE.Euler();
      let k = 0, guard = 0;
      while (k < count && guard < 40000) {
        guard++;
        const isl = ISLANDS[Math.floor(treeRng() * 4)];
        const a = treeRng() * Math.PI * 2, r = 0.75 + treeRng() * 0.45;
        const x = isl.x + Math.cos(a) * isl.rx * r, z = isl.z + Math.sin(a) * isl.rz * r;
        const hh = groundHeight(x, z);
        if (hh < -0.55 || hh > 0.3) continue;
        if (!farFrom(x, z, 1.6)) continue;
        e.set((treeRng() - 0.5) * 0.25, 0, (treeRng() - 0.5) * 0.25);
        q.setFromEuler(e);
        const sc = 0.6 + treeRng() * 0.8;
        s.set(sc, sc * (0.8 + treeRng() * 0.6), sc);
        p.set(x, hh - 0.05, z);
        m4.compose(p, q, s);
        inst.setMatrixAt(k++, m4);
      }
      inst.count = k;
      inst.castShadow = true;
      scene.add(inst);
    }

    /* ---------------- boardwalk & lanterns ---------------- */
    const plankMat = new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.85 });
    const lanternMats = [];
    {
      const bw = new THREE.Group();
      const start = new V3(-27.5, 0, 1.2), end = new V3(-22.5, 0, 9.5);
      const dir = end.clone().sub(start); const len = dir.length(); dir.normalize();
      const ang = Math.atan2(dir.x, dir.z);
      const nP = Math.round(len / 0.45);
      for (let i = 0; i < nP; i++) {
        const t = i / nP;
        const pos = start.clone().lerp(end, t);
        const plank = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.36), plankMat);
        plank.position.set(pos.x, 0.42 + Math.max(0, groundHeight(pos.x, pos.z)) * 0.6, pos.z);
        plank.rotation.y = ang;
        plank.rotation.z = (hash2(i, 3) - 0.5) * 0.04;
        plank.castShadow = plank.receiveShadow = true;
        bw.add(plank);
      }
      for (let i = 0; i <= 4; i++) {
        const pos = start.clone().lerp(end, i / 4);
        [-1, 1].forEach((side) => {
          const off = new V3(Math.cos(ang) * 0.85 * side, 0, -Math.sin(ang) * 0.85 * side);
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 6), plankMat);
          post.position.set(pos.x + off.x, 0.1, pos.z + off.z);
          post.castShadow = true;
          bw.add(post);
          if (i % 2 === 0 && side === 1) {
            const lm = new THREE.MeshStandardMaterial({ color: 0x332a1a, emissive: 0xffb84d, emissiveIntensity: 0 });
            lanternMats.push(lm);
            const lan = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), lm);
            lan.position.set(pos.x + off.x, 1.3, pos.z + off.z);
            bw.add(lan);
          }
        });
      }
      scene.add(bw);
    }

    /* ---------------- sprite helpers ---------------- */
    const spriteMats = [];
    const PX = 2.45 / META.idle.oh; // world units per original pixel
    function makeSprite(key, o = {}) {
      const m = META[key], tex = TEX[key];
      const aspect = m.w / m.h;
      const h = o.height || (o.width ? o.width / aspect : m.oh * PX);
      const w = o.width || h * aspect;
      const geo = new THREE.PlaneGeometry(w, h);
      geo.translate(o.centerX ? 0 : 0, h / 2 - (o.anchorY || 0) * h, 0);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, fog: true, depthWrite: true });
      if (!o.noTint) spriteMats.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = o.under ? 1 : 3;
      if (o.shadow !== false) {
        mesh.castShadow = true;
        mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
      }
      mesh.userData.w = w; mesh.userData.h = h;
      return mesh;
    }
    const blobTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
      gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    function makeBlob(w, d, opacity = 0.6) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity }));
      m.renderOrder = 2.5;
      scene.add(m);
      return m;
    }

    /* ---------------- markers ---------------- */
    function makeRing(color, size) {
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: C(color) }, uTime: U.uTime, uOpacity: { value: 1 }, uPhase: { value: Math.random() } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `uniform vec3 uColor; uniform float uTime, uOpacity, uPhase; varying vec2 vUv;
          void main(){ vec2 p = vUv-.5; float r = length(p)*2.; float t = fract(uTime*.55+uPhase);
            float ring = smoothstep(.07, 0., abs(r-.82)); float inner = smoothstep(1., .1, r)*.16;
            float pulse = smoothstep(.07, 0., abs(r-t))*(1.-t);
            float dash = .6 + .4*step(.5, fract(atan(p.y,p.x)*3.183 + uTime*.4));
            gl_FragColor = vec4(uColor*1.7, (ring*dash + inner + pulse*.9)*uOpacity*smoothstep(1.,.95,r)); }`
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), mat);
      m.renderOrder = 4;
      scene.add(m);
      return m;
    }
    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uTime: U.uTime, uColor: { value: C(0xfff0b0) }, uOpacity: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uTime, uOpacity; uniform vec3 uColor; varying vec2 vUv;
        void main(){ float fade = pow(1.-vUv.y, 1.6); float stripes = .65 + .35*sin(vUv.y*40. - uTime*5.);
          float edge = pow(sin(vUv.x*3.14159), 2.);
          gl_FragColor = vec4(uColor*1.6, fade*stripes*.55*uOpacity*(.35+.65*edge)); }`
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 26, 24, 1, true).translate(0, 13, 0), beamMat);
    beam.renderOrder = 5;
    scene.add(beam);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshStandardMaterial({ color: 0xffd76a, emissive: 0xffb020, emissiveIntensity: 2.2, metalness: 0.4, roughness: 0.3 }));
    scene.add(gem);

    /* ---------------- particles ---------------- */
    class Particles {
      constructor(max, additive) {
        this.max = max;
        this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
        this.size = new Float32Array(max); this.alpha = new Float32Array(max);
        this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
        this.grav = new Float32Array(max); this.drag = new Float32Array(max); this.baseSize = new Float32Array(max); this.grow = new Float32Array(max);
        this.floor = new Float32Array(max); this.wob = new Float32Array(max);
        this.cursor = 0;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
        g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
        g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
        g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
        this.geo = g;
        this.mat = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
          uniforms: { uPx: { value: 600 } },
          vertexShader: `attribute vec3 aColor; attribute float aSize, aAlpha; uniform float uPx; varying vec3 vC; varying float vA;
            void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = aSize*uPx/max(-mv.z, .1); gl_Position = projectionMatrix*mv; }`,
          fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5, .05, d)*vA; if(a < .01) discard; gl_FragColor = vec4(vC, a); }`
        });
        this.points = new THREE.Points(g, this.mat);
        this.points.frustumCulled = false;
        this.points.renderOrder = 6;
        scene.add(this.points);
      }
      spawn(o) {
        const i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
        this.pos[i * 3] = o.x; this.pos[i * 3 + 1] = o.y; this.pos[i * 3 + 2] = o.z;
        this.vel[i * 3] = o.vx || 0; this.vel[i * 3 + 1] = o.vy || 0; this.vel[i * 3 + 2] = o.vz || 0;
        const c = o.color; this.col[i * 3] = c.r; this.col[i * 3 + 1] = c.g; this.col[i * 3 + 2] = c.b;
        this.life[i] = this.maxLife[i] = o.life || 1;
        this.baseSize[i] = o.size || 0.3; this.grav[i] = o.gravity || 0; this.drag[i] = o.drag || 0;
        this.grow[i] = o.grow || 0; this.floor[i] = o.floor !== undefined ? o.floor : -99; this.wob[i] = o.wobble || 0;
      }
      update(dt, t) {
        for (let i = 0; i < this.max; i++) {
          if (this.life[i] <= 0) { this.alpha[i] = 0; continue; }
          this.life[i] -= dt;
          const k = i * 3;
          this.vel[k + 1] -= this.grav[i] * dt;
          const dr = Math.exp(-this.drag[i] * dt);
          this.vel[k] *= dr; this.vel[k + 1] *= dr; this.vel[k + 2] *= dr;
          this.pos[k] += (this.vel[k] + Math.sin(t * 2 + i) * this.wob[i]) * dt;
          this.pos[k + 1] += this.vel[k + 1] * dt;
          this.pos[k + 2] += (this.vel[k + 2] + Math.cos(t * 1.7 + i) * this.wob[i]) * dt;
          if (this.pos[k + 1] < this.floor[i]) this.life[i] = 0;
          const lr = this.life[i] / this.maxLife[i];
          this.alpha[i] = Math.min(1, lr * 3) * Math.min(1, (1 - lr) * 8);
          this.size[i] = this.baseSize[i] * (1 + (1 - lr) * this.grow[i]);
        }
        const a = this.geo.attributes;
        a.position.needsUpdate = a.aColor.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true;
      }
    }
    const fxAdd = new Particles(1400, true);
    const fxNorm = new Particles(1400, false);
    const COL = { white: C(0xf2fbff), foam: C(0xdff6ff), gold: C(0xffd27a), green: C(0x7dffb0), leaf: C(0x58c464), smog: C(0x6f6a58), fire: C(0xd6ff8a), aqua: C(0x7ff3ff), pink: C(0xff9ec4), brown: C(0x6b5a3a) };
    function burst(x, y, z, n, color, o = {}) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = (o.speed || 3) * (0.4 + Math.random() * 0.8);
        (o.normal ? fxNorm : fxAdd).spawn({
          x: x + (Math.random() - 0.5) * (o.spread || 0.4), y: y + (Math.random() - 0.5) * (o.spread || 0.4), z: z + (Math.random() - 0.5) * (o.spread || 0.4),
          vx: Math.cos(a) * s, vy: (o.up || 3) * (0.5 + Math.random()), vz: Math.sin(a) * s * 0.6,
          color, size: (o.size || 0.25) * (0.6 + Math.random() * 0.8), life: (o.life || 1.2) * (0.6 + Math.random() * 0.6),
          gravity: o.gravity !== undefined ? o.gravity : 4, drag: o.drag || 1.2, grow: o.grow || 0, floor: o.floor
        });
      }
    }
    function splash(x, z, n = 14, power = 1) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = (0.8 + Math.random() * 1.6) * power;
        fxNorm.spawn({ x: x + Math.cos(a) * 0.2, y: 0.15, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * s, vy: (2 + Math.random() * 2.5) * power, vz: Math.sin(a) * s * 0.7, color: COL.white, size: 0.14 + Math.random() * 0.12, life: 0.9, gravity: 9.8, drag: 0.5, floor: 0 });
      }
    }

    /* ---------------- player ---------------- */
    const player = {
      x: params.has('x') ? +params.get('x') : -26, z: params.has('z') ? +params.get('z') : 11, y: 0,
      vx: 0, vz: 0, facing: 1, heading: 0, angVel: 0, kayakFlip: 1, paddlePhase: 1, lastPaddleFrame: 1,
      landDir: 'side', // 'side' | 'front' | 'back'
      onLand: false, pose: 'kayak', walkT: 0, hop: 0, paddleT: 0, stepT: 0,
      group: new THREE.Group(), sprites: {}
    };
    scene.add(player.group);
    const hasKayakAnim = !!TEX.kayakSide0 && !!TEX.kayakFront0 && !!TEX.kayakBack0;
    const hasLandDirs = !!TEX.walkFront0 && !!TEX.walkBack0;
    const playerDefs = [
      ['kayak', { width: META.kayak.ow * PX, anchorY: 0.24 }],
      ['idle'], ['walk0'], ['walk1'], ['walk2'], ['fix'], ['celebrate'], ['search', { height: 1.75 }]
    ];
    if (hasLandDirs) {
      for (let i = 0; i < 3; i++) {
        playerDefs.push([`walkFront${i}`, { height: 2.45 }]);
        playerDefs.push([`walkBack${i}`, { height: 2.45 }]);
      }
    }
    if (hasKayakAnim) {
      for (let i = 0; i < 3; i++) {
        playerDefs.push([`kayakSide${i}`, { width: 4.35, anchorY: META[`kayakSide${i}`].ay ?? 0.23 }]);
        playerDefs.push([`kayakFront${i}`, { width: 4.15, anchorY: META[`kayakFront${i}`].ay ?? 0.13 }]);
        playerDefs.push([`kayakBack${i}`, { width: 4.15, anchorY: META[`kayakBack${i}`].ay ?? 0.13 }]);
      }
    }
    playerDefs.forEach(([k, o]) => {
      const s = makeSprite(k, o || {});
      s.visible = false;
      player.group.add(s);
      player.sprites[k] = s;
    });
    const playerBlob = makeBlob(2.2, 1.0, 0.55);
    const kayakWake = makeBlob(5, 1.4, 0.0);
    kayakWake.material.color.set(0xffffff);
    kayakWake.material.blending = THREE.AdditiveBlending;

    // pop-up tool sprites
    const toolPop = {};
    ['wrench', 'cutter', 'net', 'sapling'].forEach((k) => {
      const s = makeSprite(k, { height: 1.15, shadow: false, noTint: true });
      s.visible = false;
      scene.add(s);
      toolPop[k] = s;
    });
    let popAnim = null;

    /* ---------------- mission props ---------------- */
    const props = {};
    // Station
    {
      const t = MISSIONS[0].target;
      const gy = groundHeight(t.x, t.z);
      props.stationBroken = makeSprite('stationBroken', { height: 3.6 });
      props.stationRepaired = makeSprite('stationRepaired', { height: 3.6 });
      [props.stationBroken, props.stationRepaired].forEach((s) => { s.position.set(t.x, gy - 0.05, t.z - 1.4); scene.add(s); });
      props.stationRepaired.visible = false;
      props.stationSmoke = { x: t.x - 0.6, y: gy + 2.4, z: t.z - 1.3 };
    }
    // Trapped turtle
    {
      const t = MISSIONS[1].target;
      props.turtleTrapped = makeSprite('turtleTrapped', { width: 2.6, under: true, anchorY: 0.45 });
      props.turtleFree = makeSprite('turtleFree', { width: 2.5, under: true, anchorY: 0.45 });
      props.turtleTrapped.position.set(t.x, 0, t.z);
      props.turtleFree.position.set(t.x, 0, t.z);
      props.turtleFree.visible = false;
      scene.add(props.turtleTrapped, props.turtleFree);
      props.turtleBlob = makeBlob(2.6, 1.2, 0.35);
      props.turtle = { free: false, t: 0, x: t.x, z: t.z, facing: 1 };
    }
    // Plastic on roots
    {
      const t = MISSIONS[2].target;
      const gy = groundHeight(t.x, t.z);
      props.plastic = makeSprite('plastic', { width: 3.4 });
      props.plastic.position.set(t.x, gy - 0.15, t.z - 0.6);
      scene.add(props.plastic);
      props.plasticScale = 1;
    }
    // Planting plot
    {
      const t = MISSIONS[3].target;
      const gy = groundHeight(t.x, t.z);
      const plot = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x4e3b26, roughness: 1, transparent: true, opacity: 0.85 }));
      plot.scale.set(1.3, 1, 0.8);
      plot.position.set(t.x, gy + 0.03, t.z);
      plot.receiveShadow = true;
      scene.add(plot);
      props.stakes = [];
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 5), plankMat);
        st.position.set(t.x + Math.cos(a) * 1.8, gy + 0.3, t.z + Math.sin(a) * 1.0);
        st.castShadow = true;
        scene.add(st);
        props.stakes.push(st);
      }
      props.plotSpots = Array.from({ length: 5 }, (_, i) => ({ x: t.x + Math.cos((i / 5) * Math.PI * 2 + 0.6) * 1.4, z: t.z + Math.sin((i / 5) * Math.PI * 2 + 0.6) * 0.75 }));
      props.planted = [];
    }
    // Search props
    function addSearchProp(m) {
      const s = m.search;
      const gy = groundHeight(s.x, s.z);
      const g = new THREE.Group();
      g.position.set(s.x, gy, s.z - 0.6);
      if (s.prop === 'crate') {
        const tex = (() => {
          const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
          x.fillStyle = '#8b6338'; x.fillRect(0, 0, 128, 128);
          for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#7a5530' : '#946b3e'; x.fillRect(0, i * 32, 128, 30); }
          x.strokeStyle = '#4a3018'; x.lineWidth = 8; x.strokeRect(4, 4, 120, 120);
          x.beginPath(); x.moveTo(8, 8); x.lineTo(120, 120); x.stroke();
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
        })();
        const crate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
        crate.position.y = 0.42; crate.rotation.y = 0.4; crate.rotation.z = 0.06;
        crate.castShadow = crate.receiveShadow = true;
        const lid = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.1, 0.95), new THREE.MeshStandardMaterial({ map: tex }));
        lid.position.set(0.1, 0.92, 0.05); lid.rotation.set(0.1, 0.55, -0.15); lid.castShadow = true;
        g.add(crate, lid);
        g.userData.lid = lid;
      } else if (s.prop === 'post') {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 2.4, 8), plankMat);
        post.position.y = 1.0; post.rotation.z = 0.1; post.castShadow = true;
        const rope = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 6, 14), new THREE.MeshStandardMaterial({ color: 0xc9a86a }));
        rope.rotation.x = Math.PI / 2; rope.position.y = 1.5;
        const sign = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.06), plankMat);
        sign.position.set(0.15, 1.9, 0.18); sign.rotation.z = -0.08; sign.castShadow = true;
        g.add(post, rope, sign);
      } else if (s.prop === 'roots') {
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2;
          const c = new THREE.QuadraticBezierCurve3(new V3(0, 0.9, 0), new V3(Math.cos(a) * 0.7, 1.1, Math.sin(a) * 0.5), new V3(Math.cos(a) * 1.3, -0.2, Math.sin(a) * 0.9));
          const r = new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.07, 5), woodMat);
          r.castShadow = true;
          g.add(r);
        }
        const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 1.2, 7), woodMat);
        stump.position.y = 0.6; stump.castShadow = true;
        g.add(stump);
      } else if (s.prop === 'nursery') {
        g.userData.saps = [];
        for (let i = 0; i < 3; i++) {
          const sp = makeSprite('sapling', { height: 1.05 });
          sp.position.set((i - 1) * 0.75, 0, (i % 2) * 0.3);
          g.add(sp);
          g.userData.saps.push(sp);
        }
      }
      scene.add(g);
      return g;
    }
    MISSIONS.forEach((m) => { m.propGroup = addSearchProp(m); });

    /* ---------------- interaction nodes ---------------- */
    const nodes = [];
    MISSIONS.forEach((m, i) => {
      const sy = Math.max(groundHeight(m.search.x, m.search.z), 0) + 0.06;
      const ty = m.id === 'turtle' ? 0.24 : Math.max(groundHeight(m.target.x, m.target.z), 0) + 0.06;
      m.sNode = { type: 'search', m, mi: i, x: m.search.x, z: m.search.z, y: sy, r: 2.6, ring: makeRing(0x47d7ff, 3.4) };
      m.tNode = { type: 'restore', m, mi: i, x: m.target.x, z: m.target.z, y: ty, r: m.id === 'turtle' ? 4.0 : 3.4, ring: makeRing(0xffc444, 4.2) };
      m.sNode.ring.position.set(m.search.x, sy, m.search.z);
      m.tNode.ring.position.set(m.target.x, ty, m.target.z);
      nodes.push(m.sNode, m.tNode);
    });

    /* ---------------- wildlife ---------------- */
    const wild = { fish: [], flamingos: [], heron: null, ray: null, gulls: [] };
    // Fish schools (appear after station repair)
    const SCHOOLS = [
      { cx: -20, cz: 9, ax: 10, az: 3, sp: 0.22 },
      { cx: 4, cz: 12, ax: 12, az: 2.5, sp: 0.18 },
      { cx: 25, cz: 9, ax: 8, az: 3, sp: 0.25 },
      { cx: -2, cz: -12, ax: 14, az: 2.5, sp: 0.15 }
    ];
    SCHOOLS.forEach((sc, si) => {
      for (let i = 0; i < 5; i++) {
        const s = makeSprite(i % 2 ? 'fish1' : 'fish0', { width: 1.0 + Math.random() * 0.3, under: true, shadow: false });
        s.material.color.set(0xaee8f0);
        s.material.userData.custom = true;
        s.material.opacity = 0;
        s.visible = false;
        scene.add(s);
        wild.fish.push({ s, sc, off: new V3((Math.random() - 0.5) * 3, -0.55 - Math.random() * 0.4, (Math.random() - 0.5) * 2), ph: si * 2 + i * 0.4, a: 0 });
      }
    });
    // Flamingos & heron (after roots cleared)
    [[23.8, -1.2], [25.6, 0.6], [24.6, 2.2], [26.4, -2.6]].forEach(([x, z], i) => {
      const s = makeSprite('flamingo', { height: 2.3 });
      s.position.set(x, -0.35, z);
      s.visible = false;
      s.scale.x = i % 2 ? -1 : 1;
      scene.add(s);
      wild.flamingos.push({ s, x, z, ph: i * 1.3, a: 0, delay: i * 0.35 });
    });
    {
      const s = makeSprite('heron', { height: 1.9 });
      const x = 20.5, z = -8.5;
      s.position.set(x, Math.max(groundHeight(x, z), -0.3), z);
      s.visible = false; s.scale.x = -1;
      scene.add(s);
      wild.heron = { s, a: 0 };
    }
    // Eagle ray (after planting)
    {
      const s = makeSprite('ray', { width: 3.4, under: true, shadow: false });
      s.material.color.set(0xb8dff0);
      s.material.userData.custom = true;
      s.visible = false;
      scene.add(s);
      wild.ray = { s, a: 0 };
    }
    // Gulls (procedural, health > 40%)
    {
      const wingGeo = new THREE.BufferGeometry();
      wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.7, 0.05, 0.15, -0.7, 0.05, -0.15, 0, 0, 0, 0.7, 0.05, -0.15, 0.7, 0.05, 0.15], 3));
      wingGeo.computeVertexNormals();
      const gm = new THREE.MeshBasicMaterial({ color: 0xf5f5f0, side: THREE.DoubleSide, fog: true });
      for (let i = 0; i < 7; i++) {
        const g = new THREE.Group();
        const l = new THREE.Mesh(wingGeo, gm);
        g.add(l);
        g.visible = false;
        scene.add(g);
        wild.gulls.push({ g, mesh: l, r: 14 + Math.random() * 20, cx: (Math.random() - 0.5) * 60, cz: -10 - Math.random() * 15, h: 10 + Math.random() * 7, sp: 0.15 + Math.random() * 0.15, ph: Math.random() * 10 });
      }
    }

    // Floating trash on the water (fades with health)
    const trash = [];
    {
      const cols = [0xd8e6ee, 0x7cc4e8, 0xe7e2cf, 0xa8d8b0];
      const rng = mulberry32(99);
      for (let i = 0; i < 40; i++) {
        let x, z, ok = false, g = 0;
        while (!ok && g++ < 50) { x = (rng() - 0.5) * 92; z = -13 + rng() * 27; ok = groundHeight(x, z) < -0.6; }
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.42, 7), new THREE.MeshStandardMaterial({ color: cols[i % 4], roughness: 0.2, transparent: true, opacity: 0.9 }));
        b.rotation.z = Math.PI / 2;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 6), new THREE.MeshStandardMaterial({ color: 0x2a6ad1 }));
        cap.position.y = 0.24;
        b.add(cap);
        const grp = new THREE.Group(); grp.add(b);
        grp.position.set(x, 0, z);
        grp.rotation.y = rng() * Math.PI;
        scene.add(grp);
        trash.push({ g: grp, b, x, z, ph: rng() * 10, th: rng() * 0.9, sink: 0 });
      }
    }

    /* ---------------- post-processing ---------------- */
    const HD2D = {
      uniforms: {
        tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocusY: { value: 0.45 }, uFocusW: { value: 0.16 },
        uBlur: { value: 6 }, uSat: { value: 0.6 }, uWarm: { value: 0 }, uVig: { value: 1.1 }, uTime: U.uTime, uPol: { value: 1 }
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocusY, uFocusW, uBlur, uSat, uWarm, uVig, uTime, uPol; varying vec2 vUv;
        void main(){
          float dy = abs(vUv.y - uFocusY);
          float b = smoothstep(uFocusW, uFocusW + .38, dy) * uBlur;
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          if (b > .35) {
            vec3 acc = col; float ws = 1.;
            for (int i = 0; i < 16; i++) { float fi = float(i); float an = fi * 2.39996; float rd = sqrt((fi + .5) / 16.) * b;
              acc += texture2D(tDiffuse, vUv + vec2(cos(an), sin(an)) * rd / uRes).rgb; ws += 1.; }
            col = acc / ws;
          }
          float l = dot(col, vec3(.2126,.7152,.0722));
          col = mix(vec3(l), col, uSat);
          col *= mix(vec3(.97,.98,1.), vec3(1.06,1.,.9), uWarm);
          col = mix(col, col * vec3(1.02, .98, .86), uPol * .4);
          vec2 q = vUv - .5; col *= clamp(1. - dot(q, q) * uVig, 0., 1.);
          gl_FragColor = vec4(col, 1.);
        }`
    };
    let composer, bloomPass, hdPass;
    function buildComposer() {
      const pr = prFor();
      const rt = new THREE.WebGLRenderTarget(innerWidth * pr, innerHeight * pr, { type: THREE.HalfFloatType, samples: quality ? 4 : 0 });
      composer = new X.EffectComposer(renderer, rt);
      composer.setPixelRatio(pr);
      composer.setSize(innerWidth, innerHeight);
      composer.addPass(new X.RenderPass(scene, camera));
      hdPass = new X.ShaderPass(HD2D);
      composer.addPass(hdPass);
      bloomPass = new X.UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.55, 0.88);
      bloomPass.enabled = !!quality;
      composer.addPass(bloomPass);
      composer.addPass(new X.OutputPass());
      hdPass.uniforms.uRes.value.set(innerWidth * pr, innerHeight * pr);
    }
    buildComposer();
    function setQuality(q) {
      quality = q;
      renderer.setPixelRatio(prFor());
      renderer.setSize(innerWidth, innerHeight);
      sun.shadow.mapSize.set(q ? 2048 : 1024, q ? 2048 : 1024);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
      composer.dispose && composer.dispose();
      buildComposer();
      $('btn-quality').classList.toggle('off', !q);
    }
    function onResize() {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(prFor());
      renderer.setSize(innerWidth, innerHeight);
      composer.setPixelRatio(prFor());
      composer.setSize(innerWidth, innerHeight);
      hdPass.uniforms.uRes.value.set(innerWidth * prFor(), innerHeight * prFor());
      const pxScale = (innerHeight * prFor()) / (2 * Math.tan((camera.fov * Math.PI) / 360));
      fxAdd.mat.uniforms.uPx.value = fxNorm.mat.uniforms.uPx.value = pxScale;
    }
    window.addEventListener('resize', onResize);
    onResize();

    /* ================================================================ */
    /*  STATE / UI                                                       */
    /* ================================================================ */
    const S = {
      mode: 'loading', // title | intro | play | action | cutscene | modal | victory | free
      health: params.has('h') ? +params.get('h') : 0,
      vh: params.has('h') ? +params.get('h') / 100 : 0,
      inv: { wrench: false, cutter: false, net: false, sapling: false },
      keys: {}, joy: { x: 0, y: 0 }, actHeld: false,
      searchP: 0, action: null, cut: null, introT: 0,
      playTime: 0, zoom: 1, healT: -1,
      journalOpen: true, prevLand: false
    };

    // Hotbar
    const hotbar = $('hotbar');
    ['wrench', 'cutter', 'net', 'sapling'].forEach((k, i) => {
      const d = document.createElement('div');
      d.className = 'slot'; d.dataset.tool = k;
      d.innerHTML = `<span class="slot-n">${i + 1}</span><img src="${ASSETS[k]}" alt=""><span class="slot-label"></span>`;
      hotbar.appendChild(d);
    });

    function placeName(idx) { return T().islands[idx]; }
    function currentMission() { return MISSIONS.find((m) => m.state < 2) || null; }
    function refreshUI() {
      const t = T();
      document.querySelectorAll('.slot').forEach((s) => {
        const k = s.dataset.tool;
        s.querySelector('.slot-label').textContent = t.tools[k];
        s.classList.toggle('has', S.inv[k] && !s.classList.contains('used'));
      });
      // Journal
      const ol = $('journal-list'); ol.innerHTML = '';
      const cur = currentMission();
      MISSIONS.forEach((m, i) => {
        const li = document.createElement('li');
        const mt = t.missions[i];
        li.className = (m.state === 2 ? 'done' : '') + (m === cur ? ' current' : '');
        const step = m.state === 0 ? `${t.stepFind}: ${t.tools[m.tool]} · ${placeName(m.search.isl)}` : m.state === 1 ? `${t.stepUse} · ${placeName(m.target.isl)}` : t.stepDone;
        li.innerHTML = `<img src="${ASSETS[m.tool]}" alt=""><div class="j-text"><span class="j-name">${mt.name}</span><span class="j-step">${step}</span></div>${m.state === 2 ? '<span class="j-check">✓</span>' : ''}`;
        ol.appendChild(li);
      });
      // Objective
      let txt;
      if (!cur) txt = t.objDone;
      else if (cur.state === 0) txt = t.objFind(t.tools[cur.tool], placeName(cur.search.isl));
      else txt = t.objUse(t.tools[cur.tool], t.missions[MISSIONS.indexOf(cur)].restore, placeName(cur.target.isl));
      $('objective-text').textContent = txt;
      $('mode-chip').textContent = player.onLand ? t.modeWalk : t.modeKayak;
      document.querySelectorAll('.pip').forEach((p, i) => p.classList.toggle('done', MISSIONS[i].state === 2));
      $('health-val').textContent = S.health + '%';
      $('health-fill').style.width = S.health + '%';
    }
    window.__mgRefresh = refreshUI;
    function bumpObjective() { const o = $('objective'); o.classList.remove('bump'); void o.offsetWidth; o.classList.add('bump'); }
    let toastTimer = 0;
    function toast(msg, good) {
      const el = $('toast');
      el.textContent = msg; el.className = 'toast' + (good ? ' good' : '');
      toastTimer = 3.2;
    }

    /* ---------------- input ---------------- */
    const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
    window.addEventListener('keydown', (e) => {
      if (MOVE_KEYS.includes(e.code)) e.preventDefault();
      if (e.repeat) { S.keys[e.code] = true; return; }
      S.keys[e.code] = true;
      if ((e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') && (S.mode === 'play' || S.mode === 'free')) pressInteract();
      if (e.code === 'KeyJ' && !$('hud').classList.contains('hidden')) toggleJournal();
      if ((e.code === 'Enter' || e.code === 'Space') && S.mode === 'modal') closeModal();
    });
    window.addEventListener('keyup', (e) => { S.keys[e.code] = false; });
    window.addEventListener('blur', () => { S.keys = {}; });
    window.addEventListener('wheel', (e) => { if (S.mode === 'play' || S.mode === 'free') S.zoom = clamp(S.zoom + e.deltaY * 0.0008, 0.7, 1.45); }, { passive: true });

    function toggleJournal() { S.journalOpen = !S.journalOpen; $('journal').classList.toggle('collapsed', !S.journalOpen); }
    $('btn-journal').onclick = () => { Sound.click(); toggleJournal(); };
    $('btn-sound').onclick = () => { Sound.init(); const on = Sound.toggle(); $('btn-sound').classList.toggle('off', !on); $('btn-sound').textContent = on ? '🔊' : '🔈'; };
    $('btn-quality').onclick = () => { Sound.click(); setQuality(quality ? 0 : 1); };
    $('btn-lang').onclick = () => { Sound.click(); lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); };
    document.querySelectorAll('.chip[data-lang]').forEach((c) => (c.onclick = () => { lang = c.dataset.lang; applyLang(); }));

    // Touch
    const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) {
      $('touch').classList.remove('hidden');
      const joy = $('joy'), knob = $('joy-knob');
      let jid = null;
      const upd = (e) => {
        const r = joy.getBoundingClientRect();
        let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const len = Math.hypot(dx, dy), max = r.width / 2 - 10;
        if (len > max) { dx *= max / len; dy *= max / len; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        S.joy.x = dx / max; S.joy.y = dy / max;
      };
      joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; joy.setPointerCapture(jid); upd(e); });
      joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) upd(e); });
      const end = () => { jid = null; S.joy.x = S.joy.y = 0; knob.style.transform = ''; };
      joy.addEventListener('pointerup', end); joy.addEventListener('pointercancel', end);
      const act = $('touch-act');
      act.addEventListener('pointerdown', (e) => { e.preventDefault(); S.actHeld = true; if (S.mode === 'play' || S.mode === 'free') pressInteract(); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => act.addEventListener(ev, () => (S.actHeld = false)));
    }
    const actHeld = () => S.keys.KeyE || S.keys.Space || S.keys.Enter || S.actHeld;

    /* ---------------- interactions ---------------- */
    function nearestNode() {
      let best = null, bd = 1e9;
      for (const n of nodes) {
        const m = n.m;
        if (n.type === 'search' && m.state !== 0) continue;
        if (n.type === 'restore' && m.state === 2) continue;
        if (n.type === 'search' && !player.onLand) continue;
        const d = Math.hypot(player.x - n.x, player.z - n.z);
        if (d < n.r && d < bd) { bd = d; best = n; }
      }
      return best;
    }
    function pressInteract() {
      const n = nearestNode();
      if (!n || S.action) return;
      if (n.type === 'restore') {
        const m = n.m;
        if (m.state === 0) {
          Sound.error();
          toast(T().needTool(T().tools[m.tool], placeName(m.search.isl)));
          const p = $('prompt'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake');
          return;
        }
        S.action = { n, m, t: 0, dur: 1.9 };
        S.mode = 'action';
        player.facing = n.x >= player.x ? 1 : -1;
      }
    }
    function completeSearch(n) {
      const m = n.m;
      m.state = 1;
      S.inv[m.tool] = true;
      n.ring.visible = false;
      Sound.pickup();
      burst(n.x, n.y + 0.8, n.z, 40, COL.gold, { speed: 3, up: 4, size: 0.28, life: 1.2 });
      burst(n.x, n.y + 0.4, n.z, 18, COL.brown, { speed: 2, up: 3, size: 0.2, normal: true, gravity: 8 });
      const g = m.propGroup;
      if (g.userData.lid) { g.userData.lid.rotation.set(-1.2, 0.5, 0); g.userData.lid.position.set(0.1, 1.2, -0.5); }
      if (g.userData.saps) g.userData.saps.forEach((s) => (s.visible = false));
      popAnim = { k: m.tool, t: 0 };
      const ig = $('item-get');
      $('item-get-img').src = ASSETS[m.tool];
      $('item-get-name').textContent = T().tools[m.tool];
      ig.classList.remove('hidden', 'out');
      setTimeout(() => ig.classList.add('out'), 1700);
      setTimeout(() => ig.classList.add('hidden'), 2250);
      setTimeout(refreshUI, 1900);
      player.celebrateT = 1.2;
      bumpObjective();
      refreshUI();
    }
    function completeMission(m) {
      const i = MISSIONS.indexOf(m);
      m.state = 2;
      m.tNode.ring.visible = false;
      S.health = Math.min(100, S.health + 25);
      const slot = document.querySelector(`.slot[data-tool="${m.tool}"]`);
      slot.classList.add('used'); slot.classList.remove('has');
      Sound.success();
      $('flash').classList.remove('go'); void $('flash').offsetWidth; $('flash').classList.add('go');
      U.uHeal.value.set(m.target.x, m.target.z, 0, 1);
      S.healT = 0;
      const ty = m.tNode.y + 1;
      burst(m.target.x, ty, m.target.z, 80, COL.green, { speed: 5, up: 5, size: 0.32, life: 1.8, gravity: 2 });
      burst(m.target.x, ty, m.target.z, 50, COL.gold, { speed: 3, up: 6, size: 0.22, life: 2, gravity: 1 });
      if (m.id === 'station') {
        props.stationBroken.visible = false; props.stationRepaired.visible = true;
        props.stationRepaired.scale.set(1.15, 0.85, 1);
        wild.fish.forEach((f) => (f.s.visible = true));
      } else if (m.id === 'turtle') {
        props.turtleTrapped.visible = false; props.turtleFree.visible = true; props.turtle.free = true;
        burst(m.target.x, 0.4, m.target.z, 30, C(0x9aa3a0), { speed: 4, up: 3, normal: true, size: 0.16, gravity: 6 });
        splash(m.target.x, m.target.z, 30, 1.4);
      } else if (m.id === 'roots') {
        props.plasticShrink = true;
        wild.flamingos.forEach((f) => { f.s.visible = true; f.a = -f.delay; });
        wild.heron.s.visible = true; wild.heron.a = -0.8;
      } else if (m.id === 'plant') {
        props.plotSpots.forEach((p, k) => {
          const t = addTree(p.x, p.z, 0.42 + Math.random() * 0.1, { grow: true });
          t.grow = 0; t.delay = k * 0.25;
          props.planted.push(t);
        });
        wild.ray.s.visible = true;
      }
      S.cut = { m, i, t: 0 };
      S.mode = 'cutscene';
      player.celebrateT = 2.4;
      refreshUI();
    }
    function openModal(m) {
      const i = MISSIONS.indexOf(m), t = T(), mt = t.missions[i];
      $('mc-tag').textContent = t.missionTag(MISSIONS.filter((x) => x.state === 2).length);
      $('mc-title').textContent = mt.title;
      $('mc-desc').textContent = mt.desc;
      $('mc-fact').textContent = mt.fact;
      $('mc-gain').textContent = S.health + '%';
      const spr = { station: 'stationRepaired', turtle: 'turtleFree', roots: 'flamingo', plant: 'sapling' }[m.id];
      $('mc-sprite').src = ASSETS[spr];
      const hh = $('mc-healthy');
      hh.style.transition = 'none'; hh.style.opacity = (S.health - 25) / 100; void hh.offsetWidth;
      hh.style.transition = ''; hh.style.opacity = S.health / 100;
      $('modal').classList.remove('hidden');
      S.mode = 'modal';
    }
    function closeModal() {
      if (S.mode !== 'modal') return;
      Sound.click();
      $('modal').classList.add('hidden');
      if (!currentMission()) {
        S.mode = 'cutscene-end';
        S.endT = 0;
      } else {
        S.mode = 'play';
        bumpObjective();
      }
    }
    $('mc-continue').onclick = closeModal;

    function showVictory() {
      const s = Math.floor(S.playTime);
      $('stat-time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      $('victory').classList.remove('hidden');
      $('hud').classList.add('hidden');
      S.mode = 'victory';
    }
    $('btn-explore').onclick = () => { Sound.click(); $('victory').classList.add('hidden'); $('hud').classList.remove('hidden'); S.mode = 'free'; refreshUI(); };
    $('btn-replay').onclick = () => location.reload();

    /* ---------------- screens ---------------- */
    function goTitle() {
      $('loading').classList.add('hidden');
      $('title').classList.remove('hidden');
      S.mode = 'title';
    }
    $('btn-start').onclick = () => {
      Sound.init(); Sound.click();
      $('title').classList.add('hidden');
      $('howto').classList.remove('hidden');
      S.mode = 'howto';
      S.fromStart = true;
    };
    $('btn-howto').onclick = () => { Sound.init(); Sound.click(); $('howto').classList.remove('hidden'); S.fromStart = false; };
    $('btn-howto-close').onclick = () => {
      Sound.click();
      $('howto').classList.add('hidden');
      if (S.fromStart) beginIntro();
    };
    function beginIntro() {
      $('hud').classList.remove('hidden');
      S.mode = 'intro';
      S.introT = 0;
      refreshUI();
    }

    /* ================================================================ */
    /*  UPDATE LOOP                                                      */
    /* ================================================================ */
    const clock = new THREE.Clock();
    const tmpV = new V3();
    const camTarget = new V3(), camLook = new V3(player.x, 1, player.z);
    const tintC = new THREE.Color();
    const leafTmp = new THREE.Color();
    let ambT = 0, lastHealthApplied = -1;

    function setPose(p) {
      if (player.pose === p) return;
      player.pose = p;
      for (const k in player.sprites) player.sprites[k].visible = k === p;
    }
    setPose('idle'); setPose('kayak');

    function applyHealth(h) {
      U.uHealth.value = h;
      const fogC = C(0x9a988a).lerp(C(0xd6e6ea), h);
      scene.fog.color.copy(fogC);
      scene.fog.near = lerp(28, 70, h); scene.fog.far = lerp(165, 300, h);
      U.uFogColor.value.copy(fogC); U.uFogNear.value = scene.fog.near; U.uFogFar.value = scene.fog.far;
      hemi.intensity = lerp(0.65, 1.0, h);
      hemi.color.copy(C(0xc9ccc8).lerp(C(0xdff2ff), h));
      sun.intensity = lerp(1.4, 2.9, h);
      sun.color.copy(C(0xd9d3c2).lerp(C(0xffe0ad), h));
      leafMat.color.copy(LEAF_A[0]).lerp(LEAF_B[0], h);
      leafMat2.color.copy(LEAF_A[1]).lerp(LEAF_B[1], h);
      trees.forEach((tr) => { if (tr.canFade) tr.leafMat.color.copy(tr.baseLeafMat.color); });
      woodMat.color.copy(C(0x5e4a3a).lerp(C(0x6b4a32), h));
      tintC.copy(C(0xa4a69e)).lerp(C(0xffffff), h).multiplyScalar(lerp(1.05, 1.22, h));
      spriteMats.forEach((m) => { if (!m.userData.custom) m.color.copy(tintC); });
      hdPass.uniforms.uSat.value = lerp(0.55, 1.14, h);
      hdPass.uniforms.uWarm.value = h;
      hdPass.uniforms.uPol.value = 1 - h;
      hdPass.uniforms.uVig.value = lerp(1.25, 0.8, h);
      bloomPass.strength = lerp(0.25, 0.5, h);
      lanternMats.forEach((m) => (m.emissiveIntensity = smooth(0.4, 1, h) * 3));
      // island grass
      islandMeshes.forEach((mesh) => {
        const ca = mesh.geometry.attributes.color, d = mesh.userData.dry, l = mesh.userData.lush;
        for (let i = 0; i < d.length; i++) ca.array[i] = d[i] + (l[i] - d[i]) * h;
        ca.needsUpdate = true;
      });
    }
    applyHealth(S.vh);

    function updatePlayer(dt, t) {
      const canMove = S.mode === 'play' || S.mode === 'free';
      let ax = 0, az = 0;
      if (canMove) {
        if (S.keys.KeyA || S.keys.ArrowLeft) ax -= 1;
        if (S.keys.KeyD || S.keys.ArrowRight) ax += 1;
        if (S.keys.KeyW || S.keys.ArrowUp) az -= 1;
        if (S.keys.KeyS || S.keys.ArrowDown) az += 1;
        ax += S.joy.x; az += S.joy.y;
        const len = Math.hypot(ax, az);
        if (len > 1) { ax /= len; az /= len; }
        if (Math.abs(ax) > 0.15) player.facing = ax > 0 ? 1 : -1;
      }
      const sprint = S.keys.ShiftLeft || S.keys.ShiftRight ? 1.5 : 1;
      const speed = (player.onLand ? 6 : 9) * sprint;
      const acc = player.onLand ? 10 : 3.2;
      player.vx += (ax * speed - player.vx) * Math.min(1, dt * acc);
      player.vz += (az * speed - player.vz) * Math.min(1, dt * acc);
      player.x = clamp(player.x + player.vx * dt, -50, 50);
      player.z = clamp(player.z + player.vz * dt, -15, 16);
      const gh = groundHeight(player.x, player.z);
      const wasLand = player.onLand;
      if (!player.onLand && gh > 0.04) player.onLand = true;
      else if (player.onLand && gh < -0.14) player.onLand = false;
      if (wasLand !== player.onLand) {
        splash(player.x, player.z, 22, 1.1);
        Sound.splash();
        player.hop = 0.35;
        player.vx *= 0.4; player.vz *= 0.4;
        refreshUI();
      }
      const spd = Math.hypot(player.vx, player.vz);
      player.hop = Math.max(0, player.hop - dt);
      const hopY = Math.sin((player.hop / 0.35) * Math.PI) * 0.45;
      if (player.onLand) {
        player.y = lerp(player.y, Math.max(gh, -0.1), Math.min(1, dt * 14));
      } else {
        player.y = waveH(player.x, player.z, t) + 0.02;
      }
      player.group.position.set(player.x, player.y + hopY, player.z);

      // Smooth kayak heading when on water
      if (!player.onLand) {
        if (Math.hypot(ax, az) > 0.12) {
          const targetH = Math.atan2(az, ax);
          const diff = Math.atan2(Math.sin(targetH - player.heading), Math.cos(targetH - player.heading));
          player.angVel = lerp(player.angVel, diff, Math.min(1, dt * 10));
          player.heading += diff * Math.min(1, dt * 6.5);
        } else {
          player.angVel *= Math.exp(-dt * 8);
        }
        const cosH = Math.cos(player.heading);
        if (cosH > 0.14) player.kayakFlip = 1;
        else if (cosH < -0.14) player.kayakFlip = -1;
        player.facing = player.kayakFlip;
      } else {
        player.angVel = 0;
        if (Math.hypot(ax, az) > 0.12) {
          player.heading = Math.atan2(az, ax);
          if (Math.abs(az) > Math.abs(ax) * 0.85) {
            player.landDir = az > 0 ? 'front' : 'back';
          } else {
            player.landDir = 'side';
          }
        }
      }

      // Pose
      let pose;
      let kayakFrame = 1;
      let kayakView = 'Side';
      let landFlip = player.facing;
      player.celebrateT = Math.max(0, (player.celebrateT || 0) - dt);
      if (!player.onLand) {
        if (hasKayakAnim) {
          const sinH = Math.sin(player.heading);
          if (sinH < -0.34) kayakView = 'Back';
          else if (sinH > 0.34) kayakView = 'Front';
          else kayakView = 'Side';

          const activePaddling = spd > 0.45 || Math.abs(player.angVel) > 0.28;
          if (activePaddling) {
            player.paddlePhase += dt * (2.6 + spd * 0.48 + Math.abs(player.angVel) * 1.1);
            const seq = [0, 1, 2, 1];
            kayakFrame = seq[Math.floor(player.paddlePhase) % 4];
          } else {
            // Gently settle to neutral mid-stroke pose when gliding/idle
            kayakFrame = 1;
            player.paddlePhase = 1.05;
          }
          pose = `kayak${kayakView}${kayakFrame}`;
        } else {
          pose = 'kayak';
        }
      } else if (S.action) {
        pose = S.action.m.id === 'plant' ? 'search' : 'fix';
      } else if (S.searching) {
        pose = 'search';
      } else if (player.celebrateT > 0) {
        pose = 'celebrate';
      } else if (spd > 0.6) {
        player.walkT += dt * (4.8 + spd * 0.85);
        const stepIdx = Math.floor(player.walkT) % 4;
        const seq = [0, 1, 2, 1];
        const f = seq[stepIdx];
        if (hasLandDirs && player.landDir === 'front') {
          pose = `walkFront${f}`;
          // Mirror step 2 so left & right legs alternate symmetrically walking toward camera
          landFlip = stepIdx === 2 ? -1 : 1;
        } else if (hasLandDirs && player.landDir === 'back') {
          pose = `walkBack${f}`;
          if (Math.abs(ax) > 0.25) landFlip = ax > 0 ? 1 : -1;
          else landFlip = stepIdx === 2 ? -1 : 1;
        } else {
          pose = 'walk' + f;
          landFlip = player.facing;
        }
        player.stepT -= dt * spd;
        if (player.stepT <= 0) { Sound.step(); player.stepT = 1.6; }
      } else {
        if (hasLandDirs && player.landDir === 'front') {
          pose = 'walkFront1';
          landFlip = 1;
        } else if (hasLandDirs && player.landDir === 'back') {
          pose = 'walkBack1';
          landFlip = 1;
        } else {
          pose = 'idle';
          landFlip = player.facing;
        }
      }
      setPose(pose);
      const spr = player.sprites[pose];
      const isKayak = !player.onLand;
      spr.scale.x = isKayak ? player.kayakFlip : landFlip;
      if (isKayak) {
        const waveSlope = (waveH(player.x + 1, player.z, t) - waveH(player.x - 1, player.z, t)) * 0.22 * player.kayakFlip;
        const turnBank = clamp(player.angVel * 0.055, -0.09, 0.09) * player.kayakFlip;
        const strokeTilt = (kayakFrame === 0 ? -0.025 : kayakFrame === 2 ? 0.025 : 0) * player.kayakFlip;
        spr.rotation.z = Math.sin(t * 1.9) * 0.028 + waveSlope + turnBank + strokeTilt;
        spr.position.y = -0.02;

        // Synchronized paddle splash & sound on each stroke dip (frames 0 and 2)
        if (hasKayakAnim && kayakFrame !== player.lastPaddleFrame) {
          if ((kayakFrame === 0 || kayakFrame === 2) && (spd > 0.45 || Math.abs(player.angVel) > 0.28)) {
            const sideSign = kayakFrame === 0 ? 1 : -1;
            const fwdX = Math.cos(player.heading), fwdZ = Math.sin(player.heading);
            const perpX = -fwdZ * sideSign, perpZ = fwdX * sideSign;
            const px = player.x + fwdX * 0.45 + perpX * 0.75;
            const pz = player.z + fwdZ * 0.45 + perpZ * 0.55;
            for (let i = 0; i < 9; i++) {
              fxNorm.spawn({
                x: px + (Math.random() - 0.5) * 0.25, y: 0.1, z: pz + (Math.random() - 0.5) * 0.25,
                vx: -fwdX * 0.8 + perpX * (0.4 + Math.random() * 0.8) + (Math.random() - 0.5) * 0.5,
                vy: 1.4 + Math.random() * 1.5,
                vz: -fwdZ * 0.8 + perpZ * (0.4 + Math.random() * 0.8) + (Math.random() - 0.5) * 0.5,
                color: COL.white, size: 0.12 + Math.random() * 0.1, life: 0.75, gravity: 9.8, floor: 0
              });
            }
            Sound.noise(0.16, 1250 + Math.random() * 300, 1.1, 0.038);
          }
          player.lastPaddleFrame = kayakFrame;
        }
        // Directional wake foam trailing from the stern
        if (spd > 1.0 && Math.random() < dt * 32) {
          const bx = player.x - Math.cos(player.heading) * 1.85;
          const bz = player.z - Math.sin(player.heading) * 1.45;
          fxNorm.spawn({
            x: bx + (Math.random() - 0.5) * 0.5, y: 0.12, z: bz + (Math.random() - 0.5) * 0.5,
            vx: (Math.random() - 0.5) * 0.5, vz: (Math.random() - 0.5) * 0.5,
            color: COL.foam, size: 0.46 + Math.random() * 0.35, life: 1.35, grow: 1.5, drag: 2
          });
        }
      } else {
        spr.rotation.z = 0;
        const isWalking = spd > 0.6 && !S.action && !S.searching && !(player.celebrateT > 0);
        spr.position.y = isWalking ? Math.abs(Math.sin(player.walkT * Math.PI)) * 0.06 : 0;
        if (!isWalking && (pose === 'idle' || pose === 'walkFront1' || pose === 'walkBack1')) {
          spr.scale.y = 1 + Math.sin(t * 2.2) * 0.008;
        } else {
          spr.scale.y = 1;
        }
      }
      // shadows / wake aligned with kayak heading
      playerBlob.position.set(player.x, (player.onLand ? Math.max(gh, 0) : 0.2) + 0.03, player.z + 0.1);
      playerBlob.rotation.y = player.onLand ? 0 : -player.heading;
      playerBlob.scale.set(player.onLand ? 0.7 : 1.85, 1, player.onLand ? 0.8 : 0.95);
      playerBlob.material.opacity = player.onLand ? 0.5 : 0.24;
      kayakWake.position.set(player.x - Math.cos(player.heading) * 0.65, 0.22, player.z - Math.sin(player.heading) * 0.5);
      kayakWake.rotation.y = -player.heading;
      kayakWake.material.opacity = player.onLand ? 0 : clamp(spd / 9, 0, 1) * 0.24;
    }

    function updateInteraction(dt, t) {
      const n = S.mode === 'play' || S.mode === 'free' || S.mode === 'action' ? (S.action ? S.action.n : nearestNode()) : null;
      const prompt = $('prompt');
      S.searching = false;
      if (n && S.mode !== 'cutscene') {
        prompt.classList.remove('hidden');
        const m = n.m, mt = T().missions[n.mi];
        let label, prog = 0;
        prompt.classList.toggle('locked', n.type === 'restore' && m.state === 0);
        if (n.type === 'search') {
          label = mt.search;
          if (actHeld()) {
            S.searching = true;
            S.searchP += dt / 1.2;
            if (Math.random() < dt * 20) burst(n.x + (Math.random() - 0.5), n.y + 0.2, n.z, 1, COL.brown, { speed: 1.5, up: 2.5, size: 0.14, normal: true, gravity: 8, life: 0.8 });
            if (S.searchP >= 1) { S.searchP = 0; completeSearch(n); }
          } else S.searchP = Math.max(0, S.searchP - dt * 2);
          prog = S.searchP;
        } else {
          label = m.state === 0 ? `🔒 ${mt.restore}` : mt.restore;
          if (S.action) {
            prog = S.action.t / S.action.dur;
          }
        }
        $('prompt-label').textContent = label;
        $('prompt-ring-fg').style.strokeDashoffset = String(119.4 * (1 - prog));
        tmpV.set(player.x, player.y + (player.onLand ? 3.1 : 2.5), player.z).project(camera);
        const sx = (tmpV.x * 0.5 + 0.5) * innerWidth, sy = (-tmpV.y * 0.5 + 0.5) * innerHeight;
        prompt.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -100%)`;
      } else {
        prompt.classList.add('hidden');
        S.searchP = 0;
      }

      // Restore action in progress
      if (S.action) {
        const a = S.action;
        a.t += dt;
        if (Math.random() < dt * 14) Sound.fixTick();
        const tx = a.n.x, tz = a.n.z;
        if (Math.random() < dt * 40) fxAdd.spawn({ x: tx + (Math.random() - 0.5) * 2, y: a.n.y + Math.random() * 2, z: tz + (Math.random() - 0.5), vy: 1.2, color: Math.random() < 0.5 ? COL.gold : COL.aqua, size: 0.2, life: 0.9, wobble: 0.6 });
        if (a.m.id === 'turtle' && Math.random() < dt * 10) splash(tx + (Math.random() - 0.5) * 2, tz, 3, 0.6);
        if (a.t >= a.dur) { S.action = null; completeMission(a.m); }
      }
    }

    function updateMarkers(t) {
      const cur = currentMission();
      let target = null;
      MISSIONS.forEach((m) => {
        m.sNode.ring.visible = m.state === 0;
        m.tNode.ring.visible = m.state < 2;
        m.tNode.ring.material.uniforms.uOpacity.value = m.state === 1 ? 1 : 0.35;
        m.sNode.ring.material.uniforms.uOpacity.value = m === cur ? 1 : 0.55;
        // glints on search props
        if (m.state === 0 && Math.random() < 0.04) fxAdd.spawn({ x: m.search.x + (Math.random() - 0.5) * 1.2, y: m.sNode.y + 0.4 + Math.random() * 0.8, z: m.search.z - 0.4, vy: 0.4, color: COL.aqua, size: 0.3, life: 0.8 });
      });
      if (cur) target = cur.state === 0 ? cur.sNode : cur.tNode;
      const showBeam = !!target && (S.mode === 'play' || S.mode === 'action' || S.mode === 'intro');
      beam.visible = gem.visible = showBeam;
      if (target) {
        beam.position.set(target.x, target.y, target.z);
        beamMat.uniforms.uColor.value.set(target.type === 'search' ? 0x9ff4ff : 0xffe08a);
        const near = Math.hypot(player.x - target.x, player.z - target.z);
        beamMat.uniforms.uOpacity.value = clamp((near - 2) / 8, 0.15, 1);
        gem.position.set(target.x, target.y + 3.4 + Math.sin(t * 2.5) * 0.25, target.z);
        gem.rotation.y = t * 1.8;
      }
      // off-screen arrow
      const ta = $('target-arrow');
      if (target && showBeam && S.mode !== 'intro') {
        tmpV.set(target.x, target.y + 1.5, target.z).project(camera);
        let sx = tmpV.x, sy = tmpV.y;
        const behind = tmpV.z > 1;
        if (behind) { sx = -sx; sy = -sy; }
        const off = behind || Math.abs(sx) > 0.92 || Math.abs(sy) > 0.86;
        if (off) {
          const ang = Math.atan2(sy, sx);
          const k = Math.min(0.86 / Math.abs(Math.cos(ang) || 1e-4), 0.72 / Math.abs(Math.sin(ang) || 1e-4));
          let ex = Math.cos(ang) * k, ey = Math.sin(ang) * k;
          let px = (ex * 0.5 + 0.5) * innerWidth, py = (-ey * 0.5 + 0.5) * innerHeight;
          // Keep clear of open mission journal
          if (S.journalOpen && py > 180 && py < 460) {
            if (lang === 'ar' && px > innerWidth - 295) px = innerWidth - 295;
            if (lang !== 'ar' && px < 295) px = 295;
          }
          ta.classList.remove('hidden');
          ta.style.transform = `translate(${px}px, ${py}px)`;
          ta.firstElementChild.style.transform = `rotate(${-ang}rad)`;
        } else ta.classList.add('hidden');
      } else ta.classList.add('hidden');
      return target;
    }

    function updateWorld(dt, t) {
      // trees sway, growth & proximity canopy fade when blocking the player
      const h = S.vh;
      for (const tr of trees) {
        tr.leaves.rotation.z = Math.sin(t * 1.1 + tr.phase) * 0.025;
        tr.leaves.rotation.x = Math.cos(t * 0.9 + tr.phase) * 0.018;
        const full = 0.84 + 0.16 * h;
        if (tr.grow < 1) {
          if (tr.delay > 0) tr.delay -= dt; else tr.grow = Math.min(1, tr.grow + dt * 0.45);
          const e = 1 - Math.pow(1 - tr.grow, 3);
          tr.group.scale.setScalar(Math.max(0.001, e) * 0.5);
          if (tr.grow > 0 && Math.random() < dt * 8) fxAdd.spawn({ x: tr.group.position.x, y: tr.group.position.y + 0.5 + Math.random(), z: tr.group.position.z, vy: 1, color: COL.green, size: 0.2, life: 1, wobble: 0.5 });
        }
        tr.leaves.scale.setScalar(full);
        if (tr.canFade) {
          const dx = Math.abs(tr.group.position.x - player.x);
          const dz = tr.group.position.z - player.z;
          const blocking = dx < 3.6 && dz > -0.6 && dz < 6.5;
          const targetOp = blocking ? 0.24 : 1.0;
          tr.opacity += (targetOp - tr.opacity) * Math.min(1, dt * 8);
          const isTrans = tr.opacity < 0.98;
          if (tr.leafMat.transparent !== isTrans) {
            tr.leafMat.transparent = isTrans;
            tr.leafMat.depthWrite = !isTrans;
            tr.leafMat.needsUpdate = true;
          }
          tr.leafMat.opacity = tr.opacity;
        }
      }
      // station bounce back
      props.stationRepaired.scale.x += (1 - props.stationRepaired.scale.x) * dt * 6;
      props.stationRepaired.scale.y += (1 - props.stationRepaired.scale.y) * dt * 6;
      if (props.stationBroken.visible && Math.random() < dt * 6) fxNorm.spawn({ x: props.stationSmoke.x, y: props.stationSmoke.y, z: props.stationSmoke.z, vx: 0.2, vy: 0.8, color: COL.smog, size: 0.5, life: 2.2, grow: 2, drag: 0.5 });
      if (props.stationBroken.visible && Math.random() < dt * 2) fxAdd.spawn({ x: props.stationSmoke.x + 0.3, y: props.stationSmoke.y - 0.4, z: props.stationSmoke.z + 0.3, vx: (Math.random() - 0.5) * 3, vy: 2, color: COL.gold, size: 0.12, life: 0.3, gravity: 6 });
      if (props.stationRepaired.visible && Math.random() < dt * 3) fxAdd.spawn({ x: props.stationSmoke.x + 0.9, y: props.stationSmoke.y - 0.5, z: props.stationSmoke.z + 0.3, vy: 0.6, color: COL.aqua, size: 0.18, life: 1.2, wobble: 0.3 });
      // turtle
      const tu = props.turtle;
      if (!tu.free) {
        props.turtleTrapped.position.y = -0.05 + Math.sin(t * 3) * 0.06;
        props.turtleTrapped.rotation.z = Math.sin(t * 5.5) * 0.06;
        props.turtleBlob.position.set(tu.x, 0.2, tu.z + 0.2);
        if (Math.random() < dt * 2) splash(tu.x + (Math.random() - 0.5) * 2, tu.z, 3, 0.5);
      } else {
        tu.t += dt;
        const k = tu.t * 0.16;
        const nx = -6 + Math.cos(k) * 11, nz = 10.5 + Math.sin(k * 2) * 2.2;
        const dx = nx - tu.x;
        tu.x = lerp(tu.x, nx, Math.min(1, dt * 1.5)); tu.z = lerp(tu.z, nz, Math.min(1, dt * 1.5));
        if (Math.abs(dx) > 0.01) tu.facing = dx > 0 ? 1 : -1;
        props.turtleFree.position.set(tu.x, -0.28 + Math.sin(t * 1.4) * 0.12, tu.z);
        props.turtleFree.scale.x += (tu.facing - props.turtleFree.scale.x) * Math.min(1, dt * 4);
        props.turtleFree.rotation.z = Math.sin(t * 2) * 0.05;
        props.turtleBlob.position.set(tu.x, 0.2, tu.z + 0.2);
        props.turtleBlob.material.opacity = 0.18;
        if (Math.random() < dt * 1.5) fxAdd.spawn({ x: tu.x, y: 0.1, z: tu.z, vy: 0.5, color: COL.aqua, size: 0.12, life: 1, wobble: 0.2 });
      }
      // plastic removal
      if (props.plasticShrink && props.plastic.visible) {
        props.plasticScale -= dt * 0.9;
        const s = Math.max(0, props.plasticScale);
        props.plastic.scale.set(s, s, 1);
        if (Math.random() < dt * 20) burst(props.plastic.position.x, props.plastic.position.y + 0.5, props.plastic.position.z, 2, COL.white, { speed: 2, up: 3, size: 0.22, gravity: 2 });
        if (s <= 0) props.plastic.visible = false;
      }
      // fish
      wild.fish.forEach((f) => {
        if (!f.s.visible) return;
        f.a = Math.min(1, f.a + dt * 0.5);
        const sc = f.sc;
        const k = t * sc.sp + f.ph * 0.15;
        const x = sc.cx + Math.sin(k) * sc.ax + f.off.x, z = sc.cz + Math.sin(k * 2) * sc.az + f.off.z;
        const vx = Math.cos(k) * sc.ax * sc.sp;
        f.s.position.set(x + Math.sin(t * 3 + f.ph) * 0.15, f.off.y + Math.sin(t * 2 + f.ph) * 0.06, z);
        f.s.scale.x = vx >= 0 ? 1 : -1;
        f.s.material.opacity = f.a * 0.85;
        f.s.material.alphaTest = 0.08 * f.a;
      });
      // flamingos
      wild.flamingos.forEach((f) => {
        if (!f.s.visible) return;
        f.a += dt;
        const e = clamp(f.a, 0, 1);
        const drop = (1 - (1 - Math.pow(1 - e, 3))) * 8;
        f.s.position.set(f.x + Math.sin(t * 0.2 + f.ph) * 0.8, -0.35 + drop + Math.abs(Math.sin(t * 0.8 + f.ph)) * 0.03, f.z);
        f.s.scale.y = 1 + Math.sin(t * 1.3 + f.ph) * 0.01;
        if (f.a > 0 && f.a < 1 && Math.random() < dt * 10) fxAdd.spawn({ x: f.s.position.x, y: f.s.position.y + 1.2, z: f.z, vy: -0.5, color: COL.pink, size: 0.22, life: 0.8 });
        if (f.a > 0.9 && f.a < 1.0) splash(f.x, f.z, 4, 0.6);
        if (Math.random() < dt * 0.1) f.s.scale.x *= -1;
      });
      if (wild.heron.s.visible) {
        wild.heron.a += dt;
        const e = clamp(wild.heron.a, 0, 1);
        wild.heron.s.material.opacity = e;
        wild.heron.s.position.y = Math.max(groundHeight(20.5, -8.5), -0.3) + (1 - e) * 5;
      }
      // ray
      if (wild.ray.s.visible) {
        wild.ray.a = Math.min(1, wild.ray.a + dt * 0.4);
        const k = t * 0.12;
        const x = Math.sin(k) * 30, z = 12 + Math.cos(k * 2) * 1.6;
        wild.ray.s.position.set(x, -0.75 + Math.sin(t * 1.2) * 0.1, z);
        wild.ray.s.scale.x = Math.cos(k) >= 0 ? 1 : -1;
        wild.ray.s.rotation.z = Math.sin(t * 1.6) * 0.06;
        wild.ray.s.material.opacity = wild.ray.a * 0.8;
      }
      // gulls
      wild.gulls.forEach((g, i) => {
        g.g.visible = h > 0.4;
        if (!g.g.visible) return;
        const k = t * g.sp + g.ph;
        g.g.position.set(g.cx + Math.cos(k) * g.r + camera.position.x * 0.3, g.h + Math.sin(t * 0.7 + i) * 0.6, g.cz + Math.sin(k) * g.r * 0.35);
        g.g.rotation.y = -k + Math.PI;
        const flap = Math.sin(t * 7 + i) * 0.6;
        g.mesh.scale.y = 1 + flap;
        g.g.scale.setScalar(1.4);
      });
      // trash
      trash.forEach((tr, i) => {
        const gone = h > tr.th + 0.05;
        tr.sink = clamp(tr.sink + (gone ? dt : -dt) * 0.8, 0, 1);
        tr.g.visible = tr.sink < 1;
        tr.g.position.y = waveH(tr.x, tr.z, t) + 0.05 - tr.sink * 0.8;
        tr.b.rotation.x = Math.sin(t * 1.3 + tr.ph) * 0.3;
      });
      // ambient particles
      ambT += dt;
      const cx = camera.position.x, cz = player.z;
      if ((1 - h) > 0.05 && Math.random() < dt * 30 * (1 - h)) {
        fxNorm.spawn({ x: cx + (Math.random() - 0.5) * 50, y: 0.5 + Math.random() * 6, z: cz - 10 + Math.random() * 18, vx: 0.5, vy: 0.1, color: COL.smog, size: 0.18, life: 4, wobble: 0.3 });
      }
      if (h > 0.2 && Math.random() < dt * 22 * h) {
        fxAdd.spawn({ x: cx + (Math.random() - 0.5) * 50, y: 0.6 + Math.random() * 4, z: cz - 12 + Math.random() * 18, vy: 0.15, color: Math.random() < 0.6 ? COL.fire : COL.gold, size: 0.12 + Math.random() * 0.1, life: 3, wobble: 0.5 });
      }
      // heal wave
      if (S.healT >= 0) {
        S.healT += dt;
        U.uHeal.value.z = S.healT * 22;
        U.uHeal.value.w = Math.max(0, 1 - S.healT / 3);
        if (S.healT > 3) S.healT = -1;
      }
    }

    function updateCamera(dt, t) {
      const lookAhead = clamp(player.vx * 0.35, -4, 4);
      let fx = player.x + lookAhead, fz = player.z;
      let height = 8.2 * S.zoom, back = 19.5 * S.zoom, lerpK = 3.2;
      if (S.mode === 'intro') {
        S.introT += dt;
        const e = smooth(0, 1, S.introT / 4.2);
        height = lerp(26, height, e); back = lerp(46, back, e);
        fx = lerp(2, fx, e);
        lerpK = 20;
        if (S.introT > 4.2) { S.mode = 'play'; bumpObjective(); }
      } else if (S.cut) {
        const m = S.cut.m;
        S.cut.t += dt;
        const w = smooth(0, 0.8, S.cut.t) * (1 - smooth(2.4, 3.0, S.cut.t));
        fx = lerp(fx, m.target.x, w); fz = lerp(fz, m.target.z, w);
        height = lerp(height, 6.5, w); back = lerp(back, 14, w);
        if (S.cut.t > 2.3 && S.mode === 'cutscene') { S.cut = null; openModal(m); }
      } else if (S.mode === 'cutscene-end' || S.mode === 'victory') {
        S.endT = (S.endT || 0) + dt;
        const e = smooth(0, 3, S.endT);
        height = lerp(height, 15, e); back = lerp(back, 34, e);
        fx = lerp(fx, fx + Math.sin(S.endT * 0.15) * 10, e);
        if (S.mode === 'cutscene-end') {
          if (Math.random() < dt * 30) fxAdd.spawn({ x: fx + (Math.random() - 0.5) * 30, y: 8 + Math.random() * 4, z: fz - 5 + Math.random() * 8, vy: -1.2, color: [COL.gold, COL.green, COL.pink, COL.aqua][Math.floor(Math.random() * 4)], size: 0.28, life: 4, wobble: 1.2 });
          if (S.endT > 3.2) showVictory();
        }
      } else if (S.mode === 'title' || S.mode === 'howto' || S.mode === 'loading') {
        const k = t * 0.05;
        fx = Math.sin(k) * 26; fz = 2;
        height = 14; back = 34;
        lerpK = 1.2;
      }
      camTarget.set(fx, 1 + height, fz + back);
      camera.position.lerp(camTarget, Math.min(1, dt * lerpK));
      tmpV.set(fx, 1.0, fz - 5);
      camLook.lerp(tmpV, Math.min(1, dt * lerpK * 1.3));
      camera.lookAt(camLook);
      // HD-2D focus band follows the player
      tmpV.set(player.x, player.y + 1.2, player.z).project(camera);
      const fy = clamp(tmpV.y * 0.5 + 0.5, 0.15, 0.85);
      hdPass.uniforms.uFocusY.value = lerp(hdPass.uniforms.uFocusY.value, S.mode === 'title' || S.mode === 'howto' ? 0.42 : fy, Math.min(1, dt * 3));
      hdPass.uniforms.uBlur.value = quality ? 6.5 * prFor() : 0;
      // sun follows
      sun.target.position.set(camLook.x, 0, camLook.z);
      sun.position.copy(sun.target.position).add(SUN_OFF);
      sky.position.copy(camera.position);
      skyline.position.x = camera.position.x * 0.82;
      U.uCamPos.value.copy(camera.position);
    }

    /* ---------------- minimap ---------------- */
    const mm = $('minimap'), mctx = mm.getContext('2d');
    function drawMinimap(target, t) {
      const W = mm.width, R = W / 2, scale = W / 60;
      mctx.save();
      mctx.clearRect(0, 0, W, W);
      mctx.beginPath(); mctx.arc(R, R, R, 0, Math.PI * 2); mctx.clip();
      const h = S.vh;
      const g = mctx.createRadialGradient(R, R, 10, R, R, R);
      g.addColorStop(0, `rgb(${lerp(70, 40, h) | 0},${lerp(84, 170, h) | 0},${lerp(66, 190, h) | 0})`);
      g.addColorStop(1, `rgb(${lerp(40, 10, h) | 0},${lerp(52, 90, h) | 0},${lerp(44, 120, h) | 0})`);
      mctx.fillStyle = g; mctx.fillRect(0, 0, W, W);
      const toM = (x, z) => [R + (x - player.x) * scale, R + (z - player.z) * scale];
      [...ISLANDS, ...BG_ISLANDS].forEach((isl, i) => {
        const [mx, my] = toM(isl.x, isl.z);
        mctx.beginPath(); mctx.ellipse(mx, my, isl.rx * scale, isl.rz * scale, 0, 0, Math.PI * 2);
        mctx.fillStyle = i < 4 ? '#e3cf9c' : 'rgba(227,207,156,.55)'; mctx.fill();
        if (i < 4) { mctx.lineWidth = 2; mctx.strokeStyle = 'rgba(255,255,255,.55)'; mctx.stroke(); }
      });
      mctx.fillStyle = h > 0.5 ? 'rgba(40,120,60,.85)' : 'rgba(110,100,60,.85)';
      trees.forEach((tr) => { const [mx, my] = toM(tr.group.position.x, tr.group.position.z); if (Math.abs(mx - R) < R && Math.abs(my - R) < R) { mctx.beginPath(); mctx.arc(mx, my, 3.2 * tr.group.scale.x, 0, Math.PI * 2); mctx.fill(); } });
      MISSIONS.forEach((m) => {
        if (m.state === 0) { const [mx, my] = toM(m.search.x, m.search.z); mctx.fillStyle = '#47d7ff'; mctx.beginPath(); mctx.arc(mx, my, 5, 0, Math.PI * 2); mctx.fill(); }
        if (m.state < 2) { const [mx, my] = toM(m.target.x, m.target.z); mctx.fillStyle = m.state === 1 ? '#ffc444' : 'rgba(255,196,68,.45)'; mctx.beginPath(); mctx.arc(mx, my, 5, 0, Math.PI * 2); mctx.fill(); }
      });
      if (target) {
        let [mx, my] = toM(target.x, target.z);
        const dx = mx - R, dy = my - R, dl = Math.hypot(dx, dy);
        if (dl > R - 12) { mx = R + (dx / dl) * (R - 12); my = R + (dy / dl) * (R - 12); }
        const pulse = 7 + Math.sin(t * 5) * 2;
        mctx.save(); mctx.translate(mx, my); mctx.rotate(t);
        mctx.fillStyle = '#fff0b0'; mctx.strokeStyle = '#7a4b10'; mctx.lineWidth = 2;
        mctx.beginPath();
        for (let i = 0; i < 8; i++) { const r = i % 2 ? pulse * 0.45 : pulse; const a = (i / 8) * Math.PI * 2; mctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        mctx.closePath(); mctx.fill(); mctx.stroke(); mctx.restore();
      }
      // player
      mctx.save(); mctx.translate(R, R);
      const ang = Math.atan2(player.vz, player.vx);
      mctx.rotate(Math.hypot(player.vx, player.vz) > 0.3 ? ang : player.facing > 0 ? 0 : Math.PI);
      mctx.fillStyle = '#ff8a2a'; mctx.strokeStyle = '#fff'; mctx.lineWidth = 2;
      mctx.beginPath(); mctx.moveTo(9, 0); mctx.lineTo(-6, -6); mctx.lineTo(-3, 0); mctx.lineTo(-6, 6); mctx.closePath(); mctx.fill(); mctx.stroke();
      mctx.restore();
      mctx.restore();
    }

    /* ---------------- main loop ---------------- */
    let mmT = 0;
    function frame() {
      requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      U.uTime.value = t;

      // ecosystem health smoothing
      const targetH = S.health / 100;
      S.vh += (targetH - S.vh) * Math.min(1, dt * 0.9);
      if (Math.abs(S.vh - lastHealthApplied) > 0.0015) { applyHealth(S.vh); lastHealthApplied = S.vh; }

      if (S.mode === 'play' || S.mode === 'action') S.playTime += dt;
      updatePlayer(dt, t);
      updateInteraction(dt, t);
      updateWorld(dt, t);
      updateCamera(dt, t);
      const target = updateMarkers(t);

      // tool pop animation
      if (popAnim) {
        popAnim.t += dt;
        const s = toolPop[popAnim.k];
        s.visible = popAnim.t < 1.6;
        const e = Math.min(1, popAnim.t / 0.5);
        s.position.set(player.x, player.y + 2.6 + e * 0.9 + Math.sin(popAnim.t * 4) * 0.08, player.z + 0.2);
        s.scale.set(Math.cos(popAnim.t * 6) * e, e, 1);
        if (Math.random() < dt * 25) fxAdd.spawn({ x: s.position.x, y: s.position.y + 0.5, z: s.position.z, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, color: COL.gold, size: 0.18, life: 0.6 });
        if (popAnim.t > 1.6) popAnim = null;
      }

      fxAdd.update(dt, t);
      fxNorm.update(dt, t);
      Sound.update(dt, S.vh);

      if (toastTimer > 0) { toastTimer -= dt; $('toast').classList.toggle('hidden', toastTimer <= 0); }
      mmT -= dt;
      if (mmT <= 0 && !$('hud').classList.contains('hidden')) { drawMinimap(target, t); mmT = 1 / 30; }

      composer.render(dt);
    }

    refreshUI();
    setLoad(1);
    // Debug / quick-start helpers: ?auto=1 skips menus
    if (params.get('auto')) {
      $('loading').classList.add('hidden');
      $('hud').classList.remove('hidden');
      S.mode = params.get('mode') || 'play';
      if (params.has('done')) {
        const n = +params.get('done');
        MISSIONS.forEach((m, i) => { if (i < n) { m.state = 2; S.inv[m.tool] = true; document.querySelector(`.slot[data-tool="${m.tool}"]`).classList.add('used'); } });
        if (n >= 1) { props.stationBroken.visible = false; props.stationRepaired.visible = true; wild.fish.forEach((f) => (f.s.visible = true)); }
        if (n >= 2) { props.turtleTrapped.visible = false; props.turtleFree.visible = true; props.turtle.free = true; }
        if (n >= 3) { props.plastic.visible = false; wild.flamingos.forEach((f) => { f.s.visible = true; f.a = 2; }); wild.heron.s.visible = true; wild.heron.a = 2; }
        if (n >= 4) { props.plotSpots.forEach((p) => { const tr = addTree(p.x, p.z, 0.45, {}); tr.group.scale.setScalar(0.5); }); wild.ray.s.visible = true; }
        S.health = n * 25; S.vh = S.health / 100; applyHealth(S.vh);
      }
      camera.position.set(player.x, 9, player.z + 20);
      refreshUI();
    } else {
      setTimeout(goTitle, 350);
    }
    frame();
  }
})();
