import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ArtAssets, SHEET_META } from '../js/art-assets.mjs?v=15';
import { getReadableHeroHeight } from '../js/scroll-renderer.mjs?v=15';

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

test('高清图一直未返回时，两种人物仍用内置预览绘制', (t) => {
  const assets = makeAssets(t);
  const ctx = new Proxy({}, { get: (target, key) => target[key] ?? (() => {}) });
  for (const key of ['wukongGrowth', 'inkFigures']) {
    assets.loadSheet(key);
    const sheet = assets.sheets[key];
    assert.match(sheet.preview.img.src, /^data:image\/png;base64,/);
    sheet.preview.img.onload();
    assert.equal(sheet.loaded, false, '高清仍在等待，不能假装已加载');
    assert.equal(assets.drawSprite(ctx, key, 0, 0, 200, 500, 150), true);
    sheet.img.onerror();
    sheet.img.onerror();
    assert.equal(sheet.failed, true);
    assert.equal(assets.drawSprite(ctx, key, 0, 0, 200, 500, 150), true, '两个高清格式失败后也不能隐藏人物');
  }
});

test('高清完成后自动替换预览，保留相同人物格和脚底位置', (t) => {
  const assets = makeAssets(t);
  assets.loadSheet('wukongGrowth');
  const sheet = assets.sheets.wukongGrowth;
  sheet.preview.img.onload();
  const images = [];
  const ctx = new Proxy({ drawImage(img) { images.push(img); } }, { get: (target, key) => target[key] ?? (() => {}) });
  assets.drawSprite(ctx, 'wukongGrowth', 0, 0, 200, 500, 150);
  sheet.img.onload();
  assets.drawSprite(ctx, 'wukongGrowth', 0, 0, 200, 500, 150);
  assert.equal(images[0], sheet.preview.img);
  assert.equal(images[1], sheet.img);
});

test('离屏裁切不可用时成功解码的图仍可整格绘制，不永久卡在加载中', (t) => {
  const assets = makeAssets(t);
  delete assets.computeTightCrops;
  const previous = globalThis.document;
  t.after(() => { globalThis.document = previous; });
  const contexts = [null, { clearRect() { throw new Error('canvas unavailable'); } }];
  for (const context of contexts) {
    globalThis.document = { createElement: () => ({ getContext: () => context }) };
    assets.sheets = {};
    assets.loadSheet('wukongGrowth');
    const sheet = assets.sheets.wukongGrowth;
    sheet.img.naturalWidth = sheet.img.naturalHeight = 512;
    sheet.img.onload();
    assert.equal(sheet.loaded, true);
    assert.equal(sheet.crops.length, 4);
    assert.equal(sheet.crops[0][0].sw, 128);
    const ctx = new Proxy({}, { get: (target, key) => target[key] ?? (() => {}) });
    assert.equal(assets.drawSprite(ctx, 'wukongGrowth', 3, 3, 200, 500, 150), true);
  }
});
