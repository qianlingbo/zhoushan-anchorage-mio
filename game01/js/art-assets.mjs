import { CHARACTER_PREVIEWS } from './character-previews.mjs?v=15';

/**
 * 渐进式流式 WebP 资源与透明人物精灵裁切引擎
 * - 国画人物统一使用淡彩勾线图谱，物件保留各自精灵资源
 * - 透明通道紧致裁切，确保脚底精准对齐地平线与合理体型层级
 */

export const REALM_ART = {
  stone: { bg: './assets/bg/stone.webp', ground: 0.85, tint: null },
  waterfall: { bg: './assets/bg/frontier.webp', ground: 0.81, tint: null },
  raft: { bg: './assets/bg/harbor.webp', ground: 0.79, tint: null },
  bodhi: { bg: './assets/bg/customs.webp', ground: 0.79, tint: null },
  dragon_palace: { bg: './assets/bg/maritime.webp', ground: 0.65, tint: null },
  brotherhood: { bg: './assets/bg/traffic.webp', ground: 0.76, tint: 'rgba(180, 72, 18, 0.14)' },
  peach_garden: { bg: './assets/bg/nantian.webp', ground: 0.78, tint: null },
  furnace: { bg: './assets/bg/flame.webp', fallbackBg: './assets/bg/typhoon.webp', ground: 0.78, tint: 'rgba(180, 38, 12, 0.16)' },
  wuzhi_mountain: { bg: './assets/bg/wuzhi.webp', fallbackBg: './assets/bg/stone.webp', ground: 0.81, tint: 'rgba(168, 118, 36, 0.12)' },
  tang_monk: { bg: './assets/bg/shipyard.webp', ground: 0.76, tint: null },
  companions: { bg: './assets/bg/typhoon.webp', ground: 0.75, tint: null },
  bull_betrayal: { bg: './assets/bg/flame.webp', fallbackBg: './assets/bg/typhoon.webp', ground: 0.78, tint: 'rgba(190, 32, 18, 0.22)' },
  white_bone: { bg: './assets/bg/whitebone.webp', ground: 0.82, tint: null },
  lingshan: { bg: './assets/bg/lingshan.webp', ground: 0.82, tint: null }
};

/**
 * 每境角色精灵映射；inkFigures 为 4×4 国画人物图谱。
 */
