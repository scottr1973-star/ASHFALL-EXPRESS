// ASHFALL EXPRESS v3.0 — Dual-Fire Hex HUD, Volumetric Fireballs, Grenades, Blood/Gore & 95s Body Persistence
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createPhotoGradePass } from './graphics/photoGradePass.js';
import { AudioDirector } from './audio/AudioDirector.js';
import { LevelBuilder, STAGE_DEFS } from './world/LevelBuilder.js';
import { EnemySystem } from './engine/EnemySystem.js';
import { VfxSystem } from './engine/VfxSystem.js';

const WEAPONS = [
  { name: '9MM TACTICAL',  img: './assets/sprites/viewmodel_pistol.png',   offsetY: 16, sfx: 'pistol',  dmg: 30, rpm: 370, pellets: 1, spread: 0.012, magSize: 15, mag: 15, reserve: 105, auto: false, recoil: 0.045, reloadSec: 1.10, sfxDur: 0.35, unlocked: true,  hasScope: false, hasGL: false },
  { name: '12-GA SHOTGUN', img: './assets/sprites/viewmodel_shotgun.png',  offsetY: 0,  sfx: 'shotgun', dmg: 22, rpm: 82,  pellets: 6, spread: 0.055, magSize: 8,  mag: 8,  reserve: 48,  auto: false, recoil: 0.125, reloadSec: 1.60, sfxDur: 0.95, unlocked: true,  hasScope: false, hasGL: false },
  { name: 'M4 CARBINE',    img: './assets/sprites/viewmodel_rifle.png',    offsetY: 0,  sfx: 'rifle',   dmg: 27, rpm: 640, pellets: 1, spread: 0.015, magSize: 30, mag: 30, reserve: 210, auto: true,  recoil: 0.034, reloadSec: 1.40, sfxDur: 0.24, unlocked: true,  hasScope: true,  hasGL: false },
  { name: 'M4 + M203 GL',  img: './assets/sprites/viewmodel_rifle_gl.png', offsetY: 0,  sfx: 'rifle',   dmg: 30, rpm: 660, pellets: 1, spread: 0.012, magSize: 30, mag: 30, reserve: 240, auto: true,  recoil: 0.032, reloadSec: 1.35, sfxDur: 0.24, unlocked: false, hasScope: true,  hasGL: true  },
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
const btnAutoAim = document.getElementById('btnAutoAim');
const btnScope = document.getElementById('btnScope');
const scopeOverlay = document.getElementById('scopeOverlay');
const crosshairEl = document.getElementById('crosshair');
const lockRing = document.getElementById('lockRing');
const btnMute = document.getElementById('btnMute');
const btnPause = document.getElementById('btnPause');
const btnSticks = document.getElementById('btnSticks');
const btnFullscreen = document.getElementById('btnFullscreen');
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
const hpVal = document.getElementById('hpVal');
const armVal = document.getElementById('armVal');
const ammoMag = document.getElementById('ammoMag');
const ammoRes = document.getElementById('ammoRes');
const grenCountTop = document.getElementById('grenCountTop');
const grenCountBtn = document.getElementById('grenCountBtn');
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
// v9.1 Procedural Volcanic-Sunset Environment Map for real metallic gloss, reflections & glare on Mobile + PC!
(() => {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const ec = document.createElement('canvas');
    ec.width = 256; ec.height = 128;
    const eg = ec.getContext('2d');
    const gr = eg.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0.00, '#1e2738');
    gr.addColorStop(0.38, '#5a3a32');
    gr.addColorStop(0.50, '#ff8d44');
    gr.addColorStop(0.58, '#4a2b20');
    gr.addColorStop(1.00, '#1a1514');
    eg.fillStyle = gr; eg.fillRect(0, 0, 256, 128);
    // Specular sun/eruption hotspots for crisp metal & wet puddle glare
    eg.fillStyle = 'rgba(255, 224, 165, 0.92)';
    eg.beginPath(); eg.arc(128, 56, 18, 0, Math.PI * 2); eg.fill();
    eg.fillStyle = 'rgba(170, 210, 255, 0.65)';
    eg.beginPath(); eg.arc(46, 36, 14, 0, Math.PI * 2); eg.fill();
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.85;
    envTex.dispose();
    pmrem.dispose();
  } catch {}
})();
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMappingExposure = 1.28;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 420);
camera.rotation.order = 'YXZ';

// v4.0 Photorealistic Cinema Post-Processing (HDR Bloom + Film Color Grading)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.24, 0.45, 0.85);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());
const photoGradePass = createPhotoGradePass(window.innerWidth, window.innerHeight);
photoGradePass.uniforms.uVignette.value = 0.08;
photoGradePass.uniforms.uContrast.value = 1.04;
photoGradePass.uniforms.uSaturation.value = 1.10;
photoGradePass.uniforms.uSharpness.value = 0.36;
composer.addPass(photoGradePass);

const playerMuzzleLight = new THREE.PointLight(0xffaa44, 0, 16);
scene.add(playerMuzzleLight);

const audio = new AudioDirector();
const level = new LevelBuilder(scene);
const enemies = new EnemySystem(scene, audio);
const vfx = new VfxSystem(scene, audio);

const state = {
  running: false,
  qualityMode: 'basic',
  paused: true,
  stageIdx: 0,
  hp: 100,
  armor: 50,
  grenades: 6,
  grenadeCd: 0,
  blastTimer: 10800,
  yaw: 0,
  pitch: 0,
  velY: 0,
  vaultTimer: 0,
  grounded: true,
  crouched: false,
  eyeHeight: 1.75,
  runToggled: false,
  strafeLeftHeld: false,
  strafeRightHeld: false,
  weaponIdx: 2,
  fireCooldown: 0,
  reloading: false,
  reloadTimer: 0,
  recoilKick: 0,
  bobPhase: 0,
  stepTimer: 0,
  camShake: 0,
  midVoPlayed: false,
  firingLeft: false,
  firingRight: false,
  firingMouse: false,
  victory: false,
  autoAim: true,
  scoped: false,
  curFov: 72,
  chX: window.innerWidth * 0.5,
  chY: window.innerHeight * 0.5,
  lockedEnemy: null,
  sticksVisible: false,
  nextLightning: 5.5,
  keys: Object.create(null),
  stickMove: { x: 0, y: 0 },
  stickLook: { x: 0, y: 0 },
};

