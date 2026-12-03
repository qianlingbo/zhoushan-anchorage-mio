import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { getWukongAppearance } from '../js/art-assets.mjs';

const source = readFileSync(new URL('../js/main.mjs', import.meta.url), 'utf8')
  .replace(/^import .*;$/gm, '');

function createApp(hasRod = false) {
  const context = vm.createContext({
    getWukongAppearance,
    window: { addEventListener() {} },
    localStorage: { getItem: () => null }
  });
  vm.runInContext(`${source}\nglobalThis.App = GameApp;`, context);
  const app = Object.create(context.App.prototype);
  app.state = app.loadState();
  app.state.completed = hasRod ? { dragon_palace: true } : {};
  app.state.worldChests = [];
  app.state.worldMobs = [];
  app.screen = 'play';
  app.stage = { active: false };
  app.zoomAnim = null;
  app.hitstopTimer = 0;
  app.hasOpenModal = () => false;
  app.getNearestRealm = () => null;
  const sounds = [];
  app.audio = { playSfx: sound => sounds.push(sound) };
  app.renderer = { height: 720, triggerShake() {}, getGroundY: () => 0, uToWorldX: () => 0, addWorldBurst() {} };
  return { app, sounds };
}

test('晚按攻击在收招窗口衔接一次，不堆叠额外攻击', () => {
  const { app, sounds } = createApp();
  app.triggerStrike();
  app.state.player.strikeTimer = 0.25;
  app.triggerStrike();
  app.triggerStrike();
  assert.equal(sounds.length, 1);
  app.state.player.strikeTimer = 0.11;
  app.updateStrikeBuffer(0.1);
  assert.equal(sounds.length, 2);
  assert.equal(app.state.player.strikeCombo, 1);
  app.state.player.strikeTimer = 0;
  app.updateStrikeBuffer(0.01);
  assert.equal(sounds.length, 2);
});

test('过早的按键缓存到期，不会晚一拍自行攻击', () => {
  const { app, sounds } = createApp();
  app.triggerStrike();
  app.triggerStrike();
  app.updateStrikeBuffer(0.23);
  app.state.player.strikeTimer = 0;
  app.updateStrikeBuffer(0.01);
  assert.equal(sounds.length, 1);
});

test('进剧场、推镜或抽屉时丢弃缓存，不触发漫游攻击', () => {
  for (const block of [app => { app.stage.active = true; }, app => { app.zoomAnim = {}; }, app => { app.hasOpenModal = () => true; }]) {
    const { app, sounds } = createApp();
    app.triggerStrike();
    app.state.player.strikeTimer = 0.2;
    app.triggerStrike();
    block(app);
    app.state.player.strikeTimer = 0;
    app.updateStrikeBuffer(0.01);
    app.triggerStrike();
    assert.equal(sounds.length, 1);
    assert.equal(app.strikeBufferTimer, 0);
  }
});

test('短暂停顿期间缓存保留，但不在顿帧中出手', () => {
  const { app, sounds } = createApp();
  app.triggerStrike();
  app.state.player.strikeTimer = 0.2;
  app.triggerStrike();
  app.state.player.strikeTimer = 0.1;
  app.hitstopTimer = 0.04;
  app.updateStrikeBuffer(0.03);
  assert.equal(sounds.length, 1);
  app.hitstopTimer = 0;
  app.updateStrikeBuffer(0.02);
  assert.equal(sounds.length, 2);
});

test('顿帧中直接按键也仅缓存，不能绕过停顿提前出手', () => {
  const { app, sounds } = createApp();
  app.state.player.strikeTimer = 0.1;
  app.hitstopTimer = 0.04;
  app.triggerStrike();
  assert.equal(sounds.length, 0);
  assert.equal(app.strikeBufferTimer, 0.22);
  app.hitstopTimer = 0;
  app.updateStrikeBuffer(0.02);
  assert.equal(sounds.length, 1);
});

test('缓存连击不绕过龙宫装备解锁', () => {
  for (const hasRod of [false, true]) {
    const { app, sounds } = createApp(hasRod);
    app.triggerStrike();
    app.state.player.strikeTimer = 0.2;
    app.triggerStrike();
    app.state.player.strikeTimer = 0.1;
    app.updateStrikeBuffer(0.05);
    assert.deepEqual(sounds, Array(2).fill(hasRod ? 'cudgel' : 'flip'));
    assert.equal(app.state.windWaves.length, 0);
  }
});