export const ENTITY_SPRITES = {
  stone: {
    sheet: 'inkFigures', col: 3, row: 3, flip: false, scale: 0.14,
    greet: '山巅仙石在发烫，快去震裂它！',
    poke: '哎哟别敲我脑袋，去敲那块大石头呀！'
  },
  old_monkey: {
    sheet: 'inkFigures', col: 0, row: 1, flip: true, scale: 0.19,
    companion: { sheet: 'inkFigures', col: 3, row: 3, offsetX: 0.56, scale: 0.12, flip: true },
    greet: '大王，生死簿可绕不过去……',
    poke: '（老猴身形如墨迹般微微抖散）……大王火气莫急，机缘在海外。'
  },
  raft: {
    sheet: 'dragonProps', col: 0, row: 1, flip: false, scale: 0.25,
    greet: '风雨渐起，快登竹筏渡过这片苍茫江海！',
    poke: '竹筏在浪涛里剧烈摇晃，乌云后似有一只巨手正顺水推舟……'
  },
  bodhi: {
    sheet: 'inkFigures', col: 1, row: 1, flip: false, scale: 0.21,
    greet: '斜月三星，悟者自来。',
    poke: '戒尺轻轻一挡：“泼猴，倒敢拿空拳来试为师？”'
  },
  dragon_king: {
    sheet: 'inkFigures', col: 2, row: 1, flip: false, scale: 0.27,
    companion: { sheet: 'dragonProps', col: 1, row: 0, offsetX: -0.62, scale: 0.33, flip: false, hideWhenDone: true },
    greet: '上仙请进，灵鲤引路，神针正在海藏发光……',
    poke: '老龙王龙须轻颤，暗中摸了摸袖底早已备好的《奏玉帝表》！'
  },
  bull_king: {
    sheet: 'inkFigures', col: 3, row: 1, flip: true, scale: 0.265,
    greet: '哈哈贤弟！酒温好了，来干一碗！',
    poke: '牛魔王大笑格开金箍棒：“好力道！今日不打架，只拼酒！”'
  },
  official: {
    sheet: 'inkFigures', col: 0, row: 2, flip: true, scale: 0.205,
    greet: '大圣，蟠桃只可看守，莫要越矩啊。',
    poke: '仙官脸色骤变，袖中暗账险些滑落：“大胆妖猴，竟敢动武！”'
  },
  furnace: {
    sheet: 'inkFigures', col: 1, row: 2, flip: false, scale: 0.265,
    companion: { sheet: 'inkFigures', col: 0, row: 2, offsetX: 0.62, scale: 0.255, flip: true },
    greet: '妖猴休走，速入八卦丹炉伏法！',
    poke: '金铁交鸣！雷将大喝：“好硬的棒子，布阵困他！”'
  },
  buddha: {
    sheet: 'inkFigures', col: 2, row: 2, flip: false, scale: 0.345, floatY: 0.11,
    greet: '你那筋斗云，可曾飞出过掌心？',
    poke: '金光纹丝不动，反震出一圈宏大禅音：“顽石，回头看脚下。”'
  },
  tang_monk: {
    sheet: 'inkFigures', col: 3, row: 2, flip: false, scale: 0.205,
    greet: '五百年雪尽，贫僧来替你揭符。',
    poke: '唐僧合掌微叹：“悟空，莫再造杀孽，紧箍虽痛亦是护心。”'
  },
  companions: {
    sheet: 'inkFigures', col: 0, row: 3, flip: false, scale: 0.215,
    companion: { sheet: 'inkFigures', col: 1, row: 3, offsetX: 0.62, scale: 0.21, flip: true },
    greet: '猴哥！老猪和沙师弟都在等你开路呢！',
    poke: '八戒捂着耳朵嚷道：“哎呀猴哥别拿棒戳我，我这就牵白龙马去！”'
  },
  bull_angry: {
    sheet: 'inkFigures', col: 3, row: 1, flip: true, scale: 0.275,
    greet: '孙悟空！还我红孩儿来！',
    poke: '红孩儿火尖枪一横，火星四溅：“休碰我父王，吃我三昧真火！”'
  },
  white_bone: {
    sheet: 'inkFigures', col: 2, row: 3, flip: false, scale: 0.20,
    greet: '长老慈悲，小女子送些斋饭来……',
    poke: '（画皮骤裂一瞬，森白骨影闪过！）“咯咯……你打呀，看你师父信不信你。”'
  },
  old_monkey_final: {
    sheet: 'inkFigures', col: 0, row: 1, flip: true, scale: 0.19,
    greet: '大王，长卷走到尽头了，请看池中金身。',
    poke: '老猴轻轻抬起腰间古卷：“那一棒，如今你还挥得下去吗？”'
  }
};

export const SHEET_META = {
  wukongGrowth: { src: './assets/sprites/wukong-growth-v1.webp', fallbackSrc: './assets/sprites/wukong-growth-v1.png', cols: 4, rows: 4 },
  inkFigures: { src: './assets/sprites/ink-figures-v1.webp', fallbackSrc: './assets/sprites/ink-figures-v1.png', cols: 4, rows: 4 },
  journey: { src: './assets/sprites/journey-figures.webp', cols: 4, rows: 2 },
  visitors: { src: './assets/sprites/scroll-visitors.webp', cols: 4, rows: 2 },
  kings: { src: './assets/sprites/four-kings.webp', cols: 2, rows: 2 },
  heroes2d: { src: './assets/sprites/heroes-2d.webp', cols: 2, rows: 2 },
  mythic2d: { src: './assets/sprites/mythic-2d.webp', cols: 2, rows: 2 },
  wukongEarly: { src: './assets/sprites/wukong-early.webp', cols: 2, rows: 2 },
  dragonProps: { src: './assets/sprites/dragon-props.webp', cols: 2, rows: 2 },
  stoneArt: { src: './assets/sprites/stone-birth-art.webp', cols: 2, rows: 2 },
  relics: { src: './assets/sprites/treasure-relics.webp', cols: 2, rows: 2 }
};

/**
 * 外观只跟随已完成的剧情成长，不由当前位置、战力或结局奖励解锁。
 * 初生猴毛 → 入门布衣 → 学成青衫 → 天庭披甲；龙宫取棒独立判断。
 */