const raycaster = new THREE.Raycaster();
const tmpDir = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const tmpUp = new THREE.Vector3();
const tmpProj = new THREE.Vector3();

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
function toggleAutoAim() {
  state.autoAim = !state.autoAim;
  if (btnAutoAim) {
    btnAutoAim.textContent = state.autoAim ? 'AIM:ON' : 'AIM:OFF';
    btnAutoAim.classList.toggle('on', state.autoAim);
  }
  if (!state.autoAim && lockRing) lockRing.classList.add('hidden');
}
if (btnAutoAim) btnAutoAim.addEventListener('click', toggleAutoAim);

// v10.3 RE4 Wii-Style Auto-Aim: Snaps the crosshair directly onto visible hostiles within range & cone,
// with smooth non-fighting camera assist when the look stick is calm!
function updateAutoAim(dt) {
  const cx = window.innerWidth * 0.5;
  const cy = window.innerHeight * 0.5;
  if (!state.autoAim) {
    state.lockedEnemy = null;
    if (lockRing) lockRing.classList.add('hidden');
    if (crosshairEl) {
      state.chX += (cx - state.chX) * Math.min(1, dt * 18);
      state.chY += (cy - state.chY) * Math.min(1, dt * 18);
      crosshairEl.style.left = `${state.chX}px`;
      crosshairEl.style.top = `${state.chY}px`;
      crosshairEl.classList.remove('locked');
    }
    return;
  }

  camera.getWorldDirection(tmpDir);
  let best = null;
  let bestScore = Infinity;
  const maxDist = state.scoped ? 96 : 64;
  const maxAngle = state.scoped ? 0.24 : 0.42; // ~24 deg unscoped RE4 Wii snap cone

  for (const e of enemies.enemies) {
    if (!e.alive) continue;
    const baseY = e.root.position.y || 0;
    const aimY = baseY + (e.aiState === 'CROUCH' ? e.cfg.height * 0.48 : e.cfg.height * 0.62);
    const tx = e.root.position.x - camera.position.x;
    const ty = aimY - camera.position.y;
    const tz = e.root.position.z - camera.position.z;
    const dist = Math.hypot(tx, ty, tz);
    if (dist < 1.0 || dist > maxDist) continue;
    if (!level.hasLineOfSight(camera.position.x, camera.position.z, e.root.position.x, e.root.position.z, camera.position.y - 0.1, aimY)) continue;

    const invD = 1 / dist;
    const dot = THREE.MathUtils.clamp(tmpDir.x * tx * invD + tmpDir.y * ty * invD + tmpDir.z * tz * invD, -1, 1);
    const ang = Math.acos(dot);
    if (ang < maxAngle) {
      const score = ang + dist * 0.0022;
      if (score < bestScore) {
        bestScore = score;
        best = { e, aimY, tx, ty, tz, dist };
      }
    }
  }

  if (best) {
    state.lockedEnemy = best;
    if (lockRing) lockRing.classList.remove('hidden');

    // Project target torso to 2D screen space and SNAP the crosshair onto the enemy (RE4 Wii style!)
    tmpProj.set(best.e.root.position.x, best.aimY, best.e.root.position.z);
    tmpProj.project(camera);
    if (crosshairEl && tmpProj.z >= -1 && tmpProj.z <= 1) {
      const targetSx = THREE.MathUtils.clamp((tmpProj.x * 0.5 + 0.5) * window.innerWidth, 44, window.innerWidth - 44);
      const targetSy = THREE.MathUtils.clamp((-tmpProj.y * 0.5 + 0.5) * window.innerHeight, 44, window.innerHeight - 44);
      const snapLerp = Math.min(1, dt * 26);
      state.chX += (targetSx - state.chX) * snapLerp;
      state.chY += (targetSy - state.chY) * snapLerp;
      crosshairEl.style.left = `${state.chX}px`;
      crosshairEl.style.top = `${state.chY}px`;
      crosshairEl.classList.add('locked');
    }

    // Gentle magnetic camera pull toward target when look stick is not actively fighting it
    const lookMag = Math.hypot(state.stickLook.x, state.stickLook.y);
    if (lookMag < 0.35) {
      const desiredYaw = Math.atan2(-best.tx, -best.tz);
      let dyaw = desiredYaw - state.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      const horiz = Math.hypot(best.tx, best.tz);
      const desiredPitch = THREE.MathUtils.clamp(Math.atan2(best.ty, Math.max(0.25, horiz)), -0.85, 0.85);
      const pull = Math.min(1, dt * (state.scoped ? 4.5 : 5.2) * (1 - lookMag / 0.35));
      state.yaw += dyaw * pull;
      state.pitch += (desiredPitch - state.pitch) * pull;
    }
  } else {
    state.lockedEnemy = null;
    if (lockRing) lockRing.classList.add('hidden');
    if (crosshairEl) {
      const retLerp = Math.min(1, dt * 18);
      state.chX += (cx - state.chX) * retLerp;
      state.chY += (cy - state.chY) * retLerp;
      crosshairEl.style.left = `${state.chX}px`;
      crosshairEl.style.top = `${state.chY}px`;
      crosshairEl.classList.remove('locked');
    }
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}
btnFullscreen.addEventListener('click', toggleFullscreen);

function setSubtitle(speaker, text, show) {
  if (!show) { commsBox.classList.add('hidden'); return; }
  commsSpeaker.textContent = speaker;
  commsText.textContent = text;
  commsBox.classList.remove('hidden');
}

let resetLookStickFn = null;
function setScoped(on) {
  const w = WEAPONS[state.weaponIdx];
  const allow = !!(on && w && w.hasScope && !state.reloading && !state.paused);
  state.scoped = allow;
  // v10.3: Always clear any residual right-stick velocity when toggling scope so camera NEVER locks to the sky!
  if (resetLookStickFn) resetLookStickFn();
  state.stickLook.x = 0;
  state.stickLook.y = 0;
  if (allow && Math.abs(state.pitch) > 0.85) {
    state.pitch = THREE.MathUtils.clamp(state.pitch, -0.55, 0.55);
  }
  if (scopeOverlay) scopeOverlay.classList.toggle('hidden', !allow);
  if (btnScope) btnScope.classList.toggle('on', allow);
  if (weaponImg) weaponImg.style.opacity = allow ? '0' : '1';
  if (crosshairEl) crosshairEl.style.opacity = allow ? '0' : '1';
}
if (btnScope) {
  btnScope.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!WEAPONS[state.weaponIdx].hasScope) {
      selectWeapon(WEAPONS[3].unlocked ? 3 : 2);
    }
    setScoped(!state.scoped);
  });
}

