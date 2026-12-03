import test from 'node:test';
import assert from 'node:assert/strict';
import { createInkSegment } from '../js/ink-landscape.mjs';

test('ink scenery is deterministic and distinct across realms', () => {
  assert.deepEqual(createInkSegment(3), createInkSegment(3));
  assert.notDeepEqual(createInkSegment(3), createInkSegment(4));
});

test('landscape geometry remains finite and bounded across all fourteen realms', () => {
  for (let i = 0; i < 14; i++) {
    const segment = createInkSegment(i);
    assert.equal(segment.ridges.length, 3);
    assert.equal(segment.trees.length, 14);
    for (const ridge of segment.ridges) {
      assert.equal(ridge.length, 37);
      assert.equal(ridge[0].x, 0);
      assert.equal(ridge.at(-1).x, 1);
      for (const point of ridge) {
        assert.ok(Number.isFinite(point.y));
        assert.ok(point.y > 0 && point.y < 0.8);
      }
    }
  }
});

test('mountain contours meet continuously at realm boundaries', () => {
  for (let i = 0; i < 13; i++) {
    const left = createInkSegment(i);
    const right = createInkSegment(i + 1);
    for (let layer = 0; layer < 3; layer++) {
      assert.equal(left.ridges[layer].at(-1).y, right.ridges[layer][0].y);
    }
  }
});