export function getWukongAppearance(state, { sceneType = null, actionDone = false } = {}) {
  const done = state.completed || {};
  let row = done.dragon_palace && done.peach_garden ? 3 : done.bodhi || done.dragon_palace ? 2 : done.raft ? 1 : 0;
  let hasRod = !!done.dragon_palace;

  // 早期剧情重看采用当时的装束，不能把后期装备带回出世与拜师。
  if (['stone_birth', 'waterfall', 'raft'].includes(sceneType)) {
    row = 0;
    hasRod = false;
  } else if (sceneType === 'bodhi_knocks') {
    row = actionDone ? 2 : 1;
    hasRod = false;
  } else if (sceneType === 'dragon_palace') {
    row = 2;
    hasRod = actionDone;
  }

  return { sheet: 'wukongGrowth', row, hasRod, stage: ['birth', 'disciple', 'trained', 'armored'][row] };
}

export function getWukongForm(state) {
  return ['wild', 'ragged', 'trained', 'armored'][getWukongAppearance(state).row];
}

export class ArtAssets {
  constructor() {
    this.images = new Map();
    this.sheets = {};
    this.featheredPanels = new Map();
    this.onUpdate = null;

    Object.keys(SHEET_META).forEach((key) => this.loadSheet(key));
  }

  loadImage(url, fallbackUrl = null) {
    if (!url) return null;
    const existing = this.images.get(url);
    if (existing) return existing;

    const entry = { img: new Image(), loaded: false, failed: false, url };
    entry.img.decoding = 'async';
    entry.img.onload = () => {
      entry.loaded = true;
      if (this.onUpdate) this.onUpdate();
    };
    entry.img.onerror = () => {
      if (fallbackUrl && fallbackUrl !== url) {
        entry.img.onerror = () => {
          entry.failed = true;
        };
        entry.img.src = fallbackUrl;
      } else {
        entry.failed = true;
      }
    };
    entry.img.src = url;
    this.images.set(url, entry);
    return entry;
  }

  loadSheet(key) {
    const meta = SHEET_META[key];
    if (!meta || this.sheets[key]) return;
    const sheet = { img: new Image(), cols: meta.cols, rows: meta.rows, loaded: false, failed: false, crops: null };
    this.sheets[key] = sheet;
    if (CHARACTER_PREVIEWS[key]) {
      const preview = { img: new Image(), loaded: false, crops: null };
      sheet.preview = preview;
      preview.img.onload = () => {
        preview.crops = this.computeTightCrops(preview.img, meta.cols, meta.rows);
        preview.loaded = true;
        if (this.onUpdate) this.onUpdate();
      };
      preview.img.src = CHARACTER_PREVIEWS[key];
    }
    sheet.img.decoding = 'async';
    sheet.img.fetchPriority = CHARACTER_PREVIEWS[key] ? 'high' : 'low';
    sheet.img.onload = () => {
      sheet.crops = this.computeTightCrops(sheet.img, meta.cols, meta.rows);
      sheet.loaded = true;
      sheet.failed = false;
      if (this.onUpdate) this.onUpdate();
    };
    let triedFallback = false;
    sheet.img.onerror = () => {
      if (meta.fallbackSrc && !triedFallback) {
        triedFallback = true;
        sheet.img.src = meta.fallbackSrc;
        return;
      }
      sheet.failed = true;
      if (this.onUpdate) this.onUpdate();
    };
    sheet.img.src = meta.src;
  }

