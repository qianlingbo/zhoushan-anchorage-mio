/**
 * 《西游·释厄卷》主控制器
 * 串联：封面、长卷引擎、镜头推拉、大屏剧场、动态配乐与同步歌词、金身血痂图鉴、四重开放结局
 */

import { REALMS, CLUES, SCABS, MOVEMENTS, ENDINGS, TREASURES, POWER_RANKS } from './story-data.mjs?v=12';
import { AudioDirector } from './audio-director.mjs?v=14';
import { ArtAssets, ENTITY_SPRITES, getWukongAppearance } from './art-assets.mjs?v=13';
import { ScrollRenderer } from './scroll-renderer.mjs?v=13';
import { StageDirector } from './stage-director.mjs?v=13';
import { bindKeyboardControls } from './input-controls.mjs?v=13';
import { bindScreenAccess } from './screen-access.mjs?v=14';
import { smoothMoveVelocity } from './player-motion.mjs?v=9';

const SAVE_KEY = 'xiyou-shie-scroll-v2';

function createWorldOrbs() {
  // 不再满地随便白给廉价光球；所有宝藏均通过隐匿探秘、破妖解封、驾云摘星与剧场反转赢得！
  return [];
}

function createWorldChests() {
  const defs = [
    {
      u: 0.84,
      mode: 'hidden',
      rarity: '✦ 隐世奇遇 · 天降机缘',
      name: '女娲补天遗珠',
      bonus: 320,
      sprite: { sheet: 'relics', col: 0, row: 1 },
      story: '你敏锐察觉崖边石缝微光，一拳震碎幻影，竟惊现女娲补天遗落的青金灵珠！先天灵气灌体，战力暴涨！'
    },
    {
      u: 1.32,
      mode: 'sealed',
      rarity: '🔒 破封绝宝 · 战利品',
      name: '水帘千年猴儿酒',
      bonus: 360,
      sprite: { sheet: 'relics', col: 1, row: 0 },
      story: '击飞探山妖灵震碎红印结界！揭盖刹那酒香冲霄，连饮三口，浑身野性战意沸腾！'
    },
    {
      u: 3.82,
      mode: 'sky',
      rarity: '☁ 云端天珍 · 画外反转',
      name: '斜月三星密诏',
      bonus: 480,
      sprite: { sheet: 'relics', col: 1, row: 1 },
      story: '【短剧反转 · 细思极恐】驾筋斗云直冲云海，竟截获一卷未署名的金符密诏：“石猴绝技已成，可引往东海取兵。”'
    },
    {
      u: 4.35,
      mode: 'sealed',
      rarity: '🔒 破封绝宝 · 龙宫密藏',
      name: '东海定波龙珠',
      bonus: 450,
      sprite: { sheet: 'relics', col: 0, row: 1 },
      story: '横扫巡海蟹影破除水晶水封！龙王私藏在暗礁里的定波夜明珠应声跃入掌心！'
    },
    {
      u: 5.84,
      mode: 'hidden',
      rarity: '✦ 隐世奇遇 · 兄弟暗信',
      name: '牛魔王密藏残信',
      bonus: 420,
      sprite: { sheet: 'relics', col: 1, row: 1 },
      story: '【短剧反转 · 伏笔】酒坛阴影下竟藏着一封皱巴巴的旧信——原来牛魔王早就起疑：“花果山那只老猴，怎么连天庭兵册都知道？”'
    },
    {
      u: 6.45,
      mode: 'sealed',
      rarity: '🔒 破封绝宝 · 瑶池御珍',
      name: '九千年紫纹蟠桃',
      bonus: 560,
      sprite: { sheet: 'relics', col: 1, row: 0 },
      story: '一棒打翻天庭巡兵、撕碎御封！盒中竟是王母私留的九千年紫纹大桃——当场连核吞下，道行直冲云霄！'
    },
    {
      u: 7.45,
      mode: 'sky',
      rarity: '☁ 云端天珍 · 顺手牵羊',
      name: '太上九转紫金丹',
      bonus: 620,
      sprite: { sheet: 'relics', col: 0, row: 0 },
      story: '驾筋斗云跃上兜率宫云穹，竟顺走太上老君藏在云端的九转金丹宝匣！一口吞尽，筋骨金光大盛！'
    },
    {
      u: 11.42,
      mode: 'sealed',
      rarity: '🔒 破封绝宝 · 三昧精粹',
      name: '赤炎火灵真印',
      bonus: 660,
      sprite: { sheet: 'relics', col: 0, row: 1 },
      story: '破灭火焰魔影震开赤炎封印！收服一缕纯正三昧真火本源，金箍棒锋芒更胜从前！'
    }
  ];
  return defs.map((d, i) => ({
    id: `chest_${i}`,
    ...d,
    opened: false,
    revealed: d.mode !== 'hidden',
    sealed: d.mode === 'sealed'
  }));
}

function createWorldMobs() {
  const spots = [
    { u: 1.24, minU: 1.08, maxU: 1.44, kind: 'fire', name: '探山妖灵' },
    { u: 4.26, minU: 4.08, maxU: 4.46, kind: 'bone', name: '巡海蟹影' },
    { u: 6.32, minU: 6.1, maxU: 6.85, kind: 'fire', name: '天庭巡兵' },
    { u: 7.28, minU: 7.05, maxU: 7.85, kind: 'fire', name: '八卦火灵' },
    { u: 7.72, minU: 7.15, maxU: 7.92, kind: 'fire', name: '雷部天将影' },
    { u: 11.28, minU: 11.05, maxU: 11.88, kind: 'fire', name: '火焰魔影' },
    { u: 11.78, minU: 11.15, maxU: 11.92, kind: 'fire', name: '三昧火灵' },
    { u: 12.28, minU: 12.05, maxU: 12.88, kind: 'bone', name: '白骨伥鬼' }
  ];
  return spots.map((s, idx) => ({
    ...s,
    dir: idx % 2 ? 1 : -1,
    alive: true,
    flyTimer: 0,
    flyY: 0,
    respawnTimer: 0,
    seed: idx * 1.9
  }));
}

function createDefaultState() {
  return {
    started: false,
    completed: {},
    clues: [],
    scabs: [],
    peeledScabs: {},
    treasures: [],
    power: 100,
    rankIndex: 0,
    orbCount: 0,
    unlockedSpells: { cloud: false, eye: false },
    hasHeadband: false,
    palmRevealed: false,
    endingsSeen: [],
    wild: 1,
    fate: 1,
    maxReachedIndex: 0,
    worldOrbs: createWorldOrbs(),
    worldChests: createWorldChests(),
    worldMobs: createWorldMobs(),
    lootDrops: [],
    windWaves: [],
    pokeBubbles: {},
    combo: 0,
    comboTimer: 0,
    lootPitch: 0,
    player: {
      u: 0.34,
      destU: null,
      vx: 0,
      facing: 1,
      walkPhase: 0,
      jumpY: 0,
      jumpVy: 0,
      flipProgress: 0,
      strikeTimer: 0,
      strikeDuration: 0.46,
      strikeCombo: 0,
      comboResetTimer: 0,
      onCloud: false,
      cloudBlend: 0,
      fireEyeTimer: 0
    }
  };
}

class GameApp {
  constructor() {
    this.state = this.loadState();
    this.audio = new AudioDirector();
    this.assets = new ArtAssets();
    this.coverImgEntry = this.assets.loadImage('./assets/bg/ink-handscroll-v1.webp');
    this.assets.preloadAround(REALMS, 0);
    this.renderer = new ScrollRenderer(document.getElementById('scroll-canvas'), this.assets);
    this.stage = new StageDirector(this.audio, this.assets, {
      onDiscoverClue: (id) => this.unlockClue(id),
      onApplyChoice: (wild, fate) => this.applyChoice(wild, fate),
      onToast: (msg) => this.showToast(msg),
      onStageClosed: (realm, completed, endingId) => this.handleStageClosed(realm, completed, endingId)
    });

    this.screen = 'cover'; // cover | play
    this.keys = {};
    this.zoomAnim = null; // { phase: 'in'|'out', t, dur, realm }
    this.lastTime = performance.now();
    this.elapsed = 0;
    this.hitstopTimer = 0;
    this.strikeBufferTimer = 0;
    this.toastTimer = null;
    this.rewardTimer = null;
    this.lyricTimer = 0;
    this.lyricIndex = 0;
    this.lyricsEnabled = true;
    this.currentRealmIdx = 0;
    this.endingTheme = null;
    this.endingRaf = null;

    this.cacheDom();
    this.buildMinimapNodes();
    this.bindEvents();
    bindScreenAccess();
    this.initCoverCanvas();
    this.updateCoverButtons();
    this.syncHud();

    requestAnimationFrame((now) => this.tick(now));
  }

