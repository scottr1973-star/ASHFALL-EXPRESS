// Ashfall Express — Cinema Audio Director v2.0 (Voiceovers, NPC Combat Barks, Score & Combat SFX)

export class AudioDirector {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.sfxBuffers = new Map();
    this.musicEl = null;
    this.voEl = null;
    this.volcanoSource = null;
    this.volcanoGain = null;
    this.trainSource = null;
    this.trainGain = null;
    this.voTimeout = null;
    this.lastBarkTime = 0;
    this.unlocked = false;
  }

  async unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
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
    this.musicEl.volume = this.muted ? 0 : 0.30;
    this.musicEl.play().catch(() => {});

    const sfxList = [
      ['rifle', './assets/audio/sfx/sfx_rifle.wav'],
      ['shotgun', './assets/audio/sfx/sfx_shotgun.wav'],
      ['pistol', './assets/audio/sfx/sfx_pistol.wav'],
      ['reload', './assets/audio/sfx/sfx_reload.wav'],
      ['hit', './assets/audio/sfx/sfx_hit.wav'],
      ['volcano', './assets/audio/sfx/sfx_volcano_loop.wav'],
      ['train', './assets/audio/sfx/sfx_train_loop.wav'],
    ];
    await Promise.all(sfxList.map(async ([key, url]) => {
      try {
        const res = await fetch(url);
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
      this.volcanoGain.gain.value = this.muted ? 0 : 0.25;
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
  }

  setOnTrain(onTrain) {
    if (!this.ctx || !this.trainGain || !this.volcanoGain) return;
    const now = this.ctx.currentTime;
    const m = this.muted ? 0 : 1;
    this.trainGain.gain.setTargetAtTime((onTrain ? 0.34 : 0.0) * m, now, 0.4);
    this.volcanoGain.gain.setTargetAtTime((onTrain ? 0.16 : 0.26) * m, now, 0.4);
  }

  playSfx(key, volume = 0.7, rateJitter = 0.06) {
    if (this.muted || !this.ctx) return;
    const buf = this.sfxBuffers.get(key);
    if (!buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = 1.0 + (Math.random() * 2 - 1) * rateJitter;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g).connect(this.ctx.destination);
    src.start();
  }

  playBark(file) {
    if (this.muted) return;
    const now = performance.now();
    // Don't interrupt main story VO or spam barks
    if (this.voEl && !this.voEl.paused) return;
    if (now - this.lastBarkTime < 7500) return;
    this.lastBarkTime = now;
    const b = new Audio(`./assets/audio/vo/${file}`);
    b.volume = 0.72;
    b.play().catch(() => {});
  }

  playVO(voFile, speaker, subtitleText, onSubtitle) {
    if (this.voEl) {
      this.voEl.pause();
      this.voEl = null;
    }
    if (this.voTimeout) clearTimeout(this.voTimeout);

    if (onSubtitle) onSubtitle(speaker, subtitleText, true);
    if (this.musicEl && !this.muted) this.musicEl.volume = 0.13;

    const el = new Audio(`./assets/audio/vo/${voFile}`);
    el.volume = this.muted ? 0 : 0.96;
    this.voEl = el;

    const finish = () => {
      if (this.musicEl && !this.muted) this.musicEl.volume = 0.30;
      if (onSubtitle) onSubtitle('', '', false);
    };
    el.addEventListener('ended', finish, { once: true });
    el.play().catch(() => {
      this.voTimeout = setTimeout(finish, 6500);
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.musicEl) this.musicEl.volume = this.muted ? 0 : 0.30;
    if (this.voEl) this.voEl.volume = this.muted ? 0 : 0.96;
    if (this.volcanoGain && this.ctx) {
      this.volcanoGain.gain.setTargetAtTime(this.muted ? 0 : 0.25, this.ctx.currentTime, 0.1);
    }
    if (this.trainGain && this.ctx && this.muted) {
      this.trainGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    }
    return this.muted;
  }
}
