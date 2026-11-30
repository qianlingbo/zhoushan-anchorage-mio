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

import { ENTITY_SPRITES, getWukongForm } from './art-assets.mjs?v=7';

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
    this.realm = realm;
    this.gameState = gameState;
    this.active = true;
    this.beatIndex = 0;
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
    requestAnimationFrame(() => this.overlay.classList.add('visible'));
    this.audio.setStageMode(true);
    this.audio.playSfx('ui');

    this.renderBeat();
  }

  initMiniGameState(sceneType) {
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
    this.active = false;
    this.canvas.classList.remove('interactive-stage');
    this.overlay.classList.remove('visible');
    this.audio.setStageMode(false);
    const closedRealm = this.realm;
    const endingId = this.pendingEnding;
    setTimeout(() => {
      this.overlay.classList.add('hidden');
      this.callbacks.onStageClosed(closedRealm, completed, endingId);
    }, 420);
  }

  currentBeat() {
    return this.realm ? this.realm.stage.beats[this.beatIndex] : null;
  }

  currentMode() {
    return this.realm ? SCENE_MODE_MAP[this.realm.stage.sceneType] || 'tap' : 'tap';
  }

  renderBeat() {
    const stage = this.realm.stage;
    const beat = this.currentBeat();
    if (!beat) {
      this.close(true);
      return;
    }

    this.elSpeaker.textContent = beat.speaker;
    this.elRole.textContent = beat.role || '';
    this.elText.textContent = beat.text;

    if (beat.revealClue && stage.clueId) {
      this.elClueTag.classList.remove('hidden');
      this.callbacks.onDiscoverClue(stage.clueId);
      this.audio.playSfx('clue');
    } else {
      this.elClueTag.classList.add('hidden');
    }

    this.elDots.innerHTML = '';
    stage.beats.forEach((_, idx) => {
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
    if (ch.lockedHint) {
      this.audio.playSfx('headband');
      this.callbacks.onToast('尚缺画外墨痕线索，可先体验其他结局，或通过目录重访收集！');
      return;
    }
    this.choicePicked = true;
    this.audio.playSfx(ch.triggerEnding === 'free' ? 'cudgel' : ch.triggerEnding === 'scroll_keeper' ? 'clue' : 'scab');
    this.callbacks.onApplyChoice(ch.wild || 0, ch.fate || 0);
    if (ch.triggerEnding) this.pendingEnding = ch.triggerEnding;
    this.elText.textContent = ch.reply;
    this.elChoices.classList.add('hidden');
    this.elNext.classList.remove('hidden');
    this.elNext.textContent = this.pendingEnding ? '奏响完整乐章 · 进入结局 ✦' : '收卷 · 回到长卷 →';
    this.flash = 0.65;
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
      setTimeout(() => {
        if (this.active) this.advance();
      }, 650);
    }
  }

  advance() {
    if (!this.active) return;
    this.audio.playSfx('ui');
    this.beatIndex++;
    if (this.beatIndex >= this.realm.stage.beats.length) {
      this.close(true);
    } else {
      this.renderBeat();
    }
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

    // 斩击弧光 + 实体金箍棒挥扫动画
    const rodSheet = this.assets.sheets.dragonProps;
    const rodCrop = rodSheet?.loaded && rodSheet.crops ? rodSheet.crops[0]?.[1] : null;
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
      if (rodCrop) {
        const rLen = 190 + prog * 95;
        ctx.shadowColor = '#f5a83b';
        ctx.shadowBlur = 22;
        ctx.drawImage(rodSheet.img, rodCrop.sx, rodCrop.sy, rodCrop.sw, rodCrop.sh, -12, -rLen * 0.5, 24, rLen);
      }
      ctx.strokeStyle = '#fff0b8';
      ctx.lineWidth = 7 * (sl.life / sl.maxLife);
      ctx.shadowColor = '#f5a83b';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 0, 96 + prog * 30, -1.1, 0.9);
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
      ctx.fillStyle = s.color;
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
      ctx.fillStyle = pop.color;
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 10;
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
      ctx.strokeStyle = inSweet ? '#fff0b3' : 'rgba(244, 211, 138, 0.45)';
      ctx.lineWidth = inSweet ? 4 : 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 56, 0, Math.PI * 2);
      ctx.stroke();

      // 收缩灵气环
      ctx.strokeStyle = inSweet ? '#ffcf5c' : 'rgba(255, 224, 150, 0.85)';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#f4b942';
      ctx.shadowBlur = inSweet ? 22 : 10;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(24, outerR), 0, Math.PI * 2);
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = inSweet ? '#fff3c4' : 'rgba(244, 232, 200, 0.8)';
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
        ctx.fillStyle = done ? 'rgba(216, 169, 78, 0.88)' : isCurrent ? 'rgba(181, 45, 34, 0.92)' : 'rgba(20, 24, 30, 0.72)';
        ctx.strokeStyle = isCurrent ? '#fff0b8' : 'rgba(244, 211, 138, 0.45)';
        ctx.lineWidth = isCurrent ? 3 : 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, isCurrent ? 34 + Math.sin(t * 7) * 3 : 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = done ? '#1c150c' : '#fff6e0';
        ctx.font = '700 22px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, sx, sy);
      });
    } else if (mode === 'combat_slash') {
      for (const orb of this.combatTargets) {
        const ox = orb.x * w;
        const oy = orb.y * h;
        const g = ctx.createRadialGradient(ox, oy, 4, ox, oy, orb.r * 1.45);
        g.addColorStop(0, '#fff2b0');
        g.addColorStop(0.45, 'rgba(242, 82, 34, 0.9)');
        g.addColorStop(1, 'rgba(180, 24, 16, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffe599';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#fff8e2';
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
      ctx.strokeStyle = '#ff6a3c';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#f4b942';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 86, 42, 0.14)';
      ctx.fill();

      // 弱点红符
      const tx = this.lensTarget.x * w;
      const ty = this.lensTarget.y * h;
      const dist = Math.hypot(lx - tx, ly - ty);
      const vis = dist < 170 ? 1 : 0.35;
      ctx.globalAlpha = vis;
      ctx.strokeStyle = '#ff4b3a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 28 + Math.sin(t * 7) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffe5b0';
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
        ctx.fillStyle = 'rgba(244, 200, 96, 0.28)';
        ctx.strokeStyle = '#ffe599';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(nx, ny, 26 + Math.sin(t * 5 + node.id) * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fff5d6';
        ctx.font = '700 12px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('剥', nx, ny);
      }
    }
    ctx.restore();
  }

  drawPaintedStage(ctx, w, h, sceneType, p, px, py) {
    const cx = w * 0.5;
    const cy = h * 0.46;
    const t = this.time;
    const bgImg = this.assets.getRealmBg(this.realm.id);
    const breathZoom = 1.07 + Math.sin(t * 0.45) * 0.018 + p * 0.04;

    if (sceneType === 'white_bone_split' && bgImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, cx, h);
      ctx.clip();
      ctx.filter = 'sepia(0.28) brightness(0.95)';
      this.drawCoverBackdrop(ctx, bgImg, w, h, breathZoom, px, py);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(cx, 0, w - cx, h);
      ctx.clip();
      ctx.filter = 'contrast(1.32) saturate(0.32) brightness(0.56)';
      this.drawCoverBackdrop(ctx, bgImg, w, h, breathZoom, px, py);
      ctx.fillStyle = 'rgba(165, 26, 18, 0.34)';
      ctx.fillRect(cx, 0, w - cx, h);
      ctx.restore();
    } else if (bgImg) {
      this.drawCoverBackdrop(ctx, bgImg, w, h, breathZoom, px, py);
      const vig = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.25, cx, cy, Math.max(w, h) * 0.72);
      vig.addColorStop(0, 'rgba(10, 12, 16, 0.06)');
      vig.addColorStop(1, 'rgba(8, 10, 14, 0.62)');
      ctx.fillStyle = vig;
      ctx.fillRect(-30, -30, w + 60, h + 60);
    } else {
      ctx.fillStyle = this.realm.palette.skyTop;
      ctx.fillRect(-30, -30, w + 60, h + 60);
    }

    const floorY = h * 0.79;
    const spec = ENTITY_SPRITES[this.realm.npc.type];
    const leftX = w * 0.23 + px * 0.5;
    const rightX = w * 0.77 + px * 0.5;
    const charBreath = 1 + Math.sin(t * 2.1) * 0.01;
    const form = getWukongForm(this.gameState, this.realm.index);
    const drawStageWukong = (x, y, height, extra = {}) => {
      if (form === 'wild') {
        this.assets.drawSprite(ctx, 'wukongEarly', extra.activePose ? 1 : 0, 0, x, y, height, extra);
      } else if (form === 'ragged') {
        this.assets.drawSprite(ctx, 'wukongEarly', extra.activePose ? 1 : 0, 1, x, y, height, extra);
      } else {
        this.assets.drawSprite(ctx, 'journey', extra.activePose ? 2 : 0, 0, x, y, height, extra);
      }
    };

    // 幕后注视伏笔：所有大屏剧场天幕高处皆隐现一只微弱追随的金色天瞳与细丝
    this.drawStageWatcherHint(ctx, w, h, sceneType, p, t);

    if (sceneType === 'stone_birth') {
      // 【国风水墨重彩实绘 · 仙石裂胎 · 猴影破石而出！】
      const sx = w * 0.54 + px;
      const stoneFloorY = floorY + 12;
      const burstT = this.stoneBurstTime > 0 ? Math.min(1, this.stoneBurstTime / 0.92) : 0;
      const crackLevel = burstT > 0 ? 1 : p;

      // 天穹旋转紫金星云灵涡
      ctx.save();
      ctx.translate(cx, h * 0.16);
      for (let r = 0; r < 4; r++) {
        ctx.strokeStyle = `rgba(255, 224, 138, ${(0.14 + crackLevel * 0.28 - r * 0.03).toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 120 + r * 70, 22 + r * 12, Math.sin(t * 0.6 + r) * 0.06, t * (0.8 + r * 0.2), t * (0.8 + r * 0.2) + Math.PI * 1.35);
        ctx.stroke();
      }
      ctx.restore();

      // 惊雷闪电劈落仙石
      if (this.shake > 0.15 || crackLevel > 0.35) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 246, 200, ${(0.45 + this.shake * 0.55).toFixed(2)})`;
        ctx.lineWidth = 3 + this.shake * 4;
        ctx.shadowColor = '#f5b841';
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(t * 17) * 40, 0);
        ctx.lineTo(sx - 28, h * 0.18);
        ctx.lineTo(sx + 24, h * 0.34);
        ctx.lineTo(sx, stoneFloorY - h * 0.42);
        ctx.stroke();
        ctx.restore();
      }

      // 仙石底盘万丈金芒
      const glowR = 130 + crackLevel * 310;
      const g = ctx.createRadialGradient(sx, stoneFloorY - h * 0.28, 14, sx, stoneFloorY - h * 0.28, glowR);
      g.addColorStop(0, `rgba(255, 244, 180, ${(0.32 + crackLevel * 0.66).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(232, 108, 36, ${(0.16 + crackLevel * 0.36).toFixed(3)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, stoneFloorY - h * 0.28, glowR, 0, Math.PI * 2);
      ctx.fill();

      const stoneH = h * 0.54;
      const trembleX = burstT === 0 && crackLevel > 0 ? Math.sin(t * (28 + crackLevel * 22)) * (2 + crackLevel * 6) : 0;

      if (burstT === 0) {
        // 实绘未裂太古仙石 → 平滑显化为实绘剧裂金光【石胎猴影仙石】！
        const crackedBlend = Math.min(1, crackLevel * 1.45);
        if (crackedBlend < 0.98) {
          this.assets.drawSprite(ctx, 'stoneArt', 0, 0, sx + trembleX, stoneFloorY, stoneH, {
            alpha: 1 - crackedBlend * 0.85,
            glowColor: 'rgba(255, 214, 120, 0.42)'
          });
        }
        if (crackedBlend > 0.02) {
          this.assets.drawSprite(ctx, 'stoneArt', 1, 0, sx + trembleX, stoneFloorY, stoneH * (1 + crackLevel * 0.04), {
            alpha: crackedBlend,
            glowColor: 'rgba(255, 212, 92, 0.95)'
          });
        }
      } else {
        // 轰然炸开！实绘左半仙石与右半仙石携熔金内壁向两侧剧烈崩飞！
        const fly = Math.pow(burstT, 0.72);
        const halfAlpha = Math.max(0, 1 - Math.max(0, burstT - 0.58) * 2.4);
        if (halfAlpha > 0.02) {
          this.assets.drawSprite(ctx, 'stoneArt', 0, 1, sx - 36 - fly * 290, stoneFloorY - Math.sin(burstT * Math.PI) * 90, stoneH * 0.96, {
            rotate: -fly * 0.85,
            alpha: halfAlpha,
            glowColor: 'rgba(255, 168, 52, 0.85)',
            shadow: false
          });
          this.assets.drawSprite(ctx, 'stoneArt', 1, 1, sx + 36 + fly * 290, stoneFloorY - Math.sin(burstT * Math.PI) * 95, stoneH * 0.96, {
            rotate: fly * 0.9,
            alpha: halfAlpha,
            glowColor: 'rgba(255, 168, 52, 0.85)',
            shadow: false
          });
        }

        // 飞溅碎石屑
        for (const sh of this.stoneShards) {
          ctx.save();
          ctx.translate(sh.x, sh.y);
          ctx.rotate(sh.rot);
          ctx.fillStyle = '#3a423a';
          ctx.strokeStyle = '#f5cc70';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(-sh.size * 0.5, -sh.size * 0.35);
          ctx.lineTo(sh.size * 0.45, -sh.size * 0.45);
          ctx.lineTo(sh.size * 0.55, sh.size * 0.35);
          ctx.lineTo(-sh.size * 0.35, sh.size * 0.48);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // 破石冲击波双金环
        if (burstT < 0.88) {
          ctx.save();
          ctx.strokeStyle = `rgba(255, 236, 156, ${(1 - burstT).toFixed(2)})`;
          ctx.lineWidth = 7 * (1 - burstT);
          ctx.beginPath();
          ctx.arc(sx, stoneFloorY - stoneH * 0.45, 35 + burstT * 380, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 目运两道金光射冲斗府 + 衣不遮体野石猴自裂石核心凌空蹦出！
        const leapCurve = Math.sin(Math.min(1, burstT) * Math.PI);
        const monkeyScale = 0.22 + Math.min(1, burstT) * 0.24;
        const monkeyY = floorY - 18 - leapCurve * h * 0.28 - Math.sin(t * 3.5) * 6;

        const beamGrad = ctx.createLinearGradient(sx, monkeyY - 120, sx, 0);
        beamGrad.addColorStop(0, 'rgba(255, 244, 185, 0.86)');
        beamGrad.addColorStop(1, 'rgba(255, 224, 130, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(sx - 24, monkeyY - 140);
        ctx.lineTo(sx - 126, 0);
        ctx.lineTo(sx - 44, 0);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(sx + 24, monkeyY - 140);
        ctx.lineTo(sx + 44, 0);
        ctx.lineTo(sx + 126, 0);
        ctx.closePath();
        ctx.fill();

        this.assets.drawSprite(ctx, 'wukongEarly', 1, 0, sx, monkeyY, h * monkeyScale, {
          glowColor: 'rgba(255, 228, 134, 0.96)',
          scaleX: 1 - leapCurve * 0.08,
          scaleY: 1 + leapCurve * 0.14
        });
      }
    } else if (sceneType === 'raft') {
      // 【真实急流逆行 · 风雨江海撑竹筏】不使劲划就会被江水冲退！
      const rp = this.actionDone ? 1 : this.raftProgress;
      const stormFlash = Math.sin(t * 2.1) > 0.94 || this.shake > 0.35;
      if (stormFlash) {
        ctx.fillStyle = 'rgba(220, 238, 250, 0.24)';
        ctx.fillRect(-30, -30, w + 60, h + 60);
        ctx.save();
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#e8d8b0';
        for (let f = -2; f <= 2; f++) {
          ctx.beginPath();
          ctx.roundRect(cx + f * 56 - 16, 10, 32, 165 - Math.abs(f) * 20, 16);
          ctx.fill();
        }
        ctx.restore();
      }

      // 高速向左奔涌的多层真实江水暗流与白沫波涛（方向明确向右→左冲刷！）
      const waterTop = floorY - 58;
      const riverTint = ctx.createLinearGradient(0, waterTop, 0, h);
      riverTint.addColorStop(0, 'rgba(20, 48, 62, 0.18)');
      riverTint.addColorStop(0.5, 'rgba(16, 40, 54, 0.42)');
      riverTint.addColorStop(1, 'rgba(10, 22, 32, 0.68)');
      ctx.fillStyle = riverTint;
      ctx.fillRect(0, waterTop, w, h - waterTop);

      for (let layer = 0; layer < 14; layer++) {
        const speed = 190 + (layer % 4) * 95;
        const ry = waterTop + 12 + layer * 16;
        const rx = ((layer * 173 - t * speed) % (w + 300) + (w + 300)) % (w + 300) - 150;
        ctx.strokeStyle = layer % 2 === 0 ? 'rgba(220, 244, 252, 0.52)' : 'rgba(148, 206, 222, 0.36)';
        ctx.lineWidth = 1.6 + (layer % 3) * 0.9;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.quadraticCurveTo(rx + 65, ry - 8, rx + 135, ry);
        ctx.stroke();
      }

      // 摇曳前行的竹筏（位置完全绑定真实逆流进度 rp！停手肉眼可见被水往左冲退！）
      const boatX = w * (0.18 + rp * 0.56) + px * 0.3;
      const boatY = floorY + 18 + Math.sin(t * 4.2) * 10 - this.raftRowAnim * 8;
      const tilt = Math.sin(t * 3.4) * 0.055 - this.raftRowAnim * 0.07;
      this.assets.drawSprite(ctx, 'dragonProps', 0, 1, boatX, boatY, h * 0.42, { rotate: tilt, shadow: false });

      // 筏尾激起的滚滚白浪尾迹
      ctx.save();
      ctx.strokeStyle = 'rgba(235, 250, 255, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(boatX - 65, boatY - 4);
      ctx.quadraticCurveTo(boatX - 135, boatY + 6 + Math.sin(t * 10) * 5, boatX - 210, boatY - 2);
      ctx.stroke();
      ctx.restore();

      // 长竹篙随每次划水猛力插入急流向后拨水！
      const strokeSwing = Math.sin(this.raftRowAnim * Math.PI) * 78;
      ctx.save();
      ctx.strokeStyle = '#75663e';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(boatX + 18, boatY - h * 0.3);
      ctx.lineTo(boatX - 58 - strokeSwing, boatY + 26 + this.raftRowAnim * 12);
      ctx.stroke();
      ctx.restore();

      // 破衣烂衫求道猴立于筏头使劲撑篙！
      this.assets.drawSprite(ctx, 'wukongEarly', 1, 1, boatX + 14, boatY - h * 0.09, h * 0.36, {
        rotate: tilt * 0.7 + this.raftRowAnim * 0.14,
        shadow: false
      });

      // 飞溅浪花水珠
      ctx.fillStyle = 'rgba(230, 248, 255, 0.85)';
      for (const sp of this.raftSplashes) {
        ctx.globalAlpha = Math.max(0, sp.life * 1.5);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 右侧对岸灵台方寸山金色灯塔指引
      const shoreGlow = ctx.createRadialGradient(w * 0.9, floorY - 60, 8, w * 0.9, floorY - 60, 140);
      shoreGlow.addColorStop(0, 'rgba(255, 232, 152, 0.55)');
      shoreGlow.addColorStop(1, 'rgba(255, 232, 152, 0)');
      ctx.fillStyle = shoreGlow;
      ctx.beginPath();
      ctx.arc(w * 0.9, floorY - 60, 140, 0, Math.PI * 2);
      ctx.fill();

      // 剧烈斜风细雨丝
      ctx.strokeStyle = 'rgba(215, 236, 248, 0.55)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 72; i++) {
        const rx = ((i * 67 - t * 420) % (w + 120) + (w + 120)) % (w + 120) - 60;
        const ry = ((i * 53 + t * 590) % (h + 80));
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 15, ry + 34);
        ctx.stroke();
      }
    } else if (sceneType === 'dragon_palace') {
      // 【华丽东海龙宫】龙头人身龙王 + 发光定海神针 + 游鱼吐泡泡 + 破衣悟空！
      for (let i = 0; i < 6; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const fx = ((i * 230 + dir * t * (48 + i * 10)) % (w + 260) + (w + 260)) % (w + 260) - 130;
        const fy = h * (0.2 + (i % 4) * 0.14) + Math.sin(t * 2.5 + i) * 14;
        this.assets.drawSprite(ctx, 'dragonProps', 1, 1, fx, fy, h * (0.075 + (i % 3) * 0.025), {
          flip: dir < 0,
          alpha: 0.9,
          glowColor: 'rgba(120, 245, 238, 0.5)',
          shadow: false
        });
        // 鱼嘴上升泡泡
        for (let b = 0; b < 3; b++) {
          const by = fy - 24 - ((t * 45 + b * 36 + i * 19) % 110);
          const bx = fx + dir * 32 + Math.sin(t * 4 + b + i) * 7;
          ctx.strokeStyle = 'rgba(195, 252, 250, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(bx, by, 3 + b * 1.4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 破衣烂衫悟空（夺棒满进度后耀出金光！）
      drawStageWukong(leftX, floorY, h * 0.42 * charBreath, {
        activePose: p > 0,
        glowColor: p >= 1 ? 'rgba(255, 218, 120, 0.95)' : null
      });
      // 中央定海神针（随点击灵光暴涨缩小称手）
      const pillarH = h * (0.58 - p * 0.16);
      this.assets.drawSprite(ctx, 'dragonProps', 1, 0, cx + px * 0.35, floorY, pillarH, {
        glowColor: 'rgba(255, 218, 118, 0.92)'
      });
      // 右侧龙头人身东海龙王！
      this.assets.drawSprite(ctx, 'dragonProps', 0, 0, rightX, floorY, h * 0.54 * charBreath, {
        glowColor: 'rgba(110, 235, 228, 0.55)'
      });
    } else if (sceneType === 'white_bone_split') {
      ctx.font = '700 15px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f2e8d2';
      ctx.fillText('凡人眼中 · 素衣村姑', w * 0.25, h * 0.16);
      ctx.fillStyle = '#ff8b73';
      ctx.fillText('火眼金睛 · 白骨夫人', w * 0.75, h * 0.16);

      this.assets.drawSprite(ctx, 'heroes2d', 0, 0, w * 0.16 + px * 0.3, floorY, h * 0.44 * charBreath);
      this.assets.drawSprite(ctx, 'visitors', 0, 1, w * 0.33 + px * 0.4, floorY, h * 0.42 * charBreath, { flip: true });
      this.assets.drawSprite(ctx, 'mythic2d', 0, 1, w * 0.75 + px * 0.4, floorY, h * 0.49 * charBreath, {
        alpha: 0.78 + Math.sin(t * 8) * 0.16,
        glowColor: 'rgba(227, 52, 38, 0.92)'
      });

      ctx.strokeStyle = `rgba(227, 75, 59, ${(0.55 + p * 0.45).toFixed(2)})`;
      ctx.lineWidth = 3 + p * 3;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
    } else if (sceneType === 'lingshan_finale') {
      this.assets.drawSprite(ctx, 'mythic2d', 0, 0, leftX, floorY, h * 0.46 * charBreath, {
        glowColor: 'rgba(103, 212, 203, 0.65)'
      });
      this.assets.drawSprite(ctx, 'mythic2d', 1, 1, rightX, floorY, h * 0.53 * charBreath, {
        glowColor: p > 0.4 ? 'rgba(224, 52, 38, 0.92)' : 'rgba(248, 212, 118, 0.88)'
      });
      for (const node of this.scabNodes) {
        if (!node.peeled) continue;
        const nx = node.rx * w;
        const ny = node.ry * h;
        const rg = ctx.createRadialGradient(nx, ny, 4, nx, ny, 56);
        rg.addColorStop(0, 'rgba(232, 48, 36, 0.78)');
        rg.addColorStop(1, 'rgba(232, 48, 36, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(nx, ny, 56, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (sceneType === 'companions_triptych') {
      const trio = [
        { sheet: 'heroes2d', col: 1, row: 0, title: '高老庄 · 猪八戒' },
        { sheet: 'heroes2d', col: 0, row: 1, title: '流沙河 · 沙和尚' },
        { sheet: 'visitors', col: 0, row: 0, title: '鹰愁涧 · 白龙引渡' }
      ];
      trio.forEach((item, idx) => {
        const tx = w * (0.24 + idx * 0.26) + px * 0.35;
        const lit = this.companionPanel >= idx + 1;
        this.assets.drawSprite(ctx, item.sheet, item.col, item.row, tx, floorY, h * 0.45 * charBreath, {
          alpha: lit ? 1 : 0.36,
          glowColor: lit ? 'rgba(244, 211, 138, 0.78)' : null
        });
        ctx.fillStyle = lit ? '#ffe6a8' : 'rgba(235,226,206,0.48)';
        ctx.font = '700 15px "Noto Serif SC", serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.title, tx, floorY - h * 0.48);
      });
    } else if (sceneType === 'bull_betrayal') {
      drawStageWukong(leftX, floorY, h * 0.42 * charBreath, { activePose: true });
      this.assets.drawSprite(ctx, 'visitors', 2, 0, rightX + 26, floorY, h * 0.54 * charBreath, {
        flip: true,
        glowColor: 'rgba(240, 74, 34, 0.82)'
      });
      this.assets.drawSprite(ctx, 'heroes2d', 1, 1, w * 0.62 + px * 0.4, floorY, h * 0.39 * charBreath, {
        glowColor: 'rgba(255, 118, 40, 0.88)'
      });
    } else {
      const wukongH = sceneType === 'wuzhi_palm' ? h * 0.28 : h * 0.42;
      drawStageWukong(leftX, floorY, wukongH * charBreath, {
        activePose: p > 0,
        glowColor: sceneType === 'furnace_battle' ? 'rgba(255, 112, 38, 0.85)' : null
      });

      if (spec) {
        const npcScale = sceneType === 'wuzhi_palm' ? 0.55 : Math.min(0.54, spec.scale * 2.05);
        const floatOff = spec.floatY ? h * 0.08 + Math.sin(t * 2) * 10 : 0;
        this.assets.drawSprite(ctx, spec.sheet, spec.col, spec.row, rightX, floorY - floatOff, h * npcScale * charBreath, {
          flip: spec.flip,
          glowColor:
            sceneType === 'furnace_battle'
              ? 'rgba(240, 74, 34, 0.8)'
              : 'rgba(244, 211, 138, 0.45)',
          shadow: !spec.floatY
        });
      }
    }

    this.drawStageOverlays(ctx, w, h, sceneType, p, t);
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
