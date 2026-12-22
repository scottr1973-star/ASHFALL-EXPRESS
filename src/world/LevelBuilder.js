// Ashfall Express — 4-Stage PBR 3D World & Level Builder
import * as THREE from 'three';

export const STAGE_DEFS = [
  {
    id: 0,
    tag: 'STAGE 1 / 4 — ASH STREETS',
    objective: 'FIGHT THROUGH THE COLLAPSING TOWN TO CALDERA RAIL YARD',
    onTrain: false,
    length: 112,
    width: 18,
    spawn: [0, 1.75, 4],
    goalZ: -102,
    goalX: 0,
    goalLabel: 'ENTER CALDERA RAIL YARD',
    vo: {
      file: 'vo_01_eruption_intro.mp3',
      speaker: 'DISPATCH / VANCE',
      text: '"Mount Cinder has breached its northern caldera! Pyroclastic surge inbound in four minutes—fight your way to the Ashfall Express!"',
    },
    midVo: {
      zTrigger: -46,
      file: 'vo_02_boss_hijack.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (PA)',
      text: '"Attention Caldera! This armored train belongs to Ironjaw now. The gates are sealed—anyone trying to board gets put down in the ash!"',
    },
    enemies: [
      { type: 'rifle', x: -4.2, z: -22 },
      { type: 'smg',   x:  4.5, z: -28 },
      { type: 'rifle', x:  0.5, z: -42 },
      { type: 'smg',   x: -5.0, z: -56 },
      { type: 'rifle', x:  4.6, z: -64 },
      { type: 'heavy', x:  0.0, z: -80 },
      { type: 'rifle', x: -4.4, z: -90 },
      { type: 'smg',   x:  4.2, z: -92 },
    ],
  },
  {
    id: 1,
    tag: 'STAGE 2 / 4 — CALDERA RAIL YARD',
    objective: 'CLEAR THE PLATFORM AND BOARD THE REAR CAR OF THE ASHFALL EXPRESS',
    onTrain: false,
    length: 116,
    width: 24,
    spawn: [0, 1.75, 4],
    goalZ: -104,
    goalX: 3.5,
    goalLabel: 'BOARD THE ARMORED TRAIN',
    vo: {
      file: 'vo_03_railyard_breach.mp3',
      speaker: 'VANCE',
      text: '"There it is—the Ashfall Express! They\'re spooling up the engine. Clear the rail yard platform and leap onto that rear car before it pulls out!"',
    },
    enemies: [
      { type: 'smg',   x: -6.0, z: -20 },
      { type: 'rifle', x:  5.5, z: -26 },
      { type: 'rifle', x: -3.2, z: -44 },
      { type: 'heavy', x:  4.8, z: -52 },
      { type: 'smg',   x: -6.5, z: -66 },
      { type: 'rifle', x:  3.0, z: -74 },
      { type: 'smg',   x: -2.0, z: -86 },
      { type: 'heavy', x:  3.8, z: -94 },
    ],
  },
  {
    id: 2,
    tag: 'STAGE 3 / 4 — THE ARMORED CARS',
    objective: 'BATTLE CAR-BY-CAR THROUGH THE MOVING TRAIN TOWARD THE LOCOMOTIVE',
    onTrain: true,
    length: 126,
    width: 6.4,
    spawn: [0, 1.75, 4],
    goalZ: -118,
    goalX: 0,
    goalLabel: 'BREACH THE LOCOMOTIVE CAR',
    vo: {
      file: 'vo_04_boarded_train.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (TRAIN PA)',
      text: '"We\'ve got an intruder on the rear car! Lock every bulkhead, gun him down, and keep him away from my locomotive!"',
    },
    enemies: [
      { type: 'smg',   x: -1.5, z: -18 },
      { type: 'rifle', x:  1.6, z: -28 },
      { type: 'smg',   x: -1.4, z: -44 },
      { type: 'rifle', x:  1.5, z: -56 },
      { type: 'heavy', x:  0.0, z: -72 },
      { type: 'smg',   x: -1.6, z: -88 },
      { type: 'rifle', x:  1.5, z: -98 },
      { type: 'heavy', x:  0.0, z: -108 },
    ],
  },
  {
    id: 3,
    tag: 'STAGE 4 / 4 — THE LOCOMOTIVE',
    objective: 'DEFEAT KRAG AND ENGAGE THE EMERGENCY OVERDRIVE LEVER',
    onTrain: true,
    length: 76,
    width: 7.2,
    spawn: [0, 1.75, 4],
    goalZ: -66,
    goalX: 0,
    goalLabel: 'ENGAGE OVERDRIVE LEVER',
    vo: {
      file: 'vo_05_locomotive_boss.mp3',
      speaker: 'KRAG — IRONJAW LEADER',
      text: '"You fought through my men to reach the engine. Impressive. Too bad this train only leaves the valley with Ironjaw at the controls. Kill him!"',
    },
    enemies: [
      { type: 'smg',   x: -2.0, z: -22 },
      { type: 'rifle', x:  2.0, z: -26 },
      { type: 'rifle', x: -2.1, z: -42 },
      { type: 'smg',   x:  2.1, z: -44 },
      { type: 'boss',  x:  0.0, z: -54 },
    ],
  },
];

