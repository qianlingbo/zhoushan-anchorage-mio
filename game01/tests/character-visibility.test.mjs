import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ArtAssets, SHEET_META } from '../js/art-assets.mjs?v=13';
import { getReadableHeroHeight } from '../js/scroll-renderer.mjs?v=13';

function makeAssets(t) {
  const previous = globalThis.Image;
  globalThis.Image = class {};
  t.after(() => { globalThis.Image = previous; });
  const assets = Object.create(ArtAssets.prototype);
  assets.sheets = {};
  assets.computeTightCrops = () => [[{ sx: 0, sy: 0, sw: 40, sh: 100 }]];
  return assets;
}

test('两张主要人物图谱具有真实存在的 PNG 回退文件', () => {
  for (const key of ['wukongGrowth', 'inkFigures']) {
    assert.ok(existsSync(new URL(`../${SHEET_META[key].fallbackSrc}`, import.meta.url)));
  }
});

test('WebP 失败后使用 PNG，延迟完成时恢复可绘制状态', (t) => {
  const assets = makeAssets(t);
  let updates = 0;
  assets.onUpdate = () => updates++;
  assets.loadSheet('wukongGrowth');
  const sheet = assets.sheets.wukongGrowth;
  assert.equal(sheet.loaded, false);
  sheet.img.onerror();
  assert.equal(sheet.img.src, SHEET_META.wukongGrowth.fallbackSrc);
  sheet.img.onload();
  assert.equal(sheet.loaded, true);
  assert.equal(sheet.failed, false);
  assert.equal(updates, 1);
});

test('两种格式均失败时明确报告失败，不产生无限重试', (t) => {
  const assets = makeAssets(t);
  assets.loadSheet('inkFigures');
  const sheet = assets.sheets.inkFigures;
  sheet.img.onerror();
  sheet.img.onerror();
  assert.equal(sheet.failed, true);
  assert.equal(sheet.loaded, false);
  assert.equal(sheet.img.src, SHEET_META.inkFigures.fallbackSrc);
});

test('悟空在桌面和手机短屏均保持可辨认大小，不超出画面高度三成', () => {
  for (const height of [320, 390, 720, 1080]) {
    const size = getReadableHeroHeight(height, 0.165);
    assert.ok(size >= Math.min(142, height * 0.27));
    assert.ok(size <= height * 0.30);
  }
});

test('人物绘制使用轮廓对比且保留原图和脚底锚点', (t) => {
  const assets = makeAssets(t);
  assets.loadSheet('wukongGrowth');
  assets.sheets.wukongGrowth.img.onload();
  const drawn = [];
  const ctx = new Proxy({ drawImage(...args) { drawn.push({ args, filter: this.filter }); } }, {
    get(target, key) { return target[key] ?? (() => {}); }
  });
  assert.equal(assets.drawSprite(ctx, 'wukongGrowth', 0, 0, 200, 500, 150, { shadow: false }), true);
  assert.match(drawn[0].filter, /contrast/);
  assert.deepEqual(drawn[0].args.slice(-4), [-30, -150, 60, 150]);
});
