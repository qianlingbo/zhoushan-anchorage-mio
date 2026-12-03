import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { bindScreenAccess } from '../js/screen-access.mjs';
const require = createRequire(import.meta.url);
const { JSDOM } = require('jsdom');

test('封面、长卷和剧场隔离焦点，收卷恢复到原按钮', async () => {
  const dom = new JSDOM(`<section id="cover" class="active"><button id="start">展卷</button></section>
    <main id="play"><button id="open">入画</button></main>
    <section role="dialog" class="hidden"><button id="exit">返回</button><button id="next">继续</button></section>`);
  const doc = dom.window.document;
  bindScreenAccess(doc);
  const cover = doc.getElementById('cover');
  const play = doc.getElementById('play');
  const dialog = doc.querySelector('[role="dialog"]');
  assert.equal(play.inert, true);
  play.classList.add('active');
  cover.classList.remove('active');
  await Promise.resolve();
  assert.equal(cover.getAttribute('aria-hidden'), 'true');
  doc.getElementById('open').focus();
  dialog.classList.remove('hidden');
  await Promise.resolve();
  assert.equal(play.inert, true);
  assert.equal(doc.activeElement.id, 'exit');
  doc.getElementById('next').focus();
  doc.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Tab', cancelable: true }));
  assert.equal(doc.activeElement.id, 'exit');
  dialog.classList.add('hidden');
  await Promise.resolve();
  assert.equal(play.inert, false);
  assert.equal(doc.activeElement.id, 'open');
  dom.window.close();
});
