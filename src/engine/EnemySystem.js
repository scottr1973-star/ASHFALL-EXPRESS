// Ashfall Express v9.8 — Articulated Bipedal Walking/Running Gait, Tactical NPC AI, Grenade Scatter & 95s Body Persistence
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

// Builds a subdivided 14x24 sprite mesh whose left/right legs, knees, hips & torso articulate in 3D during walking/running
function createArticulatedEnemyGeo(width, height) {
  const geo = new THREE.PlaneGeometry(width, height, 14, 24);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const count = pos.count;
  const baseX = new Float32Array(count);
  const baseY = new Float32Array(count);
  const uArr = new Float32Array(count);
  const vArr = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    baseX[i] = pos.getX(i);
    baseY[i] = pos.getY(i);
    uArr[i] = uv.getX(i);
    vArr[i] = uv.getY(i);
  }
  geo.userData = { baseX, baseY, uArr, vArr, count, width, height };
  geo.boundingBox = new THREE.Box3(
    new THREE.Vector3(-width * 0.72, -height * 0.65, -0.55),
    new THREE.Vector3(width * 0.72, height * 0.65, 0.55)
  );
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), Math.hypot(width, height) * 0.75);
  return geo;
}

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
      const geo = createArticulatedEnemyGeo(cfg.width, cfg.height);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = cfg.height / 2;
      mesh.frustumCulled = false;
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
        pose: 'stand',
        sprintFlip: 1,
        curScaleX: 1.0,
        curScaleY: 1.0,
        curPosY: cfg.height * 0.5,
        targetScaleX: 1.0,
        targetScaleY: 1.0,
        targetPosY: cfg.height * 0.5,
        leanTarget: 0,
        curLean: 0,
        curPitch: 0,
        hpBg,
        hpBar,
        hp: cfg.hp,
        maxHp: cfg.hp,
        alive: true,
        aiState: 'PATROL', // PATROL | RUN_COVER | CROUCH | PEEK_FIRE | FLANK | SCATTER
        stateTimer: 1.0 + Math.random() * 1.4,
        patrolDir: Math.random() < 0.5 ? 1 : -1,
        patrolPause: Math.random() * 1.6,
        coverNode: null,
        homeY: baseY,
        elevated: baseY > 0.5,
        moveSpeedSmooth: 0,
        walkPhase: Math.random() * Math.PI * 2,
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
        homeZ: s.z,
      });
    }
  }

  clear() {
    for (const e of this.enemies) {
      if (e.mesh && e.mesh.geometry) e.mesh.geometry.dispose();
    }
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
    e.pose = pose;
    if (pose === 'crouch' && !e.cfg.isBoss && e.type !== 'heavy') {
      e.mat.map = this.textures['./assets/sprites/enemy_crouch.png'];
      e.targetScaleX = 1.32;
      e.targetScaleY = 0.74;
      e.targetPosY = e.cfg.height * 0.37;
    } else if (pose === 'sprint' && !e.cfg.isBoss && e.type !== 'heavy') {
      e.mat.map = this.textures['./assets/sprites/enemy_sprint.png'];
      e.targetScaleX = 1.14 * e.sprintFlip;
      e.targetScaleY = 0.97;
      e.targetPosY = e.cfg.height * 0.485;
    } else {
      e.mat.map = this.textures[e.cfg.standTex];
      e.targetScaleX = 1.0;
      e.targetScaleY = 1.0;
      e.targetPosY = e.cfg.height * 0.5;
    }
  }

  _resetGaitMesh(e) {
    const geo = e.mesh.geometry;
    const ud = geo.userData;
    if (!ud || !ud.baseX) return;
    const pos = geo.attributes.position;
    for (let i = 0; i < ud.count; i++) {
      pos.setXYZ(i, ud.baseX[i], ud.baseY[i], 0);
    }
    pos.needsUpdate = true;
  }

  // Real-time articulated bipedal gait deformation: independent left/right leg stride, knee lift,
  // 3D forward/back boot swing, pelvic weight shift & counter-balanced upper torso
  _deformGait(e, time, distToPlayer) {
    if (distToPlayer > 78) return;
    const geo = e.mesh.geometry;
    const ud = geo.userData;
    if (!ud || !ud.baseX) return;

    const pos = geo.attributes.position;
    const { baseX, baseY, uArr, vArr, count } = ud;
    const move = e.moveSpeedSmooth; // 0 = stationary, ~0.75 = walk, ~1.15 = sprint
    const ph = e.walkPhase;
    const isCrouch = (e.pose === 'crouch');
    const isSprintTex = (e.pose === 'sprint' && !e.cfg.isBoss && e.type !== 'heavy');
    const breathe = Math.sin(time * 2.6 + e.homeX) * 0.011;

    if (isCrouch) {
      for (let i = 0; i < count; i++) {
        const v = vArr[i];
        const chestW = v > 0.42 ? (v - 0.42) / 0.58 : 0;
        pos.setXYZ(i, baseX[i], baseY[i] + breathe * chestW, 0);
      }
      pos.needsUpdate = true;
      return;
    }

    if (isSprintTex) {
      // Dynamic running-leg pump on the dedicated side-sprint sprite
      const sPump = Math.sin(ph * 1.15);
      const cPump = Math.cos(ph * 1.15);
      for (let i = 0; i < count; i++) {
        const u = uArr[i];
        const v = vArr[i];
        let x = baseX[i];
        let y = baseY[i];
        let z = 0;
        if (v < 0.46) {
          const legT = (0.46 - v) / 0.46;
          const frontLeg = u > 0.48 ? 1 : -1;
          const knee = Math.sin(legT * Math.PI);
          x += frontLeg * sPump * (0.095 * legT + 0.03 * knee) * move;
          y += Math.max(0, frontLeg * cPump) * 0.11 * legT * move;
          z += frontLeg * sPump * 0.16 * legT * move;
        } else {
          const torsoT = (v - 0.46) / 0.54;
          x += cPump * 0.028 * torsoT * move;
          y += Math.abs(sPump) * 0.022 * torsoT * move + breathe * torsoT;
        }
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
      return;
    }

    // Full alternating left/right leg walking gait on standing photorealistic sprites (rifle, smg, heavy, boss)
    const sL = Math.sin(ph);
    const sR = -sL; // 180° out of phase for true alternating bipedal steps
    const liftL = Math.max(0, sL);
    const liftR = Math.max(0, sR);
    const hipShiftX = Math.cos(ph) * 0.030 * move;
    const shoulderCounterX = -Math.cos(ph) * 0.018 * move;
    const strideScale = e.cfg.isBoss ? 1.15 : (e.type === 'heavy' ? 0.88 : 1.0);

    for (let i = 0; i < count; i++) {
      const u = uArr[i];
      const v = vArr[i];
      let x = baseX[i];
      let y = baseY[i];
      let z = 0;

      if (v < 0.48) {
        // Below pelvis/belt: independent left & right leg articulation
        const legT = (0.48 - v) / 0.48; // 0 at hip, 1 at boot sole
        const kneeBell = Math.sin(legT * Math.PI); // peaks at knee (v ~ 0.24)
        const leftW = Math.max(0, Math.min(1, (0.53 - u) / 0.10));
        const rightW = Math.max(0, Math.min(1, (u - 0.47) / 0.10));

        const legSwing = leftW * sL + rightW * sR;
        const legLift = leftW * liftL + rightW * liftR;

        // 3D forward/back step arc: swinging boot steps forward (+Z), planted boot drives back (-Z)
        z += legSwing * (0.29 * legT + 0.08 * kneeBell) * move * strideScale;

        // Knee flex & boot clearance off the ground during swing phase (planted foot stays grounded!)
        y += legLift * (0.145 * Math.pow(legT, 0.85) + 0.045 * kneeBell) * move * strideScale;

        // Subtle lateral step tracking + pelvic transfer at top of thighs
        x += (leftW * sL - rightW * sR) * 0.042 * legT * move * strideScale;
        x += hipShiftX * (1 - legT);
      } else {
        // Above pelvis: stabilized weapon-ready upper body with subtle hip sway & counter-rotation
        const torsoT = (v - 0.48) / 0.52;
        const hipBlend = 1 - torsoT;
        x += hipShiftX * hipBlend + shoulderCounterX * torsoT;
        // Gentle torso twist around vertical axis opposing the forward leg
        z += (u - 0.5) * sL * 0.14 * torsoT * move;
        y += breathe * torsoT;
      }

      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  }

  _killEnemy(enemy, vfx, isHeavyGore = false) {
    enemy.alive = false;
    enemy.hp = 0;
    enemy.hpBg.visible = false;
    enemy.deathAnim = 0.01;
    enemy.deadTimer = 0;
    enemy.flash.intensity = 0;
    this._resetGaitMesh(enemy);
    if (enemy.coverNode) enemy.coverNode.occupied = false;
    if (vfx) {
      vfx.spawnBloodBurst(
        new THREE.Vector3(enemy.root.position.x, enemy.root.position.y + enemy.cfg.height * 0.55, enemy.root.position.z),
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
      // 1a. Exact sprite mesh intersection
      const hits = raycaster.intersectObject(e.mesh, false);
      if (hits.length > 0 && hits[0].distance < bestDist && hits[0].distance <= maxDist + 0.35) {
        bestDist = hits[0].distance;
        best = { enemy: e, point: hits[0].point, dist: hits[0].distance };
      }
      // 1b. v10.2 True 3D Vertical Cylinder/Capsule Hit Volume (eliminates edge-on plane misses when NPCs turn/strafe!)
      const ro = raycaster.ray.origin;
      const rd = raycaster.ray.direction;
      const effH = e.aiState === 'CROUCH' ? e.cfg.height * 0.74 : e.cfg.height;
      const cylR = e.cfg.isBoss ? 0.92 : (e.type === 'heavy' ? 0.74 : 0.62);
      const ocx = ro.x - e.root.position.x;
      const ocz = ro.z - e.root.position.z;
      const a = rd.x * rd.x + rd.z * rd.z;
      if (a > 1e-6) {
        const b = 2.0 * (ocx * rd.x + ocz * rd.z);
        const c = ocx * ocx + ocz * ocz - cylR * cylR;
        const disc = b * b - 4.0 * a * c;
        if (disc >= 0) {
          const sq = Math.sqrt(disc);
          let t = (-b - sq) / (2.0 * a);
          if (t < 0.08) t = (-b + sq) / (2.0 * a);
          if (t >= 0.08 && t < bestDist && t <= maxDist + 0.35) {
            const hy = ro.y + rd.y * t;
            const yMin = e.root.position.y - 0.08;
            const yMax = e.root.position.y + effH + 0.14;
            if (hy >= yMin && hy <= yMax) {
              bestDist = t;
              best = {
                enemy: e,
                point: new THREE.Vector3(ro.x + rd.x * t, hy, ro.z + rd.z * t),
                dist: t
              };
            }
          }
        }
      }
    }
    if (!best) return null;

    const { enemy, point } = best;
    const effH = enemy.aiState === 'CROUCH' ? enemy.cfg.height * 0.72 : enemy.cfg.height;
    const localY = (point.y - enemy.root.position.y) / effH;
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
          vfx.spawnBloodBurst(new THREE.Vector3(e.root.position.x, e.root.position.y + e.cfg.height * 0.55, e.root.position.z), 12, true);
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

      const prevX = e.root.position.x;
      const prevZ = e.root.position.z;

      const dx = playerPos.x - e.root.position.x;
      const dz = playerPos.z - e.root.position.z;
      const dist = Math.hypot(dx, dz);
      // Smooth realistic turn interpolation instead of robotic instant snapping
      const targetYaw = Math.atan2(dx, dz);
      const yawDiff = Math.atan2(Math.sin(targetYaw - e.root.rotation.y), Math.cos(targetYaw - e.root.rotation.y));
      e.root.rotation.y += yawDiff * Math.min(1, dt * 8.5);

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
          e.stateTimer = 2.0;
        }
      }

      if (!e.alerted) {
        // v10.2 Living Patrol: EVERY enemy (ground & elevated balconies/catwalks) actively patrols & scans — never frozen!
        this._setPose(e, 'stand');
        if (dist < 115) {
          if (e.patrolPause > 0) {
            e.patrolPause -= dt;
            // Subtle glance/weight-shift sweep even during brief 0.3s turn pause
            e.root.rotation.y += Math.sin(time * 2.2 + e.homeZ) * 0.35 * dt;
          } else {
            const patrolSpeed = e.cfg.speed * (e.elevated ? 0.38 : 0.48);
            const maxSpan = e.elevated ? 2.1 : 3.2;
            const nextX = e.root.position.x + e.patrolDir * patrolSpeed * dt;
            const nextZ = e.root.position.z + (e.elevated ? 0 : Math.cos(time * 0.65 + e.homeX) * patrolSpeed * 0.28 * dt);
            if (Math.abs(nextX - e.homeX) > maxSpan || Math.abs(nextX) > halfW - 0.5) {
              e.patrolDir *= -1;
              e.patrolPause = 0.22 + Math.random() * 0.25;
            } else {
              e.root.position.x = nextX;
              e.root.position.z = nextZ;
            }
          }
        }
      } else {
        e.stateTimer -= dt;

        if (e.aiState === 'SCATTER') {
          const tx = e.targetX - e.root.position.x;
          const tz = e.targetZ - e.root.position.z;
          const td = Math.hypot(tx, tz);
          if (td > 0.4 && e.stateTimer > 0) {
            if (Math.abs(tx) > 0.2) e.sprintFlip = tx >= 0 ? 1 : -1;
            this._setPose(e, 'sprint');
            e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + (tx / td) * e.cfg.speed * 1.32 * dt));
            e.root.position.z += (tz / td) * e.cfg.speed * 1.08 * dt;
          } else {
            e.aiState = 'PEEK_FIRE';
            e.burstLeft = e.cfg.burstCount;
            e.shotTimer = 0.2;
            e.stateTimer = 1.4;
          }
        } else if (e.aiState === 'RUN_COVER' && e.coverNode) {
          const tx = e.coverNode.x - e.root.position.x;
          const tz = e.coverNode.z - e.root.position.z;
          const td = Math.hypot(tx, tz);
          if (td > 0.35 && e.stateTimer > 0) {
            if (Math.abs(tx) > 0.2) e.sprintFlip = tx >= 0 ? 1 : -1;
            this._setPose(e, 'sprint');
            e.root.position.x += (tx / td) * e.cfg.speed * dt;
            e.root.position.z += (tz / td) * e.cfg.speed * dt;
          } else {
            e.aiState = 'CROUCH';
            e.stateTimer = 1.0 + Math.random() * 1.0;
          }
        } else if (e.aiState === 'CROUCH') {
          this._setPose(e, 'crouch');
          if (e.stateTimer <= 0) {
            e.aiState = 'PEEK_FIRE';
            e.burstLeft = e.cfg.burstCount;
            e.shotTimer = 0.16;
            e.stateTimer = 1.45;
          }
        } else if (e.aiState === 'FLANK') {
          // Tactical combat advance/flank walk using full alternating bipedal stride
          this._setPose(e, 'stand');
          const tx = e.targetX - e.root.position.x;
          const tz = e.targetZ - e.root.position.z;
          const td = Math.hypot(tx, tz);
          if (td > 0.45 && e.stateTimer > 0) {
            const walkSpd = e.cfg.speed * 0.84;
            e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + (tx / td) * walkSpd * dt));
            e.root.position.z += (tz / td) * walkSpd * 0.62 * dt;
          } else {
            e.aiState = 'PEEK_FIRE';
            e.burstLeft = e.cfg.burstCount;
            e.shotTimer = 0.14;
            e.stateTimer = 1.4;
          }
        } else if (e.aiState === 'PEEK_FIRE') {
          this._setPose(e, 'stand');
          // v10.2 Dynamic Combat Footwork: NPCs side-step/micro-strafe while engaging instead of standing motionless!
          const strafeSign = ((Math.floor(time * 0.9 + Math.abs(e.homeZ)) % 2) === 0 ? 1 : -1) * (e.patrolDir || 1);
          const strafeSpd = e.cfg.speed * 0.34;
          const perpX = dist > 0.2 ? -dz / dist : 1;
          const perpZ = dist > 0.2 ?  dx / dist : 0;
          e.root.position.x = Math.max(-halfW, Math.min(halfW, e.root.position.x + perpX * strafeSign * strafeSpd * dt));
          if (!e.elevated) e.root.position.z += perpZ * strafeSign * strafeSpd * 0.55 * dt;

          const muzzleY = e.root.position.y + e.cfg.height * 0.65;
          const hasLOS = level.hasLineOfSight(
            e.root.position.x, e.root.position.z,
            playerPos.x, playerPos.z,
            muzzleY, playerPos.y - 0.12
          );
          // If LOS is blocked by a building/wall, immediately reposition to flank instead of standing idle!
          if (!hasLOS && e.stateTimer < 0.95) {
            e.aiState = 'FLANK';
            e.targetX = Math.max(-halfW, Math.min(halfW, e.root.position.x + (dx >= 0 ? 3.5 : -3.5)));
            e.targetZ = e.root.position.z + (dz >= 0 ? 3.2 : -3.2);
            e.stateTimer = 1.6;
          }

          e.shotTimer -= dt;
          if (e.burstLeft > 0 && e.shotTimer <= 0 && hasLOS) {
            e.burstLeft--;
            e.shotTimer = e.cfg.fireRate;
            e.firingNow = true;
            e.flash.intensity = 8.5;
            e.staggerTilt = 0.05;
            this.audio.playSfx(e.cfg.isBoss || e.type === 'heavy' ? 'shotgun' : 'pistol', 0.30, 0.14, 0.28);

            const start = new THREE.Vector3(e.root.position.x, muzzleY, e.root.position.z);
            const end = new THREE.Vector3(
              playerPos.x + (Math.random() - 0.5) * 0.72,
              playerPos.y - 0.15 + (Math.random() - 0.5) * 0.42,
              playerPos.z
            );
            // Clamp tracer to any solid building/wall obstacle so tracers never visibly pass through structures
            if (typeof level.raycastWorldObstacle === 'function') {
              const dir = end.clone().sub(start);
              const shotDist = dir.length();
              if (shotDist > 0.1) {
                const hitWall = level.raycastWorldObstacle({ ray: { origin: start, direction: dir.divideScalar(shotDist) } }, shotDist);
                if (hitWall && hitWall.point) end.copy(hitWall.point);
              }
            }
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
              e.stateTimer = 1.8;
            }
          }
        }
      }

      // Grounded multi-level elevation & elevated platform tether
      if (e.elevated) {
        e.root.position.x = THREE.MathUtils.clamp(e.root.position.x, e.homeX - 2.4, e.homeX + 2.4);
        e.root.position.z = THREE.MathUtils.clamp(e.root.position.z, e.homeZ - 3.6, e.homeZ + 3.6);
      }
      if (typeof level.resolvePlayerCollision === 'function') {
        level.resolvePlayerCollision(e.root.position, 0.44, e.root.position.y);
      }
      if (typeof level.getFloorHeight === 'function') {
        const floorY = level.getFloorHeight(e.root.position.x, e.root.position.z, e.root.position.y);
        if (!e.elevated || floorY >= e.homeY - 0.6) {
          e.root.position.y += (floorY - e.root.position.y) * Math.min(1, dt * 12);
        }
      }

      // Smooth pose & scale easing
      const ease = Math.min(1, dt * 11.5);
      e.curScaleX += (e.targetScaleX - e.curScaleX) * ease;
      e.curScaleY += (e.targetScaleY - e.curScaleY) * ease;
      e.curPosY += (e.targetPosY - e.curPosY) * ease;
      e.mesh.scale.set(e.curScaleX, e.curScaleY, 1);

      // v10.6 Momentum-Damped Locomotion: smooth human acceleration/deceleration & banking inertia (zero instant direction snaps!)
      if (e.velX === undefined) { e.velX = 0; e.velZ = 0; }
      const rawDx = e.root.position.x - prevX;
      const rawDz = e.root.position.z - prevZ;
      const invDt = dt > 0.0001 ? 1 / dt : 0;
      const targetVx = rawDx * invDt;
      const targetVz = rawDz * invDt;
      const accel = Math.min(1, dt * 7.8);
      e.velX += (targetVx - e.velX) * accel;
      e.velZ += (targetVz - e.velZ) * accel;
      // Apply inertia-smoothed position when moving freely
      e.root.position.x = prevX + e.velX * dt;
      e.root.position.z = prevZ + e.velZ * dt;

      // Velocity-locked bipedal stride phase (zero ice-skating: legs only step when actually moving!)
      const movedDist = Math.hypot(e.root.position.x - prevX, e.root.position.z - prevZ);
      const actualSpeed = dt > 0.0001 ? movedDist / dt : 0;
      const normSpeed = Math.min(1.35, actualSpeed / Math.max(e.cfg.speed * 0.78, 1.4));
      e.moveSpeedSmooth += (normSpeed - e.moveSpeedSmooth) * Math.min(1, dt * 9.5);
      if (movedDist > 0.0004) {
        const strideFreq = e.cfg.isBoss ? 2.45 : (e.type === 'heavy' ? 2.85 : 3.45);
        e.walkPhase += movedDist * strideFreq;
      }

      // Apply articulated 3D leg stride, knee lift, hip sway & upper-body stabilization
      this._deformGait(e, time, dist);

      // Natural heel-to-toe vertical step bounce + lateral banking lean into strafe/turn + realistic idle breathing
      const strideBob = Math.abs(Math.sin(e.walkPhase)) * (0.054 * e.moveSpeedSmooth)
        + Math.sin(time * 2.1 + e.homeX) * 0.014 * Math.max(0, 1 - e.moveSpeedSmooth);
      const lateralBank = THREE.MathUtils.clamp(-e.velX * 0.014, -0.065, 0.065);
      const cleanLean = Math.sin(e.walkPhase) * 0.026 * e.moveSpeedSmooth + lateralBank;
      const forwardPitch = (e.pose === 'sprint' ? 0.11 : 0.048) * e.moveSpeedSmooth;
      const fireKick = e.flash.intensity > 0.5 ? (e.flash.intensity / 8.5) * 0.085 : 0;

      e.curLean += (cleanLean - e.curLean) * Math.min(1, dt * 10);
      e.curPitch += (forwardPitch - e.curPitch) * Math.min(1, dt * 9);
      e.mesh.rotation.z = e.curLean + e.staggerTilt;
      e.mesh.rotation.x = e.curPitch - fireKick;
      e.mesh.position.y = e.curPosY + strideBob;
      e.sh.scale.set(
        0.92 + Math.abs(Math.sin(e.walkPhase)) * 0.10 * e.moveSpeedSmooth,
        0.92 + Math.abs(Math.cos(e.walkPhase)) * 0.14 * e.moveSpeedSmooth,
        1
      );
    }
  }
}
