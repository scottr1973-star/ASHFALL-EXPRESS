// ASHFALL EXPRESS v2.0 — Built with the Moonskai Game Machine (GTA-Style Realism & Dual-Stick PWA FPS)
import * as THREE from 'three';
import { AudioDirector } from './audio/AudioDirector.js';
import { LevelBuilder, STAGE_DEFS } from './world/LevelBuilder.js';
import { EnemySystem } from './engine/EnemySystem.js';

const WEAPONS = [
  { name: '9MM TACTICAL',  img: './assets/sprites/viewmodel_pistol.png',  sfx: 'pistol',  dmg: 28, rpm: 360, pellets: 1, spread: 0.012, magSize: 15, mag: 15, reserve: 90,  auto: false, recoil: 0.045, reloadSec: 1.15 },
  { name: '12-GA SHOTGUN', img: './assets/sprites/viewmodel_shotgun.png', sfx: 'shotgun', dmg: 20, rpm: 78,  pellets: 6, spread: 0.056, magSize: 8,  mag: 8,  reserve: 40,  auto: false, recoil: 0.12,  reloadSec: 1.65 },
  { name: 'M4 CARBINE',    img: './assets/sprites/viewmodel_rifle.png',   sfx: 'rifle',   dmg: 24, rpm: 620, pellets: 1, spread: 0.017, magSize: 30, mag: 30, reserve: 180, auto: true,  recoil: 0.036, reloadSec: 1.45 },
];

// DOM Refs
const canvas = document.getElementById('game');
const radarCanvas = document.getElementById('radar');
const radarCtx = radarCanvas.getContext('2d');
const overlay = document.getElementById('overlay');
const ovTitle = document.getElementById('ovTitle');
const ovSub = document.getElementById('ovSub');
const btnPlay = document.getElementById('btnPlay');
const btnResume = document.getElementById('btnResume');
const btnRestart = document.getElementById('btnRestart');
const btnMute = document.getElementById('btnMute');
const btnPause = document.getElementById('btnPause');
const btnSticks = document.getElementById('btnSticks');
const btnInstall = document.getElementById('btnInstall');
const dualSticksEl = document.getElementById('dualSticks');
const weaponImg = document.getElementById('weaponImg');
const weaponName = document.getElementById('weaponName');
const muzzleFlash = document.getElementById('muzzleFlash');
const hitmarker = document.getElementById('hitmarker');
const damageFlash = document.getElementById('damageFlash');
const lightningFlash = document.getElementById('lightningFlash');
const stageLabel = document.getElementById('stageLabel');
const enemyCountTag = document.getElementById('enemyCountTag');
const objectiveText = document.getElementById('objectiveText');
const distTag = document.getElementById('distTag');
const blastTimerEl = document.getElementById('blastTimer');
const timerPill = document.getElementById('timerPill');
const hpFill = document.getElementById('hpFill');
const hpVal = document.getElementById('hpVal');
const armFill = document.getElementById('armFill');
const armVal = document.getElementById('armVal');
const ammoMag = document.getElementById('ammoMag');
const ammoRes = document.getElementById('ammoRes');
const reloadHint = document.getElementById('reloadHint');
const commsBox = document.getElementById('commsBox');
const commsSpeaker = document.getElementById('commsSpeaker');
const commsText = document.getElementById('commsText');
const bossBarWrap = document.getElementById('bossBarWrap');
const bossFill = document.getElementById('bossFill');
const promptBanner = document.getElementById('promptBanner');

// Three.js Renderer & Scene
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 360);
camera.rotation.order = 'YXZ';

const playerMuzzleLight = new THREE.PointLight(0xffaa44, 0, 15);
scene.add(playerMuzzleLight);

const audio = new AudioDirector();
const level = new LevelBuilder(scene);
const enemies = new EnemySystem(scene, audio);

const state = {
  running: false,
  paused: true,
  stageIdx: 0,
  hp: 100,
  armor: 50,
  blastTimer: 240,
  yaw: 0,
  pitch: 0,
  velY: 0,
  grounded: true,
  weaponIdx: 2,
  fireCooldown: 0,
  reloading: false,
  reloadTimer: 0,
  recoilKick: 0,
  bobPhase: 0,
  camShake: 0,
  midVoPlayed: false,
  firing: false,
  victory: false,
  sticksVisible: false,
  nextLightning: 5.5,
  sparks: [],
  keys: Object.create(null),
  stickMove: { x: 0, y: 0 },
  stickLook: { x: 0, y: 0 },
};

