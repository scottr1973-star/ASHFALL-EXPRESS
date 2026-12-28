// Ashfall Express — Cinema Audio Director v3.0 (Studio Gunfire, Explosions, Footsteps, VO & Combat Barks)

export class AudioDirector {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.sfxBuffers = new Map();
    this.musicEl = null;
    this.titleThemeEl = null;
    this.titleThemePlaying = false;
    this.voEl = null;
    this.volcanoSource = null;
    this.volcanoGain = null;
    this.trainSource = null;
    this.trainGain = null;
    this.voTimeout = null;
    this.lastBarkTime = 0;
    this.unlocked = false;
    this.lastBarkFile = '';
    this.barkDecks = {
      contact: [
        'vo_bark_contact.mp3',
        'vo_bark_01_raider_m1_alert.mp3',
        'vo_bark_07_rogue_m1_spot.mp3',
        'vo_bark_04_raider_f1_breach.mp3',
        'vo_bark_10_rogue_f1_warn.mp3',
      ],
      flank: [
        'vo_bark_flank.mp3',
        'vo_bark_02_raider_m1_flank.mp3',
        'vo_bark_03_raider_m2_search.mp3',
        'vo_bark_06_raider_f2_taunt.mp3',
        'vo_bark_12_rogue_f2_taunt.mp3',
      ],
      hurt: [
        'vo_bark_05_raider_f1_hurt.mp3',
        'vo_bark_09_rogue_m2_retreat.mp3',
        'vo_bark_11_rogue_f1_lost.mp3',
      ],
      scatter: [
        'vo_bark_10_rogue_f1_warn.mp3',
        'vo_bark_09_rogue_m2_retreat.mp3',
        'vo_bark_01_raider_m1_alert.mp3',
      ],
      taunt: [
        'vo_bark_06_raider_f2_taunt.mp3',
        'vo_bark_12_rogue_f2_taunt.mp3',
        'vo_bark_08_rogue_m1_loot.mp3',
        'vo_bark_04_raider_f1_breach.mp3',
      ],
      yell: [
        'vo_yell_1.wav',
        'vo_yell_2.wav',
        'vo_yell_3.wav',
        'vo_yell_4.wav',
      ],
    };
    this.industrialTimer = null;
    this.barkBags = {};
  }


  playTitleTheme() {
    if (this.muted) return;
    if (!this.titleThemeEl) {
      this.titleThemeEl = new Audio('./assets/audio/iron_serpent_theme.mp3');
      this.titleThemeEl.loop = true;
      this.titleThemeEl.volume = 0.52;
    }
    this.titleThemeEl.volume = this.muted ? 0 : 0.52;
    const p = this.titleThemeEl.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { this.titleThemePlaying = true; }).catch(() => { this.titleThemePlaying = false; });
    }
  }

  stopTitleTheme(fadeMs = 900) {
    if (!this.titleThemeEl) return;
    const el = this.titleThemeEl;
    this.titleThemePlaying = false;
    if (fadeMs <= 0) { el.pause(); return; }
    const startVol = el.volume;
    const steps = 12;
    let step = 0;
    const iv = setInterval(() => {
      step++;
      el.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        clearInterval(iv);
        el.pause();
        el.volume = 0.52;
      }
    }, Math.max(25, fadeMs / steps));
  }

  toggleTitleTheme() {
    if (this.titleThemeEl && !this.titleThemeEl.paused) {
      this.stopTitleTheme(200);
      return false;
    }
    this.muted = false;
    this.playTitleTheme();
    return true;
  }

  async unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      if (this.musicEl && this.musicEl.paused && !this.muted) this.musicEl.play().catch(() => {});
      return;
    }
    this.unlocked = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }

    this.musicEl = new Audio('./assets/audio/music/ashfall_score.mp3');
    this.musicEl.loop = true;
    this.musicEl.volume = this.muted ? 0 : 0.28;
    this.musicEl.play().catch(() => {});

    const sfxList = [
      ['rifle', './assets/audio/sfx/sfx_rifle_hd.wav'],
      ['shotgun', './assets/audio/sfx/sfx_shotgun_hd.wav'],
      ['pistol', './assets/audio/sfx/sfx_pistol_hd.wav'],
      ['explosion', './assets/audio/sfx/sfx_explosion.wav'],
      ['explosion_heavy', './assets/audio/sfx/sfx_explosion_heavy.wav'],
      ['crash_impact', './assets/audio/sfx/sfx_crash_impact.wav'],
      ['glass_shatter', './assets/audio/sfx/sfx_glass_shatter.wav'],
      ['metal_hit', './assets/audio/sfx/sfx_metal_hit.wav'],
      ['step_walk', './assets/audio/sfx/sfx_step_walk.wav'],
      ['step_run', './assets/audio/sfx/sfx_step_run.wav'],
      ['reload', './assets/audio/sfx/sfx_reload.wav'],
      ['hit', './assets/audio/sfx/sfx_hit.wav'],
      ['volcano', './assets/audio/sfx/sfx_volcano_loop.wav'],
      ['train', './assets/audio/sfx/sfx_train_loop.wav'],
    ];
    await Promise.all(sfxList.map(async ([key, url]) => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arr = await res.arrayBuffer();
        if (this.ctx) {
          const buf = await this.ctx.decodeAudioData(arr);
          this.sfxBuffers.set(key, buf);
        }
      } catch (e) {
        console.warn('SFX load failed:', key, e);
      }
    }));

    this._startAmbienceLoops();
  }

  _startAmbienceLoops() {
    if (!this.ctx) return;
    const vBuf = this.sfxBuffers.get('volcano');
    if (vBuf && !this.volcanoSource) {
      this.volcanoSource = this.ctx.createBufferSource();
      this.volcanoSource.buffer = vBuf;
      this.volcanoSource.loop = true;
      this.volcanoGain = this.ctx.createGain();
      this.volcanoGain.gain.value = this.muted ? 0 : 0.24;
      this.volcanoSource.connect(this.volcanoGain).connect(this.ctx.destination);
      this.volcanoSource.start();
    }
    const tBuf = this.sfxBuffers.get('train');
    if (tBuf && !this.trainSource) {
      this.trainSource = this.ctx.createBufferSource();
      this.trainSource.buffer = tBuf;
      this.trainSource.loop = true;
      this.trainGain = this.ctx.createGain();
      this.trainGain.gain.value = 0.0;
      this.trainSource.connect(this.trainGain).connect(this.ctx.destination);
      this.trainSource.start();
    }
    if (!this.industrialTimer) {
      this.industrialTimer = setInterval(() => this._playIndustrialAccent(), 9500);
    }
  }

  _playIndustrialAccent() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const roll = Math.random();
    try {
      const now = this.ctx.currentTime;
      if (roll < 0.34) {
        // Distant pressurized steam vent hiss
        const len = Math.floor(this.ctx.sampleRate * 1.4);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const flt = this.ctx.createBiquadFilter();
        flt.type = 'bandpass'; flt.frequency.value = 1800 + Math.random() * 900; flt.Q.value = 1.6;
        const g = this.ctx.createGain(); g.gain.value = 0.08;
        src.connect(flt).connect(g).connect(this.ctx.destination);
        src.start(now);
      } else if (roll < 0.62) {
        // Distant industrial steel clang / rail yard crane groan
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165 + Math.random() * 95, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.9);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
        osc.connect(g).connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 1.0);
      } else if (roll < 0.82) {
        // Distant people yelling in chaos across the district
        this.playBark('yell');
      } else {
        // Far-off volcanic / factory demolition boom
        this.playSfx('explosion_heavy', 0.22, 0.14, 2.2);
      }
    } catch {}
  }

  playExplosion(intensity = 1.0) {
    if (this.muted || !this.ctx) return;
    const v = Math.min(1.0, 0.65 * intensity);
    this.playSfx('explosion', v, 0.10);
    if (this.sfxBuffers.has('explosion_heavy')) {
      this.playSfx('explosion_heavy', Math.min(0.95, 0.58 * intensity), 0.12, 2.8);
    }
    if (intensity >= 1.15 && this.sfxBuffers.has('crash_impact')) {
      setTimeout(() => this.playSfx('crash_impact', 0.34, 0.12, 1.4), 90);
    }
    // Synthesized sub-bass chest-thump shockwave
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(98, now);
      osc.frequency.exponentialRampToValueAtTime(24, now + 0.42);
      g.gain.setValueAtTime(Math.min(0.45, 0.30 * intensity), now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.5);
    } catch {}
  }

  setOnTrain(onTrain) {
    if (!this.ctx || !this.trainGain || !this.volcanoGain) return;
    const now = this.ctx.currentTime;
    const m = this.muted ? 0 : 1;
    this.trainGain.gain.setTargetAtTime((onTrain ? 0.34 : 0.0) * m, now, 0.4);
    this.volcanoGain.gain.setTargetAtTime((onTrain ? 0.16 : 0.25) * m, now, 0.4);
  }

  playSfx(key, volume = 0.72, rateJitter = 0.06, maxDuration = null) {
    if (this.muted || !this.ctx) return;
    const buf = this.sfxBuffers.get(key);
    if (!buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = 1.0 + (Math.random() * 2 - 1) * rateJitter;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g).connect(this.ctx.destination);
    if (maxDuration && maxDuration < buf.duration) {
      const now = this.ctx.currentTime;
      g.gain.setValueAtTime(volume, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + maxDuration);
      src.start(now, 0, maxDuration);
    } else {
      src.start();
    }
  }

  playFootstep(sprinting, onTrain) {
    if (this.muted || !this.ctx) return;
    const key = (sprinting || onTrain) ? 'step_run' : 'step_walk';
    const buf = this.sfxBuffers.get(key);
    if (!buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = (sprinting ? 1.15 : 0.96) + (Math.random() - 0.5) * 0.1;
    const g = this.ctx.createGain();
    const vol = sprinting ? 0.24 : 0.16;
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    src.connect(g).connect(this.ctx.destination);
    const offset = Math.random() * Math.max(0.01, buf.duration - 0.35);
    src.start(now, offset, 0.24);
  }

  playBark(categoryOrFile = 'contact') {
    if (this.muted) return;
    const now = performance.now();
    if (this.voEl && !this.voEl.paused) return;
    if (now - this.lastBarkTime < 14500) return;

    let file = categoryOrFile;
    if (this.barkDecks[categoryOrFile]) {
      if (!this.barkBags[categoryOrFile] || this.barkBags[categoryOrFile].length === 0) {
        const deck = [...this.barkDecks[categoryOrFile]];
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        this.barkBags[categoryOrFile] = deck;
      }
      file = this.barkBags[categoryOrFile].pop();
      if (file === this.lastBarkFile && this.barkBags[categoryOrFile].length > 0) {
        this.barkBags[categoryOrFile].unshift(file);
        file = this.barkBags[categoryOrFile].pop();
      }
    }
    this.lastBarkFile = file;
    this.lastBarkTime = now;
    const b = new Audio(`./assets/audio/vo/${file}`);
    b.volume = 0.70;
    b.play().catch(() => {});
  }

  playRadioChime(isHostile = false) {
    if (this.muted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isHostile ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(isHostile ? 520 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(isHostile ? 360 : 1240, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {}
  }

  playVO(voFile, speaker, subtitleText, onSubtitle) {
    if (this.voEl) {
      this.voEl.pause();
      this.voEl = null;
    }
    if (this.voTimeout) clearTimeout(this.voTimeout);

    if (onSubtitle) onSubtitle(speaker, subtitleText, true);
    if (this.musicEl && !this.muted) this.musicEl.volume = 0.14;

    const finish = () => {
      if (this.musicEl && !this.muted) this.musicEl.volume = 0.28;
      if (onSubtitle) onSubtitle('', '', false);
    };

    if (!voFile) {
      // v8.0 Expanded story/radio dialogue beat with tactical radio squelch chime
      const hostile = /KRAG|IRONJAW|RAIDER|SNIPER|GUARD/i.test(speaker || '');
      this.playRadioChime(hostile);
      const durMs = Math.max(5200, Math.min(8200, 2600 + (subtitleText ? subtitleText.length * 36 : 3000)));
      this.voTimeout = setTimeout(finish, durMs);
      return;
    }

    const el = new Audio(`./assets/audio/vo/${voFile}`);
    el.volume = this.muted ? 0 : 0.96;
    this.voEl = el;
    el.addEventListener('ended', finish, { once: true });
    el.play().catch(() => {
      this.voTimeout = setTimeout(finish, 6500);
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.musicEl) this.musicEl.volume = this.muted ? 0 : 0.28;
    if (this.titleThemeEl) this.titleThemeEl.volume = this.muted ? 0 : 0.52;
    if (this.voEl) this.voEl.volume = this.muted ? 0 : 0.96;
    if (this.volcanoGain && this.ctx) {
      this.volcanoGain.gain.setTargetAtTime(this.muted ? 0 : 0.24, this.ctx.currentTime, 0.1);
    }
    if (this.trainGain && this.ctx && this.muted) {
      this.trainGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    }
    return this.muted;
  }
}
