// ASHFALL EXPRESS — Built with the Moonskai Game Machine (Movie-Production FPS)
import * as THREE from 'three';
import { AudioDirector } from './audio/AudioDirector.js';
import { LevelBuilder, STAGE_DEFS } from './world/LevelBuilder.js';
import { EnemySystem } from './engine/EnemySystem.js';

const WEAPONS = [
  {
    name: '9MM TACTICAL',
    img: './assets/sprites/viewmodel_pistol.png',
    sfx: 'pistol',
    dmg: 28,
    rpm: 360,
    pellets: 1,
    spread: 0.012,
    magSize: 15,
    mag: 15,
    reserve: 90,
    auto: false,
    recoil: 0.045,
    reloadSec: 1.15,
  },
  {
    name: '12-GA SHOTGUN',
    img: './assets/sprites/viewmodel_shotgun.png',
    sfx: 'shotgun',
    dmg: 20,
    rpm: 78,
    pellets: 6,
    spread: 0.058,
    magSize: 8,
    mag: 8,
    reserve: 40,
    auto: false,
    recoil: 0.12,
    reloadSec: 1.65,
  },
  {
    name: 'M4 CARBINE',
    img: './assets/sprites/viewmodel_rifle.png',
    sfx: 'rifle',
    dmg: 24,
    rpm: 620,
    pellets: 1,
    spread: 0.018,
    magSize: 30,
    mag: 30,
    reserve: 180,
    auto: true,
    recoil: 0.036,
    reloadSec: 1.45,
  },
];

// DOM Refs
const canvas = document.getElementById('game');
const overlay = document.getElementById('overlay');
const ovTitle = document.getElementById('ovTitle');
const ovSub = document.getElementById('ovSub');
const btnPlay = document.getElementById('btnPlay');
const btnResume = document.getElementById('btnResume');
const btnRestart = document.getElementById('btnRestart');
const btnMute = document.getElementById('btnMute');
const btnPause = document.getElementById('btnPause');
const weaponImg = document.getElementById('weaponImg');
const muzzleFlash = document.getElementById('muzzleFlash');
const hitmarker = document.getElementById('hitmarker');
const damageFlash = document.getElementById('damageFlash');
const stageLabel = document.getElementById('stageLabel');
const objectiveText = document.getElementById('objectiveText');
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
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 360);
camera.rotation.order = 'YXZ';

// Dynamic 3D muzzle flash light attached to camera
const playerMuzzleLight = new THREE.PointLight(0xffaa44, 0, 14);
scene.add(playerMuzzleLight);

const audio = new AudioDirector();
const level = new LevelBuilder(scene);
const enemies = new EnemySystem(scene, audio);

// Game State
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
  sparks: [],
  keys: Object.create(null),
  touchMove: { x: 0, y: 0 },
};

const raycaster = new THREE.Raycaster();

function setSubtitle(speaker, text, show) {
  if (!show) {
    commsBox.classList.add('hidden');
    return;
  }
  commsSpeaker.textContent = speaker;
  commsText.textContent = text;
  commsBox.classList.remove('hidden');
}

function selectWeapon(idx) {
  if (state.reloading) return;
  state.weaponIdx = idx;
  const w = WEAPONS[idx];
  weaponImg.src = w.img;
  document.querySelectorAll('.w-slot').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.w) === idx);
  });
  updateHud();
}

function updateHud() {
  hpVal.textContent = Math.max(0, Math.round(state.hp));
  hpFill.style.width = `${Math.max(0, state.hp)}%`;
  armVal.textContent = Math.max(0, Math.round(state.armor));
  armFill.style.width = `${Math.max(0, state.armor)}%`;

  const w = WEAPONS[state.weaponIdx];
  ammoMag.textContent = state.reloading ? '--' : w.mag;
  ammoRes.textContent = w.reserve;
  reloadHint.textContent = state.reloading ? 'RELOADING...' : (w.mag === 0 ? 'PRESS [R]' : '[R] RELOAD');

  const mins = Math.floor(Math.max(0, state.blastTimer) / 60);
  const secs = Math.floor(Math.max(0, state.blastTimer) % 60);
  blastTimerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  timerPill.classList.toggle('danger', state.blastTimer < 45);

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
  const geo = new THREE.SphereGeometry(0.11, 6, 6);
  const mat = new THREE.MeshBasicMaterial({ color });
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(point);
  scene.add(m);
  state.sparks.push({ mesh: m, life: 0.14 });
}

