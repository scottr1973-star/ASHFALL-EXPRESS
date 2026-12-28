// Ashfall Express v3.0 — Tactical NPC AI, Grenade Scatter, Blood/Gore Feedback & 95-Second Body Persistence
import * as THREE from 'three';

const ENEMY_CONFIGS = {
  rifle: {
    standTex: './assets/sprites/enemy_rifle.png',
    height: 2.05, width: 0.94, hp: 92, speed: 3.6, burstCount: 3, fireRate: 0.15, burstCd: 1.45, dmg: 7, range: 52, isBoss: false, usesCover: true,
  },
  smg: {
    standTex: './assets/sprites/enemy_smg.png',
    height: 1.98, width: 0.90, hp: 74, speed: 4.6, burstCount: 4, fireRate: 0.11, burstCd: 1.25, dmg: 5, range: 44, isBoss: false, usesCover: false,
  },
  heavy: {
    standTex: './assets/sprites/enemy_heavy.png',
    height: 2.28, width: 1.08, hp: 195, speed: 2.4, burstCount: 2, fireRate: 0.42, burstCd: 1.75, dmg: 13, range: 40, isBoss: false, usesCover: false,
  },
  boss: {
    standTex: './assets/sprites/enemy_heavy.png',
    height: 2.58, width: 1.26, hp: 620, speed: 3.1, burstCount: 3, fireRate: 0.32, burstCd: 1.35, dmg: 15, range: 54, isBoss: true, usesCover: false,
  },
};

