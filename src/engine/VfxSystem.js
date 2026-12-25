// Ashfall Express v4.0 — Dragon Fighter GLSL Volumetric Fireballs, Real 3D Muzzle Fire & Smoke, Blood/Gore & Meteors
import * as THREE from 'three';
import { FireballVfxManager } from '../graphics/fireballFx.js';

function makeRealisticSmokeTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
  g.addColorStop(0.0, 'rgba(180,170,162,0.58)');
  g.addColorStop(0.5, 'rgba(95,88,82,0.34)');
  g.addColorStop(1.0, 'rgba(20,18,16,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeMuzzleConeTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.translate(64, 64);
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    const g = ctx.createLinearGradient(0, 0, 0, -58);
    g.addColorStop(0.0, 'rgba(255,255,245,1.0)');
    g.addColorStop(0.32, 'rgba(255,200,72,0.88)');
    g.addColorStop(0.70, 'rgba(255,85,12,0.45)');
    g.addColorStop(1.0, 'rgba(255,30,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.lineTo(0, -58 + (i % 2) * 14);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.5, 'rgba(255,220,120,0.9)');
  core.addColorStop(1, 'rgba(255,90,10,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}


function makeGlossySplatterTex() {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.save(); g.translate(S * 0.5, S * 0.5); g.beginPath();
  for (let i = 0; i <= 44; i++) {
    const a = (i / 44) * Math.PI * 2;
    const spike = Math.pow(0.5 + 0.5 * Math.sin(a * 7.0 + 0.6), 2.4) * 32
                + Math.pow(0.5 + 0.5 * Math.cos(a * 13.0 - 1.1), 3.0) * 24;
    const r = 34 + spike + Math.sin(a * 3.0) * 10;
    if (i === 0) g.moveTo(Math.cos(a)*r, Math.sin(a)*r); else g.lineTo(Math.cos(a)*r, Math.sin(a)*r);
  }
  g.closePath();
  const grd = g.createRadialGradient(-8, -8, 6, 0, 0, 88);
  grd.addColorStop(0.0, 'rgba(46, 2, 4, 0.98)');
  grd.addColorStop(0.45, 'rgba(104, 4, 9, 0.95)');
  grd.addColorStop(0.82, 'rgba(138, 9, 14, 0.86)');
  grd.addColorStop(1.0, 'rgba(78, 2, 5, 0.0)');
  g.fillStyle = grd; g.fill();
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.sin(i * 4.7) * 0.28;
    const sR = 30 + (i % 5) * 6, len = 32 + ((i * 19) % 58), w0 = 3.5 + (i % 4) * 1.4;
    g.save(); g.rotate(a); g.beginPath();
    g.moveTo(sR, -w0);
    g.quadraticCurveTo(sR + len * 0.55, -w0 * 0.35, sR + len, 0);
    g.quadraticCurveTo(sR + len * 0.55,  w0 * 0.35, sR,  w0);
    g.closePath();
    g.fillStyle = i % 3 === 0 ? 'rgba(72, 3, 6, 0.94)' : 'rgba(126, 7, 11, 0.88)';
    g.fill(); g.restore();
  }
  const sheen = g.createRadialGradient(-12, -14, 2, -10, -12, 26);
  sheen.addColorStop(0.0, 'rgba(255, 215, 215, 0.45)');
  sheen.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  g.fillStyle = sheen;
  g.beginPath(); g.ellipse(-10, -12, 24, 14, -0.45, 0, Math.PI * 2); g.fill();
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeCharredHoleTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const soot = g.createRadialGradient(128, 128, 30, 128, 128, 120);
  soot.addColorStop(0.0, 'rgba(8, 5, 4, 0.96)');
  soot.addColorStop(0.55, 'rgba(24, 12, 6, 0.78)');
  soot.addColorStop(1.0, 'rgba(15, 8, 4, 0.0)');
  g.fillStyle = soot; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.save(); g.translate(128, 128); g.beginPath();
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r = 48 + Math.sin(a * 5) * 9 + Math.cos(a * 9) * 6;
    if (i === 0) g.moveTo(Math.cos(a)*r, Math.sin(a)*r); else g.lineTo(Math.cos(a)*r, Math.sin(a)*r);
  }
  g.closePath();
  g.lineWidth = 8; g.strokeStyle = 'rgba(255, 108, 22, 0.85)'; g.stroke();
  g.fillStyle = '#060403'; g.fill();
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class VfxSystem {
  constructor(scene, audio) {
    this.scene = scene;
    this.audio = audio;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.fireballMgr = new FireballVfxManager(this.group);
    this.smokeTex = makeRealisticSmokeTex();
    this.muzzleTex = makeMuzzleConeTex();
    this.muzzleBlasts = [];

    this.explosions = [];
    this.grenades = [];
    this.particles = [];
    this.tracers = [];
    this.bloodPools = [];
    this.skyFireballs = [];
    this.nextSkyFireball = 1.2;

    // Shared rounded geometries for performance
    this.geoSphereLow = new THREE.SphereGeometry(1, 12, 10);
    this.geoSphereMed = new THREE.SphereGeometry(1, 16, 12);
    this.geoEmber = new THREE.SphereGeometry(0.08, 6, 6);
    this.geoBlood = new THREE.SphereGeometry(0.075, 6, 6);
    this.geoShell = new THREE.CylinderGeometry(0.016, 0.016, 0.055, 8);
    this.geoRing = new THREE.RingGeometry(0.65, 1.0, 28);
    this.geoDecal = new THREE.CircleGeometry(1, 20);
    this.geoGrenadeBody = new THREE.SphereGeometry(0.11, 14, 10);
    this.geoGrenadeCap = new THREE.CylinderGeometry(0.04, 0.045, 0.07, 10);

    this.bloodSplatterTex = makeGlossySplatterTex();
    this.charredHoleTex = makeCharredHoleTex();
    this.matBloodDark = new THREE.MeshPhysicalMaterial({
      map: this.bloodSplatterTex,
      transparent: true,
      opacity: 0.96,
      roughness: 0.06,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    this.matBloodBright = new THREE.MeshPhysicalMaterial({ color: 0xa6080d, roughness: 0.06, metalness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.04 });
    this.matBloodArterial = new THREE.MeshPhysicalMaterial({ color: 0x5c0206, roughness: 0.06, metalness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.04 });
    this.matScorch = new THREE.MeshBasicMaterial({
      map: this.charredHoleTex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    this.matShell = new THREE.MeshStandardMaterial({ color: 0xd9a84e, roughness: 0.25, metalness: 0.9 });
    this.matGrenade = new THREE.MeshStandardMaterial({ color: 0x2f3b2c, roughness: 0.48, metalness: 0.55 });
    this.matGrenadeLed = new THREE.MeshBasicMaterial({ color: 0xff2a14 });
  }

  clearStageFX() {
    while (this.group.children.length > 0) this.group.remove(this.group.children.pop());
    this.explosions = [];
    this.grenades = [];
    this.particles = [];
    this.tracers = [];
    this.bloodPools = [];
    this.skyFireballs = [];
    this.muzzleBlasts = [];
  }

  // --- REALISTIC 3D GUN MUZZLE FIRE + RISING GUNSMOKE + HOT SPARKS ---
  spawnMuzzleFire(origin, dir, rightVec, upVec, isShotgun = false) {
    const sc = isShotgun ? 0.56 : 0.36;
    const mat = new THREE.SpriteMaterial({
      map: this.muzzleTex,
      color: 0xfff2cc,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      rotation: Math.random() * Math.PI * 2,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(origin);
    sp.scale.set(sc, sc, 1);
    this.group.add(sp);
    this.muzzleBlasts.push({ sprite: sp, life: 0.055, maxLife: 0.055 });

    // Translucent wispy gunsmoke drifting upward from hot barrel
    const smokeMat = new THREE.SpriteMaterial({
      map: this.smokeTex,
      color: 0xd4ccc4,
      transparent: true,
      opacity: isShotgun ? 0.46 : 0.28,
      depthWrite: false,
    });
    const sm = new THREE.Sprite(smokeMat);
    sm.position.copy(origin).addScaledVector(dir, 0.14);
    sm.scale.setScalar(isShotgun ? 0.32 : 0.22);
    this.group.add(sm);
    this.particles.push({
      mesh: sm,
      vx: (Math.random() - 0.5) * 0.45 + rightVec.x * 0.15,
      vy: 0.75 + Math.random() * 0.45,
      vz: (Math.random() - 0.5) * 0.45 + dir.z * 0.3,
      gravity: -0.4,
      drag: 0.94,
      life: 0.48,
      maxLife: 0.48,
      spin: false,
      growRate: 1.35,
    });

    // Hot supersonic muzzle sparks shooting out the barrel
    const sparkN = isShotgun ? 8 : 4;
    for (let i = 0; i < sparkN; i++) {
      const m = new THREE.Mesh(this.geoEmber, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfff2b0 : 0xff8224 }));
      m.position.copy(origin);
      m.scale.setScalar(0.32);
      this.group.add(m);
      const spd = 8 + Math.random() * 9;
      this.particles.push({
        mesh: m,
        vx: dir.x * spd + (Math.random() - 0.5) * 2.8,
        vy: dir.y * spd + (Math.random() - 0.5) * 2.4,
        vz: dir.z * spd + (Math.random() - 0.5) * 2.8,
        gravity: 11.0,
        drag: 0.92,
        life: 0.12 + Math.random() * 0.10,
        maxLife: 0.22,
        spin: false,
      });
    }
  }

  // --- VOLUMETRIC FIREBALL EXPLOSION ---
  spawnExplosion(pos, radius = 6.5, intensity = 1.0, onCameraShake = null) {
    const center = pos.clone();
    if (this.audio) this.audio.playSfx('explosion', Math.min(1.0, 0.85 * intensity), 0.08);
    if (onCameraShake) onCameraShake(Math.min(0.45, 0.24 * intensity));

    // 1. Dragon Fighter GLSL Volumetric Turbulent Fireball Core!
    const core = this.fireballMgr.createFireball('breath', 'european', 0xff5a12);
    core.position.copy(center);
    core.scale.setScalar(0.85 * intensity);
    this.group.add(core);

    // 2. Layered rolling volumetric flame lobes
    const lobes = [];
    const flameColors = [0xffae22, 0xff6210, 0xff3b08, 0xffd25a, 0xd9260a];
    const lobeCount = Math.round(12 * Math.max(0.8, intensity));
    for (let i = 0; i < lobeCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: flameColors[i % flameColors.length],
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(this.geoSphereLow, mat);
      const ang = (i / lobeCount) * Math.PI * 2 + Math.random() * 0.4;
      const elev = (Math.random() - 0.15) * 1.1;
      const spd = (2.2 + Math.random() * 4.2) * intensity;
      m.position.copy(center).add(new THREE.Vector3(Math.cos(ang) * 0.3, Math.max(0.1, Math.random() * 0.4), Math.sin(ang) * 0.3));
      m.scale.setScalar((0.55 + Math.random() * 0.65) * intensity);
      this.group.add(m);
      lobes.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: Math.max(1.2, elev * spd + 2.8 * intensity),
        vz: Math.sin(ang) * spd,
        grow: (2.2 + Math.random() * 2.0) * intensity,
      });
    }

    // 3. Rising dark volcanic smoke plumes
    const smokes = [];
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x1a1513 : 0x2b221e,
        roughness: 1.0,
        metalness: 0.0,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      });
      const m = new THREE.Mesh(this.geoSphereLow, mat);
      const ang = Math.random() * Math.PI * 2;
      m.position.copy(center).add(new THREE.Vector3(Math.cos(ang) * 0.6, 0.4 + Math.random() * 0.8, Math.sin(ang) * 0.6));
      m.scale.setScalar((0.7 + Math.random() * 0.6) * intensity);
      this.group.add(m);
      smokes.push({
        mesh: m,
        vx: Math.cos(ang) * (1.2 + Math.random() * 1.8),
        vy: 2.6 + Math.random() * 2.8,
        vz: Math.sin(ang) * (1.2 + Math.random() * 1.8),
        grow: 1.8 + Math.random() * 1.4,
      });
    }

    // 4. Expanding ground shockwave ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffaa44, transparent: true, opacity: 0.88, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const ring = new THREE.Mesh(this.geoRing, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(center.x, Math.max(0.08, center.y * 0.25), center.z);
    ring.scale.setScalar(0.5);
    this.group.add(ring);

    // 5. Dynamic explosion point light
    const light = new THREE.PointLight(0xff7722, 26 * intensity, radius * 3.8, 1.4);
    light.position.set(center.x, center.y + 1.4, center.z);
    this.group.add(light);

    // 6. Scorch decal on ground
    const scorch = new THREE.Mesh(this.geoDecal, this.matScorch.clone());
    scorch.rotation.x = -Math.PI / 2;
    scorch.position.set(center.x, 0.025, center.z);
    scorch.scale.setScalar(Math.min(3.4, radius * 0.36));
    this.group.add(scorch);
    this.bloodPools.push({ mesh: scorch, age: 0, maxAge: 95 });

    // 7. Flying burning ember sparks
    const sparkCount = Math.round(28 * intensity);
    for (let i = 0; i < sparkCount; i++) {
      const m = new THREE.Mesh(this.geoEmber, new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xfff0a0 : 0xff6b1a }));
      m.position.copy(center).add(new THREE.Vector3(0, 0.3, 0));
      this.group.add(m);
      const ang = Math.random() * Math.PI * 2;
      const spd = 4.0 + Math.random() * 10.5 * intensity;
      this.particles.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 3.5 + Math.random() * 8.5 * intensity,
        vz: Math.sin(ang) * spd,
        gravity: 16.5,
        drag: 0.985,
        life: 0.75 + Math.random() * 0.95,
        maxLife: 1.7,
        spin: false,
      });
    }

    this.explosions.push({
      core, lobes, smokes, ring, light,
      age: 0,
      duration: 2.35,
      intensity,
      radius,
    });
  }

  // --- THROWABLE FRAG GRENADE ---
  throwGrenade(origin, dir, onDetonate) {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(this.geoGrenadeBody, this.matGrenade);
    const cap = new THREE.Mesh(this.geoGrenadeCap, this.matShell);
    cap.position.y = 0.11;
    const led = new THREE.Mesh(this.geoEmber, this.matGrenadeLed);
    led.scale.setScalar(0.55);
    led.position.set(0.06, 0.09, 0.05);
    grp.add(body, cap, led);
    grp.position.copy(origin);
    this.group.add(grp);

    const speed = 19.5;
    this.grenades.push({
      mesh: grp,
      led,
      vx: dir.x * speed,
      vy: dir.y * speed + 4.4,
      vz: dir.z * speed,
      fuse: 1.75,
      trailTimer: 0,
      onDetonate,
    });
  }

  getActiveGrenadePositions() {
    return this.grenades.map((g) => g.mesh.position);
  }

  // --- BLOOD SPRAY & PERSISTENT GROUND BLOOD POOLS ---
  spawnBloodBurst(pos, count = 12, isHeavy = false) {
    const n = isHeavy ? Math.round(count * 1.75) : count;
    for (let i = 0; i < n; i++) {
      const mat = i % 3 === 0 ? this.matBloodBright : this.matBloodArterial;
      const m = new THREE.Mesh(this.geoBlood, mat);
      m.position.copy(pos);
      const sc = isHeavy ? (0.9 + Math.random() * 1.1) : (0.65 + Math.random() * 0.75);
      m.scale.setScalar(sc);
      this.group.add(m);

      const ang = Math.random() * Math.PI * 2;
      const spd = (isHeavy ? 2.4 : 1.4) + Math.random() * (isHeavy ? 4.8 : 3.0);
      this.particles.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 1.2 + Math.random() * (isHeavy ? 4.2 : 2.6),
        vz: Math.sin(ang) * spd,
        gravity: 14.5,
        drag: 0.96,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
        spin: false,
      });
    }
  }

  spawnBloodPool(x, z, scale = 1.0) {
    const grp = new THREE.Group();
    const lobes = 3;
    for (let i = 0; i < lobes; i++) {
      const m = new THREE.Mesh(this.geoDecal, this.matBloodDark.clone());
      m.rotation.x = -Math.PI / 2;
      const ox = i === 0 ? 0 : (Math.random() - 0.5) * 0.55 * scale;
      const oz = i === 0 ? 0 : (Math.random() - 0.5) * 0.55 * scale;
      const r = (i === 0 ? 0.62 : 0.36 + Math.random() * 0.25) * scale;
      m.position.set(ox, 0.02 + i * 0.002, oz);
      m.scale.set(r, r * (0.85 + Math.random() * 0.3), 1);
      grp.add(m);
    }
    grp.position.set(x, 0, z);
    this.group.add(grp);
    // Persists 100 seconds (longer than 95s downed enemy duration)
    this.bloodPools.push({ mesh: grp, age: 0, maxAge: 102, targetScale: 1.0, curScale: 0.15 });
  }

  // --- GUNFIRE TRACERS, SHELL CASINGS & IMPACT SPARKS ---
  spawnPlayerTracer(start, end, isShotgun = false) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({
      color: isShotgun ? 0xffcc66 : 0xffe49a,
      transparent: true,
      opacity: 0.9,
    });
    const line = new THREE.Line(geo, mat);
    this.group.add(line);
    this.tracers.push({ line, life: 0.065 });
  }

  spawnShellCasing(origin, rightVec, upVec) {
    const m = new THREE.Mesh(this.geoShell, this.matShell);
    m.position.copy(origin);
    this.group.add(m);
    const spdR = 1.8 + Math.random() * 1.1;
    const spdU = 1.4 + Math.random() * 0.9;
    this.particles.push({
      mesh: m,
      vx: rightVec.x * spdR + (Math.random() - 0.5) * 0.4,
      vy: upVec.y * spdU + 1.1,
      vz: rightVec.z * spdR + (Math.random() - 0.5) * 0.4,
      gravity: 13.0,
      drag: 0.99,
      life: 0.85,
      maxLife: 0.85,
      spin: true,
    });
  }

  spawnImpactSparks(pos, color = 0xffbb44, count = 6) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this.geoEmber, new THREE.MeshBasicMaterial({ color }));
      m.position.copy(pos);
      m.scale.setScalar(0.65);
      this.group.add(m);
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.5 + Math.random() * 4.5;
      this.particles.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 1.2 + Math.random() * 3.2,
        vz: Math.sin(ang) * spd,
        gravity: 14.0,
        drag: 0.95,
        life: 0.2 + Math.random() * 0.22,
        maxLife: 0.42,
        spin: false,
      });
    }
  }

  // --- DRAGON FIGHTER GLSL VOLUMETRIC VOLCANIC SKY FIREBALLS / METEORS ---
  _spawnSkyFireball(playerPos) {
    const isComet = Math.random() < 0.45;
    const grp = this.fireballMgr.createFireball(isComet ? 'nova' : 'breath', 'european', 0xff5512);
    const size = (isComet ? 1.35 : 1.05) + Math.random() * 0.85;
    grp.scale.setScalar(size);

    // Launch high above Mount Cinder ahead/sides and arc dramatically across the volcanic sky
    const startX = playerPos.x + (Math.random() - 0.5) * 115;
    const startY = 44 + Math.random() * 34;
    const startZ = playerPos.z - (52 + Math.random() * 110);
    grp.position.set(startX, startY, startZ);
    this.group.add(grp);

    const dirX = (Math.random() - 0.5) * 28;
    const dirY = -(7 + Math.random() * 9);
    const dirZ = 14 + Math.random() * 24;
    grp.lookAt(startX + dirX, startY + dirY, startZ + dirZ);
    this.skyFireballs.push({
      mesh: grp,
      vx: dirX,
      vy: dirY,
      vz: dirZ,
      size,
      trailTimer: 0,
      life: 5.5,
    });
  }

  update(dt, time, playerPos, level) {
    this.fireballMgr.update(dt, time, true);

    for (let i = this.muzzleBlasts.length - 1; i >= 0; i--) {
      const mb = this.muzzleBlasts[i];
      mb.life -= dt;
      mb.sprite.material.opacity = Math.max(0, mb.life / mb.maxLife);
      if (mb.life <= 0) {
        this.group.remove(mb.sprite);
        mb.sprite.material.dispose();
        this.muzzleBlasts.splice(i, 1);
      }
    }

    // 1. Update Volumetric Fireball Explosions
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const ex = this.explosions[i];
      ex.age += dt;
      const t = ex.age / ex.duration;

      // Dragon Fighter GLSL fireball core expands furiously & fades
      if (ex.core.visible) {
        const ct = Math.min(1, ex.age / 0.65);
        ex.core.scale.setScalar((0.9 + Math.sin(ct * Math.PI) * 2.4) * ex.intensity);
        if (ct >= 1) ex.core.visible = false;
      }

      // Rolling flame lobes expand & fade over ~1.1s
      const ft = Math.min(1, ex.age / 1.15);
      for (const l of ex.lobes) {
        l.mesh.position.x += l.vx * dt * (1 - ft * 0.7);
        l.mesh.position.y += l.vy * dt * (1 - ft * 0.5);
        l.mesh.position.z += l.vz * dt * (1 - ft * 0.7);
        l.mesh.scale.addScalar(l.grow * dt * (1 - ft * 0.6));
        l.mesh.material.opacity = Math.max(0, (1 - ft) * 0.92);
      }

      // Dark smoke plumes rise & linger
      for (const s of ex.smokes) {
        s.mesh.position.x += s.vx * dt * (1 - t * 0.5);
        s.mesh.position.y += s.vy * dt;
        s.mesh.position.z += s.vz * dt * (1 - t * 0.5);
        s.mesh.scale.addScalar(s.grow * dt * (1 - t * 0.4));
        s.mesh.material.opacity = Math.max(0, (1 - t) * 0.72);
      }

      // Ground shockwave ring
      const rt = Math.min(1, ex.age / 0.48);
      ex.ring.scale.setScalar(0.5 + rt * ex.radius * 1.15);
      ex.ring.material.opacity = Math.max(0, (1 - rt) * 0.85);

      // PointLight flash decay
      ex.light.intensity = Math.max(0, 26 * ex.intensity * Math.pow(1 - Math.min(1, ex.age / 0.85), 2.2));

      if (ex.age >= ex.duration) {
        this.fireballMgr.release(ex.core);
        this.group.remove(ex.core, ex.ring, ex.light);
        ex.ring.material.dispose();
        for (const l of ex.lobes) { this.group.remove(l.mesh); l.mesh.material.dispose(); }
        for (const s of ex.smokes) { this.group.remove(s.mesh); s.mesh.material.dispose(); }
        this.explosions.splice(i, 1);
      }
    }

    // 2. Update Throwable Grenades
    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.fuse -= dt;
      g.vy -= 18.5 * dt;

      const nx = g.mesh.position.x + g.vx * dt;
      const ny = g.mesh.position.y + g.vy * dt;
      const nz = g.mesh.position.z + g.vz * dt;
      g.mesh.position.set(nx, ny, nz);
      g.mesh.rotation.x += dt * 9;
      g.mesh.rotation.z += dt * 7;

      // Floor bounce
      if (g.mesh.position.y < 0.14) {
        g.mesh.position.y = 0.14;
        g.vy = Math.abs(g.vy) * 0.42;
        g.vx *= 0.68;
        g.vz *= 0.68;
      }

      // Wall/obstacle bounce
      if (level) {
        for (const c of level.colliders) {
          if (nx > c.minX - 0.15 && nx < c.maxX + 0.15 && nz > c.minZ - 0.15 && nz < c.maxZ + 0.15 && ny < c.maxY) {
            g.vx *= -0.45;
            g.vz *= -0.45;
            break;
          }
        }
      }

      // Blinking fuse LED
      g.led.visible = Math.sin(time * (g.fuse < 0.6 ? 38 : 16)) > 0;

      // Subtle smoke puff trail
      g.trailTimer -= dt;
      if (g.trailTimer <= 0) {
        g.trailTimer = 0.045;
        const puff = new THREE.Mesh(this.geoEmber, new THREE.MeshBasicMaterial({ color: 0xffaa66, transparent: true, opacity: 0.6 }));
        puff.position.copy(g.mesh.position);
        this.group.add(puff);
        this.particles.push({
          mesh: puff, vx: 0, vy: 0.5, vz: 0, gravity: 0, drag: 0.95, life: 0.25, maxLife: 0.25, spin: false,
        });
      }

      if (g.fuse <= 0) {
        const detPos = g.mesh.position.clone();
        this.group.remove(g.mesh);
        const cb = g.onDetonate;
        this.grenades.splice(i, 1);
        if (cb) cb(detPos);
      }
    }

    // 3. Update Particles (blood droplets, sparks, shell casings, trails)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vy -= p.gravity * dt;
      p.vx *= p.drag;
      p.vz *= p.drag;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.mesh.position.y < 0.04) {
        p.mesh.position.y = 0.04;
        p.vy = Math.abs(p.vy) * 0.25;
        p.vx *= 0.5;
        p.vz *= 0.5;
      }
      if (p.growRate) {
        p.mesh.scale.addScalar(p.growRate * dt);
        if (p.mesh.material) p.mesh.material.opacity = Math.max(0, (p.life / p.maxLife) * 0.42);
      }
      if (p.spin) {
        p.mesh.rotation.x += dt * 16;
        p.mesh.rotation.z += dt * 12;
      }
      if (p.life <= 0) {
        this.group.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }

    // 4. Update Player Bullet Tracers
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.group.remove(tr.line);
        tr.line.geometry.dispose();
        tr.line.material.dispose();
        this.tracers.splice(i, 1);
      }
    }

    // 5. Update Persistent Ground Blood Pools & Scorches (grow smoothly, stay 95-102s)
    for (let i = this.bloodPools.length - 1; i >= 0; i--) {
      const bp = this.bloodPools[i];
      bp.age += dt;
      if (bp.curScale !== undefined && bp.curScale < bp.targetScale) {
        bp.curScale = Math.min(bp.targetScale, bp.curScale + dt * 2.2);
        bp.mesh.scale.setScalar(bp.curScale);
      }
      if (bp.age > bp.maxAge - 5) {
        const fade = Math.max(0, (bp.maxAge - bp.age) / 5);
        bp.mesh.traverse((o) => {
          if (o.material) o.material.opacity = fade * 0.85;
        });
      }
      if (bp.age >= bp.maxAge) {
        this.group.remove(bp.mesh);
        this.bloodPools.splice(i, 1);
      }
    }

    // 6. Update Animated Volcanic Sky Fireballs / Meteors
    this.nextSkyFireball -= dt;
    if (this.nextSkyFireball <= 0 && this.skyFireballs.length < 7) {
      this.nextSkyFireball = 0.85 + Math.random() * 1.45;
      this._spawnSkyFireball(playerPos);
    }

    for (let i = this.skyFireballs.length - 1; i >= 0; i--) {
      const fb = this.skyFireballs[i];
      fb.life -= dt;
      fb.vy -= 4.2 * dt;
      fb.mesh.position.x += fb.vx * dt;
      fb.mesh.position.y += fb.vy * dt;
      fb.mesh.position.z += fb.vz * dt;
      fb.mesh.lookAt(fb.mesh.position.x + fb.vx, fb.mesh.position.y + fb.vy, fb.mesh.position.z + fb.vz);

      // Fiery smoke & ember streak behind the sky meteor
      fb.trailTimer -= dt;
      if (fb.trailTimer <= 0) {
        fb.trailTimer = 0.055;
        const tMesh = new THREE.Mesh(
          this.geoSphereLow,
          new THREE.MeshBasicMaterial({
            color: Math.random() < 0.55 ? 0xff6e18 : 0x3a261e,
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
          })
        );
        tMesh.position.copy(fb.mesh.position);
        tMesh.scale.setScalar(fb.size * (0.65 + Math.random() * 0.45));
        this.group.add(tMesh);
        this.particles.push({
          mesh: tMesh,
          vx: (Math.random() - 0.5) * 1.5,
          vy: 1.5 + Math.random() * 1.5,
          vz: (Math.random() - 0.5) * 1.5,
          gravity: 0,
          drag: 0.96,
          life: 0.65,
          maxLife: 0.65,
          spin: false,
        });
      }

      // Ground/distant impact burst when fireball drops low
      if (fb.mesh.position.y <= 1.2 || fb.life <= 0) {
        const hitPos = fb.mesh.position.clone();
        this.fireballMgr.release(fb.mesh);
        this.group.remove(fb.mesh);
        this.skyFireballs.splice(i, 1);
        if (hitPos.y <= 3.0) {
          // Distant visual fiery burst (no player damage, just cinematic eruption impact)
          const distToPlayer = hitPos.distanceTo(playerPos);
          if (distToPlayer > 14 && distToPlayer < 140) {
            this.spawnExplosion(new THREE.Vector3(hitPos.x, 0.5, hitPos.z), 5.0, 0.75, null);
          }
        }
      }
    }
  }
}
