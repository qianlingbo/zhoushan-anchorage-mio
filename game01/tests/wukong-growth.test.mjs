import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getWukongAppearance, SHEET_META } from '../js/art-assets.mjs?v=13';
import { ScrollRenderer } from '../js/scroll-renderer.mjs?v=13';

const state = (completed = {}, u = 0.4) => ({
  completed, player: { u, vx: 0, facing: 1, jumpY: 0, cloudBlend: 0, strikeTimer: 0 },
  endingsSeen: [], unlockedSpells: { cloud: false }
});

test('初生只有猴毛；提前游览后期地点不能解锁服装和金箍棒', () => {
  for (const u of [0.4, 3.5, 4.5, 7.5, 13.5]) {
    const look = getWukongAppearance(state({}, u));
    assert.equal(look.stage, 'birth');
    assert.equal(look.row, 0);
    assert.equal(look.hasRod, false);
  }
});

test('拜师布衣、学成青衫、龙宫得棒、天庭披甲逐步升级', () => {
  const checkpoints = [
    [{ raft: true }, 'disciple', 1, false],
    [{ raft: true, bodhi: true }, 'trained', 2, false],
    [{ raft: true, bodhi: true, dragon_palace: true }, 'trained', 2, true],
    [{ bodhi: true, dragon_palace: true, peach_garden: true }, 'armored', 3, true]
  ];
  for (const [done, stage, row, rod] of checkpoints) {
    for (const u of [0.4, 13.5]) {
      const look = getWukongAppearance(state(done, u));
      assert.deepEqual([look.stage, look.row, look.hasRod], [stage, row, rod]);
    }
  }
});

test('结局、筋斗云奖励和跳过天庭章节不能凭空获得棒或金甲', () => {
  const s = state({ peach_garden: true });
  s.endingsSeen = ['freedom'];
  s.unlockedSpells.cloud = true;
  assert.equal(getWukongAppearance(s).hasRod, false);
  assert.equal(getWukongAppearance(s).row, 0);
});

test('重看初生、渡海、拜师与取棒时采用当时外观', () => {
  const s = state({ raft: true, bodhi: true, dragon_palace: true, peach_garden: true });
  for (const sceneType of ['stone_birth', 'waterfall', 'raft']) {
    const look = getWukongAppearance(s, { sceneType, actionDone: true });
    assert.deepEqual([look.row, look.hasRod], [0, false]);
  }
  for (const actionDone of [false, true]) {
    const disciple = getWukongAppearance(s, { sceneType: 'bodhi_knocks', actionDone });
    assert.deepEqual([disciple.row, disciple.hasRod], [actionDone ? 2 : 1, false]);
    const dragon = getWukongAppearance(s, { sceneType: 'dragon_palace', actionDone });
    assert.deepEqual([dragon.row, dragon.hasRod], [2, actionDone]);
  }
});

test('成长图谱完整存在，四个阶段各有四帧', () => {
  assert.deepEqual([SHEET_META.wukongGrowth.cols, SHEET_META.wukongGrowth.rows], [4, 4]);
  assert.ok(existsSync(new URL(`../${SHEET_META.wukongGrowth.src}`, import.meta.url)));
});

test('漫游与翻滚残影使用成长图谱，待机棒只在龙宫后绘制', () => {
  const ctx = new Proxy({}, { get: () => () => {}, set: () => true });
  for (const completed of [{}, { raft: true }, { bodhi: true }, { dragon_palace: true }]) {
    for (const flipProgress of [0, 0.4]) {
      const calls = [];
      const renderer = Object.create(ScrollRenderer.prototype);
      Object.assign(renderer, { height: 720, cameraX: 0, uToWorldX: () => 400, getGroundY: () => 580,
        getWukongScale: () => 0.2, assets: { drawSprite: (...args) => { calls.push(args); return true; } } });
      const s = state(completed);
      s.player.flipProgress = flipProgress;
      renderer.drawWukongOnScreen(ctx, s, 0);
      const figures = calls.filter(c => c[1] === 'wukongGrowth');
      assert.ok(figures.length >= 1);
      assert.ok(figures.every(c => c[3] === getWukongAppearance(s).row));
      assert.equal(calls.some(c => c[1] === 'dragonProps' && c[2] === 1 && c[3] === 0), !!completed.dragon_palace);
      assert.equal(calls.some(c => c[1] === 'inkFigures'), false);
    }
  }
});
