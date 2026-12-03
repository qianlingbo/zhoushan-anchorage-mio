/**
 * 全屏展开剧场导演 v3（实绘大景 + 国风二次元大比例对戏 + 六种专属画布直触互动小游戏）
 * 互动模式：
 * - timing_ring : 聚气破界节奏环（仙石崩裂 / 跃瀑 / 龙宫夺棒）
 * - bodhi_rhythm: 菩提三敲金印点破（三星三敲）
 * - combat_slash: 直触斩破火球与天兵（真火破炉 / 火焰山反目）
 * - palm_struggle: 拼死托举五指山角力（五指压山）
 * - lens_reveal : 移动火眼金睛破妄镜照出弱点并点击击破（三打白骨精）
 * - scab_peel   : 直接点击斗战胜佛身上甲片剥金见血（灵山真相）
 */

import { ENTITY_SPRITES, getWukongAppearance } from './art-assets.mjs?v=15';
import { drawInkLandscape } from './ink-landscape.mjs?v=10';
import { drawInkStrike } from './ink-combat.mjs?v=10';
import { createFateEmotion, triggerDefiance, updateFateEmotion, getEmotionPose, drawFateEmotion } from './fate-emotion.mjs?v=11';
import { hasStageChoice, getStageEntry, getStageOutcome, briefStageText } from './stage-action-flow.mjs?v=13';

const SCENE_MODE_MAP = {
  stone_birth: 'timing_ring',
  waterfall: 'timing_ring',
  raft: 'raft_current',
  dragon_palace: 'timing_ring',
  bodhi_knocks: 'bodhi_rhythm',
  furnace_battle: 'combat_slash',
  bull_betrayal: 'combat_slash',
  wuzhi_palm: 'palm_struggle',
  white_bone_split: 'lens_reveal',
  lingshan_finale: 'scab_peel'
};