function selectWeapon(idx) {
  if (state.reloading) return;
  const step = idx >= state.weaponIdx ? 1 : -1;
  let wrapped = ((idx % WEAPONS.length) + WEAPONS.length) % WEAPONS.length;
  for (let tries = 0; tries < WEAPONS.length; tries++) {
    if (WEAPONS[wrapped].unlocked) break;
    wrapped = ((wrapped + step) % WEAPONS.length + WEAPONS.length) % WEAPONS.length;
  }
  state.weaponIdx = wrapped;
  const w = WEAPONS[wrapped];
  weaponImg.src = w.img;
  weaponName.textContent = w.name;
  if (!w.hasScope && state.scoped) setScoped(false);
  updateHud();
}

function addCameraShake(amt) {
  state.camShake = Math.max(state.camShake, amt);
}

function triggerDetonation(center, radius, maxDmg, intensity = 1.15) {
  vfx.spawnExplosion(center, radius, intensity, addCameraShake);
  const res = enemies.applyExplosionDamage(center, radius, maxDmg, vfx);
  if (res.hits > 0) {
    audio.playSfx('hit', 0.85, 0.05);
    hitmarker.classList.toggle('crit', res.kills > 0);
    hitmarker.style.opacity = '1';
    setTimeout(() => { hitmarker.style.opacity = '0'; }, 140);
  }
  // Chain-detonate nearby barrels & vehicles!
  const chained = level.damageExplodablesInRadius(center, radius * 0.9);
  for (const ex of chained) {
    setTimeout(() => {
      triggerDetonation(new THREE.Vector3(ex.x, ex.y, ex.z), ex.radius, ex.maxDmg, ex.intensity);
    }, 140);
  }
  // Slight splash damage if player is standing right on top of blast
  const playerDist = Math.hypot(camera.position.x - center.x, camera.position.z - center.z);
  if (playerDist < radius * 0.65) {
    const selfDmg = Math.round(32 * (1 - playerDist / (radius * 0.65)));
    if (selfDmg > 3) damagePlayer(selfDmg);
  }
  updateHud();
}

function throwFragGrenade() {
  if (state.paused || !state.running || state.grenades <= 0 || state.grenadeCd > 0) return;
  const w = WEAPONS[state.weaponIdx];
  const isLauncher = !!(w && w.hasGL);
  state.grenades--;
  state.grenadeCd = isLauncher ? 0.55 : 0.65;
  camera.getWorldDirection(tmpDir);
  const origin = camera.position.clone().addScaledVector(tmpDir, 0.72);
  origin.y -= 0.14;
  if (isLauncher) {
    audio.playSfx('shotgun', 0.72, 0.12, 0.35);
    state.recoilKick = Math.min(0.24, state.recoilKick + 0.14);
    addCameraShake(0.12);
    vfx.spawnMuzzleFire(origin, tmpDir, tmpRight, tmpUp, true);
  }
  vfx.throwGrenade(origin, tmpDir, (detPos) => {
    triggerDetonation(detPos, isLauncher ? 9.5 : 8.5, isLauncher ? 225 : 195, isLauncher ? 1.45 : 1.3);
  }, isLauncher);
  updateHud();
}

function drawRadar() {
  const ctx = radarCtx;
  const W = radarCanvas.width;
  const H = radarCanvas.height;
  const cx = W / 2, cy = H / 2;
  const scale = 1.6;

  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,150,90,0.20)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 37, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = 'rgba(255, 165, 95, 0.16)';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, 40, -Math.PI * 0.72, -Math.PI * 0.28);
  ctx.closePath();
  ctx.fill();

  const cosY = Math.cos(-state.yaw);
  const sinY = Math.sin(-state.yaw);
  const toRadar = (wx, wz) => {
    const dx = wx - camera.position.x;
    const dz = wz - camera.position.z;
    const rx = (dx * cosY - dz * sinY) * scale;
    const ry = (dx * sinY + dz * cosY) * scale;
    const r = Math.hypot(rx, ry);
    const maxR = 40;
    const cl = r > maxR ? maxR / r : 1;
    return [cx + rx * cl, cy + ry * cl];
  };

  const def = STAGE_DEFS[state.stageIdx];
  const [gx, gy] = toRadar(def.goalX, def.goalZ);
  ctx.fillStyle = '#38ff9c';
  ctx.beginPath(); ctx.arc(gx, gy, 4.0, 0, Math.PI * 2); ctx.fill();

  for (const e of enemies.enemies) {
    if (!e.alive) continue;
    const [ex, ey] = toRadar(e.root.position.x, e.root.position.z);
    ctx.fillStyle = e.cfg.isBoss ? '#ffd24a' : (e.firingNow ? '#ffffff' : '#ff3c26');
    ctx.beginPath();
    ctx.arc(ex, ey, e.cfg.isBoss ? 4.2 : 2.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 4.5);
  ctx.lineTo(cx - 3.5, cy + 3.5);
  ctx.lineTo(cx + 3.5, cy + 3.5);
  ctx.closePath();
  ctx.fill();
}

function updateHud() {
  hpVal.textContent = Math.max(0, Math.round(state.hp));
  armVal.textContent = Math.max(0, Math.round(state.armor));

  const w = WEAPONS[state.weaponIdx];
  ammoMag.textContent = state.reloading ? '--' : w.mag;
  ammoRes.textContent = w.reserve;
  grenCountTop.textContent = state.grenades;
  grenCountBtn.textContent = state.grenades;
  reloadHint.textContent = state.reloading ? 'RELOADING...' : (w.mag === 0 ? 'RELOAD!' : `${w.mag}/${w.reserve}`);

  const totalSec = Math.max(0, Math.floor(state.blastTimer));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  blastTimerEl.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  timerPill.classList.toggle('danger', state.blastTimer < 45);

  const alive = enemies.aliveCount();
  enemyCountTag.textContent = alive > 0 ? `${alive} HOSTILES` : 'AREA CLEAR';

  const def = STAGE_DEFS[state.stageIdx];
  const distM = Math.max(0, Math.round(Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ)));
  distTag.textContent = `${distM}m`;

  const boss = enemies.getBoss();
  if (boss && state.stageIdx === STAGE_DEFS.length - 1) {
    bossBarWrap.classList.remove('hidden');
    bossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
  } else {
    bossBarWrap.classList.add('hidden');
  }
}