function fireWeapon() {
  if (state.paused || state.reloading || state.fireCooldown > 0) return;
  const w = WEAPONS[state.weaponIdx];
  if (w.mag <= 0) {
    triggerReload();
    return;
  }

  w.mag--;
  state.fireCooldown = 60 / w.rpm;
  state.recoilKick = Math.min(0.22, state.recoilKick + w.recoil);
  state.pitch = Math.min(Math.PI / 2.2, state.pitch + w.recoil * 0.22);
  state.camShake = Math.max(state.camShake, w.recoil * 0.55);

  audio.playSfx(w.sfx, 0.8, 0.07);

  // Muzzle flash visual & 3D light
  muzzleFlash.style.opacity = '1';
  muzzleFlash.style.transform = `scale(${0.85 + Math.random() * 0.4}) rotate(${Math.random() * 90}deg)`;
  setTimeout(() => { muzzleFlash.style.opacity = '0'; }, 48);
  playerMuzzleLight.intensity = 9;

  // Hitscan pellets
  let hitAny = false;
  let critAny = false;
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
  setTimeout(() => { damageFlash.style.opacity = '0'; }, 160);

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
    // Refill ammo on fresh campaign/stage jump
    WEAPONS[0].mag = 15; WEAPONS[0].reserve = 90;
    WEAPONS[1].mag = 8;  WEAPONS[1].reserve = 40;
    WEAPONS[2].mag = 30; WEAPONS[2].reserve = 180;
    state.hp = 100; state.armor = 50;
    loadStage(stageOverride !== null ? stageOverride : 0, true);
  }
  if (!('ontouchstart' in window)) {
    canvas.requestPointerLock?.();
  }
}

// Input Listeners
window.addEventListener('keydown', (e) => {
  state.keys[e.code] = true;
  if (e.code === 'Digit1') selectWeapon(0);
  if (e.code === 'Digit2') selectWeapon(1);
  if (e.code === 'Digit3') selectWeapon(2);
  if (e.code === 'KeyR') triggerReload();
  if (e.code === 'KeyM') {
    const m = audio.toggleMute();
    btnMute.textContent = m ? 'MUTED' : 'AUDIO ON';
  }
  if (e.code === 'Escape' && !state.paused) {
    showOverlay('PAUSED', 'The pyroclastic surge is still closing in. Resume when ready or jump to any stage.');
  }
  if (e.code === 'KeyE' && state.stageIdx === 3 && !state.victory) {
    checkOverdriveInteract();
  }
});
window.addEventListener('keyup', (e) => { state.keys[e.code] = false; });

window.addEventListener('mousemove', (e) => {
  if (state.paused || document.pointerLockElement !== canvas) return;
  state.yaw -= e.movementX * 0.0022;
  state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch - e.movementY * 0.0022));
});

canvas.addEventListener('mousedown', (e) => {
  if (state.paused) return;
  if (document.pointerLockElement !== canvas && !('ontouchstart' in window)) {
    canvas.requestPointerLock?.();
    return;
  }
  if (e.button === 0) {
    state.firing = true;
    fireWeapon();
  }
});
window.addEventListener('mouseup', () => { state.firing = false; });

// UI Buttons
btnPlay.addEventListener('click', () => startOrResume(0));
btnResume.addEventListener('click', () => startOrResume(null));
btnRestart.addEventListener('click', () => startOrResume(state.stageIdx));
btnPause.addEventListener('click', () => showOverlay('PAUSED', 'Resume your escape or jump to any campaign stage.'));
btnMute.addEventListener('click', () => {
  const m = audio.toggleMute();
  btnMute.textContent = m ? 'MUTED' : 'AUDIO ON';
});
document.querySelectorAll('.st-btn').forEach((b) => {
  b.addEventListener('click', () => startOrResume(Number(b.dataset.stage)));
});

