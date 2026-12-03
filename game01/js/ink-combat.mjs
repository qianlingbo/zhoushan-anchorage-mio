/** 连招以运笔表现：横扫、反挑、穿云；笔锋沿动作行进，飞白随余势消散。 */
export function getInkStrike(progress, combo = 0) {
  const t = Math.max(0, Math.min(1, progress));
  const travel = 1 - (1 - t) ** 3;
  const thrust = combo === 2 && t >= 0.52;
  const angle = combo === 1 ? 1.85 - travel * 3.35 : -1.75 + travel * 3.45;
  return { t, travel, thrust, angle, opacity: Math.sin(Math.PI * t) ** 0.5 };
}

export function drawInkStrike(ctx, x, y, size, facing, progress, combo = 0, hasRod = true) {
  const stroke = getInkStrike(progress, combo);
  if (stroke.opacity < 0.01) return;
  const radius = size * (hasRod ? 1.12 : 0.6);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.lineCap = 'round';
  for (let bristle = 0; bristle < 9; bristle++) {
    const offset = (bristle - 4) * size * 0.014;
    ctx.globalAlpha = stroke.opacity * (bristle === 4 ? 0.9 : 0.34);
    ctx.strokeStyle = bristle === 4 ? '#a24230' : bristle % 3 === 0 ? '#f2e7cb' : '#33423b';
    ctx.lineWidth = bristle === 4 ? 2 : 1.5 + (bristle % 3) * 1.3;
    ctx.beginPath();
    if (stroke.thrust) {
      const reach = (stroke.t - 0.52) / 0.48;
      ctx.moveTo(-size * 0.1, offset);
      ctx.bezierCurveTo(radius * 0.4, offset - 8, radius, offset + 7, radius * (1.1 + reach), offset * 0.12);
    } else {
      const end = stroke.angle - Math.PI / 2;
      const sweep = (combo === 1 ? 1 : -1) * (0.5 + stroke.travel * 0.7);
      const start = end + sweep;
      ctx.arc(0, 0, radius + offset, Math.min(start, end), Math.max(start, end));
    }
    ctx.stroke();
  }
  // 墨滴散而不闪，使用固定相位，避免逐帧随机闪烁。
  for (let i = 0; i < 15; i++) {
    const angle = i * 2.39996;
    const distance = radius * (0.55 + stroke.t * 0.7 + (i % 4) * 0.07);
    ctx.globalAlpha = stroke.opacity * (1 - stroke.t) * 0.65;
    ctx.fillStyle = i % 5 === 0 ? '#a24230' : '#3c4b43';
    ctx.beginPath();
    ctx.ellipse(Math.cos(angle) * distance, Math.sin(angle) * distance * 0.52,
      1.5 + i % 3, 0.6 + i % 2, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
