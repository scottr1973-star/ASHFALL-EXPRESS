// Ashfall Express — Believable Tactical NPC Combat AI & Multi-Pose System (v2.0)
import * as THREE from 'three';

const ENEMY_CONFIGS = {
  rifle: {
    standTex: './assets/sprites/enemy_rifle.png',
    height: 2.05, width: 0.94, hp: 90, speed: 3.4, burstCount: 3, fireRate: 0.16, burstCd: 1.55, dmg: 7, range: 44, isBoss: false, usesCover: true,
  },
  smg: {
    standTex: './assets/sprites/enemy_smg.png',
    height: 1.98, width: 0.90, hp: 72, speed: 4.3, burstCount: 4, fireRate: 0.11, burstCd: 1.35, dmg: 5, range: 36, isBoss: false, usesCover: false,
  },
  heavy: {
    standTex: './assets/sprites/enemy_heavy.png',
    height: 2.28, width: 1.08, hp: 185, speed: 2.2, burstCount: 2, fireRate: 0.45, burstCd: 1.85, dmg: 13, range: 34, isBoss: false, usesCover: false,
  },
  boss: {
    standTex: './assets/sprites/enemy_heavy.png',
    height: 2.55, width: 1.24, hp: 580, speed: 2.9, burstCount: 3, fireRate: 0.34, burstCd: 1.45, dmg: 15, range: 48, isBoss: true, usesCover: false,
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

    const texPaths = [
      './assets/sprites/enemy_rifle.png',
      './assets/sprites/enemy_smg.png',
      './assets/sprites/enemy_heavy.png',
      './assets/sprites/enemy_crouch.png',
      './assets/sprites/enemy_sprint.png',
    ];
    for (const p of texPaths) {
      const t = this.loader.load(p);
      t.colorSpace = THREE.SRGBColorSpace;
      this.textures[p] = t;
    }
    this.shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.54, depthWrite: false });
  }

  spawnStageEnemies(specs) {
    this.clear();
    for (const s of specs) {
      const cfg = ENEMY_CONFIGS[s.type] || ENEMY_CONFIGS.rifle;
      const root = new THREE.Group();
      root.position.set(s.x, 0, s.z);

      const mat = new THREE.MeshStandardMaterial({
        map: this.textures[cfg.standTex],
        transparent: true,
        alphaTest: 0.25,
        roughness: 0.62,
        metalness: 0.14,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.width, cfg.height), mat);
      mesh.position.y = cfg.height / 2;
      root.add(mesh);

      // Grounded shadow disc
      const sh = new THREE.Mesh(new THREE.CircleGeometry(cfg.width * 0.5, 16), this.shadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.03;
      root.add(sh);

      // Subtle floating health bar (shown only once damaged)
      const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.09), new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.DoubleSide }));
      hpBg.position.set(0, cfg.height + 0.22, 0);
      hpBg.visible = false;
      const hpBar = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.06), new THREE.MeshBasicMaterial({ color: 0xff4422, side: THREE.DoubleSide }));
      hpBar.position.set(0, 0, 0.01);
      hpBg.add(hpBar);
      root.add(hpBg);

      // Dynamic muzzle flash light
      const flash = new THREE.PointLight(0xff9b38, 0, 11);
      flash.position.set(0.18, cfg.height * 0.65, 0.38);
      root.add(flash);

      this.group.add(root);
      this.enemies.push({
        type: s.type,
        cfg,
        root,
        mesh,
        mat,
        flash,
        hpBg,
        hpBar,
        hp: cfg.hp,
        maxHp: cfg.hp,
        alive: true,
        aiState: 'PATROL', // PATROL | RUN_COVER | CROUCH | PEEK_FIRE | FLANK
        stateTimer: 1.0 + Math.random() * 1.5,
        coverNode: null,
        targetX: s.x,
        targetZ: s.z,
        burstLeft: 0,
        shotTimer: 0,
        hitFlash: 0,
        staggerTilt: 0,
        stridePhase: Math.random() * 6,
        firingNow: false,
        deathAnim: 0,
        alerted: false,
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

  _setPose(e, pose) {
    if (pose === 'crouch' && !e.cfg.isBoss && e.type !== 'heavy') {
      e.mat.map = this.textures['./assets/sprites/enemy_crouch.png'];
      e.mesh.scale.set(1.38, 0.72, 1);
      e.mesh.position.y = e.cfg.height * 0.36;
    } else if (pose === 'sprint' && !e.cfg.isBoss && e.type !== 'heavy') {
      e.mat.map = this.textures['./assets/sprites/enemy_sprint.png'];
      e.mesh.scale.set(1.18, 0.96, 1);
      e.mesh.position.y = e.cfg.height * 0.48;
    } else {
      e.mat.map = this.textures[e.cfg.standTex];
      e.mesh.scale.set(1.0, 1.0, 1);
      e.mesh.position.y = e.cfg.height * 0.5;
    }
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
    const effH = enemy.aiState === 'CROUCH' ? enemy.cfg.height * 0.72 : enemy.cfg.height;
    const localY = point.y / effH;
    const isHeadshot = localY > 0.74;
    const dmg = Math.round(baseDamage * (isHeadshot ? 2.2 : 1.0));
    enemy.hp -= dmg;
    enemy.hitFlash = 0.14;
    enemy.staggerTilt = (Math.random() < 0.5 ? -1 : 1) * 0.22;
    enemy.mat.emissive.setHex(isHeadshot ? 0xffaa22 : 0xcc2211);
    enemy.mat.emissiveIntensity = 0.85;

    if (!enemy.cfg.isBoss) {
      enemy.hpBg.visible = true;
      const pct = Math.max(0.01, enemy.hp / enemy.maxHp);
      enemy.hpBar.scale.x = pct;
      enemy.hpBar.position.x = -(1 - pct) * 0.43;
    }

    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.hp = 0;
      enemy.hpBg.visible = false;
      enemy.deathAnim = 0.01;
      if (enemy.coverNode) enemy.coverNode.occupied = false;
    }
    return { enemy, point, isHeadshot, killed: !enemy.alive };
  }

  _spawnTracer(start, end) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({ color: 0xffaa44, transparent: true, opacity: 0.92 });
    const line = new THREE.Line(geo, mat);
    this.group.add(line);
    this.tracers.push({ line, life: 0.085 });
  }

  _pickCover(e, level) {
    let best = null;
    let bestD = 14;
    for (const cn of level.coverNodes) {
      if (cn.occupied) continue;
      const d = Math.hypot(cn.x - e.root.position.x, cn.z - e.root.position.z);
      if (d < bestD) {
        bestD = d;
        best = cn;
      }
    }
    if (best) {
      best.occupied = true;
      e.coverNode = best;
    }
    return best;
  }

  update(dt, time, playerPos, level, onPlayerDamage) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.group.remove(tr.line);
        tr.line.geometry.dispose();
        this.tracers.splice(i, 1);
      }
    }

    const halfW = (level.currentDef.width / 2) - 0.95;

    for (const e of this.enemies) {
      e.firingNow = false;
      if (!e.alive) {
        if (e.deathAnim > 0 && e.deathAnim < 1.0) {
          e.deathAnim = Math.min(1.0, e.deathAnim + dt * 2.9);
          e.mesh.rotation.x = -e.deathAnim * (Math.PI * 0.48);
          e.mesh.position.y = e.cfg.height * 0.48 * (1 - e.deathAnim * 0.85);
          e.mat.opacity = 1.0 - e.deathAnim * 0.65;
          e.flash.intensity = 0;
        }
        continue;
      }

      const dx = playerPos.x - e.root.position.x;
      const dz = playerPos.z - e.root.position.z;
      const dist = Math.hypot(dx, dz);
      e.root.rotation.y = Math.atan2(dx, dz);

      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        if (e.hitFlash <= 0) e.mat.emissiveIntensity = 0;
      }
      if (e.flash.intensity > 0) e.flash.intensity = Math.max(0, e.flash.intensity - dt * 38);
      if (Math.abs(e.staggerTilt) > 0.002) {
        e.staggerTilt *= Math.pow(0.02, dt);
        e.mesh.rotation.z = e.staggerTilt;
      } else {
        e.mesh.rotation.z = 0;
      }

      // Alert trigger when player enters engagement range
      if (!e.alerted && dist < e.cfg.range) {
        e.alerted = true;
        this.audio.playBark('vo_bark_contact.mp3');
        if (e.cfg.usesCover && this._pickCover(e, level)) {
          e.aiState = 'RUN_COVER';
          e.stateTimer = 3.2;
        } else {
          e.aiState = 'FLANK';
          e.targetX = Math.max(-halfW, Math.min(halfW, e.homeX + (Math.random() < 0.5 ? -2.6 : 2.6)));
          e.targetZ = e.root.position.z + (dist > 14 ? 3.5 : 0);
          e.stateTimer = 1.8;
        }
      }

      if (!e.alerted) {
        // Calm patrol sway
        this._setPose(e, 'stand');
        e.mesh.position.y = e.cfg.height * 0.5 + Math.sin(time * 2.6 + e.homeX) * 0.02;
        continue;
      }

      e.stateTimer -= dt;

      if (e.aiState === 'RUN_COVER' && e.coverNode) {
        this._setPose(e, 'sprint');
        const tx = e.coverNode.x - e.root.position.x;
        const tz = e.coverNode.z - e.root.position.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.35 && e.stateTimer > 0) {
          e.root.position.x += (tx / td) * e.cfg.speed * dt;
          e.root.position.z += (tz / td) * e.cfg.speed * dt;
          e.stridePhase += dt * 13.5;
          e.mesh.position.y = e.cfg.height * 0.48 + Math.abs(Math.sin(e.stridePhase)) * 0.11;
          e.mesh.rotation.z = Math.sin(e.stridePhase) * 0.06;
        } else {
          e.aiState = 'CROUCH';
          e.stateTimer = 1.1 + Math.random() * 1.1;
        }
      } else if (e.aiState === 'CROUCH') {
        this._setPose(e, 'crouch');
        e.mesh.position.y = e.cfg.height * 0.36 + Math.sin(time * 4.5 + e.homeX) * 0.015;
        if (e.stateTimer <= 0) {
          e.aiState = 'PEEK_FIRE';
          e.burstLeft = e.cfg.burstCount;
          e.shotTimer = 0.18;
          e.stateTimer = 1.5;
        }
      } else if (e.aiState === 'FLANK') {
        this._setPose(e, 'sprint');
        const tx = e.targetX - e.root.position.x;
        const tz = e.targetZ - e.root.position.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.45 && e.stateTimer > 0) {
          e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + (tx / td) * e.cfg.speed * dt));
          e.root.position.z += (tz / td) * e.cfg.speed * 0.55 * dt;
          e.stridePhase += dt * 13.0;
          e.mesh.position.y = e.cfg.height * 0.48 + Math.abs(Math.sin(e.stridePhase)) * 0.10;
        } else {
          e.aiState = 'PEEK_FIRE';
          e.burstLeft = e.cfg.burstCount;
          e.shotTimer = 0.15;
          e.stateTimer = 1.4;
        }
      } else if (e.aiState === 'PEEK_FIRE') {
        this._setPose(e, 'stand');
        e.mesh.position.y = e.cfg.height * 0.5 + Math.sin(time * 5.0 + e.homeX) * 0.025;
        const hasLOS = level.hasLineOfSight(e.root.position.x, e.root.position.z, playerPos.x, playerPos.z);

        e.shotTimer -= dt;
        if (e.burstLeft > 0 && e.shotTimer <= 0 && hasLOS) {
          e.burstLeft--;
          e.shotTimer = e.cfg.fireRate;
          e.firingNow = true;
          e.flash.intensity = 8.0;
          e.staggerTilt = 0.05; // visible weapon recoil jolt
          this.audio.playSfx(e.cfg.isBoss || e.type === 'heavy' ? 'shotgun' : 'pistol', 0.34, 0.14);

          const start = new THREE.Vector3(e.root.position.x, e.cfg.height * 0.65, e.root.position.z);
          const end = new THREE.Vector3(
            playerPos.x + (Math.random() - 0.5) * 0.85,
            playerPos.y - 0.15 + (Math.random() - 0.5) * 0.55,
            playerPos.z
          );
          this._spawnTracer(start, end);

          const hitChance = Math.max(0.18, 0.66 - dist * 0.013);
          if (Math.random() < hitChance && onPlayerDamage) {
            onPlayerDamage(e.cfg.dmg);
          }
        }

        if (e.burstLeft <= 0 && e.stateTimer <= 0) {
          if (e.coverNode && Math.random() < 0.72) {
            e.aiState = 'CROUCH';
            e.stateTimer = 1.2 + Math.random() * 1.0;
          } else {
            this.audio.playBark('vo_bark_flank.mp3');
            e.aiState = 'FLANK';
            e.targetX = Math.max(-halfW, Math.min(halfW, e.homeX + (Math.random() * 2 - 1) * 3.2));
            e.targetZ = e.root.position.z + (dist > 15 ? 3.0 : -1.5);
            e.stateTimer = 1.6;
          }
        }
      }
    }
  }
}
