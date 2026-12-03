import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { POWER_RANKS } from '../js/story-data.mjs';

const source = readFileSync(new URL('../js/main.mjs', import.meta.url), 'utf8')
  .replace(/^import .*;$/gm, '');

function createApp(saved = null) {
  let stored = saved === null ? null : JSON.stringify(saved);
  const context = vm.createContext({
    POWER_RANKS,
    window: { addEventListener() {} },
    localStorage: {
      getItem: () => stored,
      setItem: (_, value) => { stored = value; }
    }
  });
  vm.runInContext(`${source}\nglobalThis.App = GameApp;`, context);
  const app = Object.create(context.App.prototype);
  app.state = app.loadState();
  app.audio = { playSfx() {} };
  app.renderer = { triggerShake() {}, getGroundY: () => 0, uToWorldX: () => 0, addWorldBurst() {} };
  app.syncHud = () => {};
  app.showRewardBanner = () => {};
  app.addCombo = () => {};
  app.spawnLootFountain = () => {};
  app.showLootReveal = () => {};
  return { app, readSaved: () => stored === null ? null : JSON.parse(stored) };
}

test('power and rank gains survive immediate reload without completing a stage', () => {
  const { app, readSaved } = createApp();
  app.addPower(300);
  const saved = readSaved();
  assert.ok(saved, 'reward should create a save immediately');
  const { app: resumed } = createApp(saved);
  assert.equal(resumed.state.power, 400);
  assert.equal(resumed.state.rankIndex, 1);
});

test('opened chest and its reward survive reload and cannot be claimed twice', () => {
  const { app, readSaved } = createApp();
  app.openChest(app.state.worldChests[0]);
  const { app: resumed } = createApp(readSaved());
  const chest = resumed.state.worldChests[0];
  assert.equal(chest.opened, true);
  assert.equal(resumed.state.power, 420);
  resumed.openChest(chest);
  assert.equal(resumed.state.power, 420);
});

test('legacy saves restore chest completion by ID, not array order or saved definitions', () => {
  const { app } = createApp({
    started: true,
    power: 1500,
    worldChests: [{ id: 'chest_1', opened: true, bonus: 999999 }, { id: 'obsolete', opened: true }]
  });
  assert.equal(app.state.power, 1500);
  assert.equal(app.state.worldChests[0].opened, false);
  assert.equal(app.state.worldChests[1].opened, true);
  assert.equal(app.state.worldChests[1].bonus, 360);
  assert.equal(app.state.worldChests.length, 8);
});

test('older saves without chest progress retain newly defined unopened chests', () => {
  for (const worldChests of [undefined, null, {}]) {
    const { app } = createApp({ started: true, power: 600, worldChests });
    assert.equal(app.state.power, 600);
    assert.ok(app.state.worldChests.every(chest => !chest.opened));
  }
});

test('invalid legacy collections cannot prevent startup and valid progress is retained', () => {
  const { app } = createApp({ started: true, power: 900, completed: null, clues: null, scabs: {}, endingsSeen: null, peeledScabs: null, player: { u: null, facing: 0 } });
  assert.equal(app.state.started, true);
  assert.equal(app.state.power, 900);
  assert.deepEqual(Object.keys(app.state.completed), []);
  for (const key of ['clues', 'scabs', 'endingsSeen']) assert.equal(Array.isArray(app.state[key]), true);
  assert.equal(app.state.player.u, 0.34);
  assert.equal(app.state.player.facing, 1);
  const { app: valid } = createApp({ started: true, completed: { stone: true }, clues: ['old_monkey'], scabs: ['stone'], endingsSeen: ['free'], player: { u: 2, facing: -1 } });
  assert.equal(valid.state.completed.stone, true);
  assert.equal(valid.state.clues[0], 'old_monkey');
  assert.equal(valid.state.player.u, 2);
  assert.equal(valid.state.player.facing, -1);
});
