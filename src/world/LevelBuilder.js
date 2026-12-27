// Ashfall Express v7.0 — Expanded Photorealistic World, Sculpted 3D Vehicles, Furnished Building Interiors,
// Grounded Left-Window Valley, Real Express Train Inside & Out, Billowing Sky Smoke, Perimeter Fence & Fireball Damage
import * as THREE from 'three';

export const STAGE_DEFS = [
  {
    id: 0,
    shortTag: '01 • Ash District',
    tag: 'STAGE 1/4 • EXPANDED ASH FALL DISTRICT',
    objective: 'FIGHT THROUGH DOWNTOWN & FREIGHT PLAZA TO THE RAIL YARD',
    onTrain: false,
    length: 280,
    width: 86,
    spawn: [0, 1.75, 5],
    goalZ: -266,
    goalX: 0,
    vo: {
      file: 'vo_01_eruption_intro.mp3',
      speaker: 'DISPATCH / VANCE',
      text: '"Mount Cinder has breached its northern caldera! Pyroclastic surge inbound—fight through the Ash District and freight plaza to reach the Ashfall Express!"',
    },
    midVo: {
      zTrigger: -115,
      file: 'vo_02_boss_hijack.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (PA)',
      text: '"Attention Caldera! This armored train belongs to Ironjaw now. The gates are sealed—anyone trying to board gets put down in the ash!"',
    },
    enemies: [
      { type: 'rifle', x: -5.4,  z: -22 },
      { type: 'smg',   x:  5.2,  z: -28 },
      { type: 'rifle', x:  0.8,  z: -42 },
      { type: 'smg',   x: -6.2,  z: -54 },
      { type: 'rifle', x:  5.8,  z: -62 },
      { type: 'heavy', x:  0.0,  z: -76 },
      { type: 'smg',   x: -5.6,  z: -88 },
      { type: 'rifle', x:  5.4,  z: -98 },
      { type: 'rifle', x: -3.2,  z: -114 },
      { type: 'smg',   x:  4.8,  z: -124 },
      { type: 'heavy', x: -1.5,  z: -138 },
      { type: 'rifle', x:  5.2,  z: -152 },
      { type: 'smg',   x: -5.4,  z: -162 },
      { type: 'rifle', x:  2.2,  z: -176 },
      { type: 'heavy', x: -2.4,  z: -190 },
      { type: 'smg',   x:  5.8,  z: -202 },
      { type: 'rifle', x: -5.0,  z: -214 },
      { type: 'smg',   x:  3.6,  z: -226 },
      { type: 'heavy', x:  0.0,  z: -238 },
      { type: 'rifle', x: -4.8,  z: -250 },
      { type: 'smg',   x:  4.8,  z: -254 },
      // Alley & building flankers
      { type: 'smg',   x: -31.0, z: -34 },
      { type: 'rifle', x:  31.0, z: -48 },
      { type: 'smg',   x: -20.5, z: -66 },
      { type: 'rifle', x:  32.0, z: -84 },
      { type: 'heavy', x: -31.5, z: -112 },
      { type: 'smg',   x:  21.0, z: -140 },
      { type: 'rifle', x: -30.5, z: -172 },
      { type: 'smg',   x:  31.5, z: -196 },
      { type: 'heavy', x: -20.5, z: -222 },
    ],
  },
  {
    id: 1,
    shortTag: '02 • Rail Yard',
    tag: 'STAGE 2/4 • CALDERA FREIGHT & RAIL YARD',
    objective: 'CLEAR THE FREIGHT YARD & BOARD THE EXPRESS',
    onTrain: false,
    length: 216,
    width: 34,
    spawn: [0, 1.75, 5],
    goalZ: -202,
    goalX: 5.0,
    vo: {
      file: 'vo_03_railyard_breach.mp3',
      speaker: 'VANCE',
      text: '"There it is—the Ashfall Express! They\'re spooling up the engine. Clear the freight yard and leap onto the boarding ramp before it pulls out!"',
    },
    midVo: {
      zTrigger: -102,
      file: 'vo_bark_04_raider_f1_breach.mp3',
      speaker: 'IRONJAW PLATFORM COMMAND',
      text: '"He\'s pushing past the fuel tanks! Lock down the boarding ramp and keep him off the train!"',
    },
    enemies: [
      { type: 'smg',   x: -6.4, z: -20 },
      { type: 'rifle', x:  5.2, z: -28 },
      { type: 'rifle', x: -3.5, z: -44 },
      { type: 'heavy', x:  4.2, z: -56 },
      { type: 'smg',   x: -7.2, z: -70 },
      { type: 'rifle', x:  3.2, z: -82 },
      { type: 'smg',   x: -2.4, z: -96 },
      { type: 'rifle', x:  4.4, z: -108 },
      { type: 'heavy', x: -4.2, z: -122 },
      { type: 'smg',   x:  3.6, z: -134 },
      { type: 'rifle', x: -6.0, z: -146 },
      { type: 'heavy', x:  2.2, z: -158 },
      { type: 'smg',   x: -4.8, z: -170 },
      { type: 'rifle', x:  3.8, z: -182 },
      { type: 'rifle', x: -1.8, z: -192 },
      { type: 'heavy', x:  4.2, z: -196 },
    ],
  },
  {
    id: 2,
    shortTag: '03 • Armored Cars',
    tag: 'STAGE 3/4 • THE ARMORED EXPRESS CARS',
    objective: 'FIGHT CAR-BY-CAR TO THE LOCOMOTIVE',
    onTrain: true,
    length: 148,
    width: 6.8,
    spawn: [0, 1.75, 4],
    goalZ: -138,
    goalX: 0,
    vo: {
      file: 'vo_04_boarded_train.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (TRAIN PA)',
      text: '"We\'ve got an intruder on the rear car! Lock every bulkhead, gun him down, and keep him away from my locomotive!"',
    },
    enemies: [
      { type: 'smg',   x: -1.5, z: -18 },
      { type: 'rifle', x:  1.6, z: -28 },
      { type: 'smg',   x: -1.5, z: -42 },
      { type: 'rifle', x:  1.6, z: -54 },
      { type: 'heavy', x:  0.0, z: -68 },
      { type: 'smg',   x: -1.6, z: -82 },
      { type: 'rifle', x:  1.5, z: -94 },
      { type: 'heavy', x:  0.0, z: -108 },
      { type: 'smg',   x: -1.5, z: -120 },
      { type: 'rifle', x:  1.5, z: -128 },
    ],
  },
  {
    id: 3,
    shortTag: '04 • Locomotive',
    tag: 'STAGE 4/4 • THE LOCOMOTIVE',
    objective: 'DEFEAT KRAG & ENGAGE OVERDRIVE',
    onTrain: true,
    length: 88,
    width: 7.4,
    spawn: [0, 1.75, 4],
    goalZ: -76,
    goalX: 0,
    vo: {
      file: 'vo_05_locomotive_boss.mp3',
      speaker: 'KRAG — IRONJAW LEADER',
      text: '"You fought through my men to reach the engine. Impressive. Too bad this train only leaves the valley with Ironjaw at the controls. Kill him!"',
    },
    enemies: [
      { type: 'smg',   x: -2.0, z: -18 },
      { type: 'rifle', x:  2.0, z: -24 },
      { type: 'heavy', x:  0.0, z: -34 },
      { type: 'rifle', x: -2.1, z: -44 },
      { type: 'smg',   x:  2.1, z: -48 },
      { type: 'rifle', x: -1.8, z: -58 },
      { type: 'boss',  x:  0.0, z: -64 },
    ],
  },
];

export class LevelBuilder {
  constructor(scene) {
    this.scene = scene;
    this.loader = new THREE.TextureLoader();
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.colliders = [];
    this.coverNodes = [];
    this.pickups = [];
    this.explodables = [];
    this.movingScenery = [];
    this.flickerLights = [];
    this.firePlumes = [];
    this.smokeBillows = [];
    this.damageDecals = [];
    this.worldBounds = { minX: -42, maxX: 42, minZ: -270, maxZ: 11 };
    this.emberSystem = null;
    this.goalBeacon = null;

    this.qualityMode = 'basic';
    this._initMaterials();
    this._initTrainInteriorAssets();
    this._initSkybox();
    this._initEmbers();
  }

  _initTrainInteriorAssets() {
    const loadPropTex = (path) => {
      const t = this.loader.load(path);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    this.matTrainWainscot = new THREE.MeshStandardMaterial({
      map: this._loadTex('./assets/textures/train_wainscot_wood.jpg', 18, 1, true),
      roughness: 0.56, metalness: 0.18, color: 0xe8ded2,
    });
    this.matTrainBulkhead = new THREE.MeshStandardMaterial({
      map: this._loadTex('./assets/textures/train_bulkhead_wall.jpg', 2, 2, true),
      roughness: 0.52, metalness: 0.48, color: 0xd4d8cf,
    });
    this.matTrainAisle = new THREE.MeshStandardMaterial({
      map: this._loadTex('./assets/textures/train_aisle_tread.jpg', 1, 24, true),
      roughness: 0.48, metalness: 0.62, color: 0xc8ccd0,
    });
    this.matTrainCeiling = new THREE.MeshStandardMaterial({
      map: this._loadTex('./assets/textures/train_ceiling_ribs.jpg', 2, 22, true),
      roughness: 0.55, metalness: 0.52, color: 0xc2c6ca,
    });
    this.matTrainRubber = new THREE.MeshStandardMaterial({
      map: this._loadTex('./assets/textures/train_rubber_floor.jpg', 3, 28, true),
      roughness: 0.78, metalness: 0.12, color: 0xb8b2ac,
    });
    this.texTrainSeat = loadPropTex('./assets/sprites/train_bench_seat.png');
    this.texTrainDoor = loadPropTex('./assets/sprites/train_bulkhead_door.png');
    this.texTrainWeaponRack = loadPropTex('./assets/sprites/train_weapon_rack.png');
    this.texTrainMapTable = loadPropTex('./assets/sprites/train_map_table.png');
    this.texTrainLantern = loadPropTex('./assets/sprites/train_cabin_lantern.png');
    this.texTrainLocker = loadPropTex('./assets/sprites/train_crew_locker.png');

    // Shared warm glow halo texture (replaces 40+ PointLights so Stage 1 WebGL NEVER overflows!)
    const gc = document.createElement('canvas');
    gc.width = 128; gc.height = 128;
    const gg = gc.getContext('2d');
    const gr = gg.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0.0, 'rgba(255,230,175,0.85)');
    gr.addColorStop(0.4, 'rgba(255,140,48,0.42)');
    gr.addColorStop(1.0, 'rgba(255,60,10,0.0)');
    gg.fillStyle = gr; gg.fillRect(0, 0, 128, 128);
    this.warmHaloTex = new THREE.CanvasTexture(gc);
    this.warmHaloTex.colorSpace = THREE.SRGBColorSpace;
  }

  _loadTex(path, repeatX = 1, repeatY = 1, isColor = true) {
    const tex = this.loader.load(path);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  _makePBR(albedo, normal, rx, ry, rough = 0.72, metal = 0.18) {
    return new THREE.MeshStandardMaterial({
      map: this._loadTex(albedo, rx, ry, true),
      normalMap: this._loadTex(normal, rx, ry, false),
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughness: rough,
      metalness: metal,
    });
  }

  _makeWoodCrateTex() {
    if (this._woodCrateTex) return this._woodCrateTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#8b633c';
    g.fillRect(0, 0, 256, 256);
    // Horizontal wood slats + grain lines
    for (let y = 0; y < 256; y += 32) {
      g.fillStyle = y % 64 === 0 ? '#7e5834' : '#966d45';
      g.fillRect(0, y, 256, 30);
      g.fillStyle = 'rgba(25,14,6,0.55)';
      g.fillRect(0, y + 30, 256, 2);
      for (let i = 0; i < 14; i++) {
        g.fillStyle = 'rgba(42,24,10,0.18)';
        g.fillRect(0, y + Math.random() * 28, 256, 1.5);
      }
    }
    // Outer frame & diagonal brace
    g.strokeStyle = '#5a3b1f';
    g.lineWidth = 22;
    g.strokeRect(11, 11, 234, 234);
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(22, 234); g.lineTo(234, 22);
    g.stroke();
    // Stencil mark
    g.fillStyle = 'rgba(22,18,14,0.72)';
    g.font = 'bold 20px monospace';
    g.textAlign = 'center';
    g.fillText('CALDERA CARGO', 128, 128);
    g.font = 'bold 14px monospace';
    g.fillText('HANDLE WITH CARE', 128, 152);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._woodCrateTex = tex;
    return tex;
  }

  _makeCardboardTex() {
    if (this._cardboardTex) return this._cardboardTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#a9845a';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${130 + (i % 35)},${95 + (i % 25)},${62 + (i % 18)},0.25)`;
      g.fillRect(Math.random() * 256, Math.random() * 256, 8, 3);
    }
    // Packing tape seam
    g.fillStyle = 'rgba(210,185,142,0.75)';
    g.fillRect(0, 116, 256, 22);
    g.strokeStyle = 'rgba(82,58,36,0.5)';
    g.lineWidth = 2;
    g.strokeRect(2, 2, 252, 252);
    // White shipping label + barcode lines
    g.fillStyle = '#ebe6dc';
    g.fillRect(28, 34, 88, 56);
    g.fillStyle = '#222';
    for (let bx = 36; bx < 108; bx += 4) {
      g.fillRect(bx, 66, bx % 8 === 0 ? 2 : 1, 18);
    }
    g.font = 'bold 11px sans-serif';
    g.fillText('SUPPLY #409', 34, 52);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._cardboardTex = tex;
    return tex;
  }

