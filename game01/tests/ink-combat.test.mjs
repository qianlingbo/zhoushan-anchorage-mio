import test from 'node:test';
import assert from 'node:assert/strict';
import { getInkStrike, drawInkStrike } from '../js/ink-combat.mjs';

test('ink attack fades at both endpoints and clamps out of range progress', () => {
  assert.equal(getInkStrike(-1).opacity, 0);
  assert.ok(getInkStrike(2).opacity < 1e-7);
  assert.ok(getInkStrike(0.5).opacity > 0.99);
});

test('third strike turns into a thrust only after its spin, other strikes stay arcs', () => {
  assert.equal(getInkStrike(0.51, 2).thrust, false);
  assert.equal(getInkStrike(0.52, 2).thrust, true);
  assert.equal(getInkStrike(0.9, 1).thrust, false);
  assert.notEqual(getInkStrike(0.3, 0).angle, getInkStrike(0.3, 1).angle);
});

test('every combo draws finite brush geometry in both directions', () => {
  const ctx = new Proxy({}, {
    get: (_, key) => (...args) => {
      for (const value of args) if (typeof value === 'number') assert.ok(Number.isFinite(value), key);
    },
    set: () => true
  });
  for (const facing of [-1, 1]) for (let combo = 0; combo < 3; combo++) {
    for (let frame = 0; frame <= 60; frame++) drawInkStrike(ctx, 100, 200, 120, facing, frame / 60, combo);
  }
});
