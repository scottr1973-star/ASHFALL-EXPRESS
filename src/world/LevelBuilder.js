// Ashfall Express v7.0 — Expanded Photorealistic World, Sculpted 3D Vehicles, Furnished Building Interiors,
// Grounded Left-Window Valley, Real Express Train Inside & Out, Billowing Sky Smoke, Perimeter Fence & Fireball Damage
import * as THREE from 'three';

export const STAGE_DEFS = [
  {
    id: 0,
    shortTag: '01 • Ash District',
    tag: 'ACT 1/6 • ASH FALL INDUSTRIAL DISTRICT',
    objective: 'FIGHT THROUGH MULTI-LEVEL DOWNTOWN & FREIGHT PLAZA TO THE RAIL YARD GATE',
    onTrain: false,
    length: 440,
    width: 94,
    spawn: [0, 1.75, 5],
    goalZ: -424,
    goalX: 0,
    vo: {
      file: 'vo_01_eruption_intro.mp3',
      speaker: 'DISPATCH / VANCE',
      text: '"Mount Cinder has breached its northern caldera! Pyroclastic surge inbound—fight through the Ash District and freight plaza to reach the Ashfall Express!"',
    },
    dialogueBeats: [
      { zTrigger: -28,  speaker: 'VANCE (RADIO)', text: '"Check those storefronts—Mercy Clinic and Ironworks Supply have interior stairs to the second floors. Take the high ground if Ironjaw pins you down!"' },
      { zTrigger: -78,  speaker: 'METRO PD DISPATCH (AUTOMATED)', text: '"All Caldera units, evacuation corridors Alpha through Delta are compromised. Armed war-rigs spotted rolling down Ash Avenue."' },
      { zTrigger: -125, file: 'vo_02_boss_hijack.mp3', speaker: 'KRAG — IRONJAW SYNDICATE (PA)', text: '"Attention Caldera! This armored train belongs to Ironjaw now. The gates are sealed—anyone trying to board gets put down in the ash!"' },
      { zTrigger: -178, speaker: 'VANCE (RADIO)', text: '"Krag has snipers perched on the upper balconies and rooftops along Cinder Garage. Watch the second-story parapets!"' },
      { zTrigger: -232, speaker: 'IRONJAW SPOTTER (INTERCEPT)', text: '"He\'s cutting right through the buildings! Pull the Fury war-rigs across the avenue and hold Foundry Depot!"' },
      { zTrigger: -292, speaker: 'VANCE (RADIO)', text: '"Moonskai Labs seismic telemetry just spiked—ashfall is thickening. Push past Union Hardware and breach the outer freight plaza!"' },
      { zTrigger: -356, speaker: 'KRAG — IRONJAW SYNDICATE (PA)', text: '"Still breathing? Good. My boys at the Rail Yard gate are itching to test their heavy rifles."' },
      { zTrigger: -265, speaker: 'CIVILIAN SURVIVOR (DISTANT)', text: '"Over here! The back cliff fence is holding—keep the Ironjaw raiders off the foundry gate!"' },
      { zTrigger: -328, speaker: 'IRONJAW SPOTTER (INTERCEPT)', text: '"He\'s flanking behind the brick warehouses along the cliff! Bring the heavy squad up!"' },
      { zTrigger: -400, speaker: 'VANCE (RADIO)', text: '"There\'s the breached Foundry Yard gate straight ahead! Clear the last checkpoint and push through into the Smelter Yards!"' },
    ],
    enemies: [
      // Avenue & intersection squads
      { type: 'rifle', x: -5.4,  z: -22 },
      { type: 'smg',   x:  5.2,  z: -30 },
      { type: 'rifle', x:  0.8,  z: -48 },
      { type: 'smg',   x: -6.2,  z: -62 },
      { type: 'rifle', x:  5.8,  z: -74 },
      { type: 'heavy', x:  0.0,  z: -92 },
      { type: 'smg',   x: -5.8,  z: -108 },
      { type: 'rifle', x:  5.4,  z: -122 },
      { type: 'rifle', x: -3.2,  z: -144 },
      { type: 'smg',   x:  4.8,  z: -158 },
      { type: 'heavy', x: -1.5,  z: -176 },
      { type: 'rifle', x:  5.2,  z: -194 },
      { type: 'smg',   x: -5.4,  z: -212 },
      { type: 'rifle', x:  2.2,  z: -230 },
      { type: 'heavy', x: -2.4,  z: -248 },
      { type: 'smg',   x:  5.8,  z: -266 },
      { type: 'rifle', x: -5.0,  z: -284 },
      { type: 'smg',   x:  3.6,  z: -304 },
      { type: 'heavy', x:  0.0,  z: -324 },
      { type: 'rifle', x: -4.8,  z: -344 },
      { type: 'smg',   x:  4.8,  z: -362 },
      { type: 'heavy', x: -2.2,  z: -384 },
      { type: 'rifle', x:  4.5,  z: -402 },
      { type: 'heavy', x:  0.0,  z: -414 },
      // Alley & ground-floor flankers
      { type: 'smg',   x: -33.0, z: -42 },
      { type: 'rifle', x:  33.0, z: -64 },
      { type: 'smg',   x: -33.0, z: -116 },
      { type: 'rifle', x:  33.0, z: -148 },
      { type: 'heavy', x: -33.5, z: -206 },
      { type: 'smg',   x:  33.0, z: -252 },
      { type: 'rifle', x: -33.0, z: -312 },
      { type: 'heavy', x:  33.0, z: -358 },
      // Multi-level 2nd-floor balcony & rooftop defenders (y = 3.9 and y = 7.6!)
      { type: 'rifle', x: -13.0, y: 3.9, z: -22 },
      { type: 'smg',   x:  13.0, y: 3.9, z: -74 },
      { type: 'rifle', x: -13.0, y: 7.6, z: -74 },
      { type: 'rifle', x:  13.0, y: 3.9, z: -126 },
      { type: 'rifle', x: -13.0, y: 3.9, z: -178 },
      { type: 'heavy', x:  13.0, y: 7.6, z: -178 },
      { type: 'rifle', x: -13.0, y: 3.9, z: -230 },
      { type: 'smg',   x:  13.0, y: 3.9, z: -282 },
      { type: 'rifle', x: -13.0, y: 7.6, z: -282 },
      { type: 'heavy', x:  13.0, y: 3.9, z: -334 },
      { type: 'rifle', x: -13.0, y: 3.9, z: -334 },
      { type: 'rifle', x:  13.0, y: 7.6, z: -334 },
    ],
  },
  {
    id: 1,
    shortTag: '02 • Foundry Yards',
    tag: 'ACT 2/6 • SMELTER & FOUNDRY YARDS',
    objective: 'FIGHT THROUGH THE BRICK FOUNDRY, STEAM CHIMNEYS & CLIFFSIDE FREIGHT LANES TO THE RAIL YARD',
    onTrain: false,
    length: 420,
    width: 96,
    spawn: [0, 1.75, 5],
    goalZ: -404,
    goalX: 0,
    vo: {
      file: 'vo_02_boss_hijack.mp3',
      speaker: 'VANCE (RADIO)',
      text: '"You\'re in the Old Smelter & Foundry District now. Ironjaw locked down the rail switches—fight past the brick smelters, watch the cliff-edge fence, and breach the Caldera Rail Yard!"',
    },
    dialogueBeats: [
      { zTrigger: -45,  speaker: 'VANCE (RADIO)', text: '"Volcanic fog is rolling thick off the basalt cliff! Keep your eyes peeled around those brick smelter walls."' },
      { zTrigger: -105, speaker: 'IRONJAW FOUNDRY CAPTAIN', text: '"Lock the furnace gates! Don\'t let him cross the coal yard!"' },
      { zTrigger: -175, speaker: 'VANCE (RADIO)', text: '"Hear that steam venting? You\'re halfway through the foundry—use the wet alleyways and upper catwalks to flank their heavies."' },
      { zTrigger: -255, speaker: 'SURVIVOR (RADIO)', text: '"We can hear the locomotive horn from the yard! Hurry, the cliffside road is starting to crack!"' },
      { zTrigger: -335, speaker: 'IRONJAW HEAVY (INTERCEPT)', text: '"Hold the switch house! Tear him apart before he sees the water tower!"' },
      { zTrigger: -385, speaker: 'VANCE (RADIO)', text: '"Caldera Rail Yard gate dead ahead! Sprint through—the Ashfall Express is waiting!"' },
    ],
    enemies: [
      { type: 'rifle', x: -7.5,  z: -32 },  { type: 'smg',   x:  8.2,  z: -40 },
      { type: 'smg',   x:  0.0,  z: -62 },  { type: 'rifle', x: -12.0, z: -78 },
      { type: 'heavy', x:  9.5,  z: -98 },  { type: 'rifle', x: -6.0,  z: -116 },
      { type: 'smg',   x:  7.8,  z: -136 }, { type: 'rifle', x: -11.5, z: -158 },
      { type: 'heavy', x:  0.0,  z: -182 }, { type: 'smg',   x: -8.5,  z: -206 },
      { type: 'rifle', x:  10.5, z: -224 }, { type: 'rifle', x: -4.2,  z: -248 },
      { type: 'heavy', x:  8.8,  z: -272 }, { type: 'smg',   x: -9.6,  z: -296 },
      { type: 'rifle', x:  5.4,  z: -318 }, { type: 'heavy', x: -6.5,  z: -344 },
      { type: 'smg',   x:  9.2,  z: -366 }, { type: 'heavy', x:  0.0,  z: -388 },
    ],
    pickups: [
      { type: 'ammo',    x: -6.0, y: 0, z: -50 },
      { type: 'medkit',  x:  6.5, y: 0, z: -110 },
      { type: 'grenade', x: -5.5, y: 0, z: -168 },
      { type: 'medkit',  x: -7.0, y: 0, z: -280 },
      { type: 'ammo',    x:  6.0, y: 0, z: -348 },
    ],
  },
  {
    id: 2,
    shortTag: '03 • Rail Yard',
    tag: 'ACT 3/6 • CALDERA FREIGHT & RAIL YARD',
    objective: 'FIGHT THROUGH THE RAIL YARD & ENTER THE OPEN TRAIN DOORWAY',
    onTrain: false,
    length: 310,
    width: 40,
    spawn: [0, 1.75, 5],
    goalZ: -286,
    goalX: 8.6,
    vo: {
      file: 'vo_03_railyard_breach.mp3',
      speaker: 'VANCE',
      text: '"There it is—the Ashfall Express! They\'re spooling up the engine. Fight down the freight yard and sprint up the boarding ramp through the open train door!"',
    },
    dialogueBeats: [
      { zTrigger: -48,  speaker: 'VANCE (RADIO)', text: '"See that elevated steel catwalk on the left? Use the ramp to flank their gunners from above—they\'ve got heavy cover on the ground."' },
      { zTrigger: -108, file: 'vo_bark_04_raider_f1_breach.mp3', speaker: 'IRONJAW PLATFORM COMMAND', text: '"He\'s pushing past the fuel tanks! Lock down the boarding ramp and keep him off the train!"' },
      { zTrigger: -168, speaker: 'TRAIN CONDUCTOR (PA OVERRIDE)', text: '"Warning: turbine pressure at ninety percent. Automated airbrakes releasing in three minutes—clear the boarding track!"' },
      { zTrigger: -226, speaker: 'VANCE (RADIO)', text: '"The rear armored car\'s side door is still jammed open! Push past the last Fury war-rig and get up those steel boarding steps!"' },
      { zTrigger: -268, speaker: 'IRONJAW GUARD (INTERCEPT)', text: '"He\'s right at the boarding door! Close the hatch—don\'t let him inside the express!"' },
    ],
    enemies: [
      { type: 'smg',   x: -6.4, z: -20 },
      { type: 'rifle', x:  4.2, z: -30 },
      { type: 'rifle', x: -3.5, z: -48 },
      { type: 'heavy', x:  3.8, z: -64 },
      { type: 'smg',   x: -6.2, z: -82 },
      { type: 'rifle', x:  3.2, z: -98 },
      { type: 'smg',   x: -2.4, z: -116 },
      { type: 'rifle', x:  4.0, z: -132 },
      { type: 'heavy', x: -4.2, z: -150 },
      { type: 'smg',   x:  3.6, z: -168 },
      { type: 'rifle', x: -5.4, z: -186 },
      { type: 'heavy', x:  2.4, z: -204 },
      { type: 'smg',   x: -4.8, z: -222 },
      { type: 'rifle', x:  3.8, z: -240 },
      { type: 'heavy', x: -2.2, z: -258 },
      { type: 'rifle', x:  2.8, z: -272 },
      { type: 'heavy', x:  4.4, z: -282 },
      // Elevated Rail Yard Catwalk defenders (y = 3.8)
      { type: 'rifle', x: -9.5, y: 3.8, z: -86 },
      { type: 'smg',   x: -9.5, y: 3.8, z: -124 },
      { type: 'heavy', x: -9.5, y: 3.8, z: -162 },
      { type: 'rifle', x: -9.5, y: 3.8, z: -200 },
      { type: 'smg',   x: -9.5, y: 3.8, z: -224 },
    ],
  },
  {
    id: 3,
    shortTag: '04 • Express Cars & Roof',
    tag: 'ACT 4/6 • ARMORED EXPRESS CARS & EXTERIOR ROOF',
    objective: 'CLIMB ONTO THE TRAIN ROOF AROUND THE WRECKAGE & REACH THE LOCOMOTIVE',
    onTrain: true,
    length: 206,
    width: 6.8,
    spawn: [0, 1.75, 4],
    goalZ: -196,
    goalX: 0,
    vo: {
      file: 'vo_04_boarded_train.mp3',
      speaker: 'KRAG — IRONJAW SYNDICATE (TRAIN PA)',
      text: '"We\'ve got an intruder on the rear car! Lock every bulkhead, gun him down, and keep him away from my locomotive!"',
    },
    dialogueBeats: [
      { zTrigger: -36,  speaker: 'VANCE (RADIO)', text: '"Heads up—Car 2 just took a volcanic boulder hit! The middle aisle is completely blocked with burning wreckage. Take the yellow ladder ramp up through the roof hatch!"' },
      { zTrigger: -52,  minY: 3.6, speaker: 'VANCE (RADIO)', text: '"You\'re on top of the moving train! Watch your footing in the ash wind—Ironjaw has rooftop gunners dug in behind the HVAC units!"' },
      { zTrigger: -86,  minY: 3.6, speaker: 'IRONJAW ROOFTOP GUARD (INTERCEPT)', text: '"He\'s on the roof! Light him up before he reaches the forward hatch!"' },
      { zTrigger: -118, speaker: 'VANCE (RADIO)', text: '"Forward roof hatch right ahead—drop back inside Car 4 and keep pushing toward the engine!"' },
      { zTrigger: -158, speaker: 'KRAG — IRONJAW SYNDICATE (TRAIN PA)', text: '"You climbed over the wreckage in a volcanic storm? Fine. Meet my armory squad in Car 5!"' },
      { zTrigger: -184, speaker: 'VANCE (RADIO)', text: '"That\'s the locomotive bulkhead door right in front of you! Reload and breach the engine cab!"' },
    ],
    enemies: [
      // Car 1 (Passenger Coach, y = 0)
      { type: 'smg',   x: -1.5, y: 0, z: -14 },
      { type: 'rifle', x:  1.6, y: 0, z: -26 },
      // Car 2 entry before wreckage (y = 0)
      { type: 'smg',   x: -1.4, y: 0, z: -40 },
      // Exterior Train Roof Combat over Cars 2 & 3 (y = 4.48!)
      { type: 'rifle', x: -1.5, y: 4.48, z: -60 },
      { type: 'smg',   x:  1.6, y: 4.48, z: -72 },
      { type: 'heavy', x:  0.0, y: 4.48, z: -86 },
      { type: 'rifle', x: -1.6, y: 4.48, z: -98 },
      { type: 'smg',   x:  1.5, y: 4.48, z: -108 },
      // Car 4 (Security Coach after roof drop-in, y = 0)
      { type: 'rifle', x: -1.5, y: 0, z: -136 },
      { type: 'smg',   x:  1.6, y: 0, z: -148 },
      { type: 'heavy', x:  0.0, y: 0, z: -158 },
      // Car 5 (Munitions & Armory Car, y = 0)
      { type: 'smg',   x: -1.6, y: 0, z: -174 },
      { type: 'rifle', x:  1.6, y: 0, z: -182 },
      { type: 'heavy', x:  0.0, y: 0, z: -190 },
    ],
  },
  {
    id: 4,
    shortTag: '05 • Canyon Trestle Run',
    tag: 'ACT 5/6 • CANYON TRESTLE FREIGHT & ROOF ASSAULT',
    objective: 'FIGHT THROUGH THE FORWARD ARMORED FREIGHT CARS & CANYON ROOFTOP TO REACH THE LOCOMOTIVE',
    onTrain: true,
    length: 206,
    width: 6.8,
    spawn: [0, 1.75, 4],
    goalZ: -196,
    goalX: 0,
    vo: {
      file: 'vo_04_boarded_train.mp3',
      speaker: 'VANCE (RADIO)',
      text: '"We\'re crossing the Caldera Canyon Trestle at full throttle! Fight through the forward armored freight cars and rooftops—Krag\'s locomotive is dead ahead!"',
    },
    dialogueBeats: [
      { zTrigger: -28,  speaker: 'KRAG (TRAIN PA)', text: '"Cut the couplings! Blow the forward cars off the trestle if you have to—stop him!"' },
      { zTrigger: -52,  minY: 3.6, speaker: 'VANCE (RADIO)', text: '"Volcanic ash is blinding up here on the trestle roof! Stay behind the steel vents and pick off their snipers!"' },
      { zTrigger: -102, speaker: 'IRONJAW ELITE (INTERCEPT)', text: '"He\'s breached the munitions car! Hold the forward bulkhead!"' },
      { zTrigger: -164, speaker: 'VANCE (RADIO)', text: '"That\'s the locomotive airlock right ahead! Reload everything—Krag is waiting inside!"' },
    ],
    enemies: [
      { type: 'rifle', x: -1.6, y: 0,   z: -16 },
      { type: 'smg',   x:  1.6, y: 0,   z: -28 },
      { type: 'heavy', x:  0.0, y: 0,   z: -42 },
      { type: 'smg',   x: -1.4, y: 4.48, z: -64 },
      { type: 'heavy', x:  1.2, y: 4.48, z: -84 },
      { type: 'rifle', x: -1.2, y: 4.48, z: -104 },
      { type: 'heavy', x:  0.0, y: 0,    z: -132 },
      { type: 'smg',   x: -1.6, y: 0,    z: -152 },
      { type: 'heavy', x:  1.4, y: 0,    z: -172 },
      { type: 'smg',   x:  0.0, y: 0,    z: -186 },
    ],
    pickups: [
      { type: 'ammo',    x: -1.5, y: 0,    z: -22 },
      { type: 'medkit',  x:  0.0, y: 4.48, z: -74 },
      { type: 'grenade', x:  1.5, y: 0,   z: -142 },
      { type: 'medkit',  x: -1.5, y: 0,   z: -178 },
    ],
  },
  {
    id: 5,
    shortTag: '06 • Locomotive',
    tag: 'ACT 6/6 • THE LOCOMOTIVE & OVERDRIVE CAB',
    objective: 'BYPASS THE BURNING TURBINE, DEFEAT KRAG & ENGAGE OVERDRIVE',
    onTrain: true,
    length: 108,
    width: 7.4,
    spawn: [0, 1.75, 4],
    goalZ: -95,
    goalX: 0,
    vo: {
      file: 'vo_05_locomotive_boss.mp3',
      speaker: 'KRAG — IRONJAW LEADER',
      text: '"You fought through my men to reach the engine. Impressive. Too bad this train only leaves the valley with Ironjaw at the controls. Kill him!"',
    },
    dialogueBeats: [
      { zTrigger: -16, speaker: 'VANCE (RADIO)', text: '"The main turbine aisle is blown out—take the yellow steel ramp onto the upper engine roof to bypass the fire and flank Krag!"' },
      { zTrigger: -34, minY: 3.6, speaker: 'VANCE (RADIO)', text: '"Great vantage point up here! Clear the catwalk guards and drop into the control cab arena!"' },
      { zTrigger: -56, speaker: 'KRAG — IRONJAW LEADER', text: '"Come on then! Let\'s see if you can take this locomotive out of my cold dead hands!"' },
    ],
    enemies: [
      { type: 'smg',   x: -1.8, y: 0,    z: -14 },
      // Upper turbine roof bypass (y = 4.48)
      { type: 'rifle', x: -1.5, y: 4.48, z: -30 },
      { type: 'smg',   x:  1.6, y: 4.48, z: -40 },
      // Boss Arena (y = 0)
      { type: 'heavy', x: -2.0, y: 0,    z: -62 },
      { type: 'rifle', x:  2.0, y: 0,    z: -66 },
      { type: 'smg',   x: -2.1, y: 0,    z: -76 },
      { type: 'rifle', x:  2.1, y: 0,    z: -78 },
      { type: 'boss',  x:  0.0, y: 0,    z: -84 },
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
    this.losBlockers = [];
    this.walkSurfaces = [];
    this.ladders = [];
    this.climbFences = [];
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
    g.fillStyle = '#9cf5ff';
    g.font = 'bold 12px monospace';
    g.fillText('MOONSKAI LABS MK-IV', 350, 146);
    g.fillStyle = '#38ff9c';
    g.fillText('OVERDRIVE RDY', 354, 142);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this._locoConsoleTex = tex;
    return tex;
  }

  // v10.0 PRO-POLISH WEATHERED PBR CANVAS MATERIAL GENERATORS (ZERO FLAT UNTEXTURED PRIMITIVES!)
  _makeHazardChevronMat() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#d99e16'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#18181a';
    for (let i = -256; i < 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 32, 0); g.lineTo(i - 224, 256); g.lineTo(i - 256, 256); g.closePath(); g.fill();
    }
    // Scuffs & industrial grime
    for (let i = 0; i < 220; i++) {
      const rx = (i * 53) % 256, ry = (i * 97) % 256;
      g.fillStyle = i % 2 === 0 ? 'rgba(42,34,28,0.22)' : 'rgba(255,235,170,0.16)';
      g.fillRect(rx, ry, 4 + (i % 9), 2 + (i % 5));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.025, roughness: 0.52, metalness: 0.28 });
  }

  _makeWeatheredConcreteMat() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#686058'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2800; i++) {
      const x = (i * 73) % 512, y = (i * 131) % 512, sz = 1 + (i % 4);
      const v = 76 + (i % 44);
      g.fillStyle = `rgba(${v},${v - 5},${v - 9},0.28)`;
      g.fillRect(x, y, sz, sz);
    }
    // Formwork panel seams & tie-rod holes
    g.strokeStyle = 'rgba(28,24,20,0.34)'; g.lineWidth = 2;
    for (let p = 128; p < 512; p += 128) {
      g.beginPath(); g.moveTo(0, p); g.lineTo(512, p); g.stroke();
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 512); g.stroke();
    }
    // Subtle rain staining streaks
    for (let s = 0; s < 24; s++) {
      const sx = (s * 43 + 17) % 512;
      const sg = g.createLinearGradient(sx, 0, sx, 220 + (s % 5) * 45);
      sg.addColorStop(0, 'rgba(32,26,22,0.22)'); sg.addColorStop(1, 'rgba(32,26,22,0)');
      g.fillStyle = sg; g.fillRect(sx, 0, 6 + (s % 8), 260);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 2);
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.045, roughness: 0.86, metalness: 0.06 });
  }

  _makeTileFloorMat() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#47403b'; g.fillRect(0, 0, 512, 512);
    for (let ty = 0; ty < 4; ty++) {
      for (let tx = 0; tx < 4; tx++) {
        const shade = 64 + ((tx * 11 + ty * 17) % 16);
        g.fillStyle = `rgb(${shade + 4},${shade},${shade - 4})`;
        g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
      }
    }
    for (let i = 0; i < 1600; i++) {
      g.fillStyle = i % 2 ? 'rgba(20,17,15,0.22)' : 'rgba(130,118,106,0.14)';
      g.fillRect((i * 89) % 512, (i * 53) % 512, 2 + (i % 4), 2 + (i % 3));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 4);
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.035, roughness: 0.76, metalness: 0.12 });
  }

  _makeBrushedSteelMat(baseHex, darkHex, roughness = 0.34, metalness = 0.84, bumpScale = 0.04) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = baseHex; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      g.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.07)';
      g.fillRect(0, y, 256, 1);
    }
    g.strokeStyle = darkHex; g.lineWidth = 2; g.strokeRect(4, 4, 248, 248);
    // Corner rivets & edge wear
    g.fillStyle = 'rgba(255,255,255,0.22)';
    for (const [rx, ry] of [[14,14],[242,14],[14,242],[242,242],[128,14],[128,242]]) {
      g.beginPath(); g.arc(rx, ry, 3.2, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 140; i++) {
      g.fillStyle = i % 3 === 0 ? 'rgba(130,68,32,0.16)' : 'rgba(0,0,0,0.12)';
      g.fillRect((i * 47) % 256, (i * 83) % 256, 4 + (i % 10), 2 + (i % 4));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale, roughness, metalness });
  }

  _makeDumpsterMat() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#2b4736'; g.fillRect(0, 0, 512, 256);
    // Corrugated vertical stiffening ribs
    for (let x = 24; x < 512; x += 48) {
      g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x, 0, 10, 256);
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(x + 10, 0, 6, 256);
    }
    // Bottom rust & splash grime gradient
    const rg = g.createLinearGradient(0, 155, 0, 256);
    rg.addColorStop(0, 'rgba(92,46,24,0)'); rg.addColorStop(1, 'rgba(84,40,20,0.72)');
    g.fillStyle = rg; g.fillRect(0, 155, 512, 101);
    // Scratches & chipped paint
    for (let i = 0; i < 240; i++) {
      g.fillStyle = i % 3 === 0 ? 'rgba(138,76,38,0.34)' : 'rgba(22,28,24,0.26)';
      g.fillRect((i * 67) % 512, (i * 41) % 256, 4 + (i % 14), 2 + (i % 5));
    }
    // Stenciled industrial sanitation warning
    g.fillStyle = 'rgba(232,226,204,0.78)';
    g.font = 'bold 24px monospace'; g.textAlign = 'center';
    g.fillText('ASHFALL SANITATION', 256, 86);
    g.font = 'bold 16px monospace';
    g.fillText('CAUTION • DO NOT BLOCK', 256, 114);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.045, roughness: 0.62, metalness: 0.48 });
  }

  _makeFuelDrumMat(baseHex = '#b82314', label = 'FLAMMABLE') {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = baseHex; g.fillRect(0, 0, 512, 256);
    // Center band + oil drips + weathered rust
    g.fillStyle = 'rgba(20,18,16,0.24)'; g.fillRect(0, 0, 512, 26); g.fillRect(0, 230, 512, 26);
    g.fillStyle = 'rgba(245,236,216,0.88)'; g.fillRect(0, 96, 512, 62);
    g.fillStyle = '#181412'; g.font = '900 32px sans-serif'; g.textAlign = 'center';
    g.fillText(label, 128, 138); g.fillText(label, 384, 138);
    // Oil streaks & rust chips
    for (let i = 0; i < 220; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(54,32,20,0.34)' : 'rgba(20,18,16,0.24)';
      g.fillRect((i * 71) % 512, (i * 37) % 256, 3 + (i % 9), 4 + (i % 14));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.035, roughness: 0.46, metalness: 0.56 });
  }

  _makeBurlapMat() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#8b7a5c'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 4) {
      g.fillStyle = i % 8 === 0 ? 'rgba(55,44,30,0.26)' : 'rgba(180,164,132,0.18)';
      g.fillRect(0, i, 256, 2); g.fillRect(i, 0, 2, 256);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 2);
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.05, roughness: 0.94, metalness: 0.02 });
  }

  _makeLeatherMat() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#5c2820'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(28,12,8,0.45)'; g.lineWidth = 3;
    for (let p = 64; p < 256; p += 64) {
      g.beginPath(); g.moveTo(0, p); g.lineTo(256, p); g.stroke();
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.stroke();
    }
    for (let i = 0; i < 300; i++) {
      g.fillStyle = i % 2 ? 'rgba(120,64,52,0.14)' : 'rgba(22,10,8,0.18)';
      g.fillRect((i * 59) % 256, (i * 43) % 256, 4 + (i % 6), 3 + (i % 5));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.035, roughness: 0.72, metalness: 0.06 });
  }

  _initMaterials() {
    // v9.0 Wet glossy volcanic asphalt + crisp specular metallic sheen + real Moonskai PBR industrial textures
    this.matAsphalt = this._makePBR('./assets/textures/tex_volcanic_asphalt.jpg', './assets/textures/tex_volcanic_asphalt_nrm.jpg', 10, 62, 0.32, 0.24);
    this.matWetPuddle = new THREE.MeshPhysicalMaterial({
      color: 0x1d232b, roughness: 0.07, metalness: 0.62, clearcoat: 1.0, clearcoatRoughness: 0.05,
      transparent: true, opacity: 0.74, polygonOffset: true, polygonOffsetFactor: -1,
    });
    this.matRuin = this._makePBR('./assets/textures/tex_concrete_ruin.jpg', './assets/textures/tex_concrete_ruin_nrm.jpg', 4, 2, 0.78, 0.10);
    this.matJerseyBarrier = this._makePBR('./assets/textures/tex_jersey_barrier.jpg', './assets/textures/tex_jersey_barrier_nrm.jpg', 1, 1, 0.72, 0.12);
    this.matJerseyBarrier.map.wrapS = THREE.RepeatWrapping;
    this.matJerseyBarrier.map.wrapT = THREE.ClampToEdgeWrapping;
    this.matBrick = this._makePBR('./assets/textures/tex_industrial_brick.jpg', './assets/textures/tex_industrial_brick_nrm.jpg', 3, 2, 0.76, 0.08);
    this.matWarehouseFacade = this._makePBR('./assets/textures/tex_warehouse_facade.jpg', './assets/textures/tex_warehouse_facade_nrm.jpg', 2, 1, 0.72, 0.14);
    this.matShippingContainer = this._makePBR('./assets/textures/tex_shipping_container.jpg', './assets/textures/tex_shipping_container_nrm.jpg', 1, 1, 0.44, 0.62);
    this.matSandbag = this._makeBurlapMat();
    this.matDumpster = this._makeDumpsterMat();
    this.matCorrugated = this._makePBR('./assets/textures/tex_corrugated_metal.jpg', './assets/textures/tex_corrugated_metal_nrm.jpg', 3, 2, 0.34, 0.68);
    this.matRustyRiveted = this._makePBR('./assets/textures/tex_rusty_riveted.jpg', './assets/textures/tex_rusty_riveted_nrm.jpg', 2, 2, 0.32, 0.84);
    this.matOldWood = this._makePBR('./assets/textures/tex_old_wood_boards.jpg', './assets/textures/tex_old_wood_boards_nrm.jpg', 2, 2, 0.82, 0.06);
    this.matTimber = this._makePBR('./assets/textures/tex_trestle_timber.jpg', './assets/textures/tex_trestle_timber_nrm.jpg', 1, 3, 0.84, 0.05);
    this.matRailBallast = this._makePBR('./assets/textures/tex_rail_ballast.jpg', './assets/textures/tex_rail_ballast_nrm.jpg', 2, 48, 0.90, 0.04);
    this.matSteelGrating = this._makePBR('./assets/textures/tex_steel_grating.jpg', './assets/textures/tex_steel_grating_nrm.jpg', 2, 16, 0.28, 0.88);
    this.matBasaltCliff = this._makePBR('./assets/textures/tex_basalt_cliff.jpg', './assets/textures/tex_basalt_cliff_nrm.jpg', 12, 3, 0.88, 0.12);
    this.matSteel = this._makePBR('./assets/textures/tex_armored_steel.jpg', './assets/textures/tex_armored_steel_nrm.jpg', 2, 2, 0.28, 0.86);
    this.matInterior = this._makePBR('./assets/textures/tex_train_interior.jpg', './assets/textures/tex_train_interior_nrm.jpg', 14, 1, 0.38, 0.74);
    this.matFloor = this._makePBR('./assets/textures/tex_train_floor.jpg', './assets/textures/tex_train_floor_nrm.jpg', 2, 30, 0.36, 0.78);
    this.matDarkSteel = this._makeBrushedSteelMat('#20242c', '#12151a', 0.34, 0.84, 0.05);
    this.matGalvSteel = this._makeBrushedSteelMat('#8a949e', '#656e78', 0.28, 0.88, 0.04);
    this.matDiamondPlate = this._makePBR('./assets/textures/tex_diamond_plate_albedo.jpg', './assets/textures/tex_diamond_plate_normal.jpg', 2, 1, 0.34, 0.78);
    if (this.matDiamondPlate.normalScale) this.matDiamondPlate.normalScale.set(1.35, 1.35);
    this.industrialFenceTex = this.loader.load('./assets/textures/tex_industrial_fence.png');
    this.industrialFenceTex.colorSpace = THREE.SRGBColorSpace;
    this.industrialFenceTex.wrapS = THREE.RepeatWrapping;
    this.industrialFenceTex.wrapT = THREE.ClampToEdgeWrapping;
    this.matIndustrialFence = new THREE.MeshStandardMaterial({
      map: this.industrialFenceTex, transparent: true, alphaTest: 0.16, side: THREE.DoubleSide, roughness: 0.34, metalness: 0.82,
    });
    this._propTexCache = {};
    this.matConcreteLight = this._makeWeatheredConcreteMat();
    this.matInteriorFloor = this._makeTileFloorMat();
    this.matTire = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.88, metalness: 0.08 });
    this.matRim = new THREE.MeshStandardMaterial({ color: 0xc2cad2, roughness: 0.22, metalness: 0.90 });
    this.matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x325068, roughness: 0.08, metalness: 0.15, clearcoat: 1.0, transparent: true, opacity: 0.42,
    });
    this.matWinWarm = new THREE.MeshStandardMaterial({ color: 0xffa44a, emissive: 0xff6e18, emissiveIntensity: 0.9, roughness: 0.3 });
    this.matWinDark = new THREE.MeshStandardMaterial({ color: 0x181312, roughness: 0.35, metalness: 0.5 });
    this.matBarrelRed = this._makeFuelDrumMat('#b82314', 'FLAMMABLE');
    this.matHazardStripe = this._makeHazardChevronMat();
    this.matCharred = new THREE.MeshStandardMaterial({ color: 0x171413, roughness: 0.94, metalness: 0.22 });
    this.matBeacon = new THREE.MeshBasicMaterial({ color: 0x38ff9c, transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    const woodCrateTex = this._makeWoodCrateTex();
    this.matWoodCrate = new THREE.MeshStandardMaterial({ map: woodCrateTex, bumpMap: woodCrateTex, bumpScale: 0.04, roughness: 0.84, metalness: 0.04 });
    const cardTex = this._makeCardboardTex();
    this.matCardboard = new THREE.MeshStandardMaterial({ map: cardTex, bumpMap: cardTex, bumpScale: 0.025, roughness: 0.90, metalness: 0.02 });
    this.matSeatCushion = this._makeLeatherMat();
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
    skyTex.wrapS = THREE.RepeatWrapping;
    skyTex.wrapT = THREE.ClampToEdgeWrapping;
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
    // v9.5: 4-card crossed star canopy (45 deg) so photorealistic pines/oaks look full from every FPS angle!
    for (let k = 0; k < 4; k++) {
      const pk = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      pk.position.y = h * 0.47;
      pk.rotation.y = (k * Math.PI) / 4;
      grp.add(pk);
    }
    grp.position.set(x, baseY, z);
    grp.rotation.y = (x * 0.3 + z * 0.2) % 6.28;
    this.group.add(grp);
    return grp;
  }

  _addUnderstoryBrush(texName, x, z, h = 1.6, baseY = 0) {
    if (!this._treeMats) this._treeMats = {};
    if (!this._treeMats[texName]) {
      const tx = this.loader.load(`./assets/textures/${texName}`);
      tx.colorSpace = THREE.SRGBColorSpace;
      this._treeMats[texName] = new THREE.MeshStandardMaterial({
        map: tx,
        color: 0xc2b4a4,
        transparent: true,
        alphaTest: 0.28,
        side: THREE.DoubleSide,
        roughness: 0.92,
      });
    }
    const mat = this._treeMats[texName];
    const grp = new THREE.Group();
    const w = h * 1.25;
    for (let k = 0; k < 3; k++) {
      const pk = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      pk.position.y = h * 0.42;
      pk.rotation.y = (k * Math.PI) / 3;
      grp.add(pk);
    }
    grp.position.set(x, baseY, z);
    grp.rotation.y = (x * 0.7 + z * 0.4) % 6.28;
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

  // --- v10.0 PRO-POLISH 3D FRAMED & SKINNED BUILDING / STREET PROPS ---
  _addWoodenCrate(x, y, z, w = 1.1, h = 1.0, d = 1.1, rotY = 0, collide = true, isCover = false) {
    const grp = new THREE.Group();
    // Recessed plank core + raised 3D timber corner/edge framing battens + metal corner straps
    const core = new THREE.Mesh(new THREE.BoxGeometry(w - 0.07, h - 0.06, d - 0.07), this.matWoodCrate);
    core.position.y = h * 0.5;
    grp.add(core);
    const frameMat = this.matTimber || this.matWoodCrate;
    const bt = 0.075;
    // 4 vertical corner posts
    const postGeo = new THREE.BoxGeometry(bt, h, bt);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(postGeo, frameMat);
        post.position.set(sx * (w * 0.5 - bt * 0.45), h * 0.5, sz * (d * 0.5 - bt * 0.45));
        grp.add(post);
      }
    }
    // Top & bottom perimeter rails along X and Z
    const railXGeo = new THREE.BoxGeometry(w, bt, bt);
    const railZGeo = new THREE.BoxGeometry(bt, bt, d);
    for (const sy of [bt * 0.5, h - bt * 0.5]) {
      for (const sz of [-1, 1]) {
        const rx = new THREE.Mesh(railXGeo, frameMat);
        rx.position.set(0, sy, sz * (d * 0.5 - bt * 0.45));
        grp.add(rx);
      }
      for (const sx of [-1, 1]) {
        const rz = new THREE.Mesh(railZGeo, frameMat);
        rz.position.set(sx * (w * 0.5 - bt * 0.45), sy, 0);
        grp.add(rz);
      }
    }
    // Diagonal wooden cross-braces on front & back faces + steel corner brackets
    const diagLen = Math.hypot(w - 0.16, h - 0.16);
    const diagAng = Math.atan2(h - 0.16, w - 0.16);
    const diagGeo = new THREE.BoxGeometry(diagLen, 0.065, 0.04);
    for (const sz of [-1, 1]) {
      const brace = new THREE.Mesh(diagGeo, frameMat);
      brace.position.set(0, h * 0.5, sz * (d * 0.5 - 0.02));
      brace.rotation.z = sz > 0 ? diagAng : -diagAng;
      grp.add(brace);
    }
    grp.position.set(x, y, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    if (collide) {
      const r = Math.max(w, d) * 0.52;
      this.colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, maxY: y + h });
    }
    if (isCover) this.coverNodes.push({ x, z: z - d / 2 - 0.85, occupied: false });
    return grp;
  }

  _addCardboardBox(x, y, z, w = 0.68, h = 0.55, d = 0.62, rotY = 0) {
    const grp = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.matCardboard);
    box.position.y = h * 0.5;
    // Packing tape strip across top seam + shipping label
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0xb68e58, roughness: 0.32, metalness: 0.08 });
    const tape = new THREE.Mesh(new THREE.BoxGeometry(w + 0.008, 0.012, 0.085), tapeMat);
    tape.position.set(0, h + 0.004, 0);
    const labelMat = new THREE.MeshStandardMaterial({ color: 0xe6e0d2, roughness: 0.78 });
    const label = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, h * 0.28, 0.008), labelMat);
    label.position.set(w * 0.16, h * 0.64, d * 0.5 + 0.003);
    grp.add(box, tape, label);
    grp.position.set(x, y, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    return grp;
  }

  _addPropBarrel(x, z, colorHex = 0x2c4b6e, collide = true) {
    const grp = new THREE.Group();
    if (!this._propDrumMats) this._propDrumMats = {};
    const key = String(colorHex);
    if (!this._propDrumMats[key]) {
      const hexStr = '#' + new THREE.Color(colorHex).getHexString();
      this._propDrumMats[key] = this._makeFuelDrumMat(hexStr, colorHex === 0x4b5c3b ? 'LUBRICANT' : 'INDUSTRIAL');
    }
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.12, 20), this._propDrumMats[key]);
    body.position.y = 0.56;
    const rib1 = new THREE.Mesh(new THREE.TorusGeometry(0.388, 0.026, 8, 20), this.matDarkSteel);
    rib1.rotation.x = Math.PI / 2; rib1.position.y = 0.84;
    const rib2 = rib1.clone(); rib2.position.y = 0.30;
    const rimT = rib1.clone(); rimT.position.y = 1.11;
    const rimB = rib1.clone(); rimB.position.y = 0.03;
    const bung = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 10), this.matGalvSteel);
    bung.position.set(0.14, 1.14, 0.06);
    const bung2 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.045, 8), this.matGalvSteel);
    bung2.position.set(-0.15, 1.14, -0.08);
    grp.add(body, rib1, rib2, rimT, rimB, bung, bung2);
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

    // v9.0 REAL photorealistic rusted chain-link & barbed-wire fence asset
    const meshMat = this.matIndustrialFence.clone();
    meshMat.map = this.industrialFenceTex.clone();
    meshMat.map.wrapS = THREE.RepeatWrapping;
    meshMat.map.wrapT = THREE.ClampToEdgeWrapping;
    meshMat.map.repeat.set(Math.max(2, Math.round(len / 4.2)), 1);
    meshMat.map.needsUpdate = true;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, height - 0.25), meshMat);
    panel.rotation.y = Math.PI / 2;
    panel.position.y = 0.38 + (height - 0.25) / 2;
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

    const hw = Math.abs(dx) * 0.5 + 0.32;
    const hd = Math.abs(dz) * 0.5 + 0.32;
    // v10.0: Mark fence colliders so reaching the top rail cleanly clears collision for vaulting/jumping to the OTHER side!
    this.colliders.push({ minX: mx - hw, maxX: mx + hw, minZ: mz - hd, maxZ: mz + hd, maxY: height + 0.08, isFence: true });
    this.climbFences.push({
      minX: mx - hw, maxX: mx + hw, minZ: mz - hd, maxZ: mz + hd,
      cx: mx, cz: mz,
      topY: height + 0.25,
      crossAxis: Math.abs(dx) >= Math.abs(dz) ? 'z' : 'x',
    });
  }

  _addJerseyBarrier(x, z, len = 3.8, rotY = 0) {
    // v9.1 REAL Sculpted Tapered Concrete Jersey Barrier with photorealistic weathered concrete + orange/white hazard stripes PBR!
    const grp = new THREE.Group();
    const shape = new THREE.Shape();
    // Authentic Jersey barrier cross-section (wide flared foot -> sloped kick -> narrow vertical upper wall)
    shape.moveTo(-0.44, 0.00);
    shape.lineTo( 0.44, 0.00);
    shape.lineTo( 0.44, 0.14);
    shape.lineTo( 0.26, 0.38);
    shape.lineTo( 0.18, 1.06);
    shape.lineTo( 0.13, 1.12);
    shape.lineTo(-0.13, 1.12);
    shape.lineTo(-0.18, 1.06);
    shape.lineTo(-0.26, 0.38);
    shape.lineTo(-0.44, 0.14);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2 });
    geo.translate(0, 0, -len / 2);
    geo.rotateY(Math.PI / 2);
    // Remap planar side UVs cleanly so the photorealistic concrete + hazard stripe + weep holes map 1:1 along the barrier!
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      uv.setXY(i, (px + len * 0.5) / Math.max(2.6, len), Math.min(1, Math.max(0, py / 1.14)));
    }
    uv.needsUpdate = true;
    const barrierMesh = new THREE.Mesh(geo, this.matJerseyBarrier);
    grp.add(barrierMesh);

    // v9.7: Real Industrial Type-A Roadside Barricade Flasher Lamps (bolted battery box + round ribbed Fresnel lens + bezel + soft amber glow!)
    if (!this._barricadeLampAssets) {
      const cLens = document.createElement('canvas'); cLens.width = 128; cLens.height = 128;
      const gL = cLens.getContext('2d');
      const radG = gL.createRadialGradient(64, 64, 6, 64, 64, 60);
      radG.addColorStop(0.0, '#fff7cc'); radG.addColorStop(0.28, '#ffb326');
      radG.addColorStop(0.68, '#d95800'); radG.addColorStop(1.0, '#4a1800');
      gL.fillStyle = radG; gL.fillRect(0, 0, 128, 128);
      // Concentric Fresnel prism rings + subtle vertical flutes
      for (let r = 10; r <= 56; r += 7) {
        gL.strokeStyle = 'rgba(255,235,175,0.42)'; gL.lineWidth = 1.6;
        gL.beginPath(); gL.arc(64, 64, r, 0, Math.PI * 2); gL.stroke();
      }
      const lensTex = new THREE.CanvasTexture(cLens);
      lensTex.colorSpace = THREE.SRGBColorSpace;

      const cHalo = document.createElement('canvas'); cHalo.width = 128; cHalo.height = 128;
      const gH = cHalo.getContext('2d');
      const hG = gH.createRadialGradient(64, 64, 2, 64, 64, 62);
      hG.addColorStop(0.0, 'rgba(255,220,120,0.85)');
      hG.addColorStop(0.30, 'rgba(255,140,28,0.42)');
      hG.addColorStop(0.65, 'rgba(220,82,12,0.12)');
      hG.addColorStop(1.0, 'rgba(0,0,0,0.0)');
      gH.fillStyle = hG; gH.fillRect(0, 0, 128, 128);
      const haloTex = new THREE.CanvasTexture(cHalo);
      haloTex.colorSpace = THREE.SRGBColorSpace;

      this._barricadeLampAssets = {
        lensMat: new THREE.MeshPhysicalMaterial({
          map: lensTex, emissiveMap: lensTex, emissive: 0xff8814, emissiveIntensity: 1.35,
          roughness: 0.12, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05
        }),
        housingMat: new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.62, metalness: 0.58 }),
        haloMat: new THREE.SpriteMaterial({
          map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.72
        }),
        clampGeo: new THREE.BoxGeometry(0.16, 0.06, 0.18),
        boxGeo: new THREE.BoxGeometry(0.14, 0.13, 0.10),
        lensGeo: new THREE.CylinderGeometry(0.088, 0.088, 0.048, 16),
        bezelGeo: new THREE.TorusGeometry(0.090, 0.014, 6, 16),
      };
      this._barricadeLampAssets.lensGeo.rotateX(Math.PI * 0.5);
    }
    const la = this._barricadeLampAssets;
    for (const bx of [-len * 0.38, len * 0.38]) {
      const clamp = new THREE.Mesh(la.clampGeo, la.housingMat);
      clamp.position.set(bx, 1.14, 0);
      const battBox = new THREE.Mesh(la.boxGeo, la.housingMat);
      battBox.position.set(bx, 1.22, 0);
      const lens = new THREE.Mesh(la.lensGeo, la.lensMat);
      lens.position.set(bx, 1.35, 0);
      const bezel = new THREE.Mesh(la.bezelGeo, la.housingMat);
      bezel.position.set(bx, 1.35, 0);
      const halo = new THREE.Sprite(la.haloMat);
      halo.position.set(bx, 1.35, 0);
      halo.scale.set(0.68, 0.68, 1);
      grp.add(clamp, battBox, lens, bezel, halo);
    }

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


  _addWalkSurface(minX, maxX, minZ, maxZ, yA, yB = yA, slopeAxis = null) {
    this.walkSurfaces.push({ minX, maxX, minZ, maxZ, yA, yB, slopeAxis });
  }

  getFloorHeight(x, z, feetY = 0) {
    let bestY = 0;
    for (let i = 0; i < this.walkSurfaces.length; i++) {
      const s = this.walkSurfaces[i];
      if (x >= s.minX - 0.18 && x <= s.maxX + 0.18 && z >= s.minZ - 0.18 && z <= s.maxZ + 0.18) {
        let sy = s.yA;
        if (s.slopeAxis === 'z') {
          const t = THREE.MathUtils.clamp((z - s.minZ) / Math.max(0.001, s.maxZ - s.minZ), 0, 1);
          sy = s.yA + (s.yB - s.yA) * t;
        } else if (s.slopeAxis === 'x') {
          const t = THREE.MathUtils.clamp((x - s.minX) / Math.max(0.001, s.maxX - s.minX), 0, 1);
          sy = s.yA + (s.yB - s.yA) * t;
        }
        // Only snap onto surfaces at or slightly above current feet height (allows walking underneath 2nd floors & train roof!)
        if (sy <= feetY + 1.25 && sy > bestY) {
          bestY = sy;
        }
      }
    }
    return bestY;
  }

  _addRampMesh(minX, maxX, minZ, maxZ, yA, yB, slopeAxis, mat, railing = true, railSides = 'both') {
    // v10.0: Realistic Architectural Industrial Staircase with selectable railSides so top landings are NEVER blocked by railings!
    this._addWalkSurface(minX, maxX, minZ, maxZ, yA, yB, slopeAxis);
    const w = maxX - minX;
    const d = maxZ - minZ;
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const midY = (yA + yB) * 0.5;
    const dy = yB - yA;
    const rise = Math.abs(dy);
    const steps = Math.max(7, Math.min(26, Math.round(rise / 0.22)));
    const railMat = this.matGalvSteel || this.matSteel || mat;
    const treadMat = this.matDiamondPlate || this.matSteel || mat;
    const stringerMat = this.matDarkSteel || mat;
    const elbowGeo = new THREE.SphereGeometry(0.046, 12, 10);
    const flangeGeo = new THREE.CylinderGeometry(0.072, 0.078, 0.042, 12);

    if (slopeAxis === 'z') {
      const len = Math.hypot(d, dy);
      const pitch = Math.atan2(dy, d);
      const stepRun = d / steps;
      const stepRise = rise / steps;
      // Solid stepped treads + closed risers + subtle front anti-slip safety nosing
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const sz = minZ + d * ((t0 + t1) * 0.5);
        const syTop = Math.max(yA + dy * t0, yA + dy * t1);
        const stepH = Math.max(0.18, stepRise + 0.06);
        const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(w - 0.18, stepH, stepRun + 0.04), treadMat);
        stepMesh.position.set(cx, syTop - stepH * 0.5, sz);
        this.group.add(stepMesh);
        // Subtle brushed-yellow front nosing lip
        const noseZ = dy >= 0 ? (sz - stepRun * 0.48) : (sz + stepRun * 0.48);
        const nosing = new THREE.Mesh(new THREE.BoxGeometry(w - 0.22, 0.032, 0.055), this.matHazardStripe);
        nosing.position.set(cx, syTop + 0.008, noseZ);
        this.group.add(nosing);
      }
      // Twin structural steel side stringer beams
      for (const side of [-1, 1]) {
        const sx = cx + side * (w * 0.5 - 0.07);
        const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, len + 0.18), stringerMat);
        stringer.position.set(sx, midY - 0.14, cz);
        stringer.rotation.x = -pitch;
        this.group.add(stringer);
        const wantSideZ = railing && (railSides === 'both' || (railSides === 'neg' && side < 0) || (railSides === 'pos' && side > 0));
        if (wantSideZ) {
          // Smooth 16-segment round galvanized steel pipe handrail + mid-rail + spherical elbow fittings & bolted flanges
          const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, Math.max(0.5, len - 0.06), 16), railMat);
          topRail.rotation.x = Math.PI * 0.5 - pitch;
          topRail.position.set(sx, midY + 0.94, cz);
          this.group.add(topRail);
          const midRail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len + 0.04, 14), railMat);
          midRail.rotation.x = Math.PI * 0.5 - pitch;
          midRail.position.set(sx, midY + 0.50, cz);
          this.group.add(midRail);
          const posts = Math.max(3, Math.round(len / 1.45));
          for (let p = 0; p <= posts; p++) {
            const pt = p / posts;
            const pz = minZ + d * pt;
            const py = yA + dy * pt;
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.96, 14), railMat);
            post.position.set(sx, py + 0.46, pz);
            const elbow = new THREE.Mesh(elbowGeo, railMat);
            elbow.position.set(sx, py + 0.94, pz);
            const flange = new THREE.Mesh(flangeGeo, stringerMat);
            flange.position.set(sx, py + 0.01, pz);
            this.group.add(post, elbow, flange);
          }
        }
      }
    } else if (slopeAxis === 'x') {
      const len = Math.hypot(w, dy);
      const roll = Math.atan2(dy, w);
      const stepRun = w / steps;
      const stepRise = rise / steps;
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const sx = minX + w * ((t0 + t1) * 0.5);
        const syTop = Math.max(yA + dy * t0, yA + dy * t1);
        const stepH = Math.max(0.18, stepRise + 0.06);
        const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stepRun + 0.04, stepH, d - 0.18), treadMat);
        stepMesh.position.set(sx, syTop - stepH * 0.5, cz);
        this.group.add(stepMesh);
        const noseX = dy >= 0 ? (sx - stepRun * 0.48) : (sx + stepRun * 0.48);
        const nosing = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.032, d - 0.22), this.matHazardStripe);
        nosing.position.set(noseX, syTop + 0.008, cz);
        this.group.add(nosing);
      }
      for (const side of [-1, 1]) {
        const sz = cz + side * (d * 0.5 - 0.07);
        const stringer = new THREE.Mesh(new THREE.BoxGeometry(len + 0.18, 0.34, 0.14), stringerMat);
        stringer.position.set(cx, midY - 0.14, sz);
        stringer.rotation.z = roll;
        this.group.add(stringer);
        const wantSideX = railing && (railSides === 'both' || (railSides === 'neg' && side < 0) || (railSides === 'pos' && side > 0));
        if (wantSideX) {
          const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, Math.max(0.5, len - 0.06), 16), railMat);
          topRail.rotation.z = Math.PI * 0.5 + roll;
          topRail.position.set(cx, midY + 0.94, sz);
          this.group.add(topRail);
          const midRail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len + 0.04, 14), railMat);
          midRail.rotation.z = Math.PI * 0.5 + roll;
          midRail.position.set(cx, midY + 0.50, sz);
          this.group.add(midRail);
          const posts = Math.max(3, Math.round(len / 1.45));
          for (let p = 0; p <= posts; p++) {
            const pt = p / posts;
            const px = minX + w * pt;
            const py = yA + dy * pt;
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.96, 14), railMat);
            post.position.set(px, py + 0.46, sz);
            const elbow = new THREE.Mesh(elbowGeo, railMat);
            elbow.position.set(px, py + 0.94, sz);
            const flange = new THREE.Mesh(flangeGeo, stringerMat);
            flange.position.set(px, py + 0.01, sz);
            this.group.add(post, elbow, flange);
          }
        }
      }
    }
  }


  // v9.7: Real Climbable 3D Industrial Steel Ladder (twin side rails, rungs, standoffs & top grab loops!)
  _addLadder(x, z, minY, maxY, facingAxis = 'x', dir = 1) {
    const h = Math.max(1.5, maxY - minY);
    const grp = new THREE.Group();
    const railMat = this.matSteel || this.matDarkSteel;
    const rungMat = this.matHazardStripe || railMat;
    const w = 0.62;
    // Twin vertical tubular steel side rails (extending 0.85m above ledge as safety grab handles)
    const railGeo = new THREE.CylinderGeometry(0.032, 0.032, h + 0.85, 8);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(s * (w * 0.5), minY + (h + 0.85) * 0.5, 0);
      grp.add(rail);
    }
    // Horizontal steel rungs every 0.34m
    const rungCount = Math.max(4, Math.floor(h / 0.34));
    const rungGeo = new THREE.CylinderGeometry(0.020, 0.020, w, 8);
    rungGeo.rotateZ(Math.PI * 0.5);
    for (let i = 1; i <= rungCount; i++) {
      const ry = minY + (i / (rungCount + 0.5)) * h;
      const rung = new THREE.Mesh(rungGeo, i === rungCount ? rungMat : railMat);
      rung.position.set(0, ry, 0);
      grp.add(rung);
    }
    // Wall standoff brackets at top & bottom
    const brGeo = new THREE.BoxGeometry(0.06, 0.06, 0.24);
    for (const by of [minY + 0.45, maxY - 0.35]) {
      for (const s of [-1, 1]) {
        const br = new THREE.Mesh(brGeo, this.matDarkSteel);
        br.position.set(s * (w * 0.5), by, -0.12);
        grp.add(br);
      }
    }
    grp.position.set(x, 0, z);
    if (facingAxis === 'x') {
      grp.rotation.y = dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    } else {
      grp.rotation.y = dir > 0 ? 0 : Math.PI;
    }
    this.group.add(grp);
    this.ladders.push({ x, z, minY, maxY: maxY + 0.35, r: 1.30 });
  }

  // v9.7: Check if player is adjacent to a climbable ladder or chain-link fence
  getClimbZone(x, z, feetY) {
    for (let i = 0; i < this.ladders.length; i++) {
      const ld = this.ladders[i];
      if (feetY >= ld.minY - 0.6 && feetY <= ld.maxY + 0.25) {
        if (Math.hypot(x - ld.x, z - ld.z) <= ld.r) {
          return { kind: 'ladder', minY: ld.minY, maxY: ld.maxY };
        }
      }
    }
    for (let i = 0; i < this.climbFences.length; i++) {
      const fn = this.climbFences[i];
      if (feetY <= fn.topY + 0.35) {
        const cx = Math.max(fn.minX, Math.min(x, fn.maxX));
        const cz = Math.max(fn.minZ, Math.min(z, fn.maxZ));
        if (Math.hypot(x - cx, z - cz) <= 1.28) {
          return { kind: 'fence', minY: 0, maxY: fn.topY, cx: fn.cx, cz: fn.cz, crossAxis: fn.crossAxis };
        }
      }
    }
    return null;
  }

  _addBoxElev(w, h, d, x, y, z, mat, collide = true, isCover = false, blocksLOS = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    this.group.add(m);
    const boxBounds = {
      minX: x - w / 2, maxX: x + w / 2,
      minZ: z - d / 2, maxZ: z + d / 2,
      minY: y - h / 2, maxY: y + h / 2,
    };
    if (collide) {
      this.colliders.push(boxBounds);
    } else if (blocksLOS) {
      this.losBlockers.push(boxBounds);
    }
    if (isCover) this.coverNodes.push({ x, z: z - d / 2 - 0.75, occupied: false });
    return m;
  }

  _getVehicleAtlasSpec(variantIdx) {
    if (!this._vehAtlasSpecs) {
      // v9.4 PIXEL-EXACT UV BOUNDS per 1024x1024 4-quadrant vehicle atlas (zero studio-floor or dark-margin bleed!)
      const defs = [
        {
          file: 'veh_police.jpg', rightFile: 'veh_police_right.jpg', kind: 'police', lightbar: 'police',
          scaleL: 4.92, scaleW: 1.98, scaleH: 1.54,
          uv: {
            top:   [0.015, 0.012, 0.490, 0.988],
            side:  [0.504, 0.602, 0.994, 0.986],
            front: [0.532, 0.005, 0.726, 0.354],
            rear:  [0.774, 0.005, 0.968, 0.354],
          },
        },
        {
          file: 'veh_rescue.jpg', kind: 'pickup', lightbar: 'amber',
          scaleL: 5.26, scaleW: 2.12, scaleH: 1.88,
          uv: {
            top:   [0.032, 0.010, 0.492, 0.988],
            side:  [0.504, 0.592, 0.994, 0.872],
            front: [0.556, 0.056, 0.694, 0.376],
            rear:  [0.806, 0.056, 0.944, 0.374],
          },
        },
        {
          file: 'veh_sedan.jpg', kind: 'sedan', lightbar: null,
          scaleL: 4.76, scaleW: 1.92, scaleH: 1.48,
          uv: {
            top:   [0.068, 0.016, 0.494, 0.984],
            side:  [0.504, 0.614, 0.994, 0.990],
            front: [0.556, 0.064, 0.694, 0.310],
            rear:  [0.806, 0.064, 0.944, 0.310],
          },
        },
        {
          file: 'veh_fury_0.jpg', kind: 'fury', lightbar: null,
          scaleL: 4.98, scaleW: 2.08, scaleH: 1.56,
          uv: {
            top:   [0.008, 0.008, 0.492, 0.992],
            side:  [0.505, 0.576, 0.995, 0.992],
            front: [0.525, 0.006, 0.725, 0.494],
            rear:  [0.775, 0.006, 0.974, 0.494],
          },
        },
        {
          file: 'veh_fury_1.jpg', kind: 'fury', lightbar: null,
          scaleL: 5.12, scaleW: 2.14, scaleH: 1.72,
          uv: {
            top:   [0.018, 0.008, 0.486, 0.992],
            side:  [0.504, 0.578, 0.995, 0.986],
            front: [0.528, 0.012, 0.722, 0.494],
            rear:  [0.778, 0.006, 0.974, 0.494],
          },
        },
        {
          file: 'veh_fury_2.jpg', kind: 'fury', lightbar: null,
          scaleL: 4.78, scaleW: 2.04, scaleH: 1.54,
          uv: {
            top:   [0.008, 0.010, 0.490, 0.992],
            side:  [0.508, 0.574, 0.994, 0.992],
            front: [0.522, 0.006, 0.728, 0.494],
            rear:  [0.768, 0.006, 0.982, 0.494],
          },
        },
        {
          file: 'veh_fury_3.jpg', kind: 'fury', lightbar: null,
          scaleL: 4.96, scaleW: 2.06, scaleH: 1.52,
          uv: {
            top:   [0.006, 0.008, 0.494, 0.992],
            side:  [0.506, 0.552, 0.994, 0.994],
            front: [0.524, 0.006, 0.716, 0.494],
            rear:  [0.782, 0.006, 0.968, 0.494],
          },
        },
        {
          file: 'veh_fury_4.jpg', kind: 'fury', lightbar: null,
          scaleL: 5.06, scaleW: 2.10, scaleH: 1.60,
          uv: {
            top:   [0.010, 0.008, 0.492, 0.992],
            side:  [0.504, 0.548, 0.995, 0.988],
            front: [0.530, 0.008, 0.718, 0.494],
            rear:  [0.780, 0.006, 0.970, 0.494],
          },
        },
      ];
      this._vehAtlasSpecs = defs.map((d) => {
        const makeAutoMat = (filename) => {
          const tex = this.loader.load(`./assets/textures/vehicles/${filename}`);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 12;
          return new THREE.MeshPhysicalMaterial({
            map: tex,
            roughness: d.kind === 'fury' ? 0.36 : 0.17,
            metalness: d.kind === 'fury' ? 0.42 : 0.36,
            clearcoat: d.kind === 'fury' ? 0.34 : 1.0,
            clearcoatRoughness: d.kind === 'fury' ? 0.34 : 0.06,
            reflectivity: 0.92,
          });
        };
        const mat = makeAutoMat(d.file);
        const matRight = d.rightFile ? makeAutoMat(d.rightFile) : null;
        return { ...d, mat, matRight };
      });
    }
    return this._vehAtlasSpecs[((variantIdx % this._vehAtlasSpecs.length) + this._vehAtlasSpecs.length) % this._vehAtlasSpecs.length];
  }

  _getVehicleShadowTex() {
    if (!this._vehShadowTex) {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 64, 18, 128, 64, 122);
      g.addColorStop(0.0, 'rgba(0,0,0,0.82)');
      g.addColorStop(0.65, 'rgba(0,0,0,0.52)');
      g.addColorStop(1.0, 'rgba(0,0,0,0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 128);
      this._vehShadowTex = new THREE.CanvasTexture(c);
    }
    return this._vehShadowTex;
  }

  // v9.4 UNIFIED SMOOTH-CURVED SCULPTED 360-DEGREE ATLAS VEHICLE GEOMETRY
  // Single high-subdivision (24x10x14) curved body shell with zero leftover polygon boxes or duplicate cylinder wheels!
  _makeSculptedAtlasVehicleGeo(L, H, W, kind, uvRects, hasRightAtlas = false) {
    const geo = new THREE.BoxGeometry(L, H, W, 24, 10, 14);
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const uv = geo.attributes.uv;
    const halfL = L * 0.5;
    const halfH = H * 0.5;
    const halfW = W * 0.5;

    const [tU0, tV0, tU1, tV1] = uvRects.top;
    const [sU0, sV0, sU1, sV1] = uvRects.side;
    const [fU0, fV0, fU1, fV1] = uvRects.front;
    const [rU0, rV0, rU1, rV1] = uvRects.rear;

    const isPickup = kind === 'pickup';
    const isFury = kind === 'fury';
    const smoothstep = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    for (let i = 0; i < pos.count; i++) {
      const ox = pos.getX(i); // +halfL = nose/front, -halfL = tail/rear
      const oy = pos.getY(i); // -halfH = tire ground, +halfH = roof peak
      const oz = pos.getZ(i); // +halfW = right side, -halfW = left side

      const nx = nor.getX(i);
      const ny = nor.getY(i);
      const nz = nor.getZ(i);

      const ax = Math.max(-1, Math.min(1, ox / halfL));        // -1 (rear) .. +1 (front)
      const ay = Math.max(0, Math.min(1, (oy + halfH) / H));   // 0 (ground) .. 1 (roof)
      const az = Math.max(-1, Math.min(1, oz / halfW));        // -1 (left) .. +1 (right)
      const tx = (ax + 1) * 0.5;                               // 0 (rear) .. 1 (front)
      const tz = (az + 1) * 0.5;                               // 0 (left) .. 1 (right)

      // 1. Exact interpolated UV per original face BEFORE sculpting vertices
      if (nx > 0.5) {
        // +X Front face: left-to-right across front bumper (az: +1 right -> -1 left)
        uv.setXY(i, fU0 + (1 - tz) * (fU1 - fU0), fV0 + ay * (fV1 - fV0));
      } else if (nx < -0.5) {
        // -X Rear face: left-to-right across rear bumper (az: -1 left -> +1 right)
        uv.setXY(i, rU0 + tz * (rU1 - rU0), rV0 + ay * (rV1 - rV0));
      } else if (ny > 0.5) {
        // +Y Top face: nose (+X, tx=1) at top of atlas (tV1), tail (-X, tx=0) at bottom (tV0)
        uv.setXY(i, tU0 + tz * (tU1 - tU0), tV0 + tx * (tV1 - tV0));
      } else if (ny < -0.5) {
        // -Y Underbody (dark sample)
        uv.setXY(i, 0.015, 0.015);
      } else if (nz > 0.5) {
        // +Z Right (passenger) side: if dedicated right-side atlas exists (e.g., veh_police_right.jpg where nose is at sU1),
        // map tx=0 (tail, viewer left) -> sU0 and tx=1 (nose, viewer right) -> sU1 so "POLICE 911" reads 100% forward left-to-right!
        if (hasRightAtlas) {
          uv.setXY(i, sU0 + tx * (sU1 - sU0), sV0 + ay * (sV1 - sV0));
        } else {
          uv.setXY(i, sU1 - tx * (sU1 - sU0), sV0 + ay * (sV1 - sV0));
        }
      } else {
        // -Z Left (driver) side: nose (+X, tx=1) is on viewer's LEFT -> maps to sU0, "POLICE 911" reads forward left-to-right!
        uv.setXY(i, sU1 - tx * (sU1 - sU0), sV0 + ay * (sV1 - sV0));
      }

      // 2. v9.6 Full-Bodied 3-Box Automotive Sculpting (distinct hood/windshield/roof/trunk + rounded protruding front & rear bumpers!)
      let topProfile = 1.0;
      if (isPickup) {
        // Crew-cab pickup: distinct windshield slope (0.28..0.54) -> level muscular hood (0.54..1.0) -> crisp bed deck (-0.24..-1.0)
        if (ax > 0.28) {
          const wSlope = smoothstep(0.28, 0.56, ax);
          const hoodDrop = smoothstep(0.56, 1.0, ax) * 0.05;
          topProfile = 1.0 - 0.24 * wSlope - hoodDrop;
        } else if (ax < -0.22) {
          const bedDrop = smoothstep(-0.22, -0.46, ax);
          topProfile = 1.0 - 0.18 * bedDrop;
        }
      } else if (isFury) {
        // Muscle / war-rig: raked windshield -> muscular flat-crowned hood -> fastback rear deck with full-height tail fascia
        if (ax > 0.18) {
          const wSlope = smoothstep(0.18, 0.52, ax);
          const hoodDrop = smoothstep(0.52, 1.0, ax) * 0.06;
          topProfile = 1.0 - 0.26 * wSlope - hoodDrop;
        } else if (ax < -0.30) {
          const rSlope = smoothstep(-0.30, -0.68, ax);
          topProfile = 1.0 - 0.21 * rSlope;
        }
      } else {
        // Classic 3-box sedan / police interceptor: clean windshield -> full-height hood -> crisp trunk deck (never smooshed!)
        if (ax > 0.20) {
          const wSlope = smoothstep(0.20, 0.54, ax);
          const hoodDrop = smoothstep(0.54, 1.0, ax) * 0.06;
          topProfile = 1.0 - 0.27 * wSlope - hoodDrop;
        } else if (ax < -0.34) {
          const rSlope = smoothstep(-0.34, -0.68, ax);
          topProfile = 1.0 - 0.22 * rSlope;
        }
      }

      // Smooth roof/hood lateral crown
      const crown = (1.0 - az * az) * 0.048 * Math.pow(ay, 1.3);

      // Apply height curve strictly above beltline so front grille, headlights, taillights & wheels stay full-height and undistorted!
      const beltT = smoothstep(0.54, 1.0, ay);
      const sculptedAy = ay * (1.0 - beltT + beltT * topProfile) + crown;
      const newY = sculptedAy * H; // Grounded at y = 0 .. H

      // Smooth tumblehome (curved side windows + rounded roof shoulders) + subtle door barrel curvature
      const cabinNarrow = Math.pow(smoothstep(0.56, 1.0, ay), 1.35) * (isPickup ? 0.12 : 0.18);
      const doorBarrel = Math.sin(ay * Math.PI) * 0.028 * (1.0 - Math.pow(Math.abs(ax), 3.0));
      // Gentle wraparound bumper corners (preserves full grille/taillight width!)
      const endRound = Math.pow(Math.max(0, Math.abs(ax) - 0.72) / 0.28, 2.2) * 0.075;
      const rockerTuck = Math.pow(Math.max(0, 0.10 - ay) / 0.10, 1.8) * 0.032;
      const zScale = Math.max(0.74, 1.0 + doorBarrel - cabinNarrow - endRound - rockerTuck);
      const newZ = oz * zScale;

      // Protruding curved front & rear bumper arc (bulges smoothly OUTWARD at center grille/bumper so ends look plump & 3D, never flat!)
      const endZone = Math.pow(Math.max(0, Math.abs(ax) - 0.58) / 0.42, 1.8);
      const bumperCrown = (1.0 - az * az) * 0.072 * Math.sin(Math.min(1, ay * 1.35) * Math.PI);
      const cornerWrap = Math.pow(Math.abs(az), 2.4) * 0.042;
      const xScale = 1.0 + endZone * (bumperCrown - cornerWrap);
      const newX = ox * xScale;

      pos.setXYZ(i, newX, newY, newZ);
    }

    pos.needsUpdate = true;
    uv.needsUpdate = true;
    // If a dedicated right-side (+Z) material is used, assign BoxGeometry group 4 (+Z) to materialIndex 1 and all others to 0
    if (hasRightAtlas && Array.isArray(geo.groups)) {
      for (let gi = 0; gi < geo.groups.length; gi++) {
        geo.groups[gi].materialIndex = (gi === 4) ? 1 : 0;
      }
    }
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  }

  // v9.4 CLEAN SCULPTED 360-DEGREE ATLAS VEHICLES — ZERO LEFTOVER POLYGON WHEELS, BUMPERS, OR BLOCKS!
  _addRoundedVehicle(x, z, rotY = 0.2, variantIdx = 0, burning = false) {
    const grp = new THREE.Group();
    const spec = this._getVehicleAtlasSpec(variantIdx);
    const L = spec.scaleL;
    const W = spec.scaleW;
    const H = spec.scaleH;

    // 1. Single unified smooth-curved sculpted 3D vehicle body (grounded flush at y = 0, un-mirrored right-side POLICE lettering!)
    const hasRight = Boolean(spec.matRight);
    const bodyGeo = this._makeSculptedAtlasVehicleGeo(L, H, W, spec.kind, spec.uv, hasRight);
    const hull = new THREE.Mesh(bodyGeo, hasRight ? [spec.mat, spec.matRight] : spec.mat);
    hull.castShadow = true;
    hull.receiveShadow = true;
    grp.add(hull);

    // v10.6 AUTOMOTIVE REALISM UPGRADE: Clearcoat paint sheen + 4 true 3D treaded rubber tires & metallic alloy rims,
    // wrap-around bumpers, door handles, windshield wipers, side mirror stalks & sculpted clearcoat lamp lenses!
    if (spec.mat && 'clearcoat' in spec.mat) {
      spec.mat.clearcoat = 0.90;
      spec.mat.clearcoatRoughness = 0.14;
      spec.mat.envMapIntensity = 1.35;
    }
    if (spec.matRight && 'clearcoat' in spec.matRight) {
      spec.matRight.clearcoat = 0.90;
      spec.matRight.clearcoatRoughness = 0.14;
      spec.matRight.envMapIntensity = 1.35;
    }
    const tireR = Math.min(0.42, H * 0.225);
    const tireW = 0.24;
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x16181b, roughness: 0.88, metalness: 0.08 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xc8d0d8, roughness: 0.24, metalness: 0.92 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: 0x9c241c, roughness: 0.42, metalness: 0.55 });
    const tireGeo = new THREE.CylinderGeometry(tireR, tireR, tireW, 18);
    tireGeo.rotateX(Math.PI * 0.5);
    const rimGeo = new THREE.CylinderGeometry(tireR * 0.62, tireR * 0.62, tireW + 0.02, 14);
    rimGeo.rotateX(Math.PI * 0.5);
    const hubGeo = new THREE.CylinderGeometry(tireR * 0.22, tireR * 0.22, tireW + 0.04, 10);
    hubGeo.rotateX(Math.PI * 0.5);
    const wheelXs = [L * 0.305, -L * 0.305];
    for (const wx of wheelXs) {
      for (const sz of [-1, 1]) {
        const wz = sz * (W * 0.455);
        const tire = new THREE.Mesh(tireGeo, tireMat);
        tire.position.set(wx, tireR, wz);
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.position.set(wx, tireR, wz + sz * 0.015);
        const hub = new THREE.Mesh(hubGeo, this.matDarkSteel);
        hub.position.set(wx, tireR, wz + sz * 0.022);
        const cal = new THREE.Mesh(new THREE.BoxGeometry(tireR * 0.28, tireR * 0.42, 0.06), caliperMat);
        cal.position.set(wx - tireR * 0.26, tireR + 0.02, wz + sz * 0.04);
        grp.add(tire, rim, hub, cal);
      }
    }
    // 3D Wrap-around Front & Rear Lower Bumper Valances + Recessed License Plates
    const fBumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, W * 0.94), this.matDarkSteel);
    fBumper.position.set(L * 0.49, 0.28, 0);
    const rBumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, W * 0.94), this.matDarkSteel);
    rBumper.position.set(-L * 0.49, 0.30, 0);
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xe4e0d2, roughness: 0.42, metalness: 0.25 });
    const rPlate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.34), plateMat);
    rPlate.position.set(-L * 0.505, 0.46, 0);
    grp.add(fBumper, rBumper, rPlate);

    // 3D Clearcoat Headlight & Ruby Brake-Light Lens Housings
    const hlLensMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6f8ff, emissive: burning ? 0x221608 : 0xffe8b0, emissiveIntensity: burning ? 0.15 : 0.75,
      roughness: 0.08, clearcoat: 1.0, metalness: 0.1
    });
    const tlLensMat = new THREE.MeshPhysicalMaterial({
      color: 0xcc1818, emissive: burning ? 0x200404 : 0xff2418, emissiveIntensity: burning ? 0.15 : 0.80,
      roughness: 0.10, clearcoat: 1.0, metalness: 0.1
    });
    for (const sz of [-0.34, 0.34]) {
      const hLens = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.32), hlLensMat);
      hLens.position.set(L * 0.495, H * 0.43, sz * W);
      const tLens = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.34), tlLensMat);
      tLens.position.set(-L * 0.495, H * 0.47, sz * W);
      grp.add(hLens, tLens);
    }

    // 3D Exterior Side Mirrors (stalk + housing), Metallic Door Handles & Windshield Wipers
    const mirrorGeo = new THREE.BoxGeometry(0.14, 0.10, 0.18);
    const stalkGeo = new THREE.BoxGeometry(0.06, 0.04, 0.10);
    const handleGeo = new THREE.BoxGeometry(0.16, 0.032, 0.04);
    const mirrorX = spec.kind === 'pickup' ? L * 0.18 : L * 0.14;
    const mirrorY = H * 0.64;
    for (const sz of [-1, 1]) {
      const stalk = new THREE.Mesh(stalkGeo, this.matDarkSteel);
      stalk.position.set(mirrorX, mirrorY - 0.02, sz * (W * 0.45));
      const m = new THREE.Mesh(mirrorGeo, this.matDarkSteel);
      m.position.set(mirrorX, mirrorY, sz * (W * 0.50));
      const dh1 = new THREE.Mesh(handleGeo, rimMat);
      dh1.position.set(L * 0.02, H * 0.54, sz * (W * 0.485));
      const dh2 = new THREE.Mesh(handleGeo, rimMat);
      dh2.position.set(-L * 0.18, H * 0.54, sz * (W * 0.485));
      grp.add(stalk, m, dh1, dh2);
    }
    for (const wz of [-0.26, 0.24]) {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.44), this.matDarkSteel);
      wiper.position.set(L * 0.24, H * 0.69, wz);
      wiper.rotation.y = 0.28;
      grp.add(wiper);
    }
    // Dual chrome exhaust tips tucked under rear bumper
    const exGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.22, 10);
    exGeo.rotateZ(Math.PI * 0.5);
    for (const sz of [-0.30, 0.30]) {
      const ex = new THREE.Mesh(exGeo, this.matRim);
      ex.position.set(-L * 0.49, 0.22, sz * W);
      grp.add(ex);
    }
    // 3D Police Interceptor Push-Bumper (Bull Bar) & Aerodynamic Polycarbonate Lightbar
    if (spec.lightbar === 'police') {
      const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 1.18), this.matDarkSteel);
      barBase.position.set(-L * 0.03, H + 0.01, 0);
      const redLens = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.095, 0.44), new THREE.MeshPhysicalMaterial({
        color: 0xff2222, emissive: 0xcc1414, emissiveIntensity: 0.9, roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.88
      }));
      redLens.position.set(-L * 0.03, H + 0.075, -0.34);
      const midPod = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.24), new THREE.MeshPhysicalMaterial({
        color: 0xf4f6fa, emissive: 0xdce8ff, emissiveIntensity: 0.45, roughness: 0.14, clearcoat: 1.0
      }));
      midPod.position.set(-L * 0.03, H + 0.072, 0);
      const blueLens = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.095, 0.44), new THREE.MeshPhysicalMaterial({
        color: 0x1a78ff, emissive: 0x1054d8, emissiveIntensity: 0.9, roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.88
      }));
      blueLens.position.set(-L * 0.03, H + 0.075, 0.34);
      grp.add(barBase, redLens, midPod, blueLens);
      // Matte-black steel front push-bumper uprights + horizontal crossbars
      for (const sz of [-0.34, 0.34]) {
        const up = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.56, 0.07), this.matDarkSteel);
        up.position.set(L * 0.505, 0.52, sz);
        grp.add(up);
      }
      for (const by of [0.38, 0.66]) {
        const cb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 8), this.matDarkSteel);
        cb.rotation.x = Math.PI * 0.5;
        cb.position.set(L * 0.515, by, 0);
        grp.add(cb);
      }
    } else if (spec.lightbar === 'amber') {
      const aBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 1.12), this.matDarkSteel);
      aBase.position.set(L * 0.04, H + 0.01, 0);
      const aLens = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.095, 1.06), new THREE.MeshPhysicalMaterial({
        color: 0xffa018, emissive: 0xe67e00, emissiveIntensity: 0.85, roughness: 0.14, clearcoat: 1.0, transparent: true, opacity: 0.88
      }));
      aLens.position.set(L * 0.04, H + 0.075, 0);
      grp.add(aBase, aLens);
    }
    // Subtle warm headlight & ruby taillight lens glints (zero heavy PointLights!)
    if (!burning) {
      const hlMat = new THREE.SpriteMaterial({ map: this.warmHaloTex, color: 0xfff0cc, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
      const tlMat = new THREE.SpriteMaterial({ map: this.warmHaloTex, color: 0xff2820, transparent: true, opacity: 0.36, blending: THREE.AdditiveBlending, depthWrite: false });
      for (const sz of [-0.34, 0.34]) {
        const hl = new THREE.Sprite(hlMat); hl.position.set(L * 0.51, H * 0.43, sz * W); hl.scale.set(0.65, 0.45, 1);
        const tl = new THREE.Sprite(tlMat); tl.position.set(-L * 0.51, H * 0.47, sz * W); tl.scale.set(0.58, 0.38, 1);
        grp.add(hl, tl);
      }
    }

    // 2. Soft grounded contact shadow underneath tires so vehicle sits solidly on wet asphalt
    const shadowMat = new THREE.MeshBasicMaterial({
      map: this._getVehicleShadowTex(),
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.08, W * 1.18), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.016, 0);
    grp.add(shadowPlane);

    // 3. Subtle additive glow halos ONLY over the photographic police/rescue roof lightbars (zero solid polygon cubes!)
    if (spec.lightbar === 'police') {
      const redHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0xff2828, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      redHalo.position.set(-L * 0.03, H + 0.14, -0.34); redHalo.scale.set(1.45, 1.05, 1);
      const blueHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0x2a8cff, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      blueHalo.position.set(-L * 0.03, H + 0.14, 0.34); blueHalo.scale.set(1.45, 1.05, 1);
      grp.add(redHalo, blueHalo);
    } else if (spec.lightbar === 'amber') {
      const ambHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0xffa428, transparent: true, opacity: 0.60, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      ambHalo.position.set(L * 0.04, H + 0.14, 0); ambHalo.scale.set(1.85, 1.15, 1);
      grp.add(ambHalo);
    }

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);

    const cosR = Math.abs(Math.cos(rotY)), sinR = Math.abs(Math.sin(rotY));
    const halfX = (L * 0.5) * cosR + (W * 0.52) * sinR;
    const halfZ = (L * 0.5) * sinR + (W * 0.52) * cosR;
    this.colliders.push({ minX: x - halfX, maxX: x + halfX, minZ: z - halfZ, maxZ: z + halfZ, minY: 0, maxY: H + 0.1 });
    this.coverNodes.push({ x, z: z - halfZ - 0.9, occupied: false });

    if (burning) {
      // Anchor fire directly on the sculpted front hood (zero floating flames!)
      const hx = x + Math.cos(rotY) * (L * 0.28);
      const hz = z - Math.sin(rotY) * (L * 0.28);
      this._addFirePlume(hx, H * 0.56, hz, 2.0, 8);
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
    // v9.0: 100% GROUNDED fire (zero floating!) anchored into a charred ember bed with 3 cross-angled animated flame tongues
    const baseY = Math.max(0, y);

    const emberMound = new THREE.Mesh(
      new THREE.CylinderGeometry(scale * 0.34, scale * 0.48, 0.16, 12),
      new THREE.MeshStandardMaterial({
        color: 0x22100a, emissive: 0xff4a0a, emissiveIntensity: 1.4, roughness: 0.92, metalness: 0.08,
      })
    );
    emberMound.position.set(x, baseY + 0.06, z);
    this.group.add(emberMound);

    const scorch = new THREE.Mesh(new THREE.PlaneGeometry(scale * 1.5, scale * 1.5), this.matScorchDecal);
    scorch.rotation.x = -Math.PI / 2;
    scorch.position.set(x, baseY + 0.015, z);
    this.group.add(scorch);

    const fireHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: 0xff7422, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    fireHalo.position.set(x, baseY + scale * 0.42, z);
    fireHalo.scale.set(scale * 2.5, scale * 2.0, 1);
    this.group.add(fireHalo);

    // Pivot-bottom flame tongues (translate +h/2 so scale.y stretches UPWARD from baseY — NEVER floats!)
    const grp = new THREE.Group();
    const outerH = scale * 1.25;
    const gOuter = new THREE.PlaneGeometry(scale * 0.96, outerH);
    gOuter.translate(0, outerH * 0.5, 0);
    for (let k = 0; k < 3; k++) {
      const tongue = new THREE.Mesh(gOuter, this.matFirePlume);
      tongue.rotation.y = (k * Math.PI) / 3;
      grp.add(tongue);
    }
    const innerH = scale * 0.78;
    const gInner = new THREE.PlaneGeometry(scale * 0.55, innerH);
    gInner.translate(0, innerH * 0.5, 0);
    const coreMat = this.matFirePlume.clone();
    coreMat.color = new THREE.Color(0xfff0b0);
    coreMat.opacity = 0.96;
    const coreGrp = new THREE.Group();
    const c1 = new THREE.Mesh(gInner, coreMat);
    const c2 = new THREE.Mesh(gInner, coreMat);
    c2.rotation.y = Math.PI / 2;
    coreGrp.add(c1, c2);
    grp.add(coreGrp);

    grp.position.set(x, baseY + 0.02, z);
    this.group.add(grp);
    this.firePlumes.push({
      grp, coreGrp, halo: fireHalo, baseScale: 1.0, phase: Math.random() * 12,
      baseHaloX: scale * 2.5, baseHaloY: scale * 2.0,
    });

    const sm = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.cloudSmokeTex, color: 0x221b19, transparent: true, opacity: 0.50, depthWrite: false,
    }));
    sm.position.set(x, baseY + scale * 1.15, z);
    sm.scale.set(scale * 1.5, scale * 1.3, 1);
    this.group.add(sm);
    this.smokeBillows.push({ sp: sm, baseY: baseY + scale * 0.95, maxH: 8.5, baseSc: scale * 1.35, phase: Math.random() * 6 });
  }

  _addIndustrialProp(filename, x, y, z, w, h, rotY = 0, addCollider = true) {
    if (!this._propTexCache[filename]) {
      const t = this.loader.load(`./assets/sprites/${filename}`);
      t.colorSpace = THREE.SRGBColorSpace;
      this._propTexCache[filename] = t;
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._propTexCache[filename], transparent: true, alphaTest: 0.22,
      side: THREE.DoubleSide, roughness: 0.52, metalness: 0.36,
    });
    const grp = new THREE.Group();
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    p1.position.y = h * 0.5;
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.85, h), mat);
    p2.position.y = h * 0.5;
    p2.rotation.y = Math.PI / 2;
    grp.add(p1, p2);
    grp.position.set(x, y, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    if (addCollider) {
      const r = w * 0.32;
      this.colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, maxY: y + h });
    }
  }

  _addWetPuddle(x, z, rx = 3.2, rz = 2.2, rot = 0) {
    const geo = new THREE.CircleGeometry(1, 18);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, this.matWetPuddle);
    mesh.scale.set(rx, 1, rz);
    mesh.rotation.y = rot;
    mesh.position.set(x, 0.018, z);
    this.group.add(mesh);
  }

  _buildVolumetricCloudFog(def, halfW = 55) {
    this.fogBanks = [];
    const count = def.onTrain ? 14 : 28;
    const tints = [0x4c3f3b, 0x3b312e, 0x5d473e, 0x2e2624];
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.cloudSmokeTex,
        color: tints[i % tints.length],
        transparent: true,
        opacity: def.onTrain ? 0.22 : (0.20 + (i % 3) * 0.07),
        depthWrite: false,
        rotation: (i * 1.1) % (Math.PI * 2),
      });
      const sp = new THREE.Sprite(mat);
      const side = (i % 2 === 0 ? -1 : 1);
      const fx = def.onTrain
        ? side * (9 + (i % 4) * 5)
        : (i % 3 === 0 ? side * (halfW - 4) : (Math.sin(i * 2.3) * (halfW * 0.72)));
      const fy = def.onTrain ? (2.2 + (i % 3) * 1.5) : (2.6 + (i % 4) * 1.4);
      const fz = -((i / count) * (def.length - 12)) - 8;
      const sc = def.onTrain ? (14 + (i % 3) * 5) : (18 + (i % 4) * 7);
      sp.position.set(fx, fy, fz);
      sp.scale.set(sc * 1.85, sc * 0.62, 1);
      this.group.add(sp);
      this.fogBanks.push({
        sp, baseX: fx, baseY: fy, speed: (0.45 + (i % 4) * 0.22) * side,
        amp: 4.5 + (i % 3) * 2.5, phase: i * 0.9,
      });
    }
    // v9.1: Volumetric warm sunset God-Ray light shafts pouring through smoke & industrial structures
    if (!def.onTrain) {
      const rayMat = new THREE.MeshBasicMaterial({
        map: this.warmHaloTex, color: 0xffa854, transparent: true, opacity: 0.13,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      });
      for (let r = 0; r < 7; r++) {
        const rz = -35 - r * (def.length / 7.5);
        const rx = (r % 2 === 0 ? -1 : 1) * 12;
        const ray = new THREE.Mesh(new THREE.PlaneGeometry(14, 38), rayMat);
        ray.position.set(rx, 15, rz);
        ray.rotation.z = -0.36;
        ray.rotation.y = (r % 2 === 0 ? 0.35 : -0.35);
        this.group.add(ray);
      }
    }
  }

  _addCliffDropEdge(x, zStart, zEnd, sideSign) {
    const len = Math.abs(zEnd - zStart);
    const mz = (zStart + zEnd) / 2;
    const cliff = new THREE.Mesh(new THREE.BoxGeometry(12, 34, len + 20), this.matBasaltCliff);
    cliff.position.set(x + sideSign * 6.5, -17.1, mz);
    this.group.add(cliff);
    for (let z = zStart; z > zEnd; z -= 26) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(3.2 + ((Math.abs(z) * 3) % 3), 0),
        this.matBasaltCliff
      );
      rock.scale.set(1.2, 0.7, 1.5);
      rock.position.set(x + sideSign * 2.4, -0.8, z);
      this.group.add(rock);
    }
  }

  // v9.2: DIVERSIFIED INDUSTRIAL BUILDINGS (4 distinct architectural styles: Brick Factory, Quonset Hangar, Timber/Iron Mill, Control Tower)

  // v9.3 Tactful Industrial Moonskai Labs Signage & Weathered Game/ProNome Posters (riveted steel frame + warm overhead lamp)
  _addIndustrialSignage(x, y, z, w, h, rotY, texPath, opts = {}) {
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    grp.rotation.y = rotY;

    const tex = this.loader.load(texPath);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: opts.roughness ?? 0.44,
      metalness: opts.metalness ?? 0.28,
      emissive: new THREE.Color(opts.emissive ?? 0x22160c),
      emissiveMap: tex,
      emissiveIntensity: opts.emissiveIntensity ?? 0.22,
    });
    const steelMat = this.matSteel || new THREE.MeshStandardMaterial({ color: 0x26282c, roughness: 0.42, metalness: 0.84 });

    // Riveted steel backing & bevel frame
    const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.32, h + 0.32, 0.14), steelMat);
    grp.add(back);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), signMat);
    face.position.z = 0.085;
    grp.add(face);

    // Optional twin steel scaffold legs for freestanding billboards
    if (opts.scaffold) {
      const legH = y;
      for (const sx of [-w * 0.36, w * 0.36]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, legH, 8), steelMat);
        leg.position.set(sx, -legH * 0.5 - h * 0.45, -0.05);
        grp.add(leg);
      }
      // Overhead industrial floodlamp bar
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.85, 0.10, 0.55), steelMat);
      bar.position.set(0, h * 0.5 + 0.22, 0.28);
      grp.add(bar);
      const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd28a });
      for (const lx of [-w * 0.28, 0, w * 0.28]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.10, 0.16), lampMat);
        lamp.position.set(lx, h * 0.5 + 0.15, 0.52);
        grp.add(lamp);
      }
    }
    this.group.add(grp);
    return grp;
  }

  _addDiversifiedStructure(x, z, w, h, d, styleIdx = 0) {
    const grp = new THREE.Group();
    const s = ((styleIdx % 4) + 4) % 4;
    if (s === 0) {
      // Style 0: Weathered Red Brick Factory with multi-pane steel windows, roll-up bay door, stone cornice & rooftop HVAC + brick chimney
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.matWarehouseFacade);
      body.position.y = h * 0.5;
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.55, d + 0.5), this.matConcreteLight);
      cornice.position.y = h + 0.25;
      const hvac = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, 1.5, d * 0.24), this.matGalvSteel);
      hvac.position.set(-w * 0.18, h + 1.1, d * 0.18);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.95, 5.2, 12), this.matBrick);
      stack.position.set(w * 0.22, h + 2.8, -d * 0.22);
      grp.add(body, cornice, hvac, stack);
    } else if (s === 1) {
      // Style 1: Arched Corrugated Steel Quonset Hangar with curved barrel roof & steel structural ribs
      const lowerH = h * 0.62;
      const base = new THREE.Mesh(new THREE.BoxGeometry(w, lowerH, d), this.matCorrugated);
      base.position.y = lowerH * 0.5;
      const arch = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.5, w * 0.5, d, 16, 1, false, 0, Math.PI), this.matRustyRiveted);
      arch.rotation.z = Math.PI / 2;
      arch.rotation.y = Math.PI / 2;
      arch.scale.set(1, 0.68, 1);
      arch.position.y = lowerH;
      const hazardBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.42, d + 0.18), this.matHazardStripe);
      hazardBand.position.y = 1.6;
      grp.add(base, arch, hazardBand);
    } else if (s === 2) {
      // Style 2: Riveted-Iron & Aged-Timber Freight Mill with pitched roof & loading canopy
      const lowH = h * 0.42;
      const hiH = h * 0.58;
      const lower = new THREE.Mesh(new THREE.BoxGeometry(w, lowH, d), this.matRustyRiveted);
      lower.position.y = lowH * 0.5;
      const upper = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, hiH, d * 0.96), this.matOldWood);
      upper.position.y = lowH + hiH * 0.5;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.62, 3.2, 4), this.matCorrugated);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
      roof.position.y = h + 1.55;
      grp.add(lower, upper, roof);
    } else {
      // Style 3: Multi-Tier Concrete & Brick Control Tower with steel catwalk balcony & rooftop radio mast
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.72, d), this.matBrick);
      body.position.y = h * 0.36;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 0.35, d + 1.4), this.matSteelGrating);
      deck.position.y = h * 0.73;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(w * 0.76, h * 0.32, d * 0.76), this.matWarehouseFacade);
      cab.position.y = h * 0.89;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 5.5, 8), this.matGalvSteel);
      mast.position.set(0, h * 1.05 + 2.7, 0);
      const beacon = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0xff3b28, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      beacon.position.set(0, h * 1.05 + 5.5, 0);
      beacon.scale.set(2.4, 2.4, 1);
      grp.add(body, deck, cab, mast, beacon);
    }
    grp.position.set(x, 0, z);
    this.group.add(grp);
    this.colliders.push({ minX: x - w * 0.5 - 0.2, maxX: x + w * 0.5 + 0.2, minZ: z - d * 0.5 - 0.2, maxZ: z + d * 0.5 + 0.2, maxY: h + 1.5 });
  }

  // v9.2: Weathered Corrugated Steel Shipping Container (4 color variants, stackable!)
  _addShippingContainer(x, z, rotY = 0, tintHex = 0xffffff, len = 6.2, yBase = 0) {
    const mat = this.matShippingContainer.clone();
    mat.color = new THREE.Color(tintHex);
    const grp = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.65, len), mat);
    box.position.y = 1.325;
    // Corner steel castings & end door bars
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.16, len + 0.08), this.matDarkSteel);
    frame.position.y = 2.62;
    const baseFrame = frame.clone(); baseFrame.position.y = 0.08;
    grp.add(box, frame, baseFrame);
    grp.position.set(x, yBase, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    if (yBase === 0) {
      const hw = Math.abs(Math.cos(rotY)) * 1.35 + Math.abs(Math.sin(rotY)) * (len * 0.5);
      const hd = Math.abs(Math.sin(rotY)) * 1.35 + Math.abs(Math.cos(rotY)) * (len * 0.5);
      this.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, maxY: 2.8 });
    }
  }

  // v9.2: Cylindrical Industrial Storage Silo (riveted steel + conical cap + ladder)
  _addIndustrialSilo(x, z, r = 2.8, h = 11.5) {
    const grp = new THREE.Group();
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), this.matRustyRiveted);
    tank.position.y = h * 0.5;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r + 0.25, 2.2, 20), this.matCorrugated);
    cap.position.y = h + 1.1;
    for (const bandY of [h * 0.25, h * 0.55, h * 0.85]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(r + 0.05, 0.08, 8, 22), this.matDarkSteel);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = bandY;
      grp.add(hoop);
    }
    grp.add(tank, cap);
    grp.position.set(x, 0, z);
    this.group.add(grp);
    this.colliders.push({ minX: x - r - 0.2, maxX: x + r + 0.2, minZ: z - r - 0.2, maxZ: z + r + 0.2, maxY: h + 2 });
  }

  // v9.2: Overhead Steel Pipe Bridge spanning across industrial avenues
  _addPipeBridge(x1, x2, z, y = 8.4) {
    const len = Math.abs(x2 - x1);
    const mx = (x1 + x2) * 0.5;
    const truss = new THREE.Mesh(new THREE.BoxGeometry(len, 0.45, 1.3), this.matSteelGrating);
    truss.position.set(mx, y, z);
    const pipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, len, 12), this.matRustyRiveted);
    pipe1.rotation.z = Math.PI / 2;
    pipe1.position.set(mx, y + 0.55, z - 0.35);
    const pipe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, len, 12), this.matGalvSteel);
    pipe2.rotation.z = Math.PI / 2;
    pipe2.position.set(mx, y + 0.52, z + 0.35);
    this.group.add(truss, pipe1, pipe2);
  }

  // v9.2: Stacked Wooden Pallets (authentic industrial FPS cover)
  _addWoodenPallets(x, z, layers = 4, rotY = 0.2) {
    const grp = new THREE.Group();
    for (let i = 0; i < layers; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 1.25), this.matOldWood);
      p.position.y = 0.08 + i * 0.17;
      p.rotation.y = (i % 2) * 0.08;
      grp.add(p);
    }
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    this.colliders.push({ minX: x - 0.85, maxX: x + 0.85, minZ: z - 0.85, maxZ: z + 0.85, maxY: layers * 0.18 + 0.1 });
  }

  // v9.2: Layered Military Sandbag Barricade
  _addSandbagWall(x, z, len = 3.4, rotY = 0) {
    const grp = new THREE.Group();
    const cols = Math.max(3, Math.round(len / 0.62));
    const bagGeo = new THREE.BoxGeometry(0.60, 0.24, 0.44);
    for (let row = 0; row < 4; row++) {
      for (let c = 0; c < cols; c++) {
        const bx = -len * 0.5 + 0.3 + c * (len / cols) + (row % 2) * 0.14;
        const bag = new THREE.Mesh(bagGeo, this.matSandbag);
        bag.position.set(bx, 0.12 + row * 0.22, (row % 2 - 0.5) * 0.06);
        bag.rotation.y = ((c + row) % 3 - 1) * 0.05;
        grp.add(bag);
      }
    }
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    const hw = Math.abs(Math.cos(rotY)) * (len * 0.5) + 0.35;
    const hd = Math.abs(Math.sin(rotY)) * (len * 0.5) + 0.35;
    this.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, maxY: 1.05 });
  }

  // v10.0 PRO-POLISH Industrial Steel Dumpster & Electrical Utility Transformer (3D ribs, fork pockets, lids, louvers, HV bushings!)
  _addDumpster(x, z, rotY = 0) {
    const grp = new THREE.Group();
    const bin = new THREE.Mesh(new THREE.BoxGeometry(2.22, 1.24, 1.44), this.matDumpster);
    bin.position.y = 0.74;
    grp.add(bin);
    // Heavy rolled top lip + 4 vertical side reinforcing ribs + fork-lift side pockets
    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.09, 1.54), this.matDarkSteel);
    rim.position.y = 1.36;
    grp.add(rim);
    const ribGeo = new THREE.BoxGeometry(0.08, 1.18, 1.50);
    for (const rx of [-0.82, -0.28, 0.28, 0.82]) {
      const rib = new THREE.Mesh(ribGeo, this.matDumpster);
      rib.position.set(rx, 0.74, 0);
      grp.add(rib);
    }
    const pocketGeo = new THREE.BoxGeometry(0.16, 0.22, 0.56);
    for (const sx of [-1.14, 1.14]) {
      const pkt = new THREE.Mesh(pocketGeo, this.matDarkSteel);
      pkt.position.set(sx, 0.62, 0);
      grp.add(pkt);
    }
    // Dual hinged ribbed black plastic lids (one slightly ajar for realism)
    const lidL = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.09, 1.48), this.matDarkSteel);
    lidL.position.set(-0.56, 1.44, -0.02); lidL.rotation.x = 0.06;
    const lidR = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.09, 1.48), this.matDarkSteel);
    lidR.position.set(0.56, 1.47, -0.06); lidR.rotation.x = 0.16;
    // 4 heavy caster wheels underneath
    const wheelGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.07, 10);
    wheelGeo.rotateZ(Math.PI * 0.5);
    for (const wx of [-0.88, 0.88]) {
      for (const wz of [-0.52, 0.52]) {
        const w = new THREE.Mesh(wheelGeo, this.matTire);
        w.position.set(wx, 0.09, wz);
        grp.add(w);
      }
    }
    grp.add(lidL, lidR);
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    this.colliders.push({ minX: x - 1.2, maxX: x + 1.2, minZ: z - 0.9, maxZ: z + 0.9, maxY: 1.48 });
  }

  _addTransformerBox(x, z, rotY = 0) {
    const grp = new THREE.Group();
    const pad = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.20, 1.46), this.matConcreteLight);
    pad.position.y = 0.10;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.62, 1.16), this.matGalvSteel);
    cab.position.y = 1.01;
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.10, 1.28), this.matDarkSteel);
    roofCap.position.y = 1.85;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.18, 1.19), this.matHazardStripe);
    stripe.position.y = 1.56;
    // Double cabinet doors seam + stainless padlock handle
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.32, 0.03), this.matDarkSteel);
    seam.position.set(0, 0.92, 0.585);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.07), this.matDarkSteel);
    handle.position.set(0.12, 0.96, 0.60);
    grp.add(pad, cab, roofCap, stripe, seam, handle);
    // Side radiator cooling fins
    const finGeo = new THREE.BoxGeometry(0.12, 1.18, 0.05);
    for (let f = -4; f <= 4; f++) {
      for (const sx of [-0.79, 0.79]) {
        const fin = new THREE.Mesh(finGeo, this.matDarkSteel);
        fin.position.set(sx, 0.96, f * 0.10);
        grp.add(fin);
      }
    }
    // 3 ceramic HV insulator bushings on top
    const bushGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.28, 10);
    for (const bx of [-0.42, 0, 0.42]) {
      const b = new THREE.Mesh(bushGeo, this.matConcreteLight);
      b.position.set(bx, 2.02, -0.22);
      grp.add(b);
    }
    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    this.group.add(grp);
    this.colliders.push({ minX: x - 0.95, maxX: x + 0.95, minZ: z - 0.75, maxZ: z + 0.75, maxY: 1.95 });
  }

  // v9.0: ICONIC OLD RAILROAD YARD WATER TOWER built with real BRICK, TIMBER, WOOD STAVE & RUSTED METAL assets!
  _buildOldWaterTower(x, z) {
    const grp = new THREE.Group();

    const brickBase = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.3, 6.8), this.matBrick);
    brickBase.position.y = 1.15;
    grp.add(brickBase);
    const capSlab = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.28, 7.1), this.matConcreteLight);
    capSlab.position.y = 2.38;
    grp.add(capSlab);

    const legH = 8.4;
    const legOffsets = [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.56, legH, 0.56), this.matTimber);
      leg.position.set(lx, 2.5 + legH * 0.5, lz);
      grp.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.45, 0.76), this.matRustyRiveted);
      shoe.position.set(lx, 2.72, lz);
      grp.add(shoe);
    }
    for (const ty of [6.4, 10.6]) {
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.36, 0.36), this.matTimber);
      b1.position.set(0, ty, -2.4);
      const b2 = b1.clone(); b2.position.z = 2.4;
      const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 5.4), this.matTimber);
      b3.position.set(-2.4, ty, 0);
      const b4 = b3.clone(); b4.position.x = 2.4;
      grp.add(b1, b2, b3, b4);
    }
    for (const bz of [-2.4, 2.4]) {
      for (const sgn of [-1, 1]) {
        const brace = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.8, 0.24), this.matTimber);
        brace.position.set(0, 6.4, bz);
        brace.rotation.z = sgn * 0.68;
        grp.add(brace);
      }
    }

    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.64, 8.8, 14), this.matRustyRiveted);
    riser.position.y = 6.7;
    grp.add(riser);

    const deck = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 0.42, 20), this.matTimber);
    deck.position.y = 11.0;
    grp.add(deck);
    const catwalkRim = new THREE.Mesh(new THREE.CylinderGeometry(4.35, 4.35, 0.14, 20), this.matSteelGrating);
    catwalkRim.position.y = 11.24;
    grp.add(catwalkRim);

    const tankH = 5.6;
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.55, tankH, 24), this.matOldWood);
    tank.position.y = 11.2 + tankH * 0.5;
    grp.add(tank);

    for (let hIdx = 0; hIdx < 6; hIdx++) {
      const hy = 11.7 + hIdx * 0.92;
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(3.56, 0.075, 8, 28), this.matRustyRiveted);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = hy;
      grp.add(hoop);
    }

    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.25, 2.7, 24), this.matCorrugated);
    roof.position.y = 11.2 + tankH + 1.32;
    grp.add(roof);
    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.35, 0.9, 10), this.matRustyRiveted);
    finial.position.y = 11.2 + tankH + 2.85;
    grp.add(finial);

    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.6, 12), this.matRustyRiveted);
    spout.rotation.z = -1.15;
    spout.position.set(4.5, 10.6, 0);
    grp.add(spout);
    const spoutNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.1, 12), this.matDarkSteel);
    spoutNozzle.position.set(6.5, 9.2, 0);
    grp.add(spoutNozzle);

    for (const lx of [-0.32, 0.32]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 11.2, 8), this.matDarkSteel);
      rail.position.set(lx, 5.6, 3.55);
      grp.add(rail);
    }
    for (let ry = 0.6; ry <= 10.8; ry += 0.55) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.66, 6), this.matGalvSteel);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(0, ry, 3.55);
      grp.add(rung);
    }

    const beaconHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: 0xff6e28, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    beaconHalo.position.set(0, 11.2 + tankH + 3.4, 0);
    beaconHalo.scale.set(3.8, 3.8, 1);
    grp.add(beaconHalo);

    grp.position.set(x, 0, z);
    this.group.add(grp);
    this.colliders.push({ minX: x - 3.6, maxX: x + 3.6, minZ: z - 3.6, maxZ: z + 3.6, maxY: 18 });
  }

  // v10.2: Far-side Industrial Chain-Link Perimeter Fence with Wide-Open Double-Leaf Vehicle Gate!
  _addFarFenceWithOpenVehicleGate(minX, maxX, z, height = 4.4, gateHalfW = 9.2) {
    // Left & right perimeter fence wings
    if (minX < -gateHalfW - 0.5) this._addPerimeterFence(minX, z, -gateHalfW, z, height);
    if (maxX >  gateHalfW + 0.5) this._addPerimeterFence(gateHalfW, z, maxX, z, height);

    const pierMat = this.matDarkSteel || this.matSteel;
    const pipeMat = this.matGalvSteel || this.matSteel;
    const leafW = gateHalfW - 0.35;
    const leafH = height - 0.35;

    // Heavy structural steel gate piers + concrete-filled hazard bollards + wide-open swung gate leaves
    for (const side of [-1, 1]) {
      const px = side * gateHalfW;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.65, height + 1.15, 0.65), pierMat);
      pier.position.set(px, (height + 1.15) * 0.5, z);
      this.group.add(pier);
      this.colliders.push({ minX: px - 0.45, maxX: px + 0.45, minZ: z - 0.45, maxZ: z + 0.45, minY: 0, maxY: height + 1.1 });

      // Protective yellow/black bollard beside each gate pier
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 1.15, 14), this.matHazardStripe);
      bollard.position.set(px - side * 0.68, 0.575, z + 0.55);
      this.group.add(bollard);

      // Swung-open industrial chain-link vehicle gate leaf (pivoted wide open at ~102° into the yard!)
      const pivot = new THREE.Group();
      pivot.position.set(px, 0, z);
      pivot.rotation.y = side < 0 ? 1.72 : -1.72;
      const dir = -side;
      const meshTex = this.industrialFenceTex.clone();
      meshTex.needsUpdate = true;
      meshTex.repeat.set(Math.max(2, Math.round(leafW / 2.2)), 1);
      const leafMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(leafW, leafH),
        new THREE.MeshStandardMaterial({ map: meshTex, transparent: true, alphaTest: 0.16, side: THREE.DoubleSide, roughness: 0.36, metalness: 0.80 })
      );
      leafMesh.position.set(dir * (leafW * 0.5), leafH * 0.5 + 0.18, 0);
      pivot.add(leafMesh);
      // Round tubular steel perimeter frame & cross-brace around each gate leaf
      const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, leafW, 12), pipeMat);
      topBar.rotation.z = Math.PI * 0.5;
      topBar.position.set(dir * (leafW * 0.5), leafH + 0.18, 0);
      const botBar = topBar.clone(); botBar.position.y = 0.22;
      const endPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, leafH, 12), pipeMat);
      endPost.position.set(dir * leafW, leafH * 0.5 + 0.18, 0);
      const diagLen = Math.hypot(leafW, leafH);
      const diagBar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, diagLen, 10), pipeMat);
      diagBar.rotation.z = Math.atan2(leafH, leafW) * (dir > 0 ? 1 : -1) - Math.PI * 0.5;
      diagBar.position.set(dir * (leafW * 0.5), leafH * 0.5 + 0.18, 0);
      pivot.add(topBar, botBar, endPost, diagBar);
      this.group.add(pivot);
    }

    // Overhead Steel Clearance Gantry spanning the open vehicle gate
    const gantryW = gateHalfW * 2 + 0.8;
    const gantry = new THREE.Mesh(new THREE.BoxGeometry(gantryW, 0.42, 0.52), pierMat);
    gantry.position.set(0, height + 0.95, z);
    const hazardBar = new THREE.Mesh(new THREE.BoxGeometry(gantryW - 0.8, 0.22, 0.56), this.matHazardStripe);
    hazardBar.position.set(0, height + 0.68, z);
    this.group.add(gantry, hazardBar);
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

  _addPickup(type, x, z, y = 0, onSupport = false) {
    // v10.2: ZERO floating mid-air pickups! Every supply rests solidly on a shelf, workbench, or grounded wooden supply crate.
    let supportTopY = y;
    if (!onSupport) {
      const crateH = 0.54;
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.92, crateH, 0.72), this.matWoodCrate || this.matOldWood);
      crate.position.set(x, y + crateH * 0.5, z);
      crate.rotation.y = ((x * 13 + z * 7) % 10) * 0.04;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.76), this.matDarkSteel);
      trim.position.set(x, y + crateH - 0.03, z);
      trim.rotation.y = crate.rotation.y;
      this.group.add(crate, trim);
      supportTopY = y + crateH;
    }

    const grp = new THREE.Group();
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xb8c0c8, roughness: 0.30, metalness: 0.80 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x222528, roughness: 0.48, metalness: 0.62 });
    let halfH = 0.22;

    if (type === 'rifle_gl') {
      // Grounded 3D Scoped M4A1 Carbine + Underbarrel M203 40mm Grenade Launcher resting flat on workbench/crate!
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.075), darkMat);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.52, 10), metalMat);
      barrel.rotation.z = Math.PI * 0.5; barrel.position.set(0.42, 0.02, 0);
      const m203 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.34, 12), darkMat);
      m203.rotation.z = Math.PI * 0.5; m203.position.set(0.32, -0.045, 0);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.026, 0.22, 12), darkMat);
      scope.rotation.z = Math.PI * 0.5; scope.position.set(0.02, 0.105, 0);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.06), darkMat);
      stock.position.set(-0.32, -0.01, 0);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.04), darkMat);
      mag.position.set(0.08, -0.10, 0); mag.rotation.z = 0.18;
      const strapMat = new THREE.MeshStandardMaterial({ color: 0xffaa22, emissive: 0xff7700, emissiveIntensity: 0.45, roughness: 0.4 });
      const tag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.09), strapMat);
      tag.position.set(0.05, 0.055, 0);
      // Rest rifle flat on its side on top of the workbench/crate
      grp.add(receiver, barrel, m203, scope, stock, mag, tag);
      grp.rotation.x = Math.PI * 0.5;
      grp.rotation.z = 0.22;
      halfH = 0.06;
    } else if (type === 'medkit') {
      const caseMat = new THREE.MeshStandardMaterial({
        map: this._makeMedkitTex(), roughness: 0.34, metalness: 0.14, emissive: 0x381010, emissiveIntensity: 0.20,
      });
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.24), caseMat);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.022, 8, 16, Math.PI), darkMat);
      handle.position.set(0, 0.19, 0);
      const latchL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.26), metalMat);
      latchL.position.set(-0.18, 0.17, 0);
      const latchR = latchL.clone(); latchR.position.x = 0.18;
      grp.add(box, handle, latchL, latchR);
      halfH = 0.19;
    } else if (type === 'grenade') {
      const grenMat = new THREE.MeshStandardMaterial({ color: 0x3b4d32, roughness: 0.45, metalness: 0.35, emissive: 0x1e2816, emissiveIntensity: 0.22 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a844, roughness: 0.28, metalness: 0.82 });
      // Open wooden tray holding 3 frag grenades so they sit physically on the shelf/crate!
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.32), this.matOldWood);
      tray.position.y = -0.10;
      grp.add(tray);
      for (const ox of [-0.16, 0, 0.16]) {
        const gUnit = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), grenMat);
        body.scale.set(1, 1.18, 1);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.08, 10), brassMat);
        neck.position.y = 0.15;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 6, 12), metalMat);
        ring.position.set(-0.06, 0.16, 0);
        gUnit.add(body, neck, ring);
        gUnit.position.set(ox, 0.03, 0);
        grp.add(gUnit);
      }
      halfH = 0.14;
    } else {
      const ammoMat = new THREE.MeshStandardMaterial({
        map: this._makeAmmoTex(), roughness: 0.46, metalness: 0.45, emissive: 0x222614, emissiveIntensity: 0.20,
      });
      const oliveMat = new THREE.MeshStandardMaterial({ color: 0x36422c, roughness: 0.50, metalness: 0.45 });
      const can = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.38, 0.32), ammoMat);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.07, 0.36), oliveMat);
      lid.position.y = 0.20;
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.045), new THREE.MeshStandardMaterial({ color: 0xdcb04c, roughness: 0.3, metalness: 0.8 }));
      clasp.position.set(0.32, 0.12, 0);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 16, Math.PI), metalMat);
      handle.position.set(0, 0.24, 0);
      grp.add(can, lid, clasp, handle);
      halfH = 0.19;
    }

    grp.position.set(x, supportTopY + halfH, z);
    this.group.add(grp);
    this.pickups.push({ type, mesh: grp, x, y, z, collected: false });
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
    this.losBlockers = [];
    this.walkSurfaces = [];
    this.ladders = [];
    this.climbFences = [];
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

    this.fogBanks = [];
    if (stageIdx === 0) this._buildAshStreets(def);
    else if (stageIdx === 1) this._buildFoundryDistrict(def);
    else if (stageIdx === 2) this._buildRailYard(def);
    else if (stageIdx === 3) this._buildArmoredCars(def);
    else if (stageIdx === 4) this._buildArmoredCars(def);
    else this._buildLocomotive(def);
    this._buildVolumetricCloudFog(def, def.onTrain ? 14 : (stageIdx === 2 ? 24 : 58));

    // v8.0: Blue glowing portal cylinder REMOVED — replaced by real physical doorways, gates & throttle console!
    this.goalBeacon = null;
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

  // v8.0 MULTI-LEVEL ENTERABLE BUILDING (Ground Floor + Interior Staircase + 2nd Floor Balcony + Optional Rooftop Terrace!)
  _addEnterableBuilding(cx, cz, w, d, h1, label, accentHex, lootA = 'medkit', lootB = 'ammo', hasRooftop = false) {
    const wallT = 0.62;
    const doorW = 3.8;
    const doorH = 3.1;
    const hw = w / 2, hd = d / 2;
    const segZ = (d - doorW) / 2;
    const y2 = h1;        // 2nd floor height (3.9m)
    const y3 = h1 + 3.7;  // Rooftop height (7.6m)
    const faceDir = cx < 0 ? 1 : -1;

    // Ground floor slab (v10.0 weathered concrete tile floor instead of flat brown!)
    const fl = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.3, d - 0.3),
      this.matInteriorFloor || this.matConcreteLight
    );
    fl.rotation.x = -Math.PI / 2;
    fl.position.set(cx, 0.05, cz);
    this.group.add(fl);

    // Ground-floor North & South walls (minY: 0, maxY: y2)
    this._addBoxElev(w, y2, wallT, cx, y2 / 2, cz - hd, this.matRuin, true);
    this._addBoxElev(w, y2, wallT, cx, y2 / 2, cz + hd, this.matRuin, true);
    // Ground-floor West & East walls with wide walk-through doorways
    for (const side of [-1, 1]) {
      const wx = cx + side * hw;
      this._addBoxElev(wallT, y2, segZ, wx, y2 / 2, cz - (doorW / 2 + segZ / 2), this.matRuin, true);
      this._addBoxElev(wallT, y2, segZ, wx, y2 / 2, cz + (doorW / 2 + segZ / 2), this.matRuin, true);
      this._addBoxElev(wallT + 0.16, y2 - doorH, doorW + 0.2, wx, doorH + (y2 - doorH) / 2, cz, this.matSteel, false);
    }

    // --- v10.0 PROPER ARCHITECTURAL STAIRCASE: 5.5m run (~35 deg), clears wall with a REAL 3.6m upper landing & open top entry! ---
    const stairZMin = cz + hd - 2.95;
    const stairZMax = cz + hd - 0.55;
    const stairXMin = faceDir > 0 ? (cx - 2.9) : (cx - 2.6);
    const stairXMax = faceDir > 0 ? (cx + 2.6) : (cx + 2.9);
    // Railing ONLY on open-room side ('neg' = stairZMin) along the sloped stairs — NEVER blocking the upper landing!
    if (faceDir > 0) {
      this._addRampMesh(stairXMin, stairXMax, stairZMin, stairZMax, 0, y2, 'x', this.matDarkSteel, true, 'neg');
    } else {
      this._addRampMesh(stairXMin, stairXMax, stairZMin, stairZMax, y2, 0, 'x', this.matDarkSteel, true, 'neg');
    }

    // --- 2ND FLOOR WALKABLE SLAB (leaves South stairwell cutout open!) + REAL 3.6m UPPER LANDING ---
    const slab2ZMin = cz - hd + 0.3;
    const slab2ZMax = cz + hd - 3.05;
    const slab2D = slab2ZMax - slab2ZMin;
    const slab2CZ = (slab2ZMin + slab2ZMax) * 0.5;
    this._addBoxElev(w - 0.2, 0.34, slab2D, cx, y2 - 0.17, slab2CZ, this.matConcreteLight, false);
    this._addWalkSurface(cx - hw + 0.2, cx + hw - 0.2, slab2ZMin, slab2ZMax, y2);
    // Real spacious upper landing platform (3.6m x 2.65m) flush at y = y2 connecting top tread to 2nd floor & balcony!
    const landXMin = faceDir > 0 ? (stairXMax - 0.08) : (cx - hw + 0.30);
    const landXMax = faceDir > 0 ? (cx + hw - 0.30) : (stairXMin + 0.08);
    const landW = Math.max(2.6, landXMax - landXMin);
    // Diamond-plate steel upper landing platform flush at y = y2
    this._addBoxElev(landW, 0.34, 2.65, (landXMin + landXMax) * 0.5, y2 - 0.17, cz + hd - 1.72, this.matDiamondPlate || this.matConcreteLight, false);
    this._addWalkSurface(landXMin - 0.12, landXMax + 0.12, cz + hd - 3.15, cz + hd - 0.38, y2);
    // Smooth round tubular galvanized steel pipe safety guardrail along the 2nd-floor stairwell drop edge (leaving landing 100% OPEN!)
    const guardXMin = faceDir > 0 ? (cx - hw + 0.45) : (stairXMin + 0.15);
    const guardXMax = faceDir > 0 ? (stairXMax - 0.15) : (cx + hw - 0.45);
    const guardLen = Math.max(1.0, guardXMax - guardXMin);
    const guardCX = (guardXMin + guardXMax) * 0.5;
    const gRailMat = this.matGalvSteel || this.matSteel;
    const gTop = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, guardLen, 16), gRailMat);
    gTop.rotation.z = Math.PI * 0.5;
    gTop.position.set(guardCX, y2 + 0.94, slab2ZMax);
    const gMid = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, guardLen, 14), gRailMat);
    gMid.rotation.z = Math.PI * 0.5;
    gMid.position.set(guardCX, y2 + 0.50, slab2ZMax);
    const gElbowGeo = new THREE.SphereGeometry(0.046, 12, 10);
    const gFlangeGeo = new THREE.CylinderGeometry(0.072, 0.078, 0.042, 12);
    this.group.add(gTop, gMid);
    for (const px of [guardXMin, guardCX, guardXMax]) {
      const gp = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.96, 14), gRailMat);
      gp.position.set(px, y2 + 0.48, slab2ZMax);
      const ge = new THREE.Mesh(gElbowGeo, gRailMat);
      ge.position.set(px, y2 + 0.94, slab2ZMax);
      const gf = new THREE.Mesh(gFlangeGeo, this.matDarkSteel);
      gf.position.set(px, y2 + 0.02, slab2ZMax);
      this.group.add(gp, ge, gf);
    }

    // v9.7: Exterior climbable steel ladder right on the street-facing wall climbing up to the 2nd-floor balcony!
    this._addLadder(cx + faceDir * (hw + 0.22), cz - hd + 1.15, 0, y2, 'x', faceDir);
    if (hasRooftop) {
      this._addLadder(cx + faceDir * (hw + 0.22), cz + hd - 1.15, y2, y3, 'x', faceDir);
    }

    // Street-facing open Tactical Balcony extending 2.4m toward the avenue!
    const balcW = 2.4;
    const balcX = cx + faceDir * (hw + balcW * 0.5);
    this._addBoxElev(balcW, 0.34, d - 1.0, balcX, y2 - 0.17, cz, this.matConcreteLight, false);
    this._addWalkSurface(balcX - balcW * 0.5 - 0.4, balcX + balcW * 0.5, cz - hd + 0.5, cz + hd - 0.5, y2);
    // Waist-high tactical parapet cover along balcony outer edge (allows shooting down onto street!)
    this._addBoxElev(0.32, 1.05, d - 1.0, cx + faceDir * (hw + balcW - 0.16), y2 + 0.52, cz, this.matConcreteLight, true);
    this._addBoxElev(balcW, 1.05, 0.32, balcX, y2 + 0.52, cz - hd + 0.6, this.matConcreteLight, true);
    this._addBoxElev(balcW, 1.05, 0.32, balcX, y2 + 0.52, cz + hd - 0.6, this.matConcreteLight, true);

    // 2nd-floor North, South & Back exterior walls (minY: y2, maxY: y3 — Street side is OPEN onto balcony!)
    const f2H = y3 - y2;
    this._addBoxElev(w, f2H, wallT, cx, y2 + f2H / 2, cz - hd, this._makeUpperFacadeMat(), true);
    this._addBoxElev(w, f2H, wallT, cx, y2 + f2H / 2, cz + hd, this._makeUpperFacadeMat(), true);
    this._addBoxElev(wallT, f2H, d, cx - faceDir * hw, y2 + f2H / 2, cz, this._makeUpperFacadeMat(), true);
    // Street-side pillars framing the open balcony overlook
    this._addBoxElev(wallT, f2H, 2.2, cx + faceDir * hw, y2 + f2H / 2, cz - hd + 1.1, this._makeUpperFacadeMat(), true);
    this._addBoxElev(wallT, f2H, 2.2, cx + faceDir * hw, y2 + f2H / 2, cz + hd - 1.1, this._makeUpperFacadeMat(), true);

    // --- OPTIONAL 3RD LEVEL: ROOFTOP OVERLOOK TERRACE (y = y3 = 7.6m) ---
    if (hasRooftop) {
      const rStairZMin = cz - hd + 0.55;
      const rStairZMax = cz - hd + 2.85;
      // Railing ONLY on inner drop side ('pos' = rStairZMax), leaving the 3.6m rooftop landing 100% open!
      if (faceDir > 0) {
        this._addRampMesh(stairXMin, stairXMax, rStairZMin, rStairZMax, y2, y3, 'x', this.matDarkSteel, true, 'pos');
      } else {
        this._addRampMesh(stairXMin, stairXMax, rStairZMin, rStairZMax, y3, y2, 'x', this.matDarkSteel, true, 'pos');
      }
      // Roof slab leaving north stairwell cutout open
      const roofZMin = cz - hd + 3.0;
      const roofZMax = cz + hd;
      this._addBoxElev(w + 0.4, 0.42, roofZMax - roofZMin, cx, y3 - 0.21, (roofZMin + roofZMax) * 0.5, this.matRuin, false);
      this._addWalkSurface(cx - hw, cx + hw, roofZMin, roofZMax, y3);
      // Spacious 3.6m rooftop landing pad flush at y3 connecting top tread to roof deck
      this._addBoxElev(landW, 0.42, 2.65, (landXMin + landXMax) * 0.5, y3 - 0.21, cz - hd + 1.72, this.matRuin, false);
      this._addWalkSurface(landXMin - 0.2, landXMax + 0.2, cz - hd + 0.38, cz - hd + 3.15, y3);
      // Low rooftop parapet walls & HVAC tactical cover
      this._addBoxElev(0.38, 1.05, d, cx + faceDir * (hw - 0.15), y3 + 0.52, cz, this.matConcreteLight, true);
      this._addBoxElev(0.38, 1.05, d, cx - faceDir * (hw - 0.15), y3 + 0.52, cz, this.matConcreteLight, true);
      this._addBoxElev(w, 1.05, 0.38, cx, y3 + 0.52, cz + hd - 0.15, this.matConcreteLight, true);
      this._addBoxElev(w, 1.05, 0.38, cx, y3 + 0.52, cz - hd + 0.15, this.matConcreteLight, true);
      this._addBoxElev(1.8, 1.15, 1.6, cx - faceDir * 1.4, y3 + 0.58, cz + 1.4, this.matSteel, true);
      this._addPickup('grenade', cx + faceDir * 2.2, cz + 2.2, y3);
    } else {
      // Closed roof cap + decorative upper facade crown
      this._addBoxElev(w + 0.4, 0.5, d + 0.4, cx, y3 + 0.2, cz, this.matRuin, false);
      this._addBoxElev(w, 3.8, d, cx, y3 + 2.1, cz, this._makeUpperFacadeMat(), false);
    }

    // Glowing Street-Facing Neon Sign
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.3),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex(label, accentHex), side: THREE.DoubleSide })
    );
    signMesh.position.set(cx + faceDir * (hw + balcW + 0.12), y2 + 0.55, cz);
    signMesh.rotation.y = faceDir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.group.add(signMesh);

    // Overhead interior warm halo (ZERO PointLights!)
    const intHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.warmHaloTex, color: new THREE.Color(accentHex).getHex(), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    intHalo.position.set(cx, y2 - 0.55, cz);
    intHalo.scale.set(5.8, 4.2, 1);
    this.group.add(intHalo);

    // Ground-floor interior furnishings (keeping center doorway & South stair lane clear!)
    this._addWarehouseShelf(cx - 1.2, cz - hd + 1.05, 0, 3.6);
    this._addWoodenCrate(cx - hw + 1.5, 0, cz - hd + 3.0, 1.15, 1.05, 1.15, 0.12, true, true);
    this._addCardboardBox(cx - hw + 1.5, 1.05, cz - hd + 3.0, 0.62, 0.52, 0.58, -0.2);
    this._addPropBarrel(cx + hw - 1.6, cz - hd + 2.8, 0x2c4b6e, true);
    // v10.0 Detailed Industrial Workbench (steel legs, lower shelf, thick timber top & red toolbox!)
    {
      const bx = cx + faceDir * 1.8, bz = cz - hd + 3.4;
      const wb = new THREE.Group();
      const topSlab = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.09, 1.04), this.matOldWood);
      topSlab.position.y = 0.90;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.30, 0.06, 1.08), this.matDarkSteel);
      trim.position.y = 0.84;
      const lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.05, 0.90), this.matGalvSteel);
      lowerShelf.position.y = 0.26;
      const legGeo = new THREE.BoxGeometry(0.08, 0.86, 0.08);
      for (const lx of [-1.04, 1.04]) {
        for (const lz of [-0.44, 0.44]) {
          const leg = new THREE.Mesh(legGeo, this.matDarkSteel);
          leg.position.set(lx, 0.43, lz);
          wb.add(leg);
        }
      }
      const tbox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.26, 0.28), this.matBarrelRed);
      tbox.position.set(-0.55, 1.07, -0.14);
      const tHandle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.04), this.matGalvSteel);
      tHandle.position.set(-0.55, 1.22, -0.14);
      wb.add(topSlab, trim, lowerShelf, tbox, tHandle);
      wb.position.set(bx, 0, bz);
      this.group.add(wb);
      this.colliders.push({ minX: bx - 1.15, maxX: bx + 1.15, minZ: bz - 0.55, maxZ: bz + 0.55, minY: 0, maxY: 0.96 });
      this.coverNodes.push({ x: bx, z: bz - 1.25, occupied: false });
    }

    // v10.2 Grounded interior pickups: lootA rests directly ON the steel workbench (y=0.945), bonus supply on the shelf (y=1.08), lootB on a 2nd-floor crate!
    const wbX = cx + faceDir * 1.8, wbZ = cz - hd + 3.4;
    if (lootA) this._addPickup(lootA, wbX + 0.38, wbZ, 0.945, true);
    // Stock the warehouse shelf with grounded tactical supplies too!
    const shelfItem = (label === 'MERCY CLINIC' || label === 'ASHFALL DINER') ? 'medkit' : (lootA === 'grenade' ? 'ammo' : 'grenade');
    this._addPickup(shelfItem, cx - 1.2, cz - hd + 1.05, 1.06, true);
    if (lootB) this._addPickup(lootB, cx + faceDir * 2.2, cz - 1.2, y2, false);
  }

  _buildAshStreets(def) {
    this.worldBounds = { minX: -45.5, maxX: 45.5, minZ: -def.length + 10, maxZ: 10.5 };

    this.matAsphalt.roughness = 0.56;
    this.matAsphalt.metalness = 0.14;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(260, def.length + 140), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    // Crisp painted avenue lane stripes & 8 cross-street intersections
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xdcb448, transparent: true, opacity: 0.62 });
    for (let sz = 4; sz > -def.length + 14; sz -= 8) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 3.6), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.025, sz);
      this.group.add(dash);
    }
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xd8d8d0, transparent: true, opacity: 0.36 });
    for (const cz of [-48, -100, -152, -204, -256, -308, -360, -404]) {
      for (let cx = -8; cx <= 8; cx += 2.2) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.4), crossMat);
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(cx, 0.028, cz);
        this.group.add(bar);
      }
    }

    // 14 MULTI-LEVEL ENTERABLE BUILDINGS (7 West Block, 7 East Block — 2nd Floor Balconies & Rooftop Terraces!)
    const bldgs = [
      [-21.5,  -22, 'MERCY CLINIC',      '#46f0a8', 'medkit',  'ammo',    false],
      [ 21.5,  -22, 'IRONWORKS SUPPLY',  '#ff9b38', 'rifle_gl', 'grenade', false],
      [-21.5,  -74, 'ASHFALL DINER',     '#ff5c48', 'medkit',  'grenade', true],
      [ 21.5,  -74, 'TRANSIT PRECINCT',  '#52b8ff', 'ammo',    'grenade', false],
      [-21.5, -126, 'CINDER GARAGE',     '#ffaa30', 'ammo',    'medkit',  false],
      [ 21.5, -126, 'RAIL DISPATCH',     '#62f2b4', 'medkit',  'grenade', true],
      [-21.5, -178, 'CALDERA WAREHOUSE', '#ff9436', 'ammo',    'grenade', false],
      [ 21.5, -178, 'FOUNDRY DEPOT',     '#ff5a42', 'medkit',  'ammo',    true],
      [-21.5, -230, 'UNION HARDWARE',    '#58c8ff', 'grenade', 'medkit',  false],
      [ 21.5, -230, 'FREIGHT OFFICE',    '#62f2b4', 'ammo',    'medkit',  false],
      [-21.5, -282, 'APEX GARAGE',       '#ff9b38', 'medkit',  'ammo',    true],
      [ 21.5, -282, 'CALDERA ARMORY',    '#ff5c48', 'grenade', 'ammo',    false],
      [-21.5, -334, 'YARD CONTROL',      '#52b8ff', 'ammo',    'medkit',  false],
      [ 21.5, -334, 'EXPRESS DEPOT',     '#46f0a8', 'medkit',  'grenade', true],
    ];
    for (const [bx, bz, lbl, col, lA, lB, roof] of bldgs) {
      this._addEnterableBuilding(bx, bz, 13.0, 17.0, 3.9, lbl, col, lA, lB, roof);
    }

    // v9.0: Expand playable bounds so players can go around the BACK of buildings right to the cliff-edge fence!
    // v10.0: Allow climbing OVER perimeter fences onto the outer cliffside overlook shelf & back!
    // v10.3: Generous ~30m walkable perimeter outside all side/front/far fences & past the open vehicle gate
    this.worldBounds = { minX: -95.0, maxX: 95.0, minZ: -def.length - 28, maxZ: 38.0 };

    // v9.2 Diversified Industrial Buildings (Brick Factories, Quonset Hangars, Timber/Iron Mills & Control Towers!)
    let s1Idx = 0;
    for (let z = -14; z > -def.length + 20; z -= 44, s1Idx++) {
      const hL = 12 + ((s1Idx * 5) % 9);
      const hR = 13 + ((s1Idx * 7) % 9);
      this._addDiversifiedStructure(-48.0, z, 11.0, hL, 22.0, s1Idx);
      this._addDiversifiedStructure( 48.0, z, 11.0, hR, 22.0, s1Idx + 2);
    }
    // v9.3 Tactful Industrial Branding & Weathered Posters in Ash District (never cluttered)
    this._addIndustrialSignage(-42.2, 6.4, -26, 5.0, 5.0, Math.PI * 0.5, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.28 });
    this._addIndustrialSignage( 42.2, 6.4, -188, 5.2, 5.2, -Math.PI * 0.5, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.28 });
    this._addIndustrialSignage( 42.2, 3.6, -54, 3.0, 4.4, -Math.PI * 0.5, './assets/textures/ads/ad_pronome_poster.jpg');
    this._addIndustrialSignage(-42.2, 3.6, -92, 3.0, 4.4, Math.PI * 0.5, './assets/textures/ads/ad_glass_labyrinth.jpg');
    this._addIndustrialSignage( 25.0, 8.6, -78, 9.2, 5.2, -0.28, './assets/textures/ads/ad_mge_billboard.jpg', { scaffold: true, emissiveIntensity: 0.30 });
    // Overhead steel pipe bridges spanning Ash Avenue
    for (const pz of [-54, -144, -238, -338]) {
      this._addPipeBridge(-15.5, 15.5, pz, 8.8);
    }
    // Diversified Shipping Containers (4 colors, some double-stacked), Silos, Wooden Pallets, Sandbags, Dumpsters & Transformers
    const contTints = [0xffffff, 0xc86446, 0x7a8a5e, 0xc8a248];
    this._addShippingContainer(-11.2, -38,  0.14, contTints[0], 6.0, 0);
    this._addShippingContainer( 11.5, -88, -0.18, contTints[1], 6.0, 0);
    this._addShippingContainer( 11.5, -88, -0.12, contTints[2], 6.0, 2.66); // double-stacked!
    this._addShippingContainer(-11.6, -172, 0.08, contTints[3], 6.2, 0);
    this._addShippingContainer( 11.2, -262,-0.10, contTints[0], 6.2, 0);
    this._addShippingContainer(-10.8, -350, 0.16, contTints[1], 6.0, 0);
    // v10.2: No water-tower-like silos in the first street district — keep industrial freight containers here; water tower stands next to the train yard!
    this._addShippingContainer(-36.0, -122, 0.12, contTints[2], 6.2, 0);
    this._addShippingContainer( 36.0, -214,-0.15, contTints[1], 6.2, 0);
    this._addShippingContainer(-36.0, -342, 0.08, contTints[3], 6.2, 0);
    for (const [px, pz, r] of [[-7.2, -16, 0.3], [7.8, -42, -0.2], [-6.8, -118, 0.15], [7.4, -196, -0.35], [-7.0, -284, 0.2], [7.2, -368, -0.1]]) {
      this._addWoodenPallets(px, pz, 4, r);
    }
    for (const [sx, sz, r] of [[-4.2, -82, 0.12], [4.5, -140, -0.14], [-3.8, -234, 0.1], [4.2, -310, -0.12]]) {
      this._addSandbagWall(sx, sz, 3.4, r);
    }
    this._addDumpster(10.8, -18, 0.1);
    this._addTransformerBox(-10.8, -64, 0);
    this._addDumpster(-10.6, -148, -0.12);
    this._addTransformerBox(10.8, -226, 0.08);
    this._addDumpster(10.5, -316, 0.14);

    // v9.0: Real Barbed-Wire Chain-Link Fence moved to the OPPOSITE (CLIFF) SIDE of the buildings blocking off the cliff edge!
    this._addPerimeterFence(-63.5,  11.5, -63.5, -def.length + 10, 4.4);
    this._addPerimeterFence( 63.5,  11.5,  63.5, -def.length + 10, 4.4);
    this._addPerimeterFence(-63.5,  11.5,  63.5,  11.5,            4.4);
    // v10.2: Complete far-side perimeter fence with a wide-open double-leaf industrial vehicle gate across Ash Avenue!
    this._addFarFenceWithOpenVehicleGate(-63.5, 63.5, -def.length + 10, 4.4, 9.2);
    // v10.0 Tactical Climbable Alley & Lot Chain-Link Fences (climb up & jump off to the other side to flank!)
    this._addPerimeterFence(-34.0, -48.0, -28.2, -48.0, 2.75);
    this._addPerimeterFence( 28.2, -100.0, 34.0, -100.0, 2.75);
    this._addPerimeterFence(-34.0, -204.0, -28.2, -204.0, 2.75);
    this._addCliffDropEdge(-63.8, 12, -def.length + 10, -1);
    this._addCliffDropEdge( 63.8, 12, -def.length + 10,  1);

    // v9.0: Wet reflective puddles & industrial factory props throughout the district
    for (const [px, pz, rx, rz] of [
      [-3.5, -24, 3.8, 2.5], [4.2, -58, 3.4, 2.2], [-2.8, -104, 4.4, 2.8], [3.6, -158, 3.6, 2.4],
      [-4.0, -212, 4.0, 2.6], [3.2, -268, 3.8, 2.5], [-3.4, -326, 4.2, 2.8], [2.6, -384, 3.8, 2.4],
    ]) {
      this._addWetPuddle(px, pz, rx, rz, pz * 0.1);
    }
    this._addIndustrialProp('prop_steam_chimney.png', -34.0, 0, -48,  6.5, 14.0, 0.2, true);
    this._addIndustrialProp('prop_coal_chute.png',     34.5, 0, -98,  6.8,  8.5, -0.3, true);
    this._addIndustrialProp('prop_fuel_pump.png',     -34.0, 0, -162, 5.2,  6.0, 0.1, true);
    this._addIndustrialProp('prop_switch_tower.png',   34.0, 0, -236, 6.2,  9.5, -0.2, true);
    this._addIndustrialProp('prop_steam_chimney.png', -34.0, 0, -310, 6.5, 14.0, 0.3, true);
    this._addIndustrialProp('prop_flak_crate.png',     12.2, 0, -184, 2.6,  2.2, 0.4, true);

    // Streetlamps along intersections & alleys (using additive halos — zero extra PointLights!)
    for (const z of [-44, -96, -148, -200, -252, -304, -356, -400]) {
      this._addStreetLamp(-11.4, z,  1);
      this._addStreetLamp( 11.4, z - 8, -1);
      this._addStreetLamp(-38.5, z - 4, 1);
      this._addStreetLamp( 38.5, z - 10, -1);
    }

    // v9.5 Hybrid photorealistic pines + overgrown roadside ferns & wasteland scrub lining intersections & curbs!
    const treeSpecies = ['tree_real_woodland_pine.png', 'tree_oak_real.png', 'tree_real_woodland_pine.png', 'tree_birch_real.png'];
    for (let i = 0, tz = -44; tz >= -404; tz -= 44, i++) {
      this._addFoliageTree(treeSpecies[i % 4], -11.8, tz, 9.6 + (i % 3) * 1.1);
      this._addFoliageTree(treeSpecies[(i + 1) % 4], 11.8, tz, 9.4 + ((i + 1) % 3) * 1.1);
      this._addUnderstoryBrush(i % 2 === 0 ? 'foliage_real_forest_shrub.png' : 'prop_wasteland_scrub_real.png', -11.4, tz + 2.4, 1.55);
      this._addUnderstoryBrush(i % 2 === 1 ? 'foliage_real_forest_shrub.png' : 'prop_wasteland_scrub_real.png',  11.4, tz - 2.2, 1.45);
    }
    // Overgrown curb cracks & ruined building foundation scrub along the avenue
    for (let sz = -26; sz >= -412; sz -= 22) {
      const side = (Math.abs(sz) % 44 === 0) ? -1 : 1;
      const brushTex = (Math.abs(sz) % 66 === 0) ? 'foliage_real_forest_shrub.png' : 'prop_wasteland_scrub_real.png';
      this._addUnderstoryBrush(brushTex, side * (12.4 + (Math.abs(sz) % 3) * 0.6), sz, 1.25 + (Math.abs(sz) % 3) * 0.25);
    }

    // --- BREACHED ARMORED RAIL YARD GATE AT Z = -426 (Replaces Blue Glowing Cylinder!) ---
    const gateZ = -def.length + 12;
    this._addCylinder(1.1, 1.3, 9.0, -6.6, 4.5, gateZ, this.matSteel, true, false, 20);
    this._addCylinder(1.1, 1.3, 9.0,  6.6, 4.5, gateZ, this.matSteel, true, false, 20);
    this._addBox(42, 7.8, 2.4, -27.6, 3.9, gateZ, this.matSteel, true);
    this._addBox(42, 7.8, 2.4,  27.6, 3.9, gateZ, this.matSteel, true);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.95, 14, 28, Math.PI), this.matSteel);
    arch.position.set(0, 7.5, gateZ);
    this.group.add(arch);
    const gateSign = new THREE.Mesh(
      new THREE.PlaneGeometry(9.2, 1.8),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('RAIL YARD GATE • BREACH', '#46f0a8'), side: THREE.DoubleSide })
    );
    gateSign.position.set(0, 6.2, gateZ + 0.95);
    this.group.add(gateSign);
    // Warm gate flood halo + 1 key PointLight (keeps Stage 1 total PointLights <= 2!)
    const gateLight = new THREE.PointLight(0x46f0a8, 7.5, 28, 1.4);
    gateLight.position.set(0, 4.6, gateZ + 2.5);
    this.group.add(gateLight);

    // --- 22 PHOTOREALISTIC 360-DEGREE VEHICLES (Police, Rescue 4x4, Civilian Sedan + 5 Fury War-Rigs!) ---
    const vehicles = [
      [-4.6,  -16,  0.22, 0, false], // Police Interceptor Cruiser right ahead at start!
      [ 4.8,  -34, -0.26, 1, false], // Emergency Rescue 4x4 Pickup Truck
      [-4.8,  -56,  0.18, 2, false], // Civilian Slate-Blue Sedan
      [ 4.6,  -84, -0.22, 3, true],  // Fury War-Rig #0 (burning!)
      [-34.0, -48,  1.48, 2, false], // Alley Civilian Sedan
      [ 34.0, -96, -1.52, 4, true],  // Alley Fury War-Rig #1
      [-4.8, -114,  0.24, 5, false], // Fury War-Rig #2
      [ 4.8, -142, -0.18, 0, true],  // Police Interceptor Cruiser
      [-4.6, -170,  0.20, 6, false], // Fury War-Rig #3
      [ 4.8, -198, -0.25, 1, false], // Rescue 4x4 Pickup
      [-34.0,-152,  0.42, 7, true],  // Alley Fury War-Rig #4
      [ 34.0,-204, -1.35, 0, false], // Alley Police Cruiser
      [-4.8, -226,  0.18, 7, true],  // Fury War-Rig #4
      [ 4.8, -254, -0.22, 2, false], // Civilian Sedan
      [-4.6, -282,  0.25, 3, false], // Fury War-Rig #0
      [ 4.8, -310, -0.18, 1, true],  // Rescue 4x4 Pickup
      [-34.0,-256,  1.40, 5, false], // Alley Fury War-Rig #2
      [ 34.0,-312, -1.45, 6, true],  // Alley Fury War-Rig #3
      [-4.8, -338,  0.20, 0, false], // Police Interceptor Cruiser
      [ 4.8, -366, -0.24, 4, true],  // Fury War-Rig #1
      [-4.6, -392,  0.16, 2, false], // Civilian Sedan
      [ 4.6, -408, -0.18, 7, true],  // Fury War-Rig #4 guarding the Rail Yard Gate!
    ];
    for (const [vx, vz, vr, vIdx, vBurn] of vehicles) {
      this._addRoundedVehicle(vx, vz, vr, vIdx, vBurn);
    }

    // Freight Plaza Crate & Barrel Clusters (Z = -370..-416)
    this._addWoodenCrate(-8.5, 0, -378, 1.3, 1.2, 1.3, 0.15, true, true);
    this._addWoodenCrate(-8.5, 1.2, -378, 1.0, 0.9, 1.0, -0.2, false);
    this._addPropBarrel(-6.8, -380, 0x2c4b6e, true);
    this._addWoodenCrate( 8.2, 0, -396, 1.4, 1.2, 1.2, -0.1, true, true);
    this._addPropBarrel( 6.6, -395, 0x4b5c3b, true);

    // Concrete Jersey Barriers
    for (const [bx, bz, bl, br] of [
      [ 3.6, -24, 4.0,  0.12], [-0.8, -66, 4.4, -0.08], [ 4.2, -104, 4.2,  0.15],
      [-2.6, -156, 4.4, -0.10], [ 2.2, -210, 4.0,  0.08], [-3.2, -264, 4.2, -0.12],
      [ 3.0, -322, 4.2,  0.10], [-2.0, -376, 4.4, -0.08], [ 2.4, -412, 4.0,  0.06],
      [-34.5, -72, 3.8, 0.25], [34.5, -124, 3.8, -0.22], [34.5, -236, 3.8, 0.18], [-34.5, -330, 3.8, -0.18],
    ]) {
      this._addJerseyBarrier(bx, bz, bl, br);
    }

    // Shootable Red Fuel Barrels
    for (const [fx, fz] of [
      [2.4, -27], [-3.8, -46], [-32.5, -36], [32.5, -62], [3.2, -92], [-1.8, -128],
      [-32.5, -138], [32.5, -172], [4.0, -186], [-3.2, -218], [2.6, -258],
      [-3.4, -296], [3.8, -334], [-2.6, -372], [3.0, -404],
    ]) {
      this._addFuelBarrel(fx, fz);
    }

    // Burning street fires
    for (const [fx, fz] of [[-8.4, -50], [8.4, -132], [-8.2, -214], [8.6, -298], [-8.4, -382]]) {
      this._addFirePlume(fx, 0.0, fz, 2.9, 10);
    }

    // Street & Alley Pickups
    for (const [pt, px, pz] of [
      ['ammo', -6.8, -36], ['grenade', 6.4, -68], ['medkit', 6.5, -112],
      ['ammo', -35.5, -88], ['grenade', 35.5, -134], ['ammo', -6.2, -164],
      ['medkit', 6.0, -214], ['grenade', -6.4, -264], ['ammo', 6.2, -314],
      ['medkit', -5.6, -364], ['grenade', 5.8, -408],
    ]) {
      this._addPickup(pt, px, pz, 0);
    }
  }

  // v9.0 NEW ACT 2: SMELTER & FOUNDRY YARDS
  _buildFoundryDistrict(def) {
    // v10.3: Generous ~30m walkable perimeter outside all fences & past the open vehicle gate
    this.worldBounds = { minX: -78.0, maxX: 78.0, minZ: -def.length - 28, maxZ: 38.0 };
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(220, def.length + 140), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 10);
    this.group.add(floor);

    let fIdx = 0;
    for (let z = -22; z > -def.length + 28; z -= 42, fIdx++) {
      this._addDiversifiedStructure(-28, z, 12, 10.5 + (fIdx % 3) * 2.5, 24, fIdx);
      this._addDiversifiedStructure( 28, z, 12, 11.5 + ((fIdx + 1) % 3) * 2.5, 24, fIdx + 1);
    }
    // v9.3 Tactful Foundry Yards Moonskai Labs Industrial Plaque & Weathered Posters
    this._addIndustrialSignage(-21.8, 5.8, -46, 4.8, 4.8, Math.PI * 0.5, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.26 });
    this._addIndustrialSignage( 21.8, 4.8, -148, 5.2, 3.2, -Math.PI * 0.5, './assets/textures/ads/ad_mge_billboard.jpg', { emissiveIntensity: 0.26 });
    this._addIndustrialSignage(-21.8, 3.5, -152, 3.0, 4.4, Math.PI * 0.5, './assets/textures/ads/ad_pronome_poster.jpg');
    if (false) {
      if (fIdx % 2 === 0) this._addPipeBridge(-22, 22, z, 8.6);
    }
    this._addIndustrialSilo(-16.5, -62, 2.8, 12.5);
    this._addIndustrialSilo( 16.5, -168, 3.0, 13.5);
    this._addIndustrialSilo(-16.5, -288, 2.9, 12.0);
    this._addShippingContainer(-11.5, -34, 0.12, 0xffffff, 6.2, 0);
    this._addShippingContainer( 11.5, -124,-0.14, 0xc86446, 6.2, 0);
    this._addShippingContainer(-11.5, -220, 0.08, 0x7a8a5e, 6.2, 0);
    this._addShippingContainer( 11.5, -318,-0.10, 0xc8a248, 6.2, 0);
    for (const [px, pz] of [[-7.5, -52], [7.5, -104], [-7.5, -184], [7.5, -264], [-7.5, -352]]) {
      this._addWoodenPallets(px, pz, 4, pz * 0.05);
      this._addSandbagWall(-px * 0.7, pz - 18, 3.4, 0.1);
    }
    this._addDumpster(10.5, -22, 0.15);
    this._addTransformerBox(-10.5, -142, 0);

    // Real barbed-wire fence on the OPPOSITE (cliff) side of the smelter halls!
    this._addPerimeterFence(-47.0, 11.5, -47.0, -def.length + 10, 4.4);
    this._addPerimeterFence( 47.0, 11.5,  47.0, -def.length + 10, 4.4);
    this._addPerimeterFence(-47.0, 11.5,  47.0,  11.5,            4.4);
    this._addFarFenceWithOpenVehicleGate(-47.0, 47.0, -def.length + 10, 4.4, 9.0);
    this._addPickup('rifle_gl', -6.8, -28, 0, false);
    this._addCliffDropEdge(-47.5, 12, -def.length + 10, -1);
    this._addCliffDropEdge( 47.5, 12, -def.length + 10,  1);

    for (const [px, pz] of [[-14, -40], [14, -92], [-14, -150], [14, -210], [-14, -270], [14, -330]]) {
      this._addIndustrialProp(px < 0 ? 'prop_steam_chimney.png' : 'prop_coal_chute.png', px, 0, pz, 6.4, 12.5, px < 0 ? 0.2 : -0.2, true);
    }
    this._addIndustrialProp('prop_fuel_pump.png',    -12, 0, -118, 5.2, 6.0, 0.2, true);
    this._addIndustrialProp('prop_switch_tower.png',  13, 0, -245, 6.0, 9.2, -0.2, true);
    this._addIndustrialProp('prop_flak_crate.png',    -7, 0, -195, 2.8, 2.2, 0.3, true);
    this._addIndustrialProp('prop_flak_crate.png',     7, 0, -310, 2.8, 2.2, -0.4, true);

    for (let z = -30; z > -def.length + 30; z -= 48) {
      this._addWetPuddle((z % 96 === 0) ? -3.2 : 3.4, z, 4.2, 2.8, z * 0.05);
      this._addJerseyBarrier((z % 96 === 0) ? 4.5 : -4.5, z - 12, 4.2, 0.12);
      this._addFuelBarrel((z % 96 === 0) ? -5.0 : 5.0, z - 20);
      this._addFirePlume((z % 96 === 0) ? -9.5 : 9.5, 0.0, z - 8, 2.7, 10);
      this._addStreetLamp(-11.8, z, 1);
      this._addStreetLamp( 11.8, z - 14, -1);
    }
    this._addRoundedVehicle(-3.2, -68,  0.22, 3, true);
    this._addRoundedVehicle( 3.6, -158, -0.18, 0, false);
    this._addRoundedVehicle(-3.0, -252,  0.25, 5, true);
    this._addRoundedVehicle( 3.4, -342, -0.20, 1, false);

    const gateFrameL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.2, 1.4), this.matRustyRiveted);
    gateFrameL.position.set(-5.2, 3.6, def.goalZ);
    const gateFrameR = gateFrameL.clone(); gateFrameR.position.x = 5.2;
    const gateTop = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.4, 1.6), this.matDarkSteel);
    gateTop.position.set(0, 7.1, def.goalZ);
    const gateSign = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 1.3),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('CALDERA RAIL YARD • EXPRESS GATE', '#46f0a8'), side: THREE.DoubleSide })
    );
    gateSign.position.set(0, 7.1, def.goalZ + 0.9);
    this.group.add(gateFrameL, gateFrameR, gateTop, gateSign);
  }

  _buildRailYard(def) {
    // v10.3: Generous ~30m walkable perimeter outside all Rail Yard fences
    this.worldBounds = { minX: -68.0, maxX: 52.0, minZ: -def.length - 24, maxZ: 36.0 };

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(220, def.length + 140), this.matAsphalt);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(-8, 0, -def.length / 2 + 10);
    this.group.add(floor);

    let ryIdx = 0;
    for (let z = -22; z > -def.length + 16; z -= 42, ryIdx++) {
      this._addDiversifiedStructure(-24.5, z, 10.8, 10.5 + (ryIdx % 3) * 2.2, 24.0, ryIdx);
    }
    // v10.4 Moonskai Labs Rail Yard Depot Sign & Moonskai Game Engine Scaffold Billboard
    this._addIndustrialSignage(-18.8, 5.6, -42, 4.6, 4.6, Math.PI * 0.5, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.26 });
    this._addIndustrialSignage( 15.5, 7.6, -98, 8.4, 4.7, -0.35, './assets/textures/ads/ad_mge_billboard.jpg', { scaffold: true, emissiveIntensity: 0.28 });
    // Diversified freight yard containers, silos, pallets, sandbags & utility boxes
    this._addShippingContainer(-14.2, -18, 0.08, 0xffffff, 6.2, 0);
    this._addShippingContainer(-14.2, -18, 0.04, 0xc86446, 6.2, 2.66); // double-stacked freight!
    this._addShippingContainer(-14.4, -108,-0.10, 0x7a8a5e, 6.2, 0);
    this._addShippingContainer(-14.0, -182, 0.12, 0xc8a248, 6.2, 0);
    this._addIndustrialSilo(-15.5, -72, 2.6, 11.0);
    this._addWoodenPallets(-6.5, -22, 4, 0.25);
    this._addWoodenPallets( 3.2, -88, 4, -0.2);
    this._addSandbagWall(-3.4, -68, 3.4, 0.15);
    this._addSandbagWall( 2.8, -172, 3.4, -0.12);
    this._addDumpster(-13.8, -56, 0.2);
    this._addTransformerBox(-13.6, -134, 0);

    // Real barbed-wire chain-link fence on the OPPOSITE (CLIFF) SIDE of the warehouses & east cliff drop!
    this._addPerimeterFence(-37.2,  11.0, -37.2, -def.length + 8, 4.4);
    this._addPerimeterFence( 21.2,  11.0,  21.2, -def.length + 8, 4.4);
    this._addPerimeterFence(-37.2,  11.0,  21.2,  11.0,           4.4);
    this._addPerimeterFence(-37.2, -def.length + 8, 21.2, -def.length + 8, 4.4);
    this._addCliffDropEdge(-37.8, 12, -def.length + 8, -1);
    this._addCliffDropEdge( 21.8, 12, -def.length + 8,  1);

    // v10.2: ICONIC OLD RAILROAD WATER TOWER positioned right alongside the Ashfall Express train tracks!
    this._buildOldWaterTower(4.2, -208);

    this._addIndustrialProp('prop_switch_tower.png',  -14.5, 0, -38,  5.8, 9.2, 0.25, true);
    this._addIndustrialProp('prop_coal_chute.png',     15.8, 0, -96,  6.2, 8.8, -0.2, true);
    this._addIndustrialProp('prop_fuel_pump.png',     -14.2, 0, -148, 4.8, 5.8, 0.15, true);
    this._addIndustrialProp('prop_steam_chimney.png', -15.5, 0, -206, 6.0, 13.5, 0.1, true);
    this._addIndustrialProp('prop_rail_semaphore.png',  6.8, 0, -24,  2.6, 8.5, 0, false);
    this._addIndustrialProp('prop_rail_semaphore.png',  6.8, 0, -168, 2.6, 8.5, 0, false);
    this._addIndustrialProp('prop_rail_bumper.png',    10.6, 0,  6.5, 4.2, 2.6, 0, true);
    for (const [px, pz] of [[-1.5, -28], [2.4, -76], [-2.2, -126], [1.8, -176], [-2.6, -226], [1.6, -268]]) {
      this._addWetPuddle(px, pz, 3.8, 2.4, pz * 0.08);
    }
    this._addFirePlume(-5.2, 0.0, -44, 2.4, 9);
    this._addFirePlume( 4.0, 0.0, -152, 2.5, 9);

    // --- ELEVATED RAIL YARD CATWALK / CONTROL OVERPASS (y = 3.8m, walkable with ramps on both ends!) ---
    this._addRampMesh(-11.4, -7.6, -70, -51, 3.8, 0, 'z', this.matDarkSteel, true);
    this._addBoxElev(4.0, 0.34, 162, -9.5, 3.63, -151, this.matDarkSteel, false);
    this._addWalkSurface(-11.5, -7.5, -232, -70, 3.8);
    // v9.7: Two tactical steel access ladders climbing directly up onto the elevated rail-yard catwalk!
    this._addLadder(-7.38, -112, 0, 3.8, 'x', 1);
    this._addLadder(-7.38, -184, 0, 3.8, 'x', 1);
    this._addRampMesh(-11.4, -7.6, -251, -232, 0, 3.8, 'z', this.matDarkSteel, true);
    // Support steel columns & waist-high cover along catwalk
    for (let cz = -74; cz >= -228; cz -= 22) {
      this._addCylinder(0.28, 0.32, 3.7, -11.2, 1.85, cz, this.matDarkSteel, true, false, 10);
      this._addCylinder(0.28, 0.32, 3.7,  -7.8, 1.85, cz, this.matDarkSteel, true, false, 10);
      this._addBoxElev(0.22, 1.05, 8.0, -7.6, 4.32, cz, this.matSteel, true);
    }
    this._addPickup('medkit', -9.5, -118, 3.8);
    this._addPickup('ammo', -9.5, -182, 3.8);

    // --- EXTERIOR ASHFALL EXPRESS TRAIN WITH REAL OPEN BOARDING DOORWAY AT Z = -286! ---
    const trainX = 10.6;
    const ballast = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.26, def.length + 6), this.matRailBallast);
    ballast.position.set(trainX, 0.09, -def.length / 2 + 8);
    this.group.add(ballast);

    for (let rz = -def.length + 10; rz <= 8; rz += 1.55) {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.15, 0.36), this.matTimber);
      tie.position.set(trainX, 0.23, rz);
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

    for (let idx = 0, z = -34; z >= -288; z -= 17.5, idx++) {
      const isBoardingCar = (z <= -276);
      const isLoco = (idx === 0); // Lead locomotive sits ahead at north end or rear; put loco at north (-288) or boarding at -286!
      // Actually place the open boarding car RIGHT at z = -286 (goalZ = -286) so player boards the rear open door!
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

      if (isBoardingCar) {
        // REAL OPEN TRAIN CAR DOORWAY! Split the car body around z = -286 so the player physically walks INSIDE!
        const doorCenterZ = -286;
        // North & South closed halves of the boarding car
        this._addBox(4.5, 3.35, 6.2, trainX, 2.86, doorCenterZ - 4.8, this.matSteel, true);
        this._addBox(4.5, 3.35, 6.2, trainX, 2.86, doorCenterZ + 4.8, this.matSteel, true);
        // Back (East) wall behind the open doorway + roof over the doorway
        this._addBox(0.55, 3.35, 3.4, trainX + 2.0, 2.86, doorCenterZ, this.matTrainBulkhead, true);
        this._addBox(4.5, 0.65, 3.4, trainX, 4.22, doorCenterZ, this.matDarkSteel, false);
        // Illuminated interior vestibule floor & glowing warm interior light
        this._addBox(4.2, 0.25, 3.4, trainX, 1.08, doorCenterZ, this.matTrainAisle, false);
        this._addWalkSurface(trainX - 2.3, trainX + 1.7, doorCenterZ - 1.6, doorCenterZ + 1.6, 1.2);
        // Walkable steel boarding ramp rising from the platform (x=4.4, y=0) directly into the open train door (x=8.4, y=1.2)!
        this._addRampMesh(4.4, 8.4, doorCenterZ - 1.55, doorCenterZ + 1.55, 0, 1.2, 'x', this.matDarkSteel, true);
        // Glowing green overhead industrial sign: "OPEN DOOR • BOARD EXPRESS"
        const boardSign = new THREE.Mesh(
          new THREE.PlaneGeometry(4.4, 0.95),
          new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('OPEN DOOR • BOARD TRAIN', '#46f0a8'), side: THREE.DoubleSide })
        );
        boardSign.position.set(trainX - 2.36, 4.18, doorCenterZ);
        boardSign.rotation.y = -Math.PI / 2;
        this.group.add(boardSign);
        const doorLight = new THREE.PointLight(0x46f0a8, 8.5, 22, 1.4);
        doorLight.position.set(trainX - 0.8, 3.4, doorCenterZ);
        this.group.add(doorLight);
      } else {
        this._addBox(4.5, 3.35, 15.8, trainX, 2.86, z, this.matRustyRiveted, true);
        this._addBox(4.62, 0.55, 15.2, trainX, 2.25, z, this.matCorrugated, false);
      }

      this._addBox(4.68, 0.32, 15.88, trainX, 1.66, z, this.matDarkSteel, false);
      this._addBox(4.64, 0.18, 15.84, trainX, 4.04, z, this.matHazardStripe, false);

      const roofCowl = new THREE.Mesh(new THREE.CylinderGeometry(2.26, 2.26, 15.85, 20, 1, false, 0, Math.PI), this.matCorrugated);
      roofCowl.rotation.z = Math.PI / 2; roofCowl.rotation.y = Math.PI / 2;
      roofCowl.scale.set(1.0, 0.34, 1.0);
      roofCowl.position.set(trainX, 4.50, z);
      this.group.add(roofCowl);
      this._addCylinder(0.65, 0.72, 0.55, trainX, 5.18, z - 3.6, this.matSteel, false, false, 14);
      this._addCylinder(0.65, 0.72, 0.55, trainX, 5.18, z + 3.6, this.matSteel, false, false, 14);

      if (!isBoardingCar) {
        for (let wz = -5.6; wz <= 5.6; wz += 2.8) {
          const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.22, 1.65), this.matDarkSteel);
          winFrame.position.set(trainX - 2.28, 3.12, z + wz);
          const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.96, 1.38), this.matWinWarm);
          winGlass.position.set(trainX - 2.30, 3.12, z + wz);
          this.group.add(winFrame, winGlass);
        }
        this._addBox(3.0, 2.75, 1.75, trainX, 2.65, z - 8.75, this.matCharred, false);
      }
      if (isLoco) {
        // v10.4 Moonskai Labs Armored Transit Livery Plaque on Locomotive Exterior
        this._addIndustrialSignage(trainX - 2.34, 3.05, z - 2.0, 2.2, 2.2, -Math.PI * 0.5, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.22 });
        const plow = new THREE.Mesh(new THREE.ConeGeometry(2.55, 2.4, 4), this.matRustyRiveted);
        plow.rotation.x = Math.PI / 2;
        plow.rotation.y = Math.PI / 4;
        plow.scale.set(1.0, 0.65, 0.85);
        plow.position.set(trainX, 1.05, z + 8.9);
        this.group.add(plow);
        this._addCylinder(0.38, 0.48, 1.8, trainX - 0.8, 5.5, z + 4.2, this.matDarkSteel, false, false, 14);
        this._addCylinder(0.38, 0.48, 1.8, trainX + 0.8, 5.5, z + 4.2, this.matDarkSteel, false, false, 14);
        const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.5, 16), this.matGalvSteel);
        lampHousing.rotation.x = Math.PI / 2;
        lampHousing.position.set(trainX, 3.85, z + 8.05);
        this.group.add(lampHousing);
        const lampGlare = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.warmHaloTex, color: 0xfff0cc, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false,
        }));
        lampGlare.position.set(trainX, 3.85, z + 8.45);
        lampGlare.scale.set(5.5, 4.2, 1);
        this.group.add(lampGlare);
      }
    }
    this._addFirePlume(trainX, 6.25, -29.8, 1.8, 9);

    // Loading Dock Cargo Shelves, Wooden Crates & Barrels along West Platform
    for (const sz of [-32, -88, -148, -212, -264]) {
      this._addWarehouseShelf(-15.5, sz, Math.PI / 2, 4.0);
      this._addWoodenCrate(-13.8, 0, sz + 8, 1.35, 1.25, 1.35, 0.14, true, true);
      this._addCardboardBox(-12.2, 0, sz + 8.4, 0.72, 0.6, 0.65, 0.3);
      this._addPropBarrel(-14.6, sz - 5, 0x2c4b6e, true);
    }

    // Photorealistic 360° Vehicles parked in the Rail Yard (Police, Rescue 4x4, Sedan & Fury War-Rigs!)
    this._addRoundedVehicle( 1.8,  -38, -0.22, 0, false); // Police Interceptor
    this._addRoundedVehicle(-2.6,  -84,  0.24, 3, true);  // Fury War-Rig #0
    this._addRoundedVehicle( 2.2, -134, -0.18, 1, false); // Rescue 4x4 Pickup
    this._addRoundedVehicle(-2.8, -184,  0.22, 5, true);  // Fury War-Rig #2
    this._addRoundedVehicle( 2.0, -234, -0.20, 2, false); // Civilian Sedan
    this._addRoundedVehicle(-2.4, -266,  0.18, 7, true);  // Fury War-Rig #4

    for (const [bx, bz, br] of [[1.6, -58, 0.05], [1.2, -108, -0.08], [-1.2, -158, 0.1], [1.5, -208, -0.06], [-1.4, -252, 0.08]]) {
      this._addJerseyBarrier(bx, bz, 4.2, br);
    }
    for (const [fx, fz] of [[-4.6, -24], [3.2, -52], [-4.4, -96], [2.6, -144], [-3.8, -196], [2.8, -244], [-2.2, -276]]) {
      this._addFuelBarrel(fx, fz);
    }

    // Overhead Steel Gantry Trusses
    [-28, -76, -124, -172, -220, -268].forEach((z, gi) => {
      this._addCylinder(0.45, 0.52, 9.2, -16.8, 4.6, z, this.matDarkSteel, true, false, 14);
      this._addCylinder(0.45, 0.52, 9.2,  16.8, 4.6, z, this.matDarkSteel, true, false, 14);
      this._addBox(34.5, 0.85, 1.1, 0, 9.0, z, this.matDarkSteel, false);
      const gh = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.warmHaloTex, color: 0xffa048, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      gh.position.set(0, 8.2, z); gh.scale.set(6.5, 5.0, 1);
      this.group.add(gh);
      if (gi === 1 || gi === 4) {
        const l = new THREE.PointLight(0xff8838, 9.0, 44, 1.4);
        l.position.set(0, 8.1, z);
        this.group.add(l);
        this.flickerLights.push({ light: l, base: 9.0, phase: z });
      }
    });

    this._addPickup('medkit', -5.6, -42, 0);
    this._addPickup('grenade', 2.4, -92, 0);
    this._addPickup('ammo', -4.2, -142, 0);
    this._addPickup('medkit', -4.6, -198, 0);
    this._addPickup('grenade', 2.6, -252, 0);
  }

  // --- v8.0 FIXED TRAIN BENCH SEATS: Single Grounded 3D Riveted Steel & Tufted Leather Bench (ZERO stacked sprites!) ---
  _getLeatherSeatMat() {
    if (!this._matTuftedLeather) {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0, '#6a4028');
      gr.addColorStop(0.5, '#54301c');
      gr.addColorStop(1, '#3b2012');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      // Tufted cushion seams & brass buttons
      g.strokeStyle = 'rgba(20,10,6,0.65)'; g.lineWidth = 4;
      g.strokeRect(8, 8, 114, 240);
      g.strokeRect(134, 8, 114, 240);
      g.fillStyle = '#26140b';
      for (const bx of [65, 191]) {
        for (const by of [76, 180]) {
          g.beginPath(); g.arc(bx, by, 7, 0, Math.PI * 2); g.fill();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      this._matTuftedLeather = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.58, metalness: 0.10 });
    }
    return this._matTuftedLeather;
  }

  _addTrainPassengerSeat(x, z, facingSign = 1) {
    const grp = new THREE.Group();
    const leatherMat = this._getLeatherSeatMat();
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb89448, roughness: 0.34, metalness: 0.78 });

    // Grounded riveted steel legs & armrests (sitting cleanly on y = 0!)
    for (const ox of [-0.60, 0.60]) {
      const legF = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.10), this.matDarkSteel);
      legF.position.set(ox, 0.22, 0.22 * facingSign);
      const legB = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.92, 0.10), this.matDarkSteel);
      legB.position.set(ox, 0.46, -0.24 * facingSign);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.58), this.matDarkSteel);
      arm.position.set(ox, 0.66, 0.0);
      grp.add(legF, legB, arm);
    }
    // Single padded seat cushion (y = 0.44)
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.54), leatherMat);
    cushion.position.set(0, 0.44, 0.02 * facingSign);
    // Single angled backrest cushion (y = 0.82)
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.62, 0.16), leatherMat);
    back.position.set(0, 0.82, -0.22 * facingSign);
    back.rotation.x = -0.14 * facingSign;
    // Top brass grab rail
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.24, 10), brassMat);
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 1.15, -0.26 * facingSign);
    grp.add(cushion, back, rail);

    grp.position.set(x, 0, z);
    this.group.add(grp);
    this.colliders.push({ minX: x - 0.64, maxX: x + 0.64, minZ: z - 0.36, maxZ: z + 0.36, minY: 0, maxY: 1.18 });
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
      this.colliders.push({ minX: x - w * 0.35, maxX: x + w * 0.35, minZ: z - 0.45, maxZ: z + 0.45, minY: 0, maxY: y + h * 0.5 });
    }
    return m;
  }

  // Builds the train shell with optional roof hatch cutouts ([zMin, zMax] pairs) so players can climb onto the exterior train roof!
  _buildTrainCarShell(def, roofOpenings = []) {
    this.worldBounds = { minX: -def.width / 2 + 0.42, maxX: def.width / 2 - 0.42, minZ: -def.length + 6, maxZ: 6.8 };
    const roofY = 4.48;

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(def.width, def.length + 14), this.matTrainRubber);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -def.length / 2 + 6);
    this.group.add(floor);

    const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.05, def.length + 12), this.matTrainAisle);
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.02, -def.length / 2 + 6);
    this.group.add(runner);

    const wallX = def.width / 2 + 0.3;
    // Lower wainscoting & upper valence walls (elevation-bound to interior y = 0..4.35 so roof is open air!)
    this._addBoxElev(0.6, 1.18, def.length + 14, -wallX, 0.59, -def.length / 2 + 6, this.matTrainWainscot, true);
    this._addBoxElev(0.6, 1.18, def.length + 14,  wallX, 0.59, -def.length / 2 + 6, this.matTrainWainscot, true);
    this._addBoxElev(0.6, 1.05, def.length + 14, -wallX, 3.60, -def.length / 2 + 6, this.matTrainBulkhead, false);
    this._addBoxElev(0.6, 1.05, def.length + 14,  wallX, 3.60, -def.length / 2 + 6, this.matTrainBulkhead, false);
    this._addBoxElev(def.width + 1, 4.4, 0.8, 0, 2.2, 8, this.matTrainBulkhead, true);

    // Segmented ceiling / exterior roof deck (leaving open roof hatches where specified!)
    const sortedOpen = [...roofOpenings].sort((a, b) => b[1] - a[1]); // high Z to low Z
    let curZ = 8;
    const minRoofZ = -def.length + 2;
    const addRoofSpan = (zHigh, zLow) => {
      const span = zHigh - zLow;
      if (span < 0.4) return;
      const cz = (zHigh + zLow) * 0.5;
      this._addBoxElev(def.width + 1.1, 0.36, span, 0, roofY - 0.18, cz, this.matTrainCeiling, false);
      // v10.4 True-to-scale PBR Metallic Diamond-Plate exterior train roof walkway
      let roofDeckMat = this.matTrainAisle;
      if (this.matDiamondPlate && this.matDiamondPlate.map) {
        const dpMap = this.matDiamondPlate.map.clone();
        dpMap.needsUpdate = true;
        dpMap.wrapS = dpMap.wrapT = THREE.RepeatWrapping;
        dpMap.repeat.set(3, Math.max(2, Math.round(span / 2.2)));
        const dpNorm = this.matDiamondPlate.normalMap ? this.matDiamondPlate.normalMap.clone() : null;
        if (dpNorm) { dpNorm.needsUpdate = true; dpNorm.wrapS = dpNorm.wrapT = THREE.RepeatWrapping; dpNorm.repeat.set(3, Math.max(2, Math.round(span / 2.2))); }
        roofDeckMat = new THREE.MeshStandardMaterial({ map: dpMap, normalMap: dpNorm, normalScale: new THREE.Vector2(1.1, 1.1), color: 0xaab4be, roughness: 0.40, metalness: 0.72 });
      }
      const topDeck = new THREE.Mesh(new THREE.PlaneGeometry(def.width + 0.8, span), roofDeckMat);
      topDeck.rotation.x = -Math.PI / 2;
      topDeck.position.set(0, roofY + 0.02, cz);
      this.group.add(topDeck);
    };
    for (const [oMin, oMax] of sortedOpen) {
      addRoofSpan(curZ, oMax);
      // Side framing rails around the open hatch
      const hSpan = oMax - oMin;
      const hCZ = (oMin + oMax) * 0.5;
      this._addBoxElev(1.65, 0.36, hSpan, -def.width / 2 + 0.65, roofY - 0.18, hCZ, this.matHazardStripe, false);
      this._addBoxElev(1.65, 0.36, hSpan,  def.width / 2 - 0.65, roofY - 0.18, hCZ, this.matHazardStripe, false);
      curZ = oMin;
    }
    addRoofSpan(curZ, minRoofZ);

    // Framed panoramic windows + luggage racks + ceiling ribs (skip ribs over open hatches)
    for (let z = 3; z > -def.length + 8; z -= 4.5) {
      const inHatch = roofOpenings.some(([oMin, oMax]) => z >= oMin - 1 && z <= oMax + 1);
      for (const side of [-1, 1]) {
        this._addBoxElev(0.28, 2.0, 0.34, side * (wallX - 0.1), 2.15, z, this.matDarkSteel, false);
        this._addBoxElev(0.32, 0.10, 4.2, side * (wallX - 0.2), 1.20, z - 2.25, this.matGalvSteel, false);
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(4.15, 1.88), this.matGlass);
        pane.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        pane.position.set(side * (wallX - 0.22), 2.16, z - 2.25);
        this.group.add(pane);
        if (!inHatch) {
          const rack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 4.1), this.matGalvSteel);
          rack.position.set(side * (def.width / 2 - 0.42), 2.95, z - 2.25);
          this.group.add(rack);
        }
      }
      if (!inHatch && Math.abs(Math.round(z)) % 9 === 0) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(def.width * 0.49, 0.14, 8, 20, Math.PI), this.matDarkSteel);
        rib.position.set(0, 3.15, z);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.6), new THREE.MeshBasicMaterial({ color: 0xffe4b8 }));
        strip.position.set(0, 3.96, z - 2.2);
        this.group.add(rib, strip);
      }
    }
  }

  _buildArmoredCars(def) {
    const roofY = 4.48;
    // Open two large roof hatches: Ascent Hatch at Car 2 (-52..-43) & Descent Hatch at Car 4 (-125..-115)
    this._buildTrainCarShell(def, [[-53, -43], [-125, -115]]);
    this._addBoxElev(def.width + 1, 4.4, 0.8, 0, 2.2, -def.length + 4, this.matSteel, true);

    // Bulkhead doorway partitions between railcars (elevation-bound to y = 0..4.2 so they NEVER block the roof!)
    [-34, -78, -126, -166].forEach((z, bi) => {
      this._addBoxElev(1.85, 4.1, 0.7, -2.45, 2.05, z, this.matTrainBulkhead, true);
      this._addBoxElev(1.85, 4.1, 0.7,  2.45, 2.05, z, this.matTrainBulkhead, true);
      this._addTrainPropCard(this.texTrainDoor, -1.95, 1.75, z + 0.39, 1.85, 3.25, 0, false);
      this._addTrainPropCard(this.texTrainDoor,  1.95, 1.75, z + 0.39, 1.85, 3.25, 0, false);
      const status = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.12), new THREE.MeshBasicMaterial({ color: 0x38ff9c }));
      status.position.set(0, 3.55, z + 0.42);
      this.group.add(status);
      if (bi === 0 || bi === 2) {
        const l = new THREE.PointLight(0xff843a, 7.2, 32, 1.5);
        l.position.set(0, 3.5, z);
        this.group.add(l);
        this.flickerLights.push({ light: l, base: 7.2, phase: z });
      }
    });

    // --- CAR 1 (Z = -6..-30): Passenger Coach with FIXED Single Grounded 3D Leather Benches! ---
    for (const sz of [-10, -16, -22, -28]) {
      this._addTrainPassengerSeat(-2.15, sz, 1);
      this._addTrainPassengerSeat( 2.15, sz, 1);
    }

    // --- CAR 2 (Z = -38..-76): COLLAPSED WRECKAGE BLOCKING THE MIDDLE + CLIMBABLE ROOF LADDER RAMP! ---
    // Physical blockage sealing the interior aisle at Z = -56..-66 (minY: 0, maxY: 4.1 -> MUST climb onto roof!)
    this._addBoxElev(6.2, 3.8, 7.2, 0, 1.9, -60, this.matRuin, true);
    this._addBoxElev(2.8, 1.8, 4.2, -1.2, 1.4, -55.2, this.matCharred, true);
    this._addBoxElev(2.6, 2.2, 3.8,  1.4, 1.6, -55.8, this.matDarkSteel, true);
    this._addFirePlume(-0.9, 1.2, -55.5, 2.4, 8);
    this._addFirePlume( 1.2, 1.6, -57.0, 2.2, 8);

    // Bright overhead sign & Yellow Steel Ladder-Ramp climbing from y=0 to EXTERIOR TRAIN ROOF (y=4.48)!
    const climbSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.9),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('BLOCKED • CLIMB TO ROOF', '#ffaa30'), side: THREE.DoubleSide })
    );
    climbSign.position.set(0, 3.65, -42.5);
    this.group.add(climbSign);
    this._addRampMesh(-1.55, 1.55, -53.5, -42.5, roofY, 0, 'z', this.matDarkSteel, true);

    // --- EXTERIOR TRAIN ROOF COMBAT DECK (Z = -52..-116, Y = 4.48!) ---
    this._addWalkSurface(-3.1, 3.1, -116, -52.5, roofY);
    // v10.4 Round Tubular Galvanized Steel Exterior Train Roof Safety Handrails + Stanchion Posts
    for (const side of [-1, 1]) {
      const rx = side * 3.15;
      const topPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 66, 14), this.matGalvSteel);
      topPipe.rotation.x = Math.PI * 0.5;
      topPipe.position.set(rx, roofY + 0.84, -84);
      const midPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 66, 12), this.matGalvSteel);
      midPipe.rotation.x = Math.PI * 0.5;
      midPipe.position.set(rx, roofY + 0.44, -84);
      this.group.add(topPipe, midPipe);
      for (let pz = -52; pz >= -116; pz -= 4.0) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.86, 12), this.matDarkSteel);
        post.position.set(rx, roofY + 0.43, pz);
        this.group.add(post);
      }
      this.colliders.push({ minX: rx - 0.14, maxX: rx + 0.14, minZ: -117, maxZ: -51, minY: roofY, maxY: roofY + 0.9 });
    }
    // v10.4 Riveted Moonskai Labs Transit Plaques inside Express Car 1 & Car 5
    this._addIndustrialSignage(-2.45, 2.25, -33.6, 1.35, 1.35, 0, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.22 });
    this._addIndustrialSignage( 2.45, 2.25, -165.6, 1.35, 1.35, 0, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.22 });
    // Armored Rooftop HVAC Units & Exhaust Vents for Rooftop Cover Firefights!
    for (const [hx, hz] of [[-1.5, -64], [1.5, -76], [-1.4, -90], [1.6, -102]]) {
      this._addBoxElev(1.7, 1.15, 2.2, hx, roofY + 0.58, hz, this.matRustyRiveted, true, true);
    }
    this._addPickup('medkit', -1.8, -68, roofY);
    this._addPickup('ammo', 1.8, -94, roofY);
    this._addPickup('grenade', 0.0, -108, roofY);

    // --- FORWARD ROOF HATCH & DESCENT RAMP (Z = -115..-125) dropping cleanly into CAR 4! ---
    const dropSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.0, 0.88),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('DROP TO CAR 4', '#46f0a8'), side: THREE.DoubleSide })
    );
    dropSign.position.set(0, roofY + 1.55, -115.5);
    this.group.add(dropSign);
    this._addRampMesh(-1.55, 1.55, -125.5, -115.0, 0, roofY, 'z', this.matDarkSteel, true);

    // --- CAR 4 (Z = -130..-162): Armored Security Coach with FIXED 3D Leather Benches ---
    for (const sz of [-134, -142, -150, -158]) {
      this._addTrainPassengerSeat(-2.15, sz, 1);
      this._addTrainPassengerSeat( 2.15, sz, 1);
    }
    this._addFuelBarrel(-1.5, -138);
    this._addWoodenCrate( 1.8, 0, -160, 1.1, 1.0, 1.1, 0.08, true, true);

    // --- CAR 5 (Z = -168..-198): Munitions & Armory Car -> Open Locomotive Bulkhead Doorway! ---
    this._addTrainPropCard(this.texTrainWeaponRack, -2.85, 1.15, -174, 1.75, 2.15, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainWeaponRack,  2.85, 1.15, -182, 1.75, 2.15, -Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainLocker,     -2.88, 1.15, -188, 1.05, 2.20, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainMapTable,    2.15, 0.72, -191, 1.45, 1.30, 0, true);
    this._addFuelBarrel( 1.5, -172);
    // Open Locomotive Bulkhead Doorway Sign (Replaces Blue Cylinder!)
    const locoDoorSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.9),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('LOCOMOTIVE CAB • BREACH', '#46f0a8'), side: THREE.DoubleSide })
    );
    locoDoorSign.position.set(0, 3.45, -197.5);
    this.group.add(locoDoorSign);

    this._addPickup('ammo', -1.8, -36, 0);
    this._addPickup('medkit', 1.8, -146, 0);
    this._addPickup('ammo', -1.8, -176, 0);
    this._spawnSpeedingVolcanicScenery();
  }

  _buildLocomotive(def) {
    const roofY = 4.48;
    // Open roof hatches for Turbine Roof Bypass (-28..-18 climb, -52..-43 drop)
    this._buildTrainCarShell(def, [[-28, -18], [-52, -43]]);
    this._addBoxElev(def.width + 1, 4.4, 0.8, 0, 2.2, -101, this.matSteel, true);

    // Blocked burning turbine aisle (-30..-42) -> forces climb over upper engine roof!
    this._addBoxElev(6.6, 3.8, 9.0, 0, 1.9, -35.5, this.matDarkSteel, true);
    this._addFirePlume(0, 1.6, -30.5, 2.5, 9);
    const turbSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.88),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('TURBINE FIRE • ROOF BYPASS', '#ffaa30'), side: THREE.DoubleSide })
    );
    turbSign.position.set(0, 3.6, -17.5);
    this.group.add(turbSign);
    this._addRampMesh(-1.55, 1.55, -28.5, -18.0, roofY, 0, 'z', this.matDarkSteel, true);
    this._addWalkSurface(-3.3, 3.3, -43.5, -27.5, roofY);
    for (const side of [-1, 1]) {
      const rx = side * 3.35;
      const topPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 22, 14), this.matGalvSteel);
      topPipe.rotation.x = Math.PI * 0.5;
      topPipe.position.set(rx, roofY + 0.84, -35.5);
      const midPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 22, 12), this.matGalvSteel);
      midPipe.rotation.x = Math.PI * 0.5;
      midPipe.position.set(rx, roofY + 0.44, -35.5);
      this.group.add(topPipe, midPipe);
      for (let pz = -25; pz >= -46; pz -= 3.5) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.86, 12), this.matDarkSteel);
        post.position.set(rx, roofY + 0.43, pz);
        this.group.add(post);
      }
      this.colliders.push({ minX: rx - 0.14, maxX: rx + 0.14, minZ: -46.5, maxZ: -24.5, minY: roofY, maxY: roofY + 0.9 });
    }
    // v10.4 Moonskai Labs Locomotive Cab Bulkhead Plaque
    this._addIndustrialSignage(-2.75, 2.35, -96.5, 1.45, 1.45, 0.35, './assets/textures/ads/moonskai_labs_industrial.jpg', { emissiveIntensity: 0.25 });
    this._addBoxElev(1.6, 1.1, 2.0, -1.5, roofY + 0.55, -34, this.matRustyRiveted, true, true);
    this._addRampMesh(-1.55, 1.55, -52.5, -42.5, 0, roofY, 'z', this.matDarkSteel, true);

    // Boss Arena Turbine Cores, Crates & Fuel Barrels (Z = -54..-96)
    [[-2.2, -60], [2.2, -68], [-2.2, -78], [2.2, -84]].forEach(([x, z]) => {
      this._addCylinder(0.85, 0.90, 1.5, x, 0.75, z, this.matRustyRiveted, true, true, 20);
    });
    this._addTrainPropCard(this.texTrainLocker, -2.95, 1.15, -58, 1.05, 2.20, Math.PI / 2, false);
    this._addTrainPropCard(this.texTrainWeaponRack, 2.95, 1.15, -72, 1.75, 2.15, -Math.PI / 2, false);
    this._addFuelBarrel(-1.8, -64);
    this._addFuelBarrel( 1.8, -80);

    // LOCOMOTIVE CONTROL CAB & OVERDRIVE THROTTLE (Z = -96)
    this._addBoxElev(6.0, 1.12, 1.8, 0, 0.56, -97.4, this.matDarkSteel, true);
    const consoleScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 1.15),
      new THREE.MeshBasicMaterial({ map: this._makeLocoConsoleTex() })
    );
    consoleScreen.position.set(0, 1.38, -96.55);
    consoleScreen.rotation.x = -0.52;
    this.group.add(consoleScreen);

    this._addTrainPassengerSeat(-1.9, -94.2, -1);
    this._addTrainPassengerSeat( 1.9, -94.2, -1);

    const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 14), this.matRim);
    leverBase.position.set(0, 1.25, -96.6);
    const leverRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 10), this.matRim);
    leverRod.position.set(0, 1.56, -96.6); leverRod.rotation.x = -0.35;
    const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), this.matBarrelRed);
    leverKnob.position.set(0, 1.88, -96.74);
    this.group.add(leverBase, leverRod, leverKnob);

    const overSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 0.9),
      new THREE.MeshBasicMaterial({ map: this._makeNeonSignTex('OVERDRIVE THROTTLE', '#46f0a8'), side: THREE.DoubleSide })
    );
    overSign.position.set(0, 3.25, -98.2);
    this.group.add(overSign);

    for (const cz of [-62, -92]) {
      const cabLight = new THREE.PointLight(0xff9244, 7.2, 34, 1.4);
      cabLight.position.set(0, 3.7, cz);
      this.group.add(cabLight);
      this.flickerLights.push({ light: cabLight, base: 7.2, phase: cz });
    }

    this._addFirePlume(-2.9, 0.4, -93, 2.3, 9);
    this._addFirePlume( 2.9, 0.4, -93, 2.3, 9);

    this._addPickup('medkit', -2.3, -58, 0);
    this._addPickup('grenade', 0.0, -64, 0);
    this._addPickup('ammo', 2.3, -60, 0);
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
    const treeSpecies = ['tree_real_woodland_pine.png', 'tree_oak_real.png', 'tree_birch_real.png'];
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
      const t1 = Math.sin(time * 14.5 + fp.phase);
      const t2 = Math.cos(time * 22.0 + fp.phase * 1.7);
      const sy = 0.88 + 0.22 * t1 + 0.09 * t2;
      const sx = 0.94 + 0.10 * Math.cos(time * 10.5 + fp.phase);
      fp.grp.scale.set(sx, sy, sx);
      fp.grp.rotation.z = 0.075 * Math.sin(time * 8.2 + fp.phase);
      fp.grp.rotation.x = 0.055 * Math.cos(time * 6.8 + fp.phase);
      if (fp.coreGrp) {
        const csy = 0.84 + 0.28 * Math.sin(time * 19.0 + fp.phase * 2.1);
        fp.coreGrp.scale.set(0.95 + 0.1 * t2, csy, 0.95 + 0.1 * t2);
      }
      if (fp.halo) {
        const hPulse = 0.90 + 0.16 * t1 + 0.06 * t2;
        fp.halo.scale.set(fp.baseHaloX * hPulse, fp.baseHaloY * hPulse, 1);
        fp.halo.material.opacity = 0.58 + 0.20 * (0.5 + 0.5 * t1);
      }
    }
    if (this.fogBanks) {
      for (const fb of this.fogBanks) {
        fb.sp.position.x = fb.baseX + Math.sin(time * 0.22 + fb.phase) * fb.amp;
        fb.sp.position.y = fb.baseY + Math.cos(time * 0.18 + fb.phase) * 0.45;
        fb.sp.material.rotation += dt * 0.035;
      }
    }

    // v10.2: Pickups sit physically grounded on shelves, workbenches & crates (no goofy mid-air floating/spinning!)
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

  resolvePlayerCollision(pos, radius = 0.55, feetY = 0) {
    for (const c of this.colliders) {
      const cMinY = c.minY || 0;
      // Elevation-aware: skip lower-floor walls when standing above them, and skip upper-floor walls when walking beneath!
      if (feetY >= c.maxY - 0.18 || feetY + 1.62 <= cMinY) continue;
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

    const testList = (arr, isLosOnly) => {
      for (let i = 0; i < arr.length; i++) {
        const c = arr[i];
        if (!isLosOnly && (c.isFence || c.maxY < 0.85)) continue;
        const cMinY = c.minY || 0;
        const t1 = (c.minX - o.x) * invX, t2 = (c.maxX - o.x) * invX;
        let tmin = Math.min(t1, t2), tmax = Math.max(t1, t2);
        const ty1 = (cMinY - o.y) * invY, ty2 = (c.maxY - o.y) * invY;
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
    };
    testList(this.colliders, false);
    if (this.losBlockers && this.losBlockers.length > 0) testList(this.losBlockers, true);
    if (!hit) return null;
    const point = o.clone().addScaledVector(d, bestT);
    return { distance: bestT, point };
  }

  hasLineOfSight(ax, az, bx, bz, ay = 1.4, by = 1.4) {
    // v10.1 True 3D ray-AABB slab intersection across ALL solid colliders AND building floors/roofs/lintels/upper facades!
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const invX = Math.abs(dx) > 1e-6 ? 1 / dx : 1e9;
    const invY = Math.abs(dy) > 1e-6 ? 1 / dy : 1e9;
    const invZ = Math.abs(dz) > 1e-6 ? 1 / dz : 1e9;

    const blockedBy = (arr, isLosOnly) => {
      for (let i = 0; i < arr.length; i++) {
        const c = arr[i];
        const cMinY = c.minY || 0;
        if (!isLosOnly) {
          if (c.isFence) continue;
          if (c.maxY - cMinY < 0.30 && cMinY < 0.25) continue;
        }
        const tx1 = (c.minX - ax) * invX, tx2 = (c.maxX - ax) * invX;
        let tmin = Math.min(tx1, tx2), tmax = Math.max(tx1, tx2);
        const ty1 = (cMinY - ay) * invY, ty2 = (c.maxY - ay) * invY;
        tmin = Math.max(tmin, Math.min(ty1, ty2));
        tmax = Math.min(tmax, Math.max(ty1, ty2));
        const tz1 = (c.minZ - az) * invZ, tz2 = (c.maxZ - az) * invZ;
        tmin = Math.max(tmin, Math.min(tz1, tz2));
        tmax = Math.min(tmax, Math.max(tz1, tz2));
        if (tmax >= Math.max(0.015, tmin) && tmin <= 0.985) {
          return true;
        }
      }
      return false;
    };

    if (blockedBy(this.colliders, false)) return false;
    if (this.losBlockers && this.losBlockers.length > 0 && blockedBy(this.losBlockers, true)) return false;
    return true;
  }
}
