import test from 'node:test';
import assert from 'node:assert/strict';
import { ScrollRenderer } from '../js/scroll-renderer.mjs';
import { REALMS } from '../js/story-data.mjs?v=12';
import { ENTITY_SPRITES } from '../js/art-assets.mjs?v=13';

function drawRealm(id, completed = false) {
  const realm = REALMS.find((item) => item.id === id);
  const renderer = Object.create(ScrollRenderer.prototype);
  const gradient = { addColorStop() {} };
  const ctx = new Proxy({}, {
    get(_target, key) {
      if (key === 'measureText') return () => ({ width: 300 });
      if (key === 'createLinearGradient') return () => gradient;
      return () => {};
    },
    set() { return true; }
  });
  Object.assign(renderer, {
    width: 1200,
    height: 720,
    segmentWidth: 1140,
    cameraX: realm.npc.u * 1140 - 600,
    hoveredRealmId: null,
    assets: {
      sheets: { heroes2d: { crops: [[{ sw: 100, sh: 200 }], [{ sw: 100, sh: 200 }]] } },
      getRealmBg() { return null; },
      getFeatheredPanel() { return null; },
      drawSprite() { return true; }
    }
  });
  for (const method of ['drawLandscapeBackground', 'drawRealmAmbientAccents', 'drawWatcherForeshadowing', 'drawCollectiblesAndMobs', 'drawWukongOnScreen', 'drawInteractiveEffects', 'drawWeatherParticles']) {
    renderer[method] = () => {};
  }
  renderer.drawWorldScene(ctx, {
    completed: { [id]: completed },
    player: { u: realm.npc.u, fireEyeTimer: 0 },
    clues: []
  }, REALMS.indexOf(realm), 0, 0);
  return { renderer, realm };
}

test('clicking a companion outside the main character hitbox opens the same realm', () => {
  const { renderer, realm } = drawRealm('companions');
  const spec = ENTITY_SPRITES[realm.npc.type];
  const breathe = 1 + Math.sin(REALMS.indexOf(realm)) * 0.008;
  const companionX = 600 + 720 * spec.scale * breathe * spec.companion.offsetX;
  assert.equal(renderer.hitTestEntity(companionX + 25, 720 * 0.805 - 40), realm);
});

test('both ends of the displayed label are clickable, but outside its rectangle is not', () => {
  const { renderer, realm } = drawRealm('stone');
  const spec = ENTITY_SPRITES[realm.npc.type];
  const labelY = Math.max(98, 720 * 0.805 - Math.max(124, 720 * spec.scale) - 8);
  assert.equal(renderer.hitTestEntity(600 - 160, labelY), realm);
  assert.equal(renderer.hitTestEntity(600 + 160, labelY), realm);
  assert.equal(renderer.hitTestEntity(600 + 164, labelY), null);
});

test('a hidden completed companion has no leftover hit region', () => {
  const { renderer, realm } = drawRealm('dragon_palace', true);
  const spec = ENTITY_SPRITES[realm.npc.type];
  const breathe = 1 + Math.sin(REALMS.indexOf(realm)) * 0.008;
  const companionX = 600 + 720 * spec.scale * breathe * spec.companion.offsetX;
  assert.equal(renderer.hitTestEntity(companionX - 50, 720 * 0.805 - 40), null);
});
