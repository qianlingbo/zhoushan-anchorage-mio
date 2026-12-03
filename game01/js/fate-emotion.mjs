const FEAR_SCENES = new Set(['stone_birth', 'waterfall', 'raft', 'bodhi_knocks']);
const ANGER_SCENES = new Set(['peach_garden', 'furnace_battle', 'bull_betrayal']);
const AWARE_SCENES = new Set(['dragon_palace', 'brotherhood', 'wuzhi_palm']);

export function createFateEmotion(sceneType) {
  const phase = ANGER_SCENES.has(sceneType) ? 'anger' : FEAR_SCENES.has(sceneType) ? 'fear' : AWARE_SCENES.has(sceneType) ? 'aware' : 'resolve';
  return {
    phase, strike: 0, pending: null, shards: [],
    caption: phase === 'fear' ? '心有惧，仍向前。' : phase === 'aware' ? '路是我选的，还是早已被画好？'
      : phase === 'anger' ? '谁在牵线？这一击，由我来落。' : sceneType === 'lingshan_finale' ? '走或停，金身或自在，这一次由我选择。' : '',
    props: phase === 'anger' ? Array.from({ length: 3 }, (_, i) => ({ x: 0.43 + i * 0.085, broken: false, wood: i === 1 })) : []
  };
}

export function triggerDefiance(emotion) {
  if (emotion.phase !== 'anger') return;
  const prop = emotion.props.find((item) => !item.broken && item !== emotion.pending);
  // 快速连点时先落下上一击，不吞掉已确认的互动，也不无限生成碎片。
  if (emotion.pending) breakProp(emotion, emotion.pending);
  emotion.pending = prop || null;
  emotion.strike = 0.64;
}

function breakProp(emotion, prop) {
  prop.broken = true;
  for (let i = 0; i < 9; i++) {
    const angle = -2.8 + i * 0.31;
    const speed = 0.09 + (i % 3) * 0.035;
    emotion.shards.push({ x: prop.x, y: 0.745, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.03,
      angle: i * 1.3, spin: (i % 2 ? 1 : -1) * (2 + i % 3), life: 1.6, wood: prop.wood, size: 4 + i % 4 });
  }
}

export function updateFateEmotion(emotion, dt) {
  emotion.strike = Math.max(0, emotion.strike - dt);
  if (emotion.pending && emotion.strike <= 0.43) {
    breakProp(emotion, emotion.pending);
    emotion.pending = null;
  }
  for (const shard of emotion.shards) {
    shard.life -= dt;
    shard.x += shard.vx * dt;
    shard.y += shard.vy * dt;
    shard.vy += 0.36 * dt;
    shard.angle += shard.spin * dt;
    if (shard.y > 0.772) { shard.y = 0.772; shard.vx *= 0.85; shard.vy = 0; }
  }
  emotion.shards = emotion.shards.filter((shard) => shard.life > 0);
}

export function getEmotionPose(emotion, time) {
  const t = emotion.strike > 0 ? 1 - emotion.strike / 0.64 : 0;
  const swing = emotion.strike > 0 ? Math.sin(Math.PI * t) : 0;
  return { x: emotion.phase === 'fear' ? Math.sin(time * 5) * 0.8 : swing * 20,
    tilt: emotion.phase === 'fear' ? -0.025 + Math.sin(time * 2.5) * 0.006 : swing * 0.12,
    swing, progress: t };
}

export function drawFateEmotion(ctx, emotion, w, h, time, heroX, heroH) {
  ctx.save();
  if (emotion.phase !== 'resolve') {
    const tension = emotion.phase === 'fear' ? 0.15 : 0.23;
    ctx.strokeStyle = `rgba(142,62,47,${tension})`; ctx.lineWidth = 0.9;
    for (let i = 0; i < 3; i++) {
      const endX = heroX + (i - 1) * heroH * 0.13;
      ctx.beginPath(); ctx.moveTo(w * (0.4 + i * 0.07), -5);
      ctx.bezierCurveTo(w * (0.35 + i * 0.07), h * 0.2, endX + Math.sin(time * 1.2 + i) * 8, h * 0.4,
        endX, h * 0.77 - heroH * (0.8 - i * 0.12)); ctx.stroke();
    }
  }
  if (emotion.caption) {
    ctx.fillStyle = '#785343'; ctx.font = '14px "Kaiti SC", "STKaiti", "KaiTi", serif'; ctx.textAlign = 'left';
    ctx.fillText(emotion.caption, 42, h * 0.245);
  }
  for (const prop of emotion.props) {
    if (prop.broken) continue;
    ctx.save(); ctx.translate(prop.x * w, h * 0.77);
    const size = Math.min(36, w * 0.037);
    ctx.fillStyle = prop.wood ? '#a58c64' : '#b2b399'; ctx.strokeStyle = '#535d49'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (prop.wood) { ctx.rect(-size * 0.65, -size * 1.05, size * 1.3, size); }
    else {
      ctx.moveTo(-size * 0.32, -size * 1.6); ctx.lineTo(size * 0.32, -size * 1.6);
      ctx.bezierCurveTo(size * 0.16, -size, size * 0.88, -size * 0.92, size * 0.55, -size * 0.12);
      ctx.quadraticCurveTo(0, size * 0.02, -size * 0.55, -size * 0.12);
      ctx.bezierCurveTo(-size * 0.88, -size * 0.92, -size * 0.16, -size, -size * 0.32, -size * 1.6);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(72,81,59,.35)'; ctx.lineWidth = 0.7;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(-size * 0.35, -size * (0.3 + i * 0.2)); ctx.lineTo(size * 0.33, -size * (0.28 + i * 0.2)); ctx.stroke();
    }
    ctx.restore();
  }
  for (const shard of emotion.shards) {
    ctx.save(); ctx.translate(shard.x * w, shard.y * h); ctx.rotate(shard.angle); ctx.globalAlpha = Math.min(1, shard.life * 2);
    ctx.fillStyle = shard.wood ? '#99774d' : '#879078'; ctx.strokeStyle = '#485341'; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(-shard.size, 0); ctx.lineTo(shard.size * 0.3, -shard.size * 0.6);
    ctx.lineTo(shard.size, shard.size * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