const raycaster = new THREE.Raycaster();

// PWA Install Prompt
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  btnInstall.classList.remove('hidden');
});
btnInstall.addEventListener('click', async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  btnInstall.classList.add('hidden');
});

function setSticksVisible(vis) {
  state.sticksVisible = vis;
  dualSticksEl.classList.toggle('hidden', !vis);
  document.body.classList.toggle('sticks-on', vis);
  btnSticks.classList.toggle('on', vis);
}

// Auto-enable Dual Joysticks on touch devices
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  setSticksVisible(true);
}
btnSticks.addEventListener('click', () => setSticksVisible(!state.sticksVisible));

function setSubtitle(speaker, text, show) {
  if (!show) { commsBox.classList.add('hidden'); return; }
  commsSpeaker.textContent = speaker;
  commsText.textContent = text;
  commsBox.classList.remove('hidden');
}

function selectWeapon(idx) {
  if (state.reloading) return;
  state.weaponIdx = idx;
  const w = WEAPONS[idx];
  weaponImg.src = w.img;
  weaponName.textContent = w.name;
  document.querySelectorAll('.w-slot').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.w) === idx);
  });
  updateHud();
}

function drawRadar() {
  const ctx = radarCtx;
  const W = radarCanvas.width;
  const H = radarCanvas.height;
  const cx = W / 2, cy = H / 2;
  const scale = 2.0; // pixels per meter

  ctx.clearRect(0, 0, W, H);
  // Subtle radar rings
  ctx.strokeStyle = 'rgba(255,150,90,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.stroke();

  // Player vision cone pointing UP
  ctx.fillStyle = 'rgba(255, 165, 95, 0.16)';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, 44, -Math.PI * 0.72, -Math.PI * 0.28);
  ctx.closePath();
  ctx.fill();

  const cosY = Math.cos(-state.yaw);
  const sinY = Math.sin(-state.yaw);
  const toRadar = (wx, wz) => {
    const dx = wx - camera.position.x;
    const dz = wz - camera.position.z;
    // Rotate world offset into player-facing frame (-Z forward -> -Y up on radar)
    const rx = (dx * cosY - dz * sinY) * scale;
    const ry = (dx * sinY + dz * cosY) * scale;
    const r = Math.hypot(rx, ry);
    const maxR = 46;
    const cl = r > maxR ? maxR / r : 1;
    return [cx + rx * cl, cy + ry * cl];
  };

  // Objective green beacon
  const def = STAGE_DEFS[state.stageIdx];
  const [gx, gy] = toRadar(def.goalX, def.goalZ);
  ctx.fillStyle = '#38ff9c';
  ctx.beginPath(); ctx.arc(gx, gy, 4.5, 0, Math.PI * 2); ctx.fill();

  // Enemy red blips (bright orange pulse when firing)
  for (const e of enemies.enemies) {
    if (!e.alive) continue;
    const [ex, ey] = toRadar(e.root.position.x, e.root.position.z);
    ctx.fillStyle = e.cfg.isBoss ? '#ffd24a' : (e.firingNow ? '#ffffff' : '#ff3c26');
    ctx.beginPath();
    ctx.arc(ex, ey, e.cfg.isBoss ? 4.5 : 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Player center chevron
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 5);
  ctx.lineTo(cx - 4, cy + 4);
  ctx.lineTo(cx + 4, cy + 4);
  ctx.closePath();
  ctx.fill();
}

function updateHud() {
  hpVal.textContent = Math.max(0, Math.round(state.hp));
  hpFill.style.width = `${Math.max(0, state.hp)}%`;
  armVal.textContent = Math.max(0, Math.round(state.armor));
  armFill.style.width = `${Math.max(0, state.armor)}%`;

  const w = WEAPONS[state.weaponIdx];
  ammoMag.textContent = state.reloading ? '--' : w.mag;
  ammoRes.textContent = w.reserve;
  reloadHint.textContent = state.reloading ? 'RELOADING...' : (w.mag === 0 ? 'RELOAD!' : '[R] RELOAD');

  const mins = Math.floor(Math.max(0, state.blastTimer) / 60);
  const secs = Math.floor(Math.max(0, state.blastTimer) % 60);
  blastTimerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  timerPill.classList.toggle('danger', state.blastTimer < 45);

  const alive = enemies.aliveCount();
  enemyCountTag.textContent = alive > 0 ? `${alive} HOSTILES` : 'AREA CLEAR';

  const def = STAGE_DEFS[state.stageIdx];
  const distM = Math.max(0, Math.round(Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ)));
  distTag.textContent = `OBJECTIVE: ${distM}m`;

  const boss = enemies.getBoss();
  if (boss && state.stageIdx === 3) {
    bossBarWrap.classList.remove('hidden');
    bossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
  } else {
    bossBarWrap.classList.add('hidden');
  }
}