function loadStage(idx, resetTimer = false, silent = false) {
  state.stageIdx = idx;
  try { localStorage.setItem('ashfall_save_v9', JSON.stringify({ stageIdx: idx, blastTimer: state.blastTimer })); } catch {}
  state.victory = false;
  state.midVoPlayed = false;
  state.playedBeats = new Set();
  state.bossDialogueStage = 0;
  state.hp = Math.max(state.hp, 85);
  state.armor = Math.max(state.armor, 40);
  state.grenades = Math.max(state.grenades, 6);
  if (resetTimer) state.blastTimer = 10800;

  const def = STAGE_DEFS[idx];
  vfx.clearStageFX();
  level.buildStage(idx);
  enemies.spawnStageEnemies(def.enemies);

  camera.position.set(def.spawn[0], def.spawn[1], def.spawn[2]);
  state.yaw = 0;
  state.pitch = 0;
  state.velY = 0;
  state.vaultTimer = 0;
  state.grounded = true;
  state.crouched = false;
  state.eyeHeight = 1.75;
  document.getElementById('tCrouch')?.classList.remove('active');

  stageLabel.textContent = def.shortTag;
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
  audio.playSfx('reload', 0.78, 0.04);
  updateHud();
}

function fireWeapon() {
  if (state.paused || state.reloading || state.fireCooldown > 0) return;
  const w = WEAPONS[state.weaponIdx];
  if (w.mag <= 0) { triggerReload(); return; }

  w.mag--;
  state.fireCooldown = 60 / w.rpm;
  state.recoilKick = Math.min(0.22, state.recoilKick + w.recoil);
  state.pitch = Math.min(Math.PI / 2.2, state.pitch + w.recoil * 0.18);
  addCameraShake(w.recoil * 0.55);

  audio.playSfx(w.sfx, 0.82, 0.07, w.sfxDur);
  muzzleFlash.style.opacity = '1';
  muzzleFlash.style.transform = `scale(${0.85 + Math.random() * 0.45}) rotate(${Math.random() * 90}deg)`;
  setTimeout(() => { muzzleFlash.style.opacity = '0'; }, 48);
  playerMuzzleLight.intensity = 10.5;

  // Calculate CENTERED world-space muzzle origin, spawn real 3D muzzle fire/gunsmoke & eject brass casing
  camera.getWorldDirection(tmpDir);
  tmpRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
  tmpUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
  const muzzleOrigin = camera.position.clone()
    .addScaledVector(tmpDir, 0.85)
    .addScaledVector(tmpRight, 0.04)
    .addScaledVector(tmpUp, -0.14);
  vfx.spawnMuzzleFire(muzzleOrigin, tmpDir, tmpRight, tmpUp, w.pellets > 1);
  vfx.spawnShellCasing(muzzleOrigin.clone().addScaledVector(tmpRight, 0.14), tmpRight, tmpUp);

  let hitAny = false, critAny = false;
  for (let p = 0; p < w.pellets; p++) {
    const spreadScale = state.scoped ? 0.22 : ((state.autoAim && state.lockedEnemy) ? 0.35 : 1.0);
    const sx = (Math.random() - 0.5) * w.spread * spreadScale;
    const sy = (Math.random() - 0.5) * w.spread * spreadScale;
    if (state.autoAim && state.lockedEnemy && p < 3) {
      // Exact lock-on center shot onto locked hostile!
      const tgt = new THREE.Vector3(
        state.lockedEnemy.e.root.position.x,
        state.lockedEnemy.aimY,
        state.lockedEnemy.e.root.position.z
      );
      const aimDir = tgt.sub(camera.position).normalize();
      raycaster.set(camera.position, aimDir);
    } else {
      raycaster.setFromCamera(new THREE.Vector2(sx, sy), camera);
    }

    // v10.2 Extended 130m Solid Ballistics for reliable scoped & mid-range hit registration!
    const wallHit = level.raycastWorldObstacle(raycaster, 130);
    const maxHitDist = wallHit ? wallHit.distance : 130;

    const enemyRes = enemies.raycastHit(raycaster, w.dmg, vfx, maxHitDist);
    const expRes = !enemyRes ? level.raycastExplodable(raycaster, w.dmg) : null;
    const validExp = (expRes && expRes.point.distanceTo(camera.position) <= maxHitDist + 0.35) ? expRes : null;

    let endPt = wallHit ? wallHit.point : camera.position.clone().addScaledVector(raycaster.ray.direction, 72);
    if (enemyRes) {
      hitAny = true;
      if (enemyRes.isHeadshot) critAny = true;
      endPt = enemyRes.point;
      vfx.spawnImpactSparks(enemyRes.point, enemyRes.isHeadshot ? 0xffe066 : 0xff3318, 4);
    } else if (validExp) {
      hitAny = true;
      endPt = validExp.point;
      audio.playSfx('metal_hit', 0.45, 0.12, 0.22);
      vfx.spawnImpactSparks(validExp.point, 0xffaa33, 8);
      if (validExp.exploded) {
        triggerDetonation(new THREE.Vector3(validExp.ex.x, validExp.ex.y, validExp.ex.z), validExp.ex.radius, validExp.ex.maxDmg, validExp.ex.intensity);
      }
    } else if (wallHit && p < 2) {
      vfx.spawnImpactSparks(wallHit.point, 0xffd28a, 5);
    }

    if (p < 3) {
      vfx.spawnPlayerTracer(muzzleOrigin, endPt, w.pellets > 1);
    }
  }

  if (hitAny) {
    audio.playSfx('hit', critAny ? 0.88 : 0.58, 0.05);
    hitmarker.classList.toggle('crit', critAny);
    hitmarker.style.opacity = '1';
    setTimeout(() => { hitmarker.style.opacity = '0'; }, 125);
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
  addCameraShake(0.15);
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
  state.firingLeft = false;
  state.firingRight = false;
  state.firingMouse = false;
  if (document.pointerLockElement) document.exitPointerLock();
  ovTitle.textContent = title;
  ovSub.textContent = sub;
  btnPlay.classList.toggle('hidden', state.running && !isGameOver);
  btnResume.classList.toggle('hidden', !state.running || isGameOver || state.victory);
  btnRestart.classList.toggle('hidden', !state.running);
  overlay.classList.remove('hidden');
}

function startOrResume(stageOverride = null) {
  audio.stopTitleTheme(850);
  audio.unlock();
  overlay.classList.add('hidden');
  state.paused = false;
  if (!state.running || stageOverride !== null) {
    state.running = true;
    WEAPONS[0].mag = 15; WEAPONS[0].reserve = 105;
    WEAPONS[1].mag = 8;  WEAPONS[1].reserve = 48;
    WEAPONS[2].mag = 30; WEAPONS[2].reserve = 210;
    state.hp = 100; state.armor = 50; state.grenades = 6;
    loadStage(stageOverride !== null ? stageOverride : 0, true, false);
  }
  if (!state.sticksVisible) {
    try { const p = canvas.requestPointerLock?.(); if (p && p.catch) p.catch(() => {}); } catch {}
  }
}

function triggerJump() {
  if (!state.running || state.paused) return;
  if (state.grounded && !state.crouching) {
    state.velY = 6.5;
    state.grounded = false;
  }
}

// v7.5: 3-Tier Device Performance & Volcanic Activity Presets (MOBILE / BASIC PC / HIGH-END PC)
const btnQuality = document.getElementById('btnQuality');
function applyQualityPreset(mode) {
  if (!['mobile', 'basic', 'high'].includes(mode)) mode = 'basic';
  state.qualityMode = mode;
  try { localStorage.setItem('ashfall_quality_v75', mode); } catch {}
  const dpr = window.devicePixelRatio || 1;
  if (mode === 'mobile') {
    renderer.setPixelRatio(1.0);
    bloomPass.enabled = false;
    photoGradePass.enabled = false;
    if (btnQuality) btnQuality.textContent = 'QUAL:MOB';
  } else if (mode === 'basic') {
    renderer.setPixelRatio(Math.min(dpr, 1.25));
    bloomPass.enabled = true;
    bloomPass.strength = 0.14;
    photoGradePass.enabled = true;
    if (btnQuality) btnQuality.textContent = 'QUAL:PC';
  } else {
    renderer.setPixelRatio(Math.min(dpr, 2.0));
    bloomPass.enabled = true;
    bloomPass.strength = 0.24;
    photoGradePass.enabled = true;
    if (btnQuality) btnQuality.textContent = 'QUAL:HI';
  }
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  level.setQualityPreset(mode);
  vfx.setQualityPreset(mode);
  document.querySelectorAll('.qual-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.qual === mode);
  });
}

