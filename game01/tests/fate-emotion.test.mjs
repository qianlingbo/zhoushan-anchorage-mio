import test from 'node:test';
import assert from 'node:assert/strict';
import { createFateEmotion, triggerDefiance, updateFateEmotion, getEmotionPose } from '../js/fate-emotion.mjs';

test('恐惧、愤怒与后期自主分阶段，不在开场自动砸物', () => {
  assert.equal(createFateEmotion('raft').phase, 'fear');
  assert.equal(createFateEmotion('peach_garden').phase, 'anger');
  assert.equal(createFateEmotion('dragon_palace').phase, 'aware');
  assert.equal(createFateEmotion('lingshan_finale').phase, 'resolve');
  const state = createFateEmotion('furnace_battle');
  updateFateEmotion(state, 2);
  assert.equal(state.props.filter((p) => p.broken).length, 0);
  assert.equal(state.shards.length, 0);
});

test('确认挥击后先蓄势再碎裂，快速连点只摧毁有限器物', () => {
  const state = createFateEmotion('furnace_battle');
  triggerDefiance(state);
  updateFateEmotion(state, 0.1);
  assert.equal(state.shards.length, 0);
  updateFateEmotion(state, 0.12);
  assert.equal(state.shards.length, 9);
  for (let i = 0; i < 20; i++) triggerDefiance(state);
  updateFateEmotion(state, 0.3);
  assert.equal(state.props.filter((p) => p.broken).length, 3);
  assert.equal(state.shards.length, 27);
  updateFateEmotion(state, 2);
  assert.equal(state.shards.length, 0);
});

test('位移动作有限，非愤怒阶段不生成破坏动画', () => {
  for (const scene of ['stone_birth', 'peach_garden', 'lingshan_finale']) {
    const state = createFateEmotion(scene);
    triggerDefiance(state);
    for (let i = 0; i < 60; i++) {
      updateFateEmotion(state, 1 / 60);
      assert.ok(Object.values(getEmotionPose(state, i / 60)).every(Number.isFinite));
    }
    if (scene !== 'peach_garden') assert.equal(state.shards.length, 0);
  }
});
