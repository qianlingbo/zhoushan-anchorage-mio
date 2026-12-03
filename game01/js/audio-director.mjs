/**
 * 动态声景与三段式民谣摇滚编曲引擎（Web Audio API）
 * 乐章：0=矛盾 / 1=一天 / 2=放手 / 3=终章完整合流
 */

const NOTE_FREQ = {
  A2: 110.0, Bb2: 116.54, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0,
  A3: 220.0, Bb3: 233.08, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0,
  A4: 440.0, Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
};

// 核心和弦进行：Dm - Bb - F - C - Dm - C - Bb - A7 (朴树式沧桑民谣摇滚情感走向)
const CHORDS = [
  { root: 'D3', notes: ['D3', 'A3', 'D4', 'F4'] },
  { root: 'Bb2', notes: ['Bb2', 'F3', 'Bb3', 'D4'] },
  { root: 'F3', notes: ['F3', 'C4', 'F4', 'A4'] },
  { root: 'C3', notes: ['C3', 'G3', 'C4', 'E4'] },
  { root: 'D3', notes: ['D3', 'A3', 'D4', 'F4'] },
  { root: 'C3', notes: ['C3', 'G3', 'C4', 'E4'] },
  { root: 'Bb2', notes: ['Bb2', 'F3', 'Bb3', 'D4'] },
  { root: 'A2', notes: ['A2', 'E3', 'A3', 'E4'] }
];

// 三段旋律主题（每小节 8 个八分音符，null 为休止或延音）
const MELODY_CONFLICT = [
  ['A4', null, 'G4', 'F4', 'E4', null, 'D4', null],
  ['F4', null, 'G4', 'A4', 'F4', null, null, null],
  ['C5', null, 'A4', 'G4', 'A4', null, 'F4', null],
  ['G4', null, 'E4', 'D4', 'E4', null, null, null],
  ['A4', null, 'C5', 'D5', 'C5', 'A4', 'G4', null],
  ['G4', null, 'A4', 'G4', 'E4', null, null, null],
  ['F4', null, 'D4', 'F4', 'G4', null, 'F4', null],
  ['E4', null, 'D4', null, 'A3', null, null, null]
];

const MELODY_ONEDAY = [
  ['D5', null, null, 'C5', 'A4', null, null, null],
  ['Bb4', null, null, 'A4', 'F4', null, null, null],
  ['A4', null, null, 'G4', 'F4', null, 'C4', null],
  ['E4', null, null, null, 'G4', null, null, null],
  ['F5', null, null, 'D5', 'C5', null, 'A4', null],
  ['G4', null, null, 'A4', 'E4', null, null, null],
  ['D4', null, 'F4', null, 'G4', null, null, null],
  ['E4', null, null, null, null, null, null, null]
];

const MELODY_LETGO = [
  ['D5', null, 'E5', 'F5', 'E5', 'D5', 'C5', 'A4'],
  ['D5', null, 'C5', 'Bb4', 'A4', null, 'F4', null],
  ['C5', null, 'D5', 'F5', 'E5', null, 'C5', null],
  ['G5', null, 'E5', 'D5', 'C5', null, null, null],
  ['A5', null, 'F5', 'E5', 'D5', null, 'C5', 'A4'],
  ['G4', 'A4', 'C5', null, 'E5', null, 'D5', null],
  ['D5', null, 'C5', 'Bb4', 'A4', 'G4', 'F4', null],
  ['E4', null, 'G4', 'A4', 'D5', null, null, null]
];

export class AudioDirector {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.reverbNode = null;
    this.noiseBuffer = null;

    this.musicVolume = 0.65;
    this.sfxVolume = 0.75;
    this.muted = false;
    this.movement = 0; // 0: 矛盾, 1: 一天, 2: 放手, 3: 完整合流
    this.inStage = false;

