import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { REALMS } from '../js/story-data.mjs';
import { hasStageChoice, getStageEntry, getStageOutcome, briefStageText } from '../js/stage-action-flow.mjs';
import { createFateEmotion, triggerDefiance } from '../js/fate-emotion.mjs';
import { bindScreenAccess } from '../js/screen-access.mjs';
const { JSDOM } = createRequire(import.meta.url)('jsdom');

function createDirector(environment = {}) {
  const timers = new Map();
  const frames = [];
  let timerId = 0;
  const source = readFileSync(new URL('../js/stage-director.mjs', import.meta.url), 'utf8').replace(/^import .*;$/gm, '').replace(/^export /gm, '');
  const context = vm.createContext({
    hasStageChoice, getStageEntry, getStageOutcome, briefStageText,
    createFateEmotion, triggerDefiance,
    ...environment,
    requestAnimationFrame(callback) { frames.push(callback); },
    setTimeout(callback) { const id = ++timerId; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); }
  });
  vm.runInContext(`${source}\nglobalThis.Director = StageDirector;`, context);
  const stage = Object.create(context.Director.prototype);
  stage.active = true;
  stage.realm = { stage: { beats: [], sceneType: 'stone_birth' } };
  stage.audio = { playSfx() {}, setStageMode() {} };
  return { stage, timers, frames, Director: context.Director };
}

function setupPlayableStage() {
  const dom = new JSDOM(readFileSync(new URL('../index.html', import.meta.url), 'utf8'));
  dom.window.HTMLCanvasElement.prototype.getContext = () => ({});
  const runtime = createDirector({ window: dom.window, document: dom.window.document });
  const completions = [];
  const audio = { playSfx() {}, setStageMode() {} };
  const director = new runtime.Director(audio, {}, { onStageClosed: (_realm, completed) => completions.push(completed), onDiscoverClue() {} });
  return { ...runtime, stage: director, completions, dom };
}

test('十四境入口直接落在可操作动作，前置真实选择不会被越过', () => {
  for (const realm of REALMS) {
    const index = getStageEntry(realm.stage.beats);
    assert.equal(realm.stage.beats[index].requireAction, true, realm.id);
  }
  assert.equal(getStageEntry([{ text: '开场' }, { choices: [{}] }, { requireAction: true }]), 1);
});

test('动作完成跳过连续旁白但保留线索和每个命运选择', () => {
  for (const realm of REALMS) {
    const entry = getStageEntry(realm.stage.beats);
    const result = getStageOutcome(realm.stage.beats, entry);
    const firstChoice = realm.stage.beats.findIndex((beat, i) => i > entry && hasStageChoice(beat));
    assert.equal(result.index, firstChoice, realm.id);
    assert.ok(result.reveals.every((index) => realm.stage.beats[index].revealClue));
  }
  assert.equal(briefStageText('一棒破开。后面有很长的解释。'), '一棒破开。');
});

test('结果揭示自动收卷或停在选择，不替玩家决定', () => {
  const { stage } = createDirector();
  const discovered = [];
  stage.callbacks = { onDiscoverClue: (clue) => discovered.push(clue) };
  stage.realm.stage = { clueId: 'thread', beats: [{ requireAction: true }, { revealClue: true }, { choices: [{ title: '自由' }] }] };
  stage.beatIndex = 0; stage.choicePicked = false;
  let rendered = false, closed = false;
  stage.renderBeat = () => { rendered = true; };
  stage.close = () => { closed = true; };
  stage.revealOutcome();
  assert.equal(stage.beatIndex, 2);
  assert.equal(stage.choicePicked, false);
  assert.equal(rendered, true);
  assert.equal(closed, false);
  assert.deepEqual(discovered, ['thread']);
  stage.realm.stage.beats = [{ requireAction: true }, { text: '完成' }];
  stage.beatIndex = 0; stage.revealOutcome();
  assert.equal(closed, true);
});

test('未完成动作或未作选择时，空格不能越过结果', () => {
  const { stage } = createDirector();
  let revealed = 0;
  stage.revealOutcome = () => revealed++;
  stage.beatIndex = 0; stage.actionDone = false;
  stage.realm.stage.beats = [{ requireAction: true }];
  stage.advance();
  stage.realm.stage.beats = [{ dynamicFinalChoices: true }];
  stage.advance();
  assert.equal(revealed, 0);
});