// Mobile Touch Support
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  document.getElementById('touchControls').classList.remove('hidden');
  const pad = document.getElementById('movePad');
  const knob = document.getElementById('moveKnob');
  let padId = null, padCenter = { x: 0, y: 0 };
  pad.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0]; padId = t.identifier;
    const r = pad.getBoundingClientRect();
    padCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  pad.addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === padId) {
        const dx = Math.max(-36, Math.min(36, t.clientX - padCenter.x));
        const dy = Math.max(-36, Math.min(36, t.clientY - padCenter.y));
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        state.touchMove.x = dx / 36;
        state.touchMove.y = dy / 36;
      }
    }
  });
  pad.addEventListener('touchend', () => {
    padId = null; knob.style.transform = ''; state.touchMove.x = 0; state.touchMove.y = 0;
  });

  // Right-half screen drag to aim
  let lookId = null, lastX = 0, lastY = 0;
  canvas.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    if (t.clientX > window.innerWidth * 0.35) { lookId = t.identifier; lastX = t.clientX; lastY = t.clientY; }
  });
  canvas.addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === lookId) {
        state.yaw -= (t.clientX - lastX) * 0.005;
        state.pitch = Math.max(-1.1, Math.min(1.1, state.pitch - (t.clientY - lastY) * 0.005));
        lastX = t.clientX; lastY = t.clientY;
      }
    }
  });
  canvas.addEventListener('touchend', () => { lookId = null; });

  document.getElementById('tFire').addEventListener('touchstart', (e) => { e.preventDefault(); state.firing = true; fireWeapon(); });
  document.getElementById('tFire').addEventListener('touchend', () => { state.firing = false; });
  document.getElementById('tReload').addEventListener('touchstart', (e) => { e.preventDefault(); triggerReload(); });
  document.getElementById('tSwitch').addEventListener('touchstart', (e) => { e.preventDefault(); selectWeapon((state.weaponIdx + 1) % 3); });
}