document.querySelectorAll('.qual-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyQualityPreset(btn.dataset.qual));
});
if (btnQuality) {
  btnQuality.addEventListener('click', () => {
    const order = ['mobile', 'basic', 'high'];
    const next = order[(order.indexOf(state.qualityMode) + 1) % order.length];
    applyQualityPreset(next);
  });
}

// Auto-detect sensible default quality tier on boot (MOBILE on touch/phone, BASIC PC on desktop)
(() => {
  let saved = null;
  try { saved = localStorage.getItem('ashfall_quality_v75'); } catch {}
  const isTouchDev = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth < 820);
  applyQualityPreset(saved || (isTouchDev ? 'mobile' : 'basic'));
})();

// Dual Virtual Joystick Binder (Multi-Touch Pointer IDs + Mouse Drag + Tap Center to Jump!)
function bindJoystick(zoneEl, knobEl, outObj) {
  let activeId = null;
  let cx = 0, cy = 0;
  let downTime = 0, downX = 0, downY = 0, startCenterDist = 999, maxDragDist = 0;
  const maxR = 40;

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
    try { zoneEl.setPointerCapture(e.pointerId); } catch {}
    activeId = e.pointerId;
    const r = zoneEl.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    downTime = performance.now();
    downX = e.clientX;
    downY = e.clientY;
    startCenterDist = Math.hypot(e.clientX - cx, e.clientY - cy);
    maxDragDist = 0;
    updateStick(e.clientX, e.clientY);
  });
  zoneEl.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activeId) return;
    e.preventDefault();
    maxDragDist = Math.max(maxDragDist, Math.hypot(e.clientX - downX, e.clientY - downY));
    updateStick(e.clientX, e.clientY);
  });
  zoneEl.addEventListener('pointerup', (e) => {
    if (e.pointerId !== activeId) return;
    const heldMs = performance.now() - downTime;
    const r = zoneEl.getBoundingClientRect();
    const centerTapLimit = Math.max(28, r.width * 0.28);
    if (heldMs < 280 && maxDragDist < 16 && startCenterDist <= centerTapLimit) {
      triggerJump();
    }
    resetStick();
  });
  zoneEl.addEventListener('pointercancel', (e) => { if (e.pointerId === activeId) resetStick(); });
  zoneEl.addEventListener('lostpointercapture', (e) => { if (e.pointerId === activeId) resetStick(); });
  window.addEventListener('blur', resetStick);
  return resetStick;
}

bindJoystick(document.getElementById('stickMove'), document.getElementById('knobMove'), state.stickMove);
resetLookStickFn = bindJoystick(document.getElementById('stickLook'), document.getElementById('knobLook'), state.stickLook);

// Helper for multi-touch hold buttons
function bindHoldBtn(id, onDown, onUp) {
  const el = document.getElementById(id);
  let activeId = null;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    activeId = e.pointerId;
    el.classList.add('active');
    onDown();
  });
  const end = (e) => {
    if (e.pointerId !== activeId) return;
    activeId = null;
    el.classList.remove('active');
    onUp();
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// DUAL FIRE BUTTONS (BOTH LEFT AND RIGHT SIDES!)
bindHoldBtn('tFireLeft',  () => { state.firingLeft = true; fireWeapon(); },  () => { state.firingLeft = false; });
bindHoldBtn('tFireRight', () => { state.firingRight = true; fireWeapon(); }, () => { state.firingRight = false; });

// STRAFE LEFT & STRAFE RIGHT
bindHoldBtn('tStrafeL', () => { state.strafeLeftHeld = true; },  () => { state.strafeLeftHeld = false; });
bindHoldBtn('tStrafeR', () => { state.strafeRightHeld = true; }, () => { state.strafeRightHeld = false; });

// GRENADE BUTTON
document.getElementById('tGrenade').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  throwFragGrenade();
});

