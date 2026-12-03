import test from 'node:test';
import assert from 'node:assert/strict';
import { smoothMoveVelocity, getStridePose } from '../js/player-motion.mjs';

test('起步渐进接近速度，停止不反向滑动', () => {
  const start = smoothMoveVelocity(0, 0.28, 1 / 60);
  assert.ok(start > 0 && start < 0.28);
  let velocity = 0.28;
  for (let i = 0; i < 20; i++) velocity = smoothMoveVelocity(velocity, 0, 1 / 60);
  assert.equal(velocity, 0);
});
test('30fps 和 60fps 下起步响应一致', () => {
  const simulate = (fps) => {
    let velocity = 0;
    for (let i = 0; i < fps; i++) velocity = smoothMoveVelocity(velocity, 0.28, 1 / fps);
    return velocity;
  };
  assert.ok(Math.abs(simulate(30) - simulate(60)) < 1e-10);
});
test('完整四帧按步相顺序播放，步频不再依赖墙钟', () => {
  const player = { vx: 0.28, facing: 1, jumpY: 0, walkPhase: 0 };
  assert.deepEqual([0, 1, 2, 3, 4].map(step => getStridePose({ ...player, walkPhase: step * Math.PI / 2 }, 200).frame), [0, 1, 2, 3, 0]);
  assert.equal(Math.abs(getStridePose(player, 200).bob), 0);
});
test('空中、翻滚、云上不叠加地面步态', () => {
  const player = { vx: 0.28, facing: 1, jumpY: 0, walkPhase: Math.PI / 2 };
  for (const override of [{ jumpY: 0.1 }, { flipProgress: 0.2 }, { onCloud: true }, { cloudBlend: 0.5 }]) {
    const pose = getStridePose({ ...player, ...override }, 200);
    assert.equal(Math.abs(pose.bob), 0);
    assert.equal(pose.lean, 0);
  }
});