export class LevelBuilder {
  constructor(scene) {
    this.scene = scene;
    this.loader = new THREE.TextureLoader();
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.colliders = []; // { minX, maxX, minZ, maxZ, maxY }
    this.pickups = [];
    this.movingScenery = [];
    this.flickerLights = [];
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
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughness: rough,
      metalness: metal,
    });
  }

  _initMaterials() {
    this.matAsphalt = this._makePBR('./assets/textures/tex_volcanic_asphalt.jpg', './assets/textures/tex_volcanic_asphalt_nrm.jpg', 6, 30, 0.78, 0.12);
    this.matRuin = this._makePBR('./assets/textures/tex_concrete_ruin.jpg', './assets/textures/tex_concrete_ruin_nrm.jpg', 4, 2, 0.85, 0.08);
    this.matSteel = this._makePBR('./assets/textures/tex_armored_steel.jpg', './assets/textures/tex_armored_steel_nrm.jpg', 2, 2, 0.48, 0.68);
    this.matInterior = this._makePBR('./assets/textures/tex_train_interior.jpg', './assets/textures/tex_train_interior_nrm.jpg', 12, 1, 0.52, 0.62);
    this.matFloor = this._makePBR('./assets/textures/tex_train_floor.jpg', './assets/textures/tex_train_floor_nrm.jpg', 2, 24, 0.55, 0.65);
    this.matDarkSteel = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.45, metalness: 0.78 });
    this.matEmberGlow = new THREE.MeshBasicMaterial({ color: 0xff5a18 });
    this.matBeacon = new THREE.MeshBasicMaterial({ color: 0x38ff9c, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  }

  _initSkybox() {
    const skyTex = this.loader.load('./assets/textures/sky_ashfall_volcano.jpg');
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyGeo = new THREE.SphereGeometry(280, 32, 20);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);
  }

  _initEmbers() {
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = Math.random() * 16;
      pos[i * 3 + 2] = -Math.random() * 130 + 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xff8a3c,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberSystem = new THREE.Points(geo, mat);
    this.scene.add(this.emberSystem);
  }

  _addBox(w, h, d, x, y, z, mat, collide = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    if (collide) {
      this.colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  }

  _addFireLight(x, y, z, color = 0xff5a1a, intensity = 6, dist = 22) {
    const light = new THREE.PointLight(color, intensity, dist, 1.5);
    light.position.set(x, y, z);
    this.group.add(light);
    this.flickerLights.push({ light, base: intensity, phase: Math.random() * 10 });

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), this.matEmberGlow);
    core.position.set(x, y - 0.2, z);
    this.group.add(core);
  }

  _addPickup(type, x, z) {
    const grp = new THREE.Group();
    const color = type === 'medkit' ? 0x26e87c : 0xffaa2b;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.42, 0.52),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.5 })
    );
    grp.add(box);
    grp.position.set(x, 0.45, z);
    this.group.add(grp);
    this.pickups.push({ type, mesh: grp, x, z, collected: false });
  }

  buildStage(stageIdx) {
    // Clear previous stage
    while (this.group.children.length > 0) {
      const c = this.group.children.pop();
      this.group.remove(c);
    }
    this.colliders = [];
    this.pickups = [];
    this.movingScenery = [];
    this.flickerLights = [];

    const def = STAGE_DEFS[stageIdx];
    this.currentDef = def;

    // Atmosphere & lighting tuned per stage
    this.scene.fog = new THREE.FogExp2(def.onTrain ? 0x160c09 : 0x24100b, def.onTrain ? 0.014 : 0.012);

    const hemi = new THREE.HemisphereLight(0xffa46b, 0x241410, def.onTrain ? 1.15 : 1.35);
    this.group.add(hemi);
    const dir = new THREE.DirectionalLight(0xff8c48, 2.2);
    dir.position.set(22, 34, -40);
    this.group.add(dir);

    if (stageIdx === 0) this._buildAshStreets(def);
    else if (stageIdx === 1) this._buildRailYard(def);
    else if (stageIdx === 2) this._buildArmoredCars(def);
    else this._buildLocomotive(def);

    // Objective Goal Beacon
    const beaconGeo = new THREE.CylinderGeometry(1.15, 1.15, 3.4, 18, 1, true);
    this.goalBeacon = new THREE.Mesh(beaconGeo, this.matBeacon);
    this.goalBeacon.position.set(def.goalX, 1.7, def.goalZ);
    this.group.add(this.goalBeacon);

    const beaconLight = new THREE.PointLight(0x38ff9c, 5, 16);
    beaconLight.position.set(def.goalX, 2.5, def.goalZ);
    this.group.add(beaconLight);
  }

  _buildAshStreets(def) {
    // Volcanic cracked boulevard floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, def.length + 20), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 8);
    this.group.add(floor);

    // Side ruined buildings lining the boulevard
    for (let z = 6; z > -def.length; z -= 14) {
      const hL = 9 + ((Math.abs(z) * 7) % 8);
      const hR = 10 + ((Math.abs(z) * 13) % 7);
      this._addBox(6, hL, 13.5, -12, hL / 2, z, this.matRuin, true);
      this._addBox(6, hR, 13.5,  12, hR / 2, z, this.matRuin, true);
    }

    // Back boundary wall
    this._addBox(24, 8, 2, 0, 4, 10, this.matRuin, true);
    // Rail Yard Gate archway at end
    this._addBox(8, 7, 2.4, -7.5, 3.5, -106, this.matSteel, true);
    this._addBox(8, 7, 2.4,  7.5, 3.5, -106, this.matSteel, true);
    this._addBox(24, 3, 2.4, 0, 7.5, -106, this.matSteel, false);

    // Tactical Street Cover: barricades, concrete barriers, burning wreckage
    const covers = [
      [-3.5, -16, 4.0, 1.35, 1.2],
      [ 3.8, -24, 4.2, 1.35, 1.2],
      [-0.5, -36, 4.6, 1.5,  1.6],
      [-5.2, -48, 3.6, 1.4,  1.2],
      [ 4.4, -58, 4.2, 1.5,  1.5],
      [-2.2, -72, 4.5, 1.45, 1.3],
      [ 3.6, -84, 4.0, 1.4,  1.3],
    ];
    covers.forEach(([x, z, w, h, d]) => this._addBox(w, h, d, x, h / 2, z, this.matSteel, true));

    // Burning volcanic embers & street fires
    [-18, -42, -68, -94].forEach((z, i) => {
      this._addFireLight(i % 2 === 0 ? -7.2 : 7.2, 1.4, z, 0xff5a18, 9, 26);
    });

    this._addPickup('ammo', -5.5, -34);
    this._addPickup('medkit', 5.5, -62);
    this._addPickup('ammo', -4.5, -84);
  }

  _buildRailYard(def) {
    // Open industrial rail depot concrete/ash yard
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, def.length + 20), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 8);
    this.group.add(floor);

    // Perimeter industrial yard walls
    this._addBox(3, 10, def.length + 20, -13.5, 5, -def.length / 2 + 8, this.matRuin, true);
    this._addBox(3, 10, def.length + 20,  13.5, 5, -def.length / 2 + 8, this.matRuin, true);
    this._addBox(28, 8, 2, 0, 4, 10, this.matRuin, true);
    this._addBox(28, 8, 2, 0, 4, -112, this.matRuin, true);

    // THE MASSIVE ARMORED ASHFALL EXPRESS parked along the right rail track!
    for (let z = -30; z >= -100; z -= 16) {
      this._addBox(4.4, 4.4, 14.8, 9.2, 2.2, z, this.matSteel, true);
    }
    // Glowing locomotive headlight
    this._addFireLight(9.2, 3.0, -108, 0xfff0c8, 12, 36);

    // Freight containers & overhead industrial gantry arches
    const containers = [
      [-6.5, -18, 4.0, 2.8, 7.0],
      [ 1.8, -32, 3.6, 1.5, 2.2],
      [-5.8, -48, 3.8, 2.8, 7.0],
      [ 1.5, -62, 3.8, 1.5, 2.4],
      [-5.2, -78, 4.0, 2.8, 6.5],
      [ 0.5, -90, 3.8, 1.45, 2.0],
    ];
    containers.forEach(([x, z, w, h, d]) => this._addBox(w, h, d, x, h / 2, z, this.matSteel, true));

    // Steel overhead rail yard gantries
    [-24, -56, -88].forEach((z) => {
      this._addBox(26, 0.9, 1.2, 0, 8.2, z, this.matDarkSteel, false);
      this._addFireLight(0, 7.4, z, 0xff7a2b, 8, 28);
    });

    this._addPickup('medkit', -8.0, -40);
    this._addPickup('ammo', 2.0, -68);
    this._addPickup('medkit', -4.0, -92);
  }

  _buildArmoredCars(def) {
    // Moving armored train interior corridor (4 connected cars)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(def.width, def.length + 14), this.matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 6);
    this.group.add(floor);

    // Side armored walls with window cutouts (lower wall + upper wall + vertical steel pillars)
    const wallX = def.width / 2 + 0.3;
    this._addBox(0.6, 1.35, def.length + 14, -wallX, 0.675, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.35, def.length + 14,  wallX, 0.675, -def.length / 2 + 6, this.matInterior, true);
    this._addBox(0.6, 1.15, def.length + 14, -wallX, 3.45, -def.length / 2 + 6, this.matInterior, false);
    this._addBox(0.6, 1.15, def.length + 14,  wallX, 3.45, -def.length / 2 + 6, this.matInterior, false);
    // Armored roof (open skylight section in Car 3 for dramatic volcano view!)
    this._addBox(def.width + 1.2, 0.5, 58, 0, 4.15, -22, this.matSteel, false);
    this._addBox(def.width + 1.2, 0.5, 42, 0, 4.15, -104, this.matSteel, false);
    // Rear & front bulkhead walls
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, 8, this.matSteel, true);
    this._addBox(def.width + 1, 4.4, 0.8, 0, 2.2, -122, this.matSteel, true);

    // Steel window mullions & interior bulkhead doorways between cars
    for (let z = 2; z > -120; z -= 6) {
      this._addBox(0.55, 4.0, 0.55, -wallX, 2.0, z, this.matDarkSteel, false);
      this._addBox(0.55, 4.0, 0.55,  wallX, 2.0, z, this.matDarkSteel, false);
    }
    [-32, -64, -96].forEach((z) => {
      // Armored bulkhead doorframe between cars
      this._addBox(1.8, 4.0, 0.7, -2.3, 2.0, z, this.matSteel, true);
      this._addBox(1.8, 4.0, 0.7,  2.3, 2.0, z, this.matSteel, true);
      this._addFireLight(0, 3.4, z, 0xff5522, 5.5, 16);
    });

    // Tactical crates & armored supply lockers inside the cars
    const crates = [
      [-1.7, -14, 1.5, 1.25, 1.6],
      [ 1.7, -24, 1.5, 1.25, 1.6],
      [-1.7, -42, 1.6, 1.3,  1.8],
      [ 1.7, -54, 1.6, 1.3,  1.8],
      [-1.7, -76, 1.5, 1.25, 1.6],
      [ 1.7, -86, 1.5, 1.25, 1.6],
      [-1.6, -104, 1.5, 1.25, 1.6],
    ];
    crates.forEach(([x, z, w, h, d]) => this._addBox(w, h, d, x, h / 2, z, this.matSteel, true));

    this._addPickup('ammo', -1.8, -36);
    this._addPickup('medkit', 1.8, -68);
    this._addPickup('ammo', -1.8, -98);

    this._spawnSpeedingVolcanicScenery();
  }

  _buildLocomotive(def) {
    // Fortified Engine Car Arena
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
    // Front armored windshield bulkhead
    this._addBox(def.width + 1, 1.6, 0.8, 0, 0.8, -70, this.matSteel, true);

    // Engine turbines & tactical cover pillars
    [[-2.1, -18], [2.1, -28], [-2.1, -40], [2.1, -48]].forEach(([x, z]) => {
      this._addBox(1.5, 1.45, 2.2, x, 0.725, z, this.matSteel, true);
    });
    // Glowing locomotive furnace core lighting
    [-16, -36, -56].forEach((z) => this._addFireLight(0, 3.4, z, 0xff4c18, 7.5, 20));

    this._addPickup('medkit', -2.3, -32);
    this._addPickup('ammo', 2.3, -34);

    this._spawnSpeedingVolcanicScenery();
  }

  _spawnSpeedingVolcanicScenery() {
    // Rushing basalt cliffs, burning pylons, and lava boulders outside train windows (80 mph sense of speed!)
    const rockMat = this.matRuin;
    for (let i = 0; i < 36; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const w = 3 + Math.random() * 5;
      const h = 5 + Math.random() * 14;
      const d = 4 + Math.random() * 6;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rockMat);
      mesh.position.set(side * (10 + Math.random() * 16), h / 2 - 2, -160 + i * 9);
      this.group.add(mesh);
      this.movingScenery.push(mesh);
    }
  }

  update(dt, time, playerPos) {
    // Keep skybox centered on player
    if (this.skyMesh) this.skyMesh.position.copy(playerPos);

    // Flicker volcanic fires & beacons
    for (const fl of this.flickerLights) {
      fl.light.intensity = fl.base * (0.85 + 0.25 * Math.sin(time * 9.5 + fl.phase) * Math.cos(time * 4.3 + fl.phase));
    }

    // Rotate pickups & pulse beacon
    for (const p of this.pickups) {
      if (!p.collected) {
        p.mesh.rotation.y += dt * 2.2;
        p.mesh.position.y = 0.45 + Math.sin(time * 3.5 + p.z) * 0.08;
      }
    }
    if (this.goalBeacon) {
      this.goalBeacon.rotation.y += dt * 1.4;
      this.goalBeacon.material.opacity = 0.35 + 0.18 * Math.sin(time * 4.5);
    }

    // Rush volcanic exterior scenery past the train at 42 m/s!
    if (this.movingScenery.length > 0) {
      for (const m of this.movingScenery) {
        m.position.z += dt * 42.0;
        if (m.position.z > 40) m.position.z -= 320;
      }
    }

    // Falling glowing volcanic ash & embers
    if (this.emberSystem) {
      const pos = this.emberSystem.geometry.attributes.position.array;
      const speedZ = this.currentDef && this.currentDef.onTrain ? 26.0 : 2.5;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 1] -= dt * 1.6;
        pos[i + 2] += dt * speedZ;
        pos[i] += Math.sin(time + i) * dt * 0.4;
        if (pos[i + 1] < 0) pos[i + 1] = 15;
        if (pos[i + 2] > 20) pos[i + 2] -= 150;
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

  hasLineOfSight(ax, az, bx, bz) {
    // Simple 2D ray-AABB check against cover taller than 1.6m
    const dx = bx - ax;
    const dz = bz - az;
    const steps = 10;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const px = ax + dx * t;
      const pz = az + dz * t;
      for (const c of this.colliders) {
        if (c.maxY > 1.75 && px > c.minX && px < c.maxX && pz > c.minZ && pz < c.maxZ) {
          return false;
        }
      }
    }
    return true;
  }
}
