import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/audio-director.mjs', import.meta.url), 'utf8').replace('export class AudioDirector', 'class AudioDirector');

function setup(failure = null) {
  let constructions = 0;
  let closes = 0;
  let rejectResume;
  const timers = new Map();
  const param = () => ({ value: 0, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const node = () => ({ connect() {}, start() {}, stop() {}, gain: param(), frequency: param() });
  class Context {
    constructor() {
      constructions++;
      if (failure === 'constructor') throw Error('unavailable');
      this.state = failure === 'resume' ? 'suspended' : 'running';
      this.currentTime = 0;
      this.sampleRate = 8;
      this.destination = {};
    }
    createGain() { if (failure === 'gain') throw Error('gain failed'); return node(); }
    createBuffer(channels, length) { return { getChannelData: () => new Float32Array(Math.floor(length)) }; }
    createConvolver() { return node(); }
    createOscillator() { if (failure === 'oscillator') throw Error('oscillator failed'); return node(); }
    createBiquadFilter() { return node(); }
    createBufferSource() { return node(); }
    resume() { return new Promise((_, reject) => { rejectResume = reject; }); }
    close() { closes++; return failure === 'close' ? Promise.reject(Error('close failed')) : Promise.resolve(); }
  }
  const context = vm.createContext({ window: failure === 'unsupported' ? {} : { AudioContext: Context },
    setTimeout: (fn) => { const id = timers.size + 1; timers.set(id, fn); return id; }, clearTimeout: id => timers.delete(id) });
  vm.runInContext(`${source}\nglobalThis.Director = AudioDirector;`, context);
  return { audio: new context.Director(), timers, get constructions() { return constructions; }, get closes() { return closes; }, rejectResume: () => rejectResume(Error('resume denied')) };
}

function assertSilent(t) {
  assert.equal(t.audio.running, false);
  assert.equal(t.audio.ctx, null);
  assert.equal(t.audio.musicGain, null);
  assert.equal(t.audio.sfxGain, null);
  assert.equal(t.audio.timer, null);
  assert.equal(t.timers.size, 0);
}

test('无 Web Audio 或构造失败时静音，不重复初始化', () => {
  for (const failure of ['unsupported', 'constructor', 'gain']) {
    const t = setup(failure);
    for (let i = 0; i < 3; i++) {
      assert.doesNotThrow(() => t.audio.start());
      assert.doesNotThrow(() => t.audio.playSfx('stone_crack'));
    }
    assertSilent(t);
    assert.equal(t.constructions, failure === 'unsupported' ? 0 : 1);
    assert.equal(t.closes, failure === 'gain' ? 1 : 0);
  }
});

test('首拍或后续调度失败不会抛出或保留运行计时器', () => {
  const first = setup('oscillator');
  assert.doesNotThrow(() => first.audio.start());
  assertSilent(first);
  const later = setup();
  later.audio.start();
  const context = later.audio.ctx;
  context.createOscillator = () => { throw Error('device disconnected'); };
  assert.doesNotThrow(() => [...later.timers.values()][0]());
  assertSilent(later);
  later.audio.start();
  assert.equal(later.constructions, 1);
});

test('音效与音量更新失败均能安全降级', () => {
  const sfx = setup('oscillator');
  assert.doesNotThrow(() => sfx.audio.playSfx('ui'));
  assertSilent(sfx);
  const volume = setup();
  volume.audio.start();
  volume.audio.musicGain.gain.setTargetAtTime = () => { throw Error('gain unavailable'); };
  assert.doesNotThrow(() => volume.audio.setMusicVolume(0.5));
  assertSilent(volume);
});

test('异步恢复被拒绝时清理上下文且不无限重试', async () => {
  const t = setup('resume');
  t.audio.start();
  t.audio.playSfx('ui');
  t.rejectResume();
  await new Promise(resolve => setImmediate(resolve));
  assertSilent(t);
  t.audio.start();
  assert.equal(t.constructions, 1);
  assert.equal(t.closes, 1);
});

test('已关闭设备与关闭失败都不向调用者抛错', async () => {
  const closed = setup();
  closed.audio.start();
  closed.audio.ctx.state = 'closed';
  assert.doesNotThrow(() => closed.audio.playSfx('ui'));
  assertSilent(closed);
  const failedClose = setup('close');
  failedClose.audio.start();
  failedClose.audio.ctx.createOscillator = () => { throw Error('device lost'); };
  assert.doesNotThrow(() => failedClose.audio.playSfx('ui'));
  await new Promise(resolve => setImmediate(resolve));
  assertSilent(failedClose);
});

test('正常配乐、停止重启和全部交互音效保持可用', () => {
  const t = setup();
  t.audio.start();
  t.audio.start();
  assert.equal(t.timers.size, 1);
  for (const movement of [0, 1, 2, 3]) {
    t.audio.setMovement(movement);
    for (let step = 0; step < 8; step++) t.audio.playBeat(t.audio.getActiveStyle(), 0, step);
  }
  for (const effect of ['loot', 'crit', 'chest', 'fanfare', 'stone_crack', 'stone_explode', 'knock', 'water', 'cudgel', 'cloud', 'fire', 'palm', 'headband', 'clue', 'scab', 'flip', 'ui']) t.audio.playSfx(effect);
  t.audio.setSfxVolume(0.5);
  t.audio.setStageMode(true);
  t.audio.stop();
  assert.equal(t.timers.size, 0);
  t.audio.start();
  assert.equal(t.audio.running, true);
  assert.equal(t.constructions, 1);
  t.audio.stop();
});
