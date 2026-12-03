import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ENTITY_SPRITES, SHEET_META } from '../js/art-assets.mjs';

test('国画图谱为 4×4 且运行资源存在', () => {
  const meta = SHEET_META.inkFigures;
  assert.equal(meta.cols, 4);
  assert.equal(meta.rows, 4);
  assert.ok(existsSync(new URL(`../${meta.src}`, import.meta.url)));
});

test('各主角使用图谱对应人物，前后出现保持同一身份', () => {
  const expected = {
    stone: [3, 3], old_monkey: [0, 1], bodhi: [1, 1],
    dragon_king: [2, 1], bull_king: [3, 1], official: [0, 2],
    furnace: [1, 2], buddha: [2, 2], tang_monk: [3, 2],
    companions: [0, 3], bull_angry: [3, 1], white_bone: [2, 3],
    old_monkey_final: [0, 1]
  };
  for (const [name, cell] of Object.entries(expected)) {
    const sprite = ENTITY_SPRITES[name];
    assert.equal(sprite.sheet, 'inkFigures', name);
    assert.deepEqual([sprite.col, sprite.row], cell, name);
  }
});

test('师徒与猴群配角用国画；竹筏和金箍棒仍使用物件图谱', () => {
  assert.deepEqual(
    ['old_monkey', 'furnace', 'companions'].map((name) => ENTITY_SPRITES[name].companion.sheet),
    Array(3).fill('inkFigures')
  );
  assert.equal(ENTITY_SPRITES.raft.sheet, 'dragonProps');
  const staff = ENTITY_SPRITES.dragon_king.companion;
  assert.deepEqual([staff.sheet, staff.col, staff.row], ['dragonProps', 1, 0]);
  assert.equal(staff.hideWhenDone, true);
});

test('长卷人物不再混入旧版卡通配角', () => {
  for (const sprite of Object.values(ENTITY_SPRITES)) {
    if (sprite.companion) {
      assert.ok(['inkFigures', 'dragonProps'].includes(sprite.companion.sheet));
    }
  }
});