// Downed enemies stay solid on the ground for at least 95 seconds (>= 1.5 minutes) before a gentle 5s fade!
const BODY_PERSIST_SOLID_SEC = 95.0;
const BODY_FADE_SEC = 5.0;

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
      const baseY = Number.isFinite(s.y) ? s.y : 0;
      root.position.set(s.x, baseY, s.z);

      const mat = new THREE.MeshStandardMaterial({
        map: this.textures[cfg.standTex],
        transparent: true,
        alphaTest: 0.22,
        roughness: 0.62,
        metalness: 0.14,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.width, cfg.height), mat);
      mesh.position.y = cfg.height / 2;
      root.add(mesh);

      const sh = new THREE.Mesh(new THREE.CircleGeometry(cfg.width * 0.52, 20), this.shadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.03;
      root.add(sh);

      const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.09), new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.DoubleSide }));
      hpBg.position.set(0, cfg.height + 0.22, 0);
      hpBg.visible = false;
      const hpBar = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3b22, side: THREE.DoubleSide }));
      hpBar.position.set(0, 0, 0.01);
      hpBg.add(hpBar);
      root.add(hpBg);

      // v7.5: Zero per-enemy PointLights (prevents WebGL MAX_FRAGMENT_UNIFORM_VECTORS overflow on Stage 1!)
      const flash = { intensity: 0 };
      const flashSprite = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.42),
        new THREE.MeshBasicMaterial({ color: 0xffd26a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      flashSprite.position.set(0.22, cfg.height * 0.64, 0.24);
      root.add(flashSprite);

      this.group.add(root);
      this.enemies.push({
        type: s.type,
        cfg,
        root,
        mesh,
        mat,
        sh,
        flash,
        flashSprite,
        curScaleX: 1.0,
        curScaleY: 1.0,
        curPosY: cfg.height * 0.5,
        targetScaleX: 1.0,
        targetScaleY: 1.0,
        targetPosY: cfg.height * 0.5,
        leanTarget: 0,
        curLean: 0,
        hpBg,
        hpBar,
        hp: cfg.hp,
        maxHp: cfg.hp,
        alive: true,
        aiState: 'PATROL', // PATROL | RUN_COVER | CROUCH | PEEK_FIRE | FLANK | SCATTER
        stateTimer: 1.0 + Math.random() * 1.4,
        coverNode: null,
        homeY: baseY,
        elevated: baseY > 0.5,
        moveSpeedSmooth: 0,
        targetX: s.x,
        targetZ: s.z,
        burstLeft: 0,
        shotTimer: 0,
        hitFlash: 0,
        staggerTilt: 0,
        stridePhase: Math.random() * 6,
        firingNow: false,
        deathAnim: 0,
        deadTimer: 0,
        fallDir: Math.random() < 0.5 ? 1 : -1,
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
      e.targetScaleX = 1.32;
      e.targetScaleY = 0.74;
      e.targetPosY = e.cfg.height * 0.37;
    } else if (pose === 'sprint' && !e.cfg.isBoss && e.type !== 'heavy') {
      e.mat.map = this.textures['./assets/sprites/enemy_sprint.png'];
      e.targetScaleX = 1.14;
      e.targetScaleY = 0.97;
      e.targetPosY = e.cfg.height * 0.485;
    } else {
      e.mat.map = this.textures[e.cfg.standTex];
      e.targetScaleX = 1.0;
      e.targetScaleY = 1.0;
      e.targetPosY = e.cfg.height * 0.5;
    }
  }

  _killEnemy(enemy, vfx, isHeavyGore = false) {
    enemy.alive = false;
    enemy.hp = 0;
    enemy.hpBg.visible = false;
    enemy.deathAnim = 0.01;
    enemy.deadTimer = 0;
    enemy.flash.intensity = 0;
    if (enemy.coverNode) enemy.coverNode.occupied = false;
    if (vfx) {
      vfx.spawnBloodBurst(
        new THREE.Vector3(enemy.root.position.x, enemy.cfg.height * 0.55, enemy.root.position.z),
        isHeavyGore ? 22 : 14,
        isHeavyGore
      );
      vfx.spawnBloodPool(enemy.root.position.x, enemy.root.position.z, isHeavyGore ? 1.45 : 1.05);
    }
  }

  raycastHit(raycaster, baseDamage, vfx = null, maxDist = Infinity) {
    let best = null;
    let bestDist = Infinity;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const hits = raycaster.intersectObject(e.mesh, false);
      if (hits.length > 0 && hits[0].distance < bestDist && hits[0].distance < maxDist) {
        bestDist = hits[0].distance;
        best = { enemy: e, point: hits[0].point, dist: hits[0].distance };
      }
    }
    if (!best) return null;

    const { enemy, point } = best;
    const effH = enemy.aiState === 'CROUCH' ? enemy.cfg.height * 0.72 : enemy.cfg.height;
    const localY = point.y / effH;
    const isHeadshot = localY > 0.72;
    const dmg = Math.round(baseDamage * (isHeadshot ? 2.25 : 1.0));
    enemy.hp -= dmg;
    enemy.alerted = true;
    enemy.hitFlash = 0.16;
    enemy.staggerTilt = (Math.random() < 0.5 ? -1 : 1) * (isHeadshot ? 0.36 : 0.22);
    if (enemy.hp > 0 && Math.random() < 0.38) this.audio.playBark('hurt');
    enemy.mat.emissive.setHex(isHeadshot ? 0xff4411 : 0xaa1008);
    enemy.mat.emissiveIntensity = 0.9;

    // Immediate visible crimson blood spray on every bullet hit
    if (vfx) {
      vfx.spawnBloodBurst(point, isHeadshot ? 16 : 9, isHeadshot);
    }

    if (!enemy.cfg.isBoss) {
      enemy.hpBg.visible = true;
      const pct = Math.max(0.01, enemy.hp / enemy.maxHp);
      enemy.hpBar.scale.x = pct;
      enemy.hpBar.position.x = -(1 - pct) * 0.44;
    }

    if (enemy.hp <= 0) {
      this._killEnemy(enemy, vfx, isHeadshot);
    }
    return { enemy, point, isHeadshot, killed: !enemy.alive };
  }

  applyExplosionDamage(center, radius, maxDmg, vfx = null) {
    let kills = 0;
    let hits = 0;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.root.position.x - center.x;
      const dz = e.root.position.z - center.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= radius) {
        hits++;
        const falloff = 1 - (dist / radius) * 0.65;
        const dmg = Math.round(maxDmg * falloff);
        e.hp -= dmg;
        e.alerted = true;
        e.hitFlash = 0.22;
        e.mat.emissive.setHex(0xff4411);
        e.mat.emissiveIntensity = 1.0;

        // Knockback away from explosion
        if (dist > 0.1) {
          const push = Math.min(2.2, (1 - dist / radius) * 2.4);
          e.root.position.x += (dx / dist) * push;
          e.root.position.z += (dz / dist) * push;
        }

        if (!e.cfg.isBoss) {
          e.hpBg.visible = true;
          const pct = Math.max(0.01, e.hp / e.maxHp);
          e.hpBar.scale.x = pct;
          e.hpBar.position.x = -(1 - pct) * 0.44;
        }

        if (e.hp <= 0) {
          kills++;
          this._killEnemy(e, vfx, true);
        } else if (vfx) {
          vfx.spawnBloodBurst(new THREE.Vector3(e.root.position.x, e.cfg.height * 0.55, e.root.position.z), 12, true);
        }
      }
    }
    return { hits, kills };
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
    let bestD = 16;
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

  update(dt, time, playerPos, level, onPlayerDamage, activeGrenades = []) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.group.remove(tr.line);
        tr.line.geometry.dispose();
        this.tracers.splice(i, 1);
      }
    }

    const halfW = (level.currentDef.width / 2) - 1.05;

    for (const e of this.enemies) {
      e.firingNow = false;

      if (!e.alive) {
        e.deadTimer += dt;
        // Dramatic 0.42s collapse flat onto the ground
        if (e.deathAnim < 1.0) {
          e.deathAnim = Math.min(1.0, e.deathAnim + dt * 2.5);
          e.mesh.rotation.x = -e.deathAnim * (Math.PI * 0.485);
          e.mesh.rotation.z = e.fallDir * e.deathAnim * 0.25;
          e.mesh.position.y = Math.max(0.09, e.cfg.height * 0.48 * (1 - e.deathAnim * 0.92));
          e.mat.emissiveIntensity = Math.max(0, 0.9 * (1 - e.deathAnim));
          e.mat.opacity = 0.96;
        } else if (e.deadTimer > BODY_PERSIST_SOLID_SEC) {
          // Gentle fade only AFTER >= 95 seconds (1.5+ minutes) solid on ground!
          const fadeT = Math.min(1.0, (e.deadTimer - BODY_PERSIST_SOLID_SEC) / BODY_FADE_SEC);
          e.mat.opacity = Math.max(0, 0.96 * (1 - fadeT));
          e.sh.visible = fadeT < 0.8;
          if (fadeT >= 1.0) e.root.visible = false;
        }
        continue;
      }

      const dx = playerPos.x - e.root.position.x;
      const dz = playerPos.z - e.root.position.z;
      const dist = Math.hypot(dx, dz);
      // Smooth realistic turn interpolation instead of robotic instant snapping
      const targetYaw = Math.atan2(dx, dz);
      const yawDiff = Math.atan2(Math.sin(targetYaw - e.root.rotation.y), Math.cos(targetYaw - e.root.rotation.y));
      e.root.rotation.y += yawDiff * Math.min(1, dt * 8.5);

      // Smooth pose & crouch easing
      const ease = Math.min(1, dt * 11.5);
      e.curScaleX += (e.targetScaleX - e.curScaleX) * ease;
      e.curScaleY += (e.targetScaleY - e.curScaleY) * ease;
      e.curPosY += (e.targetPosY - e.curPosY) * ease;
      e.mesh.scale.set(e.curScaleX, e.curScaleY, 1);

      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        if (e.hitFlash <= 0) e.mat.emissiveIntensity = 0;
      }
      if (e.flash.intensity > 0) {
        e.flash.intensity = Math.max(0, e.flash.intensity - dt * 42);
        if (e.flashSprite) {
          e.flashSprite.material.opacity = Math.min(0.95, e.flash.intensity / 8.5);
          e.flashSprite.rotation.z += dt * 24;
        }
      } else if (e.flashSprite) {
        e.flashSprite.material.opacity = 0;
      }
      e.leanTarget = 0;
      if (Math.abs(e.staggerTilt) > 0.002) {
        e.staggerTilt *= Math.pow(0.015, dt);
      } else {
        e.staggerTilt = 0;
      }

      // Tactical Grenade Awareness: scatter away from live grenades!
      if (activeGrenades.length > 0 && e.aiState !== 'SCATTER') {
        for (const gp of activeGrenades) {
          const gdx = e.root.position.x - gp.x;
          const gdz = e.root.position.z - gp.z;
          const gd = Math.hypot(gdx, gdz);
          if (gd < 6.5) {
            e.alerted = true;
            e.aiState = 'SCATTER';
            this.audio.playBark('scatter');
            const nx = gd > 0.1 ? gdx / gd : 1;
            const nz = gd > 0.1 ? gdz / gd : -1;
            e.targetX = Math.max(-halfW, Math.min(halfW, e.root.position.x + nx * 6.0));
            e.targetZ = e.root.position.z + nz * 5.0;
            e.stateTimer = 1.4;
            break;
          }
        }
      }

      if (!e.alerted && dist < e.cfg.range) {
        e.alerted = true;
        this.audio.playBark('contact');
        if (e.cfg.usesCover && this._pickCover(e, level)) {
          e.aiState = 'RUN_COVER';
          e.stateTimer = 3.2;
        } else {
          e.aiState = 'FLANK';
          e.targetX = Math.max(-halfW, Math.min(halfW, e.homeX + (Math.random() < 0.5 ? -3.0 : 3.0)));
          e.targetZ = e.root.position.z + (dist > 14 ? 3.5 : 0);
          e.stateTimer = 1.8;
        }
      }

      if (!e.alerted) {
        this._setPose(e, 'stand');
        e.mesh.position.y = e.curPosY + Math.sin(time * 2.4 + e.homeX) * 0.018;
        e.mesh.rotation.z = Math.sin(time * 1.4 + e.homeX) * 0.015;
        continue;
      }

      e.stateTimer -= dt;

      if (e.aiState === 'SCATTER') {
        this._setPose(e, 'sprint');
        const tx = e.targetX - e.root.position.x;
        const tz = e.targetZ - e.root.position.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.4 && e.stateTimer > 0) {
          e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + (tx / td) * e.cfg.speed * 1.35 * dt));
          e.root.position.z += (tz / td) * e.cfg.speed * 1.1 * dt;
          e.stridePhase += dt * 14.5;
          // unified stride in v8.0 walk block
        } else {
          e.aiState = 'PEEK_FIRE';
          e.burstLeft = e.cfg.burstCount;
          e.shotTimer = 0.2;
          e.stateTimer = 1.4;
        }
      } else if (e.aiState === 'RUN_COVER' && e.coverNode) {
        this._setPose(e, 'sprint');
        const tx = e.coverNode.x - e.root.position.x;
        const tz = e.coverNode.z - e.root.position.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.35 && e.stateTimer > 0) {
          e.root.position.x += (tx / td) * e.cfg.speed * dt;
          e.root.position.z += (tz / td) * e.cfg.speed * dt;
          e.stridePhase += dt * 12.2;
          // unified stride in v8.0 walk block
        } else {
          e.aiState = 'CROUCH';
          e.stateTimer = 1.0 + Math.random() * 1.0;
        }
      } else if (e.aiState === 'CROUCH') {
        this._setPose(e, 'crouch');
        e.mesh.position.y = e.curPosY + Math.sin(time * 3.8 + e.homeX) * 0.012;
        if (e.stateTimer <= 0) {
          e.aiState = 'PEEK_FIRE';
          e.burstLeft = e.cfg.burstCount;
          e.shotTimer = 0.16;
          e.stateTimer = 1.45;
        }
      } else if (e.aiState === 'FLANK') {
        this._setPose(e, 'sprint');
        const tx = e.targetX - e.root.position.x;
        const tz = e.targetZ - e.root.position.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.45 && e.stateTimer > 0) {
          e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + (tx / td) * e.cfg.speed * dt));
          e.root.position.z += (tz / td) * e.cfg.speed * 0.55 * dt;
          e.stridePhase += dt * 11.8;
          // unified stride in v8.0 walk block
        } else {
          e.aiState = 'PEEK_FIRE';
          e.burstLeft = e.cfg.burstCount;
          e.shotTimer = 0.14;
          e.stateTimer = 1.4;
        }
      } else if (e.aiState === 'PEEK_FIRE') {
        this._setPose(e, 'stand');
        e.mesh.position.y = e.curPosY + Math.sin(time * 3.6 + e.homeX) * 0.016;
        const hasLOS = level.hasLineOfSight(e.root.position.x, e.root.position.z, playerPos.x, playerPos.z, e.root.position.y + 1.35, playerPos.y);

        e.shotTimer -= dt;
        if (e.burstLeft > 0 && e.shotTimer <= 0 && hasLOS) {
          e.burstLeft--;
          e.shotTimer = e.cfg.fireRate;
          e.firingNow = true;
          e.flash.intensity = 8.5;
          e.staggerTilt = 0.05;
          this.audio.playSfx(e.cfg.isBoss || e.type === 'heavy' ? 'shotgun' : 'pistol', 0.30, 0.14, 0.28);

          const start = new THREE.Vector3(e.root.position.x, e.root.position.y + e.cfg.height * 0.65, e.root.position.z);
          const end = new THREE.Vector3(
            playerPos.x + (Math.random() - 0.5) * 0.85,
            playerPos.y - 0.15 + (Math.random() - 0.5) * 0.55,
            playerPos.z
          );
          this._spawnTracer(start, end);

          const hitChance = Math.max(0.16, 0.64 - dist * 0.012);
          if (Math.random() < hitChance && onPlayerDamage) {
            onPlayerDamage(e.cfg.dmg);
          }
        }

        if (e.burstLeft <= 0 && e.stateTimer <= 0) {
          if (e.coverNode && Math.random() < 0.70) {
            e.aiState = 'CROUCH';
            e.stateTimer = 1.1 + Math.random() * 0.9;
          } else {
            this.audio.playBark(Math.random() < 0.72 ? 'flank' : 'taunt');
            e.aiState = 'FLANK';
            e.targetX = Math.max(-halfW, Math.min(halfW, e.homeX + (Math.random() * 2 - 1) * 3.8));
            e.targetZ = e.root.position.z + (dist > 15 ? 3.2 : -1.5);
            e.stateTimer = 1.6;
          }
        }
      }

      // v8.0 Grounded Multi-Level Elevation & Natural Stride Animation (fixes drunken double-wobble!)
      if (e.elevated) {
        // Keep balcony / rooftop / train-roof defenders tethered to their elevated platform
        e.root.position.x = THREE.MathUtils.clamp(e.root.position.x, e.homeX - 2.4, e.homeX + 2.4);
        e.root.position.z = THREE.MathUtils.clamp(e.root.position.z, e.homeZ - 3.6, e.homeZ + 3.6);
      }
      if (typeof level.getFloorHeight === 'function') {
        const floorY = level.getFloorHeight(e.root.position.x, e.root.position.z, e.root.position.y);
        if (!e.elevated || floorY >= e.homeY - 0.6) {
          e.root.position.y += (floorY - e.root.position.y) * Math.min(1, dt * 12);
        }
      }
      const isMoving = (e.aiState === 'FLANK' || e.aiState === 'SCATTER' || e.aiState === 'RUN_COVER');
      e.moveSpeedSmooth += ((isMoving ? 1.0 : 0.0) - e.moveSpeedSmooth) * Math.min(1, dt * 9);
      e.walkPhase = (e.walkPhase || 0) + dt * (isMoving ? (e.aiState === 'SCATTER' ? 11.0 : 8.6) : 2.2);
      if (e.aiState === 'CROUCH') {
        e.targetScaleY = 0.78;
        e.targetPosY = e.cfg.height * 0.39;
      } else {
        e.targetScaleY = 1.0;
        e.targetPosY = e.cfg.height * 0.50;
      }
      // Single clean stride cycle: subtle 2.8cm grounded bob + gentle 1.6deg athletic stride shift (zero waddle!)
      const strideBob = Math.abs(Math.sin(e.walkPhase)) * (0.028 * e.moveSpeedSmooth + 0.008 * (1 - e.moveSpeedSmooth));
      const cleanLean = Math.sin(e.walkPhase) * 0.026 * e.moveSpeedSmooth;
      const fireKick = e.flash.intensity > 0.5 ? (e.flash.intensity / 8.5) * 0.075 : 0;
      e.curLean += (cleanLean - e.curLean) * Math.min(1, dt * 12);
      e.mesh.rotation.z = e.curLean + e.staggerTilt;
      e.mesh.rotation.x = -fireKick;
      e.mesh.position.y = e.curPosY + strideBob;
      e.sh.scale.setScalar(0.94 + Math.sin(e.walkPhase * 2) * 0.04 * e.moveSpeedSmooth);
    }
  }
}