  _makeChainLinkTex() {
    if (this._chainLinkTex) return this._chainLinkTex;
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(182,190,198,0.88)';
    g.lineWidth = 3.2;
    const step = 16;
    for (let x = -128; x < 256; x += step) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 128, 128); g.stroke();
      g.beginPath(); g.moveTo(x + 128, 0); g.lineTo(x, 128); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 4);
    this._chainLinkTex = tex;
    return tex;
  }

  _makeScorchMarkTex() {
    if (this._scorchMarkTex) return this._scorchMarkTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 256);
    const gr = g.createRadialGradient(128, 128, 14, 128, 128, 120);
    gr.addColorStop(0.0, 'rgba(6,4,3,0.98)');
    gr.addColorStop(0.45, 'rgba(18,10,6,0.88)');
    gr.addColorStop(0.75, 'rgba(55,22,8,0.45)');
    gr.addColorStop(1.0, 'rgba(0,0,0,0.0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
    // Glowing cracked magma rim
    g.strokeStyle = 'rgba(255,112,24,0.82)';
    g.lineWidth = 4;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.2;
      g.beginPath();
      g.moveTo(128 + Math.cos(a) * 18, 128 + Math.sin(a) * 18);
      g.lineTo(128 + Math.cos(a + 0.14) * 58, 128 + Math.sin(a + 0.14) * 58);
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._scorchMarkTex = tex;
    return tex;
  }

  _makeLocoConsoleTex() {
    if (this._locoConsoleTex) return this._locoConsoleTex;
    const c = document.createElement('canvas');
    c.width = 512; c.height = 192;
    const g = c.getContext('2d');
    g.fillStyle = '#15181d';
    g.fillRect(0, 0, 512, 192);
    // Analog pressure & speed dials
    for (let i = 0; i < 4; i++) {
      const cx = 56 + i * 74, cy = 88;
      g.fillStyle = '#0a0d10';
      g.beginPath(); g.arc(cx, cy, 28, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#6d7882'; g.lineWidth = 3; g.stroke();
      g.strokeStyle = i === 1 ? '#ff4422' : '#38ff9c';
      g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(-0.6 + i * 0.5) * 20, cy + Math.sin(-0.6 + i * 0.5) * 20); g.stroke();
    }
    // Digital telemetry screen
    g.fillStyle = '#072219';
    g.fillRect(344, 24, 146, 136);
    g.strokeStyle = '#38ff9c';
    g.lineWidth = 2;
    g.strokeRect(344, 24, 146, 136);
    g.fillStyle = '#38ff9c';
    g.font = 'bold 16px monospace';
    g.fillText('TURBINE: 108%', 354, 54);
    g.fillText('SPEED: 142 MPH', 354, 82);
    g.fillStyle = '#ff9c38';
    g.fillText('CALDERA: CRIT', 354, 112);
    g.fillStyle = '#38ff9c';
    g.fillText('OVERDRIVE RDY', 354, 142);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._locoConsoleTex = tex;
    return tex;
  }

  _initMaterials() {
    this.matAsphalt = this._makePBR('./assets/textures/tex_volcanic_asphalt.jpg', './assets/textures/tex_volcanic_asphalt_nrm.jpg', 10, 62, 0.76, 0.14);
    this.matRuin = this._makePBR('./assets/textures/tex_concrete_ruin.jpg', './assets/textures/tex_concrete_ruin_nrm.jpg', 4, 2, 0.85, 0.08);
    this.matSteel = this._makePBR('./assets/textures/tex_armored_steel.jpg', './assets/textures/tex_armored_steel_nrm.jpg', 2, 2, 0.44, 0.72);
    this.matInterior = this._makePBR('./assets/textures/tex_train_interior.jpg', './assets/textures/tex_train_interior_nrm.jpg', 14, 1, 0.50, 0.65);
    this.matFloor = this._makePBR('./assets/textures/tex_train_floor.jpg', './assets/textures/tex_train_floor_nrm.jpg', 2, 30, 0.52, 0.68);
    this.matDarkSteel = new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.40, metalness: 0.84 });
    this.matGalvSteel = new THREE.MeshStandardMaterial({ color: 0x7a828a, roughness: 0.36, metalness: 0.82 });
    this.matConcreteLight = new THREE.MeshStandardMaterial({ color: 0x5c534c, roughness: 0.88, metalness: 0.06 });
    this.matTire = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.88, metalness: 0.08 });
    this.matRim = new THREE.MeshStandardMaterial({ color: 0xc2cad2, roughness: 0.24, metalness: 0.86 });
    this.matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x325068, roughness: 0.08, metalness: 0.15, clearcoat: 1.0, transparent: true, opacity: 0.42,
    });
    this.matWinWarm = new THREE.MeshStandardMaterial({ color: 0xffa44a, emissive: 0xff6e18, emissiveIntensity: 0.9, roughness: 0.3 });
    this.matWinDark = new THREE.MeshStandardMaterial({ color: 0x181312, roughness: 0.35, metalness: 0.5 });
    this.matBarrelRed = new THREE.MeshStandardMaterial({ color: 0xc92212, roughness: 0.38, metalness: 0.55 });
    this.matHazardStripe = new THREE.MeshStandardMaterial({ color: 0xf0b21a, roughness: 0.42, metalness: 0.3 });
    this.matCharred = new THREE.MeshStandardMaterial({ color: 0x171413, roughness: 0.94, metalness: 0.22 });
    this.matBeacon = new THREE.MeshBasicMaterial({ color: 0x38ff9c, transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    this.matWoodCrate = new THREE.MeshStandardMaterial({ map: this._makeWoodCrateTex(), roughness: 0.82, metalness: 0.05 });
    this.matCardboard = new THREE.MeshStandardMaterial({ map: this._makeCardboardTex(), roughness: 0.90, metalness: 0.02 });
    this.matSeatCushion = new THREE.MeshStandardMaterial({ color: 0x622c24, roughness: 0.78, metalness: 0.06 });
    this.matChainLink = new THREE.MeshStandardMaterial({
      map: this._makeChainLinkTex(), transparent: true, alphaTest: 0.12, side: THREE.DoubleSide, roughness: 0.45, metalness: 0.78,
    });
    this.matScorchDecal = new THREE.MeshBasicMaterial({
      map: this._makeScorchMarkTex(), transparent: true, opacity: 0.94, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide,
    });

    const fireTex = this.loader.load('./assets/sprites/prop_fire_plume.jpg');
    fireTex.colorSpace = THREE.SRGBColorSpace;
    this.matFirePlume = new THREE.MeshBasicMaterial({
      map: fireTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0.92,
    });
    this.cloudSmokeTex = this.loader.load('./assets/textures/cloud_cumulus_real.png');
    this.cloudSmokeTex.colorSpace = THREE.SRGBColorSpace;
  }

  _initSkybox() {
    const skyTex = this.loader.load('./assets/textures/sky_ashfall_volcano.jpg');
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyGeo = new THREE.SphereGeometry(360, 40, 24);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);
    this._buildRealClouds();
  }

  // v7.0: Dragon-game real cumulus clouds repurposed into billowing volcanic ash & smoke plumes across the sky!
  _buildRealClouds() {
    this.clouds = [];
    const smokeTints = [0x262120, 0x352b27, 0x1d1918, 0x4c362c, 0x6b3a24, 0x2e2522];
    for (let i = 0; i < 44; i++) {
      const isRisingPlume = i < 24;
      const tint = smokeTints[i % smokeTints.length];
      const mat = new THREE.SpriteMaterial({
        map: this.cloudSmokeTex,
        color: tint,
        transparent: true,
        opacity: isRisingPlume ? (0.58 + (i % 4) * 0.08) : (0.48 + (i % 3) * 0.09),
        depthWrite: false,
        rotation: (i * 0.73) % (Math.PI * 2),
      });
      const sp = new THREE.Sprite(mat);
      const ang = (i / 44) * Math.PI * 2;
      const rad = isRisingPlume ? (52 + (i % 5) * 30) : (95 + (i % 4) * 38);
      const baseY = isRisingPlume ? (18 + (i % 6) * 9) : (52 + (i % 4) * 14);
      const baseScale = isRisingPlume ? (38 + (i % 4) * 15) : (58 + (i % 4) * 22);
      sp.position.set(Math.cos(ang) * rad, baseY, -85 + Math.sin(ang) * rad);
      sp.scale.set(baseScale * 1.38, baseScale * 0.92, 1);
      this.scene.add(sp);
      this.clouds.push({
        sp,
        isRisingPlume,
        baseY,
        maxY: baseY + (isRisingPlume ? 48 : 18),
        baseScale,
        baseOpacity: mat.opacity,
        driftX: (isRisingPlume ? 1.4 : 2.1) + (i % 3) * 0.65,
        riseY: isRisingPlume ? (1.25 + (i % 4) * 0.45) : 0.15,
        rotSpeed: ((i % 2 === 0 ? 1 : -1) * (0.04 + (i % 3) * 0.02)),
      });
    }
  }

  _addFoliageTree(texName, x, z, h = 9.5, baseY = 0) {
    if (!this._treeMats) this._treeMats = {};
    if (!this._treeMats[texName]) {
      const tx = this.loader.load(`./assets/textures/${texName}`);
      tx.colorSpace = THREE.SRGBColorSpace;
      this._treeMats[texName] = new THREE.MeshStandardMaterial({
        map: tx,
        color: 0xb8a698,
        transparent: true,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.88,
      });
    }
    const mat = this._treeMats[texName];
    const grp = new THREE.Group();
    const w = h * 0.92;
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    p1.position.y = h * 0.48;
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    p2.position.y = h * 0.48;
    p2.rotation.y = Math.PI * 0.5;
    grp.add(p1, p2);
    grp.position.set(x, baseY, z);
    grp.rotation.y = (x * 0.3 + z * 0.2) % 6.28;
    this.group.add(grp);
    return grp;
  }

  _makeRoundEmberTex() {
    if (this._roundEmberTex) return this._roundEmberTex;
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 64, 64);
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0.0, 'rgba(255, 250, 220, 1.0)');
    gr.addColorStop(0.32, 'rgba(255, 165, 62, 0.92)');
    gr.addColorStop(0.68, 'rgba(235, 72, 16, 0.42)');
    gr.addColorStop(1.0, 'rgba(180, 30, 0, 0.0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._roundEmberTex = tex;
    return tex;
  }

  _initEmbers() {
    const count = 640;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 96;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = -Math.random() * 280 + 12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: this._makeRoundEmberTex(),
      color: 0xffa652,
      size: 0.34,
      transparent: true,
      alphaTest: 0.02,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberSystem = new THREE.Points(geo, mat);
    this.scene.add(this.emberSystem);
  }

  _addBox(w, h, d, x, y, z, mat, collide = true, isCover = false) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    if (collide) {
      this.colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, maxY: y + h / 2 });
    }
    if (isCover) {
      this.coverNodes.push({ x, z: z - d / 2 - 0.85, occupied: false });
    }
    return mesh;
  }

  _addCylinder(rTop, rBot, h, x, y, z, mat, collide = true, isCover = false, segs = 20) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    const r = Math.max(rTop, rBot);
    if (collide) {
      this.colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, maxY: y + h / 2 });
    }
    if (isCover) {
      this.coverNodes.push({ x, z: z - r - 0.85, occupied: false });
    }
    return mesh;
  }

  // --- v7.0 REALISTIC BUILDING & TRAIN INTERIOR PROPS ---
  _addWoodenCrate(x, y, z, w = 1.1, h = 1.0, d = 1.1, rotY = 0, collide = true, isCover = false) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.matWoodCrate);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = rotY;
    this.group.add(mesh);
    if (collide) {
      const r = Math.max(w, d) * 0.52;
      this.colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, maxY: y + h });
    }
    if (isCover) this.coverNodes.push({ x, z: z - d / 2 - 0.85, occupied: false });
    return mesh;
  }

  _addCardboardBox(x, y, z, w = 0.68, h = 0.55, d = 0.62, rotY = 0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.matCardboard);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = rotY;
    this.group.add(mesh);
    return mesh;
  }

  _addPropBarrel(x, z, colorHex = 0x2c4b6e, collide = true) {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.44, metalness: 0.58 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.12, 18), mat);
    body.position.y = 0.56;
    const rib1 = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.026, 8, 18), this.matDarkSteel);
    rib1.rotation.x = Math.PI / 2; rib1.position.y = 0.84;
    const rib2 = rib1.clone(); rib2.position.y = 0.30;
    const rimT = rib1.clone(); rimT.position.y = 1.11;
    const bung = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 10), this.matGalvSteel);
    bung.position.set(0.14, 1.14, 0.06);
    grp.add(body, rib1, rib2, rimT, bung);
    grp.position.set(x, 0, z);
    this.group.add(grp);
    if (collide) {
      this.colliders.push({ minX: x - 0.42, maxX: x + 0.42, minZ: z - 0.42, maxZ: z + 0.42, maxY: 1.15 });
    }
    return grp;
  }

  _addWarehouseShelf(x, z, rotY = 0, len = 3.2) {
    const grp = new THREE.Group();
    const depth = 0.85, height = 2.65;
    const postGeo = new THREE.BoxGeometry(0.08, height, 0.08);
    for (const px of [-len / 2 + 0.05, len / 2 - 0.05]) {
      for (const pz of [-depth / 2 + 0.05, depth / 2 - 0.05]) {
        const post = new THREE.Mesh(postGeo, this.matGalvSteel);
        post.position.set(px, height / 2, pz);
        grp.add(post);
      }
    }
    const deckGeo = new THREE.BoxGeometry(len, 0.06, depth);
    const levels = [0.22, 0.92, 1.62, 2.32];
    const supplyColors = [0x3b4c36, 0x8a3428, 0x2d4862, 0xc29238];
    levels.forEach((sy, li) => {
      const deck = new THREE.Mesh(deckGeo, this.matDarkSteel);
      deck.position.set(0, sy, 0);
      grp.add(deck);
      // Populate shelves with realistic boxes, supply cans & containers
      if (li < 3) {
        const slots = Math.max(2, Math.floor(len / 0.85));
        for (let s = 0; s < slots; s++) {
          const sx = -len / 2 + 0.48 + s * (len / slots);
          if ((s + li) % 2 === 0) {
            const bw = 0.46 + ((s * 7 + li) % 3) * 0.08;
            const bh = 0.36 + ((s + li) % 2) * 0.12;
            const bx = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.52), this.matCardboard);
            bx.position.set(sx, sy + 0.03 + bh / 2, (s % 2 - 0.5) * 0.1);
            bx.rotation.y = ((s - li) * 0.12);
            grp.add(bx);
          } else {
            const can = new THREE.Mesh(
              new THREE.CylinderGeometry(0.14, 0.15, 0.38, 12),
              new THREE.MeshStandardMaterial({ color: supplyColors[(s + li) % supplyColors.length], roughness: 0.42, metalness: 0.55 })
            );
            can.position.set(sx - 0.14, sy + 0.22, 0.08);
            const can2 = can.clone();
            can2.position.set(sx + 0.16, sy + 0.22, -0.06);
            grp.add(can, can2);
          }
        }
      }
    });
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);

    const hw = Math.abs(Math.cos(rotY)) * (len / 2) + Math.abs(Math.sin(rotY)) * (depth / 2);
    const hd = Math.abs(Math.sin(rotY)) * (len / 2) + Math.abs(Math.cos(rotY)) * (depth / 2);
    this.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, maxY: height });
    return grp;
  }

  // --- v7.0 INDUSTRIAL CHAIN-LINK PERIMETER FENCE ---
  _addPerimeterFence(x1, z1, x2, z2, height = 3.8) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.5) return;
    const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
    const ang = Math.atan2(dx, dz);

    const grp = new THREE.Group();
    // Concrete curb footer (grounded into terrain so zero gaps!)
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, len), this.matConcreteLight);
    curb.position.y = 0.22;
    grp.add(curb);

    // Chain-link mesh panel
    const meshMat = this.matChainLink.clone();
    meshMat.map = this._makeChainLinkTex().clone();
    meshMat.map.needsUpdate = true;
    meshMat.map.repeat.set(Math.max(2, Math.round(len / 2.2)), 2.2);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, height - 0.45), meshMat);
    panel.rotation.y = Math.PI / 2;
    panel.position.y = 0.5 + (height - 0.45) / 2;
    grp.add(panel);

    // Top & mid galvanized steel rails
    const railGeo = new THREE.CylinderGeometry(0.055, 0.055, len, 8);
    railGeo.rotateX(Math.PI / 2);
    const topRail = new THREE.Mesh(railGeo, this.matGalvSteel);
    topRail.position.y = height;
    const midRail = new THREE.Mesh(railGeo, this.matGalvSteel);
    midRail.position.y = height * 0.52;
    grp.add(topRail, midRail);

    // Vertical posts + angled barbed-wire security arms every 5m
    const postCount = Math.max(2, Math.floor(len / 5.0) + 1);
    const postGeo = new THREE.CylinderGeometry(0.075, 0.085, height + 0.3, 10);
    const armGeo = new THREE.BoxGeometry(0.55, 0.06, 0.06);
    for (let i = 0; i < postCount; i++) {
      const pz = -len / 2 + (i / (postCount - 1)) * len;
      const post = new THREE.Mesh(postGeo, this.matGalvSteel);
      post.position.set(0, height / 2, pz);
      const arm = new THREE.Mesh(armGeo, this.matGalvSteel);
      arm.position.set(0.18, height + 0.2, pz);
      arm.rotation.z = 0.65;
      grp.add(post, arm);
      // Hazard sign every 3rd post
      if (i > 0 && i < postCount - 1 && i % 4 === 0) {
        const warn = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.52, 0.72), this.matHazardStripe);
        warn.position.set(0, 2.0, pz);
        grp.add(warn);
      }
    }

    grp.position.set(mx, 0, mz);
    grp.rotation.y = ang;
    this.group.add(grp);

    const hw = Math.abs(dx) * 0.5 + 0.35;
    const hd = Math.abs(dz) * 0.5 + 0.35;
    this.colliders.push({ minX: mx - hw, maxX: mx + hw, minZ: mz - hd, maxZ: mz + hd, maxY: height + 0.4 });
  }

  _addJerseyBarrier(x, z, len = 3.8, rotY = 0) {
    const grp = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.45, 0.85), this.matConcreteLight);
    base.position.y = 0.225;
    const mid = new THREE.Mesh(new THREE.BoxGeometry(len, 0.62, 0.52), this.matConcreteLight);
    mid.position.y = 0.72;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, len, 14), this.matConcreteLight);
    cap.rotation.z = Math.PI / 2;
    cap.position.y = 1.04;
    const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.35, 10);
    const pL = new THREE.Mesh(postGeo, this.matHazardStripe);
    pL.position.set(-len * 0.42, 1.22, 0);
    const pR = new THREE.Mesh(postGeo, this.matHazardStripe);
    pR.position.set(len * 0.42, 1.22, 0);

    grp.add(base, mid, cap, pL, pR);
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);

    const hw = Math.abs(Math.cos(rotY)) * (len / 2) + Math.abs(Math.sin(rotY)) * 0.45;
    const hd = Math.abs(Math.sin(rotY)) * (len / 2) + Math.abs(Math.cos(rotY)) * 0.45;
    this.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, maxY: 1.3 });
    this.coverNodes.push({ x, z: z - hd - 0.85, occupied: false });
  }

  _addFuelBarrel(x, z) {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.22, 20), this.matBarrelRed.clone());
    body.position.y = 0.61;
    const bandTop = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.032, 10, 22), this.matHazardStripe);
    bandTop.rotation.x = Math.PI / 2; bandTop.position.y = 0.92;
    const bandBot = bandTop.clone(); bandBot.position.y = 0.30;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 12), this.matDarkSteel);
    cap.position.set(0.16, 1.24, 0.05);

    grp.add(body, bandTop, bandBot, cap);
    grp.position.set(x, 0, z);
    this.group.add(grp);

    this.colliders.push({ minX: x - 0.48, maxX: x + 0.48, minZ: z - 0.48, maxZ: z + 0.48, maxY: 1.25 });
    this.explodables.push({
      type: 'barrel',
      grp,
      hitMesh: body,
      x, y: 0.65, z,
      hp: 32,
      maxHp: 32,
      radius: 7.5,
      maxDmg: 175,
      intensity: 1.15,
      damaged: false,
      exploded: false,
    });
  }

  _makeCarPaintMat(variantIdx) {
    if (!this._carPaintMats) {
      const specs = [
        { base: '#b82e24', accent: '#621410', stripe: '#f2ece4', isPolice: false, style: 'sedan' },
        { base: '#1e2c40', accent: '#0e1622', stripe: '#eef3f8', isPolice: true,  style: 'cruiser' },
        { base: '#8e99a6', accent: '#525b66', stripe: '#cfd6de', isPolice: false, style: 'sedan' },
        { base: '#c48a2c', accent: '#765014', stripe: '#f2dfb8', isPolice: false, style: 'pickup' },
        { base: '#425245', accent: '#243026', stripe: '#98a69a', isPolice: false, style: 'suv' },
      ];
      this._carPaintMats = specs.map((sp) => {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 256;
        const g = c.getContext('2d');
        const gr = g.createLinearGradient(0, 0, 0, 256);
        gr.addColorStop(0.0, sp.base);
        gr.addColorStop(0.55, sp.base);
        gr.addColorStop(1.0, sp.accent);
        g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
        if (sp.isPolice) {
          g.fillStyle = '#f2f5f8'; g.fillRect(145, 22, 210, 185);
          g.fillStyle = '#1b2b44'; g.font = 'bold 34px Impact, Arial Black, sans-serif';
          g.textAlign = 'center'; g.fillText('METRO PD', 250, 134);
        } else {
          g.fillStyle = sp.stripe; g.globalAlpha = 0.25;
          g.fillRect(18, 132, 476, 7); g.globalAlpha = 1.0;
        }
        // Door seams & handles
        g.strokeStyle = 'rgba(10,10,12,0.58)'; g.lineWidth = 4;
        g.beginPath();
        g.moveTo(150, 20); g.lineTo(150, 225);
        g.moveTo(265, 20); g.lineTo(265, 225);
        g.moveTo(372, 20); g.lineTo(372, 225);
        g.stroke();
        g.fillStyle = '#d4dbe2';
        g.fillRect(236, 98, 22, 8); g.fillRect(344, 98, 22, 8);
        // Ash & road grime along lower rocker panel
        const dust = g.createLinearGradient(0, 190, 0, 256);
        dust.addColorStop(0, 'rgba(55,44,36,0.0)');
        dust.addColorStop(1, 'rgba(38,30,24,0.72)');
        g.fillStyle = dust; g.fillRect(0, 190, 512, 66);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return {
          isPolice: sp.isPolice,
          style: sp.style,
          mat: new THREE.MeshPhysicalMaterial({
            map: tex, color: 0xffffff, roughness: 0.24, metalness: 0.34,
            clearcoat: 0.96, clearcoatRoughness: 0.12,
          }),
        };
      });
    }
    return this._carPaintMats[variantIdx % this._carPaintMats.length];
  }

  // v7.0 TRUE SCULPTED PHOTOREALISTIC 3D VEHICLES (ExtrudeGeometry aerodynamic hulls, 5-spoke alloys, grilles, interiors)
  _addRoundedVehicle(x, z, rotY = 0.2, colorIdx = 0, burning = false) {
    const grp = new THREE.Group();
    const paintSpec = this._makeCarPaintMat(colorIdx);
    const bodyMat = paintSpec.mat;
    const style = paintSpec.style;

    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe0e6ec, roughness: 0.14, metalness: 0.92 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.62, metalness: 0.25 });
    const interiorMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.85, metalness: 0.08 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a455a, roughness: 0.06, metalness: 0.18, clearcoat: 1.0, clearcoatRoughness: 0.05,
      transparent: true, opacity: 0.72,
    });
    const alloyMat = new THREE.MeshStandardMaterial({ color: 0xd8dfe6, roughness: 0.20, metalness: 0.86 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: 0xc82418, roughness: 0.35, metalness: 0.6 });

    // 1. Sculpted beveled ExtrudeGeometry side-profile chassis hull
    const shape = new THREE.Shape();
    if (style === 'suv') {
      shape.moveTo(-2.18, 0.36);
      shape.lineTo( 2.20, 0.36);
      shape.lineTo( 2.28, 0.62);
      shape.lineTo( 2.18, 1.04);
      shape.lineTo( 1.05, 1.12);
      shape.lineTo( 0.58, 1.72);
      shape.lineTo(-1.82, 1.72);
      shape.lineTo(-2.12, 1.14);
      shape.lineTo(-2.22, 0.56);
    } else if (style === 'pickup') {
      shape.moveTo(-2.30, 0.36);
      shape.lineTo( 2.26, 0.36);
      shape.lineTo( 2.34, 0.64);
      shape.lineTo( 2.24, 1.08);
      shape.lineTo( 1.02, 1.14);
      shape.lineTo( 0.58, 1.72);
      shape.lineTo(-0.46, 1.72);
      shape.lineTo(-0.52, 1.14);
      shape.lineTo(-2.26, 1.14);
      shape.lineTo(-2.34, 0.56);
    } else {
      // Aerodynamic fastback sedan / police interceptor
      shape.moveTo(-2.24, 0.32);
      shape.lineTo( 2.26, 0.32);
      shape.lineTo( 2.34, 0.58);
      shape.lineTo( 2.16, 0.94);
      shape.lineTo( 1.04, 1.04);
      shape.lineTo( 0.42, 1.54);
      shape.lineTo(-0.96, 1.54);
      shape.lineTo(-1.58, 1.06);
      shape.lineTo(-2.22, 0.96);
      shape.lineTo(-2.30, 0.54);
    }
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.66,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.08,
      bevelSegments: 3,
    });
    extrudeGeo.translate(0, 0, -0.83);
    const hull = new THREE.Mesh(extrudeGeo, bodyMat);
    grp.add(hull);

    // 2. Sculpted cabin greenhouse glass wrap + dark A/B/C pillars + chrome beltline trim
    const cabLen = style === 'suv' ? 2.15 : (style === 'pickup' ? 0.96 : 1.56);
    const cabX = style === 'suv' ? -0.52 : (style === 'pickup' ? 0.08 : -0.26);
    const cabY = style === 'sedan' || style === 'cruiser' ? 1.29 : 1.42;
    const glassMatBright = new THREE.MeshPhysicalMaterial({
      color: 0x1a2c3c, roughness: 0.06, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.04,
      emissive: 0x122230, emissiveIntensity: 0.42,
    });
    const glassWrap = new THREE.Mesh(new THREE.BoxGeometry(cabLen, 0.38, 1.88), glassMatBright);
    glassWrap.position.set(cabX, cabY, 0);
    grp.add(glassWrap);
    for (const sz of [-0.945, 0.945]) {
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.40, 0.03), trimMat);
      bPillar.position.set(cabX, cabY, sz);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.045, 0.03), chromeMat);
      belt.position.set(0, 0.96, sz);
      grp.add(bPillar, belt);
    }

    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 1.48), interiorMat);
    dash.position.set(cabX + cabLen * 0.32, cabY - 0.14, 0);
    const seatL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.48), interiorMat);
    seatL.position.set(cabX - 0.05, cabY - 0.06, -0.36);
    const seatR = seatL.clone(); seatR.position.z = 0.36;
    grp.add(dash, seatL, seatR);

    // Recessed sloped front windshield & rear glass
    const fWin = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 1.56), glassMat);
    fWin.position.set(style === 'sedan' || style === 'cruiser' ? 0.72 : 0.80, cabY + 0.02, 0);
    fWin.rotation.z = -0.68;
    grp.add(fWin);

    // 3. Recessed black wheel wells + 4 Detailed 5-Spoke Alloy Wheels + Brake Discs/Calipers
    const wheelOffsets = [[-1.36, 0.40, 0.88], [1.36, 0.40, 0.88], [-1.36, 0.40, -0.88], [1.36, 0.40, -0.88]];
    const tireGeo = new THREE.CylinderGeometry(0.40, 0.40, 0.28, 24);
    const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.295, 18);
    const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.31, 10);
    const spokeGeo = new THREE.BoxGeometry(0.44, 0.055, 0.305);
    const wellGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.22, 18, 1, false, 0, Math.PI);

    for (const [wx, wy, wz] of wheelOffsets) {
      const well = new THREE.Mesh(wellGeo, trimMat);
      well.rotation.x = Math.PI / 2;
      well.position.set(wx, wy + 0.02, wz * 0.92);
      const tire = new THREE.Mesh(tireGeo, this.matTire);
      tire.rotation.x = Math.PI / 2; tire.position.set(wx, wy, wz);
      const rim = new THREE.Mesh(rimGeo, alloyMat);
      rim.rotation.x = Math.PI / 2; rim.position.set(wx, wy, wz);
      const hub = new THREE.Mesh(hubGeo, trimMat);
      hub.rotation.x = Math.PI / 2; hub.position.set(wx, wy, wz);
      grp.add(well, tire, rim, hub);
      for (let s = 0; s < 3; s++) {
        const sp = new THREE.Mesh(spokeGeo, alloyMat);
        sp.position.set(wx, wy, wz);
        sp.rotation.z = (s * Math.PI) / 3;
        grp.add(sp);
      }
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.26), caliperMat);
      cal.position.set(wx + 0.12, wy + 0.04, wz * 0.96);
      grp.add(cal);
    }

    // 4. Chrome slatted front grille, heavy bumpers, mirrors, license plates & twin exhausts
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 1.92), trimMat);
    bumperF.position.set(2.30, 0.44, 0);
    const bumperR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 1.92), trimMat);
    bumperR.position.set(-2.28, 0.44, 0);
    const grilleBg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.26, 1.04), trimMat);
    grilleBg.position.set(2.26, 0.72, 0);
    grp.add(bumperF, bumperR, grilleBg);
    for (let gy = -0.08; gy <= 0.09; gy += 0.08) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.98), chromeMat);
      slat.position.set(2.28, 0.72 + gy, 0);
      grp.add(slat);
    }
    const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.36), new THREE.MeshBasicMaterial({ color: 0xebe6d8 }));
    plateF.position.set(2.43, 0.44, 0);
    const plateR = plateF.clone(); plateR.position.set(-2.41, 0.46, 0);
    grp.add(plateF, plateR);

    for (const sz of [-0.96, 0.96]) {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.22), bodyMat);
      mirror.position.set(0.68, 1.12, sz);
      grp.add(mirror);
    }
    for (const sz of [-0.54, 0.54]) {
      const exPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 10), chromeMat);
      exPipe.rotation.z = Math.PI / 2;
      exPipe.position.set(-2.36, 0.30, sz);
      grp.add(exPipe);
    }

    // 5. v7.5 Enhanced Automotive Details: Hood Power Bulge, Rear Sloped Glass, Recessed Projector Headlights, Full-Width LED Tailbar, Door Handles & Shark-Fin Antenna
    const hoodBulge = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.88), bodyMat);
    hoodBulge.position.set(1.52, style === 'sedan' || style === 'cruiser' ? 1.03 : 1.13, 0);
    hoodBulge.rotation.z = -0.06;
    const rWin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 1.54), glassMat);
    rWin.position.set(style === 'suv' ? -1.94 : (style === 'pickup' ? -0.49 : -1.24), cabY + 0.01, 0);
    rWin.rotation.z = style === 'suv' ? 1.08 : (style === 'pickup' ? 1.48 : 0.62);
    const antenna = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 4), trimMat);
    antenna.position.set(cabX - cabLen * 0.32, style === 'sedan' || style === 'cruiser' ? 1.62 : 1.79, 0);
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 1.48), trimMat);
    diffuser.position.set(-2.32, 0.32, 0);
    const tailStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 1.58), new THREE.MeshBasicMaterial({ color: 0xcc1810 }));
    tailStrip.position.set(-2.28, 0.75, 0);
    grp.add(hoodBulge, rWin, antenna, diffuser, tailStrip);

    // Chrome door handles & rocker skirts along both sides
    for (const sz of [-0.95, 0.95]) {
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.038, 0.045), chromeMat);
      h1.position.set(0.18, 0.88, sz);
      const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.038, 0.045), chromeMat);
      h2.position.set(-0.74, 0.88, sz);
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.10, 0.06), trimMat);
      skirt.position.set(0, 0.34, sz * 0.98);
      grp.add(h1, h2, skirt);
    }

    // Recessed Headlight Housings + Projector LED Headlights, Turn Signals & Brake Taillights
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff8e2 });
    const ambMat = new THREE.MeshBasicMaterial({ color: 0xff9a22 });
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xff2816 });
    for (const sz of [-0.66, 0.66]) {
      const hlBezel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.19, 0.42), trimMat);
      hlBezel.position.set(2.24, 0.74, sz);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.14, 0.34), hlMat);
      hl.position.set(2.27, 0.74, sz);
      const turn = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.11, 0.14), ambMat);
      turn.position.set(2.26, 0.74, sz + (sz > 0 ? 0.22 : -0.22));
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, 0.44), tlMat);
      tl.position.set(-2.27, 0.74, sz);
      grp.add(hlBezel, hl, turn, tl);
    }

    // 6. Variant extras: Police Lightbar + Push Bar / Pickup Cargo Crates / SUV Roof Rack
    if (paintSpec.isPolice) {
      const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 1.18), trimMat);
      barBase.position.set(-0.22, 1.66, 0);
      const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.44), new THREE.MeshBasicMaterial({ color: 0xff2626 }));
      barRed.position.set(-0.22, 1.73, -0.34);
      const barBlue = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.44), new THREE.MeshBasicMaterial({ color: 0x2688ff }));
      barBlue.position.set(-0.22, 1.73, 0.34);
      const pushBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.96), trimMat);
      pushBar.position.set(2.44, 0.62, 0);
      grp.add(barBase, barRed, barBlue, pushBar);
    } else if (style === 'pickup') {
      const bedCrate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.62, 0.85), this.matWoodCrate);
      bedCrate.position.set(-1.35, 1.25, 0.2);
      grp.add(bedCrate);
    } else if (style === 'suv') {
      for (const rz of [-0.66, 0.66]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.06, 0.06), trimMat);
        rail.position.set(-0.62, 1.84, rz);
        grp.add(rail);
      }
    }

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);

    const cosR = Math.abs(Math.cos(rotY)), sinR = Math.abs(Math.sin(rotY));
    const halfX = 2.35 * cosR + 1.05 * sinR;
    const halfZ = 2.35 * sinR + 1.05 * cosR;
    this.colliders.push({ minX: x - halfX, maxX: x + halfX, minZ: z - halfZ, maxZ: z + halfZ, maxY: 1.75 });
    this.coverNodes.push({ x, z: z - halfZ - 0.9, occupied: false });

    if (burning) {
      this._addFirePlume(x + 0.9, 1.05, z, 2.2, 8);
    }

    this.explodables.push({
      type: 'vehicle',
      grp,
      hitMesh: hull,
      x, y: 0.95, z,
      hp: 95,
      maxHp: 95,
      radius: 9.5,
      maxDmg: 220,
      intensity: 1.45,
      damaged: false,
      exploded: false,
    });
  }

  // Grounded City Building (foundation plinth extends below y=0 so ZERO floating!)
  _addCityBuilding(x, z, w, h, d, facingSign) {
    this._addBox(w, h + 1.4, d, x, h / 2 - 0.7, z, this.matRuin, true);
    const faceX = x + facingSign * (w / 2 + 0.08);
    this._addBox(w + 0.5, 0.45, d + 0.5, x, h + 0.15, z, this.matDarkSteel, false);
    this._addCylinder(0.65, 0.65, 1.1, x, h + 0.8, z - d * 0.2, this.matSteel, false, false, 14);
    this._addCylinder(0.45, 0.45, 1.5, x, h + 1.0, z + d * 0.25, this.matDarkSteel, false, false, 14);

    const floors = Math.floor(h / 3.2);
    for (let f = 1; f < floors; f++) {
      const fy = f * 3.1 + 0.8;
      if (f % 2 === 1) {
        const balc = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, d * 0.68), this.matConcreteLight);
        balc.position.set(faceX + facingSign * 0.35, fy - 0.95, z);
        this.group.add(balc);
      }
      for (let wz = -d * 0.32; wz <= d * 0.33; wz += 3.1) {
        const lit = ((Math.abs(Math.round(z)) + f * 7 + Math.round(wz * 3)) % 5) === 0;
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 1.35), lit ? this.matWinWarm : this.matWinDark);
        win.position.set(faceX, fy, z + wz);
        this.group.add(win);
      }
    }
  }

  _addStreetLamp(x, z, armDir) {
    this._addCylinder(0.11, 0.16, 6.2, x, 3.1, z, this.matDarkSteel, true, false, 14);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), this.matDarkSteel);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(x + armDir * 1.0, 6.1, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), this.matWinWarm);
    bulb.position.set(x + armDir * 2.0, 5.95, z);
    this.group.add(arm, bulb);

    // v7.5: Warm additive glow halo instead of per-lamp PointLight (fixes Stage 1 WebGL shader overflow!)
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: 0xffa852, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    halo.position.set(x + armDir * 2.0, 5.9, z);
    halo.scale.set(4.6, 4.6, 1);
    this.group.add(halo);
  }

  _addFirePlume(x, y, z, scale = 2.6, intensity = 9) {
    // v7.5: Warm additive fire glow sprite instead of per-plume PointLight (prevents Stage 1 GPU uniform overflow)
    const fireHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: 0xff6b1e, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    fireHalo.position.set(x, y + scale * 0.45, z);
    fireHalo.scale.set(scale * 2.4, scale * 2.2, 1);
    this.group.add(fireHalo);

    const grp = new THREE.Group();
    const g = new THREE.PlaneGeometry(scale, scale * 1.15);
    const m1 = new THREE.Mesh(g, this.matFirePlume);
    const m2 = new THREE.Mesh(g, this.matFirePlume);
    m2.rotation.y = Math.PI / 2;
    grp.add(m1, m2);
    grp.position.set(x, y + scale * 0.45, z);
    this.group.add(grp);
    this.firePlumes.push({ grp, baseScale: 1.0, phase: Math.random() * 10 });

    // Rising dark smoke puff above active fire
    const sm = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.cloudSmokeTex, color: 0x241d1b, transparent: true, opacity: 0.52, depthWrite: false,
    }));
    sm.position.set(x, y + scale * 1.35, z);
    sm.scale.set(scale * 1.6, scale * 1.4, 1);
    this.group.add(sm);
    this.smokeBillows.push({ sp: sm, baseY: y + scale * 1.1, maxH: 9.0, baseSc: scale * 1.4, phase: Math.random() * 6 });
  }

  _makeMedkitTex() {
    if (this._medkitTex) return this._medkitTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#eceef0'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#c82020'; g.lineWidth = 14; g.strokeRect(10, 10, 236, 236);
    g.fillStyle = '#d41c24';
    g.fillRect(104, 48, 48, 160); g.fillRect(48, 104, 160, 48);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._medkitTex = tex;
    return tex;
  }

  _makeAmmoTex() {
    if (this._ammoTex) return this._ammoTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#3b4730'; g.fillRect(0, 0, 256, 128);
    g.strokeStyle = '#242c1d'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120);
    g.fillStyle = '#f2c84b';
    g.font = 'bold 30px Impact, Arial Black, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('5.56 / 12G', 128, 52);
    g.font = 'bold 20px monospace';
    g.fillText('TACTICAL AMMO', 128, 88);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._ammoTex = tex;
    return tex;
  }

  _addPickup(type, x, z) {
    const grp = new THREE.Group();
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xb8c0c8, roughness: 0.30, metalness: 0.80 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x222528, roughness: 0.55, metalness: 0.45 });

    if (type === 'medkit') {
      const caseMat = new THREE.MeshStandardMaterial({
        map: this._makeMedkitTex(), roughness: 0.34, metalness: 0.14, emissive: 0x381010, emissiveIntensity: 0.22,
      });
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.28), caseMat);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 16, Math.PI), darkMat);
      handle.position.set(0, 0.22, 0);
      const latchL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.30), metalMat);
      latchL.position.set(-0.20, 0.20, 0);
      const latchR = latchL.clone(); latchR.position.x = 0.20;
      grp.add(box, handle, latchL, latchR);
    } else if (type === 'grenade') {
      const grenMat = new THREE.MeshStandardMaterial({ color: 0x3b4d32, roughness: 0.45, metalness: 0.35, emissive: 0x1e2816, emissiveIntensity: 0.25 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a844, roughness: 0.28, metalness: 0.82 });
      for (const ox of [-0.16, 0.16]) {
        const gUnit = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), grenMat);
        body.scale.set(1, 1.18, 1);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.10, 12), brassMat);
        neck.position.y = 0.20;
        const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.045), darkMat);
        spoon.position.set(0.11, 0.08, 0); spoon.rotation.z = -0.25;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.01, 6, 14), metalMat);
        ring.position.set(-0.08, 0.22, 0);
        gUnit.add(body, neck, spoon, ring);
        gUnit.position.set(ox, 0, ox * 0.35);
        gUnit.rotation.z = ox > 0 ? -0.18 : 0.18;
        grp.add(gUnit);
      }
    } else {
      const ammoMat = new THREE.MeshStandardMaterial({
        map: this._makeAmmoTex(), roughness: 0.46, metalness: 0.45, emissive: 0x222614, emissiveIntensity: 0.24,
      });
      const oliveMat = new THREE.MeshStandardMaterial({ color: 0x36422c, roughness: 0.50, metalness: 0.45 });
      const can = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.36), ammoMat);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.40), oliveMat);
      lid.position.y = 0.22;
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.05), new THREE.MeshStandardMaterial({ color: 0xdcb04c, roughness: 0.3, metalness: 0.8 }));
      clasp.position.set(0.36, 0.14, 0);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 8, 16, Math.PI), metalMat);
      handle.position.set(0, 0.26, 0);
      grp.add(can, lid, clasp, handle);
    }

    grp.position.set(x, 0.46, z);
    this.group.add(grp);
    this.pickups.push({ type, mesh: grp, x, z, collected: false });
  }

  raycastExplodable(raycaster, dmg) {
    let best = null;
    let bestDist = Infinity;
    for (const ex of this.explodables) {
      if (ex.exploded) continue;
      const hits = raycaster.intersectObject(ex.grp, true);
      if (hits.length > 0 && hits[0].distance < bestDist) {
        bestDist = hits[0].distance;
        best = { ex, point: hits[0].point };
      }
    }
    if (!best) return null;
    best.ex.hp -= dmg;
    if (best.ex.hp <= 0) {
      this._markExploded(best.ex);
      return { exploded: true, ex: best.ex, point: best.point };
    }
    return { exploded: false, ex: best.ex, point: best.point };
  }

  damageExplodablesInRadius(center, radius) {
    const triggered = [];
    for (const ex of this.explodables) {
      if (ex.exploded) continue;
      const d = Math.hypot(ex.x - center.x, ex.z - center.z);
      if (d <= radius) {
        this._markExploded(ex);
        triggered.push(ex);
      }
    }
    return triggered;
  }

  // v7.0 Fireball Impact Detection & Visible Damage on Vehicles, Barrels & Structures!
  checkFireballImpact(pos) {
    // 1. Check direct impact on street vehicles & fuel barrels
    for (const ex of this.explodables) {
      if (ex.exploded) continue;
      const hitRad = ex.type === 'vehicle' ? 3.1 : 1.7;
      const d = Math.hypot(pos.x - ex.x, pos.z - ex.z);
      if (d <= hitRad && pos.y <= 3.2) {
        ex.hp -= 60;
        if (ex.hp <= 0) {
          this._markExploded(ex);
          return { kind: 'explodable_destroyed', ex, point: new THREE.Vector3(ex.x, 1.1, ex.z) };
        }
        // First hit visibly damages & ignites the vehicle!
        if (!ex.damaged) {
          ex.damaged = true;
          ex.grp.rotation.z += 0.09;
          ex.grp.rotation.x -= 0.05;
          const scorch = new THREE.Mesh(new THREE.CircleGeometry(1.15, 16), this.matScorchDecal);
          scorch.rotation.x = -Math.PI / 2;
          scorch.position.set(0.5, 1.18, 0);
          ex.grp.add(scorch);
          this._addFirePlume(ex.x, 1.15, ex.z, 2.1, 8.5);
        }
        return { kind: 'explodable_damaged', ex, point: new THREE.Vector3(ex.x, 1.25, ex.z) };
      }
    }

    // 2. Check impact against building walls, rooftops & solid structures
    for (const c of this.colliders) {
      if (c.maxY < 1.2) continue;
      if (pos.x >= c.minX - 0.8 && pos.x <= c.maxX + 0.8 &&
          pos.z >= c.minZ - 0.8 && pos.z <= c.maxZ + 0.8 &&
          pos.y <= c.maxY + 0.9) {
        // Place persistent glowing charred blast crater on the struck surface + burning fire plume!
        const decal = new THREE.Mesh(new THREE.CircleGeometry(1.65, 18), this.matScorchDecal);
        const onRoof = pos.y >= c.maxY - 0.8;
        if (onRoof) {
          decal.rotation.x = -Math.PI / 2;
          decal.position.set(
            THREE.MathUtils.clamp(pos.x, c.minX + 0.4, c.maxX - 0.4),
            c.maxY + 0.06,
            THREE.MathUtils.clamp(pos.z, c.minZ + 0.4, c.maxZ - 0.4)
          );
        } else {
          // Snap onto nearest vertical wall face
          const dMinX = Math.abs(pos.x - c.minX), dMaxX = Math.abs(pos.x - c.maxX);
          const dMinZ = Math.abs(pos.z - c.minZ), dMaxZ = Math.abs(pos.z - c.maxZ);
          const m = Math.min(dMinX, dMaxX, dMinZ, dMaxZ);
          const clampedY = THREE.MathUtils.clamp(pos.y, 1.4, c.maxY - 0.5);
          if (m === dMinX) {
            decal.rotation.y = -Math.PI / 2;
            decal.position.set(c.minX - 0.06, clampedY, pos.z);
          } else if (m === dMaxX) {
            decal.rotation.y = Math.PI / 2;
            decal.position.set(c.maxX + 0.06, clampedY, pos.z);
          } else if (m === dMinZ) {
            decal.rotation.y = Math.PI;
            decal.position.set(pos.x, clampedY, c.minZ - 0.06);
          } else {
            decal.position.set(pos.x, clampedY, c.maxZ + 0.06);
          }
        }
        this.group.add(decal);
        this.damageDecals.push(decal);
        if (this.damageDecals.length > 28) {
          const old = this.damageDecals.shift();
          this.group.remove(old);
        }
        if (this.firePlumes.length < 22) {
          this._addFirePlume(decal.position.x, Math.max(0.4, decal.position.y - 0.4), decal.position.z, 2.0, 8.0);
        }
        return { kind: 'structure_damaged', point: decal.position.clone() };
      }
    }
    return null;
  }

  _markExploded(ex) {
    ex.exploded = true;
    if (ex.type === 'barrel') {
      ex.grp.visible = false;
    } else if (ex.type === 'vehicle') {
      ex.grp.rotation.z += 0.14;
      ex.grp.traverse((o) => {
        if (o.isMesh && o.material) o.material = this.matCharred;
      });
      this._addFirePlume(ex.x, 1.0, ex.z, 2.9, 11);
    }
  }

  buildStage(stageIdx) {
    while (this.group.children.length > 0) this.group.remove(this.group.children.pop());
    this.colliders = [];
    this.coverNodes = [];
    this.pickups = [];
    this.explodables = [];
    this.movingScenery = [];
    this.flickerLights = [];
    this.firePlumes = [];
    this.smokeBillows = [];
    this.damageDecals = [];

    const def = STAGE_DEFS[stageIdx];
    this.currentDef = def;

    this.scene.fog = new THREE.FogExp2(def.onTrain ? 0x180e0b : 0x24120c, def.onTrain ? 0.0085 : 0.0072);

    const hemi = new THREE.HemisphereLight(0xffd2b0, 0x4b3b34, def.onTrain ? 1.65 : 1.9);
    this.group.add(hemi);
    const dir = new THREE.DirectionalLight(0xffb478, 2.55);
    dir.position.set(26, 46, -35);
    this.group.add(dir);
    const fillDir = new THREE.DirectionalLight(0x88a8d4, 1.05);
    fillDir.position.set(-28, 24, 30);
    this.group.add(fillDir);

    if (stageIdx === 0) this._buildAshStreets(def);
    else if (stageIdx === 1) this._buildRailYard(def);
    else if (stageIdx === 2) this._buildArmoredCars(def);
    else this._buildLocomotive(def);

    const beaconGeo = new THREE.CylinderGeometry(1.2, 1.2, 3.6, 24, 1, true);
    this.goalBeacon = new THREE.Mesh(beaconGeo, this.matBeacon);
    this.goalBeacon.position.set(def.goalX, 1.8, def.goalZ);
    this.group.add(this.goalBeacon);

    const beaconLight = new THREE.PointLight(0x38ff9c, 6.0, 20);
    beaconLight.position.set(def.goalX, 2.6, def.goalZ);
    this.group.add(beaconLight);
    this.setQualityPreset(this.qualityMode);
  }

  _makeUpperFacadeMat() {
    if (this._matUpperFacade) return this._matUpperFacade;
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#252120'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 1200; i++) {
      const v = 24 + Math.floor(Math.random() * 24);
      g.fillStyle = `rgba(${v},${v - 2},${v - 4},0.35)`;
      g.fillRect(Math.random() * 512, Math.random() * 256, 6 + Math.random() * 14, 3 + Math.random() * 6);
    }
    g.fillStyle = '#171414'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 232, 512, 24);
    g.fillStyle = '#3d3531'; g.fillRect(0, 22, 512, 6);
    for (let i = 0; i < 5; i++) {
      const wx = 34 + i * 96, wy = 62;
      g.fillStyle = '#121010'; g.fillRect(wx - 4, wy - 4, 64, 128);
      if (i === 1 || i === 3) {
        const wg = g.createLinearGradient(wx, wy, wx, wy + 120);
        wg.addColorStop(0, '#6a4426'); wg.addColorStop(0.55, '#a86c34'); wg.addColorStop(1, '#362113');
        g.fillStyle = wg;
      } else {
        g.fillStyle = '#181c24';
      }
      g.fillRect(wx, wy, 56, 120);
      g.fillStyle = '#141212'; g.fillRect(wx + 26, wy, 4, 120); g.fillRect(wx, wy + 56, 56, 4);
      g.fillStyle = '#4c423d'; g.fillRect(wx - 6, wy + 122, 68, 8);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    this._matUpperFacade = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78, metalness: 0.16 });
    return this._matUpperFacade;
  }

  _makeNeonSignTex(label, accentHex = '#ff9436') {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#120d0c'; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = accentHex; g.lineWidth = 8; g.strokeRect(8, 8, 496, 112);
    g.fillStyle = accentHex;
    g.font = '900 42px "Segoe UI", system-ui, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = accentHex; g.shadowBlur = 16;
    g.fillText(label, 256, 66, 456);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // v7.0 RICHLY FURNISHED ENTERABLE BUILDING (Shelves, Crates, Cardboard Boxes, Barrels & Workbench!)
  _addEnterableBuilding(cx, cz, w, d, h, label, accentHex, lootA = 'medkit', lootB = 'ammo') {
    const wallT = 0.65;
    const doorW = 3.6;
    const doorH = 3.2;
    const hw = w / 2, hd = d / 2;
    const segZ = (d - doorW) / 2;

    // Grounded foundation & concrete interior floor
    const fl = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.3, d - 0.3),
      new THREE.MeshStandardMaterial({ color: 0x3f3834, roughness: 0.74, metalness: 0.12 })
    );
    fl.rotation.x = -Math.PI / 2;
    fl.position.set(cx, 0.06, cz);
    this.group.add(fl);
    this._addBox(w + 0.4, 0.55, d + 0.4, cx, h + 0.25, cz, this.matRuin, false);
    this._addBox(w, 4.4, d, cx, h + 2.5, cz, this._makeUpperFacadeMat(), false);

    // North & South solid end-walls
    this._addBox(w, h, wallT, cx, h / 2, cz - hd, this.matRuin, true);
    this._addBox(w, h, wallT, cx, h / 2, cz + hd, this.matRuin, true);

    // West & East walls with wide walk-through doorways
    for (const side of [-1, 1]) {
      const wx = cx + side * hw;
      this._addBox(wallT, h, segZ, wx, h / 2, cz - (doorW / 2 + segZ / 2), this.matRuin, true);
      this._addBox(wallT, h, segZ, wx, h / 2, cz + (doorW / 2 + segZ / 2), this.matRuin, true);
      this._addBox(wallT + 0.18, h - doorH, doorW + 0.2, wx, doorH + (h - doorH) / 2, cz, this.matSteel, false);
    }

    // Glowing Street-Facing Neon Sign
    const faceDir = cx < 0 ? 1 : -1;
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.25),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex(label, accentHex), side: THREE.DoubleSide })
    );
    signMesh.position.set(cx + faceDir * (hw + 0.45), doorH + 0.95, cz);
    signMesh.rotation.y = faceDir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.group.add(signMesh);

    // Overhead industrial caged ceiling lights
    for (const oz of [-3.2, 3.2]) {
      const fix = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 0.36), new THREE.MeshBasicMaterial({ color: 0xffd89c }));
      fix.position.set(cx, h - 0.12, cz + oz);
      this.group.add(fix);
    }
    // v7.5: Glowing interior halo instead of 10 per-building PointLights
    const intHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: new THREE.Color(accentHex).getHex(), transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    intHalo.position.set(cx, h - 0.55, cz);
    intHalo.scale.set(5.5, 4.2, 1);
    this.group.add(intHalo);

    // --- REALISTIC INTERIOR FURNISHINGS (Leaving clear center doorway lane cz-1.6..cz+1.6!) ---
    // 1. Stocked Industrial Metal Shelves along North & South walls
    this._addWarehouseShelf(cx - 1.6, cz - hd + 1.05, 0, 3.6);
    this._addWarehouseShelf(cx + 2.2, cz - hd + 1.05, 0, 2.8);
    this._addWarehouseShelf(cx + 1.4, cz + hd - 1.05, 0, 3.4);

    // 2. Stacked Wooden Cargo Crates + Cardboard Shipping Boxes in corners
    this._addWoodenCrate(cx - hw + 1.5, 0, cz - hd + 3.0, 1.15, 1.05, 1.15, 0.12, true, true);
    this._addWoodenCrate(cx - hw + 1.6, 1.05, cz - hd + 3.05, 0.92, 0.85, 0.92, -0.18, false);
    this._addCardboardBox(cx - hw + 2.75, 0, cz - hd + 2.85, 0.72, 0.58, 0.64, 0.24);
    this._addCardboardBox(cx - hw + 2.75, 0.58, cz - hd + 2.88, 0.58, 0.48, 0.54, -0.35);

    this._addWoodenCrate(cx + hw - 1.55, 0, cz + hd - 2.9, 1.2, 1.05, 1.1, -0.08, true, true);
    this._addCardboardBox(cx + hw - 1.55, 1.05, cz + hd - 2.9, 0.66, 0.52, 0.62, 0.42);
    this._addCardboardBox(cx + hw - 2.7, 0, cz + hd - 2.5, 0.75, 0.62, 0.68, 0.14);

    // 3. Industrial 55-Gallon Barrels (blue/olive/yellow) + Workbench Counter
    this._addPropBarrel(cx - hw + 1.45, cz + hd - 2.2, 0x2c4b6e, true);
    this._addPropBarrel(cx - hw + 2.35, cz + hd - 2.55, 0x4b5c3b, true);
    this._addPropBarrel(cx - hw + 1.65, cz + hd - 3.2, 0xb88622, true);

    // Workbench table with stacked boxes on top
    this._addBox(2.4, 0.92, 1.1, cx + hw - 2.2, 0.46, cz - hd + 3.2, this.matSteel, true, true);
    this._addCardboardBox(cx + hw - 2.6, 0.92, cz - hd + 3.1, 0.52, 0.42, 0.48, 0.18);
    this._addCardboardBox(cx + hw - 1.8, 0.92, cz - hd + 3.25, 0.46, 0.36, 0.44, -0.22);

    // Interior Pickups
    if (lootA) this._addPickup(lootA, cx + faceDir * 1.4, cz - 0.6);
    if (lootB) this._addPickup(lootB, cx - faceDir * 1.6, cz + 1.1);
  }

  _buildAshStreets(def) {
    this.worldBounds = { minX: -41.5, maxX: 41.5, minZ: -def.length + 11, maxZ: 10.5 };

    // Wide grounded asphalt & outer volcanic apron so ZERO void edges ever appear!
    this.matAsphalt.roughness = 0.56;
    this.matAsphalt.metalness = 0.14;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(240, def.length + 120), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    // Crisp painted avenue lane stripes & 5 cross-street intersections
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xdcb448, transparent: true, opacity: 0.62 });
    for (let sz = 4; sz > -def.length + 14; sz -= 8) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 3.6), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.025, sz);
      this.group.add(dash);
    }
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xd8d8d0, transparent: true, opacity: 0.36 });
    for (const cz of [-38, -78, -124, -172, -222]) {
      for (let cx = -8; cx <= 8; cx += 2.2) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.4), crossMat);
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(cx, 0.028, cz);
        this.group.add(bar);
      }
    }

    // 10 WALK-IN FURNISHED 3D BUILDINGS (5 West Block, 5 East Block — Expanded World!)
    this._addEnterableBuilding(-20.5,  -20, 12.0, 15.0, 5.2, 'MERCY CLINIC',      '#46f0a8', 'medkit',  'ammo');
    this._addEnterableBuilding( 20.5,  -20, 12.0, 15.0, 5.2, 'IRONWORKS SUPPLY',  '#ff9b38', 'grenade', 'ammo');
    this._addEnterableBuilding(-20.5,  -58, 12.0, 16.0, 5.2, 'ASHFALL DINER',     '#ff5c48', 'medkit',  'grenade');
    this._addEnterableBuilding( 20.5,  -58, 12.0, 16.0, 5.2, 'TRANSIT PRECINCT',  '#52b8ff', 'ammo',    'grenade');
    this._addEnterableBuilding(-20.5, -100, 12.0, 16.0, 5.4, 'CINDER GARAGE',     '#ffaa30', 'ammo',    'medkit');
    this._addEnterableBuilding( 20.5, -100, 12.0, 16.0, 5.4, 'RAIL DISPATCH',     '#62f2b4', 'medkit',  'grenade');
    this._addEnterableBuilding(-20.5, -148, 12.0, 16.0, 5.4, 'CALDERA WAREHOUSE', '#ff9436', 'ammo',    'grenade');
    this._addEnterableBuilding( 20.5, -148, 12.0, 16.0, 5.4, 'FOUNDRY DEPOT',     '#ff5a42', 'medkit',  'ammo');
    this._addEnterableBuilding(-20.5, -198, 12.0, 16.0, 5.4, 'UNION HARDWARE',    '#58c8ff', 'grenade', 'medkit');
    this._addEnterableBuilding( 20.5, -198, 12.0, 16.0, 5.4, 'FREIGHT OFFICE',    '#62f2b4', 'ammo',    'medkit');

    // Continuous Chain-Link Perimeter Fence sealing ALL open world edges (player CANNOT walk past edge!)
    this._addPerimeterFence(-42.5,  11.5, -42.5, -def.length + 10, 4.0); // West Perimeter Fence
    this._addPerimeterFence( 42.5,  11.5,  42.5, -def.length + 10, 4.0); // East Perimeter Fence
    this._addPerimeterFence(-42.5,  11.5,  42.5,  11.5,            4.0); // South Perimeter Fence

    // Outer Grounded Skyline City Towers behind the perimeter fences (X = ±52)
    for (let z = 6; z > -def.length; z -= 20) {
      const hL = 16 + ((Math.abs(z) * 7) % 14);
      const hR = 17 + ((Math.abs(z) * 13) % 13);
      this._addCityBuilding(-52.0, z, 10.0, hL, 17.0,  1);
      this._addCityBuilding( 52.0, z, 10.0, hR, 17.0, -1);
    }

    // Streetlamps at Cross-Streets & Flanking Alleys
    for (const z of [-34, -74, -120, -168, -218]) {
      this._addStreetLamp(-11.4, z,  1);
      this._addStreetLamp( 11.4, z - 8, -1);
      this._addStreetLamp(-37.0, z - 4, 1);
      this._addStreetLamp( 37.0, z - 10, -1);
    }

    // Photorealistic trees lining intersections
    const treeSpecies = ['tree_oak_real.png', 'tree_birch_real.png', 'tree_willow_real.png'];
    const treeCoords = [
      [-12, -38, 0], [12, -38, 1], [-12, -78, 2], [12, -78, 0],
      [-12, -124, 1], [12, -124, 2], [-12, -172, 0], [12, -172, 1], [-12, -222, 2], [12, -222, 0],
    ];
    for (const [tx, tz, idx] of treeCoords) {
      this._addFoliageTree(treeSpecies[idx], tx, tz, 9.2);
    }

    // Arched Armored Rail Yard Entrance Gate at Z = -270
    const gateZ = -def.length + 10;
    this._addCylinder(1.1, 1.3, 8.5, -6.4, 4.25, gateZ, this.matSteel, true, false, 20);
    this._addCylinder(1.1, 1.3, 8.5,  6.4, 4.25, gateZ, this.matSteel, true, false, 20);
    this._addBox(38, 7.5, 2.4, -25.4, 3.75, gateZ, this.matSteel, true);
    this._addBox(38, 7.5, 2.4,  25.4, 3.75, gateZ, this.matSteel, true);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.95, 14, 28, Math.PI), this.matSteel);
    arch.position.set(0, 7.2, gateZ);
    this.group.add(arch);

    // Sculpted 3D Street Vehicles across the full 270m District!
    this._addRoundedVehicle(-4.6,  -18,  0.24, 0, true);
    this._addRoundedVehicle( 4.8,  -36, -0.28, 1, false);
    this._addRoundedVehicle(-32.0, -36,  1.45, 2, true);
    this._addRoundedVehicle(-5.2,  -64,  0.16, 4, true);
    this._addRoundedVehicle( 32.0, -78, -1.52, 3, true);
    this._addRoundedVehicle( 4.4,  -92, -0.20, 3, false);
    this._addRoundedVehicle(-31.5, -118, 0.42, 1, true);
    this._addRoundedVehicle(-4.4,  -122, 0.30, 1, false);
    this._addRoundedVehicle( 4.8,  -146, -0.18, 0, true);
    this._addRoundedVehicle(-5.0,  -176,  0.22, 4, false);
    this._addRoundedVehicle( 31.0, -172, -1.35, 2, true);
    this._addRoundedVehicle( 4.5,  -204, -0.25, 1, true);
    this._addRoundedVehicle(-4.8,  -232,  0.18, 3, false);
    this._addRoundedVehicle( 4.2,  -252, -0.15, 0, true);

    // Freight Plaza Crate & Barrel Clusters (Z = -220..-255)
    this._addWoodenCrate(-8.5, 0, -230, 1.3, 1.2, 1.3, 0.15, true, true);
    this._addWoodenCrate(-8.5, 1.2, -230, 1.0, 0.9, 1.0, -0.2, false);
    this._addPropBarrel(-6.8, -231, 0x2c4b6e, true);
    this._addWoodenCrate( 8.2, 0, -242, 1.4, 1.2, 1.2, -0.1, true, true);
    this._addPropBarrel( 6.6, -241, 0x4b5c3b, true);

    // Concrete Jersey Barriers
    for (const [bx, bz, bl, br] of [
      [ 3.6, -24, 4.0,  0.12], [-0.8, -48, 4.4, -0.08], [ 4.2, -74, 4.2,  0.15],
      [-2.6, -104, 4.4, -0.10], [ 2.2, -134, 4.0,  0.08], [-3.2, -162, 4.2, -0.12],
      [ 3.0, -188, 4.2,  0.10], [-2.0, -218, 4.4, -0.08], [ 2.4, -244, 4.0,  0.06],
      [-32.5, -58, 3.8, 0.25], [32.5, -44, 3.8, -0.22], [33.0, -108, 3.8, 0.18], [-32.0, -168, 3.8, -0.18],
    ]) {
      this._addJerseyBarrier(bx, bz, bl, br);
    }

    // Shootable Red Fuel Barrels
    for (const [fx, fz] of [
      [2.4, -27], [-3.8, -44], [-30.5, -32], [31.0, -50], [3.2, -64], [-1.8, -77],
      [-31.0, -84], [30.5, -96], [4.0, -100], [-3.2, -118], [2.6, -142],
      [-3.4, -170], [3.8, -196], [-2.6, -224], [3.0, -248],
    ]) {
      this._addFuelBarrel(fx, fz);
    }

    // Burning street fires
    this._addFirePlume( -8.4, 0.3,  -50, 2.8, 10);
    this._addFirePlume(  8.4, 0.3, -110, 2.9, 10);
    this._addFirePlume( -8.2, 0.3, -184, 2.8, 10);
    this._addFirePlume(  8.6, 0.3, -238, 2.8, 10);

    // Street & Alley Pickups
    this._addPickup('ammo',    -6.8,  -32);
    this._addPickup('grenade',  6.4,  -52);
    this._addPickup('medkit',   6.5,  -82);
    this._addPickup('ammo',   -33.5,  -70);
    this._addPickup('grenade', 33.5,  -88);
    this._addPickup('ammo',    -6.2, -114);
    this._addPickup('medkit',   6.0, -144);
    this._addPickup('grenade', -6.4, -176);
    this._addPickup('ammo',     6.2, -206);
    this._addPickup('medkit',  -5.6, -236);
    this._addPickup('grenade',  5.8, -256);
  }

  _buildRailYard(def) {
    this.worldBounds = { minX: -15.8, maxX: 15.8, minZ: -def.length + 10, maxZ: 10.2 };

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(180, def.length + 100), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    // Chain-link perimeter fencing sealing West, East, South & North edges of the Rail Yard
    this._addPerimeterFence(-16.5,  11.0, -16.5, -def.length + 8, 4.2);
    this._addPerimeterFence( 16.5,  11.0,  16.5, -def.length + 8, 4.2);
    this._addPerimeterFence(-16.5,  11.0,  16.5,  11.0,           4.2);
    this._addPerimeterFence(-16.5, -def.length + 8, 16.5, -def.length + 8, 4.2);

    // Grounded outer freight sheds beyond the west fence
    for (let z = -16; z > -def.length; z -= 36) {
      this._addCityBuilding(-26.0, z, 11.0, 12.0, 26.0, 1);
    }

    // --- v7.0 REALISTIC EXTERIOR ASHFALL EXPRESS TRAIN (Track Ballast, Sleepers, Bogies, Corrugated Cars & Sculpted Locomotive!) ---
    const trainX = 10.6;
    // Crushed gravel ballast embankment
    const ballast = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.24, def.length + 6), this.matConcreteLight);
    ballast.position.set(trainX, 0.08, -def.length / 2 + 8);
    this.group.add(ballast);

    for (let rz = -def.length + 10; rz <= 8; rz += 1.6) {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 0.34), this.matCharred);
      tie.position.set(trainX, 0.22, rz);
      this.group.add(tie);
    }
    for (const rx of [trainX - 1.35, trainX + 1.35]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, def.length + 4), this.matRim);
      rail.position.set(rx, 0.34, -def.length / 2 + 8);
      this.group.add(rail);
    }

    const wheelGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.26, 22);
    const flangeGeo = new THREE.CylinderGeometry(0.64, 0.64, 0.06, 22);
    const springGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.42, 10);

    for (let idx = 0, z = -34; z >= -200; z -= 17.5, idx++) {
      const isLoco = z <= -186;
      // Heavy steel chassis + detailed dual bogie trucks with coil springs & flanged wheels
      this._addBox(4.3, 0.52, 15.6, trainX, 0.98, z, this.matDarkSteel, false);
      for (const bogZ of [-4.6, 4.6]) {
        const bogFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.38, 3.2), this.matDarkSteel);
        bogFrame.position.set(trainX, 0.68, z + bogZ);
        this.group.add(bogFrame);
        for (const ox of [-1.42, 1.42]) {
          const sp = new THREE.Mesh(springGeo, this.matHazardStripe);
          sp.position.set(trainX + ox, 0.78, z + bogZ);
          this.group.add(sp);
        }
        for (const wz of [-1.05, 1.05]) {
          for (const wx of [trainX - 1.35, trainX + 1.35]) {
            const w = new THREE.Mesh(wheelGeo, this.matRim);
            w.rotation.z = Math.PI / 2; w.position.set(wx, 0.62, z + bogZ + wz);
            const fl = new THREE.Mesh(flangeGeo, this.matGalvSteel);
            fl.rotation.z = Math.PI / 2; fl.position.set(wx + (wx < trainX ? 0.12 : -0.12), 0.62, z + bogZ + wz);
            this.group.add(w, fl);
          }
        }
      }

      // Riveted armored car body with corrugated armor belt & hazard stripe
      this._addBox(4.5, 3.35, 15.8, trainX, 2.86, z, this.matSteel, true);
      this._addBox(4.66, 0.30, 15.85, trainX, 1.72, z, this.matDarkSteel, false);
      this._addBox(4.62, 0.18, 15.82, trainX, 4.02, z, this.matHazardStripe, false);

      // Aerodynamic arched roof + HVAC turbine units + comms antenna
      const roofCowl = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 15.8, 20, 1, false, 0, Math.PI), this.matDarkSteel);
      roofCowl.rotation.z = Math.PI / 2; roofCowl.rotation.y = Math.PI / 2;
      roofCowl.scale.set(1.0, 0.34, 1.0);
      roofCowl.position.set(trainX, 4.50, z);
      this.group.add(roofCowl);
      this._addCylinder(0.65, 0.72, 0.55, trainX, 5.18, z - 3.6, this.matSteel, false, false, 14);
      this._addCylinder(0.65, 0.72, 0.55, trainX, 5.18, z + 3.6, this.matSteel, false, false, 14);

      // Framed passenger windows with lit warm interior + sliding boarding door & handrails
      for (let wz = -5.6; wz <= 5.6; wz += 2.8) {
        const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.22, 1.65), this.matDarkSteel);
        winFrame.position.set(trainX - 2.28, 3.12, z + wz);
        const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.96, 1.38), this.matWinWarm);
        winGlass.position.set(trainX - 2.30, 3.12, z + wz);
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.98, 0.08), this.matDarkSteel);
        mullion.position.set(trainX - 2.31, 3.12, z + wz);
        this.group.add(winFrame, winGlass, mullion);
      }
      // Boarding Door with steps & yellow grab bars
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.45, 1.35), this.matDarkSteel);
      door.position.set(trainX - 2.28, 2.45, z + 6.5);
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 1.45), this.matGalvSteel);
      step.position.set(trainX - 2.52, 0.85, z + 6.5);
      this.group.add(door, step);

      if (!isLoco) {
        // Articulated rubber gangway bellows between cars
        this._addBox(3.0, 2.75, 1.75, trainX, 2.65, z - 8.75, this.matCharred, false);
      } else {
        // LEAD LOCOMOTIVE: Sloped Armored Nose, Ribbed Cowcatcher Plow, Cab Windshield, Dual Headlights & Twin Stacks!
        const noseShape = new THREE.Shape();
        noseShape.moveTo(0, 0);
        noseShape.lineTo(3.4, 0.25);
        noseShape.lineTo(2.8, 1.85);
        noseShape.lineTo(1.2, 3.25);
        noseShape.lineTo(0, 3.25);
        noseShape.closePath();
        const noseGeo = new THREE.ExtrudeGeometry(noseShape, { depth: 4.2, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 2 });
        noseGeo.rotateY(Math.PI / 2);
        noseGeo.translate(-2.1, 1.15, -7.8);
        const nose = new THREE.Mesh(noseGeo, this.matDarkSteel);
        nose.position.set(trainX, 0, z);
        this.group.add(nose);

        // Ribbed Steel Cowcatcher Snowplow
        const plow = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.4, 4), this.matSteel);
        plow.rotation.x = -Math.PI / 2; plow.rotation.z = Math.PI / 4;
        plow.position.set(trainX, 1.25, z - 10.2);
        this.group.add(plow);

        // Twin Blazing LED Headlamps + Number Board
        for (const hx of [trainX - 1.15, trainX + 1.15]) {
          const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff4c8 }));
          lamp.position.set(hx, 3.05, z - 9.2);
          this.group.add(lamp);
        }
        const locoLight = new THREE.PointLight(0xffefc0, 16, 42, 1.4);
        locoLight.position.set(trainX, 3.2, z - 11.0);
        this.group.add(locoLight);
        this._addCylinder(0.38, 0.48, 1.8, trainX - 0.8, 5.5, z - 4.2, this.matCharred, false, false, 14);
        this._addCylinder(0.38, 0.48, 1.8, trainX + 0.8, 5.5, z - 4.2, this.matCharred, false, false, 14);
      }
    }
    this._addFirePlume(trainX, 6.0, -190, 2.8, 11);

    // Loading Dock Cargo Shelves, Wooden Crates, Cardboard Boxes & Industrial Barrels along West Platform
    this._addWarehouseShelf(-12.5, -32, Math.PI / 2, 4.0);
    this._addWarehouseShelf(-12.5, -76, Math.PI / 2, 4.0);
    this._addWarehouseShelf(-12.5, -132, Math.PI / 2, 4.0);
    for (const cz of [-24, -64, -108, -152, -182]) {
      this._addWoodenCrate(-8.5, 0, cz, 1.35, 1.25, 1.35, 0.14, true, true);
      this._addWoodenCrate(-8.5, 1.25, cz, 1.0, 0.9, 1.0, -0.22, false);
      this._addCardboardBox(-6.9, 0, cz + 0.4, 0.72, 0.6, 0.65, 0.3);
      this._addPropBarrel(-10.2, cz - 1.2, 0x2c4b6e, true);
    }

    // Industrial Fuel Tanks, Sculpted Vehicles, Barriers & Fuel Barrels
    for (const tz of [-22, -62, -104, -148]) {
      this._addCylinder(1.6, 1.6, 4.8, -11.2, 2.4, tz, this.matSteel, true, true, 22);
    }
    this._addRoundedVehicle(1.8, -36, -0.22, 2, false);
    this._addRoundedVehicle(-3.2, -78, 0.25, 0, true);
    this._addRoundedVehicle(2.2, -124, -0.18, 4, false);
    this._addRoundedVehicle(-2.8, -168, 0.22, 1, true);

    for (const [bx, bz, br] of [[1.6, -54, 0.05], [1.2, -94, -0.08], [-1.2, -138, 0.1], [1.5, -184, -0.06]]) {
      this._addJerseyBarrier(bx, bz, 4.2, br);
    }
    for (const [fx, fz] of [[-4.6, -24], [3.2, -50], [-4.4, -72], [2.6, -102], [-3.8, -134], [2.8, -166], [-2.2, -190]]) {
      this._addFuelBarrel(fx, fz);
    }

    // Arched Steel Gantry Trusses Overhead
    [-28, -70, -112, -154, -192].forEach((z, gi) => {
      this._addCylinder(0.45, 0.52, 9.2, -14.2, 4.6, z, this.matDarkSteel, true, false, 14);
      this._addCylinder(0.45, 0.52, 9.2,  14.2, 4.6, z, this.matDarkSteel, true, false, 14);
      this._addBox(29.5, 0.85, 1.1, 0, 9.0, z, this.matDarkSteel, false);
      const gh = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0xffa048, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      gh.position.set(0, 8.2, z); gh.scale.set(6.5, 5.0, 1);
      this.group.add(gh);
      if (gi === 1 || gi === 3) {
        const l = new THREE.PointLight(0xff8838, 9.5, 42, 1.4);
        l.position.set(0, 8.1, z);
        this.group.add(l);
        this.flickerLights.push({ light: l, base: 9.5, phase: z });
      }
    });

    this._addPickup('medkit', -8.6, -42);
    this._addPickup('grenade', 2.4, -68);
    this._addPickup('ammo', -4.2, -98);
    this._addPickup('medkit', -4.6, -142);
    this._addPickup('grenade', 2.6, -174);
  }

  // --- v7.5 REAL PHOTOREALISTIC TRAIN BENCH SEATS & INTERIOR PROPS ---
  _addTrainPassengerSeat(x, z, facingSign = 1) {
    const grp = new THREE.Group();
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.26), this.matDarkSteel);
    core.position.set(0, 0.34, -0.06 * facingSign);
    grp.add(core);

    const seatMat = new THREE.MeshStandardMaterial({
      map: this.texTrainSeat, transparent: true, alphaTest: 0.25, roughness: 0.62, metalness: 0.18, side: THREE.DoubleSide,
    });
    const frontCard = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 1.42), seatMat);
    frontCard.position.set(0, 0.70, 0.10 * facingSign);
    if (facingSign < 0) frontCard.rotation.y = Math.PI;
    const backCard = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 1.42), seatMat);
    backCard.position.set(0, 0.70, -0.22 * facingSign);
    if (facingSign > 0) backCard.rotation.y = Math.PI;
    grp.add(frontCard, backCard);

    grp.position.set(x, 0, z);
    this.group.add(grp);
    this.colliders.push({ minX: x - 0.62, maxX: x + 0.62, minZ: z - 0.42, maxZ: z + 0.42, maxY: 1.35 });
  }

  _addTrainPropCard(tex, x, y, z, w, h, rotY = 0, addCollider = false) {
    const mat = new THREE.MeshStandardMaterial({
      map: tex, transparent: true, alphaTest: 0.22, roughness: 0.58, metalness: 0.28, side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    this.group.add(m);
    if (addCollider) {
      this.colliders.push({ minX: x - w * 0.35, maxX: x + w * 0.35, minZ: z - 0.45, maxZ: z + 0.45, maxY: y + h * 0.5 });
    }
    return m;
  }

  _buildTrainCarShell(def) {
    this.worldBounds = { minX: -def.width / 2 + 0.45, maxX: def.width / 2 - 0.45, minZ: -def.length + 6, maxZ: 6.8 };

    // v7.5: Real Photorealistic PBR Railcar Rubber Matting Floor + Worn Steel Aisle Tread Plate
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(def.width, def.length + 14), this.matTrainRubber);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 6);
    this.group.add(floor);

    const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.05, def.length + 12), this.matTrainAisle);
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.02, -def.length / 2 + 6);
    this.group.add(runner);

    const wallX = def.width / 2 + 0.3;
    // Real Vintage Brass & Wood Wainscoting lower walls + Riveted Olive Bulkhead upper valence + Steel Ceiling Ribs
    this._addBox(0.6, 1.18, def.length + 14, -wallX, 0.59, -def.length / 2 + 6, this.matTrainWainscot, true);
    this._addBox(0.6, 1.18, def.length + 14,  wallX, 0.59, -def.length / 2 + 6, this.matTrainWainscot, true);
    this._addBox(0.6, 1.05, def.length + 14, -wallX, 3.60, -def.length / 2 + 6, this.matTrainBulkhead, false);
    this._addBox(0.6, 1.05, def.length + 14,  wallX, 3.60, -def.length / 2 + 6, this.matTrainBulkhead, false);
    this._addBox(def.width + 1.2, 0.5, def.length + 14, 0, 4.25, -def.length / 2 + 6, this.matTrainCeiling, false);
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, 8, this.matTrainBulkhead, true);

    // Framed panoramic windows (steel sills, mullions, subtle glass panes) + overhead luggage racks & ceiling lights!
    for (let z = 3; z > -def.length + 8; z -= 4.5) {
      for (const side of [-1, 1]) {
        // Window mullion pillar
        this._addBox(0.28, 2.0, 0.34, side * (wallX - 0.1), 2.15, z, this.matDarkSteel, false);
        // Window sill ledge
        this._addBox(0.32, 0.10, 4.2, side * (wallX - 0.2), 1.20, z - 2.25, this.matGalvSteel, false);
        // Tinted window glass pane
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(4.15, 1.88), this.matGlass);
        pane.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        pane.position.set(side * (wallX - 0.22), 2.16, z - 2.25);
        this.group.add(pane);
        // Overhead luggage rack shelf
        const rack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 4.1), this.matGalvSteel);
        rack.position.set(side * (def.width / 2 - 0.42), 2.95, z - 2.25);
        this.group.add(rack);
        if (Math.abs(Math.round(z)) % 2 === 0) {
          const bag = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.72), this.matCardboard);
          bag.position.set(side * (def.width / 2 - 0.42), 3.14, z - 2.2);
          this.group.add(bag);
        }
      }
      // Overhead arched ceiling rib + warm strip light
      if (Math.abs(Math.round(z)) % 9 === 0) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(def.width * 0.49, 0.14, 8, 20, Math.PI), this.matDarkSteel);
        rib.position.set(0, 3.15, z);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.6), new THREE.MeshBasicMaterial({ color: 0xffe4b8 }));
        strip.position.set(0, 3.96, z - 2.2);
        this.group.add(rib, strip);
        this._addTrainPropCard(this.texTrainLantern, 0, 3.55, z, 0.72, 0.90, 0, false);
      }
    }
  }

  _buildArmoredCars(def) {
    this._buildTrainCarShell(def);
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, -def.length + 4, this.matSteel, true);

    // Bulkhead doorway partitions with glowing status beacons between railcars
    [-34, -70, -106].forEach((z) => {
      this._addBox(1.85, 4.0, 0.7, -2.45, 2.0, z, this.matTrainBulkhead, true);
      this._addBox(1.85, 4.0, 0.7,  2.45, 2.0, z, this.matTrainBulkhead, true);
      this._addTrainPropCard(this.texTrainDoor, -1.95, 1.75, z + 0.39, 1.85, 3.25, 0, false);
      this._addTrainPropCard(this.texTrainDoor,  1.95, 1.75, z + 0.39, 1.85, 3.25, 0, false);
      const status = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.12), new THREE.MeshBasicMaterial({ color: 0x38ff9c }));
      status.position.set(0, 3.55, z + 0.42);
      this.group.add(status);
      const l = new THREE.PointLight(0xff843a, 7.2, 26, 1.5);
      l.position.set(0, 3.5, z);
      this.group.add(l);
      this.flickerLights.push({ light: l, base: 7.2, phase: z });
    });

    // Car 1 (Z = -6..-30): Realistic Passenger Coach with padded seats!
    for (const sz of [-10, -16, -22, -28]) {
      this._addTrainPassengerSeat(-2.15, sz, 1);
      this._addTrainPassengerSeat( 2.15, sz, 1);
    }

    // Car 2 (Z = -38..-66): Freight & Supply Car with wooden crates, boxes, shelves & barrels!
    this._addWarehouseShelf(-2.5, -46, Math.PI / 2, 3.2);
    this._addWarehouseShelf( 2.5, -58, Math.PI / 2, 3.2);
    this._addWoodenCrate( 2.0, 0, -44, 1.15, 1.05, 1.15, 0.12, true, true);
    this._addCardboardBox(2.0, 1.05, -44, 0.62, 0.50, 0.58, -0.2);
    this._addWoodenCrate(-2.0, 0, -56, 1.15, 1.05, 1.15, -0.1, true, true);
    this._addPropBarrel( 1.9, -63, 0x2c4b6e, true);
    this._addFuelBarrel( 1.5, -40);

    // Car 3 (Z = -74..-102): Armored Passenger & Security Car
    for (const sz of [-78, -86, -94]) {
      this._addTrainPassengerSeat(-2.15, sz, 1);
      this._addTrainPassengerSeat( 2.15, sz, 1);
    }
    this._addFuelBarrel(-1.5, -76);
    this._addWoodenCrate( 1.8, 0, -98, 1.1, 1.0, 1.1, 0.08, true, true);

    // Car 4 (Z = -110..-136): Munitions & Armory Car with Real Weapon Racks, Crew Lockers & Map Table!
    this._addTrainPropCard(this.texTrainWeaponRack, -2.85, 1.15, -116, 1.75, 2.15, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainWeaponRack,  2.85, 1.15, -124, 1.75, 2.15, -Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainLocker,     -2.88, 1.15, -128, 1.05, 2.20, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainMapTable,    2.15, 0.72, -132, 1.45, 1.30, 0, true);
    this._addWoodenCrate( 2.0, 0, -116, 1.2, 1.05, 1.1, 0.05, true, true);
    this._addPropBarrel(-2.0, -126, 0x4b5c3b, true);
    this._addFuelBarrel( 1.5, -112);

    this._addPickup('ammo', -1.8, -36);
    this._addPickup('grenade', 1.8, -60);
    this._addPickup('medkit', 1.8, -82);
    this._addPickup('ammo', -1.8, -114);
    this._spawnSpeedingVolcanicScenery();
  }

  _buildLocomotive(def) {
    this._buildTrainCarShell(def);
    this._addBox(def.width + 1, 1.4, 0.8, 0, 0.7, -80, this.matSteel, true);

    // Turbine engine cores, cargo crates & fuel barrels
    [[-2.2, -18], [2.2, -28], [-2.2, -40], [2.2, -50]].forEach(([x, z]) => {
      this._addCylinder(0.85, 0.90, 1.5, x, 0.75, z, this.matSteel, true, true, 20);
    });
    this._addTrainPropCard(this.texTrainLocker, -2.88, 1.15, -24, 1.05, 2.20, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainWeaponRack, 2.85, 1.15, -42, 1.75, 2.15, -Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainMapTable, -2.1, 0.72, -64, 1.45, 1.30, 0, true);
    this._addWoodenCrate(-2.4, 0, -12, 1.1, 1.0, 1.1, 0.1, true, true);
    this._addPropBarrel( 2.4, -14, 0x2c4b6e, true);
    this._addFuelBarrel(-1.8, -32);
    this._addFuelBarrel( 1.8, -56);

    // v7.0 DETAILED LOCOMOTIVE CONTROL CAB (Telemetry Console, Engineer Chairs & Overdrive Throttle)
    this._addBox(5.8, 1.12, 1.8, 0, 0.56, -77.4, this.matDarkSteel, true);
    const consoleScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 1.15),
      new THREE.MeshBasicMaterial({ map: this._makeLocoConsoleTex() })
    );
    consoleScreen.position.set(0, 1.38, -76.55);
    consoleScreen.rotation.x = -0.52;
    this.group.add(consoleScreen);

    // Twin Engineer Seats
    this._addTrainPassengerSeat(-1.9, -74.6, -1);
    this._addTrainPassengerSeat( 1.9, -74.6, -1);

    // Brass & crimson Overdrive Throttle Lever
    const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 14), this.matRim);
    leverBase.position.set(0, 1.25, -76.6);
    const leverRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 10), this.matRim);
    leverRod.position.set(0, 1.56, -76.6); leverRod.rotation.x = -0.35;
    const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), this.matBarrelRed);
    leverKnob.position.set(0, 1.88, -76.74);
    this.group.add(leverBase, leverRod, leverKnob);

    for (const cz of [-22, -58]) {
      const cabLight = new THREE.PointLight(0xff9244, 7.2, 34, 1.4);
      cabLight.position.set(0, 3.7, cz);
      this.group.add(cabLight);
      this.flickerLights.push({ light: cabLight, base: 7.2, phase: cz });
    }

    this._addFirePlume(-2.9, 0.4, -74, 2.3, 9);
    this._addFirePlume( 2.9, 0.4, -74, 2.3, 9);

    this._addPickup('medkit', -2.3, -34);
    this._addPickup('grenade', 0.0, -38);
    this._addPickup('ammo', 2.3, -36);
    this._spawnSpeedingVolcanicScenery();
  }

  // v7.0 GROUNDED VOLCANIC VALLEY OUTSIDE LEFT & RIGHT TRAIN WINDOWS (ZERO FLOATING STRUCTURES!)
  _spawnSpeedingVolcanicScenery() {
    // 1. Continuous wide volcanic valley terrain floor right below the train (-2.2m) so looking out left/right windows sees solid ground!
    const valleyFloor = new THREE.Mesh(new THREE.PlaneGeometry(340, 420), this.matAsphalt);
    valleyFloor.rotation.x = -Math.PI / 2;
    valleyFloor.position.set(0, -2.2, -70);
    this.group.add(valleyFloor);

    // 2. Parallel gravel embankments & railbed shoulders directly outside left & right windows
    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(10.0, 1.6, 420), this.matConcreteLight);
      bank.position.set(side * 9.5, -2.2, -70);
      this.group.add(bank);
    }

    // 3. Grounded basalt rock formations, ruined viaduct piers, industrial towers & trees (EVERY base sunk to y = -2.6!)
    const treeSpecies = ['tree_oak_real.png', 'tree_birch_real.png', 'tree_willow_real.png'];
    for (let i = 0; i < 44; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const distX = 11.5 + (i % 5) * 4.8 + Math.random() * 2.5;
      const zPos = -180 + i * 8.2;
      const grp = new THREE.Group();

      if (i % 3 === 0) {
        // Grounded Concrete Industrial Ruin / Viaduct Structure with foundation plinth
        const w = 4.2 + (i % 3) * 1.4;
        const h = 9.0 + (i % 4) * 3.2;
        const d = 4.8 + (i % 2) * 1.8;
        const bldg = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.matRuin);
        bldg.position.y = h / 2 - 2.6; // Sunk 0.4m below valleyFloor (y = -2.2)!
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5), this.matDarkSteel);
        cap.position.y = h - 2.6;
        grp.add(bldg, cap);
      } else if (i % 3 === 1) {
        // Grounded Volcanic Basalt Spire / Mesa
        const r = 2.6 + (i % 4) * 1.1;
        const h = 8.0 + (i % 5) * 3.4;
        const rock = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 1.25, h, 10), this.matRuin);
        rock.position.y = h / 2 - 2.6; // Sunk below valleyFloor!
        grp.add(rock);
      } else {
        // Grounded Scorched Forest Tree
        const h = 9.5 + (i % 3) * 2.0;
        const tx = this.loader.load(`./assets/textures/${treeSpecies[i % 3]}`);
        tx.colorSpace = THREE.SRGBColorSpace;
        const tMat = new THREE.MeshStandardMaterial({ map: tx, color: 0xa49488, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(h * 0.9, h), tMat);
        p1.position.y = h * 0.48 - 2.3;
        const p2 = p1.clone(); p2.rotation.y = Math.PI / 2;
        grp.add(p1, p2);
      }

      grp.position.set(side * distX, 0, zPos);
      this.group.add(grp);
      this.movingScenery.push(grp);
    }
  }

  setQualityPreset(mode) {
    this.qualityMode = mode;
    const maxClouds = mode === 'mobile' ? 14 : (mode === 'basic' ? 26 : 44);
    if (this.clouds) {
      for (let i = 0; i < this.clouds.length; i++) {
        if (this.clouds[i].sp) this.clouds[i].sp.visible = i < maxClouds;
      }
    }
    if (this.emberSystem && this.emberSystem.geometry) {
      const count = mode === 'mobile' ? 160 : (mode === 'basic' ? 360 : 640);
      this.emberSystem.geometry.setDrawRange(0, count);
    }
  }

  update(dt, time, playerPos) {
    if (this.skyMesh) this.skyMesh.position.copy(playerPos);
    if (this.clouds) {
      for (const c of this.clouds) {
        c.sp.position.x += c.driftX * dt;
        if (c.sp.position.x > 220) c.sp.position.x = -220;
        c.sp.material.rotation += c.rotSpeed * dt;
        if (c.isRisingPlume) {
          c.sp.position.y += c.riseY * dt;
          const progress = THREE.MathUtils.clamp((c.sp.position.y - c.baseY) / (c.maxY - c.baseY), 0, 1);
          const sc = c.baseScale * (0.85 + progress * 0.65);
          c.sp.scale.set(sc * 1.38, sc * 0.94, 1);
          c.sp.material.opacity = c.baseOpacity * Math.sin(progress * Math.PI);
          if (c.sp.position.y >= c.maxY) {
            c.sp.position.y = c.baseY;
          }
        }
      }
    }

    for (const sb of this.smokeBillows) {
      const cyc = ((time * 0.45 + sb.phase) % 1.0);
      sb.sp.position.y = sb.baseY + cyc * sb.maxH;
      const sc = sb.baseSc * (0.75 + cyc * 1.45);
      sb.sp.scale.set(sc, sc * 0.88, 1);
      sb.sp.material.opacity = 0.56 * Math.sin(cyc * Math.PI);
      sb.sp.material.rotation = time * 0.25 + sb.phase;
    }

    for (const fl of this.flickerLights) {
      fl.light.intensity = fl.base * (0.82 + 0.28 * Math.sin(time * 10.5 + fl.phase) * Math.cos(time * 4.7 + fl.phase));
    }
    for (const fp of this.firePlumes) {
      const sy = 0.92 + 0.14 * Math.sin(time * 13.0 + fp.phase);
      const sx = 0.96 + 0.08 * Math.cos(time * 9.0 + fp.phase);
      fp.grp.scale.set(sx, sy, sx);
    }

    for (const p of this.pickups) {
      if (!p.collected) {
        p.mesh.rotation.y += dt * 2.2;
        p.mesh.position.y = 0.48 + Math.sin(time * 3.5 + p.z) * 0.09;
      }
    }
    if (this.goalBeacon) {
      this.goalBeacon.rotation.y += dt * 1.4;
      this.goalBeacon.material.opacity = 0.35 + 0.18 * Math.sin(time * 4.5);
    }

    if (this.movingScenery.length > 0) {
      for (const m of this.movingScenery) {
        m.position.z += dt * 44.0;
        if (m.position.z > 48) m.position.z -= 360;
      }
    }

    if (this.emberSystem) {
      const pos = this.emberSystem.geometry.attributes.position.array;
      const speedZ = this.currentDef && this.currentDef.onTrain ? 28.0 : 3.2;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 1] -= dt * 1.8;
        pos[i + 2] += dt * speedZ;
        pos[i] += Math.sin(time + i) * dt * 0.5;
        if (pos[i + 1] < 0) pos[i + 1] = 19;
        if (pos[i + 2] > 22) pos[i + 2] -= 280;
      }
      this.emberSystem.geometry.attributes.position.needsUpdate = true;
    }
  }

  resolvePlayerCollision(pos, radius = 0.55) {
    for (const c of this.colliders) {
      const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      }
    }
    // Hard perimeter fence clamping so player can NEVER walk past world edge!
    if (this.worldBounds) {
      pos.x = THREE.MathUtils.clamp(pos.x, this.worldBounds.minX, this.worldBounds.maxX);
      pos.z = THREE.MathUtils.clamp(pos.z, this.worldBounds.minZ, this.worldBounds.maxZ);
    }
  }

  raycastWorldObstacle(raycaster, maxDist = 78) {
    const o = raycaster.ray.origin;
    const d = raycaster.ray.direction;
    const invX = Math.abs(d.x) > 1e-6 ? 1 / d.x : 1e9;
    const invY = Math.abs(d.y) > 1e-6 ? 1 / d.y : 1e9;
    const invZ = Math.abs(d.z) > 1e-6 ? 1 / d.z : 1e9;
    let bestT = maxDist;
    let hit = false;

    for (const c of this.colliders) {
      if (c.maxY < 0.85) continue;
      const t1 = (c.minX - o.x) * invX, t2 = (c.maxX - o.x) * invX;
      let tmin = Math.min(t1, t2), tmax = Math.max(t1, t2);
      const ty1 = (0.0 - o.y) * invY, ty2 = (c.maxY - o.y) * invY;
      tmin = Math.max(tmin, Math.min(ty1, ty2));
      tmax = Math.min(tmax, Math.max(ty1, ty2));
      const tz1 = (c.minZ - o.z) * invZ, tz2 = (c.maxZ - o.z) * invZ;
      tmin = Math.max(tmin, Math.min(tz1, tz2));
      tmax = Math.min(tmax, Math.max(tz1, tz2));

      if (tmax >= Math.max(0.08, tmin) && tmin < bestT) {
        bestT = Math.max(0.08, tmin);
        hit = true;
      }
    }
    if (!hit) return null;
    const point = o.clone().addScaledVector(d, bestT);
    return { distance: bestT, point };
  }

  hasLineOfSight(ax, az, bx, bz) {
    const dx = bx - ax;
    const dz = bz - az;
    const invX = Math.abs(dx) > 1e-6 ? 1 / dx : 1e9;
    const invZ = Math.abs(dz) > 1e-6 ? 1 / dz : 1e9;
    for (const c of this.colliders) {
      if (c.maxY < 1.65) continue;
      const tx1 = (c.minX - ax) * invX, tx2 = (c.maxX - ax) * invX;
      let tmin = Math.min(tx1, tx2), tmax = Math.max(tx1, tx2);
      const tz1 = (c.minZ - az) * invZ, tz2 = (c.maxZ - az) * invZ;
      tmin = Math.max(tmin, Math.min(tz1, tz2));
      tmax = Math.min(tmax, Math.max(tz1, tz2));
      if (tmax >= Math.max(0.02, tmin) && tmin <= 0.98) return false;
    }
    return true;
  }
}