function checkOverdriveInteract() {
  const def = STAGE_DEFS[3];
  const boss = enemies.getBoss();
  if (boss && boss.alive) return;
  const d = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
  if (d < 4.5) {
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
    // Countdown volcanic blast
    state.blastTimer -= dt;
    if (state.blastTimer <= 0) {
      state.blastTimer = 0;
      showOverlay('PYROCLASTIC SURGE HIT', 'Mount Cinder\'s blast wave overtook the valley before you could escape.', true);
    }

    // Automatic firing for M4
    if (state.fireCooldown > 0) state.fireCooldown -= dt;
    if (state.firing && WEAPONS[state.weaponIdx].auto) fireWeapon();

    // Reload progression
    if (state.reloading) {
      state.reloadTimer -= dt;
      if (state.reloadTimer <= 0) {
        const w = WEAPONS[state.weaponIdx];
        const need = w.magSize - w.mag;
        const take = Math.min(need, w.reserve);
        w.mag += take;
        w.reserve -= take;
        state.reloading = false;
        updateHud();
      }
    }

    // Player Movement (WASD + Touch)
    let moveF = (state.keys['KeyW'] || state.keys['ArrowUp'] ? 1 : 0) - (state.keys['KeyS'] || state.keys['ArrowDown'] ? 1 : 0) - state.touchMove.y;
    let moveR = (state.keys['KeyD'] || state.keys['ArrowRight'] ? 1 : 0) - (state.keys['KeyA'] || state.keys['ArrowLeft'] ? 1 : 0) + state.touchMove.x;
    const len = Math.hypot(moveF, moveR);
    if (len > 1) { moveF /= len; moveR /= len; }

    const sprinting = Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight']);
    const speed = sprinting ? 9.6 : 6.4;
    const sinY = Math.sin(state.yaw);
    const cosY = Math.cos(state.yaw);

    camera.position.x += (-sinY * moveF + cosY * moveR) * speed * dt;
    camera.position.z += (-cosY * moveF - sinY * moveR) * speed * dt;

    // Jump & gravity
    if (state.keys['Space'] && state.grounded) {
      state.velY = 6.2;
      state.grounded = false;
    }
    state.velY -= 16.5 * dt;
    camera.position.y += state.velY * dt;
    if (camera.position.y <= 1.75) {
      camera.position.y = 1.75;
      state.velY = 0;
      state.grounded = true;
    }

    // Collision against level walls & cover
    level.resolvePlayerCollision(camera.position, 0.55);

    // Subtle train vibration or volcanic tremor
    const baseShake = STAGE_DEFS[state.stageIdx].onTrain ? 0.008 : 0.003;
    state.camShake = Math.max(0, state.camShake - dt * 0.9);
    const shake = state.camShake + baseShake;
    camera.rotation.y = state.yaw + (Math.random() - 0.5) * shake * 0.4;
    camera.rotation.x = state.pitch + (Math.random() - 0.5) * shake * 0.4;

    // Procedural Weapon Viewmodel Bob + Recoil + Reload Dip
    if (len > 0.05 && state.grounded) state.bobPhase += dt * (sprinting ? 13 : 9);
    state.recoilKick = Math.max(0, state.recoilKick - dt * 0.55);
    const bobX = Math.cos(state.bobPhase) * 10 * Math.min(1, len);
    const bobY = Math.abs(Math.sin(state.bobPhase)) * 12 * Math.min(1, len);
    const relDip = state.reloading ? 115 : 0;
    const kickY = state.recoilKick * 120;
    const kickRot = state.recoilKick * 24;
    weaponImg.style.transform = `translate3d(${bobX}px, ${bobY + kickY + relDip}px, 0) rotate(${kickRot}deg)`;

    // Decay 3D muzzle flash light
    playerMuzzleLight.position.copy(camera.position);
    if (playerMuzzleLight.intensity > 0) playerMuzzleLight.intensity = Math.max(0, playerMuzzleLight.intensity - dt * 75);

    // Mid-stage voiceover trigger (Stage 1 Krag Hijack Broadcast)
    const def = STAGE_DEFS[state.stageIdx];
    if (def.midVo && !state.midVoPlayed && camera.position.z < def.midVo.zTrigger) {
      state.midVoPlayed = true;
      audio.playVO(def.midVo.file, def.midVo.speaker, def.midVo.text, setSubtitle);
    }

    // Pickups collection
    for (const p of level.pickups) {
      if (!p.collected && Math.hypot(camera.position.x - p.x, camera.position.z - p.z) < 1.65) {
        p.collected = true;
        p.mesh.visible = false;
        if (p.type === 'medkit') {
          state.hp = Math.min(100, state.hp + 45);
          state.armor = Math.min(100, state.armor + 25);
        } else {
          WEAPONS[0].reserve += 30;
          WEAPONS[1].reserve += 16;
          WEAPONS[2].reserve += 60;
        }
        audio.playSfx('reload', 0.5, 0.1);
        updateHud();
      }
    }

    // Goal Progression & Stage Transitions
    const distToGoal = Math.hypot(camera.position.x - def.goalX, camera.position.z - def.goalZ);
    if (state.stageIdx < 3) {
      if (distToGoal < 3.0) {
        loadStage(state.stageIdx + 1, false);
      }
    } else {
      const boss = enemies.getBoss();
      if (boss && !boss.alive && distToGoal < 4.5) {
        promptBanner.classList.remove('hidden');
      } else {
        promptBanner.classList.add('hidden');
      }
    }

    // Update world, enemies, and sparks
    level.update(dt, time, camera.position);
    enemies.update(dt, time, camera.position, level, damagePlayer);

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const sp = state.sparks[i];
      sp.life -= dt;
      sp.mesh.scale.multiplyScalar(0.88);
      if (sp.life <= 0) {
        scene.remove(sp.mesh);
        sp.mesh.geometry.dispose();
        state.sparks.splice(i, 1);
      }
    }

    updateHud();
  } else {
    // Gentle atmospheric motion on title screen
    level.update(dt, time, camera.position);
  }

  renderer.render(scene, camera);
}

// Boot into Stage 1 backdrop immediately so Title Screen has live 3D volcanic city behind it
loadStage(0, true, true);
requestAnimationFrame(animate);
