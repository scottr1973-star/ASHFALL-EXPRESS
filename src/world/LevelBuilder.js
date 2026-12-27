// Ashfall Express v3.0 — Expansive Rounded 3D City, Explodable Vehicles & Fuel Barrels, 4-Stage PBR World
import * as THREE from 'three';

export const STAGE_DEFS = [
  {
    id: 0,
    shortTag: '01 • Ash District',
    tag: 'STAGE 1/4 • ASH FALL OPEN DISTRICT',
    objective: 'BREACH BUILDINGS, FLANK ALLEYS & REACH THE RAIL YARD',
    onTrain: false,
    length: 158,
    width: 88,
    spawn: [0, 1.75, 5],
    goalZ: -146,
    goalX: 0,
    vo: {
      file: 'vo_01_eruption_intro.mp3',
      speaker: 'DISPATCH / VANCE',
      text: '"Mount Cinder has breached its northern caldera! Pyroclastic surge inbound in four minutes—fight your way to the Ashfall Express!"',
    },
    midVo: {
      zTrigger: -62,
      file: 'vo_02_boss_hijack.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (PA)',
      text: '"Attention Caldera! This armored train belongs to Ironjaw now. The gates are sealed—anyone trying to board gets put down in the ash!"',
    },
    enemies: [
      { type: 'rifle', x: -5.4, z: -22 },
      { type: 'smg',   x:  5.2, z: -28 },
      { type: 'rifle', x:  0.8, z: -40 },
      { type: 'smg',   x: -6.2, z: -52 },
      { type: 'rifle', x:  5.8, z: -60 },
      { type: 'heavy', x:  0.0, z: -74 },
      { type: 'smg',   x: -5.6, z: -86 },
      { type: 'rifle', x:  5.4, z: -94 },
      { type: 'rifle', x: -2.6, z: -108 },
      { type: 'smg',   x:  4.6, z: -116 },
      { type: 'heavy', x: -1.5, z: -128 },
      { type: 'rifle', x:  5.0, z: -136 },
      { type: 'smg',   x: -4.8, z: -138 },
      { type: 'smg',   x: -31.0, z: -34 },
      { type: 'rifle', x:  31.0, z: -48 },
      { type: 'smg',   x: -20.5, z: -66 },
      { type: 'rifle', x:  32.0, z: -78 },
      { type: 'heavy', x: -31.5, z: -106 },
      { type: 'smg',   x:  21.0, z: -92 },
    ],
  },
  {
    id: 1,
    shortTag: '02 • Rail Yard',
    tag: 'STAGE 2/4 • CALDERA RAIL YARD',
    objective: 'CLEAR THE PLATFORM & BOARD THE EXPRESS',
    onTrain: false,
    length: 144,
    width: 26,
    spawn: [0, 1.75, 5],
    goalZ: -132,
    goalX: 4.0,
    vo: {
      file: 'vo_03_railyard_breach.mp3',
      speaker: 'VANCE',
      text: '"There it is—the Ashfall Express! They\'re spooling up the engine. Clear the rail yard platform and leap onto that rear car before it pulls out!"',
    },
    midVo: {
      zTrigger: -68,
      file: 'vo_bark_04_raider_f1_breach.mp3',
      speaker: 'IRONJAW PLATFORM COMMAND',
      text: '"He\'s pushing past the fuel tanks! Lock down the boarding ramp and keep him off the train!"',
    },
    enemies: [
      { type: 'smg',   x: -6.4, z: -20 },
      { type: 'rifle', x:  5.8, z: -26 },
      { type: 'rifle', x: -3.5, z: -42 },
      { type: 'heavy', x:  4.6, z: -52 },
      { type: 'smg',   x: -6.8, z: -66 },
      { type: 'rifle', x:  3.2, z: -74 },
      { type: 'smg',   x: -2.4, z: -88 },
      { type: 'rifle', x:  4.4, z: -98 },
      { type: 'heavy', x: -4.2, z: -110 },
      { type: 'smg',   x:  3.6, z: -118 },
      { type: 'rifle', x: -1.2, z: -124 },
      { type: 'heavy', x:  4.0, z: -126 },
    ],
  },
  {
    id: 2,
    shortTag: '03 • Armored Cars',
    tag: 'STAGE 3/4 • THE ARMORED CARS',
    objective: 'FIGHT CAR-BY-CAR TO THE LOCOMOTIVE',
    onTrain: true,
    length: 132,
    width: 6.8,
    spawn: [0, 1.75, 4],
    goalZ: -124,
    goalX: 0,
    vo: {
      file: 'vo_04_boarded_train.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (TRAIN PA)',
      text: '"We\'ve got an intruder on the rear car! Lock every bulkhead, gun him down, and keep him away from my locomotive!"',
    },
    enemies: [
      { type: 'smg',   x: -1.6, z: -18 },
      { type: 'rifle', x:  1.7, z: -26 },
      { type: 'smg',   x: -1.5, z: -40 },
      { type: 'rifle', x:  1.6, z: -50 },
      { type: 'heavy', x:  0.0, z: -64 },
      { type: 'smg',   x: -1.7, z: -76 },
      { type: 'rifle', x:  1.6, z: -86 },
      { type: 'heavy', x:  0.0, z: -98 },
      { type: 'smg',   x: -1.5, z: -108 },
      { type: 'rifle', x:  1.6, z: -114 },
    ],
  },
  {
    id: 3,
    shortTag: '04 • Locomotive',
    tag: 'STAGE 4/4 • THE LOCOMOTIVE',
    objective: 'DEFEAT KRAG & ENGAGE OVERDRIVE',
    onTrain: true,
    length: 84,
    width: 7.4,
    spawn: [0, 1.75, 4],
    goalZ: -74,
    goalX: 0,
    vo: {
      file: 'vo_05_locomotive_boss.mp3',
      speaker: 'KRAG — IRONJAW LEADER',
      text: '"You fought through my men to reach the engine. Impressive. Too bad this train only leaves the valley with Ironjaw at the controls. Kill him!"',
    },
    enemies: [
      { type: 'smg',   x: -2.1, z: -18 },
      { type: 'rifle', x:  2.1, z: -24 },
      { type: 'heavy', x:  0.0, z: -34 },
      { type: 'rifle', x: -2.2, z: -44 },
      { type: 'smg',   x:  2.2, z: -46 },
      { type: 'rifle', x: -1.8, z: -56 },
      { type: 'boss',  x:  0.0, z: -62 },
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
    this.emberSystem = null;
    this.goalBeacon = null;

    this._initMaterials();
    this._initSkybox();
    this._initEmbers();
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

  _initMaterials() {
    this.matAsphalt = this._makePBR('./assets/textures/tex_volcanic_asphalt.jpg', './assets/textures/tex_volcanic_asphalt_nrm.jpg', 8, 42, 0.76, 0.14);
    this.matRuin = this._makePBR('./assets/textures/tex_concrete_ruin.jpg', './assets/textures/tex_concrete_ruin_nrm.jpg', 4, 2, 0.85, 0.08);
    this.matSteel = this._makePBR('./assets/textures/tex_armored_steel.jpg', './assets/textures/tex_armored_steel_nrm.jpg', 2, 2, 0.44, 0.72);
    this.matInterior = this._makePBR('./assets/textures/tex_train_interior.jpg', './assets/textures/tex_train_interior_nrm.jpg', 12, 1, 0.50, 0.65);
    this.matFloor = this._makePBR('./assets/textures/tex_train_floor.jpg', './assets/textures/tex_train_floor_nrm.jpg', 2, 26, 0.52, 0.68);
    this.matDarkSteel = new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.40, metalness: 0.84 });
    this.matConcreteLight = new THREE.MeshStandardMaterial({ color: 0x5c534c, roughness: 0.88, metalness: 0.06 });
    this.matTire = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.86, metalness: 0.1 });
    this.matRim = new THREE.MeshStandardMaterial({ color: 0x8f969e, roughness: 0.3, metalness: 0.85 });
    this.matGlass = new THREE.MeshStandardMaterial({ color: 0x1a2630, roughness: 0.14, metalness: 0.75 });
    this.matWinWarm = new THREE.MeshStandardMaterial({ color: 0xffa44a, emissive: 0xff6e18, emissiveIntensity: 0.9, roughness: 0.3 });
    this.matWinDark = new THREE.MeshStandardMaterial({ color: 0x181312, roughness: 0.35, metalness: 0.5 });
    this.matBarrelRed = new THREE.MeshStandardMaterial({ color: 0xc92212, roughness: 0.38, metalness: 0.55 });
    this.matHazardStripe = new THREE.MeshStandardMaterial({ color: 0xf0b21a, roughness: 0.42, metalness: 0.3 });
    this.matCharred = new THREE.MeshStandardMaterial({ color: 0x191615, roughness: 0.92, metalness: 0.25 });
    this.matBeacon = new THREE.MeshBasicMaterial({ color: 0x38ff9c, transparent: true, opacity: 0.44, side: THREE.DoubleSide });

    this.carBodyMats = [
      new THREE.MeshStandardMaterial({ color: 0x3b4856, roughness: 0.42, metalness: 0.62 }),
      new THREE.MeshStandardMaterial({ color: 0x6b281e, roughness: 0.45, metalness: 0.58 }),
      new THREE.MeshStandardMaterial({ color: 0x4b463d, roughness: 0.52, metalness: 0.48 }),
      new THREE.MeshStandardMaterial({ color: 0x26333c, roughness: 0.40, metalness: 0.65 }),
    ];

    const fireTex = this.loader.load('./assets/sprites/prop_fire_plume.jpg');
    fireTex.colorSpace = THREE.SRGBColorSpace;
    this.matFirePlume = new THREE.MeshBasicMaterial({
      map: fireTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0.92,
    });
  }

  _initSkybox() {
    const skyTex = this.loader.load('./assets/textures/sky_ashfall_volcano.jpg');
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyGeo = new THREE.SphereGeometry(310, 40, 24);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);
    this._buildRealClouds();
  }

  _buildRealClouds() {
    this.clouds = [];
    const cloudTex = this.loader.load('./assets/textures/cloud_cumulus_real.png');
    cloudTex.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.SpriteMaterial({
        map: cloudTex,
        color: i % 3 === 0 ? 0xf2c8a8 : 0xd8c6b8,
        transparent: true,
        opacity: 0.58 + (i % 4) * 0.08,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      const ang = (i / 26) * Math.PI * 2;
      const rad = 55 + (i % 5) * 32;
      sp.position.set(Math.cos(ang) * rad, 34 + (i % 4) * 11, -55 + Math.sin(ang) * rad);
      const sc = 42 + (i % 4) * 18;
      sp.scale.set(sc * 1.45, sc * 0.78, 1);
      this.scene.add(sp);
      this.clouds.push({ sp, speed: 0.7 + (i % 3) * 0.45 });
    }
  }

  _addFoliageTree(texName, x, z, h = 9.5) {
    if (!this._treeMats) this._treeMats = {};
    if (!this._treeMats[texName]) {
      const tx = this.loader.load(`./assets/textures/${texName}`);
      tx.colorSpace = THREE.SRGBColorSpace;
      this._treeMats[texName] = new THREE.MeshStandardMaterial({
        map: tx,
        color: 0xc2b2a4,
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
    grp.position.set(x, 0, z);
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
    g.beginPath();
    g.arc(32, 32, 30, 0, Math.PI * 2);
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._roundEmberTex = tex;
    return tex;
  }

  _initEmbers() {
    const count = 580;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 86;
      pos[i * 3 + 1] = Math.random() * 19;
      pos[i * 3 + 2] = -Math.random() * 170 + 12;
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

  // Smooth rounded cylindrical column / tank / bollard (high segment count, never blocky)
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

  // Rounded Jersey barrier (sloped concrete barrier with rounded top cap)
  _addJerseyBarrier(x, z, len = 3.8, rotY = 0) {
    const grp = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.45, 0.85), this.matConcreteLight);
    base.position.y = 0.225;
    const mid = new THREE.Mesh(new THREE.BoxGeometry(len, 0.62, 0.52), this.matConcreteLight);
    mid.position.y = 0.72;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, len, 14), this.matConcreteLight);
    cap.rotation.z = Math.PI / 2;
    cap.position.y = 1.04;
    // Hazard reflector posts on ends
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

  // Rounded 3D Shootable & Explodable Fuel Barrel
  _addFuelBarrel(x, z) {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.22, 20), this.matBarrelRed.clone());
    body.position.y = 0.61;
    const bandTop = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.032, 10, 22), this.matHazardStripe);
    bandTop.rotation.x = Math.PI / 2;
    bandTop.position.y = 0.92;
    const bandBot = bandTop.clone();
    bandBot.position.y = 0.30;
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
      radius: 7.5,
      maxDmg: 175,
      intensity: 1.15,
      exploded: false,
    });
  }

  _makeCarPaintMat(variantIdx) {
    if (!this._carPaintMats) {
      const specs = [
        { base: '#b83228', accent: '#6e1c16', stripe: '#f0ece4', isPolice: false }, // Crimson Rescue Sedan
        { base: '#263448', accent: '#16202e', stripe: '#eef3f8', isPolice: true  }, // Metro Police Cruiser
        { base: '#8e98a4', accent: '#5a636e', stripe: '#c8d0d8', isPolice: false }, // Metallic Silver Sedan
        { base: '#c48d3a', accent: '#7c561e', stripe: '#f2dfb8', isPolice: false }, // Amber Taxi / Utility
        { base: '#4a5a4e', accent: '#2c382f', stripe: '#98a69a', isPolice: false }, // Tactical Olive SUV
      ];
      this._carPaintMats = specs.map((sp) => {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 256;
        const g = c.getContext('2d');
        const gr = g.createLinearGradient(0, 0, 0, 256);
        gr.addColorStop(0.0, sp.base);
        gr.addColorStop(0.55, sp.base);
        gr.addColorStop(1.0, sp.accent);
        g.fillStyle = gr;
        g.fillRect(0, 0, 512, 256);
        if (sp.isPolice) {
          g.fillStyle = '#f2f5f8';
          g.fillRect(145, 24, 210, 185);
          g.fillStyle = '#1b2b44';
          g.font = 'bold 34px Impact, Arial Black, sans-serif';
          g.textAlign = 'center';
          g.fillText('METRO PD', 250, 136);
        } else {
          g.fillStyle = sp.stripe;
          g.globalAlpha = 0.28;
          g.fillRect(18, 128, 476, 8);
          g.globalAlpha = 1.0;
        }
        g.strokeStyle = 'rgba(12,12,14,0.55)';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(150, 20); g.lineTo(150, 225);
        g.moveTo(265, 20); g.lineTo(265, 225);
        g.moveTo(372, 20); g.lineTo(372, 225);
        g.stroke();
        g.fillStyle = '#d4dbe2';
        g.fillRect(236, 98, 22, 8);
        g.fillRect(344, 98, 22, 8);
        const dust = g.createLinearGradient(0, 195, 0, 256);
        dust.addColorStop(0, 'rgba(55,44,36,0.0)');
        dust.addColorStop(1, 'rgba(42,34,28,0.65)');
        g.fillStyle = dust;
        g.fillRect(0, 195, 512, 61);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return {
          isPolice: sp.isPolice,
          mat: new THREE.MeshPhysicalMaterial({
            map: tex,
            color: 0xffffff,
            roughness: 0.28,
            metalness: 0.22,
            clearcoat: 0.92,
            clearcoatRoughness: 0.14,
            emissive: new THREE.Color(sp.accent),
            emissiveIntensity: 0.16,
          }),
        };
      });
    }
    return this._carPaintMats[variantIdx % this._carPaintMats.length];
  }

  // v6.0 Photorealistic Multi-Part Sculpted 3D Street Vehicle
  _addRoundedVehicle(x, z, rotY = 0.2, colorIdx = 0, burning = false) {
    const grp = new THREE.Group();
    const paintSpec = this._makeCarPaintMat(colorIdx);
    const bodyMat = paintSpec.mat;

    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dfe6, roughness: 0.18, metalness: 0.85, emissive: 0x22262a, emissiveIntensity: 0.15 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.62, metalness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x456884,
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      emissive: 0x1d2e3e,
      emissiveIntensity: 0.38,
    });
    const alloyMat = new THREE.MeshStandardMaterial({ color: 0xd4dbe2, roughness: 0.22, metalness: 0.78, emissive: 0x282d35, emissiveIntensity: 0.22 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x18191c, roughness: 0.88, metalness: 0.08 });

    // Lower sculpted body & fender deck
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.62, 1.88), bodyMat);
    lowerBody.position.set(0, 0.66, 0);
    grp.add(lowerBody);

    // Tapered front hood & rear trunk deck
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.22, 1.76), bodyMat);
    hood.position.set(1.36, 0.98, 0);
    hood.rotation.z = -0.08;
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.20, 1.76), bodyMat);
    trunk.position.set(-1.58, 0.97, 0);
    trunk.rotation.z = 0.05;
    grp.add(hood, trunk);

    // Sculpted upper cabin + roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 1.56), bodyMat);
    roof.position.set(-0.22, 1.56, 0);
    grp.add(roof);

    // Reflective sky-tinted greenhouse windows
    const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.48, 1.62), glassMat);
    cabinGlass.position.set(-0.22, 1.28, 0);
    const winFront = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 1.54), glassMat);
    winFront.position.set(0.78, 1.28, 0);
    winFront.rotation.z = -0.68;
    const winRear = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 1.54), glassMat);
    winRear.position.set(-1.22, 1.28, 0);
    winRear.rotation.z = 0.62;
    grp.add(cabinGlass, winFront, winRear);

    for (const sz of [-0.82, 0.82]) {
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.06), trimMat);
      bPillar.position.set(-0.18, 1.28, sz);
      grp.add(bPillar);
    }

    // Bumpers, chrome grille, license plates & twin exhausts
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 1.94), trimMat);
    bumperF.position.set(2.22, 0.44, 0);
    const bumperR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 1.94), trimMat);
    bumperR.position.set(-2.22, 0.44, 0);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.26, 1.06), chromeMat);
    grille.position.set(2.20, 0.68, 0);
    const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.34), new THREE.MeshBasicMaterial({ color: 0xebe6d8 }));
    plateF.position.set(2.35, 0.44, 0);
    const plateR = plateF.clone();
    plateR.position.set(-2.35, 0.46, 0);
    grp.add(bumperF, bumperR, grille, plateF, plateR);

    for (const sz of [-0.52, 0.52]) {
      const exPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 10), chromeMat);
      exPipe.rotation.z = Math.PI / 2;
      exPipe.position.set(-2.30, 0.32, sz);
      grp.add(exPipe);
    }

    for (const sz of [-0.98, 0.98]) {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.22), bodyMat);
      mirror.position.set(0.62, 1.10, sz);
      grp.add(mirror);
    }

    // 4 Detailed 3D Wheels: wide rubber tires + bright alloy rims + hubs
    const wheelGeo = new THREE.CylinderGeometry(0.39, 0.39, 0.30, 22);
    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.32, 16);
    const hubGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.34, 10);
    const wheelOffsets = [[-1.34, 0.39, 0.92], [1.34, 0.39, 0.92], [-1.34, 0.39, -0.92], [1.34, 0.39, -0.92]];
    for (const [wx, wy, wz] of wheelOffsets) {
      const tire = new THREE.Mesh(wheelGeo, tireMat);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, wy, wz);
      const rim = new THREE.Mesh(rimGeo, alloyMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(wx, wy, wz);
      const hub = new THREE.Mesh(hubGeo, trimMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, wy, wz);
      grp.add(tire, rim, hub);
    }

    // Bright LED Headlights, Amber Turn Signals & Crimson Brake Taillights
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff5d8 });
    const ambMat = new THREE.MeshBasicMaterial({ color: 0xff9a22 });
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xff2816 });
    for (const sz of [-0.66, 0.66]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 0.34), hlMat);
      hl.position.set(2.20, 0.72, sz);
      const turn = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.12, 0.14), ambMat);
      turn.position.set(2.19, 0.72, sz + (sz > 0 ? 0.22 : -0.22));
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, 0.42), tlMat);
      tl.position.set(-2.20, 0.74, sz);
      grp.add(hl, turn, tl);
    }

    // Metro Police Cruiser Roof Lightbar
    if (paintSpec.isPolice) {
      const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 1.18), trimMat);
      barBase.position.set(-0.18, 1.65, 0);
      const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.44), new THREE.MeshBasicMaterial({ color: 0xff2626 }));
      barRed.position.set(-0.18, 1.72, -0.34);
      const barBlue = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.44), new THREE.MeshBasicMaterial({ color: 0x2688ff }));
      barBlue.position.set(-0.18, 1.72, 0.34);
      grp.add(barBase, barRed, barBlue);
    }

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);

    const cosR = Math.abs(Math.cos(rotY)), sinR = Math.abs(Math.sin(rotY));
    const halfX = 2.25 * cosR + 1.05 * sinR;
    const halfZ = 2.25 * sinR + 1.05 * cosR;
    this.colliders.push({ minX: x - halfX, maxX: x + halfX, minZ: z - halfZ, maxZ: z + halfZ, maxY: 1.65 });
    this.coverNodes.push({ x, z: z - halfZ - 0.9, occupied: false });

    if (burning) {
      this._addFirePlume(x + 0.9, 1.05, z, 2.2, 8);
    }

    this.explodables.push({
      type: 'vehicle',
      grp,
      hitMesh: lowerBody,
      x, y: 0.95, z,
      hp: 85,
      radius: 9.5,
      maxDmg: 220,
      intensity: 1.45,
      exploded: false,
    });
  }

  // Detailed City Building with balconies, glowing/dark windows, cornice trims & rooftop vents
  _addCityBuilding(x, z, w, h, d, facingSign) {
    this._addBox(w, h, d, x, h / 2, z, this.matRuin, true);
    const faceX = x + facingSign * (w / 2 + 0.08);

    // Cornice ledge + rooftop cylindrical AC/vent drums
    this._addBox(w + 0.5, 0.45, d + 0.5, x, h + 0.15, z, this.matDarkSteel, false);
    this._addCylinder(0.65, 0.65, 1.1, x, h + 0.8, z - d * 0.2, this.matSteel, false, false, 14);
    this._addCylinder(0.45, 0.45, 1.5, x, h + 1.0, z + d * 0.25, this.matDarkSteel, false, false, 14);

    // Multi-story windows & projecting balconies
    const floors = Math.floor(h / 3.2);
    for (let f = 1; f < floors; f++) {
      const fy = f * 3.1 + 0.8;
      // Balcony slab every other floor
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

  // Curved Streetlamp with warm amber light pool
  _addStreetLamp(x, z, armDir) {
    this._addCylinder(0.11, 0.16, 6.2, x, 3.1, z, this.matDarkSteel, true, false, 14);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), this.matDarkSteel);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(x + armDir * 1.0, 6.1, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), this.matWinWarm);
    bulb.position.set(x + armDir * 2.0, 5.95, z);
    this.group.add(arm, bulb);

    const light = new THREE.PointLight(0xff9242, 7.5, 22, 1.6);
    light.position.set(x + armDir * 2.0, 5.6, z);
    this.group.add(light);
    this.flickerLights.push({ light, base: 7.5, phase: z * 0.3 });
  }

  _addFirePlume(x, y, z, scale = 2.6, intensity = 9) {
    const light = new THREE.PointLight(0xff5b1a, intensity, 26, 1.5);
    light.position.set(x, y + 0.8, z);
    this.group.add(light);
    this.flickerLights.push({ light, base: intensity, phase: Math.random() * 10 });

    const grp = new THREE.Group();
    const g = new THREE.PlaneGeometry(scale, scale * 1.15);
    const m1 = new THREE.Mesh(g, this.matFirePlume);
    const m2 = new THREE.Mesh(g, this.matFirePlume);
    m2.rotation.y = Math.PI / 2;
    grp.add(m1, m2);
    grp.position.set(x, y + scale * 0.45, z);
    this.group.add(grp);
    this.firePlumes.push({ grp, baseScale: 1.0, phase: Math.random() * 10 });
  }

  _makeMedkitTex() {
    if (this._medkitTex) return this._medkitTex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#eceef0'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#c82020'; g.lineWidth = 14; g.strokeRect(10, 10, 236, 236);
    g.fillStyle = '#d41c24';
    g.fillRect(104, 48, 48, 160);
    g.fillRect(48, 104, 160, 48);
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
      const latchR = latchL.clone();
      latchR.position.x = 0.20;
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
        spoon.position.set(0.11, 0.08, 0);
        spoon.rotation.z = -0.25;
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

  _markExploded(ex) {
    ex.exploded = true;
    if (ex.type === 'barrel') {
      ex.grp.visible = false;
    } else if (ex.type === 'vehicle') {
      // Char the vehicle hull black & ignite a roaring fire plume on it!
      ex.grp.traverse((o) => {
        if (o.isMesh && o.material) o.material = this.matCharred;
      });
      this._addFirePlume(ex.x, 1.0, ex.z, 2.8, 10);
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

    const def = STAGE_DEFS[stageIdx];
    this.currentDef = def;

    this.scene.fog = new THREE.FogExp2(def.onTrain ? 0x160c09 : 0x24100a, def.onTrain ? 0.012 : 0.0095);

    const hemi = new THREE.HemisphereLight(0xffd2b0, 0x4b3b34, def.onTrain ? 1.55 : 1.85);
    this.group.add(hemi);
    const dir = new THREE.DirectionalLight(0xffb478, 2.55);
    dir.position.set(26, 42, -35);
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
  }

  _makeUpperFacadeMat() {
    if (this._matUpperFacade) return this._matUpperFacade;
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    // Dark weathered concrete + horizontal steel cornice ledges
    g.fillStyle = '#252120';
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 1200; i++) {
      const v = 24 + Math.floor(Math.random() * 24);
      g.fillStyle = `rgba(${v},${v - 2},${v - 4},0.35)`;
      g.fillRect(Math.random() * 512, Math.random() * 256, 6 + Math.random() * 14, 3 + Math.random() * 6);
    }
    // Roof parapet trim & mid-floor steel band
    g.fillStyle = '#171414';
    g.fillRect(0, 0, 512, 22);
    g.fillRect(0, 232, 512, 24);
    g.fillStyle = '#3d3531';
    g.fillRect(0, 22, 512, 6);
    // 5 Upper-story urban windows (some shattered dark, some softly amber-lit)
    for (let i = 0; i < 5; i++) {
      const wx = 34 + i * 96;
      const wy = 62;
      g.fillStyle = '#121010';
      g.fillRect(wx - 4, wy - 4, 64, 128);
      if (i === 1 || i === 3) {
        const wg = g.createLinearGradient(wx, wy, wx, wy + 120);
        wg.addColorStop(0, '#6a4426');
        wg.addColorStop(0.55, '#a86c34');
        wg.addColorStop(1, '#362113');
        g.fillStyle = wg;
      } else {
        g.fillStyle = '#181c24';
      }
      g.fillRect(wx, wy, 56, 120);
      g.fillStyle = '#141212';
      g.fillRect(wx + 26, wy, 4, 120);
      g.fillRect(wx, wy + 56, 56, 4);
      g.fillStyle = '#4c423d';
      g.fillRect(wx - 6, wy + 122, 68, 8);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    this._matUpperFacade = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.16,
    });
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

  _addEnterableBuilding(cx, cz, w, d, h, label, accentHex, lootA = 'medkit', lootB = 'ammo') {
    const wallT = 0.65;
    const doorW = 3.4;
    const doorH = 3.1;
    const hw = w / 2, hd = d / 2;
    const segZ = (d - doorW) / 2;

    // Interior concrete/tiled floor & lit ceiling
    const fl = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.3, d - 0.3),
      new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.72, metalness: 0.12 })
    );
    fl.rotation.x = -Math.PI / 2;
    fl.position.set(cx, 0.06, cz);
    this.group.add(fl);
    this._addBox(w + 0.4, 0.55, d + 0.4, cx, h + 0.25, cz, this.matRuin, false);

    // Upper facade parapet / 2nd-story silhouette for skyline depth
    this._addBox(w, 4.4, d, cx, h + 2.5, cz, this._makeUpperFacadeMat(), false);

    // North & South solid end-walls (with collision!)
    this._addBox(w, h, wallT, cx, h / 2, cz - hd, this.matRuin, true);
    this._addBox(w, h, wallT, cx, h / 2, cz + hd, this.matRuin, true);

    // West & East walls — BOTH have wide open walk-through doorways (street <-> interior <-> back alley!)
    for (const side of [-1, 1]) {
      const wx = cx + side * hw;
      this._addBox(wallT, h, segZ, wx, h / 2, cz - (doorW / 2 + segZ / 2), this.matRuin, true);
      this._addBox(wallT, h, segZ, wx, h / 2, cz + (doorW / 2 + segZ / 2), this.matRuin, true);
      // Lintel beam above open doorway
      this._addBox(wallT + 0.18, h - doorH, doorW + 0.2, wx, doorH + (h - doorH) / 2, cz, this.matSteel, false);
    }

    // Glowing Street-Facing Neon / Industrial Sign above the entrance
    const faceDir = cx < 0 ? 1 : -1;
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.25),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex(label, accentHex), side: THREE.DoubleSide })
    );
    signMesh.position.set(cx + faceDir * (hw + 0.45), doorH + 0.95, cz);
    signMesh.rotation.y = faceDir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.group.add(signMesh);

    // Warm Interior Overhead Worklight
    const intLight = new THREE.PointLight(new THREE.Color(accentHex).getHex(), 7.5, 16, 1.5);
    intLight.position.set(cx, h - 0.65, cz);
    this.group.add(intLight);
    this.flickerLights.push({ light: intLight, base: 7.5, phase: Math.abs(cx + cz) });

    // Interior Tactical Props (reception/workbench counter + metal shelves + crate cover)
    this._addBox(2.2, 1.05, 4.4, cx, 0.52, cz - 2.6, this.matSteel, true, true);
    this._addBox(1.2, 2.2, 3.2, cx - faceDir * (hw - 1.2), 1.1, cz + 2.8, this.matDarkSteel, true);

    // Interior Pickups!
    if (lootA) this._addPickup(lootA, cx + faceDir * 1.4, cz - 0.6);
    if (lootB) this._addPickup(lootB, cx - faceDir * 1.6, cz + 1.4);
  }

  _buildAshStreets(def) {
    // v5.0 EXPANSIVE 110m x 184m NON-LINEAR OPEN URBAN DISTRICT (Main Ave + 3 Cross-Streets + 2 Flanking Alleys + 6 Enterable Buildings!)
    this.matAsphalt.roughness = 0.56;
    this.matAsphalt.metalness = 0.14;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(116, def.length + 34), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    // Crisp painted avenue lane stripes & 3 cross-street intersections (Z = -34, -78, -118)
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xdcb448, transparent: true, opacity: 0.62 });
    for (let sz = 4; sz > -146; sz -= 8) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 3.6), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.025, sz);
      this.group.add(dash);
    }
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xd8d8d0, transparent: true, opacity: 0.36 });
    for (const cz of [-34, -78, -118]) {
      for (let cx = -8; cx <= 8; cx += 2.2) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.4), crossMat);
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(cx, 0.028, cz);
        this.group.add(bar);
      }
    }

    // 6 REAL WALK-IN ENTERABLE 3D BUILDINGS (3 West Block, 3 East Block)
    // Open doorways on BOTH Main Ave and Parallel Back Alleys so you can breach & flank!
    this._addEnterableBuilding(-20.5,  -20, 12.0, 15.0, 5.2, 'MERCY CLINIC',     '#46f0a8', 'medkit',  'ammo');
    this._addEnterableBuilding( 20.5,  -20, 12.0, 15.0, 5.2, 'IRONWORKS SUPPLY', '#ff9b38', 'grenade', 'ammo');
    this._addEnterableBuilding(-20.5,  -56, 12.0, 16.0, 5.2, 'ASHFALL DINER',    '#ff5c48', 'medkit',  'grenade');
    this._addEnterableBuilding( 20.5,  -56, 12.0, 16.0, 5.2, 'TRANSIT PRECINCT', '#52b8ff', 'ammo',    'grenade');
    this._addEnterableBuilding(-20.5,  -98, 12.0, 16.0, 5.4, 'CINDER GARAGE',    '#ffaa30', 'ammo',    'medkit');
    this._addEnterableBuilding( 20.5,  -98, 12.0, 16.0, 5.4, 'RAIL DISPATCH',    '#62f2b4', 'medkit',  'grenade');

    // Outer Skyline City Towers lining the far edges of the West & East Flanking Alleys (X = ±48)
    for (let z = 6; z > -def.length; z -= 18) {
      const hL = 15 + ((Math.abs(z) * 7) % 12);
      const hR = 16 + ((Math.abs(z) * 13) % 11);
      this._addCityBuilding(-49.0, z, 9.0, hL, 16.0,  1);
      this._addCityBuilding( 49.0, z, 9.0, hR, 16.0, -1);
    }

    // Streetlamps at Cross-Street Corners & Flanking Back-Alleys (unobstructed neon signs!)
    for (const z of [-31, -72, -112]) {
      this._addStreetLamp(-11.4, z,  1);
      this._addStreetLamp( 11.4, z - 8, -1);
      this._addStreetLamp(-37.5, z - 4, 1);
      this._addStreetLamp( 37.5, z - 10, -1);
    }

    // Photorealistic trees lining intersections & courtyards
    const treeSpecies = ['tree_oak_real.png', 'tree_birch_real.png', 'tree_willow_real.png'];
    for (const [tx, tz, idx] of [[-12, -36, 0], [12, -36, 1], [-12, -78, 2], [12, -78, 0], [-12, -118, 1], [12, -118, 2]]) {
      this._addFoliageTree(treeSpecies[idx], tx, tz, 9.2);
    }

    // Perimeter Rear Wall & Arched Armored Rail Yard Entrance Gate at Z = -150
    this._addBox(102, 9, 2, 0, 4.5, 12, this.matRuin, true);
    this._addCylinder(1.1, 1.3, 8.5, -6.2, 4.25, -150, this.matSteel, true, false, 20);
    this._addCylinder(1.1, 1.3, 8.5,  6.2, 4.25, -150, this.matSteel, true, false, 20);
    this._addBox(42, 7.5, 2.4, -28.0, 3.75, -150, this.matSteel, true);
    this._addBox(42, 7.5, 2.4,  28.0, 3.75, -150, this.matSteel, true);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.95, 14, 28, Math.PI), this.matSteel);
    arch.position.set(0, 7.2, -150);
    this.group.add(arch);

    // Explodable Vehicles on Main Ave, Cross-Streets & Flanking Alleys!
    this._addRoundedVehicle(-4.6,  -18,  0.24, 0, true);
    this._addRoundedVehicle( 4.8,  -36, -0.28, 1, false);
    this._addRoundedVehicle(-32.0, -35,  1.45, 2, true);
    this._addRoundedVehicle( 32.0, -76, -1.52, 3, true);
    this._addRoundedVehicle(-5.2,  -62,  0.16, 2, true);
    this._addRoundedVehicle( 4.4,  -88, -0.20, 3, false);
    this._addRoundedVehicle(-31.5, -116, 0.42, 1, true);
    this._addRoundedVehicle(-4.2,  -114, 0.30, 1, true);
    this._addRoundedVehicle( 4.6,  -132, -0.18, 0, false);

    // Concrete Jersey Barriers & Alley Dumpster Cover
    this._addJerseyBarrier(  3.6,  -24, 4.0,  0.12);
    this._addJerseyBarrier( -0.8,  -46, 4.4, -0.08);
    this._addJerseyBarrier(  4.2,  -72, 4.2,  0.15);
    this._addJerseyBarrier( -2.6,  -98, 4.4, -0.10);
    this._addJerseyBarrier(  2.2, -122, 4.0,  0.08);
    this._addJerseyBarrier(-32.5,  -56, 3.8,  0.25);
    this._addJerseyBarrier( 32.5,  -42, 3.8, -0.22);
    this._addJerseyBarrier( 33.0, -104, 3.8,  0.18);

    // Shootable Red Fuel Barrels on Main Ave, Cross-Streets & Back Alleys for massive fire chain reactions!
    this._addFuelBarrel(  2.4,  -27);
    this._addFuelBarrel( -3.8,  -44);
    this._addFuelBarrel(-30.5,  -32);
    this._addFuelBarrel( 31.0,  -50);
    this._addFuelBarrel(  3.2,  -62);
    this._addFuelBarrel( -1.8,  -75);
    this._addFuelBarrel(-31.0,  -82);
    this._addFuelBarrel( 30.5,  -94);
    this._addFuelBarrel(  4.0,  -95);
    this._addFuelBarrel( -3.2, -110);
    this._addFuelBarrel(  2.6, -129);

    // Burning street fires & alley wreckage flames
    this._addFirePlume( -8.4, 0.3,  -48, 2.8, 10);
    this._addFirePlume(  8.4, 0.3, -104, 2.9, 10);
    this._addFirePlume(-35.0, 0.3,  -74, 2.6, 9);
    this._addFirePlume( 35.0, 0.3,  -38, 2.6, 9);

    // Street & Alley Pickups
    this._addPickup('ammo',    -6.8,  -32);
    this._addPickup('grenade',  6.4,  -50);
    this._addPickup('medkit',   6.5,  -78);
    this._addPickup('ammo',   -33.5,  -68);
    this._addPickup('grenade', 33.5,  -84);
    this._addPickup('ammo',    -6.2, -102);
    this._addPickup('grenade',  5.8, -124);
    this._addPickup('medkit',  -5.6, -136);
  }

  _buildRailYard(def) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, def.length + 24), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    this._addBox(3, 11, def.length + 24, -14.5, 5.5, -def.length / 2 + 10, this.matRuin, true);
    this._addBox(3, 11, def.length + 24,  14.5, 5.5, -def.length / 2 + 10, this.matRuin, true);
    this._addBox(30, 8, 2, 0, 4, 11, this.matRuin, true);
    this._addBox(30, 8, 2, 0, 4, -138, this.matRuin, true);

    // v4.0 PHOTOREALISTIC ARMORED ASHFALL EXPRESS TRAIN (Steel rails, wooden ties, bogie wheels,
    // riveted armored carriages, glowing amber portholes, coupler bellows, cowcatcher plow & twin headlights!)
    for (let rz = -134; rz <= 8; rz += 1.8) {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 0.36), this.matCharred);
      tie.position.set(9.6, 0.07, rz);
      this.group.add(tie);
    }
    for (const rx of [8.2, 11.0]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 144), this.matRim);
      rail.position.set(rx, 0.20, -63);
      this.group.add(rail);
    }

    const wheelGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.26, 20);
    for (let idx = 0, z = -34; z >= -126; z -= 16, idx++) {
      const isLoco = z <= -114;
      // Heavy chassis underframe & bogie wheelsets
      this._addBox(4.2, 0.55, 14.4, 9.6, 0.85, z, this.matDarkSteel, false);
      for (const wz of [-5.2, -3.4, 3.4, 5.2]) {
        for (const wx of [8.2, 11.0]) {
          const w = new THREE.Mesh(wheelGeo, this.matRim);
          w.rotation.z = Math.PI / 2;
          w.position.set(wx, 0.56, z + wz);
          this.group.add(w);
        }
      }
      // Riveted armored car body
      this._addBox(4.4, 3.25, 14.8, 9.6, 2.65, z, this.matSteel, true);
      // Horizontal armor belt & hazard stripe trim
      this._addBox(4.56, 0.28, 14.85, 9.6, 1.55, z, this.matDarkSteel, false);
      this._addBox(4.52, 0.16, 14.82, 9.6, 3.85, z, this.matHazardStripe, false);
      // Curved aerodynamic roof cowl + rooftop HVAC turbine vents
      const roofCowl = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 14.8, 18, 1, false, 0, Math.PI), this.matDarkSteel);
      roofCowl.rotation.z = Math.PI / 2;
      roofCowl.rotation.y = Math.PI / 2;
      roofCowl.scale.set(1.0, 0.34, 1.0);
      roofCowl.position.set(9.6, 4.25, z);
      this.group.add(roofCowl);
      this._addCylinder(0.62, 0.68, 0.55, 9.6, 4.95, z - 3.2, this.matSteel, false, false, 14);
      this._addCylinder(0.62, 0.68, 0.55, 9.6, 4.95, z + 3.2, this.matSteel, false, false, 14);

      // Glowing armored carriage windows facing the platform
      for (let wz = -5.0; wz <= 5.0; wz += 2.5) {
        const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 1.45), this.matDarkSteel);
        winFrame.position.set(7.36, 2.95, z + wz);
        const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.88, 1.18), this.matWinWarm);
        winGlass.position.set(7.35, 2.95, z + wz);
        this.group.add(winFrame, winGlass);
      }

      // Steel accordion coupler bellows between train cars
      if (!isLoco) {
        this._addBox(2.9, 2.6, 1.4, 9.6, 2.45, z - 8.0, this.matCharred, false);
      } else {
        // Lead Locomotive: Sloped Armored Cowcatcher Plow + Twin Blazing Headlights + Smokestack!
        const plow = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.2, 4), this.matDarkSteel);
        plow.rotation.x = -Math.PI / 2;
        plow.rotation.z = Math.PI / 4;
        plow.position.set(9.6, 1.45, z - 8.6);
        this.group.add(plow);
        for (const hx of [8.5, 10.7]) {
          const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff4c8 }));
          lamp.position.set(hx, 2.85, z - 7.5);
          this.group.add(lamp);
        }
        const locoLight = new THREE.PointLight(0xffefc0, 14, 36, 1.4);
        locoLight.position.set(9.6, 3.0, z - 9.2);
        this.group.add(locoLight);
        this._addCylinder(0.42, 0.52, 1.8, 9.6, 5.4, z - 4.2, this.matCharred, false, false, 14);
      }
    }
    this._addFirePlume(9.6, 5.8, -118, 2.8, 11);

    // Rounded horizontal industrial fuel tanks & Jersey barriers
    this._addCylinder(1.6, 1.6, 4.8, -7.2, 2.4, -22, this.matSteel, true, true, 22);
    this._addCylinder(1.6, 1.6, 4.8, -6.8, 2.4, -58, this.matSteel, true, true, 22);
    this._addCylinder(1.6, 1.6, 4.8, -6.4, 2.4, -96, this.matSteel, true, true, 22);

    this._addRoundedVehicle(2.0, -36, -0.22, 2, false);
    this._addRoundedVehicle(-3.2, -74, 0.25, 0, true);
    this._addJerseyBarrier( 1.6, -54, 4.2, 0.05);
    this._addJerseyBarrier( 1.2, -92, 4.2, -0.08);
    this._addJerseyBarrier(-1.2, -114, 4.0, 0.1);

    this._addFuelBarrel(-4.6, -24);
    this._addFuelBarrel( 3.2, -50);
    this._addFuelBarrel(-4.4, -68);
    this._addFuelBarrel( 2.6, -98);
    this._addFuelBarrel(-2.6, -118);

    // Arched steel gantry trusses overhead
    [-26, -62, -98, -126].forEach((z) => {
      this._addCylinder(0.45, 0.52, 9.0, -12.2, 4.5, z, this.matDarkSteel, true, false, 14);
      this._addCylinder(0.45, 0.52, 9.0,  12.2, 4.5, z, this.matDarkSteel, true, false, 14);
      this._addBox(26, 0.85, 1.1, 0, 8.8, z, this.matDarkSteel, false);
      const l = new THREE.PointLight(0xff8838, 9.5, 32, 1.4);
      l.position.set(0, 7.9, z);
      this.group.add(l);
      this.flickerLights.push({ light: l, base: 9.5, phase: z });
    });

    this._addPickup('medkit', -8.6, -42);
    this._addPickup('grenade', 2.4, -64);
    this._addPickup('ammo', -4.2, -84);
    this._addPickup('medkit', -4.6, -118);
  }

  _buildArmoredCars(def) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(def.width, def.length + 14), this.matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 6);
    this.group.add(floor);

    const wallX = def.width / 2 + 0.3;
    this._addBox(0.6, 1.35, def.length + 14, -wallX, 0.675, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.35, def.length + 14,  wallX, 0.675, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.15, def.length + 14, -wallX, 3.45, -def.length / 2 + 6, this.matInterior, false);
    this._addBox(0.6, 1.15, def.length + 14,  wallX, 3.45, -def.length / 2 + 6, this.matInterior, false);
    this._addBox(def.width + 1.2, 0.5, 58, 0, 4.15, -22, this.matSteel, false);
    this._addBox(def.width + 1.2, 0.5, 46, 0, 4.15, -106, this.matSteel, false);
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, 8, this.matSteel, true);
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, -128, this.matSteel, true);

    // Rounded cylindrical steel ribs & curved overhead arches
    for (let z = 2; z > -126; z -= 6.5) {
      this._addCylinder(0.24, 0.24, 4.0, -wallX, 2.0, z, this.matDarkSteel, false, false, 12);
      this._addCylinder(0.24, 0.24, 4.0,  wallX, 2.0, z, this.matDarkSteel, false, false, 12);
    }
    [-32, -64, -96].forEach((z) => {
      this._addBox(1.85, 4.0, 0.7, -2.45, 2.0, z, this.matSteel, true);
      this._addBox(1.85, 4.0, 0.7,  2.45, 2.0, z, this.matSteel, true);
      const l = new THREE.PointLight(0xff5a22, 6.5, 19, 1.5);
      l.position.set(0, 3.5, z);
      this.group.add(l);
      this.flickerLights.push({ light: l, base: 6.5, phase: z });
    });

    // Rounded supply drums & armored cover crates + shootable fuel barrels
    [[-1.8, -14], [1.8, -24], [-1.8, -42], [1.8, -54], [-1.8, -76], [1.8, -88], [-1.7, -106]].forEach(([x, z], idx) => {
      if (idx % 2 === 0) this._addJerseyBarrier(x, z, 1.9, 0);
      else this._addCylinder(0.75, 0.78, 1.32, x, 0.66, z, this.matSteel, true, true, 18);
    });
    this._addFuelBarrel( 1.5, -36);
    this._addFuelBarrel(-1.5, -68);
    this._addFuelBarrel( 1.5, -100);

    this._addPickup('ammo', -1.8, -36);
    this._addPickup('grenade', 1.8, -58);
    this._addPickup('medkit', 1.8, -72);
    this._addPickup('ammo', -1.8, -102);
    this._spawnSpeedingVolcanicScenery();
  }

  _buildLocomotive(def) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(def.width, def.length + 14), this.matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 6);
    this.group.add(floor);

    const wallX = def.width / 2 + 0.3;
    this._addBox(0.6, 1.4, def.length + 14, -wallX, 0.7, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.4, def.length + 14,  wallX, 0.7, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.2, def.length + 14, -wallX, 3.6, -def.length / 2 + 6, this.matInterior, false);
    this._addBox(0.6, 1.2, def.length + 14,  wallX, 3.6, -def.length / 2 + 6, this.matInterior, false);
    this._addBox(def.width + 1.2, 0.5, def.length + 14, 0, 4.3, -def.length / 2 + 6, this.matSteel, false);
    this._addBox(def.width + 1, 4.5, 0.8, 0, 2.25, 8, this.matSteel, true);
    this._addBox(def.width + 1, 1.6, 0.8, 0, 0.8, -78, this.matSteel, true);

    // Rounded turbine engine cores & fuel barrels
    [[-2.2, -18], [2.2, -28], [-2.2, -40], [2.2, -50]].forEach(([x, z]) => {
      this._addCylinder(0.85, 0.90, 1.5, x, 0.75, z, this.matSteel, true, true, 20);
    });
    this._addFuelBarrel(-1.8, -32);
    this._addFuelBarrel( 1.8, -56);

    // v4.0 PHOTOREALISTIC LOCOMOTIVE CONTROL CAB & OVERDRIVE THROTTLE CONSOLE
    this._addBox(5.6, 1.15, 1.8, 0, 0.58, -75.4, this.matDarkSteel, true);
    const dashGlow = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.45, 0.35),
      new THREE.MeshBasicMaterial({ color: 0x38ff9c })
    );
    dashGlow.position.set(0, 1.28, -75.2);
    dashGlow.rotation.x = -0.45;
    this.group.add(dashGlow);
    // Brass & crimson Overdrive Throttle Lever
    const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 14), this.matRim);
    leverBase.position.set(0, 1.25, -74.9);
    const leverRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 10), this.matRim);
    leverRod.position.set(0, 1.56, -74.9);
    leverRod.rotation.x = -0.35;
    const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), this.matBarrelRed);
    leverKnob.position.set(0, 1.88, -75.04);
    this.group.add(leverBase, leverRod, leverKnob);
    // Overhead arched cab ribs & warm industrial caged lamps
    for (let cz = -6; cz >= -72; cz -= 11) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(def.width * 0.5, 0.18, 8, 20, Math.PI), this.matDarkSteel);
      rib.position.set(0, 3.1, cz);
      this.group.add(rib);
      const cabLight = new THREE.PointLight(0xff8c3a, 5.5, 18, 1.5);
      cabLight.position.set(0, 3.8, cz);
      this.group.add(cabLight);
      this.flickerLights.push({ light: cabLight, base: 5.5, phase: cz });
    }

    this._addFirePlume(-2.9, 0.4, -72, 2.3, 9);
    this._addFirePlume( 2.9, 0.4, -72, 2.3, 9);

    this._addPickup('medkit', -2.3, -34);
    this._addPickup('grenade', 0.0, -38);
    this._addPickup('ammo', 2.3, -36);
    this._spawnSpeedingVolcanicScenery();
  }

  _spawnSpeedingVolcanicScenery() {
    for (let i = 0; i < 36; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const r = 2.2 + Math.random() * 3.5;
      const h = 6 + Math.random() * 14;
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.65, r, h, 10), this.matRuin);
      mesh.position.set(side * (11 + Math.random() * 16), h / 2 - 2, -160 + i * 9);
      this.group.add(mesh);
      this.movingScenery.push(mesh);
    }
  }

  update(dt, time, playerPos) {
    if (this.skyMesh) this.skyMesh.position.copy(playerPos);
    if (this.clouds) {
      for (const c of this.clouds) {
        c.sp.position.x += c.speed * dt;
        if (c.sp.position.x > 190) c.sp.position.x = -190;
      }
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
        if (m.position.z > 40) m.position.z -= 320;
      }
    }

    if (this.emberSystem) {
      const pos = this.emberSystem.geometry.attributes.position.array;
      const speedZ = this.currentDef && this.currentDef.onTrain ? 28.0 : 3.2;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 1] -= dt * 1.8;
        pos[i + 2] += dt * speedZ;
        pos[i] += Math.sin(time + i) * dt * 0.5;
        if (pos[i + 1] < 0) pos[i + 1] = 18;
        if (pos[i + 2] > 22) pos[i + 2] -= 180;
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
  }

  // v6.0 Exact 3D Slab Ray-vs-AABB intersection so bullets NEVER pass through solid buildings or cover!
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

  // v6.0 Exact 2D Slab Segment-vs-AABB Line-of-Sight (prevents enemies & auto-aim targeting through walls)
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
