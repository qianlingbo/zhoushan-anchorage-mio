import test from 'node:test';
import assert from 'node:assert/strict';
import { bindKeyboardControls } from '../js/input-controls.mjs';

function setup() {
  const win = new EventTarget();
  const doc = new EventTarget();
  const calls = [];
  const app = { screen: 'play', stage: { active: false }, keys: {}, hasOpenModal: () => false };
  for (const name of ['triggerJump', 'toggleCloud', 'triggerStrike', 'triggerFlip', 'triggerFireEye']) app[name] = () => calls.push(name);
  bindKeyboardControls(app, win, doc);
  const press = (key, props = {}) => {
    const event = new Event('keydown', { cancelable: true });
    Object.assign(event, { key, ...props });
    win.dispatchEvent(event);
    return event;
  };
  return { win, doc, app, calls, press };
}

test('长按 Q 只切换一次筋斗云', () => {
  const { press, calls } = setup();
  press('q');
  for (let i = 0; i < 5; i++) press('q', { repeat: true });
  assert.deepEqual(calls, ['toggleCloud']);
});
test('失焦和切换标签页会清除移动键与待发连击', () => {
  const { win, doc, app, press } = setup();
  press('d');
  assert.equal(app.keys.d, true);
  app.strikeBufferTimer = 0.22;
  win.dispatchEvent(new Event('blur'));
  assert.deepEqual(app.keys, {});
  assert.equal(app.strikeBufferTimer, 0);
  press('a');
  app.strikeBufferTimer = 0.22;
  doc.hidden = true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.deepEqual(app.keys, {});
  assert.equal(app.strikeBufferTimer, 0);
});
test('浏览器组合键不触发法术', () => {
  const { press, calls, app } = setup();
  press('r', { metaKey: true });
  press('f', { ctrlKey: true });
  press('q', { altKey: true });
  assert.deepEqual(calls, []);
  assert.deepEqual(app.keys, {});
});
test('剧场及抽屉打开时不接收漫游键，方向键阻止页面滚动', () => {
  const { press, calls, app } = setup();
  app.stage.active = true;
  press('q');
  app.stage.active = false;
  app.hasOpenModal = () => true;
  press('r');
  assert.deepEqual(calls, []);
  app.hasOpenModal = () => false;
  assert.equal(press('ArrowRight').defaultPrevented, true);
});