function loadStage(idx, resetTimer = false, silent = false) {
  state.stageIdx = idx;
  state.victory = false;
  state.midVoPlayed = false;
  state.hp = Math.max(state.hp, 85);
  state.armor = Math.max(state.armor, 40);
  if (resetTimer) state.blastTimer = 240;

  const def = STAGE_DEFS[idx];
  level.buildStage(idx);
  enemies.spawnStageEnemies(def.enemies);

  camera.position.set(def.spawn[0], def.spawn[1], def.spawn[2]);
  state.yaw = 0;
  state.pitch = 0;
  state.velY = 0;
  state.grounded = true;

  stageLabel.textContent = def.tag;
  objectiveText.textContent = def.objective;
  promptBanner.classList.add('hidden');

  audio.setOnTrain(def.onTrain);
  if (def.vo && !silent) {
    audio.playVO(def.vo.file, def.vo.speaker, def.vo.text, setSubtitle);
  }
  updateHud();
}

function triggerReload() {
  const w = WEAPONS[state.weaponIdx];
  if (state.reloading || w.mag === w.magSize || w.reserve <= 0) return;
  state.reloading = true;
  state.reloadTimer = w.reloadSec;
  audio.playSfx('reload', 0.75, 0.04);
  updateHud();
}

function spawnImpactSpark(point, color = 0xffaa33) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), new THREE.MeshBasicMaterial({ color }));
  m.position.copy(point);
  scene.add(m);
  state.sparks.push({ mesh: m, life: 0.14 });
}

function fireWeapon() {
  if (state.paused || state.reloading || state.fireCooldown > 0) return;
  const w = WEAPONS[state.weaponIdx];
  if (w.mag <= 0) { triggerReload(); return; }

  w.mag--;
  state.fireCooldown = 60 / w.rpm;
  state.recoilKick = Math.min(0.22, state.recoilKick + w.recoil);
  state.pitch = Math.min(Math.PI / 2.2, state.pitch + w.recoil * 0.20);
  state.camShake = Math.max(state.camShake, w.recoil * 0.55);

  audio.playSfx(w.sfx, 0.8, 0.07);
  muzzleFlash.style.opacity = '1';
  muzzleFlash.style.transform = `scale(${0.85 + Math.random() * 0.4}) rotate(${Math.random() * 90}deg)`;
  setTimeout(() => { muzzleFlash.style.opacity = '0'; }, 46);
  playerMuzzleLight.intensity = 9.5;

  let hitAny = false, critAny = false;
  for (let p = 0; p < w.pellets; p++) {
    const sx = (Math.random() - 0.5) * w.spread;
    const sy = (Math.random() - 0.5) * w.spread;
    raycaster.setFromCamera(new THREE.Vector2(sx, sy), camera);
    const res = enemies.raycastHit(raycaster, w.dmg);
    if (res) {
      hitAny = true;
      if (res.isHeadshot) critAny = true;
      spawnImpactSpark(res.point, res.isHeadshot ? 0xffe066 : 0xff4422);
    }
  }

  if (hitAny) {
    audio.playSfx('hit', critAny ? 0.85 : 0.55, 0.05);
    hitmarker.classList.toggle('crit', critAny);
    hitmarker.style.opacity = '1';
    setTimeout(() => { hitmarker.style.opacity = '0'; }, 120);
  }
  if (w.mag === 0 && w.reserve > 0) triggerReload();
  updateHud();
}

function damagePlayer(amount) {
  if (state.paused || state.victory) return;
  let rem = amount;
  if (state.armor > 0) {
    const absorb = Math.min(state.armor, rem * 0.6);
    state.armor -= absorb;
    rem -= absorb;
  }
  state.hp -= rem;
  state.camShake = Math.max(state.camShake, 0.14);
  damageFlash.style.opacity = '1';
  setTimeout(() => { damageFlash.style.opacity = '0'; }, 155);

  if (state.hp <= 0) {
    state.hp = 0;
    showOverlay('YOU WERE OVERRUN', 'The Ironjaw Syndicate stopped you before you could escape Mount Cinder. Regroup and hit the checkpoint.', true);
  }
  updateHud();
}

