import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';
const { JSDOM } = createRequire(import.meta.url)('jsdom');
const source = readFileSync(new URL('../js/main.mjs', import.meta.url), 'utf8').replace(/^import .*;$/gm, '');

function setup(started = false) {
  const dom = new JSDOM('<section id="cover"><canvas></canvas><h1>长卷</h1><button id="start"><span>重开</span></button><button id="continue">继续</button></section>');
  const context = vm.createContext({ window: { addEventListener() {} } });
  vm.runInContext(`${source}\nglobalThis.App = GameApp;`, context);
  const app = Object.create(context.App.prototype);
  app.screen = 'cover';
  app.state = { started, completed: {}, power: 900 };
  app.elCover = dom.window.document.querySelector('#cover');
  app.elBtnStart = dom.window.document.querySelector('#start');
  app.elBtnContinue = dom.window.document.querySelector('#continue');
  let saves = 0;
  const entries = [];
  app.saveState = () => saves++;
  app.enterPlay = (fresh) => { entries.push(fresh); app.screen = 'play'; };
  app.bindCoverEvents();
  return { app, entries, get saves() { return saves; }, dom };
}

test('无进度时点击封面即开局，连点只进入一次', () => {
  const t = setup();
  t.app.elCover.querySelector('canvas').click();
  t.app.elCover.querySelector('h1').click();
  assert.deepEqual(t.entries, [true]);
  assert.equal(t.saves, 1);
  assert.equal(t.app.state.power, 100);
  t.dom.window.close();
});

test('有进度但尚未通关也能点封面续玩，不清除存档', () => {
  const t = setup(true);
  const saved = t.app.state;
  t.app.updateCoverButtons();
  assert.equal(t.app.elBtnContinue.classList.contains('hidden'), false);
  t.app.elCover.querySelector('h1').click();
  assert.deepEqual(t.entries, [false]);
  assert.equal(t.app.state, saved);
  assert.equal(t.saves, 0);
  t.dom.window.close();
});

test('重开按钮子文字与继续按钮不被封面冒泡重复执行', () => {
  for (const fresh of [true, false]) {
    const t = setup(true);
    (fresh ? t.app.elBtnStart.querySelector('span') : t.app.elBtnContinue).click();
    assert.deepEqual(t.entries, [fresh]);
    assert.equal(t.saves, fresh ? 1 : 0);
    t.dom.window.close();
  }
});

test('音频不可用时实际入卷流程仍切换画面并初始化游戏', () => {
  for (const failingMethod of ['start', 'playSfx']) {
    const t = setup(true);
    const play = t.dom.window.document.createElement('main');
    t.app.elPlay = play;
    t.app.audio = { start() {}, playSfx() {} };
    t.app.audio[failingMethod] = () => { throw new Error('Audio unavailable'); };
    let resized = false;
    let synced = false;
    t.app.renderer = { resize() { resized = true; } };
    t.app.syncHud = () => { synced = true; };
    t.app.pushNextLyric = () => {};
    delete t.app.enterPlay;
    t.app.elCover.querySelector('h1').click();
    assert.equal(t.app.screen, 'play');
    assert.equal(play.classList.contains('active'), true);
    assert.equal(resized, true);
    assert.equal(synced, true);
    assert.equal(t.app.state.power, 900);
    t.dom.window.close();
  }
});
