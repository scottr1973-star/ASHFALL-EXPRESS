// Ashfall Express — Studio-Rendered Photorealistic Syndicate Enemy System
import * as THREE from 'three';

const ENEMY_CONFIGS = {
  rifle: {
    tex: './assets/sprites/enemy_rifle.png',
    height: 2.05,
    width: 0.92,
    hp: 85,
    speed: 2.6,
    fireRate: 1.35,
    dmg: 8,
    range: 42,
    isBoss: false,
  },
  smg: {
    tex: './assets/sprites/enemy_smg.png',
    height: 1.98,
    width: 0.88,
    hp: 68,
    speed: 3.4,
    fireRate: 0.85,
    dmg: 6,
    range: 34,
    isBoss: false,
  },
  heavy: {
    tex: './assets/sprites/enemy_heavy.png',
    height: 2.28,
    width: 1.06,
    hp: 175,
    speed: 1.9,
    fireRate: 1.65,
    dmg: 14,
    range: 32,
    isBoss: false,
  },
  boss: {
    tex: './assets/sprites/enemy_heavy.png',
    height: 2.55,
    width: 1.24,
    hp: 560,
    speed: 2.4,
    fireRate: 1.15,
    dmg: 16,
    range: 46,
    isBoss: true,
  },
};

export class EnemySystem {
  constructor(scene, audio) {
    this.scene = scene;
    this.audio = audio;
    this.loader = new THREE.TextureLoader();
    this.textures = {};
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.enemies = [];
    this.tracers = [];

    for (const [k, cfg] of Object.entries(ENEMY_CONFIGS)) {
      if (!this.textures[cfg.tex]) {
        const t = this.loader.load(cfg.tex);
        t.colorSpace = THREE.SRGBColorSpace;
        this.textures[cfg.tex] = t;
      }
    }
    this.shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.52, depthWrite: false });
  }

  spawnStageEnemies(specs) {
    this.clear();
    for (const s of specs) {
      const cfg = ENEMY_CONFIGS[s.type] || ENEMY_CONFIGS.rifle;
      const root = new THREE.Group();
      root.position.set(s.x, 0, s.z);

      // Photorealistic upright character quad (faces camera cleanly on Y axis)
      const mat = new THREE.MeshStandardMaterial({
        map: this.textures[cfg.tex],
        transparent: true,
        alphaTest: 0.25,
        roughness: 0.65,
        metalness: 0.12,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.width, cfg.height), mat);
      mesh.position.y = cfg.height / 2;
      root.add(mesh);

      // Grounded contact shadow so character sits solidly on asphalt/steel
      const sh = new THREE.Mesh(new THREE.CircleGeometry(cfg.width * 0.48, 16), this.shadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.03;
      root.add(sh);

      // Muzzle flash light
      const flash = new THREE.PointLight(0xff9b38, 0, 10);
      flash.position.set(0.18, cfg.height * 0.66, 0.35);
      root.add(flash);

      this.group.add(root);
      this.enemies.push({
        type: s.type,
        cfg,
        root,
        mesh,
        mat,
        flash,
        hp: cfg.hp,
        maxHp: cfg.hp,
        alive: true,
        hitFlash: 0,
        fireCooldown: 0.6 + Math.random() * 1.1,
        strafeDir: Math.random() < 0.5 ? -1 : 1,
        strafeTimer: 1.5 + Math.random() * 2.0,
        deathAnim: 0,
        homeX: s.x,
      });
    }
  }

  clear() {
    while (this.group.children.length > 0) this.group.remove(this.group.children.pop());
    this.enemies = [];
    this.tracers = [];
  }

  getBoss() {
    return this.enemies.find((e) => e.cfg.isBoss);
  }

  aliveCount() {
    return this.enemies.filter((e) => e.alive).length;
  }

  raycastHit(raycaster, baseDamage) {
    let best = null;
    let bestDist = Infinity;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const hits = raycaster.intersectObject(e.mesh, false);
      if (hits.length > 0 && hits[0].distance < bestDist) {
        bestDist = hits[0].distance;
        best = { enemy: e, point: hits[0].point, dist: hits[0].distance };
      }
    }
    if (!best) return null;

    const { enemy, point } = best;
    const localY = point.y / enemy.cfg.height;
    const isHeadshot = localY > 0.76;
    const dmg = Math.round(baseDamage * (isHeadshot ? 2.2 : 1.0));
    enemy.hp -= dmg;
    enemy.hitFlash = 0.14;
    enemy.mat.emissive.setHex(isHeadshot ? 0xffaa22 : 0xcc2211);
    enemy.mat.emissiveIntensity = 0.85;

    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.hp = 0;
      enemy.deathAnim = 0.01;
    }
    return { enemy, point, isHeadshot, killed: !enemy.alive };
  }

  _spawnTracer(start, end) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({ color: 0xffaa44, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geo, mat);
    this.group.add(line);
    this.tracers.push({ line, life: 0.08 });
  }

  update(dt, time, playerPos, level, onPlayerDamage) {
    // Update bullet tracers
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.group.remove(tr.line);
        tr.line.geometry.dispose();
        this.tracers.splice(i, 1);
      }
    }

    for (const e of this.enemies) {
      if (!e.alive) {
        if (e.deathAnim > 0 && e.deathAnim < 1.0) {
          e.deathAnim = Math.min(1.0, e.deathAnim + dt * 2.8);
          e.mesh.rotation.x = -e.deathAnim * (Math.PI * 0.48);
          e.mesh.position.y = e.cfg.height * 0.5 * (1 - e.deathAnim * 0.82);
          e.mat.opacity = 1.0 - e.deathAnim * 0.65;
          e.flash.intensity = 0;
        }
        continue;
      }

      // Billboard upright toward player
      const dx = playerPos.x - e.root.position.x;
      const dz = playerPos.z - e.root.position.z;
      const dist = Math.hypot(dx, dz);
      e.root.rotation.y = Math.atan2(dx, dz);

      // Decay hit flash & muzzle flash
      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        if (e.hitFlash <= 0) e.mat.emissiveIntensity = 0;
      }
      if (e.flash.intensity > 0) {
        e.flash.intensity = Math.max(0, e.flash.intensity - dt * 35);
      }

      // Subtle combat breathing / stance bob
      e.mesh.position.y = e.cfg.height / 2 + Math.sin(time * 5.2 + e.homeX) * 0.03;

      // Active combat engagement when within range
      if (dist < e.cfg.range) {
        const hasLOS = level.hasLineOfSight(e.root.position.x, e.root.position.z, playerPos.x, playerPos.z);

        // Tactical strafe
        e.strafeTimer -= dt;
        if (e.strafeTimer <= 0) {
          e.strafeDir *= -1;
          e.strafeTimer = 1.2 + Math.random() * 1.8;
        }
        const halfW = (level.currentDef.width / 2) - 1.0;
        const nextX = e.root.position.x + e.strafeDir * e.cfg.speed * 0.55 * dt;
        if (Math.abs(nextX) < halfW && Math.abs(nextX - e.homeX) < 3.4) {
          e.root.position.x = nextX;
        }
        // Slowly close distance if far
        if (dist > 14 && hasLOS) {
          e.root.position.z += (dz / dist) * e.cfg.speed * 0.45 * dt;
        }

        // Fire weapon at player if clear line of sight
        e.fireCooldown -= dt;
        if (e.fireCooldown <= 0 && hasLOS) {
          e.fireCooldown = e.cfg.fireRate * (0.75 + Math.random() * 0.5);
          e.flash.intensity = 7.5;
          this.audio.playSfx(e.cfg.isBoss || e.type === 'heavy' ? 'shotgun' : 'pistol', 0.35, 0.14);

          const start = new THREE.Vector3(e.root.position.x, e.cfg.height * 0.66, e.root.position.z);
          const end = new THREE.Vector3(
            playerPos.x + (Math.random() - 0.5) * 0.9,
            playerPos.y - 0.15 + (Math.random() - 0.5) * 0.6,
            playerPos.z
          );
          this._spawnTracer(start, end);

          // Accuracy scales with distance
          const hitChance = Math.max(0.22, 0.72 - dist * 0.014);
          if (Math.random() < hitChance && onPlayerDamage) {
            onPlayerDamage(e.cfg.dmg);
          }
        }
      }
    }
  }
}