function showOverlay(title, sub, isGameOver = false) {
  state.paused = true;
  if (document.pointerLockElement) document.exitPointerLock();
  ovTitle.textContent = title;
  ovSub.textContent = sub;
  btnPlay.classList.toggle('hidden', state.running && !isGameOver);
  btnResume.classList.toggle('hidden', !state.running || isGameOver || state.victory);
  btnRestart.classList.toggle('hidden', !state.running);
  overlay.classList.remove('hidden');
}

function startOrResume(stageOverride = null) {
  audio.unlock();
  overlay.classList.add('hidden');
  state.paused = false;
  if (!state.running || stageOverride !== null) {
    state.running = true;
    WEAPONS[0].mag = 15; WEAPONS[0].reserve = 90;
    WEAPONS[1].mag = 8;  WEAPONS[1].reserve = 40;
    WEAPONS[2].mag = 30; WEAPONS[2].reserve = 180;
    state.hp = 100; state.armor = 50;
    loadStage(stageOverride !== null ? stageOverride : 0, true, false);
  }
  if (!state.sticksVisible) {
    canvas.requestPointerLock?.();
  }
}

// Dual Virtual Joystick Binder (works with Multi-Touch AND Mouse Drag!)
function bindJoystick(zoneEl, knobEl, outObj) {
  let activeId = null;
  let cx = 0, cy = 0;
  const maxR = 44;

  const updateStick = (clientX, clientY) => {
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    const cl = dist > maxR ? maxR / dist : 1;
    const nx = (dx * cl) / maxR;
    const ny = (dy * cl) / maxR;
    knobEl.style.transform = `translate3d(${dx * cl}px, ${dy * cl}px, 0)`;
    outObj.x = Math.abs(nx) < 0.08 ? 0 : nx;
    outObj.y = Math.abs(ny) < 0.08 ? 0 : ny;
  };
  const resetStick = () => {
    activeId = null;
    knobEl.style.transform = '';
    outObj.x = 0;
    outObj.y = 0;
  };

  zoneEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    zoneEl.setPointerCapture(e.pointerId);
    activeId = e.pointerId;
    const r = zoneEl.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    updateStick(e.clientX, e.clientY);
  });
  zoneEl.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activeId) return;
    e.preventDefault();
    updateStick(e.clientX, e.clientY);
  });
  zoneEl.addEventListener('pointerup', (e) => { if (e.pointerId === activeId) resetStick(); });
  zoneEl.addEventListener('pointercancel', (e) => { if (e.pointerId === activeId) resetStick(); });
}

bindJoystick(document.getElementById('stickMove'), document.getElementById('knobMove'), state.stickMove);
bindJoystick(document.getElementById('stickLook'), document.getElementById('knobLook'), state.stickLook);

// Ergonomic Touch Action Buttons (Pointer Events — Zero Long-Press Copy Popups)
const tFire = document.getElementById('tFire');
tFire.addEventListener('pointerdown', (e) => { e.preventDefault(); state.firing = true; fireWeapon(); });
tFire.addEventListener('pointerup', () => { state.firing = false; });
tFire.addEventListener('pointercancel', () => { state.firing = false; });
document.getElementById('tReload').addEventListener('pointerdown', (e) => { e.preventDefault(); triggerReload(); });
document.getElementById('tSwitch').addEventListener('pointerdown', (e) => { e.preventDefault(); selectWeapon((state.weaponIdx + 1) % 3); });
document.getElementById('tJump').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (state.grounded) { state.velY = 6.2; state.grounded = false; }
});
promptBanner.addEventListener('click', () => checkOverdriveInteract());

// Keyboard & Mouse Listeners
window.addEventListener('keydown', (e) => {
  state.keys[e.code] = true;
  if (e.code === 'Digit1') selectWeapon(0);
  if (e.code === 'Digit2') selectWeapon(1);
  if (e.code === 'Digit3') selectWeapon(2);
  if (e.code === 'KeyR') triggerReload();
  if (e.code === 'KeyM') {
    const m = audio.toggleMute();
    btnMute.textContent = m ? 'MUTED' : 'AUDIO';
  }
  if (e.code === 'Escape' && !state.paused) {
    showOverlay('PAUSED', 'The pyroclastic surge is closing in. Resume or jump to any stage.');
  }
  if (e.code === 'KeyE' && state.stageIdx === 3 && !state.victory) checkOverdriveInteract();
});
window.addEventListener('keyup', (e) => { state.keys[e.code] = false; });

