/**
 * 连续十四境实绘国风长卷渲染器 v4（导演剪辑版）
 * - 孙悟空真实成长形态演化：衣不遮体野石猴 → 破衣烂衫撑筏求道猴 → 披挂齐天大圣
 * - 华丽东海龙宫：龙头人身龙王 + 游动灵鲤吐泡泡 + 海底金光涟漪
 * - 风雨江面撑竹筏：在江涛风雨闪电中穿行
 * - 自然舒展的弹性翻跟斗（蓄力下蹲 → 抛物线腾空团身残影 → 落地缓冲）
 * - 全卷贯穿「幕后注视与操控」悬疑伏笔（云端巨瞳、命运金丝、各境隐藏破绽）
 */

import { REALMS } from './story-data.mjs?v=7';
import { REALM_ART, ENTITY_SPRITES, getWukongForm } from './art-assets.mjs?v=7';
import { drawCloudMount } from './characters.mjs?v=7';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class ScrollRenderer {
  constructor(canvas, assets) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.assets = assets;

    this.worldBuffer = document.createElement('canvas');
    this.worldCtx = this.worldBuffer.getContext('2d');

    this.width = 1280;
    this.height = 720;
    this.dpr = 1;
    this.segmentWidth = 1440;

    this.cameraX = 0;
    this.cameraZoom = 1.0;
    this.zoomFocusX = 0.5;
    this.zoomFocusY = 0.65;

    this.particles = Array.from({ length: 76 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 1.6 + Math.random() * 3.0,
      speedX: (Math.random() - 0.5) * 0.035,
      speedY: 0.03 + Math.random() * 0.075,
      phase: i * 0.77
    }));

    // 东海龙宫游动灵鲤群与吐出的泡泡
    this.dragonFish = Array.from({ length: 7 }, (_, i) => ({
      u: 4.08 + (i / 7) * 0.85,
      yRatio: 0.24 + (i % 4) * 0.13,
      dir: i % 2 === 0 ? 1 : -1,
      speed: 0.038 + (i % 3) * 0.018,
      scale: 0.055 + (i % 3) * 0.022,
      phase: i * 1.4,
      bubbleTimer: Math.random() * 1.6
    }));
    this.fishBubbles = [];

    this.cloudBands = Array.from({ length: 16 }, (_, i) => ({
      x: i / 16 + Math.random() * 0.07,
      y: 0.44 + Math.random() * 0.48,
      w: 0.18 + Math.random() * 0.2,
      h: 0.07 + Math.random() * 0.09,
      speed: 0.018 + Math.random() * 0.035,
      alpha: 0.28 + Math.random() * 0.36
    }));

    this.entityHitboxes = [];
    this.chestHitboxes = [];
    this.hoveredRealmId = null;
    this.burstSparks = [];
    this.floatingTexts = [];
    this.shake = 0;
    this.lightningAlpha = 0;

    this.resize();
  }

  addWorldBurst(worldX, y, color = '#f8d888', count = 16) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 210;
      this.burstSparks.push({
        wx: worldX,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 65,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
        size: 2 + Math.random() * 3.5,
        color
      });
    }
  }

  addFloatingText(worldX, y, text, color = '#ffe8a8') {
    this.floatingTexts.push({ wx: worldX, y, text, color, life: 1.35, maxLife: 1.35 });
  }

  triggerShake(power = 0.7) {
    this.shake = Math.max(this.shake, power);
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.segmentWidth = Math.max(this.width * 1.12, this.height * 1.48, 1140);

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.worldBuffer.width = Math.round(this.width * this.dpr);
    this.worldBuffer.height = Math.round(this.height * this.dpr);
  }

  get worldWidth() {
    return this.segmentWidth * REALMS.length;
  }

  uToWorldX(u) {
    return u * this.segmentWidth;
  }

  worldXToU(wx) {
    return clamp(wx / this.segmentWidth, 0.08, REALMS.length - 0.08);
  }

  screenXToU(clientX) {
    return this.worldXToU(this.cameraX + clientX);
  }

  getGroundY(_u, h = this.height) {
    return h * 0.805;
  }

  getWukongScale(u) {
    const idx = clamp(Math.floor(u), 0, REALMS.length - 1);
    const next = clamp(idx + 1, 0, REALMS.length - 1);
    const frac = smoothstep(clamp((u - idx - 0.65) / 0.35, 0, 1));
    const s1 = REALMS[idx].wukongScale * 1.14;
    const s2 = REALMS[next].wukongScale * 1.14;
    return s1 + (s2 - s1) * frac;
  }

  hitTestEntity(clientX, clientY) {
    for (let i = this.entityHitboxes.length - 1; i >= 0; i--) {
      const box = this.entityHitboxes[i];
      if (
        clientX >= box.x - box.w * 0.55 &&
        clientX <= box.x + box.w * 0.55 &&
        clientY >= box.y - box.h * 1.12 &&
        clientY <= box.y + 22
      ) {
        return box.realm;
      }
    }
    return null;
  }

  hitTestChest(clientX, clientY) {
    for (let i = this.chestHitboxes.length - 1; i >= 0; i--) {
      const box = this.chestHitboxes[i];
      if (
        clientX >= box.x - 48 &&
        clientX <= box.x + 48 &&
        clientY >= box.y - 84 &&
        clientY <= box.y + 20
      ) {
        return box.chest;
      }
    }
    return null;
  }

  render(state, time, dt) {
    const { width: w, height: h, dpr } = this;
    const targetCamX = clamp(
      this.uToWorldX(state.player.u) - w * 0.42,
      0,
      Math.max(0, this.worldWidth - w)
    );
    this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 8.0);

    const centerIdx = clamp(Math.floor(this.worldXToU(this.cameraX + w * 0.5)), 0, REALMS.length - 1);
    this.assets.preloadAround(REALMS, centerIdx);

    // 雾江风雨偶发闪电（照亮云端幕后巨手）
    if (centerIdx === 2 || centerIdx === 10) {
      if (Math.random() < dt * 0.24) this.lightningAlpha = 0.68;
    }
    this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.1);

    const cloudBlend = state.player.cloudBlend || 0;

    // 1. 渲染完整实绘长卷到 worldBuffer
    const wCtx = this.worldCtx;
    wCtx.save();
    wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.drawWorldScene(wCtx, state, centerIdx, time, dt);
    wCtx.restore();

    // 2. 合成到主画布（推镜 Zoom + 震动 + 筋斗云模糊景深）
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (this.cameraZoom > 1.001) {
      const fx = this.zoomFocusX * w;
      const fy = this.zoomFocusY * h;
      ctx.translate(fx, fy);
      ctx.scale(this.cameraZoom, this.cameraZoom);
      ctx.translate(-fx, -fy);
    }

    if (this.shake > 0.01) {
      this.shake = Math.max(0, this.shake - dt * 4.5);
      ctx.translate((Math.random() - 0.5) * this.shake * 11, (Math.random() - 0.5) * this.shake * 9);
    }

    ctx.save();
    if (cloudBlend > 0.02) {
      const blurPx = (cloudBlend * 7.5).toFixed(2);
      const sat = (1 - cloudBlend * 0.25).toFixed(2);
      ctx.filter = `blur(${blurPx}px) saturate(${sat})`;
    }
    ctx.drawImage(this.worldBuffer, 0, 0, w, h);
    ctx.restore();

    // 3. 筋斗云模式：云海雾霭淡入淡出 + 悟空悬于清晰前景云端
    if (cloudBlend > 0.01) {
      this.drawCloudSeaVeil(ctx, w, h, cloudBlend, time, dt);
    }
    if (cloudBlend > 0.02) {
      this.drawWukongOnScreen(ctx, state, time);
    }

    // 4. 宣纸卷轴压边与火眼金睛边缘氛围
    this.drawScrollFrameAndVignette(ctx, w, h, state, time);

    ctx.restore();
  }

  drawWorldScene(ctx, state, centerIdx, time, dt) {
    const { width: w, height: h, cameraX } = this;
    const floorY = this.getGroundY(0, h);
    const activeRealm = REALMS[centerIdx] || REALMS[0];

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, activeRealm.palette.skyTop);
    bgGrad.addColorStop(0.6, activeRealm.palette.skyMid);
    bgGrad.addColorStop(1, activeRealm.palette.ground);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 1. 绘制可见境域实绘长卷画幅
    const startIdx = clamp(Math.floor(cameraX / this.segmentWidth) - 1, 0, REALMS.length - 1);
    const endIdx = clamp(Math.ceil((cameraX + w) / this.segmentWidth) + 1, 0, REALMS.length - 1);
    const overlap = this.segmentWidth * 0.16;

    for (let i = startIdx; i <= endIdx; i++) {
      const realm = REALMS[i];
      const art = REALM_ART[realm.id];
      const panel = i === 0 ? this.assets.getRealmBg(realm.id) : this.assets.getFeatheredPanel(realm.id);
      const panelX = i * this.segmentWidth - cameraX - (i === 0 ? 0 : overlap * 0.5);
      const drawW = this.segmentWidth + (i === 0 ? overlap * 0.5 : overlap);

      if (panel) {
        const aspect = (panel.width || panel.naturalWidth) / (panel.height || panel.naturalHeight);
        const ground = art?.ground ?? 0.79;
        const minHForTop = floorY / ground;
        const minHForBot = (h - floorY) / Math.max(0.12, 1 - ground);
        const drawH = Math.max(drawW / aspect, h, minHForTop, minHForBot);
        const actualW = Math.max(drawW, drawH * aspect);
        const dx = panelX - (actualW - drawW) * 0.5;
        const dy = floorY - drawH * ground;

        ctx.drawImage(panel, dx, dy, actualW, drawH);

        if (art?.tint) {
          ctx.fillStyle = art.tint;
          ctx.fillRect(panelX, 0, drawW, h);
        }
      }

      this.drawRealmAmbientAccents(ctx, realm, i * this.segmentWidth - cameraX, floorY, time, dt, state);
    }

    // 1.5 全卷贯穿的【幕后注视与操控】伏笔暗层（云端天瞳、命运金丝、闪电巨手）
    this.drawWatcherForeshadowing(ctx, w, h, state, time);

    // 2. 柔和踏道光影带（在雾江段转为翻涌江水波纹）
    const pathGrad = ctx.createLinearGradient(0, floorY - 18, 0, floorY + 26);
    pathGrad.addColorStop(0, 'rgba(14, 16, 20, 0)');
    pathGrad.addColorStop(0.5, 'rgba(22, 18, 14, 0.16)');
    pathGrad.addColorStop(1, 'rgba(14, 16, 20, 0)');
    ctx.fillStyle = pathGrad;
    ctx.fillRect(0, floorY - 18, w, 44);

    // 3. 绘制所有可见手绘人物精灵
    this.entityHitboxes = [];
    for (let i = startIdx; i <= endIdx; i++) {
      const realm = REALMS[i];
      const ex = this.uToWorldX(realm.npc.u) - cameraX;
      if (ex < -360 || ex > w + 360) continue;

      const spec = ENTITY_SPRITES[realm.npc.type];
      const completed = !!state.completed[realm.id];
      const near = Math.abs(state.player.u - realm.npc.u) < 0.24;
      const hovered = this.hoveredRealmId === realm.id;
      const fireEye = state.player.fireEyeTimer > 0;
      const breathe = 1 + Math.sin(time * 2.2 + i) * 0.008;

      const baseH = h * (spec ? spec.scale : realm.npc.scale) * breathe;
      const raftBob = realm.id === 'raft' ? Math.sin(time * 3.1) * 7 : 0;
      const floatLift = (spec?.floatY ? h * spec.floatY + Math.sin(time * 1.8) * 10 : 0) - raftBob;
      const ey = floorY - floatLift;

      // 细若游丝的金色命运牵引线，从天穹垂向关键推手人物（平时极淡，火眼金睛下清晰可见）
      if (realm.stage.clueId || realm.id === 'lingshan' || realm.id === 'wuzhi_mountain') {
        ctx.save();
        const threadA = fireEye ? 0.45 : 0.075 + 0.03 * Math.sin(time * 2 + i);
        const tg = ctx.createLinearGradient(ex, 0, ex, ey - baseH * 0.8);
        tg.addColorStop(0, `rgba(244, 211, 138, ${threadA.toFixed(3)})`);
        tg.addColorStop(0.6, `rgba(244, 211, 138, ${(threadA * 0.5).toFixed(3)})`);
        tg.addColorStop(1, 'rgba(244, 211, 138, 0)');
        ctx.strokeStyle = tg;
        ctx.lineWidth = fireEye ? 1.5 : 0.9;
        ctx.beginPath();
        ctx.moveTo(ex + Math.sin(time + i) * 8, 0);
        ctx.quadraticCurveTo(ex - Math.sin(time * 1.3 + i) * 14, (ey - baseH) * 0.5, ex, ey - baseH * 0.85);
        ctx.stroke();
        ctx.restore();
      }

      if (near || hovered) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 4.5);
        ctx.save();
        ctx.strokeStyle = `rgba(244, 211, 138, ${0.42 + pulse * 0.42})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(ex, floorY, baseH * (0.34 + pulse * 0.06), Math.max(8, baseH * 0.07), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (spec?.companion && !(spec.companion.hideWhenDone && completed)) {
        const comp = spec.companion;
        const cx = ex + baseH * comp.offsetX;
        const ch = h * comp.scale * breathe;
        const isGoldenMirror = realm.id === 'lingshan';
        const isPillar = realm.id === 'dragon_palace';
        this.assets.drawSprite(ctx, comp.sheet, comp.col, comp.row, cx, floorY, ch, {
          flip: comp.flip,
          alpha: isGoldenMirror ? 0.86 + Math.sin(time * 2.5) * 0.1 : 0.98,
          glowColor: isPillar
            ? 'rgba(255, 218, 118, 0.88)'
            : isGoldenMirror
              ? 'rgba(232, 62, 42, 0.65)'
              : null
        });
      }

      if (spec) {
        const isWhiteBone = realm.id === 'white_bone';
        const isOldMonkey = realm.id === 'waterfall' || realm.id === 'lingshan';
        const pokeActive = !!(state.pokeBubbles?.[realm.id]?.timer > 0);
        const ghostFlicker = isWhiteBone && (fireEye || near) && Math.sin(time * 7.5) > 0.15;
        const inkGlitch = isOldMonkey && pokeActive ? Math.sin(time * 45) * 6 : 0;

        this.assets.drawSprite(ctx, spec.sheet, spec.col, spec.row, ex + inkGlitch, ey, baseH, {
          flip: spec.flip,
          alpha: ghostFlicker ? 0.54 : isOldMonkey && pokeActive ? 0.72 : 1,
          glowColor:
            ghostFlicker
              ? 'rgba(227, 75, 59, 0.9)'
              : fireEye && realm.stage.clueId
                ? 'rgba(103, 212, 203, 0.85)'
                : near || hovered
                  ? 'rgba(244, 211, 138, 0.58)'
                  : null,
          shadow: !spec.floatY && realm.id !== 'raft'
        });
      }

      this.entityHitboxes.push({
        realm,
        x: ex,
        y: ey,
        w: Math.max(104, baseH * 0.78),
        h: Math.max(120, baseH)
      });

      const pokeBubble = state.pokeBubbles?.[realm.id];
      const bubbleText = pokeBubble && pokeBubble.timer > 0 ? pokeBubble.text : near && spec?.greet ? spec.greet : null;
      const labelTop = ey - baseH - 8;
      this.drawEntityLabel(ctx, ex, labelTop, realm, completed, near || hovered, state);
      if (bubbleText) {
        this.drawSpeechBubble(ctx, ex, Math.max(122, labelTop - 34), bubbleText, !!(pokeBubble && pokeBubble.timer > 0));
      }
    }

    // 3.5 沿卷可收集灵桃/灵韵碎片 + 可击飞巡游火灵妖影
    this.drawCollectiblesAndMobs(ctx, state, floorY, time);

    // 4. 地面/渡江模式下的手绘孙悟空（自动随剧情换装，渡江段站竹筏撑篙！）
    if ((state.player.cloudBlend || 0) <= 0.02) {
      this.drawWukongOnScreen(ctx, state, time);
    }

    // 4.5 互动特效粒子与浮动文字
    this.drawInteractiveEffects(ctx, dt);

    // 5. 境域天气粒子（雾江段额外叠加斜风细雨与浪花！）
    this.drawWeatherParticles(ctx, w, h, activeRealm.id === 'raft' ? 'storm_rain' : activeRealm.palette.weather, activeRealm.palette.accent, time, dt);
  }

  /**
   * 贯穿全卷的「幕后注视与操控」视觉伏笔：
   * 平时极度克制隐约（令人细思极恐），开启火眼金睛或闪电劈亮时骤然显现！
   */
  drawWatcherForeshadowing(ctx, w, h, state, time) {
    const fireEye = state.player.fireEyeTimer > 0;
    const boost = Math.max(fireEye ? 0.36 : 0, this.lightningAlpha * 0.42);
    const baseEyeAlpha = 0.055 + 0.02 * Math.sin(time * 0.9) + boost;

    const p = state.player;
    const wx = this.uToWorldX(p.u) - this.cameraX;
    const lookRatio = clamp((wx / Math.max(1, w)) - 0.5, -0.5, 0.5);

    ctx.save();
    // 1. 云端高处的巨大注视天瞳（始终微微追随悟空方向！）
    const eyeX = w * 0.52;
    const eyeY = h * 0.16;
    ctx.globalAlpha = baseEyeAlpha;
    ctx.strokeStyle = fireEye ? '#7ee3da' : '#f4d38a';
    ctx.lineWidth = fireEye ? 2.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(eyeX - 118, eyeY);
    ctx.quadraticCurveTo(eyeX, eyeY - 56, eyeX + 118, eyeY);
    ctx.quadraticCurveTo(eyeX, eyeY + 56, eyeX - 118, eyeY);
    ctx.stroke();

    // 瞳孔缓缓追随悟空
    const pupilX = eyeX + lookRatio * 42;
    const pupilY = eyeY + 6;
    const irisGrad = ctx.createRadialGradient(pupilX, pupilY, 4, pupilX, pupilY, 34);
    irisGrad.addColorStop(0, fireEye ? 'rgba(126, 227, 218, 0.9)' : 'rgba(244, 211, 138, 0.85)');
    irisGrad.addColorStop(0.5, 'rgba(181, 45, 34, 0.45)');
    irisGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(pupilX, pupilY, 34, 0, Math.PI * 2);
    ctx.fill();

    // 2. 闪电或火眼时，云层背后浮现隐约的拨弄巨掌剪影
    if (boost > 0.08) {
      ctx.globalAlpha = boost * 0.55;
      ctx.fillStyle = '#f3d285';
      for (let f = -2; f <= 2; f++) {
        ctx.beginPath();
        ctx.roundRect(eyeX + f * 48 - 14, -20, 28, h * (0.28 - Math.abs(f) * 0.03), 14);
        ctx.fill();
      }
    }

    // 3. 闪电全屏冷白瞬闪
    if (this.lightningAlpha > 0.05) {
      ctx.globalAlpha = this.lightningAlpha * 0.25;
      ctx.fillStyle = '#dcebf5';
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
  }

  drawRealmAmbientAccents(ctx, realm, x0, floorY, time, dt, state) {
    const sw = this.segmentWidth;
    const h = this.height;
    ctx.save();

    if (realm.id === 'stone') {
      // 仙石天降异象：紫金灵涡 + 实绘仙石（未破完整，破石后化作左右炸裂双半石立于崖巅！）
      const cx = x0 + sw * 0.62;
      const beam = ctx.createLinearGradient(cx, 0, cx, floorY - 40);
      beam.addColorStop(0, 'rgba(255, 232, 150, 0.04)');
      beam.addColorStop(0.55, 'rgba(255, 216, 118, 0.24)');
      beam.addColorStop(1, 'rgba(255, 224, 130, 0.45)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(cx - 22, 0);
      ctx.lineTo(cx + 22, 0);
      ctx.lineTo(cx + 62, floorY - 30);
      ctx.lineTo(cx - 62, floorY - 30);
      ctx.closePath();
      ctx.fill();

      if (state.completed.stone) {
        this.assets.drawSprite(ctx, 'stoneArt', 0, 1, cx - 54, floorY + 6, h * 0.25, { rotate: -0.22 });
        this.assets.drawSprite(ctx, 'stoneArt', 1, 1, cx + 54, floorY + 6, h * 0.25, { rotate: 0.24 });
      } else {
        this.assets.drawSprite(ctx, 'stoneArt', 0, 0, cx, floorY + 6, h * 0.28, {
          glowColor: 'rgba(255, 218, 118, 0.65)'
        });
      }
    } else if (realm.id === 'waterfall') {
      // 伏笔：水帘洞雾气中若隐若现半枚金色莲印
      const cx = x0 + sw * 0.56;
      const cy = floorY - h * 0.42;
      ctx.strokeStyle = `rgba(244, 211, 138, ${(0.08 + 0.04 * Math.sin(time * 2)).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx.stroke();
    } else if (realm.id === 'raft') {
      // 真实奔涌急流（由右向左高速流淌，配合逆流物理让人真切感到江水在往回推！）
      const waterGrad = ctx.createLinearGradient(0, floorY - 30, 0, h);
      waterGrad.addColorStop(0, 'rgba(18, 48, 62, 0.08)');
      waterGrad.addColorStop(0.45, 'rgba(18, 46, 62, 0.34)');
      waterGrad.addColorStop(1, 'rgba(10, 24, 34, 0.56)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(x0, floorY - 30, sw, h - floorY + 30);

      for (let r = 0; r < 14; r++) {
        const wy = floorY - 22 + r * 12;
        const spd = 140 + (r % 4) * 75;
        const wx = x0 + (((r * 197 - time * spd) % sw) + sw) % sw;
        ctx.strokeStyle = r % 2 === 0 ? 'rgba(225, 246, 255, 0.52)' : 'rgba(150, 208, 224, 0.36)';
        ctx.lineWidth = 1.6 + (r % 3) * 0.7;
        ctx.beginPath();
        ctx.moveTo(wx - 68, wy);
        ctx.quadraticCurveTo(wx, wy - 7, wx + 68, wy);
        ctx.stroke();
      }
    } else if (realm.id === 'bodhi') {
      // 伏笔：菩提经阁墙面若隐若现的淡金棋盘格线
      const gx = x0 + sw * 0.44;
      const gy = floorY - h * 0.46;
      ctx.strokeStyle = 'rgba(244, 211, 138, 0.09)';
      ctx.lineWidth = 1;
      for (let k = 0; k < 5; k++) {
        ctx.beginPath();
        ctx.moveTo(gx + k * 28, gy);
        ctx.lineTo(gx + k * 28, gy + 112);
        ctx.moveTo(gx, gy + k * 28);
        ctx.lineTo(gx + 112, gy + k * 28);
        ctx.stroke();
      }
    } else if (realm.id === 'dragon_palace') {
      // 华丽龙宫：海底金绿光幕 + 游动灵鲤群 + 灵鲤口中吐出的晶莹泡泡！
      for (let b = 0; b < 5; b++) {
        const bx = x0 + sw * (0.14 + b * 0.18) + Math.sin(time * 0.8 + b) * 18;
        const beam = ctx.createLinearGradient(bx, 0, bx + 95, floorY);
        beam.addColorStop(0, 'rgba(130, 248, 240, 0.22)');
        beam.addColorStop(0.6, 'rgba(248, 224, 148, 0.08)');
        beam.addColorStop(1, 'rgba(130, 248, 240, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 48, 0);
        ctx.lineTo(bx + 140, floorY);
        ctx.lineTo(bx + 52, floorY);
        ctx.closePath();
        ctx.fill();
      }

      // 伏笔：珊瑚后隐隐透出一卷盖着朱砂印的《奏玉帝表》暗影
      const sx = x0 + sw * 0.72;
      const sy = floorY - h * 0.26;
      ctx.fillStyle = state.player.fireEyeTimer > 0 ? 'rgba(240, 226, 198, 0.55)' : 'rgba(240, 226, 198, 0.12)';
      ctx.fillRect(sx, sy, 34, 48);
      ctx.fillStyle = state.player.fireEyeTimer > 0 ? 'rgba(181, 45, 34, 0.75)' : 'rgba(181, 45, 34, 0.22)';
      ctx.fillRect(sx + 10, sy + 28, 12, 12);

      // 更新并绘制游动的龙宫灵鲤 + 吐泡泡
      for (const fish of this.dragonFish) {
        fish.u += fish.dir * fish.speed * dt;
        if (fish.u < 4.04) fish.dir = 1;
        if (fish.u > 4.96) fish.dir = -1;

        const fx = this.uToWorldX(fish.u) - this.cameraX;
        const fy = h * fish.yRatio + Math.sin(time * 2.4 + fish.phase) * 14;
        const fh = h * fish.scale;

        fish.bubbleTimer -= dt;
        if (fish.bubbleTimer <= 0) {
          fish.bubbleTimer = 0.75 + Math.random() * 1.1;
          this.fishBubbles.push({
            wx: this.uToWorldX(fish.u) + fish.dir * fh * 0.55,
            y: fy - fh * 0.35,
            r: 2.5 + Math.random() * 4.5,
            vy: 38 + Math.random() * 34,
            life: 2.2
          });
        }

        if (fx > -140 && fx < this.width + 140) {
          this.assets.drawSprite(ctx, 'dragonProps', 1, 1, fx, fy, fh, {
            flip: fish.dir < 0,
            alpha: 0.92,
            scaleX: 1 + Math.sin(time * 6 + fish.phase) * 0.04,
            glowColor: 'rgba(120, 240, 232, 0.45)',
            shadow: false
          });
        }
      }

      // 绘制灵鲤吐出的晶莹泡泡
      for (let i = this.fishBubbles.length - 1; i >= 0; i--) {
        const b = this.fishBubbles[i];
        b.life -= dt;
        b.y -= b.vy * dt;
        b.wx += Math.sin(time * 4 + i) * 12 * dt;
        if (b.life <= 0 || b.y < 10) {
          this.fishBubbles.splice(i, 1);
          continue;
        }
        const bx = b.wx - this.cameraX;
        ctx.strokeStyle = `rgba(185, 250, 248, ${(Math.min(1, b.life) * 0.72).toFixed(2)})`;
        ctx.fillStyle = `rgba(210, 255, 255, ${(Math.min(1, b.life) * 0.18).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // 泡泡高光点
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (realm.id === 'furnace') {
      // 伏笔：八卦炉东南巽位透出反常冰冷青色风口
      const fx = x0 + sw * 0.68;
      const fy = floorY - h * 0.25;
      const vg = ctx.createRadialGradient(fx, fy, 4, fx, fy, 52);
      vg.addColorStop(0, state.player.fireEyeTimer > 0 ? 'rgba(116, 238, 228, 0.65)' : 'rgba(116, 238, 228, 0.22)');
      vg.addColorStop(1, 'rgba(116, 238, 228, 0)');
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(fx, fy, 52, 0, Math.PI * 2);
      ctx.fill();
    } else if (realm.id === 'wuzhi_mountain') {
      const cx = x0 + sw * 0.52;
      const cy = h * 0.28;
      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, h * 0.38);
      g.addColorStop(0, `rgba(255, 224, 140, ${(0.22 + 0.08 * Math.sin(time * 1.8)).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 224, 140, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, h * 0.38, 0, Math.PI * 2);
      ctx.fill();
    } else if (realm.id === 'lingshan') {
      const cx = x0 + sw * 0.5;
      const cy = floorY - h * 0.08;
      const r = 36 + ((time * 24) % 90);
      ctx.strokeStyle = `rgba(210, 62, 42, ${Math.max(0, 0.38 - r / 240).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 2.2, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * 绘制玩家操控的孙悟空：
   * - 按真实成长阶段换装（衣不遮体野石猴 → 破衣烂衫求道猴 → 披挂齐天大圣）
   * - 雾江段站立在摇曳竹筏上撑长篙穿行风雨！
   * - 翻跟斗 (R) 升级为自然弹性四段动作（蓄力下蹲 → 抛物线腾空团身风轮残影 → 落地缓冲）
   */
  drawWukongOnScreen(ctx, state, time) {
    const { height: h, cameraX } = this;
    const p = state.player;
    const wx = this.uToWorldX(p.u) - cameraX;
    const floorY = this.getGroundY(p.u, h);
    const cloudBlend = p.cloudBlend || 0;
    const cloudLift = cloudBlend * h * 0.26;
    const moving = Math.abs(p.vx) > 0.008;
    const onCloud = cloudBlend > 0.05;
    const inRaftRiver = !onCloud && p.u >= 2.02 && p.u <= 2.98;
    const form = getWukongForm(state);

    // 自然弹性翻跟斗计算（告别僵尸原地硬旋转！）
    let flipLift = 0;
    let flipRot = 0;
    let scaleX = 1;
    let scaleY = 1;
    let isAerialFlip = false;

    if (p.flipProgress > 0) {
      const fp = p.flipProgress;
      if (fp < 0.14) {
        // 起跳前蓄力下蹲
        const k = fp / 0.14;
        scaleX = 1 + 0.2 * k;
        scaleY = 1 - 0.22 * k;
      } else if (fp < 0.86) {
        // 抛物线高弧腾空 + 团身疾转 + 金风残影
        isAerialFlip = true;
        const air = (fp - 0.14) / 0.72;
        const easeAir = air * air * (3 - 2 * air);
        flipLift = Math.sin(air * Math.PI) * h * 0.19;
        flipRot = p.facing * easeAir * Math.PI * 2;
        const tuck = Math.sin(air * Math.PI);
        scaleX = 1 - 0.16 * tuck;
        scaleY = 1 - 0.28 * tuck;
      } else {
        // 柔和落地缓冲回弹
        const land = (fp - 0.86) / 0.14;
        const bounce = Math.sin(land * Math.PI);
        scaleX = 1 + 0.18 * bounce;
        scaleY = 1 - 0.18 * bounce;
      }
    }

    const raftSway = inRaftRiver ? Math.sin(time * 3.2) * 7 : 0;
    const wy = floorY - p.jumpY * h - cloudLift - flipLift + raftSway;
    const targetH = h * this.getWukongScale(p.u);
    const bob = onCloud
      ? Math.sin(time * 4.2) * 6
      : moving && !isAerialFlip
        ? -Math.abs(Math.sin(p.walkPhase)) * 5
        : 0;

    // 1. 筋斗云底座
    if (onCloud) {
      drawCloudMount(ctx, wx, wy + targetH * 0.06 + bob, targetH * 0.85, time);
    }

    // 2. 雾江段：悟空脚踩摇曳枯松竹筏，手撑长竹篙劈波斩浪！
    if (inRaftRiver && p.jumpY < 0.05 && !isAerialFlip) {
      const raftTilt = Math.sin(time * 2.6) * 0.045;
      this.assets.drawSprite(ctx, 'dragonProps', 0, 1, wx + p.facing * 8, floorY + 20 + raftSway, targetH * 1.15, {
        flip: p.facing < 0,
        rotate: raftTilt,
        shadow: false
      });
      // 竹筏划开的水花白沫
      ctx.save();
      ctx.strokeStyle = 'rgba(232, 245, 250, 0.58)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(wx - targetH * 0.6, floorY + 14 + raftSway);
      ctx.quadraticCurveTo(wx, floorY + 22 + raftSway, wx + targetH * 0.65, floorY + 12 + raftSway);
      ctx.stroke();

      // 手中倾斜入水的长竹篙
      const poleSwing = moving ? Math.sin(time * 5.5) * 0.18 : Math.sin(time * 1.8) * 0.05;
      ctx.strokeStyle = '#73653d';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(wx + p.facing * targetH * 0.1, wy - targetH * 0.62);
      ctx.lineTo(wx - p.facing * targetH * (0.45 + poleSwing), floorY + 26 + raftSway);
      ctx.stroke();
      ctx.restore();
    }

    // 3. 选择当前成长阶段的贴图与动作帧
    let sheetKey = 'journey';
    let frameCol = 0;
    let frameRow = 0;
    if (form === 'wild') {
      sheetKey = 'wukongEarly';
      frameRow = 0;
      frameCol = moving || isAerialFlip || p.jumpY > 0.01 ? 1 : 0;
    } else if (form === 'ragged') {
      sheetKey = 'wukongEarly';
      frameRow = 1;
      frameCol = moving || isAerialFlip || p.jumpY > 0.01 || inRaftRiver ? 1 : 0;
    } else {
      sheetKey = 'journey';
      frameRow = 0;
      frameCol = onCloud || isAerialFlip ? 1 : moving ? 1 + (Math.floor(p.walkPhase * 1.15) % 3) : 0;
    }

    // 4. 翻跟斗时的丝滑风轮轨迹与三层渐变残影
    if (isAerialFlip) {
      for (let g = 1; g <= 3; g++) {
        this.assets.drawSprite(
          ctx,
          sheetKey,
          frameCol,
          frameRow,
          wx - p.facing * g * 18,
          wy + bob + g * 5,
          targetH * (0.94 - g * 0.05),
          {
            flip: p.facing < 0,
            alpha: 0.34 - g * 0.08,
            rotate: flipRot - p.facing * g * 0.42,
            scaleX,
            scaleY,
            shadow: false
          }
        );
      }
      // 灵动风弧光环
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 232, 152, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(wx, wy - targetH * 0.48, targetH * 0.46, flipRot, flipRot + Math.PI * 1.25);
      ctx.stroke();
      ctx.restore();
    }

    // 挥棒/出拳发力动态（悟空躯干前倾借力 + 蓄势拉伸）
    let strikeTilt = 0;
    let strikeLungeX = 0;
    let strikeRatio = 0;
    const strikeDur = p.strikeDuration || 0.36;
    if (p.strikeTimer > 0 && !isAerialFlip) {
      strikeRatio = clamp(1 - p.strikeTimer / strikeDur, 0, 1);
      const impulse = Math.sin(strikeRatio * Math.PI);
      strikeTilt = p.facing * (p.strikeCombo === 1 ? -0.16 : 0.20) * impulse;
      strikeLungeX = p.facing * targetH * 0.14 * impulse;
      scaleX *= 1 + 0.09 * impulse;
      scaleY *= 1 - 0.06 * impulse;
    }

    const drawn = this.assets.drawSprite(ctx, sheetKey, frameCol, frameRow, wx + strikeLungeX, wy + bob, targetH, {
      flip: p.facing < 0,
      rotate: flipRot + strikeTilt,
      scaleX,
      scaleY,
      glowColor:
        p.strikeTimer > 0
          ? 'rgba(255, 214, 102, 0.92)'
          : p.fireEyeTimer > 0
            ? 'rgba(255, 118, 42, 0.85)'
            : onCloud
              ? 'rgba(248, 224, 152, 0.55)'
              : null,
      shadow: !onCloud && !inRaftRiver && !isAerialFlip
    });

    // 金箍棒实体挥舞动画（三段连招：横劈暴长 / 反挑撩云 / 旋风如意突刺！）
    if (p.strikeTimer > 0) {
      this.drawAnimatedWeaponStrike(ctx, wx + strikeLungeX, wy + bob, targetH, p, form, inRaftRiver, strikeRatio);
    }

    if (!drawn) {
      ctx.fillStyle = 'rgba(244, 211, 138, 0.65)';
      ctx.beginPath();
      ctx.arc(wx, wy - targetH * 0.4, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * 绘制真实的金箍棒挥舞动作（带实体盘龙金箍棒旋转/如意变长/三层残影/金红破风刀气）
   */
  drawAnimatedWeaponStrike(ctx, wx, wy, targetH, p, form, inRaftRiver, sp) {
    const hasRod = form === 'armored';
    const easeOut = 1 - Math.pow(1 - sp, 3);
    const pivotX = wx + p.facing * targetH * 0.16;
    const pivotY = wy - targetH * 0.52;

    if (!hasRod) {
      // 未获金箍棒：猴拳破风气浪 或 雾江竹篙猛挑水花
      ctx.save();
      ctx.translate(pivotX + p.facing * targetH * 0.24, pivotY);
      ctx.scale(p.facing, 1);
      const r = targetH * (0.36 + easeOut * 0.34);
      ctx.strokeStyle = inRaftRiver
        ? `rgba(205, 242, 250, ${(1 - sp * 0.82).toFixed(2)})`
        : `rgba(235, 245, 232, ${(1 - sp * 0.82).toFixed(2)})`;
      ctx.lineWidth = 6 * (1 - sp * 0.55);
      ctx.beginPath();
      ctx.arc(0, 0, r, -0.95, 0.95);
      ctx.stroke();
      ctx.lineWidth = 3 * (1 - sp * 0.6);
      ctx.beginPath();
      ctx.arc(targetH * 0.12, 0, r * 0.72, -0.7, 0.7);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // 获取实体手绘定海神针/金箍棒贴图
    const sheet = this.assets.sheets.dragonProps;
    const crop = sheet?.loaded && sheet.crops ? sheet.crops[0]?.[1] : null;
    const combo = p.strikeCombo || 0;

    // 计算当前棒身旋转角度、长度伸展倍率（如意变长！）与残影序列
    let angleAt = (t) => -1.75 + t * 3.45;
    let rodLen = targetH * (1.28 + Math.sin(sp * Math.PI) * 0.62);
    let anchorRatio = 0.22; // 握棒偏下端，前端长长扫出！
    let thrustOffset = 0;

    if (combo === 1) {
      // 第2击：贴地反挑上撩！
      angleAt = (t) => 1.85 - t * 3.35;
      rodLen = targetH * (1.25 + Math.sin(sp * Math.PI) * 0.55);
    } else if (combo === 2) {
      // 第3击：前半段高速旋成金轮，后半段如意暴长向前猛刺！
      if (sp < 0.52) {
        angleAt = (t) => (t / 0.52) * Math.PI * 3.5;
        rodLen = targetH * 1.52;
        anchorRatio = 0.5; // 中央高速旋转成金轮！
      } else {
        const thrustT = (sp - 0.52) / 0.48;
        const eThrust = 1 - Math.pow(1 - thrustT, 3);
        angleAt = () => Math.PI * 0.5; // 水平向前平刺！
        rodLen = targetH * (1.55 + eThrust * 1.05); // 如意暴长至 2.6 倍身高！
        anchorRatio = 0.14;
        thrustOffset = targetH * 0.36 * eThrust;
      }
    }

    const drawPaintedRod = (ang, len, alpha, extraOffset = 0) => {
      ctx.save();
      ctx.translate(pivotX + p.facing * extraOffset, pivotY);
      ctx.scale(p.facing, 1);
      ctx.rotate(ang);
      ctx.globalAlpha = alpha;
      const rodW = Math.max(11, targetH * 0.115);

      if (crop) {
        ctx.shadowColor = combo === 2 ? '#ff7a30' : '#ffd573';
        ctx.shadowBlur = alpha > 0.7 ? 20 : 10;
        ctx.drawImage(
          sheet.img,
          crop.sx,
          crop.sy,
          crop.sw,
          crop.sh,
          -rodW * 0.5,
          -len * (1 - anchorRatio),
          rodW,
          len
        );
      } else {
        ctx.fillStyle = '#a82218';
        ctx.fillRect(-rodW * 0.35, -len * (1 - anchorRatio), rodW * 0.7, len);
        ctx.fillStyle = '#f5d27a';
        ctx.fillRect(-rodW * 0.45, -len * (1 - anchorRatio), rodW * 0.9, len * 0.16);
        ctx.fillRect(-rodW * 0.45, len * anchorRatio - len * 0.16, rodW * 0.9, len * 0.16);
      }
      ctx.restore();
    };

    // 1. 绚烂金红挥棒扇面刀气（紧贴金箍棒真实挥扫半径！）
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.scale(p.facing, 1);
    const curAng = angleAt(easeOut);
    const prevAng = angleAt(Math.max(0, easeOut - 0.32));
    const sweepR = rodLen * (1 - anchorRatio) * 0.92;

    if (combo === 2 && sp >= 0.52) {
      // 如意突刺冲击波锥形金光！
      const thrustT = (sp - 0.52) / 0.48;
      const g = ctx.createLinearGradient(0, 0, sweepR + thrustOffset + 40, 0);
      g.addColorStop(0, 'rgba(255, 224, 130, 0)');
      g.addColorStop(0.55, `rgba(255, 198, 86, ${(0.55 * (1 - thrustT * 0.7)).toFixed(2)})`);
      g.addColorStop(1, `rgba(255, 108, 42, ${(0.85 * (1 - thrustT * 0.75)).toFixed(2)})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(sweepR + thrustOffset + 45, 0);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();

      // 棒尖扩开金色气环
      ctx.strokeStyle = `rgba(255, 232, 148, ${(1 - thrustT).toFixed(2)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(sweepR * 0.65 + thrustOffset, 0, 14 + thrustT * 24, 28 + thrustT * 42, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const startA = Math.min(curAng, prevAng) - Math.PI * 0.5;
      const endA = Math.max(curAng, prevAng) - Math.PI * 0.5;
      ctx.strokeStyle = `rgba(255, 226, 132, ${(0.82 * (1 - sp * 0.55)).toFixed(2)})`;
      ctx.lineWidth = 14 * (1 - sp * 0.45);
      ctx.lineCap = 'round';
      ctx.shadowColor = '#f59c2f';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 0, sweepR, startA, endA);
      ctx.stroke();

      ctx.strokeStyle = `rgba(227, 75, 42, ${(0.6 * (1 - sp * 0.55)).toFixed(2)})`;
      ctx.lineWidth = 6 * (1 - sp * 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, sweepR * 0.84, startA, endA);
      ctx.stroke();
    }
    ctx.restore();

    // 2. 三层实体金箍棒动态残影 + 主体实绘金箍棒！
    if (!(combo === 2 && sp >= 0.52)) {
      for (let g = 3; g >= 1; g--) {
        const trailT = Math.max(0, easeOut - g * 0.085);
        drawPaintedRod(angleAt(trailT), rodLen * (1 - g * 0.04), 0.34 - g * 0.08, thrustOffset * 0.7);
      }
    }
    drawPaintedRod(curAng, rodLen, Math.min(1, (1 - sp) * 3.5 + 0.35), thrustOffset);
  }

  drawEntityLabel(ctx, x, y, realm, completed, active, state) {
    const labelY = Math.max(98, y);
    ctx.save();
    ctx.font = '600 13px "Noto Serif SC", "Songti SC", serif';
    const text = completed ? `${realm.npc.name} · 已入卷` : `${realm.npc.name} · 点击展开`;
    const tw = ctx.measureText(text).width + 24;

    ctx.fillStyle = active ? 'rgba(20, 16, 12, 0.92)' : 'rgba(14, 18, 22, 0.76)';
    ctx.strokeStyle = active ? '#f4d38a' : completed ? 'rgba(216, 169, 78, 0.4)' : 'rgba(235, 226, 206, 0.32)';
    ctx.lineWidth = active ? 1.6 : 1;
    ctx.beginPath();
    ctx.roundRect(x - tw * 0.5, labelY - 14, tw, 26, 13);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? '#ffe8ad' : completed ? '#d3c5a8' : '#f3ebda';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, labelY - 1);

    if (state.player.fireEyeTimer > 0 && realm.stage.clueId && !state.clues.includes(realm.stage.clueId)) {
      ctx.fillStyle = '#7ee3da';
      ctx.font = '700 12px "Noto Serif SC", serif';
      ctx.fillText('✦ 窥见画外墨痕', x, labelY - 27);
    }
    ctx.restore();
  }

  drawSpeechBubble(ctx, x, y, text, isPoke) {
    ctx.save();
    ctx.font = '500 12.5px "Noto Serif SC", "PingFang SC", serif';
    const maxW = 248;
    const display = text.length > 26 ? text.slice(0, 25) + '…' : text;
    const tw = Math.min(maxW, ctx.measureText(display).width + 24);
    const bx = clamp(x, tw * 0.5 + 16, this.width - tw * 0.5 - 16);
    const by = Math.max(106, y);

    ctx.fillStyle = isPoke ? 'rgba(56, 18, 16, 0.94)' : 'rgba(245, 238, 222, 0.94)';
    ctx.strokeStyle = isPoke ? '#f4b860' : 'rgba(130, 92, 42, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(bx - tw * 0.5, by - 16, tw, 30, 14);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx - 6, by + 14);
    ctx.lineTo(bx, by + 21);
    ctx.lineTo(bx + 6, by + 14);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isPoke ? '#ffebb8' : '#241d17';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(display, bx, by - 1);
    ctx.restore();
  }

  drawCollectiblesAndMobs(ctx, state, floorY, time) {
    const { width: w, height: h, cameraX } = this;

    // 0. 三类高惊喜感【隐世奇遇秘宝】：隐匿闪光 / 妖灵封印 / 云端天珍（绝不廉价白给！）
    this.chestHitboxes = [];
    if (state.worldChests) {
      for (const chest of state.worldChests) {
        if (chest.opened) continue;
        const cx = this.uToWorldX(chest.u) - cameraX;
        if (cx < -110 || cx > w + 110) continue;

        const isSky = chest.mode === 'sky';
        const isHidden = chest.mode === 'hidden' && !chest.revealed;
        const isSealed = chest.mode === 'sealed' && chest.sealed;
        const fireEye = state.player.fireEyeTimer > 0;
        const pulse = 0.5 + 0.5 * Math.sin(time * 4.2 + chest.u * 5);
        const cy = isSky ? floorY - h * 0.27 + Math.sin(time * 2.5 + chest.u) * 10 : floorY;
        const near = Math.abs(state.player.u - chest.u) < 0.34;

        ctx.save();
        if (isHidden && !fireEye) {
          // 隐匿奇遇：只露出一丝极神秘的暗金微光涟漪，细心玩家或用火眼/挥棒才会惊现宝匣！
          const ringR = 12 + pulse * 14;
          ctx.strokeStyle = `rgba(255, 224, 138, ${(0.22 + pulse * 0.32).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy - 26, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 236, 170, ${(0.35 + pulse * 0.45).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(cx, cy - 26, 4.5, 0, Math.PI * 2);
          ctx.fill();

          if (near) {
            ctx.font = '700 11.5px "Noto Serif SC", serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe9a6';
            ctx.fillText('？ 此处灵气异动 · J探秘', cx, cy - 52);
          }
          this.chestHitboxes.push({ chest, x: cx, y: cy });
        } else {
          // 显现出的实绘朱漆鎏金秘宝匣（或云端悬浮奇珍）
          const auraR = isSealed ? 52 : 58;
          const aura = ctx.createRadialGradient(cx, cy - 32, 6, cx, cy - 32, auraR);
          aura.addColorStop(0, isSealed ? 'rgba(227, 56, 42, 0.55)' : 'rgba(255, 224, 128, 0.62)');
          aura.addColorStop(1, 'rgba(255, 200, 90, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(cx, cy - 32, auraR, 0, Math.PI * 2);
          ctx.fill();

          if (isSky) {
            // 云端宝匣下方托一朵祥云
            drawCloudMount(ctx, cx, cy + 4, 86, time);
          }

          this.assets.drawSprite(ctx, 'relics', 0, 0, cx, cy, 66, {
            glowColor: isSealed ? 'rgba(227, 56, 42, 0.85)' : 'rgba(255, 218, 118, 0.85)',
            shadow: !isSky
          });

          // 妖灵封印红圈结界
          if (isSealed) {
            ctx.strokeStyle = `rgba(235, 72, 54, ${(0.55 + pulse * 0.4).toFixed(2)})`;
            ctx.lineWidth = 2.4;
            ctx.setLineDash([7, 5]);
            ctx.beginPath();
            ctx.arc(cx, cy - 32, 42, time * 1.2, time * 1.2 + Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          if (near || fireEye || isSky) {
            ctx.font = '700 12px "Noto Serif SC", serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = isSealed ? '#ff9f8e' : isSky ? '#a8f2eb' : '#ffe9a6';
            const tag = isSealed
              ? '🔒 封印秘宝 · 先击退守护妖灵'
              : isSky
                ? '☁ 云端奇珍 · 驾筋斗云可取'
                : '✦ 隐世秘宝匣 · 点击或按J启封';
            ctx.fillText(tag, cx, cy - 76 - pulse * 3);
          }

          this.chestHitboxes.push({ chest, x: cx, y: cy });
        }
        ctx.restore();
      }
    }

    // 0.5 砸宝箱/打怪爆出的弹跳磁吸战利品（金珠 / 仙桃 / 法宝光团）
    if (state.lootDrops) {
      for (const d of state.lootDrops) {
        const dx = this.uToWorldX(d.u) - cameraX;
        if (dx < -60 || dx > w + 60) continue;
        const dy = floorY - d.y;
        ctx.save();
        const g = ctx.createRadialGradient(dx, dy, 2, dx, dy, 22);
        g.addColorStop(0, d.kind === 'peach' ? 'rgba(255, 162, 148, 0.9)' : 'rgba(255, 232, 138, 0.92)');
        g.addColorStop(1, 'rgba(255, 210, 100, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(dx, dy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = d.kind === 'peach' ? '#ff8f82' : '#fff0b0';
        ctx.beginPath();
        ctx.arc(dx, dy, d.kind === 'peach' ? 9 : 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 0.8 芭蕉扇残风 / 第3击横扫半屏的炽金旋风气浪！
    if (state.windWaves) {
      for (const wv of state.windWaves) {
        const wx = this.uToWorldX(wv.u) - cameraX;
        ctx.save();
        ctx.translate(wx, floorY - h * 0.12);
        ctx.scale(wv.dir, 1);
        ctx.globalAlpha = Math.min(1, wv.life * 2);
        const wg = ctx.createLinearGradient(-40, 0, 55, 0);
        wg.addColorStop(0, 'rgba(255, 198, 72, 0)');
        wg.addColorStop(0.6, 'rgba(255, 218, 118, 0.72)');
        wg.addColorStop(1, 'rgba(255, 118, 42, 0.92)');
        ctx.strokeStyle = wg;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, h * 0.14, -1.15, 1.15);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(-18, 0, h * 0.1, -0.95, 0.95);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 1. 灵韵仙桃 / 记忆光珠
    if (state.worldOrbs) {
      for (const orb of state.worldOrbs) {
        if (orb.collected) continue;
        const ox = this.uToWorldX(orb.u) - cameraX;
        if (ox < -60 || ox > w + 60) continue;
        const oy = floorY - h * orb.heightRatio + Math.sin(time * 3.2 + orb.u * 8) * 9;
        const r = orb.kind === 'peach' ? 11 : 8;

        ctx.save();
        const glow = ctx.createRadialGradient(ox, oy, 2, ox, oy, r * 2.8);
        glow.addColorStop(0, orb.kind === 'peach' ? 'rgba(255, 165, 148, 0.72)' : 'rgba(255, 222, 128, 0.72)');
        glow.addColorStop(1, 'rgba(255, 200, 120, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ox, oy, r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (orb.kind === 'peach') {
          ctx.fillStyle = '#ff8f84';
          ctx.beginPath();
          ctx.arc(ox, oy, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#5eb06e';
          ctx.beginPath();
          ctx.ellipse(ox + 6, oy - 8, 6, 3, -0.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#ffe599';
          ctx.beginPath();
          ctx.arc(ox, oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    if (state.worldMobs) {
      for (const mob of state.worldMobs) {
        if (!mob.alive && mob.flyTimer <= 0) continue;
        const mx = this.uToWorldX(mob.u) - cameraX;
        if (mx < -100 || mx > w + 100) continue;
        const my = floorY - h * 0.11 - mob.flyY * h + Math.sin(time * 5 + mob.seed) * 6;
        ctx.save();
        ctx.translate(mx, my);
        if (!mob.alive) {
          ctx.rotate(mob.flyTimer * 12);
          ctx.globalAlpha = Math.max(0, mob.flyTimer);
        }
        const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
        g.addColorStop(0, mob.kind === 'bone' ? 'rgba(220, 230, 240, 0.92)' : 'rgba(255, 118, 42, 0.92)');
        g.addColorStop(0.55, mob.kind === 'bone' ? 'rgba(110, 125, 140, 0.42)' : 'rgba(190, 32, 20, 0.45)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff5d1';
        ctx.beginPath();
        ctx.arc(-5, -2, 2.5, 0, Math.PI * 2);
        ctx.arc(5, -2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  drawInteractiveEffects(ctx, dt) {
    ctx.save();
    for (let i = this.burstSparks.length - 1; i >= 0; i--) {
      const s = this.burstSparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.burstSparks.splice(i, 1);
        continue;
      }
      s.wx += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 320 * dt;
      const sx = s.wx - this.cameraX;
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(sx, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = '700 14px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y -= 34 * dt;
      ctx.globalAlpha = Math.min(1, ft.life / (ft.maxLife * 0.5));
      ctx.fillStyle = ft.color;
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 8;
      ctx.fillText(ft.text, ft.wx - this.cameraX, ft.y);
    }
    ctx.restore();
  }

  drawWeatherParticles(ctx, w, h, weather, accent, time, dt) {
    ctx.save();
    for (const p of this.particles) {
      if (weather === 'bubbles' || weather === 'embers' || weather === 'lanterns' || weather === 'sparks') {
        p.y -= p.speedY * dt * 1.45;
        p.x += Math.sin(time * 2 + p.phase) * 0.014 * dt;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
      } else {
        const yMult = weather === 'storm_rain' ? 7.2 : weather === 'rain' ? 4.4 : 1.05;
        const xDrift = weather === 'storm_rain' ? -0.24 : weather === 'rain' ? -0.075 : p.speedX;
        p.y += p.speedY * dt * yMult;
        p.x += xDrift * dt;
        if (p.y > 1.05) {
          p.y = -0.05;
          p.x = Math.random();
        }
      }
      if (p.x < 0) p.x += 1;
      if (p.x > 1) p.x -= 1;

      const px = p.x * w;
      const py = p.y * h;

      if (weather === 'storm_rain') {
        ctx.strokeStyle = 'rgba(218, 236, 245, 0.48)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 11, py + 24);
        ctx.stroke();
      } else if (weather === 'rain') {
        ctx.strokeStyle = 'rgba(220, 232, 238, 0.36)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 4, py + 16);
        ctx.stroke();
      } else if (weather === 'snow') {
        ctx.fillStyle = 'rgba(246, 250, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      } else if (weather === 'bubbles') {
        ctx.strokeStyle = 'rgba(155, 242, 236, 0.48)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 1.45, 0, Math.PI * 2);
        ctx.stroke();
      } else if (weather === 'embers' || weather === 'sparks') {
        ctx.fillStyle = weather === 'embers' ? 'rgba(255, 118, 42, 0.78)' : 'rgba(255, 224, 134, 0.78)';
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      } else if (weather === 'petals') {
        ctx.fillStyle = 'rgba(252, 184, 192, 0.72)';
        ctx.beginPath();
        ctx.ellipse(px, py, p.size * 1.6, p.size * 0.8, time + p.phase, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 1.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  drawCloudSeaVeil(ctx, w, h, blend, time, dt) {
    ctx.save();
    const veil = ctx.createLinearGradient(0, h * 0.34, 0, h);
    veil.addColorStop(0, 'rgba(235, 228, 212, 0)');
    veil.addColorStop(0.5, `rgba(230, 222, 205, ${(0.28 * blend).toFixed(3)})`);
    veil.addColorStop(1, `rgba(238, 230, 212, ${(0.58 * blend).toFixed(3)})`);
    ctx.fillStyle = veil;
    ctx.fillRect(0, h * 0.34, w, h * 0.66);

    for (const c of this.cloudBands) {
      c.x -= c.speed * dt;
      if (c.x < -c.w) c.x = 1.1;
      const cx = c.x * w;
      const cy = c.y * h + Math.sin(time * 0.9 + c.w * 20) * 8;
      const edgeFade = smoothstep(Math.min(c.x + c.w, 1.05 - c.x) * 3.5);
      const a = c.alpha * blend * edgeFade;
      const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, c.w * w * 0.55);
      g.addColorStop(0, `rgba(248, 242, 228, ${a.toFixed(3)})`);
      g.addColorStop(1, 'rgba(248, 242, 228, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, c.w * w * 0.55, c.h * h, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawScrollFrameAndVignette(ctx, w, h, state, time) {
    ctx.save();
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.38, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8, 10, 14, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    if (state.player.fireEyeTimer > 0) {
      const pulse = 0.24 + 0.12 * Math.sin(time * 7);
      const fireVig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
      fireVig.addColorStop(0, 'rgba(255, 190, 80, 0)');
      fireVig.addColorStop(1, `rgba(210, 62, 32, ${pulse.toFixed(3)})`);
      ctx.fillStyle = fireVig;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.fillStyle = 'rgba(216, 169, 78, 0.26)';
    ctx.fillRect(0, 0, w, 2);
    ctx.fillRect(0, h - 2, w, 2);
    ctx.restore();
  }
}
