import test from 'node:test';
import assert from 'node:assert/strict';
import { ScrollRenderer } from '../js/scroll-renderer.mjs';
import { REALMS } from '../js/story-data.mjs?v=12';

function setup() {
  const renderer = Object.create(ScrollRenderer.prototype);
  renderer.weatherLayers = new Map();
  const ctx = new Proxy({}, {
    get(target, key) { return target[key] ?? (() => {}); },
    set(target, key, value) { target[key] = value; return true; }
  });
  const draw = (u, dt = 0.016) => renderer.drawWeatherParticles(ctx, 1280, 720, u, 1, dt);
  return { renderer, draw };
}

test('每个境界边缘 ±0.15u 内权重连续，中心保留本境天气', () => {
  const { renderer } = setup();
  for (let boundary = 1; boundary < REALMS.length; boundary++) {
    const before = renderer.getWeatherTargets(boundary - 1e-7);
    const after = renderer.getWeatherTargets(boundary + 1e-7);
    assert.equal(before[0].realm.id, after[0].realm.id);
    assert.ok(Math.abs(before[0].weight - after[0].weight) < 0.00001);
    assert.ok(Math.abs(before.reduce((sum, item) => sum + item.weight, 0) - 1) < 1e-10);
    assert.equal(renderer.getWeatherTargets(boundary - 0.2).length, 1);
    assert.equal(renderer.getWeatherTargets(boundary + 0.2).length, 1);
  }
  assert.deepEqual(renderer.getWeatherTargets(0.5).map(({ realm, weight }) => [realm.id, weight]), [['stone', 1]]);
});

test('快速跳转不会一帧替换天气，旧雨与新气泡分别淡出淡入', () => {
  const { renderer, draw } = setup();
  draw(2.5, 0);
  const rain = renderer.weatherLayers.get('raft');
  draw(4.5, 0.016);
  const bubbles = renderer.weatherLayers.get('dragon_palace');
  assert.ok(rain.weight > 0.8 && rain.weight < 1);
  assert.ok(bubbles.weight > 0 && bubbles.weight < 0.2);
  assert.ok(Math.abs(rain.weight + bubbles.weight - 1) < 1e-10);
  for (let i = 0; i < 100; i++) draw(4.5, 0.016);
  assert.equal(renderer.weatherLayers.has('raft'), false);
  assert.ok(bubbles.weight > 0.999);
});

test('两层天气各有独立粒子，每帧只按各自方向推进一次', () => {
  const { renderer, draw } = setup();
  draw(2.5, 0);
  draw(4.5, 0);
  const rain = renderer.weatherLayers.get('raft').particles[0];
  const bubble = renderer.weatherLayers.get('dragon_palace').particles[0];
  assert.notEqual(rain, bubble);
  Object.assign(rain, { x: 0.5, y: 0.5, speedY: 0.1 });
  Object.assign(bubble, { x: 0.5, y: 0.5, speedY: 0.1 });
  draw(4.5, 0.1);
  assert.ok(Math.abs(rain.y - 0.572) < 1e-10);
  assert.ok(Math.abs(bubble.y - 0.4855) < 1e-10);
});

test('快速来回穿梭不会无限增加天气池或粒子', () => {
  const { renderer, draw } = setup();
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < REALMS.length; i++) draw(i + 0.5, 0.001);
  }
  assert.ok(renderer.weatherLayers.size <= REALMS.length);
  const count = [...renderer.weatherLayers.values()].reduce((sum, layer) => sum + layer.particles.length, 0);
  assert.ok(count <= REALMS.length * 76);
});