window.addEventListener('mousemove', (e) => {
  if (state.paused || document.pointerLockElement !== canvas) return;
  state.yaw -= e.movementX * 0.0022;
  state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch - e.movementY * 0.0022));
});

canvas.addEventListener('mousedown', (e) => {
  if (state.paused || state.sticksVisible) return;
  if (document.pointerLockElement !== canvas) {
    canvas.requestPointerLock?.();
    return;
  }
  if (e.button === 0) { state.firing = true; fireWeapon(); }
});
window.addEventListener('mouseup', () => { state.firing = false; });

// UI Buttons
btnPlay.addEventListener('click', () => startOrResume(0));
btnResume.addEventListener('click', () => startOrResume(null));
btnRestart.addEventListener('click', () => startOrResume(state.stageIdx));
btnPause.addEventListener('click', () => showOverlay('PAUSED', 'Resume your escape or jump to any campaign stage.'));
btnMute.addEventListener('click', () => {
  const m = audio.toggleMute();
  btnMute.textContent = m ? 'MUTED' : 'AUDIO';
});
document.querySelectorAll('.st-btn').forEach((b) => {
  b.addEventListener('click', () => startOrResume(Number(b.dataset.stage)));
});
document.querySelectorAll('.w-slot').forEach((b) => {
  b.addEventListener('click', () => selectWeapon(Number(b.dataset.w)));
});