  computeTightCrops(img, cols, rows) {
    const cw = Math.floor(img.naturalWidth / cols);
    const ch = Math.floor(img.naturalHeight / rows);
    const regularCrops = () => Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => ({ sx: c * cw, sy: r * ch, sw: cw, sh: ch })));
    let octx;
    try {
      const off = document.createElement('canvas');
      off.width = cw;
      off.height = ch;
      octx = off.getContext('2d', { willReadFrequently: true });
    } catch {
      return regularCrops();
    }
    if (!octx) return regularCrops();
    const crops = [];

    for (let r = 0; r < rows; r++) {
      const rowArr = [];
      for (let c = 0; c < cols; c++) {
        let minX = cw;
        let minY = ch;
        let maxX = 0;
        let maxY = 0;
        try {
          octx.clearRect(0, 0, cw, ch);
          octx.drawImage(img, c * cw, r * ch, cw, ch, 0, 0, cw, ch);
          const data = octx.getImageData(0, 0, cw, ch).data;
          for (let y = 0; y < ch; y += 2) {
            for (let x = 0; x < cw; x += 2) {
              if (data[(y * cw + x) * 4 + 3] > 28) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }
        } catch {
          minX = 0;
          minY = 0;
          maxX = cw - 1;
          maxY = ch - 1;
        }
        if (maxX <= minX || maxY <= minY) {
          rowArr.push({ sx: c * cw, sy: r * ch, sw: cw, sh: ch });
        } else {
          const pad = 4;
          const x0 = Math.max(0, minX - pad);
          const y0 = Math.max(0, minY - pad);
          const x1 = Math.min(cw - 1, maxX + pad);
          const y1 = Math.min(ch - 1, maxY + pad);
          rowArr.push({
            sx: c * cw + x0,
            sy: r * ch + y0,
            sw: x1 - x0 + 1,
            sh: y1 - y0 + 1
          });
        }
      }
      crops.push(rowArr);
    }
    return crops;
  }

  preloadAround(realmList, centerIndex) {
    const order = [centerIndex, centerIndex + 1, centerIndex - 1, centerIndex + 2, centerIndex - 2];
    order.forEach((idx) => {
      if (idx >= 0 && idx < realmList.length) {
        const art = REALM_ART[realmList[idx].id];
        if (art) this.loadImage(art.bg, art.fallbackBg);
      }
    });
  }

  getRealmBg(realmId) {
    const art = REALM_ART[realmId];
    if (!art) return null;
    const entry = this.loadImage(art.bg, art.fallbackBg);
    return entry && entry.loaded ? entry.img : null;
  }

  getFeatheredPanel(realmId) {
    const img = this.getRealmBg(realmId);
    if (!img) return null;
    if (this.featheredPanels.has(realmId)) return this.featheredPanels.get(realmId);

    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);

    ctx.globalCompositeOperation = 'destination-in';
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.085, 'rgba(0,0,0,1)');
    grad.addColorStop(0.915, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    this.featheredPanels.set(realmId, c);
    return c;
  }

  drawSprite(ctx, sheetKey, col, row, x, footY, targetHeight, opts = {}) {
    const full = this.sheets[sheetKey];
    const sheet = full?.loaded && full.crops ? full : full?.preview;
    if (!sheet || !sheet.loaded || !sheet.crops) return false;
    const crop = sheet.crops[row]?.[col];
    if (!crop) return false;

    const { flip = false, alpha = 1, rotate = 0, scaleX = 1, scaleY = 1, glowColor = null, shadow = true,
      readable = sheetKey === 'wukongGrowth' || sheetKey === 'inkFigures' } = opts;
    const drawH = targetHeight;
    const drawW = drawH * (crop.sw / crop.sh);

    ctx.save();
    ctx.translate(x, footY);

    if (shadow) {
      ctx.fillStyle = 'rgba(10, 12, 16, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, -drawH * 0.015, drawW * 0.34 * Math.abs(scaleX), Math.max(4, drawH * 0.042), 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (rotate) {
      ctx.translate(0, -drawH * 0.5);
      ctx.rotate(rotate);
      ctx.scale(scaleX, scaleY);
      ctx.translate(0, drawH * 0.5);
    } else if (scaleX !== 1 || scaleY !== 1) {
      ctx.scale(scaleX, scaleY);
    }

    if (flip) ctx.scale(-1, 1);
    if (alpha < 1) ctx.globalAlpha = alpha;
    // 淡彩人物与繁密山水分层；保留原画，不给角色套现代霓虹描边。
    if (readable) {
      ctx.filter = 'contrast(1.35) saturate(1.12)';
      ctx.shadowColor = 'rgba(255, 248, 224, 0.9)';
      ctx.shadowBlur = 3;
    }
    if (glowColor) {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 22;
    }

    ctx.drawImage(sheet.img, crop.sx, crop.sy, crop.sw, crop.sh, -drawW * 0.5, -drawH, drawW, drawH);
    ctx.restore();
    return true;
  }
}