// CROUCH TOGGLE BUTTON
const tCrouch = document.getElementById('tCrouch');
tCrouch.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  state.crouched = !state.crouched;
  tCrouch.classList.toggle('active', state.crouched);
});

// RUN TOGGLE BUTTON
const tRun = document.getElementById('tRun');
tRun.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  state.runToggled = !state.runToggled;
  tRun.classList.toggle('active', state.runToggled);
});

// RELOAD / USE BUTTON
document.getElementById('tReload').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (!promptBanner.classList.contains('hidden')) {
    checkOverdriveInteract();
  } else {
    triggerReload();
  }
});

// SLIM BOTTOM WEAPON SWITCHER ARROWS
document.getElementById('btnPrevWeapon').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  selectWeapon(state.weaponIdx - 1);
});
document.getElementById('btnNextWeapon').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  selectWeapon(state.weaponIdx + 1);
});

promptBanner.addEventListener('click', () => checkOverdriveInteract());

// Keyboard & Mouse Listeners
window.addEventListener('keydown', (e) => {
  state.keys[e.code] = true;
  if (e.code === 'Digit1') selectWeapon(0);
  if (e.code === 'Digit2') selectWeapon(1);
  if (e.code === 'Digit3') selectWeapon(2);
  if (e.code === 'Digit4' && WEAPONS[3].unlocked) selectWeapon(3);
  if (e.code === 'KeyZ') {
    if (!WEAPONS[state.weaponIdx].hasScope) selectWeapon(WEAPONS[3].unlocked ? 3 : 2);
    setScoped(!state.scoped);
  }
  if (e.code === 'KeyR') { setScoped(false); triggerReload(); }
  if (e.code === 'KeyG' || e.code === 'KeyQ') throwFragGrenade();
  if (e.code === 'KeyC' || e.code === 'ControlLeft') {
    state.crouched = !state.crouched;
    tCrouch.classList.toggle('active', state.crouched);
  }
  if (e.code === 'KeyT') toggleAutoAim();
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'KeyM') {
    const m = audio.toggleMute();
    btnMute.textContent = m ? 'OFF' : 'SFX';
  }
  if (e.code === 'Escape' && !state.paused) {
    showOverlay('PAUSED', 'The pyroclastic surge is closing in. Resume or jump to any stage.');
  }
  if (e.code === 'KeyE' && state.stageIdx === STAGE_DEFS.length - 1 && !state.victory) checkOverdriveInteract();
});
window.addEventListener('keyup', (e) => { state.keys[e.code] = false; });

window.addEventListener('mousemove', (e) => {
  if (state.paused || document.pointerLockElement !== canvas) return;
  const sens = state.scoped ? 0.00084 : 0.00198;
  state.yaw -= e.movementX * sens;
  state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch - e.movementY * sens));
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('mousedown', (e) => {
  if (state.paused || state.sticksVisible) return;
  if (document.pointerLockElement !== canvas) {
    try { const p = canvas.requestPointerLock?.(); if (p && p.catch) p.catch(() => {}); } catch {}
    return;
  }
  if (e.button === 0) { state.firingMouse = true; fireWeapon(); }
  if (e.button === 2) {
    if (WEAPONS[state.weaponIdx].hasScope) setScoped(!state.scoped);
    else throwFragGrenade();
  }
});
window.addEventListener('mouseup', () => { state.firingMouse = false; });

// UI Buttons

// v9.3: Iron Serpent Theme on Start Screen (auto-starts on first gesture or button click)
const btnThemeSong = document.getElementById('btnThemeSong');
audio.playTitleTheme();
const _unlockTitleTheme = () => {
  if (!state.running && !audio.titleThemePlaying && !audio.muted) {
    audio.playTitleTheme();
  }
  window.removeEventListener('pointerdown', _unlockTitleTheme);
  window.removeEventListener('keydown', _unlockTitleTheme);
};
window.addEventListener('pointerdown', _unlockTitleTheme, { passive: true });
window.addEventListener('keydown', _unlockTitleTheme, { passive: true });
if (btnThemeSong) {
  btnThemeSong.addEventListener('click', (e) => {
    e.stopPropagation();
    const on = audio.toggleTitleTheme();
    btnThemeSong.textContent = on ? '🎵 IRON SERPENT: ON' : '🔇 IRON SERPENT: OFF';
  });
}

btnPlay.addEventListener('click', () => startOrResume(0));
btnResume.addEventListener('click', () => startOrResume(null));
btnRestart.addEventListener('click', () => startOrResume(state.stageIdx));
btnPause.addEventListener('click', () => showOverlay('PAUSED', 'Resume your escape or jump to any campaign stage.'));
btnMute.addEventListener('click', () => {
  const m = audio.toggleMute();
  btnMute.textContent = m ? 'OFF' : 'SFX';
});
document.querySelectorAll('.st-btn').forEach((b) => {
  b.addEventListener('click', () => startOrResume(Number(b.dataset.stage)));
});