    this.timer = null;
    this.step = 0; // 八分音符步进
    this.bar = 0;
    this.finaleCycle = 0;
    this.running = false;
    this.unavailable = false;
  }

  ensureContext() {
    if (this.unavailable) return false;
    try {
      if (this.ctx) {
        if (this.ctx.state === 'closed') {
          this.disableAudio();
          return false;
        }
        if (this.ctx.state === 'suspended') {
          Promise.resolve(this.ctx.resume()).catch(() => this.disableAudio());
        }
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        this.disableAudio();
        return false;
      }
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.reverbNode = this.createReverb(2.2, 2.4);
      const reverbMix = this.ctx.createGain();
      reverbMix.gain.value = 0.34;

      this.musicGain.connect(this.masterGain);
      this.musicGain.connect(this.reverbNode);
      this.reverbNode.connect(reverbMix);
      reverbMix.connect(this.masterGain);

      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer();
      this.applyVolumes();
      return !this.unavailable;
    } catch {
      this.disableAudio();
      return false;
    }
  }

  disableAudio() {
    // 音频是可选增强：设备失败后本页保持静音，不能阻断入口或反复创建上下文。
    this.unavailable = true;
    this.stop();
    const ctx = this.ctx;
    this.ctx = null;
    this.masterGain = this.musicGain = this.sfxGain = this.reverbNode = this.noiseBuffer = null;
    try {
      if (ctx && ctx.state !== 'closed') Promise.resolve(ctx.close()).catch(() => {});
    } catch {
      // 设备关闭失败也不影响游戏。
    }
  }

  createReverb(duration, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    const conv = this.ctx.createConvolver();
    conv.buffer = impulse;
    return conv;
  }

  createNoiseBuffer() {
    const rate = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, rate * 1.5, rate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  applyVolumes() {
    if (!this.ctx) return;
    try {
    const now = this.ctx.currentTime;
    const duck = this.inStage ? 0.76 : 1.0;
    const mVol = this.muted ? 0 : this.musicVolume * 0.42 * duck;
    const sVol = this.muted ? 0 : this.sfxVolume * 0.55;
    this.musicGain.gain.setTargetAtTime(mVol, now, 0.12);
    this.sfxGain.gain.setTargetAtTime(sVol, now, 0.04);
    } catch {
      this.disableAudio();
    }
  }

  setMusicVolume(v) {
    this.musicVolume = Math.max(0, Math.min(1, v));
    this.applyVolumes();
  }

  setSfxVolume(v) {
    this.sfxVolume = Math.max(0, Math.min(1, v));
    this.applyVolumes();
  }

  setStageMode(active) {
    this.inStage = active;
    this.applyVolumes();
  }

  setMovement(m) {
    if (this.movement !== m) {
      this.movement = m;
      if (m === 3) {
        this.finaleCycle = 0;
        this.bar = 0;
        this.step = 0;
      }
    }
  }

  start() {
    if (!this.ensureContext()) return;
    if (this.running) return;
    this.running = true;
    this.scheduleNext();
  }

  stop() {
    this.running = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  getActiveStyle() {
    if (this.movement === 3) {
      // 完整合流模式：依次演奏 矛盾(8小节) -> 一天(8小节) -> 放手(8小节) 循环
      return Math.floor(this.finaleCycle / 8) % 3;
    }
    return this.movement;
  }

  scheduleNext() {
    if (!this.running || !this.ctx) return;
    try {
    const style = this.getActiveStyle();
    const eighthMs = style === 1 ? 410 : style === 2 ? 315 : 340;

    if (!this.muted && this.musicVolume > 0.01 && this.ctx.state === 'running') {
      this.playBeat(style, this.bar % CHORDS.length, this.step % 8);
    }

    this.step++;
    if (this.step % 8 === 0) {
      this.bar++;
      if (this.movement === 3) this.finaleCycle++;
    }

    this.timer = setTimeout(() => this.scheduleNext(), eighthMs);
    } catch {
      this.disableAudio();
    }
  }

  playBeat(style, chordIdx, sub) {
    const now = this.ctx.currentTime + 0.02;
    const chord = CHORDS[chordIdx];

    // 1. 木吉他分解和弦（贯穿始终，三段织体不同）
    const arpPattern = style === 1 ? [0, -1, 1, -1, 2, -1, 3, -1] : [0, 1, 2, 3, 2, 1, 3, 2];
    const arpIdx = arpPattern[sub];
    if (arpIdx >= 0) {
      const note = chord.notes[arpIdx];
      this.playGuitarPluck(NOTE_FREQ[note], now, style === 1 ? 1.4 : 0.9, style === 2 ? 0.24 : 0.19);
    }

    // 2. 暖低音贝斯 / 大提琴托底
    if (sub === 0 || (style === 2 && sub === 4)) {
      this.playWarmBass(NOTE_FREQ[chord.root] * 0.5, now, style === 1 ? 2.4 : 1.35, style === 2 ? 0.34 : 0.24);
    }

    // 3. 乐章二（一天）：苍凉长音 Pad 铺底
    if (style === 1 && sub === 0) {
      this.playPadChord(chord.notes.map((n) => NOTE_FREQ[n]), now, 3.0, 0.08);
    }

    // 4. 民谣摇滚鼓组（矛盾：轻推进；一天：极慢心跳底鼓；放手：全编爆发）
    if (style === 0) {
      if (sub === 0 || sub === 5) this.playKick(now, 0.2);
      if (sub === 2 || sub === 6) this.playShaker(now, 0.045);
    } else if (style === 1) {
      if (sub === 0) this.playKick(now, 0.16);
    } else if (style === 2) {
      if (sub === 0 || sub === 3 || sub === 4) this.playKick(now, 0.28);
      if (sub === 2 || sub === 6) this.playSnare(now, 0.14);
      this.playShaker(now, sub % 2 === 0 ? 0.055 : 0.03);
      // 放手乐章扫弦加厚
      if (sub === 0 || sub === 4) {
        chord.notes.forEach((n, i) => {
          this.playGuitarPluck(NOTE_FREQ[n] * 2, now + i * 0.018, 0.75, 0.085);
        });
      }
    }

    // 5. 主旋律（笛声/古琴/摇滚吉他吟唱）
    const melodyBank = style === 0 ? MELODY_CONFLICT : style === 1 ? MELODY_ONEDAY : MELODY_LETGO;
    const melNote = melodyBank[chordIdx][sub];
    if (melNote && NOTE_FREQ[melNote]) {
      const dur = style === 1 ? 1.55 : style === 2 ? 0.88 : 0.75;
      const gain = style === 2 ? 0.21 : style === 1 ? 0.17 : 0.15;
      this.playLead(NOTE_FREQ[melNote], now, dur, gain, style);
    }
  }

  playGuitarPluck(freq, time, dur, gainVal) {
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + dur * 0.8);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.16;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gainVal, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.05);
    osc2.stop(time + dur + 0.05);
  }

  playWarmBass(freq, time, dur, gainVal) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.value = 240;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gainVal, time + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  }

  playPadChord(freqs, time, dur, gainVal) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 780;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gainVal, time + 0.8);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    filter.connect(g);
    g.connect(this.musicGain);

    freqs.slice(0, 3).forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    });
  }

  playLead(freq, time, dur, gainVal, style) {
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = style === 2 ? 'sawtooth' : style === 1 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    vib.frequency.value = style === 2 ? 5.2 : 4.2;
    vibGain.gain.value = freq * 0.007;
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(style === 2 ? 1950 : 1450, time);
    filter.frequency.exponentialRampToValueAtTime(750, time + dur);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gainVal, time + (style === 1 ? 0.09 : 0.035));
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);

    osc.start(time);
    vib.start(time);
    osc.stop(time + dur + 0.05);
    vib.stop(time + dur + 0.05);
  }

  playKick(time, gainVal) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  playSnare(time, gainVal) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1650;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.15);
  }

  playShaker(time, gainVal) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6200;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.06);
  }

  /* ==================== 剧情与交互音效 ==================== */
  playSfx(type, pitchStep = 0) {
    if (!this.ensureContext() || this.muted || this.sfxVolume <= 0.01) return;
    try {
    const now = this.ctx.currentTime;

    switch (type) {
      case 'loot': {
        // 五声音阶递增清脆拾宝音效（连吃一串仙桃/灵韵越响越高越上头！）
        const pent = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1567.98];
        const f = pent[Math.min(pent.length - 1, Math.max(0, pitchStep))];
        this.chime(now, [f, f * 1.5], 0.34, 0.22);
        break;
      }
      case 'crit': {
        // 暴击重击：低频闷响 + 清脆金铁震鸣
        this.toneSweep(now, 210, 42, 0.24, 'sawtooth', 0.48);
        this.noiseBurst(now, 0.14, 1800, 0.38);
        this.chime(now + 0.02, [880, 1174.66], 0.38, 0.22);
        break;
      }
      case 'chest': {
        // 砸开鎏金秘宝匣：咔嚓破匣 + 满屏金珠叮当
        this.noiseBurst(now, 0.18, 1200, 0.42);
        this.toneSweep(now, 260, 88, 0.2, 'triangle', 0.35);
        this.chime(now + 0.05, [587.33, 783.99, 880, 1174.66, 1567.98], 0.55, 0.2);
        break;
      }
      case 'fanfare': {
        // 短剧反转 / 爆出稀世法宝 / 境界突破 宏大金钟五声和弦！
        this.toneSweep(now, 146.83, 73.42, 0.85, 'triangle', 0.38);
        this.chime(now, [293.66, 440, 587.33, 783.99, 1174.66], 1.25, 0.24);
        break;
      }
      case 'stone_crack': {
        this.noiseBurst(now, 0.16, 900, 0.36);
        this.toneSweep(now, 160, 52, 0.22, 'sawtooth', 0.28);
        break;
      }
      case 'stone_explode': {
        this.noiseBurst(now, 0.7, 500, 0.65);
        this.toneSweep(now, 140, 28, 0.75, 'triangle', 0.55);
        this.chime(now + 0.12, [440, 587.33, 880], 0.8, 0.22);
        break;
      }
      case 'knock': {
        // 菩提祖师清脆三敲木尺声
        this.toneSweep(now, 680, 240, 0.09, 'triangle', 0.42);
        this.noiseBurst(now, 0.03, 2400, 0.25);
        break;
      }
      case 'water': {
        this.noiseBurst(now, 0.45, 1200, 0.34, 'bandpass');
        this.toneSweep(now, 320, 180, 0.25, 'sine', 0.15);
        break;
      }
      case 'cudgel': {
        this.toneSweep(now, 240, 70, 0.35, 'sawtooth', 0.35);
        this.chime(now, [330, 660], 0.45, 0.18);
        break;
      }
      case 'cloud': {
        this.noiseBurst(now, 0.55, 1400, 0.26, 'bandpass');
        this.chime(now, [523.25, 659.25, 783.99], 0.75, 0.16);
        break;
      }
      case 'fire': {
        this.noiseBurst(now, 0.42, 720, 0.45);
        this.toneSweep(now, 190, 95, 0.3, 'sawtooth', 0.24);
        break;
      }
      case 'palm': {
        this.toneSweep(now, 92, 26, 0.9, 'sine', 0.62);
        this.noiseBurst(now, 0.6, 320, 0.48);
        break;
      }
      case 'headband': {
        this.toneSweep(now, 920, 880, 0.38, 'sine', 0.24);
        this.toneSweep(now, 926, 875, 0.38, 'triangle', 0.16);
        break;
      }
      case 'clue': {
        this.chime(now, [587.33, 880, 1174.66], 0.9, 0.2);
        break;
      }
      case 'scab': {
        this.toneSweep(now, 220, 146.83, 0.45, 'triangle', 0.28);
        this.chime(now + 0.08, [293.66, 349.23], 0.7, 0.16);
        break;
      }
      case 'flip': {
        this.toneSweep(now, 260, 560, 0.18, 'triangle', 0.2);
        this.noiseBurst(now, 0.15, 2200, 0.14, 'bandpass');
        break;
      }
      case 'ui':
      default: {
        this.chime(now, [523.25], 0.22, 0.12);
        break;
      }
    }
    } catch {
      this.disableAudio();
    }
  }

  toneSweep(time, f1, f2, dur, type, gainVal) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), time + dur);
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  noiseBurst(time, dur, freq, gainVal, filterType = 'lowpass') {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(time);
    src.stop(time + dur + 0.04);
  }

  chime(time, freqs, dur, gainVal) {
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, time + idx * 0.06);
      g.gain.setValueAtTime(0.0001, time + idx * 0.06);
      g.gain.linearRampToValueAtTime(gainVal, time + idx * 0.06 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, time + idx * 0.06 + dur);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(time + idx * 0.06);
      osc.stop(time + idx * 0.06 + dur + 0.04);
    });
  }
}