test('取消或换境后旧自动推进回调失效，旧关闭回调不盖住新场景', () => {
  const { stage, timers } = createDirector();
  let calls = 0;
  stage.scheduleAutoFlow(() => calls++, 1000);
  const old = [...timers.values()][0];
  stage.cancelAutoFlow(); old();
  assert.equal(calls, 0);
  stage.scheduleAutoFlow(() => calls++, 1000);
  const changed = [...timers.values()][0];
  stage.realm = { stage: {} }; changed();
  assert.equal(calls, 0);

  const classes = { add() { calls++; }, remove() {} };
  stage.canvas = { classList: classes }; stage.overlay = { classList: classes };
  stage.callbacks = { onStageClosed() { calls++; } };
  stage.close(false);
  const closing = [...timers.values()][0];
  stage.cancelAutoFlow(); stage.active = true; closing();
  assert.equal(calls, 0);
});

test('选择只应用一次，只有玩家明确选择后才自动进入其结局', () => {
  const { stage, timers } = createDirector();
  const applied = [];
  stage.callbacks = { onApplyChoice: (...values) => applied.push(values), onToast() {} };
  stage.elText = {};
  stage.elChoices = stage.elNext = { classList: { add() {} } };
  stage.choicePicked = false;
  let result;
  stage.close = (completed) => { result = { completed, ending: stage.pendingEnding }; };
  const choice = { wild: 1, fate: 0, triggerEnding: 'free', reply: '这一棒由我决定。' };
  stage.pickChoice({ lockedHint: true });
  assert.equal(timers.size, 0);
  stage.pickChoice(choice); stage.pickChoice(choice);
  assert.equal(applied.length, 1);
  assert.equal(result, undefined);
  [...timers.values()][0]();
  assert.deepEqual(result, { completed: true, ending: 'free' });
});

test('开场焦点隔离后回到行动按钮，空格不再原生点击返回', async () => {
  const { stage, frames, dom, completions } = setupPlayableStage();
  bindScreenAccess(dom.window.document);
  stage.open(REALMS[0], { clues: [] });
  await Promise.resolve();
  // Screen access 的通用首焦点是退出键；剧场下一帧必须覆盖它。
  frames.splice(0).forEach((frame) => frame());
  assert.equal(dom.window.document.activeElement.id, 'stage-action-btn');
  assert.equal(stage.overlay.classList.contains('action-led'), true);
  const space = new dom.window.KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
  stage.elActionBtn.dispatchEvent(space);
  assert.equal(space.defaultPrevented, false, '交给按钮原生空格点击，避免一次按键双重推进');
  stage.elActionBtn.click();
  assert.equal(stage.active, true);
  assert.equal(stage.actionCount > 0, true);
  assert.equal(completions.length, 0);
  dom.window.close();
});

test('退出只记为中止；真实动作完成才安排自动收卷', () => {
  const aborted = setupPlayableStage();
  aborted.stage.open(REALMS[0], { clues: [] });
  aborted.stage.elExit.click();
  [...aborted.timers.values()][0]();
  assert.deepEqual(aborted.completions, [false]);
  aborted.dom.window.close();

  const played = setupPlayableStage();
  played.stage.open(REALMS[0], { clues: [] });
  played.stage.ringPhase = 0.65;
  for (let i = 0; i < 10 && !played.stage.actionDone; i++) played.stage.elActionBtn.click();
  assert.equal(played.stage.actionDone, true);
  assert.equal(played.stage.active, true, '成功演出仍留在画面');
  assert.deepEqual(played.completions, []);
  [...played.timers.values()][0]();
  assert.equal(played.stage.active, false, '成功反馈后自动收卷');
  [...played.timers.values()].at(-1)();
  assert.deepEqual(played.completions, [true]);
  played.dom.window.close();
});

test('真正的选择界面保留完整布局并聚焦第一个选项', () => {
  const { stage, dom } = setupPlayableStage();
  const realm = REALMS.find((item) => item.stage.beats.some(hasStageChoice));
  stage.open(realm, { clues: [] });
  stage.beatIndex = realm.stage.beats.findIndex(hasStageChoice);
  stage.renderBeat();
  assert.equal(stage.overlay.classList.contains('action-led'), false);
  assert.equal(dom.window.document.activeElement, stage.elChoices.querySelector('button'));
  assert.equal(stage.choicePicked, false);
  dom.window.close();
});