function checkOverdriveInteract() {
  const def = STAGE_DEFS[STAGE_DEFS.length - 1];
  const boss = enemies.getBoss();
  if (boss && boss.alive) return;
  const d = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
  if (d < 5.0) {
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
      'You fought through the burning Ash Streets, breached Caldera Rail Yard, cleared the hijacked Ashfall Express, and defeated Krag. The armored train outran the pyroclastic blast!',
      true
    );
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  photoGradePass.uniforms.uResolution?.value?.set(window.innerWidth, window.innerHeight);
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

    if (state.grenadeCd > 0) state.grenadeCd -= dt;
    const targetFov = state.scoped ? 30 : 72;
    if (Math.abs(state.curFov - targetFov) > 0.08) {
      state.curFov += (targetFov - state.curFov) * Math.min(1, dt * 14);
      camera.fov = state.curFov;
      camera.updateProjectionMatrix();
    }

    // Volcanic lightning flash in ash sky
    state.nextLightning -= dt;
    if (state.nextLightning <= 0) {
      state.nextLightning = 6.5 + Math.random() * 8.0;
      lightningFlash.style.opacity = '1';
      setTimeout(() => { lightningFlash.style.opacity = '0'; }, 110);
    }

    // v10.6 Balanced Right Joystick Look/Aim (exact halfway sweet spot: 0.10 deadzone, 1.58 curve, 2.08 yaw / 1.42 pitch, 0.42x scoped)
    const rawLx = Math.abs(state.stickLook.x) < 0.10 ? 0 : (state.stickLook.x - Math.sign(state.stickLook.x) * 0.10) / 0.90;
    const rawLy = Math.abs(state.stickLook.y) < 0.10 ? 0 : (state.stickLook.y - Math.sign(state.stickLook.y) * 0.10) / 0.90;
    if (rawLx !== 0 || rawLy !== 0) {
      const lx = Math.sign(rawLx) * Math.pow(Math.abs(rawLx), 1.58);
      const ly = Math.sign(rawLy) * Math.pow(Math.abs(rawLy), 1.58);
      const scopeScale = state.scoped ? 0.42 : 1.0;
      state.yaw -= lx * 2.08 * scopeScale * dt;
      state.pitch = Math.max(-1.12, Math.min(1.12, state.pitch - ly * 1.42 * scopeScale * dt));
    }
    updateAutoAim(dt);

    const firingAny = state.firingLeft || state.firingRight || state.firingMouse;
    if (state.fireCooldown > 0) state.fireCooldown -= dt;
    if (firingAny && WEAPONS[state.weaponIdx].auto) fireWeapon();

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

    // Movement (WASD + Left Joystick + Strafe Left/Right Hex Buttons)
    let moveF = (state.keys['KeyW'] || state.keys['ArrowUp'] ? 1 : 0)
      - (state.keys['KeyS'] || state.keys['ArrowDown'] ? 1 : 0)
      - state.stickMove.y;
    let moveR = (state.keys['KeyD'] || state.keys['ArrowRight'] || state.strafeRightHeld ? 1 : 0)
      - (state.keys['KeyA'] || state.keys['ArrowLeft'] || state.strafeLeftHeld ? 1 : 0)
      + state.stickMove.x;
    const len = Math.hypot(moveF, moveR);
    if (len > 1) { moveF /= len; moveR /= len; }

    const stickSprint = Math.hypot(state.stickMove.x, state.stickMove.y) > 0.85;
    const sprinting = !state.crouched && Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight'] || state.runToggled || stickSprint);
    const speed = state.crouched ? 3.8 : (sprinting ? 9.8 : 6.5);
    const sinY = Math.sin(state.yaw);
    const cosY = Math.cos(state.yaw);

    camera.position.x += (-sinY * moveF + cosY * moveR) * speed * dt;
    camera.position.z += (-cosY * moveF - sinY * moveR) * speed * dt;

    // Smooth crouch height & jump physics
    const targetEye = state.crouched ? 1.08 : 1.75;
    state.eyeHeight += (targetEye - state.eyeHeight) * Math.min(1, dt * 12);

    if (state.vaultTimer > 0) state.vaultTimer = Math.max(0, state.vaultTimer - dt);
    const curFeetY = Math.max(0, camera.position.y - state.eyeHeight);
    const climbZone = (!(state.vaultTimer > 0) && level.getClimbZone)
      ? level.getClimbZone(camera.position.x, camera.position.z, curFeetY)
      : null;
    const climbing = Boolean(climbZone && (moveF > 0.18 || moveF < -0.18 || state.keys['Space']));

    if (climbing) {
      // v10.0: Smooth Ladder & Chain-Link Fence Climbing + Top-Rail Vault/Jump-Off to the OTHER Side!
      state.crouched = false;
      tCrouch.classList.remove('active');
      const climbDir = (state.keys['Space'] || moveF > 0.18) ? 1 : -1;
      const climbSpeed = climbZone.kind === 'ladder' ? 5.2 : 4.6;
      if (climbZone.kind === 'fence' && climbDir > 0 && curFeetY >= climbZone.maxY - 0.42) {
        // Vault cleanly over the top rail onto the OTHER side of the fence and drop down!
        let crossX = -sinY;
        let crossZ = -cosY;
        if (climbZone.crossAxis === 'x') {
          const sideSign = Math.abs(climbZone.cx - camera.position.x) > 0.08
            ? Math.sign(climbZone.cx - camera.position.x)
            : (crossX >= 0 ? 1 : -1);
          camera.position.x = climbZone.cx + sideSign * 1.18;
        } else if (climbZone.crossAxis === 'z') {
          const sideSign = Math.abs(climbZone.cz - camera.position.z) > 0.08
            ? Math.sign(climbZone.cz - camera.position.z)
            : (crossZ >= 0 ? 1 : -1);
          camera.position.z = climbZone.cz + sideSign * 1.18;
        } else {
          camera.position.x += crossX * 1.25;
          camera.position.z += crossZ * 1.25;
        }
        camera.position.y = climbZone.maxY + state.eyeHeight + 0.18;
        state.velY = 3.8;
        state.grounded = false;
        state.vaultTimer = 0.48;
      } else {
        state.velY = 0;
        camera.position.y = Math.max(
          climbZone.minY + state.eyeHeight,
          Math.min(climbZone.maxY + state.eyeHeight, camera.position.y + climbDir * climbSpeed * dt)
        );
        state.grounded = true;
      }
    } else {
      if (state.keys['Space'] && state.grounded) {
        state.crouched = false;
        tCrouch.classList.remove('active');
        state.velY = 6.3;
        state.grounded = false;
      }
      const floorY = level.getFloorHeight(camera.position.x, camera.position.z, curFeetY);
      state.velY -= 16.5 * dt;
      camera.position.y += state.velY * dt;
      const minCamY = floorY + state.eyeHeight;
      if (camera.position.y <= minCamY) {
        camera.position.y = minCamY;
        state.velY = 0;
        state.grounded = true;
      } else if (state.grounded && camera.position.y - minCamY < 0.45 && state.velY <= 0) {
        // Smoothly stick to downward ramps/stairs without bouncing
        camera.position.y = minCamY;
        state.velY = 0;
      } else {
        state.grounded = false;
      }
    }

    const finalFeetY = Math.max(0, camera.position.y - state.eyeHeight);
    level.resolvePlayerCollision(camera.position, 0.55, finalFeetY);

    const def = STAGE_DEFS[state.stageIdx];
    const baseShake = def.onTrain ? 0.008 : 0.003;
    state.camShake = Math.max(0, state.camShake - dt * 0.95);
    const shake = state.camShake + baseShake;
    camera.rotation.y = state.yaw + (Math.random() - 0.5) * shake * 0.42;
    camera.rotation.x = state.pitch + (Math.random() - 0.5) * shake * 0.42;

    // Weapon bob & studio footsteps
    if (len > 0.12 && state.grounded) {
      state.bobPhase += dt * (sprinting ? 13.5 : (state.crouched ? 6.5 : 9.2));
      state.stepTimer -= dt;
      if (state.stepTimer <= 0) {
        state.stepTimer = sprinting ? 0.30 : (state.crouched ? 0.56 : 0.44);
        audio.playFootstep(sprinting, def.onTrain);
      }
    }
    state.recoilKick = Math.max(0, state.recoilKick - dt * 0.55);
    const bobX = Math.cos(state.bobPhase) * 8 * Math.min(1, len);
    const bobY = Math.abs(Math.sin(state.bobPhase)) * 10 * Math.min(1, len);
    const relDip = state.reloading ? 115 : 0;
    const wOffY = WEAPONS[state.weaponIdx].offsetY || 0;
    weaponImg.style.transform = `translate3d(${bobX}px, ${bobY + wOffY + state.recoilKick * 110 + relDip}px, 0) rotate(${state.recoilKick * 9}deg)`;

    playerMuzzleLight.position.copy(camera.position);
    if (playerMuzzleLight.intensity > 0) playerMuzzleLight.intensity = Math.max(0, playerMuzzleLight.intensity - dt * 78);

    if (def.dialogueBeats) {
      if (!state.playedBeats) state.playedBeats = new Set();
      for (let bi = 0; bi < def.dialogueBeats.length; bi++) {
        if (state.playedBeats.has(bi)) continue;
        const beat = def.dialogueBeats[bi];
        const minYOk = beat.minY === undefined || finalFeetY >= beat.minY;
        if (camera.position.z < beat.zTrigger && minYOk) {
          state.playedBeats.add(bi);
          audio.playVO(beat.file || null, beat.speaker, beat.text, setSubtitle);
          break;
        }
      }
    }
    if (state.stageIdx === STAGE_DEFS.length - 1) {
      const boss = enemies.getBoss();
      if (boss && boss.alive) {
        const hpPct = boss.hp / boss.maxHp;
        if (hpPct < 0.70 && state.bossDialogueStage < 1) {
          state.bossDialogueStage = 1;
          audio.playVO(null, 'KRAG — IRONJAW LEADER', '"You think a few rounds are stopping me?! Ironjaw owns this locomotive!"', setSubtitle);
        } else if (hpPct < 0.35 && state.bossDialogueStage < 2) {
          state.bossDialogueStage = 2;
          audio.playVO(null, 'VANCE (RADIO)', '"Krag\'s armor is cracking! Finish him and slam that Overdrive throttle forward!"', setSubtitle);
        }
      }
    }

    for (const p of level.pickups) {
      if (!p.collected && Math.hypot(camera.position.x - p.x, camera.position.z - p.z) < 1.85 && Math.abs(finalFeetY - (p.y || 0)) < 1.75) {
        p.collected = true; p.mesh.visible = false;
        if (p.type === 'rifle_gl') {
          WEAPONS[3].unlocked = true;
          WEAPONS[3].mag = WEAPONS[3].magSize;
          WEAPONS[3].reserve = Math.min(300, WEAPONS[3].reserve + 90);
          state.grenades = Math.min(12, state.grenades + 6);
          selectWeapon(3);
          audio.playVO(null, 'TACTICAL ACQUISITION', '"Picked up M4A1 Carbine w/ 4× ACOG Scope & M203 40mm Grenade Launcher! [Right-Click / Z / SCOPE] Zoom • [G / Q / GRN] Launch 40mm"', setSubtitle);
        } else if (p.type === 'medkit') {
          state.hp = Math.min(100, state.hp + 45);
          state.armor = Math.min(100, state.armor + 25);
        } else if (p.type === 'grenade') {
          state.grenades = Math.min(12, state.grenades + 3);
        } else {
          WEAPONS[0].reserve += 30; WEAPONS[1].reserve += 16; WEAPONS[2].reserve += 60; WEAPONS[3].reserve += 60;
        }
        audio.playSfx('reload', 0.52, 0.1);
        updateHud();
      }
    }

    const distToGoal = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
    if (state.stageIdx < STAGE_DEFS.length - 1) {
      if (distToGoal < 3.2) loadStage(state.stageIdx + 1, false, false);
    } else {
      const boss = enemies.getBoss();
      promptBanner.classList.toggle('hidden', !(boss && !boss.alive && distToGoal < 5.0));
    }

    level.update(dt, time, camera.position);
    vfx.update(dt, time, camera.position, level, (impact, hitPos) => {
      const dist = hitPos.distanceTo(camera.position);
      const shakeFn = dist < 48 ? addCameraShake : null;
      if (impact.kind === 'explodable_destroyed' && impact.ex) {
        triggerDetonation(hitPos, impact.ex.radius, impact.ex.maxDmg, impact.ex.intensity);
      } else {
        vfx.spawnExplosion(hitPos, impact.kind === 'explodable_damaged' ? 5.2 : 4.8, 0.95, shakeFn);
        if (impact.kind === 'structure_damaged') audio.playSfx('explosion', Math.max(0.25, 0.85 - dist * 0.01), 0.12);
      }
    });
    enemies.update(dt, time, camera.position, level, damagePlayer, vfx.getActiveGrenadePositions());

    drawRadar();
    updateHud();
  } else {
    level.update(dt, time, camera.position);
    vfx.update(dt, time, camera.position, level);
    drawRadar();
  }

  if (state.qualityMode === 'mobile') renderer.render(scene, camera); else composer.render();
}

loadStage(0, true, true);
requestAnimationFrame(animate);

window.__ashfall = {
  state, camera, level, vfx, enemies, applyQualityPreset, triggerJump,
  loadStage: (idx) => { startOrResume(idx); },
  teleport: (x, y, z, yaw = 0, pitch = 0) => {
    camera.position.set(x, y, z);
    state.yaw = yaw;
    state.pitch = pitch;
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;
  },
  strikeFirstVehicle: () => {
    const v = level.explodables.find((e) => e.type === 'vehicle' && !e.exploded);
    if (!v) return null;
    const hitPos = new THREE.Vector3(v.x, 1.1, v.z);
    const res = level.checkFireballImpact(hitPos);
    vfx.spawnConcreteDebris(hitPos, 14);
    vfx.spawnExplosion(hitPos, 5.5, 1.05, addCameraShake);
    return res ? res.kind : null;
  },
};