// size 为石身高度，x/y 为落脚点；裂石仍沿原有出世进度分向两边。
export function drawInkBirthStone(ctx, x, y, size, split = 0) {
  const opening = Math.max(0, Math.min(1, split));
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(x + side * opening * size * 0.9, y - Math.sin(opening * Math.PI) * size * 0.26);
    ctx.rotate(side * opening * 0.3);
    ctx.scale(side * size, size);
    const silhouette = () => {
      ctx.beginPath();
      ctx.moveTo(-0.012, 0);
      ctx.bezierCurveTo(0.17, 0.015, 0.30, -0.015, 0.37, -0.08);
      ctx.lineTo(0.32, -0.20); ctx.lineTo(0.41, -0.32);
      ctx.bezierCurveTo(0.43, -0.45, 0.36, -0.49, 0.34, -0.60);
      ctx.lineTo(0.28, -0.66); ctx.lineTo(0.29, -0.77);
      ctx.bezierCurveTo(0.23, -0.85, 0.24, -0.91, 0.13, -0.96);
      ctx.lineTo(0.09, side < 0 ? -1.035 : -1.005);
      ctx.lineTo(0, -1); ctx.lineTo(0.027, -0.83);
      ctx.lineTo(-0.018, -0.69); ctx.lineTo(0.026, -0.52);
      ctx.lineTo(-0.016, -0.35); ctx.lineTo(0.015, -0.18);
      ctx.closePath();
    };
    silhouette();
    ctx.fillStyle = side < 0 ? '#999a7f' : '#b5ae8c';
    ctx.fill();
    ctx.save(); ctx.clip();
    // 淡赭与石绿罩染，留出纸白而非立体高光。
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(101,117,91,.13)' : 'rgba(206,187,143,.24)';
      ctx.beginPath();
      ctx.ellipse(0.10 + (i % 3) * 0.09, -0.14 - i * 0.15, 0.14, 0.19, i * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // 披麻皴：长短不一的纤细折笔取代硬质几何切面。
    for (let i = 0; i < 21; i++) {
      const sx = 0.035 + (i % 5) * 0.069;
      const sy = -0.08 - Math.floor(i / 5) * 0.21 - Math.sin(i * 2.3) * 0.025;
      ctx.strokeStyle = i % 3 ? 'rgba(63,75,60,.32)' : 'rgba(238,225,189,.62)';
      ctx.lineWidth = (i % 3 ? 0.004 : 0.006);
      ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(sx - 0.04, sy - 0.07, sx + 0.025, sy - 0.12, sx - 0.018, sy - 0.19);
      ctx.stroke();
    }
    for (let i = 0; i < 55; i++) {
      const mx = 0.025 + ((i * 37) % 31) / 100;
      const my = -0.035 - ((i * 17) % 96) / 100;
      ctx.fillStyle = i % 3 ? 'rgba(65,88,61,.24)' : 'rgba(72,74,55,.4)';
      ctx.beginPath(); ctx.ellipse(mx, my, 0.003 + (i % 3) * 0.002, 0.0025, i, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    silhouette(); ctx.strokeStyle = 'rgba(62,71,55,.7)'; ctx.lineWidth = 0.006; ctx.stroke();
    ctx.restore();
  }
}

export class StageDirector {
  constructor(audio, assets, callbacks) {
    this.audio = audio;
    this.assets = assets;
    this.callbacks = callbacks;

    this.overlay = document.getElementById('stage-overlay');
    this.canvas = document.getElementById('stage-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.elTag = document.getElementById('stage-chapter-tag');
    this.elTitle = document.getElementById('stage-title');
    this.elHint = document.getElementById('stage-hint-badge');
    this.elExit = document.getElementById('stage-exit-btn');

    this.elActionZone = document.getElementById('stage-action-zone');
    this.elActionBtn = document.getElementById('stage-action-btn');
    this.elActionLabel = document.getElementById('stage-action-label');
    this.elProgressWrap = document.getElementById('stage-progress-wrap');
    this.elProgressBar = document.getElementById('stage-progress-bar');
    this.elActionTip = document.getElementById('stage-action-tip');

    this.elSpeaker = document.getElementById('stage-speaker');
    this.elRole = document.getElementById('stage-speaker-role');
    this.elClueTag = document.getElementById('stage-clue-tag');
    this.elText = document.getElementById('stage-text');
    this.elChoices = document.getElementById('stage-choices');
    this.elDots = document.getElementById('stage-page-dots');
    this.elNext = document.getElementById('stage-next-btn');

    this.active = false;
    this.realm = null;
    this.beatIndex = 0;
    this.actionCount = 0;
    this.actionDone = false;
    this.choicePicked = false;
    this.pendingEnding = null;

    this.time = 0;
    this.shake = 0;
    this.flash = 0;
    this.mouseX = 0.5;
    this.mouseY = 0.5;
    this.sparks = [];
    this.popups = [];
    this.companionPanel = 0;

    // 小游戏专属动态状态
    this.ringPhase = 0;
    this.combatTargets = [];
    this.slashLines = [];
    this.palmEnergy = 0;
    this.scabNodes = [];
    this.lensTarget = { x: 0.72, y: 0.45, revealed: 0 };
    this.stoneBurstTime = 0;
    this.stoneShards = [];
    this.raftProgress = 0.2;
    this.raftRowAnim = 0;
    this.raftSplashes = [];

    this.bindEvents();
  }

  bindEvents() {
    this.elExit.addEventListener('click', () => this.close(false));
    this.elNext.addEventListener('click', () => this.advance());
    this.elActionBtn.addEventListener('click', () => this.handleAction(window.innerWidth * 0.5, window.innerHeight * 0.46, true));

    this.overlay.addEventListener('pointermove', (e) => {
      if (!this.active) return;
      this.mouseX = e.clientX / Math.max(1, window.innerWidth);
      this.mouseY = e.clientY / Math.max(1, window.innerHeight);
    });

    // 允许玩家直接在剧场画布上点击目标（火球、金印、血痂甲片、白骨弱点、聚气环）！
    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      const beat = this.currentBeat();
      if (!beat?.requireAction || this.actionDone) return;
      this.handleCanvasTap(e.clientX, e.clientY);
    });

    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      // 让按钮的 Enter/空格走浏览器原生点击，避免同一次按键推进两页。
      if ((e.key === ' ' || e.key === 'Enter') && e.target?.closest?.('button, input, select, textarea, [contenteditable="true"]')) return;
      if (e.key === 'Escape') {
        this.close(false);
      } else if (e.key === ' ' || e.key === 'Enter') {
        const beat = this.currentBeat();
        if (beat?.requireAction && !this.actionDone) {
          e.preventDefault();
          this.handleAction(window.innerWidth * 0.5, window.innerHeight * 0.46, true);
        } else if (!this.elNext.classList.contains('hidden')) {
          e.preventDefault();
          this.advance();
        }
      }
    });
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(window.innerWidth * dpr);
    this.canvas.height = Math.round(window.innerHeight * dpr);
  }

  open(realm, gameState) {
    this.cancelAutoFlow();
    clearTimeout(this.closeTimer);
    this.realm = realm;
    this.gameState = gameState;
    this.active = true;
    this.beatIndex = getStageEntry(realm.stage.beats);
    this.actionCount = 0;
    this.actionDone = false;
    this.choicePicked = false;
    this.pendingEnding = null;
    this.time = 0;
    this.shake = 0;
    this.flash = 0;
    this.sparks = [];
    this.popups = [];
    this.slashLines = [];
    this.companionPanel = 0;
    this.palmEnergy = 0;
    this.initMiniGameState(realm.stage.sceneType);

    this.resize();
    this.elTag.textContent = realm.stage.chapterTag;
    this.elTitle.textContent = realm.stage.title;
    this.elHint.textContent = realm.stage.hintBadge || '';

    this.overlay.classList.remove('hidden');
    const version = this.flowVersion;
    requestAnimationFrame(() => {
      if (!this.active || this.realm !== realm || this.flowVersion !== version) return;
      this.overlay.classList.add('visible');
      // 等对话框焦点隔离完成后再落到操作键，空格不能误按“返回”。
      this.focusCurrentControl();
    });
    this.audio.setStageMode(true);
    this.audio.playSfx('ui');

    this.renderBeat();
  }

  initMiniGameState(sceneType) {
    this.emotion = createFateEmotion(sceneType);
    this.ringPhase = 0;
    this.combatTargets = [];
    this.palmEnergy = 0;
    this.stoneBurstTime = 0;
    this.stoneShards = [];
    this.raftProgress = 0.22;
    this.raftRowAnim = 0;
    this.raftSplashes = [];
    this.lensTarget = { x: 0.74, y: 0.48, revealed: 0 };
    this.scabNodes = [
      { id: 0, rx: 0.77, ry: 0.38, label: '眼角焦痂', peeled: false },
      { id: 1, rx: 0.77, ry: 0.50, label: '双肩碎骨', peeled: false },
      { id: 2, rx: 0.77, ry: 0.62, label: '裂心袈裟', peeled: false }
    ];
    if (SCENE_MODE_MAP[sceneType] === 'combat_slash') {
      for (let i = 0; i < 3; i++) this.spawnCombatTarget();
    }
  }

  spawnCombatTarget() {
    const side = Math.random() > 0.5 ? 1 : -1;
    this.combatTargets.push({
      x: side > 0 ? 0.88 : 0.12,
      y: 0.28 + Math.random() * 0.34,
      vx: -side * (0.09 + Math.random() * 0.08),
      vy: (Math.random() - 0.5) * 0.05,
      r: 34,
      seed: Math.random() * 10
    });
  }

  close(completed) {
    if (!this.active) return;
    this.cancelAutoFlow();
    this.active = false;
    this.canvas.classList.remove('interactive-stage');
    this.overlay.classList.remove('visible');
    this.audio.setStageMode(false);
    const closedRealm = this.realm;
    const endingId = this.pendingEnding;
    const version = this.flowVersion;
    this.closeTimer = setTimeout(() => {
      if (this.flowVersion !== version || this.active) return;
      this.overlay.classList.add('hidden');
      this.callbacks.onStageClosed(closedRealm, completed, endingId);
    }, 420);
  }

  cancelAutoFlow() {
    this.flowVersion = (this.flowVersion || 0) + 1;
    clearTimeout(this.autoFlowTimer);
    this.autoFlowTimer = null;
  }

  scheduleAutoFlow(callback, delay) {
    this.cancelAutoFlow();
    const version = this.flowVersion;
    const realm = this.realm;
    this.autoFlowTimer = setTimeout(() => {
      if (!this.active || this.flowVersion !== version || this.realm !== realm) return;
      this.autoFlowTimer = null;
      callback();
    }, delay);
  }

  revealOutcome() {
    const outcome = getStageOutcome(this.realm.stage.beats, this.beatIndex);
    if (outcome.reveals.length && this.realm.stage.clueId) {
      this.callbacks.onDiscoverClue(this.realm.stage.clueId);
      this.audio.playSfx('clue');
    }
    if (outcome.index < 0) this.close(true);
    else {
      const next = this.realm.stage.beats[outcome.index];
      this.beatIndex = outcome.index;
      this.choicePicked = false;
      if (next.requireAction) { this.actionDone = false; this.actionCount = 0; }
      this.renderBeat();
    }
  }

  currentBeat() {
    return this.realm ? this.realm.stage.beats[this.beatIndex] : null;
  }

  currentMode() {
    return this.realm ? SCENE_MODE_MAP[this.realm.stage.sceneType] || 'tap' : 'tap';
  }

  focusCurrentControl() {
    const beat = this.currentBeat();
    if (beat?.requireAction && !this.actionDone) this.elActionBtn.focus({ preventScroll: true });
    else if (hasStageChoice(beat) && !this.choicePicked) this.elChoices.querySelector('button')?.focus({ preventScroll: true });
    else if (!this.elNext.classList.contains('hidden')) this.elNext.focus({ preventScroll: true });
  }

  renderBeat() {
    const stage = this.realm.stage;
    const beat = this.currentBeat();
    if (!beat) {
      this.close(true);
      return;
    }
    this.overlay.classList.toggle('action-led', !hasStageChoice(beat));

    this.elSpeaker.textContent = beat.speaker;
    this.elRole.textContent = beat.role || '';
    this.elText.textContent = beat.requireAction && stage.interaction && !this.actionDone
      ? stage.interaction.label : briefStageText(beat.text);
    if (beat.requireAction && !this.actionDone) this.elRole.textContent = '点击画面 · 行动推进';

    if (beat.revealClue && stage.clueId) {
      this.elClueTag.classList.remove('hidden');
      this.callbacks.onDiscoverClue(stage.clueId);
      this.audio.playSfx('clue');
    } else {
      this.elClueTag.classList.add('hidden');
    }

    this.elDots.innerHTML = '';
    stage.beats.forEach((item, idx) => {
      if (!item.requireAction && !hasStageChoice(item)) return;
      const dot = document.createElement('span');
      dot.className = 'page-dot' + (idx === this.beatIndex ? ' active' : '');
      this.elDots.appendChild(dot);
    });

    if (beat.requireAction && !this.actionDone && stage.interaction) {
      const act = stage.interaction;
      const mode = this.currentMode();
      this.elActionZone.classList.remove('hidden');
      this.elActionLabel.textContent = act.label;
      this.elActionTip.textContent = this.getModeTip(mode, act.tip);
      this.elProgressWrap.classList.toggle('hidden', act.target <= 1 && mode !== 'palm_struggle');
      this.elProgressBar.style.width = `${(this.actionCount / act.target) * 100}%`;
      this.elNext.classList.add('hidden');
      this.canvas.classList.add('interactive-stage');
    } else {
      this.elActionZone.classList.add('hidden');
      this.elNext.classList.remove('hidden');
      this.canvas.classList.remove('interactive-stage');
    }

    this.elChoices.innerHTML = '';
    const choices = beat.dynamicFinalChoices ? this.buildFinalChoices() : beat.choices;
    if (choices && !this.choicePicked) {
      this.elChoices.classList.remove('hidden');
      this.elNext.classList.add('hidden');
      choices.forEach((ch) => {
        const btn = document.createElement('button');
        const cls = ch.styleClass || (ch.wild > ch.fate ? 'choice-wild' : 'choice-fate');
        btn.className = `choice-btn ${cls}`;
        btn.innerHTML = `<span class="choice-title">${ch.title}</span><span class="choice-sub">${ch.sub}</span>`;
        btn.addEventListener('click', () => this.pickChoice(ch));
        this.elChoices.appendChild(btn);
      });
    } else {
      this.elChoices.classList.add('hidden');
      const isLast = this.beatIndex >= stage.beats.length - 1;
      this.elNext.textContent = isLast ? '收卷 · 回到长卷 →' : '继续 →';
    }
    this.focusCurrentControl();
  }

  getModeTip(mode, fallback) {
    switch (mode) {
      case 'timing_ring':
        return '在金色灵气环收缩进光圈瞬间点击画面或按空格，触发【完美破界】！';
      case 'raft_current':
        return '江水汹涌逆流！连续快速点击（或连按空格）使劲撑篙破浪，停手会被冲退！';
      case 'bodhi_rhythm':
        return '按顺序点击菩提祖师身旁亮起的【一】【二】【三】道韵金印（或按空格）';
      case 'combat_slash':
        return '直接点击画面中飞来的三昧火灵将其一棒斩碎！（或按空格自动挥棒）';
      case 'palm_struggle':
        return '连续狂点或连按空格向上撑住遮天如来巨掌！';
      case 'lens_reveal':
        return '移动鼠标用【火眼破妄镜】照出白骨弱点后直接点击挥棒！（或点击上方按钮）';
      case 'scab_peel':
        return '直接点击右侧斗战胜佛身上的三处发光金甲，亲手剥开见血痂！';
      default:
        return fallback;
    }
  }

  handleCanvasTap(clientX, clientY) {
    const mode = this.currentMode();
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (mode === 'combat_slash') {
      // 检查是否直接点中飞来火球
      let hitIdx = -1;
      let bestDist = 78;
      this.combatTargets.forEach((t, idx) => {
        const d = Math.hypot(t.x * w - clientX, t.y * h - clientY);
        if (d < bestDist) {
          bestDist = d;
          hitIdx = idx;
        }
      });
      if (hitIdx >= 0) {
        const target = this.combatTargets.splice(hitIdx, 1)[0];
        this.addSlash(target.x * w, target.y * h);
        this.spawnCombatTarget();
        this.handleAction(target.x * w, target.y * h, false, 1, '一棒击碎！');
      } else {
        this.addSlash(clientX, clientY);
        this.handleAction(clientX, clientY, false, 1, '金箍横扫！');
      }
      return;
    }

    if (mode === 'scab_peel') {
      // 点击对应血痂节点
      let target = this.scabNodes.find((n) => !n.peeled && Math.hypot(n.rx * w - clientX, n.ry * h - clientY) < 62);
      if (!target) target = this.scabNodes.find((n) => !n.peeled);
      if (target) {
        target.peeled = true;
        this.handleAction(target.rx * w, target.ry * h, false, 1, `剥离 · ${target.label}`);
      }
      return;
    }

    if (mode === 'lens_reveal') {
      this.addSlash(clientX, clientY);
      this.lensTarget = { x: 0.66 + Math.random() * 0.16, y: 0.36 + Math.random() * 0.24, revealed: 0 };
      this.handleAction(clientX, clientY, false, 1, '火眼击破画皮！');
      return;
    }

    this.handleAction(clientX, clientY, false);
  }

  addSlash(x, y) {
    const ang = -0.6 + Math.random() * 1.2;
    this.slashLines.push({ x, y, ang, life: 0.35, maxLife: 0.35 });
  }

  addPopup(x, y, text, color = '#ffe599') {
    this.popups.push({ x, y, text, color, life: 1.0, maxLife: 1.0 });
  }

  buildFinalChoices() {
    const clueCount = this.gameState.clues.length;
    const list = [
      {
        title: '砸碎卷轴边界 · 回花果山自由自在',
        sub: '结局一《大圣自在》· 撕碎金箍与袈裟，爽快破局，做回齐天大圣',
        styleClass: 'choice-wild',
        wild: 3,
        fate: 0,
        triggerEnding: 'free',
        reply: '金箍棒挥向天幕尽头！卷轴纸面轰然撕裂，花果山的海风吹散了满寺香火——这一次，谁也别想再替你写剧本。'
      },
      {
        title: '回望五指山 · 甘守那块石头五百年',
        sub: '结局二《五百年石》· 放下反抗也放下执念，从石头来，回石头去',
        styleClass: 'choice-fate',
        wild: 0,
        fate: 2,
        triggerEnding: 'five_hundred',
        reply: '你松开双手，仿佛听见五百年风雪重新落在耳畔。原来一天就是一生，安静守着一块石头，也是一种放手。'
      },
      {
        title: '披上血痂袈裟 · 成就斗战胜佛金身',
        sub: '结局三《血痂金身》· 把所有伤痕封进金甲，坐上莲台成为另一尊石头',
        styleClass: 'choice-fate',
        wild: 0,
        fate: 3,
        triggerEnding: 'golden_scab',
        reply: '金色袈裟覆上双肩，每一块血痂瞬间合拢成耀眼金甲。万佛齐诵，从此三界再无顽石。'
      }
    ];

    if (clueCount >= 5) {
      list.unshift({
        title: '✦ 亮出五处画外墨痕 · 夺过老猴手中的笔',
        sub: '隐藏真结局《执卷人》· 集齐全部 5 处破绽解锁！拆穿幕后推手，改写长卷',
        styleClass: 'choice-truth',
        wild: 2,
        fate: 2,
        triggerEnding: 'scroll_keeper',
        reply: '你一一指破老猴、菩提、龙王、蟠桃园与八卦炉的破绽！老猴在金光中褪去猴皮，化作一支悬空墨笔落入你掌中。'
      });
    } else {
      list.push({
        title: `【未解锁】质问老猴幕后真相（画外墨痕 ${clueCount}/5）`,
        sub: '开启火眼金睛或重访前卷找齐 5 处破绽后，可解锁隐藏真结局《执卷人》',
        styleClass: 'choice-truth',
        lockedHint: true
      });
    }
    return list;
  }

  pickChoice(ch) {
    if (this.choicePicked) return;
    if (ch.lockedHint) {
      this.audio.playSfx('headband');
      this.callbacks.onToast('尚缺画外墨痕线索，可先体验其他结局，或通过目录重访收集！');
      return;
    }
    this.choicePicked = true;
    this.audio.playSfx(ch.triggerEnding === 'free' ? 'cudgel' : ch.triggerEnding === 'scroll_keeper' ? 'clue' : 'scab');
    this.callbacks.onApplyChoice(ch.wild || 0, ch.fate || 0);
    if (ch.triggerEnding) this.pendingEnding = ch.triggerEnding;
    this.elText.textContent = briefStageText(ch.reply);
    this.elChoices.classList.add('hidden');
    this.elNext.classList.add('hidden');
    this.flash = 0.65;
    this.scheduleAutoFlow(() => this.close(true), 1200);
  }

  handleAction(x = window.innerWidth * 0.5, y = window.innerHeight * 0.46, fromButton = false, forceGain = null, customPopup = null) {
    const stage = this.realm.stage;
    const act = stage.interaction;
    if (!act || this.actionDone) return;

    const mode = this.currentMode();
    let gain = forceGain ?? 1;
    let popupText = customPopup;

    if (mode === 'timing_ring') {
      // 聚气环最佳节奏判定区（0.55..0.88）
      const ringPos = (this.ringPhase % 1);
      if (ringPos >= 0.52 && ringPos <= 0.90) {
        gain = 2;
        popupText = '✦ 完美破界！';
      } else {
        popupText = '灵气震荡';
      }
    } else if (mode === 'scab_peel' && fromButton) {
      const nextNode = this.scabNodes.find((n) => !n.peeled);
      if (nextNode) {
        nextNode.peeled = true;
        x = nextNode.rx * window.innerWidth;
        y = nextNode.ry * window.innerHeight;
        popupText = `剥离 · ${nextNode.label}`;
      }
    } else if (mode === 'combat_slash' && fromButton && this.combatTargets.length > 0) {
      const t = this.combatTargets.shift();
      x = t.x * window.innerWidth;
      y = t.y * window.innerHeight;
      this.addSlash(x, y);
      this.spawnCombatTarget();
      popupText = '一棒斩碎！';
    } else if (mode === 'raft_current') {
      // 使劲撑篙向前冲破逆流！
      this.raftProgress = Math.min(1, this.raftProgress + 0.19);
      this.raftRowAnim = 1.0;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const bx = w * (0.2 + this.raftProgress * 0.56);
      const by = h * 0.78;
      for (let i = 0; i < 12; i++) {
        this.raftSplashes.push({
          x: bx - 40 + (Math.random() - 0.5) * 35,
          y: by + 10,
          vx: -120 - Math.random() * 140,
          vy: -80 - Math.random() * 140,
          r: 3 + Math.random() * 4.5,
          life: 0.65
        });
      }
      this.shake = 0.55;
      this.audio.playSfx('water');
      this.addPopup(bx + 20, by - 140, this.raftProgress >= 0.85 ? '冲破大雾！' : '奋力撑篙！', '#c8f0ff');
      this.elProgressBar.style.width = `${Math.round(this.raftProgress * 100)}%`;
      if (this.raftProgress >= 1) {
        this.actionCount = act.target;
      } else {
        return;
      }
    } else if (mode === 'palm_struggle') {
      this.palmEnergy = Math.min(1, this.palmEnergy + 0.24);
      popupText = this.actionCount >= act.target - 1 ? '力竭山落……' : '撑住天穹！';
    }

    this.actionCount = Math.min(act.target, this.actionCount + gain);
    triggerDefiance(this.emotion);
    this.shake = gain >= 2 ? 1.35 : 0.95;
    this.flash = gain >= 2 ? 0.65 : 0.42;
    this.spawnSparks(x, y, gain >= 2 ? 36 : 22);
    if (popupText) this.addPopup(x, y - 24, popupText, gain >= 2 ? '#fff2b0' : '#ffd280');

    switch (stage.sceneType) {
      case 'stone_birth':
        this.audio.playSfx(this.actionCount >= act.target ? 'stone_explode' : 'stone_crack');
        break;
      case 'waterfall':
      case 'raft':
        this.audio.playSfx('water');
        break;
      case 'bodhi_knocks':
        this.audio.playSfx('knock');
        this.elActionTip.textContent = `第 ${this.actionCount} 敲——${['一敲断尘念', '二敲破顽愚', '三敲暗指三更从后门入！'][this.actionCount - 1] || ''}`;
        break;
      case 'dragon_palace':
        this.audio.playSfx('cudgel');
        break;
      case 'brotherhood':
        this.audio.playSfx('ui');
        break;
      case 'peach_garden':
        this.audio.playSfx('clue');
        break;
      case 'furnace_battle':
      case 'bull_betrayal':
        this.audio.playSfx('fire');
        break;
      case 'wuzhi_palm':
        this.audio.playSfx('palm');
        break;
      case 'tang_monk':
        this.audio.playSfx('cloud');
        break;
      case 'companions_triptych':
        this.companionPanel = this.actionCount;
        this.audio.playSfx('ui');
        this.elActionTip.textContent = ['高老庄 · 猪八戒提耙同行', '流沙河 · 沙和尚解下旧怨', '鹰愁涧 · 白龙卸角引渡'][this.actionCount - 1] || '';
        break;
      case 'white_bone_split':
        this.audio.playSfx('headband');
        this.elActionTip.textContent = ['第一棒：村姑化青烟，紧箍初勒渗血！', '第二棒：老妇现白骨，唐僧怒念真言！', '第三棒：白骨夫人现原形，一纸贬书落！'][this.actionCount - 1] || '';
        break;
      case 'lingshan_finale':
        this.audio.playSfx('scab');
        this.elActionTip.textContent = ['金箔剥落一层：显出八卦炉焦眼血痂', '金箔再剥一层：显出五指山与火焰山裂心痂', '金身尽褪：原来整件袈裟皆是血痂所铸！'][this.actionCount - 1] || '';
        break;
      default:
        this.audio.playSfx('ui');
    }

    this.elProgressBar.style.width = `${Math.min(100, (this.actionCount / act.target) * 100)}%`;

    if (this.actionCount >= act.target) {
      this.actionDone = true;
      this.flash = 0.92;
      this.canvas.classList.remove('interactive-stage');
      this.spawnSparks(window.innerWidth * 0.5, window.innerHeight * 0.44, 56);
      if (stage.sceneType === 'stone_birth') {
        this.stoneBurstTime = 0.001;
        this.stoneShards = Array.from({ length: 18 }, (_, i) => {
          const ang = -Math.PI * 0.92 + (i / 17) * Math.PI * 0.84 + (Math.random() - 0.5) * 0.25;
          const spd = 210 + Math.random() * 340;
          return {
            x: window.innerWidth * 0.54,
            y: window.innerHeight * 0.52,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 90,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 12,
            size: 14 + Math.random() * 24
          };
        });
      }
      const reversalMap = {
        stone_birth: '⚡ 天降异象 · 顽石破空！',
        waterfall: '✦ 跃瀑惊众 · 逆袭称王！',
        raft: '✦ 破浪穿雾 · 孤筏渡海！',
        bodhi_knocks: '✦ 悟透三敲 · 得筋斗云！',
        dragon_palace: '⚡ 龙宫打脸 · 神针认主！',
        brotherhood: '✦ 七圣齐聚 · 豪气冲霄！',
        peach_garden: '🔥 当众掀桌 · 戳穿暗账！',
        furnace_battle: '⚡ 反蹬丹炉 · 横扫天兵！',
        wuzhi_palm: '✦ 掌中长卷 · 宿命显形！',
        tang_monk: '✦ 五百年雪尽 · 破山而出！',
        companions_triptych: '✦ 师徒归位 · 西行启程！',
        bull_betrayal: '🔥 力破三昧火 · 情义两难！',
        white_bone_split: '⚡ 三棒破画皮 · 火眼辨真！',
        lingshan_finale: '✦ 金甲剥尽 · 血痂真相！'
      };
      const stamp = reversalMap[stage.sceneType];
      if (stamp) {
        this.addPopup(window.innerWidth * 0.5, window.innerHeight * 0.36, stamp, '#fff3b8');
        this.audio.playSfx('fanfare');
      }
      this.elSpeaker.textContent = '孙悟空';
      this.elRole.textContent = '行动已成';
      this.elText.textContent = stamp || '此境已破。';
      this.elActionZone.classList.add('hidden');
      this.elNext.classList.add('hidden');
      this.scheduleAutoFlow(() => this.revealOutcome(), stage.sceneType === 'stone_birth' ? 1500 : 1000);
    }
  }

  advance() {
    if (!this.active) return;
    if (hasStageChoice(this.currentBeat()) && !this.choicePicked) return;
    if (this.currentBeat()?.requireAction && !this.actionDone) return;
    this.cancelAutoFlow();
    this.audio.playSfx('ui');
    if (this.choicePicked) this.close(true);
    else this.revealOutcome();
  }

  spawnSparks(x, y, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 90 + Math.random() * 290;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        life: 0.55 + Math.random() * 0.75,
        maxLife: 1.3,
        size: 2 + Math.random() * 4.2,
        color: Math.random() > 0.35 ? '#f8d888' : '#e64c32'
      });
    }
  }

  drawCoverBackdrop(ctx, img, w, h, zoom = 1.08, px = 0, py = 0) {
    if (!img) return;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, (w - dw) * 0.5 + px, (h - dh) * 0.5 + py, dw, dh);
  }

  updateAndRender(dt) {
    if (!this.active || !this.realm) return;
    this.time += dt;
    updateFateEmotion(this.emotion, dt);
    this.ringPhase += dt * 0.82;
    this.shake = Math.max(0, this.shake - dt * 3.4);
    this.flash = Math.max(0, this.flash - dt * 2.2);
    this.palmEnergy = Math.max(0, this.palmEnergy - dt * 0.14);

    // 更新火球目标移动 & 逆流竹筏水流退推物理 & 仙石爆裂跃出计时
    const beat = this.currentBeat();
    const isInteracting = !!(beat?.requireAction && !this.actionDone);
    if (this.stoneBurstTime > 0) {
      this.stoneBurstTime += dt;
      for (const sh of this.stoneShards) {
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        sh.vy += 420 * dt;
        sh.rot += sh.vrot * dt;
      }
    }
    if (this.raftRowAnim > 0) {
      this.raftRowAnim = Math.max(0, this.raftRowAnim - dt * 2.8);
    }
    for (let i = this.raftSplashes.length - 1; i >= 0; i--) {
      const sp = this.raftSplashes[i];
      sp.life -= dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 380 * dt;
      if (sp.life <= 0) this.raftSplashes.splice(i, 1);
    }
    if (isInteracting && this.currentMode() === 'raft_current') {
      // 真实江水逆流：不使劲划就会被急流往后冲退！
      const surge = 0.11 + 0.045 * Math.max(0, Math.sin(this.time * 2.4));
      this.raftProgress = Math.max(0.05, this.raftProgress - surge * dt);
      this.elProgressBar.style.width = `${Math.round(this.raftProgress * 100)}%`;
      if (this.raftProgress < 0.14) {
        this.elActionTip.textContent = '⚠ 急流正在把竹筏往回冲！快连续点击或连按空格使劲撑篙！';
      } else {
        this.elActionTip.textContent = '江水逆流急涌！继续连点 / 按空格奋力撑篙冲向对岸仙山！';
      }
    }
    if (isInteracting && this.currentMode() === 'combat_slash') {
      for (const t of this.combatTargets) {
        t.x += t.vx * dt;
        t.y += t.vy * dt + Math.sin(this.time * 4 + t.seed) * 0.03 * dt;
        if (t.x < 0.08 || t.x > 0.92) t.vx *= -1;
        if (t.y < 0.24 || t.y > 0.64) t.vy *= -1;
      }
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ctx = this.ctx;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sx = (Math.random() - 0.5) * this.shake * 16;
    const sy = (Math.random() - 0.5) * this.shake * 14;
    const px = (this.mouseX - 0.5) * -22;
    const py = (this.mouseY - 0.5) * -14;
    ctx.translate(sx, sy);

    const progress = this.realm.stage.interaction
      ? Math.min(1, this.actionCount / this.realm.stage.interaction.target)
      : 1;

    this.drawPaintedStage(ctx, w, h, this.realm.stage.sceneType, progress, px, py);

    if (isInteracting) {
      this.drawMiniGameLayer(ctx, w, h, this.currentMode(), progress);
    }

    // 棒势以浓墨、飞白与朱砂收笔，不再叠加写实金属贴图或光晕。
    for (let i = this.slashLines.length - 1; i >= 0; i--) {
      const sl = this.slashLines[i];
      sl.life -= dt;
      if (sl.life <= 0) {
        this.slashLines.splice(i, 1);
        continue;
      }
      const prog = 1 - sl.life / sl.maxLife;
      ctx.save();
      ctx.translate(sl.x, sl.y);
      ctx.rotate(sl.ang + prog * 0.9);
      ctx.globalAlpha = Math.min(1, (sl.life / sl.maxLife) * 1.35);
      ctx.strokeStyle = '#343e34';
      ctx.lineWidth = 12 * (sl.life / sl.maxLife);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, 96 + prog * 30, -1.1, 0.9);
      ctx.stroke();
      ctx.strokeStyle = '#eee3c9';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 97 + prog * 30, -0.95, 0.65);
      ctx.stroke();
      ctx.strokeStyle = '#9d4939';
      ctx.lineWidth = 2.5 * (sl.life / sl.maxLife);
      ctx.beginPath();
      ctx.arc(0, 0, 105 + prog * 30, -0.85, 0.5);
      ctx.stroke();
      ctx.restore();
    }

    // 粒子火花
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 260 * dt;
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = i % 4 === 0 ? '#9b4937' : '#455044';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 浮动判定字
    ctx.font = '700 20px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        this.popups.splice(i, 1);
        continue;
      }
      pop.y -= 42 * dt;
      ctx.globalAlpha = Math.min(1, pop.life * 1.6);
      ctx.fillStyle = '#873c2f';
      ctx.shadowColor = '#eee3c9';
      ctx.shadowBlur = 3;
      ctx.fillText(pop.text, pop.x, pop.y);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (this.flash > 0.01) {
      ctx.fillStyle = `rgba(255, 232, 175, ${(this.flash * 0.44).toFixed(3)})`;
      ctx.fillRect(-30, -30, w + 60, h + 60);
    }

    ctx.restore();
  }

  drawMiniGameLayer(ctx, w, h, mode, p) {
    const cx = w * 0.5;
    const cy = h * 0.48;
    const t = this.time;

    ctx.save();
    if (mode === 'timing_ring') {
      const ringPos = this.ringPhase % 1;
      const outerR = 128 - ringPos * 88;
      const inSweet = ringPos >= 0.52 && ringPos <= 0.90;

      // 目标金圈
      ctx.strokeStyle = inSweet ? '#963f30' : 'rgba(66,77,56,.5)';
      ctx.lineWidth = inSweet ? 4 : 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 56, 0, Math.PI * 2);
      ctx.stroke();

      // 收缩灵气环
      ctx.strokeStyle = inSweet ? '#963f30' : '#58634c';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(24, outerR), 0, Math.PI * 2);
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = inSweet ? '#963f30' : '#414d39';
      ctx.font = '700 14px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText(inSweet ? '✦ 此刻点击 · 完美破界' : '待灵环缩入金圈', cx, cy + 84);
    } else if (mode === 'bodhi_rhythm') {
      const seals = ['一', '二', '三'];
      seals.forEach((glyph, idx) => {
        const sx = cx + (idx - 1) * 105;
        const sy = cy + Math.sin(t * 3 + idx) * 8;
        const done = this.actionCount > idx;
        const isCurrent = this.actionCount === idx;
        ctx.fillStyle = done ? '#8a9b7d' : isCurrent ? '#984633' : '#ded6bc';
        ctx.strokeStyle = isCurrent ? '#73392e' : '#69745b';
        ctx.lineWidth = isCurrent ? 3 : 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, isCurrent ? 34 + Math.sin(t * 7) * 3 : 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isCurrent ? '#f2e5c9' : '#35432e';
        ctx.font = '700 22px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, sx, sy);
      });
    } else if (mode === 'combat_slash') {
      for (const orb of this.combatTargets) {
        const ox = orb.x * w;
        const oy = orb.y * h;
        ctx.fillStyle = 'rgba(70,83,63,.78)';
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#9e4b35';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#f0e4c8';
        ctx.font = '700 13px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('斩', ox, oy);
      }
    } else if (mode === 'lens_reveal') {
      // 跟随鼠标的【火眼金睛破妄镜】
      const lx = this.mouseX * w;
      const ly = this.mouseY * h;
      const lr = 76;
      ctx.strokeStyle = '#994633';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(126,74,48,.08)';
      ctx.fill();

      // 弱点红符
      const tx = this.lensTarget.x * w;
      const ty = this.lensTarget.y * h;
      const dist = Math.hypot(lx - tx, ly - ty);
      const vis = dist < 170 ? 1 : 0.35;
      ctx.globalAlpha = vis;
      ctx.strokeStyle = '#994633';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 28 + Math.sin(t * 7) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#593e2b';
      ctx.font = '700 14px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('击破', tx, ty);
    } else if (mode === 'scab_peel') {
      // 斗战胜佛金身上的 3 处可直点剥离节点
      for (const node of this.scabNodes) {
        if (node.peeled) continue;
        const nx = node.rx * w;
        const ny = node.ry * h;
        ctx.fillStyle = 'rgba(164,135,80,.22)';
        ctx.strokeStyle = '#865d3f';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(nx, ny, 26 + Math.sin(t * 5 + node.id) * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#6b442f';
        ctx.font = '700 12px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('剥', nx, ny);
      }
    }
    ctx.restore();
  }

  drawInkStage(ctx, w, h, sceneType, p, px, py) {
    const art = this.assets.loadImage('./assets/bg/ink-handscroll-v1.webp');
    ctx.save();
    ctx.fillStyle = '#e9dfc6';
    ctx.fillRect(-30, -30, w + 60, h + 60);
    if (art?.loaded) {
      const img = art.img;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const cropW = Math.min(iw, ih * w / h / 1.035);
      const journey = Math.min(1, this.realm.index / 13);
      const sx = Math.max(0, Math.min(iw - cropW, (iw - cropW) * journey + px * 0.25));
      ctx.drawImage(img, sx, 0, cropW, ih, -8 + px * 0.2, -6 + py * 0.2, w + 16, h + 12);
    } else {
      drawInkLandscape(ctx, { width: w, height: h, cameraX: this.realm.index * w, segmentWidth: w, realms: Array.from({ length: 14 }, (_, index) => index === this.realm.index ? this.realm : { id: '' }) });
    }
    // 接地处轻洗纸色，近景工笔人物融入长卷而非悬浮在暗色幕布上。
    const wash = ctx.createLinearGradient(0, h * 0.44, 0, h * 0.9);
    wash.addColorStop(0, 'rgba(233,223,198,0)');
    wash.addColorStop(0.55, 'rgba(233,223,198,.45)');
    wash.addColorStop(1, 'rgba(233,223,198,.82)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, h * 0.44, w, h * 0.56);

    const floorY = h * 0.77;
    const breath = 1 + Math.sin(this.time * 1.6) * 0.003;
    const heroX = w * (sceneType === 'raft' ? 0.43 : 0.27) + px * 0.3;
    const npcX = w * 0.73 + px * 0.3;
    const heroH = Math.min(h * 0.43, w * 0.4) * breath;
    const spec = ENTITY_SPRITES[this.realm.npc.type];
    const appearance = getWukongAppearance(this.gameState, { sceneType, actionDone: this.actionDone });
    const pose = getEmotionPose(this.emotion, this.time);
    drawFateEmotion(ctx, this.emotion, w, h, this.time, heroX, heroH);

    if (sceneType === 'stone_birth') {
      const stoneX = w * 0.6;
      const burst = this.stoneBurstTime > 0 ? Math.min(1, this.stoneBurstTime / 0.9) : 0;
      const rockH = h * 0.26;
      drawInkBirthStone(ctx, stoneX, floorY, rockH, burst);
      if (burst > 0) {
        this.assets.drawSprite(ctx, appearance.sheet, 0, 0, stoneX, floorY - Math.sin(burst * Math.PI) * h * 0.24, heroH * (0.75 + burst * 0.25), { shadow: false, alpha: Math.min(1, burst * 4) });
      }
    } else {
      if (sceneType === 'raft') {
        ctx.save();
        ctx.translate(heroX, floorY);
        ctx.rotate(Math.sin(this.time * 1.4) * 0.018);
        ctx.strokeStyle = '#696a47'; ctx.lineWidth = 7;
        for (let i = 0; i < 6; i++) {
          ctx.beginPath(); ctx.moveTo(-heroH * 0.38, i * 4); ctx.lineTo(heroH * 0.38, i * 4 - 5); ctx.stroke();
        }
        ctx.strokeStyle = '#b7ad7c'; ctx.lineWidth = 1;
        for (const x of [-heroH * 0.22, heroH * 0.22]) {
          ctx.beginPath(); ctx.moveTo(x, -2); ctx.lineTo(x, 22); ctx.stroke();
        }
        ctx.restore();
      }
      ctx.save();
      ctx.translate(heroX + pose.x, floorY + Math.sin(this.time * 1.6) * 1.2);
      ctx.rotate(pose.tilt);
      this.assets.drawSprite(ctx, appearance.sheet, pose.swing > 0.3 ? 1 : 0, appearance.row, 0, 0, heroH, { shadow: false });
      if (appearance.hasRod) {
        ctx.save(); ctx.translate(heroH * 0.12, -heroH * 0.48);
        ctx.rotate(pose.swing > 0 ? -1.8 + pose.progress * 3.7 : 0.35);
        ctx.strokeStyle = '#604b32'; ctx.lineWidth = Math.max(2, heroH * 0.014);
        ctx.beginPath(); ctx.moveTo(0, -heroH * 0.53); ctx.lineTo(0, heroH * 0.53); ctx.stroke();
        ctx.strokeStyle = '#b79a59'; ctx.lineWidth = Math.max(3, heroH * 0.022);
        for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, side * heroH * 0.44); ctx.lineTo(0, side * heroH * 0.53); ctx.stroke(); }
        ctx.restore();
      }
      ctx.restore();
      if (pose.swing > 0) drawInkStrike(ctx, heroX + heroH * 0.14, floorY - heroH * 0.48, heroH * 0.72, 1, pose.progress, 0, appearance.hasRod);
      if (spec && this.realm.npc.type !== 'raft') {
        const npcH = Math.min(h * (sceneType === 'wuzhi_palm' ? 0.54 : 0.44), w * 0.4) * breath;
        this.assets.drawSprite(ctx, spec.sheet, spec.col, spec.row, npcX, floorY, npcH, { flip: spec.flip, shadow: false });
      }
    }

    // 传统题签与朱印只做收束，不遮挡可点击机关。
    ctx.fillStyle = '#6d7059';
    ctx.font = '15px "Kaiti SC", "STKaiti", "KaiTi", serif';
    ctx.textAlign = 'right';
    ctx.fillText('山河入卷 · 众生在途', w - 42, h * 0.21);
    ctx.strokeStyle = '#9a4937'; ctx.lineWidth = 1.1;
    ctx.strokeRect(w - 65, h * 0.24, 23, 25);
    ctx.fillStyle = '#9a4937';
    ctx.font = '15px "Kaiti SC", "STKaiti", "KaiTi", serif';
    ctx.textAlign = 'center';
    ctx.fillText('游', w - 53, h * 0.24 + 18);
    if (sceneType === 'dragon_palace' && p > 0.25) {
      ctx.fillStyle = 'rgba(239,229,205,.93)';
      ctx.fillRect(w * 0.5 - 47, h * 0.24, 94, 116);
      ctx.strokeStyle = '#9a4937';
      ctx.strokeRect(w * 0.5 - 40, h * 0.24 + 7, 80, 102);
      ctx.fillStyle = '#834330'; ctx.font = '18px "Kaiti SC", "STKaiti", "KaiTi", serif';
      ctx.fillText('奏玉帝表', w * 0.5, h * 0.24 + 54);
      ctx.fillStyle = '#64644d'; ctx.font = '11px "Songti SC", serif';
      ctx.fillText('墨迹早已晾干', w * 0.5, h * 0.24 + 84);
    }
    ctx.restore();
  }

  drawPaintedStage(ctx, w, h, sceneType, p, px, py) {
    this.drawInkStage(ctx, w, h, sceneType, p, px, py);
  }
  /**
   * 剧场版「幕后注视者」暗示：淡淡悬于天顶的天瞳与牵引命运细丝
   */
  drawStageWatcherHint(ctx, w, h, sceneType, p, t) {
    const cx = w * 0.5;
    const eyeY = h * 0.14;
    const stronger = sceneType === 'stone_birth' || sceneType === 'lingshan_finale' || sceneType === 'wuzhi_palm';
    const alpha = (stronger ? 0.16 : 0.09) + 0.04 * Math.sin(t * 1.4) + (sceneType === 'stone_birth' && p >= 1 ? 0.18 : 0);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#f5d482';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 125, eyeY);
    ctx.quadraticCurveTo(cx, eyeY - 52, cx + 125, eyeY);
    ctx.quadraticCurveTo(cx, eyeY + 52, cx - 125, eyeY);
    ctx.stroke();

    const iris = ctx.createRadialGradient(cx + (this.mouseX - 0.5) * 32, eyeY + 4, 4, cx + (this.mouseX - 0.5) * 32, eyeY + 4, 34);
    iris.addColorStop(0, 'rgba(255, 228, 140, 0.9)');
    iris.addColorStop(0.55, 'rgba(181, 45, 34, 0.4)');
    iris.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(cx + (this.mouseX - 0.5) * 32, eyeY + 4, 34, 0, Math.PI * 2);
    ctx.fill();

    // 垂落至舞台人物的极细金丝
    ctx.strokeStyle = 'rgba(244, 211, 138, 0.42)';
    ctx.lineWidth = 0.9;
    for (const rx of [0.23, 0.77]) {
      ctx.beginPath();
      ctx.moveTo(w * rx, 0);
      ctx.quadraticCurveTo(w * rx + Math.sin(t + rx * 10) * 14, h * 0.25, w * rx, h * 0.55);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawStageOverlays(ctx, w, h, sceneType, p, t) {
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx.save();

    if (sceneType === 'bodhi_knocks' && this.actionCount > 0) {
      for (let k = 1; k <= this.actionCount; k++) {
        const r = 52 + k * 56 + Math.sin(t * 4 + k) * 6;
        ctx.strokeStyle = `rgba(244, 211, 138, ${(0.72 - k * 0.16).toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy - 20, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (sceneType === 'dragon_palace' && p > 0.25) {
      ctx.globalAlpha = Math.min(0.9, p);
      ctx.fillStyle = 'rgba(240, 228, 204, 0.92)';
      ctx.fillRect(cx - 56, h * 0.16, 112, 138);
      ctx.strokeStyle = '#a82820';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - 48, h * 0.16 + 8, 96, 122);
      ctx.fillStyle = '#a82820';
      ctx.font = '700 20px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('奏玉帝表', cx, h * 0.16 + 62);
      ctx.fillStyle = '#36261d';
      ctx.font = '12px "Noto Serif SC", serif';
      ctx.fillText('墨迹早已晾干', cx, h * 0.16 + 98);
    } else if (sceneType === 'peach_garden' && p > 0.25) {
      ctx.globalAlpha = Math.min(0.92, p);
      ctx.fillStyle = 'rgba(242, 230, 206, 0.94)';
      ctx.fillRect(cx - 115, h * 0.16, 230, 140);
      ctx.strokeStyle = '#a82820';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - 106, h * 0.16 + 8, 212, 124);
      ctx.fillStyle = '#a82820';
      ctx.font = '700 20px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('天庭预拟捉拿令', cx, h * 0.16 + 52);
      ctx.fillStyle = '#2d221c';
      ctx.font = '14px "Noto Serif SC", serif';
      ctx.fillText('罪名：窃桃乱宴（待填时辰）', cx, h * 0.16 + 88);
      ctx.fillText('十万天兵已候南天门', cx, h * 0.16 + 114);
    } else if (sceneType === 'furnace_battle' || sceneType === 'bull_betrayal') {
      const fg = ctx.createLinearGradient(0, h, 0, h * 0.45);
      fg.addColorStop(0, `rgba(235, 78, 24, ${(0.35 + p * 0.25).toFixed(2)})`);
      fg.addColorStop(1, 'rgba(235, 78, 24, 0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, h * 0.45, w, h * 0.55);
    } else if (sceneType === 'wuzhi_palm') {
      const pg = ctx.createLinearGradient(0, 0, 0, h * 0.65);
      pg.addColorStop(0, `rgba(244, 198, 92, ${(0.22 + p * 0.28).toFixed(2)})`);
      pg.addColorStop(1, 'rgba(244, 198, 92, 0)');
      ctx.fillStyle = pg;
      ctx.fillRect(0, 0, w, h * 0.65);
    } else if (sceneType === 'tang_monk') {
      ctx.fillStyle = 'rgba(245, 250, 255, 0.75)';
      for (let i = 0; i < 36; i++) {
        const sx = (i * 97 + t * 40) % w;
        const sy = (i * 61 + t * 75) % h;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(cx + p * 190, h * 0.34 - p * 120);
      ctx.rotate(p * 0.65 + Math.sin(t * 3) * 0.08);
      ctx.fillStyle = '#f4d37e';
      ctx.fillRect(-28, -82, 56, 164);
      ctx.fillStyle = '#9c221b';
      ctx.font = '700 20px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ['唵', '嘛', '呢', '叭', '咪', '吽'].forEach((ch, idx) => {
        ctx.fillText(ch, 0, -54 + idx * 24);
      });
      ctx.restore();
    }

    ctx.restore();
  }
}