  cacheDom() {
    this.elCover = document.getElementById('cover');
    this.elPlay = document.getElementById('play');
    this.elBtnStart = document.getElementById('btn-start');
    this.elBtnContinue = document.getElementById('btn-continue');

    this.elRealmSeal = document.getElementById('realm-seal');
    this.elRealmName = document.getElementById('realm-name');
    this.elRealmMovement = document.getElementById('realm-movement');
    this.elRealmDesc = document.getElementById('realm-desc');
    this.elRankSeal = document.getElementById('rank-seal');
    this.elRankTitle = document.getElementById('rank-title');
    this.elPowerVal = document.getElementById('power-val');
    this.elClueCount = document.getElementById('clue-count');
    this.elScabCount = document.getElementById('scab-count');
    this.elTreasureCount = document.getElementById('treasure-count');
    this.elBalanceFill = document.getElementById('balance-fill');
    this.elComboBadge = document.getElementById('combo-badge');
    this.elComboNum = document.getElementById('combo-num');
    this.elComboWord = document.getElementById('combo-word');
    this.elComboMult = document.getElementById('combo-mult');
    this.elRewardBanner = document.getElementById('reward-banner');
    this.elRewardKicker = document.getElementById('reward-kicker');
    this.elRewardTitle = document.getElementById('reward-title');
    this.elRewardSub = document.getElementById('reward-sub');

    this.elLootOverlay = document.getElementById('loot-reveal-overlay');
    this.elLootRarity = document.getElementById('loot-rarity-tag');
    this.elLootTitle = document.getElementById('loot-reveal-title');
    this.elLootPower = document.getElementById('loot-reveal-power');
    this.elLootDesc = document.getElementById('loot-reveal-desc');
    this.elLootCanvas = document.getElementById('loot-reveal-canvas');

    this.elMinimapTrack = document.getElementById('minimap-track');
    this.elMinimapPalm = document.getElementById('minimap-palm');
    this.elMinimapNodes = document.getElementById('minimap-nodes');
    this.elMinimapCursor = document.getElementById('minimap-cursor');

    this.elLyricBar = document.getElementById('lyric-bar');
    this.elLyricTag = document.getElementById('lyric-movement-tag');
    this.elLyricLine = document.getElementById('lyric-line');

    this.elInteract = document.getElementById('interact-prompt');
    this.elInteractText = document.getElementById('interact-prompt-text');

    this.elSpellStrike = document.getElementById('spell-strike');
    this.elSpellCloud = document.getElementById('spell-cloud');
    this.elSpellCloudSub = document.getElementById('spell-cloud-sub');
    this.elSpellFlip = document.getElementById('spell-flip');
    this.elSpellEye = document.getElementById('spell-eye');
    this.elSpellEyeSub = document.getElementById('spell-eye-sub');

    this.elToast = document.getElementById('toast');
    this.elEndingOverlay = document.getElementById('ending-overlay');
    this.elEndingCanvas = document.getElementById('ending-canvas');
  }

  loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return base;
      const openedChestIds = new Set(
        (Array.isArray(parsed.worldChests) ? parsed.worldChests : [])
          .filter(chest => chest?.opened === true)
          .map(chest => chest.id)
      );
      return {
        ...base,
        ...parsed,
        completed: parsed.completed && typeof parsed.completed === 'object' && !Array.isArray(parsed.completed) ? parsed.completed : {},
        clues: Array.isArray(parsed.clues) ? parsed.clues : [],
        scabs: Array.isArray(parsed.scabs) ? parsed.scabs : [],
        endingsSeen: Array.isArray(parsed.endingsSeen) ? parsed.endingsSeen : [],
        peeledScabs: parsed.peeledScabs && typeof parsed.peeledScabs === 'object' && !Array.isArray(parsed.peeledScabs) ? parsed.peeledScabs : {},
        treasures: Array.isArray(parsed.treasures) ? parsed.treasures : [],
        power: typeof parsed.power === 'number' ? parsed.power : 100,
        rankIndex: typeof parsed.rankIndex === 'number' ? parsed.rankIndex : 0,
        worldOrbs: base.worldOrbs,
        worldChests: base.worldChests.map(chest => ({ ...chest, opened: openedChestIds.has(chest.id) })),
        worldMobs: base.worldMobs,
        lootDrops: [],
        windWaves: [],
        pokeBubbles: {},
        combo: 0,
        comboTimer: 0,
        lootPitch: 0,
        unlockedSpells: { ...base.unlockedSpells, ...(parsed.unlockedSpells || {}) },
        player: { ...base.player, ...(parsed.player || {}), u: Number.isFinite(parsed.player?.u) ? parsed.player.u : base.player.u, facing: parsed.player?.facing === -1 ? -1 : 1, destU: null, vx: 0, jumpY: 0, jumpVy: 0, flipProgress: 0, strikeTimer: 0, strikeCombo: 0, comboResetTimer: 0 }
      };
    } catch {
      return createDefaultState();
    }
  }

  saveState() {
    try {
      const toSave = {
        ...this.state,
        player: {
          u: this.state.player.u,
          facing: this.state.player.facing,
          onCloud: this.state.player.onCloud,
          cloudBlend: this.state.player.onCloud ? 1 : 0,
          fireEyeTimer: 0
        }
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
    } catch {
      // ignore storage errors
    }
  }

  updateCoverButtons() {
    if (this.state.started) {
      this.elBtnContinue.classList.remove('hidden');
    } else {
      this.elBtnContinue.classList.add('hidden');
    }
  }

  buildMinimapNodes() {
    this.elMinimapNodes.innerHTML = '';
    REALMS.forEach((r) => {
      const dot = document.createElement('span');
      dot.className = 'minimap-dot';
      dot.dataset.id = r.id;
      dot.title = `${r.seal} · ${r.shortName}`;
      this.elMinimapNodes.appendChild(dot);
    });
  }

  startFromCover(fresh) {
    if (this.screen !== 'cover') return;
    if (fresh || !this.state.started) {
      this.state = createDefaultState();
      this.state.started = true;
      this.saveState();
      this.enterPlay(true);
    } else {
      this.enterPlay(false);
    }
  }

  bindCoverEvents() {
    this.elBtnStart.addEventListener('click', () => this.startFromCover(true));
    this.elBtnContinue.addEventListener('click', () => this.startFromCover(false));
    this.elCover.addEventListener('click', (event) => {
      if (event.target.closest('button, a, input, select, textarea')) return;
      this.startFromCover(false);
    });
  }

  bindEvents() {
    this.bindCoverEvents();

    // 窗口缩放
    window.addEventListener('resize', () => {
      this.renderer.resize();
      if (this.stage.active) this.stage.resize();
    });

    bindKeyboardControls(this);

    // 画布点击（点中人物/异象直接放大入画；点地面则步行/腾云前往）
    const canvas = this.renderer.canvas;
    canvas.addEventListener('pointermove', (e) => {
      if (this.screen !== 'play' || this.stage.active) return;
      const hit = this.renderer.hitTestEntity(e.clientX, e.clientY);
      this.renderer.hoveredRealmId = hit ? hit.id : null;
      canvas.classList.toggle('hover-target', !!hit);
    });

    canvas.addEventListener('click', (e) => {
      if (this.screen !== 'play' || this.stage.active || this.zoomAnim || this.hasOpenModal()) return;
      const chest = this.renderer.hitTestChest(e.clientX, e.clientY);
      if (chest && !chest.opened) {
        if (Math.abs(this.state.player.u - chest.u) < 0.36) {
          this.state.player.facing = chest.u >= this.state.player.u ? 1 : -1;
          this.interactChest(chest);
        } else {
          this.state.player.destU = chest.u;
        }
        return;
      }
      const hit = this.renderer.hitTestEntity(e.clientX, e.clientY);
      if (hit) {
        this.audio.playSfx('ui');
        this.enterStageWithZoom(hit);
        return;
      }
      const targetU = this.renderer.screenXToU(e.clientX);
      this.state.player.destU = targetU;
    });

    // 近身入画按钮
    this.elInteract.addEventListener('click', () => {
      const near = this.getNearestRealm();
      if (near) this.enterStageWithZoom(near);
    });

    // 底部进度条点击快速定位（已解锁范围）
    this.elMinimapTrack.addEventListener('click', (e) => {
      const rect = this.elMinimapTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const targetU = Math.max(0.2, Math.min(REALMS.length - 0.2, ratio * REALMS.length));
      this.state.player.u = targetU;
      this.state.player.destU = null;
      this.audio.playSfx('cloud');
      this.syncHud();
    });

    // 法术按钮
    this.elSpellStrike.addEventListener('click', () => this.triggerStrike());
    this.elSpellCloud.addEventListener('click', () => this.toggleCloud());
    this.elSpellFlip.addEventListener('click', () => this.triggerFlip());
    this.elSpellEye.addEventListener('click', () => this.triggerFireEye());

    // 触控方向键
    const bindHold = (id, keyName) => {
      const el = document.getElementById(id);
      const start = (e) => { e.preventDefault(); this.keys[keyName] = true; };
      const stop = (e) => { e.preventDefault(); this.keys[keyName] = false; };
      el.addEventListener('pointerdown', start);
      el.addEventListener('pointerup', stop);
      el.addEventListener('pointerleave', stop);
      el.addEventListener('pointercancel', stop);
    };
    bindHold('pad-left', 'a');
    bindHold('pad-right', 'd');
    document.getElementById('pad-jump').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.triggerJump();
    });

    // 顶部抽屉按钮
    document.getElementById('btn-treasures').addEventListener('click', () => this.openTreasureDrawer());
    document.getElementById('btn-bag').addEventListener('click', () => this.openTreasureDrawer());
    document.getElementById('btn-scabs').addEventListener('click', () => this.openScabDrawer());
    document.getElementById('btn-clues').addEventListener('click', () => this.openClueDrawer());
    document.getElementById('btn-atlas').addEventListener('click', () => this.openAtlasDrawer());
    document.getElementById('btn-audio').addEventListener('click', () => this.openModal('audio-drawer'));
    document.getElementById('btn-help').addEventListener('click', () => this.openModal('help-drawer'));

    // 奇珍开箱仪式感特写卡关闭
    document.getElementById('btn-loot-claim').addEventListener('click', () => this.closeLootReveal());
    window.addEventListener('keydown', (e) => {
      if (!this.elLootOverlay.classList.contains('hidden') && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
        e.preventDefault();
        this.closeLootReveal();
      }
    });

    // 关闭所有模态抽屉
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.add('hidden');
      });
    });

    // 声律设置
    document.getElementById('vol-music').addEventListener('input', (e) => {
      this.audio.setMusicVolume(parseFloat(e.target.value));
    });
    document.getElementById('vol-sfx').addEventListener('input', (e) => {
      this.audio.setSfxVolume(parseFloat(e.target.value));
    });
    document.getElementById('toggle-lyrics').addEventListener('change', (e) => {
      this.lyricsEnabled = e.target.checked;
      this.elLyricBar.style.opacity = this.lyricsEnabled ? '1' : '0';
    });
    document.getElementById('btn-reset-save').addEventListener('click', () => {
      localStorage.removeItem(SAVE_KEY);
      this.state = createDefaultState();
      this.state.started = true;
      this.closeModal('audio-drawer');
      this.syncHud();
      this.showToast('长卷已归零，重新回到花果山仙石。');
    });

    // 结局操作按钮
    document.getElementById('btn-ending-roam').addEventListener('click', () => {
      this.closeEnding();
      this.showToast('十四境长卷已完全开放，可驾筋斗云自在漫游！');
    });
    document.getElementById('btn-ending-wuzhi').addEventListener('click', () => {
      this.closeEnding();
      this.jumpToRealm('wuzhi_mountain', true);
    });
    document.getElementById('btn-ending-lingshan').addEventListener('click', () => {
      this.closeEnding();
      this.jumpToRealm('lingshan', true);
    });
  }

  enterPlay(isFresh) {
    this.screen = 'play';
    this.elCover.classList.remove('active');
    this.elPlay.classList.add('active');
    this.renderer.resize();
    this.syncHud();
    this.pushNextLyric(true);
    // 音频是可选增强，设备禁用声音时也必须能够正常入卷。
    try {
      this.audio.start();
      this.audio.playSfx('stone_crack');
    } catch {
      // Continue silently when the browser cannot initialize audio.
    }

    // 新开局直接自动推镜展开“序幕 · 仙石崩裂”！
    if (isFresh && !this.state.completed.stone) {
      setTimeout(() => {
        this.enterStageWithZoom(REALMS[0]);
      }, 650);
    }
  }

  hasOpenModal() {
    return (
      !this.elEndingOverlay.classList.contains('hidden') ||
      !!document.querySelector('.modal-overlay:not(.hidden)')
    );
  }

  openModal(id) {
    this.audio.playSfx('ui');
    document.getElementById(id).classList.remove('hidden');
    if (id === 'audio-drawer') {
      const m = this.audio.getActiveStyle();
      [0, 1, 2].forEach((idx) => {
        document.getElementById(`arc-${idx + 1}`).classList.toggle('active', idx === m);
      });
    }
  }

  closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  /* ==================== 法术与移动 ==================== */
  triggerJump() {
    const p = this.state.player;
    if (p.onCloud || p.jumpY > 0.005) return;
    p.jumpVy = 0.62;
    this.audio.playSfx('flip');
  }

  triggerFlip() {
    const p = this.state.player;
    if (p.flipProgress > 0) return;
    p.flipProgress = 0.01;
    p.destU = null;
    this.audio.playSfx('flip');
    const wx = this.renderer.uToWorldX(p.u);
    const fy = this.renderer.getGroundY(p.u);
    this.renderer.addWorldBurst(wx, fy - 6, '#e6dcc5', 8);
  }

  triggerStrike() {
    if (this.screen !== 'play' || this.stage.active || this.zoomAnim || this.hasOpenModal()) {
      this.strikeBufferTimer = 0;
      return;
    }
    const p = this.state.player;
    if (p.strikeTimer > 0.12 || this.hitstopTimer > 0) {
      this.strikeBufferTimer = 0.22;
      return;
    }
    this.strikeBufferTimer = 0;
    const { hasRod } = getWukongAppearance(this.state);

    // 三段连招节奏：1横劈 → 2上挑 → 3旋棍暴长重击
    if (p.comboResetTimer > 0) {
      p.strikeCombo = (p.strikeCombo + 1) % 3;
    } else {
      p.strikeCombo = 0;
    }
    p.strikeDuration = p.strikeCombo === 2 && hasRod ? 0.62 : 0.46;
    p.strikeTimer = p.strikeDuration;
    p.comboResetTimer = 1.35;
    p.destU = null;

    // 挥棒/撑篙瞬间向前借力（在雾江段按 J 可大力撑篙逆流冲刺！）
    const inRaftRiver = !p.onCloud && p.u >= 2.04 && p.u <= 2.94;
    p.vx = p.facing * (inRaftRiver ? 0.42 : p.strikeCombo === 2 ? 0.34 : 0.22);

    this.audio.playSfx(hasRod ? 'cudgel' : inRaftRiver ? 'water' : 'flip');
    this.renderer.triggerShake(p.strikeCombo === 2 && hasRod ? 0.72 : 0.42);

    const floorY = this.renderer.getGroundY(p.u);
    const reach = hasRod ? (p.strikeCombo === 2 ? 0.17 : 0.13) : 0.09;
    const strikeWorldX = this.renderer.uToWorldX(p.u + p.facing * reach);
    this.renderer.addWorldBurst(
      strikeWorldX,
      floorY - this.renderer.height * (p.strikeCombo === 1 ? 0.14 : 0.08),
      p.strikeCombo === 2 ? '#9e4632' : '#3e5146',
      p.strikeCombo === 2 ? 22 : 14
    );

    // 1. 探查/启封附近【隐世奇遇秘宝匣】（隐匿需震显、封印需先灭妖、云端需驾筋斗云！）
    const hitRange = hasRod ? (p.strikeCombo === 2 ? 0.34 : 0.26) : 0.22;
    for (const chest of this.state.worldChests) {
      if (!chest.opened && Math.abs(chest.u - p.u) < hitRange) {
        this.interactChest(chest);
      }
    }

    // 2. 击飞附近巡游火灵/白骨妖影（暴击顿帧 + 爆装 + 连击飙升！）
    for (const mob of this.state.worldMobs) {
      if (!mob.alive) continue;
      if (Math.abs(mob.u - p.u) < hitRange) {
        this.smashMob(mob, hasRod ? p.strikeCombo : -1);
      }
    }

    // 3. 拥有金箍棒第3击（或芭蕉扇残风）时，释放横扫半屏的炽金旋风气浪！
    if (hasRod && p.strikeCombo === 2) {
      const hasFan = this.state.treasures.includes('tr_banana_fan');
      this.state.windWaves.push({
        u: p.u + p.facing * 0.14,
        dir: p.facing,
        speed: hasFan ? 1.55 : 1.15,
        life: hasFan ? 0.95 : 0.55
      });
    }

    // 4. 轻敲附近人物触发二次元彩蛋气泡反应！
    const near = this.getNearestRealm();
    if (near) {
      const spec = ENTITY_SPRITES[near.npc.type];
      if (spec?.poke) {
        this.state.pokeBubbles[near.id] = { text: spec.poke, timer: 4.5 };
        const ex = this.renderer.uToWorldX(near.npc.u);
        this.renderer.addWorldBurst(ex, floorY - this.renderer.height * 0.14, '#7ee3da', 12);
      }
    }
  }

  updateStrikeBuffer(dt) {
    if (this.screen !== 'play' || this.stage.active || this.zoomAnim || this.hasOpenModal()) {
      this.strikeBufferTimer = 0;
      return;
    }
    this.strikeBufferTimer = Math.max(0, (this.strikeBufferTimer || 0) - dt);
    if (this.strikeBufferTimer > 0 && this.state.player.strikeTimer <= 0.12 && this.hitstopTimer <= 0) {
      this.strikeBufferTimer = 0;
      this.triggerStrike();
    }
  }

  interactChest(chest) {
    if (chest.opened) return;
    const floorY = this.renderer.getGroundY(chest.u);
    const cx = this.renderer.uToWorldX(chest.u);

    // ① 隐匿秘宝：第一击先破除幻境惊现宝匣！
    if (chest.mode === 'hidden' && !chest.revealed) {
      chest.revealed = true;
      this.audio.playSfx('clue');
      this.renderer.triggerShake(0.6);
      this.renderer.addWorldBurst(cx, floorY - 34, '#ffe599', 26);
      this.renderer.addFloatingText(cx, floorY - 76, '✦ 识破隐匿！惊现秘宝匣！', '#fff2b0');
      return;
    }

    // ② 妖灵封印秘宝：守护妖灵未除前无法强开！
    if (chest.mode === 'sealed' && chest.sealed) {
      this.audio.playSfx('headband');
      this.renderer.triggerShake(0.4);
      this.renderer.addWorldBurst(cx, floorY - 34, '#e34b3b', 16);
      this.renderer.addFloatingText(cx, floorY - 76, '🔒 封印未破！先击退守护妖灵！', '#ff9e8e');
      return;
    }

    // ③ 云端天珍：必须驾起筋斗云（或在半空）方可摘取！
    if (chest.mode === 'sky' && !this.state.player.onCloud && this.state.player.jumpY < 0.12) {
      this.audio.playSfx('headband');
      this.renderer.addFloatingText(cx, floorY - 120, '☁ 高悬云端！按 Q 驾筋斗云可取！', '#9cf0e8');
      return;
    }

    this.openChest(chest);
  }

  openChest(chest) {
    if (chest.opened) return;
    chest.opened = true;
    this.hitstopTimer = 0.04;
    this.audio.playSfx('chest');
    this.renderer.triggerShake(0.95);
    const floorY = this.renderer.getGroundY(chest.u);
    const cx = this.renderer.uToWorldX(chest.u);
    this.renderer.addWorldBurst(cx, floorY - 32, '#ffe48c', 38);
    this.addCombo();
    const gained = this.addPower(chest.bonus, true);
    this.spawnLootFountain(chest.u, 6);
    // 弹出高仪式感金光开箱特写卡！
    this.showLootReveal({
      rarity: chest.rarity,
      title: `【${chest.name}】`,
      powerText: `道行暴涨 +${gained}`,
      desc: chest.story,
      sprite: chest.sprite
    });
  }

  smashMob(mob, comboHit = 0) {
    if (!mob.alive) return;
    mob.alive = false;
    mob.flyTimer = 0.85;
    mob.flyY = 0;
    mob.respawnTimer = 14;
    this.hitstopTimer = 0.035;
    this.audio.playSfx('crit');
    this.renderer.triggerShake(1.0);
    const floorY = this.renderer.getGroundY(mob.u);
    const mx = this.renderer.uToWorldX(mob.u);
    this.renderer.addWorldBurst(mx, floorY - this.renderer.height * 0.12, '#ff7a3d', 28);
    this.addCombo();
    const baseGain = comboHit === 2 ? 220 : 140;
    const gained = this.addPower(baseGain);
    const label =
      comboHit === 2
        ? `⚡ 如意暴击！道行 +${gained}`
        : comboHit >= 0
          ? `暴击秒杀！道行 +${gained}`
          : `猴拳击飞！道行 +${gained}`;
    this.renderer.addFloatingText(mx, floorY - this.renderer.height * 0.18, label, '#ffe89a');
    this.spawnLootFountain(mob.u, 3);

    // 击退守护妖灵后，震碎附近【封印秘宝匣】的猩红结界！
    for (const chest of this.state.worldChests) {
      if (!chest.opened && chest.sealed && Math.abs(chest.u - mob.u) < 0.55) {
        chest.sealed = false;
        const cx = this.renderer.uToWorldX(chest.u);
        this.audio.playSfx('fanfare');
        this.renderer.addWorldBurst(cx, floorY - 36, '#ffe599', 30);
        this.renderer.addFloatingText(cx, floorY - 82, '✦ 守护妖灵已破！秘宝封印解开！', '#fff0a8');
      }
    }
  }

  spawnLootFountain(u, count) {
    for (let i = 0; i < count; i++) {
      this.state.lootDrops.push({
        u,
        vu: (Math.random() - 0.5) * 0.42,
        y: 24 + Math.random() * 18,
        vy: 155 + Math.random() * 125,
        age: 0,
        kind: i % 2 === 0 ? 'peach' : 'gold'
      });
    }
  }

  addCombo() {
    this.state.combo = (this.state.combo || 0) + 1;
    this.state.comboTimer = 4.2;
    const c = this.state.combo;
    const mult = (1 + Math.min(2.0, (c - 1) * 0.15)).toFixed(1);
    const words = ['连击 · 破风', '连击 · 势不可挡', '连击 · 威震三界', '连击 · 齐天狂暴！'];
    const word = c >= 9 ? words[3] : c >= 6 ? words[2] : c >= 3 ? words[1] : words[0];

    this.elComboNum.textContent = String(c);
    this.elComboWord.textContent = word;
    this.elComboMult.textContent = `道行 ×${mult}`;
    this.elComboBadge.classList.remove('hidden');
    // 重触发弹性缩放动画
    this.elComboBadge.style.animation = 'none';
    void this.elComboBadge.offsetWidth;
    this.elComboBadge.style.animation = '';
  }

  addPower(baseAmount, silentRankBanner = false) {
    const comboMult = 1 + Math.min(2.0, Math.max(0, (this.state.combo || 0) - 1) * 0.15);
    const peachBonus = this.state.treasures.includes('tr_peach_core') ? 1.5 : 1.0;
    const total = Math.round(baseAmount * comboMult * peachBonus);
    this.state.power = (this.state.power || 100) + total;

    let newRankIdx = this.state.rankIndex || 0;
    for (let i = POWER_RANKS.length - 1; i >= 0; i--) {
      if (this.state.power >= POWER_RANKS[i].min) {
        newRankIdx = i;
        break;
      }
    }
    if (newRankIdx > (this.state.rankIndex || 0)) {
      this.state.rankIndex = newRankIdx;
      const rank = POWER_RANKS[newRankIdx];
      if (!silentRankBanner) {
        this.audio.playSfx('fanfare');
        this.renderer.triggerShake(0.95);
        this.showRewardBanner(
          '⚡ 境界突破 · 战力飙升',
          `晋升【${rank.title}】`,
          `当前道行 ${this.state.power} · 天地灵气尽归己用！`
        );
      }
    }
    this.syncHud();
    this.saveState();
    return total;
  }

  unlockTreasureForRealm(realmId) {
    const tr = TREASURES.find((t) => t.realmId === realmId);
    if (!tr || this.state.treasures.includes(tr.id)) return false;
    this.state.treasures.push(tr.id);
    this.state.power = (this.state.power || 100) + tr.power;
    for (let i = POWER_RANKS.length - 1; i >= 0; i--) {
      if (this.state.power >= POWER_RANKS[i].min) {
        this.state.rankIndex = Math.max(this.state.rankIndex || 0, i);
        break;
      }
    }
    const spriteMap = {
      tr_stone_core: { sheet: 'relics', col: 0, row: 1 },
      tr_king_seal: { sheet: 'relics', col: 0, row: 1 },
      tr_bodhi_heart: { sheet: 'relics', col: 1, row: 1 },
      tr_golden_cudgel: { sheet: 'dragonProps', col: 1, row: 0 },
      tr_brother_wine: { sheet: 'relics', col: 0, row: 0 },
      tr_peach_core: { sheet: 'relics', col: 1, row: 0 },
      tr_fire_eye: { sheet: 'relics', col: 0, row: 1 },
      tr_banana_fan: { sheet: 'relics', col: 1, row: 1 }
    };
    this.audio.playSfx('fanfare');
    this.renderer.triggerShake(0.85);
    this.showRewardBanner(
      `⚡ ${tr.reversal}`,
      `爆出${tr.rarity}【${tr.name}】`,
      `道行 +${tr.power} · ${tr.buff}`
    );
    this.showLootReveal({
      rarity: `⚡ ${tr.reversal}`,
      title: `【${tr.name}】`,
      powerText: `${tr.rarity} · 道行暴涨 +${tr.power}`,
      desc: tr.buff,
      sprite: spriteMap[tr.id] || { sheet: 'relics', col: 0, row: 0 }
    });
    return true;
  }

  showLootReveal({ rarity, title, powerText, desc, sprite }) {
    this.elLootRarity.textContent = rarity;
    this.elLootTitle.textContent = title;
    this.elLootPower.textContent = powerText;
    this.elLootDesc.textContent = desc;

    const c = this.elLootCanvas;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const g = ctx.createRadialGradient(120, 120, 12, 120, 120, 110);
    g.addColorStop(0, 'rgba(255, 232, 152, 0.55)');
    g.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(120, 120, 110, 0, Math.PI * 2);
    ctx.fill();

    if (sprite) {
      this.assets.drawSprite(ctx, sprite.sheet, sprite.col, sprite.row, 120, 212, 182, {
        shadow: false,
        glowColor: 'rgba(255, 224, 130, 0.75)'
      });
    }

    this.elLootOverlay.classList.remove('hidden');
  }

  closeLootReveal() {
    if (this.elLootOverlay.classList.contains('hidden')) return;
    this.elLootOverlay.classList.add('hidden');
    this.audio.playSfx('loot', 6);
    this.syncHud();
  }

  showRewardBanner(kicker, title, sub) {
    this.elRewardKicker.textContent = kicker;
    this.elRewardTitle.textContent = title;
    this.elRewardSub.textContent = sub;
    this.elRewardBanner.classList.remove('hidden');
    this.elRewardBanner.style.animation = 'none';
    void this.elRewardBanner.offsetWidth;
    this.elRewardBanner.style.animation = '';
    clearTimeout(this.rewardTimer);
    this.rewardTimer = setTimeout(() => {
      this.elRewardBanner.classList.add('hidden');
    }, 4200);
  }

  toggleCloud() {
    if (!this.state.unlockedSpells.cloud && this.state.endingsSeen.length === 0) {
      this.showToast('尚待灵台方寸山·斜月三星洞向菩提祖师悟得【筋斗云】！');
      return;
    }
    const p = this.state.player;
    p.onCloud = !p.onCloud;
    this.audio.playSfx('cloud');
    this.showToast(p.onCloud ? '驾起筋斗云！云下山河朦胧淡出，一日十万八千里。' : '按下云头，人间烟火重归清晰。');
    this.syncHud();
  }

  triggerFireEye() {
    if (!this.state.unlockedSpells.eye && this.state.endingsSeen.length === 0) {
      this.showToast('尚待兜率宫八卦炉中历经三昧真火，炼成【火眼金睛】！');
      return;
    }
    this.state.player.fireEyeTimer = 8.0;
    this.audio.playSfx('fire');
    this.showToast('火眼金睛已开！可窥破画外墨痕与画皮真相。');
    this.syncHud();
  }

  /* ==================== 镜头推近 → 展开全屏剧场 → 收卷回弹 ==================== */
  enterStageWithZoom(realm) {
    if (this.zoomAnim || this.stage.active) return;
    this.state.player.destU = null;

    // 聚焦到点击目标在屏幕上的位置
    const ex = this.renderer.uToWorldX(realm.npc.u) - this.renderer.cameraX;
    const ey = this.renderer.getGroundY(realm.npc.u) - this.renderer.height * realm.npc.scale * 0.45;
    this.renderer.zoomFocusX = Math.max(0.15, Math.min(0.85, ex / this.renderer.width));
    this.renderer.zoomFocusY = Math.max(0.2, Math.min(0.8, ey / this.renderer.height));

    this.zoomAnim = { phase: 'in', t: 0, dur: 0.48, realm };
  }

  handleStageClosed(realm, completed, endingId) {
    // 镜头从 1.85x 平滑拉回 1.0x
    this.zoomAnim = { phase: 'out', t: 0, dur: 0.42, realm };

    if (completed && realm) {
      this.state.completed[realm.id] = true;
      this.state.maxReachedIndex = Math.max(this.state.maxReachedIndex, Math.min(REALMS.length - 1, realm.index + 1));

      if (realm.stage.unlockSpell) {
        this.state.unlockedSpells[realm.stage.unlockSpell] = true;
      }
      if (realm.stage.scabId) {
        this.unlockScab(realm.stage.scabId);
      }
      if (realm.stage.equipHeadband) {
        this.state.hasHeadband = true;
      }
      if (realm.stage.revealPalmMinimap) {
        this.state.palmRevealed = true;
      }
      const gotTreasure = !endingId && this.unlockTreasureForRealm(realm.id);
      if (realm.stage.onCompleteToast && !endingId && !gotTreasure) {
        this.showToast(realm.stage.onCompleteToast);
      }
      if (!endingId) {
        this.spawnLootFountain(realm.npc.u, 5);
      }
      this.saveState();
      this.syncHud();
    }

    if (endingId) {
      this.openEnding(endingId);
    }
  }

  unlockClue(clueId) {
    if (!this.state.clues.includes(clueId)) {
      this.state.clues.push(clueId);
      this.saveState();
      this.syncHud();
    }
  }

  unlockScab(scabId) {
    if (!this.state.scabs.includes(scabId)) {
      this.state.scabs.push(scabId);
      this.audio.playSfx('scab');
    }
  }

  applyChoice(wildDelta, fateDelta) {
    this.state.wild = Math.max(0, this.state.wild + wildDelta);
    this.state.fate = Math.max(0, this.state.fate + fateDelta);
    this.saveState();
    this.syncHud();
  }

  getNearestRealm() {
    let best = null;
    let bestDist = 0.25;
    for (const r of REALMS) {
      const d = Math.abs(this.state.player.u - r.npc.u);
      if (d < bestDist) {
        bestDist = d;
        best = r;
      }
    }
    return best;
  }

  jumpToRealm(realmId, openImmediately = false) {
    const r = REALMS.find((x) => x.id === realmId);
    if (!r) return;
    this.state.player.u = Math.max(0.2, r.npc.u - 0.14);
    this.state.player.destU = null;
    this.state.player.facing = 1;
    this.syncHud();
    if (openImmediately) {
      setTimeout(() => this.enterStageWithZoom(r), 260);
    }
  }

  /* ==================== 主循环 ==================== */
  tick(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;

    if (this.screen === 'cover') {
      this.renderCoverCanvas(dt);
    } else if (this.screen === 'play') {
      this.updatePlay(dt);
      this.renderer.render(this.state, this.elapsed, dt);
      if (this.stage.active) {
        this.stage.updateAndRender(dt);
      }
    }

    requestAnimationFrame((t) => this.tick(t));
  }

  updatePlay(dt) {
    const p = this.state.player;
    if (this.zoomAnim || this.stage.active || this.hasOpenModal()) this.strikeBufferTimer = 0;

    // 推镜动画更新
    if (this.zoomAnim) {
      this.zoomAnim.t += dt;
      const ratio = Math.min(1, this.zoomAnim.t / this.zoomAnim.dur);
      const ease = ratio * ratio * (3 - 2 * ratio);
      if (this.zoomAnim.phase === 'in') {
        this.renderer.cameraZoom = 1 + ease * 0.85;
        if (ratio >= 1) {
          const targetRealm = this.zoomAnim.realm;
          this.zoomAnim = null;
          this.stage.open(targetRealm, this.state);
        }
      } else {
        this.renderer.cameraZoom = 1.85 - ease * 0.85;
        if (ratio >= 1) {
          this.renderer.cameraZoom = 1.0;
          this.zoomAnim = null;
        }
      }
      return;
    }

    if (this.stage.active || this.hasOpenModal()) return;

    // 打击顿帧微停，增强暴击肉感
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      this.updateStrikeBuffer(dt);
      return;
    }

    // 连击倒计时与音阶归位
    if (this.state.comboTimer > 0) {
      this.state.comboTimer -= dt;
      if (this.state.comboTimer <= 0) {
        this.state.combo = 0;
        this.state.lootPitch = 0;
        this.elComboBadge.classList.add('hidden');
      }
    }

    // 筋斗云平滑升降过渡（驱动下方模糊与雾层淡入淡出）
    const cloudTarget = p.onCloud ? 1 : 0;
    p.cloudBlend += (cloudTarget - p.cloudBlend) * Math.min(1, dt * 3.4);

    // 火眼金睛计时 & 挥棒冷却 & 气泡衰减
    if (p.fireEyeTimer > 0) {
      p.fireEyeTimer = Math.max(0, p.fireEyeTimer - dt);
      if (p.fireEyeTimer === 0) this.syncHud();
    }
    if (p.strikeTimer > 0) {
      p.strikeTimer = Math.max(0, p.strikeTimer - dt);
    }
    if (p.comboResetTimer > 0) {
      p.comboResetTimer = Math.max(0, p.comboResetTimer - dt);
    }
    this.updateStrikeBuffer(dt);
    for (const key of Object.keys(this.state.pokeBubbles)) {
      this.state.pokeBubbles[key].timer -= dt;
      if (this.state.pokeBubbles[key].timer <= 0) delete this.state.pokeBubbles[key];
    }

    // 更新巡游火灵、自动磁吸仙桃、弹跳战利品与芭蕉扇旋风气浪
    const floorY = this.renderer.getGroundY(p.u);
    const hasKingSeal = this.state.treasures.includes('tr_king_seal');
    const magnetRange = hasKingSeal ? 0.24 : 0.11;

    for (const orb of this.state.worldOrbs) {
      if (orb.collected) continue;
      const dist = Math.abs(orb.u - p.u);
      if (dist < magnetRange) {
        if (dist > 0.065) {
          orb.u += Math.sign(p.u - orb.u) * 0.65 * dt;
        } else {
          orb.collected = true;
          this.state.orbCount = (this.state.orbCount || 0) + 1;
          this.audio.playSfx('loot', this.state.lootPitch++);
          if (this.state.lootPitch > 7) this.state.lootPitch = 2;
          const gained = this.addPower(orb.kind === 'peach' ? 65 : 40);
          const ox = this.renderer.uToWorldX(orb.u);
          this.renderer.addWorldBurst(ox, floorY - this.renderer.height * orb.heightRatio, orb.kind === 'peach' ? '#ff9b8e' : '#ffe599', 16);
          this.renderer.addFloatingText(ox, floorY - this.renderer.height * (orb.heightRatio + 0.05), orb.kind === 'peach' ? `仙桃入口 +${gained}` : `灵韵 +${gained}`);
        }
      }
    }

    // 弹跳磁吸战利品（砸宝箱/打怪后喷出，0.28秒后自动高速吸进悟空体内！）
    for (let i = this.state.lootDrops.length - 1; i >= 0; i--) {
      const d = this.state.lootDrops[i];
      d.age += dt;
      if (d.age < 0.34) {
        d.u += d.vu * dt;
        d.y += d.vy * dt;
        d.vy -= 520 * dt;
        if (d.y < 14) {
          d.y = 14;
          d.vy *= -0.35;
        }
      } else {
        const pull = 7.5 * dt;
        d.u += (p.u - d.u) * Math.min(1, pull);
        d.y += (this.renderer.height * 0.09 - d.y) * Math.min(1, pull);
        if (Math.abs(d.u - p.u) < 0.05) {
          this.state.lootDrops.splice(i, 1);
          this.state.orbCount = (this.state.orbCount || 0) + 1;
          this.audio.playSfx('loot', this.state.lootPitch++);
          if (this.state.lootPitch > 7) this.state.lootPitch = 3;
          this.addPower(d.kind === 'peach' ? 45 : 30);
        }
      }
    }

    // 炽金旋风气浪推进（自动沿途扫飞妖怪与砸开宝箱！）
    for (let i = this.state.windWaves.length - 1; i >= 0; i--) {
      const wv = this.state.windWaves[i];
      wv.life -= dt;
      wv.u += wv.dir * wv.speed * dt;
      for (const mob of this.state.worldMobs) {
        if (mob.alive && Math.abs(mob.u - wv.u) < 0.14) this.smashMob(mob, 2);
      }
      for (const chest of this.state.worldChests) {
        if (!chest.opened && chest.mode !== 'sky' && Math.abs(chest.u - wv.u) < 0.14) this.interactChest(chest);
      }
      if (wv.life <= 0) this.state.windWaves.splice(i, 1);
    }

    // 翻跟斗或驾筋斗云也可触发附近可启秘宝（云端秘宝驾筋斗云一碰即得！）
    for (const chest of this.state.worldChests) {
      if (chest.opened) continue;
      if (chest.mode === 'sky' && p.onCloud && Math.abs(chest.u - p.u) < 0.14) {
        this.openChest(chest);
      } else if (p.flipProgress > 0 && chest.mode !== 'sky' && Math.abs(chest.u - p.u) < 0.14) {
        this.interactChest(chest);
      }
    }

    for (const mob of this.state.worldMobs) {
      if (mob.alive) {
        mob.u += mob.dir * 0.09 * dt;
        if (mob.u < mob.minU) mob.dir = 1;
        if (mob.u > mob.maxU) mob.dir = -1;
        if (p.flipProgress > 0 && Math.abs(mob.u - p.u) < 0.15) {
          this.smashMob(mob, 1);
        }
      } else if (mob.flyTimer > 0) {
        mob.flyTimer = Math.max(0, mob.flyTimer - dt);
        mob.u += p.facing * 0.75 * dt;
        mob.flyY += 0.42 * dt;
      } else if (mob.respawnTimer > 0) {
        mob.respawnTimer -= dt;
        if (mob.respawnTimer <= 0) {
          mob.alive = true;
          mob.flyY = 0;
          mob.u = (mob.minU + mob.maxU) * 0.5;
        }
      }
    }

    // 水平移动输入
    let moveDir = 0;
    if (this.keys.a || this.keys.arrowleft) moveDir -= 1;
    if (this.keys.d || this.keys.arrowright) moveDir += 1;

    const speedMult = this.state.treasures.includes('tr_stone_core') ? 1.18 : 1.0;
    const speed = (p.onCloud ? 0.96 : this.keys.shift ? 0.44 : 0.28) * speedMult;

    if (p.flipProgress > 0) {
      const prev = p.flipProgress;
      p.flipProgress += dt * 1.42;
      // 起跳与腾空段平滑加速，落地缓冲段柔和减速
      const speedCurve = p.flipProgress < 0.14 ? 0.18 : p.flipProgress < 0.86 ? 0.56 : 0.16;
      p.vx = p.facing * speedCurve;
      if (prev < 0.86 && p.flipProgress >= 0.86) {
        this.renderer.addWorldBurst(this.renderer.uToWorldX(p.u), this.renderer.getGroundY(p.u) - 4, '#dfd2b5', 10);
      }
      if (p.flipProgress >= 1) p.flipProgress = 0;
    } else if (moveDir !== 0) {
      p.destU = null;
      p.facing = moveDir;
      p.vx = smoothMoveVelocity(p.vx, moveDir * speed, dt);
    } else if (p.destU !== null) {
      const diff = p.destU - p.u;
      if (Math.abs(diff) < 0.015) {
        p.destU = null;
        p.vx = 0;
      } else {
        p.facing = diff > 0 ? 1 : -1;
        p.vx = smoothMoveVelocity(p.vx, p.facing * speed, dt);
      }
    } else {
      p.vx = smoothMoveVelocity(p.vx, 0, dt);
    }

    const inRaftRiver = !p.onCloud && p.u >= 2.06 && p.u <= 2.92;
    const riverCurrent = inRaftRiver ? -0.095 : 0; // 真实江水逆流：在雾江段不使劲划就会慢慢被急流冲退！

    const previousU = p.u;
    p.u = Math.max(0.14, Math.min(REALMS.length - 0.14, p.u + (p.vx + riverCurrent) * dt));
    if (inRaftRiver && p.u < 2.07 && moveDir <= 0 && p.destU === null) {
      p.u = 2.07; // 退至渡口岸边即止，不会冲回上一境
    }
    if (!p.onCloud && !inRaftRiver && p.jumpY <= 0 && !p.flipProgress) {
      p.walkPhase += Math.abs(p.u - previousU) * 28;
    }

    // 跳跃物理
    if (p.jumpY > 0 || p.jumpVy > 0) {
      p.jumpY += p.jumpVy * dt;
      p.jumpVy -= 1.85 * dt;
      if (p.jumpY <= 0) {
        p.jumpY = 0;
        p.jumpVy = 0;
      }
    }

    // 更新当前境域 & 乐章切换
    const rIdx = Math.max(0, Math.min(REALMS.length - 1, Math.floor(p.u)));
    if (rIdx !== this.currentRealmIdx) {
      this.currentRealmIdx = rIdx;
      this.syncHud();
      this.pushNextLyric(true);
    }

    // 更新底部进度条游标与近身入画按钮
    this.elMinimapCursor.style.left = `${(p.u / REALMS.length) * 100}%`;
    const near = this.getNearestRealm();
    if (near) {
      this.elInteract.classList.remove('hidden');
      this.elInteractText.textContent = near.npc.prompt;
    } else {
      this.elInteract.classList.add('hidden');
    }

    // 定时轮播歌词飘带
    this.lyricTimer += dt;
    if (this.lyricTimer >= 6.8) {
      this.lyricTimer = 0;
      this.pushNextLyric(false);
    }
  }

  syncHud() {
    const realm = REALMS[this.currentRealmIdx] || REALMS[0];
    const mov = MOVEMENTS[realm.movement];

    this.elRealmSeal.textContent = realm.seal;
    this.elRealmName.textContent = realm.name;
    this.elRealmMovement.textContent = mov.tag;
    this.elRealmDesc.textContent = realm.desc;

    const rank = POWER_RANKS[this.state.rankIndex || 0] || POWER_RANKS[0];
    if (this.elRankSeal) this.elRankSeal.textContent = rank.badge;
    if (this.elRankTitle) this.elRankTitle.textContent = rank.title;
    if (this.elPowerVal) this.elPowerVal.textContent = String(this.state.power || 100);

    this.elClueCount.textContent = String(this.state.clues.length);
    this.elScabCount.textContent = String(this.state.scabs.length);
    if (this.elTreasureCount) this.elTreasureCount.textContent = String(this.state.treasures.length);

    const total = Math.max(1, this.state.wild + this.state.fate);
    this.elBalanceFill.style.width = `${Math.round((this.state.wild / total) * 100)}%`;

    // 音乐按境域平滑切换乐章（非结局模式）
    if (this.elEndingOverlay.classList.contains('hidden')) {
      this.audio.setMovement(realm.movement);
    }

    // 佛掌暗纹进度条
    this.elMinimapPalm.classList.toggle('revealed', !!this.state.palmRevealed);
    this.elMinimapNodes.querySelectorAll('.minimap-dot').forEach((dot, idx) => {
      const r = REALMS[idx];
      dot.classList.toggle('done', !!this.state.completed[r.id]);
      dot.classList.toggle('current', idx === this.currentRealmIdx);
    });

    // 法术栏状态（未夺棒前显示猴拳/竹篙，夺棒后升级为金箍横扫）
    const { hasRod } = getWukongAppearance(this.state);
    const strikeNameEl = this.elSpellStrike?.querySelector('.spell-name');
    if (strikeNameEl) {
      const inRaft = this.state.player.u >= 2.02 && this.state.player.u <= 2.98;
      strikeNameEl.textContent = hasRod ? '金箍横扫' : inRaft ? '竹篙破浪' : '猴拳破风';
      this.elSpellStrike.title = `${strikeNameEl.textContent} (J)：${hasRod ? '挥棒' : inRaft ? '挥篙' : '挥拳'}互动`;
    }
    const cloudUnlocked = this.state.unlockedSpells.cloud || this.state.endingsSeen.length > 0;
    this.elSpellCloud.classList.toggle('locked', !cloudUnlocked);
    this.elSpellCloud.classList.toggle('active', this.state.player.onCloud);
    this.elSpellCloudSub.textContent = !cloudUnlocked ? '待悟' : this.state.player.onCloud ? '云中' : '腾云';

    const eyeUnlocked = this.state.unlockedSpells.eye || this.state.endingsSeen.length > 0;
    this.elSpellEye.classList.toggle('locked', !eyeUnlocked);
    this.elSpellEye.classList.toggle('active', this.state.player.fireEyeTimer > 0);
    this.elSpellEyeSub.textContent = !eyeUnlocked ? '待炼' : this.state.player.fireEyeTimer > 0 ? '破妄中' : '窥真';
  }

  pushNextLyric(reset) {
    if (!this.lyricsEnabled) return;
    const realm = REALMS[this.currentRealmIdx] || REALMS[0];
    const mov = MOVEMENTS[realm.movement];
    if (reset) this.lyricIndex = 0;
    const line = mov.lyrics[this.lyricIndex % mov.lyrics.length];
    this.lyricIndex++;

    this.elLyricLine.classList.remove('visible');
    setTimeout(() => {
      this.elLyricTag.textContent = `♪ ${mov.tag}`;
      this.elLyricLine.textContent = line;
      this.elLyricLine.classList.add('visible');
    }, 280);
  }

  showToast(msg) {
    this.elToast.textContent = msg;
    this.elToast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.elToast.classList.add('hidden');
    }, 3600);
  }

  /* ==================== 稀世法宝囊 ==================== */
  openTreasureDrawer() {
    this.openModal('treasure-drawer');
    const grid = document.getElementById('treasure-grid');
    grid.innerHTML = '';
    const rank = POWER_RANKS[this.state.rankIndex || 0] || POWER_RANKS[0];
    const nextRank = POWER_RANKS[(this.state.rankIndex || 0) + 1];
    document.getElementById('treasure-lead').textContent = nextRank
      ? `当前境界：【${rank.title}】 · 道行 ${this.state.power}（距下一重境界【${nextRank.title}】还差 ${Math.max(0, nextRank.min - this.state.power)} 道行）。砸秘宝匣、打飞妖灵、完成剧场高能反转皆可暴涨道行！`
      : `已臻绝顶境界：【${rank.title}】 · 道行 ${this.state.power}！三界神兵尽入囊中！`;

    TREASURES.forEach((tr) => {
      const owned = this.state.treasures.includes(tr.id);
      const card = document.createElement('div');
      card.className = `treasure-card ${owned ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="treasure-top">
          <span>${owned ? `✦ ${tr.rarity}` : '未获取'}</span>
          <span>道行 +${tr.power}</span>
        </div>
        <div class="treasure-name">${owned ? tr.name : '？？？ 稀世奇珍'}</div>
        <div class="treasure-buff">${owned ? tr.buff : '推进长卷完成对应境域的高能反转即可爆出此宝。'}</div>
        ${owned ? `<div class="treasure-reversal">⚡ ${tr.reversal}</div>` : ''}
      `;
      grid.appendChild(card);
    });
  }

  /* ==================== 金身血痂图鉴（可剥离金箔见血痂） ==================== */
  openScabDrawer() {
    this.openModal('scab-drawer');
    const list = document.getElementById('scab-list');
    list.innerHTML = '';

    SCABS.forEach((scab) => {
      const unlocked = this.state.scabs.includes(scab.id);
      const peeled = !!this.state.peeledScabs[scab.id];
      const item = document.createElement('div');
      item.className = `scab-item ${unlocked ? '' : 'locked'} ${peeled ? 'peeled' : ''}`;
      item.innerHTML = `
        <div class="scab-item-head">
          <span class="scab-item-title">${unlocked ? (peeled ? scab.bloodTitle : scab.goldTitle) : `${scab.part} · 尚未凝结`}</span>
          <span class="scab-badge">${!unlocked ? '未解锁' : peeled ? '血痂已现' : '点击剥开金甲'}</span>
        </div>
        <div class="scab-surface">${unlocked ? scab.goldDesc : '随长卷行进历经劫难后显现。'}</div>
        ${unlocked && peeled ? `<div class="scab-blood">🩸 ${scab.bloodDesc}</div>` : ''}
      `;
      if (unlocked) {
        item.addEventListener('click', () => {
          this.state.peeledScabs[scab.id] = !this.state.peeledScabs[scab.id];
          this.audio.playSfx('scab');
          this.saveState();
          this.openScabDrawer();
        });
      }
      list.appendChild(item);
    });

    this.drawScabFigureCanvas();
  }

  drawScabFigureCanvas() {
    const c = document.getElementById('scab-figure-canvas');
    const ctx = c.getContext('2d');
    const w = c.width;
    const h = c.height;
    ctx.clearRect(0, 0, w, h);

    // 佛光背轮
    const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, 150);
    g.addColorStop(0, 'rgba(244, 211, 138, 0.36)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // 渲染全新国风二次元【斗战胜佛·血痂金身】作为金身解剖基底
    const drawn = this.assets.drawSprite(ctx, 'mythic2d', 1, 1, w * 0.5, h * 0.94, h * 0.86, {
      shadow: false,
      glowColor: 'rgba(244, 188, 92, 0.55)'
    });
    if (!drawn) {
      ctx.fillStyle = '#25211d';
      ctx.beginPath();
      ctx.roundRect(w * 0.5 - 48, h * 0.27, 96, 155, 28);
      ctx.fill();
    }

    // 5 处甲片对应位置：未剥离泛金辉，剥离后绽出脉动暗红血痂光环
    let peeledCount = 0;
    SCABS.forEach((scab) => {
      const unlocked = this.state.scabs.includes(scab.id);
      const peeled = !!this.state.peeledScabs[scab.id];
      if (peeled) peeledCount++;
      const y = h * (scab.slotY + 0.14);

      ctx.save();
      if (unlocked && peeled) {
        const rg = ctx.createRadialGradient(w * 0.52, y, 4, w * 0.52, y, 34);
        rg.addColorStop(0, 'rgba(227, 52, 38, 0.88)');
        rg.addColorStop(0.55, 'rgba(168, 26, 20, 0.42)');
        rg.addColorStop(1, 'rgba(168, 26, 20, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(w * 0.52, y, 34, 0, Math.PI * 2);
        ctx.fill();
      } else if (unlocked) {
        ctx.strokeStyle = 'rgba(255, 224, 134, 0.78)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w * 0.52, y, 16, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });

    document.getElementById('scab-figure-caption').textContent =
      peeledCount > 0 ? `已剥离 ${peeledCount} 片金甲，见血痂真相` : '点击右侧甲片剥离金箔，见底下血痂';
  }

  /* ==================== 画外墨痕 & 目录 ==================== */
  openClueDrawer() {
    this.openModal('clue-drawer');
    const list = document.getElementById('clue-list');
    list.innerHTML = '';
    CLUES.forEach((clue) => {
      const found = this.state.clues.includes(clue.id);
      const card = document.createElement('div');
      card.className = `clue-card ${found ? '' : 'locked'}`;
      card.innerHTML = `
        <h3>${found ? `✦ ${clue.title}` : `？ 未识破的破绽（${clue.realm}）`}</h3>
        <p>${found ? clue.summary : '前往对应境域展开剧情，细察人物破绽即可记入档案。'}</p>
      `;
      list.appendChild(card);
    });
  }

  openAtlasDrawer() {
    this.openModal('atlas-drawer');
    const grid = document.getElementById('atlas-grid');
    grid.innerHTML = '';
    const freeAll = this.state.endingsSeen.length > 0;
    REALMS.forEach((r) => {
      const done = !!this.state.completed[r.id];
      const unlocked = freeAll || r.index <= this.state.maxReachedIndex || done;
      const btn = document.createElement('button');
      btn.className = `atlas-item ${done ? 'done' : ''} ${unlocked ? '' : 'locked'}`;
      btn.innerHTML = `
        <div class="atlas-item-top">
          <span>${r.seal} · ${MOVEMENTS[r.movement].name}</span>
          <span>${done ? '已入卷' : unlocked ? '可前往' : '待展开'}</span>
        </div>
        <div class="atlas-item-title">${r.shortName}</div>
        <div class="atlas-item-sub">${r.name}</div>
      `;
      if (unlocked) {
        btn.addEventListener('click', () => {
          this.closeModal('atlas-drawer');
          this.jumpToRealm(r.id, false);
          this.audio.playSfx('cloud');
        });
      }
      grid.appendChild(btn);
    });
  }

  /* ==================== 终章：完整乐章合流 & 四重开放结局 ==================== */
  openEnding(endingId) {
    const ending = ENDINGS[endingId] || ENDINGS.free;
    if (!this.state.endingsSeen.includes(ending.id)) {
      this.state.endingsSeen.push(ending.id);
    }
    this.state.unlockedSpells.cloud = true;
    this.state.unlockedSpells.eye = true;
    this.saveState();
    this.syncHud();

    document.getElementById('ending-seal').textContent = ending.seal;
    document.getElementById('ending-title').textContent = ending.title;
    document.getElementById('ending-subtitle').textContent = ending.subtitle;
    document.getElementById('ending-narrative').innerHTML = ending.narrative
      .split('\n\n')
      .map((p) => `<p style="margin-bottom:10px">${p}</p>`)
      .join('');

    const lyricsEl = document.getElementById('ending-lyrics');
    lyricsEl.innerHTML = ending.songStanzas
      .map(
        (st) => `
          <div class="ending-lyric-stanza">
            <strong>${st.title}</strong>
            <div>${st.text.replace(/\n/g, '<br/>')}</div>
          </div>
        `
      )
      .join('');

    const badgesEl = document.getElementById('ending-badges');
    badgesEl.innerHTML = `
      <span class="ending-badge">已解锁结局 ${this.state.endingsSeen.length}/4</span>
      <span class="ending-badge">画外墨痕 ${this.state.clues.length}/5</span>
      <span class="ending-badge">凝结血痂 ${this.state.scabs.length}/5</span>
      <span class="ending-badge">野性 ${this.state.wild} · 宿命 ${this.state.fate}</span>
    `;

    // 切换音乐到完整合流模式（矛盾 + 一天 + 放手 连成完整一首歌）
    this.audio.setMovement(3);
    this.endingTheme = ending.theme;
    this.elEndingOverlay.classList.remove('hidden');
    requestAnimationFrame(() => this.elEndingOverlay.classList.add('visible'));
    this.startEndingCanvas();
  }

  closeEnding() {
    this.elEndingOverlay.classList.remove('visible');
    setTimeout(() => {
      this.elEndingOverlay.classList.add('hidden');
      if (this.endingRaf) {
        cancelAnimationFrame(this.endingRaf);
        this.endingRaf = null;
      }
      this.syncHud();
    }, 400);
  }

  startEndingCanvas() {
    const c = this.elEndingCanvas;
    const ctx = c.getContext('2d');
    const draw = (ts) => {
      if (this.elEndingOverlay.classList.contains('hidden')) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const t = ts * 0.001;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const endingRealmMap = {
        free: 'waterfall',
        five_hundred: 'wuzhi_mountain',
        golden_scab: 'lingshan',
        scroll_keeper: 'stone'
      };
      const bgImg = this.assets.getRealmBg(endingRealmMap[this.endingTheme] || 'lingshan');
      const palettes = {
        free: ['#142830', '#3d6b66', '#f2cf82'],
        five_hundred: ['#161a20', '#3f4954', '#d9d4c5'],
        golden_scab: ['#1c130d', '#6e471b', '#f0be5e'],
        scroll_keeper: ['#101820', '#2b4f54', '#7ee3da']
      };
      const [c1, c2, c3] = palettes[this.endingTheme] || palettes.free;
      if (bgImg) {
        const scale = Math.max(w / bgImg.naturalWidth, h / bgImg.naturalHeight) * (1.06 + Math.sin(t * 0.25) * 0.02);
        const dw = bgImg.naturalWidth * scale;
        const dh = bgImg.naturalHeight * scale;
        ctx.drawImage(bgImg, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
        ctx.fillStyle = 'rgba(10, 12, 16, 0.46)';
        ctx.fillRect(0, 0, w, h);
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, c1);
        g.addColorStop(0.58, c2);
        g.addColorStop(1, c1);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // 飘动光尘 / 雪花 / 金箔
      for (let i = 0; i < 42; i++) {
        const px = ((i * 89 + t * (16 + (i % 5) * 6)) % (w + 60)) - 30;
        const py = ((i * 53 + Math.sin(t + i) * 35 + t * 22) % (h + 60)) - 30;
        ctx.fillStyle = c3;
        ctx.globalAlpha = 0.25 + 0.3 * Math.sin(t * 2 + i);
        ctx.beginPath();
        ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      this.endingRaf = requestAnimationFrame(draw);
    };
    this.endingRaf = requestAnimationFrame(draw);
  }

  /* ==================== 封面动态仙石画布 ==================== */
  initCoverCanvas() {
    this.coverCanvas = document.getElementById('cover-canvas');
    this.coverCtx = this.coverCanvas.getContext('2d');
  }

  renderCoverCanvas(dt) {
    const c = this.coverCanvas;
    const ctx = this.coverCtx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const t = this.elapsed;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#eee5cf';
    ctx.fillRect(0, 0, w, h);
    // 横卷完整铺陈，人物不再作为巨幅写实海报压住山水。
    if (this.coverImgEntry && this.coverImgEntry.loaded) {
      const img = this.coverImgEntry.img;
      const scale = Math.max(w / img.naturalWidth, h * 0.75 / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (w - dw) * 0.5 + Math.sin(t * 0.12) * 6, h - dh, dw, dh);
    }
    ctx.restore();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__xiyouGame = new GameApp();
});