function checkOverdriveInteract() {
  const def = STAGE_DEFS[3];
  const boss = enemies.getBoss();
  if (boss && boss.alive) return;
  const d = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
  if (d < 4.8) {
    state.victory = true;
    promptBanner.classList.add('hidden');
    audio.playVO(
      'vo_06_victory_escape.mp3',
      'VANCE',
      '"Overdrive locked in! Look behind us—the blast wall just swallowed the bridge. The Ashfall Express is clear of the caldera. We made it out alive."',
      setSubtitle
    );
    showOverlay(
      'ESCAPED THE CALDERA',
      'You fought through the Ash Streets, breached Caldera Rail Yard, cleared the hijacked Ashfall Express, and defeated Krag. The armored train outran the pyroclastic blast!',
      true
    );
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Main 60fps Loop
let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const time = now * 0.001;

  if (!state.paused && state.running) {
    state.blastTimer -= dt;
    if (state.blastTimer <= 0) {
      state.blastTimer = 0;
      showOverlay('PYROCLASTIC SURGE HIT', 'Mount Cinder\'s blast wave overtook the valley before you could escape.', true);
    }

    // Volcanic lightning flash in ash sky
    state.nextLightning -= dt;
    if (state.nextLightning <= 0) {
      state.nextLightning = 6.5 + Math.random() * 8.0;
      lightningFlash.style.opacity = '1';
      setTimeout(() => { lightningFlash.style.opacity = '0'; }, 110);
    }

    // Right Joystick Look/Aim (exponential precision curve for smooth GTA-style aiming!)
    if (state.stickLook.x !== 0 || state.stickLook.y !== 0) {
      const lx = Math.sign(state.stickLook.x) * Math.pow(Math.abs(state.stickLook.x), 1.45);
      const ly = Math.sign(state.stickLook.y) * Math.pow(Math.abs(state.stickLook.y), 1.45);
      state.yaw -= lx * 2.55 * dt;
      state.pitch = Math.max(-1.15, Math.min(1.15, state.pitch - ly * 1.85 * dt));
    }

    if (state.fireCooldown > 0) state.fireCooldown -= dt;
    if (state.firing && WEAPONS[state.weaponIdx].auto) fireWeapon();

    if (state.reloading) {
      state.reloadTimer -= dt;
      if (state.reloadTimer <= 0) {
        const w = WEAPONS[state.weaponIdx];
        const take = Math.min(w.magSize - w.mag, w.reserve);
        w.mag += take; w.reserve -= take;
        state.reloading = false;
        updateHud();
      }
    }

    // Movement (WASD + Left Joystick; outer 82% of left stick auto-sprints!)
    let moveF = (state.keys['KeyW'] || state.keys['ArrowUp'] ? 1 : 0) - (state.keys['KeyS'] || state.keys['ArrowDown'] ? 1 : 0) - state.stickMove.y;
    let moveR = (state.keys['KeyD'] || state.keys['ArrowRight'] ? 1 : 0) - (state.keys['KeyA'] || state.keys['ArrowLeft'] ? 1 : 0) + state.stickMove.x;
    const len = Math.hypot(moveF, moveR);
    if (len > 1) { moveF /= len; moveR /= len; }

    const stickSprint = Math.hypot(state.stickMove.x, state.stickMove.y) > 0.82;
    const sprinting = Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight'] || stickSprint);
    const speed = sprinting ? 9.6 : 6.4;
    const sinY = Math.sin(state.yaw);
    const cosY = Math.cos(state.yaw);

    camera.position.x += (-sinY * moveF + cosY * moveR) * speed * dt;
    camera.position.z += (-cosY * moveF - sinY * moveR) * speed * dt;

    if (state.keys['Space'] && state.grounded) { state.velY = 6.2; state.grounded = false; }
    state.velY -= 16.5 * dt;
    camera.position.y += state.velY * dt;
    if (camera.position.y <= 1.75) { camera.position.y = 1.75; state.velY = 0; state.grounded = true; }

    level.resolvePlayerCollision(camera.position, 0.55);

    const baseShake = STAGE_DEFS[state.stageIdx].onTrain ? 0.008 : 0.003;
    state.camShake = Math.max(0, state.camShake - dt * 0.9);
    const shake = state.camShake + baseShake;
    camera.rotation.y = state.yaw + (Math.random() - 0.5) * shake * 0.4;
    camera.rotation.x = state.pitch + (Math.random() - 0.5) * shake * 0.4;

    if (len > 0.05 && state.grounded) state.bobPhase += dt * (sprinting ? 13 : 9);
    state.recoilKick = Math.max(0, state.recoilKick - dt * 0.55);
    const bobX = Math.cos(state.bobPhase) * 9 * Math.min(1, len);
    const bobY = Math.abs(Math.sin(state.bobPhase)) * 11 * Math.min(1, len);
    const relDip = state.reloading ? 115 : 0;
    weaponImg.style.transform = `translate3d(${bobX}px, ${bobY + state.recoilKick * 120 + relDip}px, 0) rotate(${state.recoilKick * 24}deg)`;

    playerMuzzleLight.position.copy(camera.position);
    if (playerMuzzleLight.intensity > 0) playerMuzzleLight.intensity = Math.max(0, playerMuzzleLight.intensity - dt * 75);

    const def = STAGE_DEFS[state.stageIdx];
    if (def.midVo && !state.midVoPlayed && camera.position.z < def.midVo.zTrigger) {
      state.midVoPlayed = true;
      audio.playVO(def.midVo.file, def.midVo.speaker, def.midVo.text, setSubtitle);
    }

    for (const p of level.pickups) {
      if (!p.collected && Math.hypot(camera.position.x - p.x, camera.position.z - p.z) < 1.65) {
        p.collected = true; p.mesh.visible = false;
        if (p.type === 'medkit') { state.hp = Math.min(100, state.hp + 45); state.armor = Math.min(100, state.armor + 25); }
        else { WEAPONS[0].reserve += 30; WEAPONS[1].reserve += 16; WEAPONS[2].reserve += 60; }
        audio.playSfx('reload', 0.5, 0.1);
        updateHud();
      }
    }

    const distToGoal = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
    if (state.stageIdx < 3) {
      if (distToGoal < 3.0) loadStage(state.stageIdx + 1, false, false);
    } else {
      const boss = enemies.getBoss();
      promptBanner.classList.toggle('hidden', !(boss && !boss.alive && distToGoal < 4.8));
    }

    level.update(dt, time, camera.position);
    enemies.update(dt, time, camera.position, level, damagePlayer);

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const sp = state.sparks[i];
      sp.life -= dt;
      sp.mesh.scale.multiplyScalar(0.88);
      if (sp.life <= 0) {
        scene.remove(sp.mesh); sp.mesh.geometry.dispose(); state.sparks.splice(i, 1);
      }
    }

    drawRadar();
    updateHud();
  } else {
    level.update(dt, time, camera.position);
    drawRadar();
  }

  renderer.render(scene, camera);
}

loadStage(0, true, true);
requestAnimationFrame(animate);
