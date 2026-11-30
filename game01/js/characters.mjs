/**
 * 国风水墨金箔角色绘制系统
 * 按体型与透视比例分层渲染孙悟空及十四境关键人物/神佛/异象
 */

export function drawWukong(ctx, x, y, size, opts = {}) {
  const {
    facing = 1,
    walkPhase = 0,
    moving = false,
    jumping = false,
    flipping = 0, // 0..1
    onCloud = false,
    hasCudgel = false,
    hasHeadband = false,
    scabCount = 0,
    fireEyeActive = false,
    time = 0
  } = opts;

  ctx.save();
  ctx.translate(x, y);

  // 接触阴影（腾云时淡化）
  if (!onCloud) {
    ctx.save();
    ctx.fillStyle = 'rgba(10, 12, 15, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.24, size * 0.055, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 筋斗云底座
  if (onCloud) {
    drawCloudMount(ctx, 0, size * 0.06, size * 0.72, time);
  }

  // 翻跟斗旋转
  if (flipping > 0) {
    ctx.translate(0, -size * 0.55);
    ctx.rotate(facing * flipping * Math.PI * 2);
    ctx.translate(0, size * 0.55);
  }

  ctx.scale(facing, 1);

  const bob = onCloud
    ? Math.sin(time * 4.5) * size * 0.03
    : moving
      ? Math.abs(Math.sin(walkPhase)) * -size * 0.055
      : Math.sin(time * 2.2) * size * 0.012;
  ctx.translate(0, bob);

  const stride = moving && !jumping && !onCloud ? Math.sin(walkPhase) * size * 0.16 : 0;
  const armSwing = moving ? -stride * 0.7 : Math.sin(time * 2.4) * size * 0.03;

  // 1. 飘逸朱红披风 / 丝带（风动正弦曲线）
  ctx.save();
  const capeGrad = ctx.createLinearGradient(-size * 0.5, -size * 0.7, 0, -size * 0.2);
  capeGrad.addColorStop(0, scabCount >= 4 ? 'rgba(218, 165, 65, 0.85)' : 'rgba(196, 48, 36, 0.92)');
  capeGrad.addColorStop(1, 'rgba(130, 22, 18, 0.95)');
  ctx.fillStyle = capeGrad;
  ctx.beginPath();
  ctx.moveTo(-size * 0.04, -size * 0.68);
  const w1 = Math.sin(time * 5.2 + (moving ? 2 : 0)) * size * (onCloud ? 0.14 : 0.07);
  const w2 = Math.cos(time * 4.3) * size * (onCloud ? 0.16 : 0.08);
  const tailReach = onCloud ? 0.72 : moving ? 0.56 : 0.36;
  ctx.bezierCurveTo(
    -size * 0.25, -size * 0.68 + w1,
    -size * tailReach * 0.8, -size * 0.45 - w2,
    -size * tailReach, -size * 0.3 + w1
  );
  ctx.bezierCurveTo(
    -size * tailReach * 0.65, -size * 0.26 + w2,
    -size * 0.2, -size * 0.4,
    -size * 0.02, -size * 0.52
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. 猴尾（灵动S曲线）
  ctx.strokeStyle = '#5c3c24';
  ctx.lineWidth = Math.max(2, size * 0.032);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-size * 0.06, -size * 0.36);
  ctx.bezierCurveTo(
    -size * 0.26, -size * 0.34,
    -size * 0.3, -size * 0.55 + Math.sin(time * 3.8) * size * 0.05,
    -size * 0.19, -size * 0.62 + Math.cos(time * 3.8) * size * 0.04
  );
  ctx.stroke();

  // 3. 双腿与云履
  const drawLeg = (hipX, footX, footY, shade) => {
    ctx.strokeStyle = shade;
    ctx.lineWidth = Math.max(3, size * 0.085);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hipX, -size * 0.34);
    ctx.quadraticCurveTo((hipX + footX) * 0.5 + size * 0.04, -size * 0.18, footX, footY);
    ctx.stroke();
    // 战靴
    ctx.fillStyle = '#1b1d20';
    ctx.beginPath();
    ctx.ellipse(footX + size * 0.03, footY, size * 0.065, size * 0.032, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawLeg(-size * 0.04, -stride - size * 0.04, onCloud ? -size * 0.08 : -size * 0.03, '#2d2621');
  drawLeg(size * 0.04, stride + size * 0.04, onCloud ? -size * 0.1 : -size * 0.03, '#3c3127');

  // 4. 虎皮裙 / 锁子金甲（随血痂积累渐现金辉）
  ctx.fillStyle = scabCount >= 2 ? '#c99842' : '#d69f3e';
  ctx.beginPath();
  ctx.moveTo(-size * 0.12, -size * 0.44);
  ctx.lineTo(size * 0.12, -size * 0.44);
  ctx.lineTo(size * 0.15, -size * 0.28);
  ctx.lineTo(-size * 0.15, -size * 0.28);
  ctx.closePath();
  ctx.fill();
  // 虎纹或血痂裂纹
  ctx.strokeStyle = scabCount >= 3 ? 'rgba(168, 36, 26, 0.72)' : '#2f2114';
  ctx.lineWidth = Math.max(1.2, size * 0.018);
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size * 0.065, -size * 0.42);
    ctx.lineTo(i * size * 0.08, -size * 0.31);
    ctx.stroke();
  }

  // 5. 上身躯干（金身甲随血痂数量渐变）
  const torsoGrad = ctx.createLinearGradient(0, -size * 0.72, 0, -size * 0.42);
  if (scabCount >= 4) {
    torsoGrad.addColorStop(0, '#ecc46e');
    torsoGrad.addColorStop(1, '#a97428');
  } else if (scabCount >= 1) {
    torsoGrad.addColorStop(0, '#c88c38');
    torsoGrad.addColorStop(1, '#7a3322');
  } else {
    torsoGrad.addColorStop(0, '#b97832');
    torsoGrad.addColorStop(1, '#6f4221');
  }
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.roundRect(-size * 0.115, -size * 0.7, size * 0.23, size * 0.28, size * 0.06);
  ctx.fill();

  // 腰带
  ctx.fillStyle = '#a82820';
  ctx.fillRect(-size * 0.125, -size * 0.46, size * 0.25, size * 0.045);

  // 6. 如意金箍棒（龙宫夺棒后扛肩/手持）
  if (hasCudgel) {
    ctx.save();
    ctx.translate(size * 0.05, -size * 0.62);
    ctx.rotate(onCloud ? -0.35 : -0.58 + armSwing * 0.008);
    const staffLen = size * 1.05;
    const staffW = Math.max(3, size * 0.042);
    ctx.fillStyle = '#9c221b';
    ctx.fillRect(-staffLen * 0.42, -staffW * 0.5, staffLen, staffW);
    // 两端金箍
    ctx.fillStyle = '#f5d47f';
    ctx.fillRect(-staffLen * 0.42, -staffW * 0.65, staffLen * 0.16, staffW * 1.3);
    ctx.fillRect(staffLen * 0.42, -staffW * 0.65, staffLen * 0.16, staffW * 1.3);
    ctx.restore();
  }

  // 7. 手臂
  ctx.strokeStyle = '#9e6234';
  ctx.lineWidth = Math.max(2.5, size * 0.062);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.07, -size * 0.64);
  ctx.lineTo(size * 0.14 + armSwing * 0.4, -size * 0.47);
  ctx.stroke();

  // 8. 头部与面部
  const headY = -size * 0.82;
  ctx.fillStyle = '#8b572d';
  ctx.beginPath();
  ctx.arc(0, headY, size * 0.135, 0, Math.PI * 2);
  ctx.fill();
  // 猴面浅色桃心
  ctx.fillStyle = '#e7c6a0';
  ctx.beginPath();
  ctx.ellipse(size * 0.045, headY + size * 0.01, size * 0.085, size * 0.095, 0, 0, Math.PI * 2);
  ctx.fill();

  // 双目（火眼金睛发金红光）
  ctx.fillStyle = fireEyeActive || scabCount >= 1 ? '#ff4a2a' : '#181412';
  ctx.beginPath();
  ctx.arc(size * 0.078, headY - size * 0.015, size * 0.02, 0, Math.PI * 2);
  ctx.fill();
  if (fireEyeActive) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 200, 80, 0.72)';
    ctx.beginPath();
    ctx.arc(size * 0.078, headY - size * 0.015, size * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 紧箍（第九境后戴上）或凤翅紫金翎
  if (hasHeadband) {
    ctx.strokeStyle = '#f4cd68';
    ctx.lineWidth = Math.max(2, size * 0.028);
    ctx.beginPath();
    ctx.ellipse(0, headY - size * 0.07, size * 0.135, size * 0.04, -0.08, 0, Math.PI * 2);
    ctx.stroke();
    // 紧箍下淡淡血线
    ctx.strokeStyle = 'rgba(181, 45, 34, 0.7)';
    ctx.lineWidth = Math.max(1, size * 0.012);
    ctx.beginPath();
    ctx.moveTo(-size * 0.1, headY - size * 0.05);
    ctx.lineTo(size * 0.1, headY - size * 0.05);
    ctx.stroke();
  } else if (hasCudgel) {
    // 齐天大圣双雉翎
    ctx.strokeStyle = '#e6b85c';
    ctx.lineWidth = Math.max(1.6, size * 0.02);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, headY - size * 0.12);
      ctx.quadraticCurveTo(
        -size * 0.22 + dir * size * 0.06,
        headY - size * 0.34 + Math.sin(time * 5 + dir) * size * 0.04,
        -size * 0.42,
        headY - size * 0.25 + dir * size * 0.08
      );
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function drawCloudMount(ctx, x, y, width, time) {
  ctx.save();
  ctx.translate(x, y);
  const grad = ctx.createRadialGradient(0, 0, width * 0.1, 0, 0, width * 0.65);
  grad.addColorStop(0, 'rgba(255, 248, 224, 0.96)');
  grad.addColorStop(0.65, 'rgba(232, 212, 165, 0.78)');
  grad.addColorStop(1, 'rgba(216, 169, 78, 0)');
  ctx.fillStyle = grad;

  const puffs = [
    [-0.36, 0.02, 0.22],
    [-0.14, -0.05, 0.28],
    [0.14, -0.04, 0.26],
    [0.36, 0.03, 0.21]
  ];
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(
      px * width + Math.sin(time * 3 + px * 6) * 3,
      py * width,
      pr * width,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  // 祥云卷尾
  ctx.strokeStyle = 'rgba(248, 225, 168, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-width * 0.48, width * 0.04);
  ctx.quadraticCurveTo(-width * 0.85, -width * 0.02 + Math.sin(time * 6) * 5, -width * 1.15, width * 0.08);
  ctx.stroke();
  ctx.restore();
}

/**
 * 绘制十四境各具特色的 NPC / 标志性神魔异象（严格按体型分层比例）
 */
export function drawRealmEntity(ctx, x, y, size, type, opts = {}) {
  const { time = 0, completed = false, fireEyeActive = false, highlight = false } = opts;

  ctx.save();
  ctx.translate(x, y);

  // 选中 / 近身柔和金光涟漪
  if (highlight) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 4.5);
    ctx.strokeStyle = `rgba(244, 211, 138, ${0.35 + pulse * 0.4})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * (0.36 + pulse * 0.08), size * 0.085, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 接触阴影
  if (type !== 'buddha') {
    ctx.fillStyle = 'rgba(8, 10, 14, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.3, size * 0.065, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  switch (type) {
    case 'stone':
      drawImmortalStone(ctx, size, time, completed);
      break;
    case 'old_monkey':
    case 'old_monkey_final':
      drawOldMonkey(ctx, size, time, type === 'old_monkey_final', fireEyeActive);
      break;
    case 'raft':
      drawBambooRaft(ctx, size, time);
      break;
    case 'bodhi':
      drawBodhiMaster(ctx, size, time, fireEyeActive);
      break;
    case 'dragon_king':
      drawDragonKing(ctx, size, time, completed, fireEyeActive);
      break;
    case 'bull_king':
      drawBullKing(ctx, size, time, false);
      break;
    case 'bull_angry':
      drawBullKing(ctx, size, time, true);
      break;
    case 'official':
      drawHeavenlyOfficial(ctx, size, time, fireEyeActive);
      break;
    case 'furnace':
      drawEightTrigramsFurnace(ctx, size, time, completed, fireEyeActive);
      break;
    case 'buddha':
      drawBuddhaColossus(ctx, size, time, completed);
      break;
    case 'tang_monk':
      drawTangMonk(ctx, size, time, completed);
      break;
    case 'companions':
      drawCompanionsGroup(ctx, size, time);
      break;
    case 'white_bone':
      drawWhiteBone(ctx, size, time, fireEyeActive || highlight);
      break;
    default:
      break;
  }

  ctx.restore();
}

function drawImmortalStone(ctx, size, time, split) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 3.2);
  const drawHalf = (offsetX, tilt) => {
    ctx.save();
    ctx.translate(offsetX, 0);
    ctx.rotate(tilt);
    const g = ctx.createLinearGradient(-size * 0.35, -size, size * 0.35, 0);
    g.addColorStop(0, '#6a655b');
    g.addColorStop(0.55, '#3e3c37');
    g.addColorStop(1, '#23221f');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-size * 0.38, 0);
    ctx.lineTo(-size * 0.44, -size * 0.45);
    ctx.lineTo(-size * 0.22, -size * 0.92);
    ctx.lineTo(size * 0.16, -size * 0.96);
    ctx.lineTo(size * 0.42, -size * 0.52);
    ctx.lineTo(size * 0.36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  if (split) {
    drawHalf(-size * 0.26, -0.26);
    drawHalf(size * 0.26, 0.28);
    // 残余金烟
    const glow = ctx.createRadialGradient(0, -size * 0.25, 4, 0, -size * 0.35, size * 0.5);
    glow.addColorStop(0, 'rgba(244, 211, 138, 0.42)');
    glow.addColorStop(1, 'rgba(244, 211, 138, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -size * 0.35, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    drawHalf(0, 0);
    // 裂纹金光
    ctx.strokeStyle = `rgba(255, 216, 118, ${0.55 + pulse * 0.45})`;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = '#f4b942';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.92);
    ctx.lineTo(-size * 0.08, -size * 0.65);
    ctx.lineTo(size * 0.07, -size * 0.44);
    ctx.lineTo(-size * 0.04, -size * 0.16);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}

function drawOldMonkey(ctx, size, time, isFinal, fireEye) {
  // 火眼金睛或终章下显现背后淡墨佛掌与墨灵光环
  if (fireEye || isFinal) {
    ctx.save();
    const aura = ctx.createRadialGradient(0, -size * 0.55, 4, 0, -size * 0.55, size * 0.72);
    aura.addColorStop(0, isFinal ? 'rgba(244, 211, 138, 0.38)' : 'rgba(92, 224, 214, 0.34)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -size * 0.55, size * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 枯木拐杖
  ctx.strokeStyle = '#5a412a';
  ctx.lineWidth = Math.max(2.5, size * 0.036);
  ctx.beginPath();
  ctx.moveTo(-size * 0.18, 0);
  ctx.quadraticCurveTo(-size * 0.22, -size * 0.5, -size * 0.14, -size * 0.88);
  ctx.stroke();

  // 佝偻袍身
  ctx.fillStyle = isFinal ? '#332b24' : '#4a433b';
  ctx.beginPath();
  ctx.moveTo(-size * 0.16, 0);
  ctx.quadraticCurveTo(-size * 0.2, -size * 0.55, -size * 0.02, -size * 0.72);
  ctx.quadraticCurveTo(size * 0.18, -size * 0.62, size * 0.15, 0);
  ctx.closePath();
  ctx.fill();

  // 白眉白须猴首
  ctx.fillStyle = '#b9afa1';
  ctx.beginPath();
  ctx.arc(-size * 0.02, -size * 0.78 + Math.sin(time * 2) * 1.5, size * 0.125, 0, Math.PI * 2);
  ctx.fill();
  // 长白须
  ctx.fillStyle = '#e9e4d9';
  ctx.beginPath();
  ctx.moveTo(-size * 0.09, -size * 0.72);
  ctx.lineTo(size * 0.02, -size * 0.72);
  ctx.lineTo(-size * 0.05, -size * 0.5);
  ctx.closePath();
  ctx.fill();
}

function drawBambooRaft(ctx, size, time) {
  const bob = Math.sin(time * 2.5) * size * 0.04;
  ctx.translate(0, bob);
  // 竹排
  ctx.fillStyle = '#736544';
  ctx.beginPath();
  ctx.roundRect(-size * 0.65, -size * 0.14, size * 1.3, size * 0.14, size * 0.06);
  ctx.fill();
  ctx.strokeStyle = '#3c3321';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size * 0.22, -size * 0.14);
    ctx.lineTo(i * size * 0.22, 0);
    ctx.stroke();
  }
  // 桅杆与树叶帆
  ctx.strokeStyle = '#54432a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.14);
  ctx.lineTo(0, -size * 0.95);
  ctx.stroke();

  ctx.fillStyle = 'rgba(214, 204, 178, 0.88)';
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.9);
  ctx.quadraticCurveTo(size * 0.46, -size * 0.65 + Math.sin(time * 3) * 4, size * 0.34, -size * 0.26);
  ctx.lineTo(0, -size * 0.34);
  ctx.closePath();
  ctx.fill();
}

function drawBodhiMaster(ctx, size, time, fireEye) {
  // 清雅道光
  const halo = ctx.createRadialGradient(0, -size * 0.72, 6, 0, -size * 0.72, size * 0.45);
  halo.addColorStop(0, fireEye ? 'rgba(92, 224, 214, 0.38)' : 'rgba(244, 224, 168, 0.32)');
  halo.addColorStop(1, 'rgba(244, 224, 168, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -size * 0.72, size * 0.45, 0, Math.PI * 2);
  ctx.fill();

  // 蒲团
  ctx.fillStyle = '#6e583b';
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.05, size * 0.34, size * 0.09, 0, 0, Math.PI * 2);
  ctx.fill();

  // 宽大鹤氅道袍
  ctx.fillStyle = '#ddd4bf';
  ctx.beginPath();
  ctx.moveTo(-size * 0.3, -size * 0.06);
  ctx.quadraticCurveTo(-size * 0.24, -size * 0.56, 0, -size * 0.72);
  ctx.quadraticCurveTo(size * 0.24, -size * 0.56, size * 0.3, -size * 0.06);
  ctx.closePath();
  ctx.fill();

  // 头部与拂尘/戒尺
  ctx.fillStyle = '#e7cfb0';
  ctx.beginPath();
  ctx.arc(0, -size * 0.78, size * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2ede0';
  ctx.beginPath();
  ctx.arc(0, -size * 0.87, size * 0.065, 0, Math.PI * 2);
  ctx.fill();

  // 戒尺
  ctx.strokeStyle = '#9c6e32';
  ctx.lineWidth = Math.max(2.5, size * 0.03);
  ctx.beginPath();
  ctx.moveTo(-size * 0.14, -size * 0.42);
  ctx.lineTo(-size * 0.36, -size * 0.62 + Math.sin(time * 2.5) * 4);
  ctx.stroke();
}

function drawDragonKing(ctx, size, time, taken, fireEye) {
  // 定海神针（未取走时在旁矗立发金光）
  if (!taken) {
    const pGlow = 0.6 + 0.4 * Math.sin(time * 4);
    ctx.save();
    ctx.fillStyle = '#821c16';
    ctx.fillRect(-size * 0.58, -size * 1.12, size * 0.13, size * 1.12);
    ctx.fillStyle = `rgba(244, 211, 138, ${pGlow})`;
    ctx.fillRect(-size * 0.6, -size * 1.12, size * 0.17, size * 0.14);
    ctx.fillRect(-size * 0.6, -size * 0.14, size * 0.17, size * 0.14);
    ctx.restore();
  }

  // 巍峨龙袍（高大威严）
  const robe = ctx.createLinearGradient(0, -size * 0.9, 0, 0);
  robe.addColorStop(0, '#1e6e78');
  robe.addColorStop(0.55, '#154b58');
  robe.addColorStop(1, '#0d2c36');
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(-size * 0.25, 0);
  ctx.lineTo(-size * 0.2, -size * 0.72);
  ctx.lineTo(size * 0.2, -size * 0.72);
  ctx.lineTo(size * 0.28, 0);
  ctx.closePath();
  ctx.fill();

  // 金龙纹饰
  ctx.strokeStyle = fireEye ? '#7ee3da' : '#e0b354';
  ctx.lineWidth = 2;
  ctx.strokeRect(-size * 0.11, -size * 0.62, size * 0.22, size * 0.38);

  // 龙头与金角
  ctx.fillStyle = '#3d8f8c';
  ctx.beginPath();
  ctx.arc(0, -size * 0.84, size * 0.125, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f0c76e';
  ctx.lineWidth = 3;
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(d * size * 0.07, -size * 0.94);
    ctx.lineTo(d * size * 0.18, -size * 1.09);
    ctx.stroke();
  }
}

function drawBullKing(ctx, size, time, angry) {
  // 火焰光晕（火焰山反目态）
  if (angry) {
    const fl = ctx.createRadialGradient(0, -size * 0.55, 10, 0, -size * 0.55, size * 0.75);
    fl.addColorStop(0, 'rgba(255, 88, 42, 0.45)');
    fl.addColorStop(1, 'rgba(255, 60, 20, 0)');
    ctx.fillStyle = fl;
    ctx.beginPath();
    ctx.arc(0, -size * 0.55, size * 0.75, 0, Math.PI * 2);
    ctx.fill();
  }

  // 魁梧双肩铁甲
  ctx.fillStyle = angry ? '#361515' : '#3a2920';
  ctx.beginPath();
  ctx.moveTo(-size * 0.32, 0);
  ctx.lineTo(-size * 0.36, -size * 0.68);
  ctx.lineTo(size * 0.36, -size * 0.68);
  ctx.lineTo(size * 0.32, 0);
  ctx.closePath();
  ctx.fill();

  // 金边护胸
  ctx.fillStyle = angry ? '#a82c20' : '#d6993d';
  ctx.beginPath();
  ctx.roundRect(-size * 0.2, -size * 0.64, size * 0.4, size * 0.28, size * 0.05);
  ctx.fill();

  // 牛首与弯曲双角
  ctx.fillStyle = '#2b201c';
  ctx.beginPath();
  ctx.arc(0, -size * 0.8, size * 0.145, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#e8dcc3';
  ctx.lineWidth = Math.max(4, size * 0.045);
  ctx.lineCap = 'round';
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(d * size * 0.1, -size * 0.86);
    ctx.quadraticCurveTo(d * size * 0.32, -size * 0.9, d * size * 0.28, -size * 1.08);
    ctx.stroke();
  }

  // 武器或酒碗
  if (angry) {
    // 混铁棍 + 身旁红孩儿火影
    ctx.strokeStyle = '#737982';
    ctx.lineWidth = Math.max(4, size * 0.042);
    ctx.beginPath();
    ctx.moveTo(-size * 0.4, -size * 0.1);
    ctx.lineTo(-size * 0.22, -size * 1.05);
    ctx.stroke();

    // 红孩儿剪影
    ctx.fillStyle = '#c93822';
    ctx.beginPath();
    ctx.arc(size * 0.44, -size * 0.36 + Math.sin(time * 5) * 4, size * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8682c';
    ctx.beginPath();
    ctx.moveTo(size * 0.36, -size * 0.08);
    ctx.lineTo(size * 0.44, -size * 0.3);
    ctx.lineTo(size * 0.52, -size * 0.08);
    ctx.closePath();
    ctx.fill();
  } else {
    // 举起的大酒碗
    ctx.fillStyle = '#f0c76e';
    ctx.beginPath();
    ctx.arc(-size * 0.34, -size * 0.55 + Math.sin(time * 3) * 3, size * 0.08, 0, Math.PI);
    ctx.fill();
  }
}

function drawHeavenlyOfficial(ctx, size, time, fireEye) {
  // 朱紫官袍
  ctx.fillStyle = '#7a2534';
  ctx.beginPath();
  ctx.moveTo(-size * 0.18, 0);
  ctx.lineTo(-size * 0.14, -size * 0.72);
  ctx.lineTo(size * 0.14, -size * 0.72);
  ctx.lineTo(size * 0.2, 0);
  ctx.closePath();
  ctx.fill();

  // 玉笏板（火眼下变暗账红光）
  ctx.fillStyle = fireEye ? '#ff5f4d' : '#ebe2ce';
  ctx.fillRect(-size * 0.17, -size * 0.62, size * 0.06, size * 0.24);

  // 头部与乌纱金冠
  ctx.fillStyle = '#ead3b7';
  ctx.beginPath();
  ctx.arc(0, -size * 0.82, size * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(-size * 0.11, -size * 0.94, size * 0.22, size * 0.08);
  ctx.strokeStyle = '#d8a94e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-size * 0.22, -size * 0.9);
  ctx.lineTo(size * 0.22, -size * 0.9);
  ctx.stroke();
}

function drawEightTrigramsFurnace(ctx, size, time, toppled, fireEye) {
  ctx.save();
  if (toppled) {
    ctx.translate(size * 0.12, -size * 0.14);
    ctx.rotate(0.55);
  }

  // 三足青铜丹炉
  const g = ctx.createLinearGradient(-size * 0.35, -size, size * 0.35, 0);
  g.addColorStop(0, '#785a3a');
  g.addColorStop(0.5, '#473322');
  g.addColorStop(1, '#261a12');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.48, size * 0.36, size * 0.32, 0, 0, Math.PI * 2);
  ctx.fill();
  // 炉足
  ctx.fillRect(-size * 0.26, -size * 0.22, size * 0.1, size * 0.22);
  ctx.fillRect(size * 0.16, -size * 0.22, size * 0.1, size * 0.22);

  // 八卦暗纹与巽位风口光
  ctx.strokeStyle = fireEye ? '#67d4cb' : '#ff8a3d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -size * 0.48, size * 0.16, 0, Math.PI * 2);
  ctx.stroke();

  // 喷涌三昧真火
  const flameH = size * (0.42 + 0.12 * Math.sin(time * 9));
  const fGrad = ctx.createRadialGradient(0, -size * 0.82, 4, 0, -size * 0.85, flameH);
  fGrad.addColorStop(0, 'rgba(255, 232, 128, 0.95)');
  fGrad.addColorStop(0.45, 'rgba(235, 86, 32, 0.8)');
  fGrad.addColorStop(1, 'rgba(180, 28, 16, 0)');
  ctx.fillStyle = fGrad;
  ctx.beginPath();
  ctx.arc(0, -size * 0.86, flameH, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBuddhaColossus(ctx, size, time, completed) {
  // 遮天蔽日的如来巨掌与垂目金相（体量极度宏大）
  const hover = Math.sin(time * 1.4) * size * 0.015;
  ctx.save();
  ctx.translate(0, hover);

  // 万丈背光
  const halo = ctx.createRadialGradient(0, -size * 0.56, size * 0.08, 0, -size * 0.56, size * 0.62);
  halo.addColorStop(0, 'rgba(248, 214, 128, 0.42)');
  halo.addColorStop(0.6, 'rgba(202, 146, 56, 0.14)');
  halo.addColorStop(1, 'rgba(202, 146, 56, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -size * 0.56, size * 0.62, 0, Math.PI * 2);
  ctx.fill();

  // 五指巨山掌影
  const palmGrad = ctx.createLinearGradient(0, -size, 0, 0);
  palmGrad.addColorStop(0, completed ? '#6b5a42' : '#c99c4e');
  palmGrad.addColorStop(0.55, completed ? '#42382b' : '#7d5b2d');
  palmGrad.addColorStop(1, '#261e16');
  ctx.fillStyle = palmGrad;

  const fingers = [
    [-0.36, 0.62, 0.11],
    [-0.19, 0.84, 0.12],
    [0.0, 0.96, 0.135],
    [0.19, 0.82, 0.12],
    [0.35, 0.58, 0.11]
  ];
  for (const [fx, fh, fw] of fingers) {
    ctx.beginPath();
    ctx.roundRect((fx - fw * 0.5) * size, -fh * size, fw * size, fh * size, fw * size * 0.48);
    ctx.fill();
  }
  // 掌心山麓
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.16, size * 0.45, size * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  // 金字压帖（完成五指山后飘动）
  if (completed) {
    ctx.fillStyle = '#f2cf78';
    ctx.fillRect(-size * 0.035, -size * 0.98, size * 0.07, size * 0.18);
    ctx.fillStyle = '#9c231b';
    ctx.fillRect(-size * 0.015, -size * 0.95, size * 0.03, size * 0.12);
  }

  ctx.restore();
}

function drawTangMonk(ctx, size, time, completed) {
  // 素白僧袍与朱红袈裟
  ctx.fillStyle = '#e7e1d1';
  ctx.beginPath();
  ctx.moveTo(-size * 0.18, 0);
  ctx.lineTo(-size * 0.13, -size * 0.72);
  ctx.lineTo(size * 0.13, -size * 0.72);
  ctx.lineTo(size * 0.2, 0);
  ctx.closePath();
  ctx.fill();

  // 斜披袈裟
  ctx.fillStyle = '#b52d22';
  ctx.beginPath();
  ctx.moveTo(-size * 0.13, -size * 0.7);
  ctx.lineTo(size * 0.15, -size * 0.42);
  ctx.lineTo(size * 0.18, -size * 0.15);
  ctx.lineTo(-size * 0.16, -size * 0.44);
  ctx.closePath();
  ctx.fill();

  // 僧首与五佛冠
  ctx.fillStyle = '#efd8be';
  ctx.beginPath();
  ctx.arc(0, -size * 0.82, size * 0.105, 0, Math.PI * 2);
  ctx.fill();

  // 九环锡杖
  ctx.strokeStyle = '#d8a94e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(size * 0.24, 0);
  ctx.lineTo(size * 0.24, -size * 0.96);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size * 0.24, -size * 0.96, size * 0.06, 0, Math.PI * 2);
  ctx.stroke();

  // 未揭符时上方悬一张金帖
  if (!completed) {
    ctx.fillStyle = '#f2d17c';
    ctx.fillRect(-size * 0.45, -size * 0.9 + Math.sin(time * 3) * 4, size * 0.12, size * 0.28);
  }
}

function drawCompanionsGroup(ctx, size, time) {
  // 猪八戒（左侧魁梧）
  ctx.save();
  ctx.translate(-size * 0.42, 0);
  ctx.fillStyle = '#2d3138';
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.36, size * 0.22, size * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#dfb7a8';
  ctx.beginPath();
  ctx.arc(0, -size * 0.78, size * 0.13, 0, Math.PI * 2);
  ctx.fill();
  // 九齿钉耙
  ctx.strokeStyle = '#c2a673';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-size * 0.2, 0);
  ctx.lineTo(-size * 0.12, -size * 0.98);
  ctx.stroke();
  ctx.restore();

  // 沙和尚（中间沉稳）
  ctx.save();
  ctx.translate(0, 0);
  ctx.fillStyle = '#3f4752';
  ctx.beginPath();
  ctx.roundRect(-size * 0.15, -size * 0.7, size * 0.3, size * 0.7, size * 0.08);
  ctx.fill();
  // 九颗骷髅念珠
  ctx.fillStyle = '#e5dfd0';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * size * 0.05, -size * 0.54 + Math.abs(i) * size * 0.02, size * 0.025, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c8a98e';
  ctx.beginPath();
  ctx.arc(0, -size * 0.82, size * 0.105, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 白龙马（右侧素白骏影）
  ctx.save();
  ctx.translate(size * 0.48, Math.sin(time * 2.2) * 2);
  ctx.fillStyle = '#ebe8df';
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.38, size * 0.26, size * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-size * 0.18, -size * 0.32, size * 0.06, size * 0.32);
  ctx.fillRect(size * 0.12, -size * 0.32, size * 0.06, size * 0.32);
  ctx.beginPath();
  ctx.moveTo(-size * 0.18, -size * 0.44);
  ctx.lineTo(-size * 0.28, -size * 0.72);
  ctx.lineTo(-size * 0.14, -size * 0.76);
  ctx.lineTo(-size * 0.06, -size * 0.46);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawWhiteBone(ctx, size, time, revealSkeleton) {
  const flicker = revealSkeleton && Math.sin(time * 7) > -0.15;

  // 飘渺雾裙
  ctx.fillStyle = flicker ? 'rgba(32, 36, 42, 0.85)' : 'rgba(222, 224, 218, 0.88)';
  ctx.beginPath();
  ctx.moveTo(-size * 0.2, 0);
  ctx.quadraticCurveTo(-size * 0.14, -size * 0.55, 0, -size * 0.72);
  ctx.quadraticCurveTo(size * 0.14, -size * 0.55, size * 0.2, 0);
  ctx.closePath();
  ctx.fill();

  if (flicker) {
    // 火眼金睛下显出白骨肋骨与骷髅首
    ctx.strokeStyle = '#efe9d8';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const ry = -size * (0.38 + i * 0.07);
      ctx.beginPath();
      ctx.moveTo(-size * 0.09, ry);
      ctx.lineTo(size * 0.09, ry);
      ctx.stroke();
    }
    ctx.fillStyle = '#efe9d8';
    ctx.beginPath();
    ctx.arc(0, -size * 0.82, size * 0.105, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#121519';
    ctx.beginPath();
    ctx.arc(-size * 0.035, -size * 0.83, size * 0.025, 0, Math.PI * 2);
    ctx.arc(size * 0.035, -size * 0.83, size * 0.025, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 素衣村姑柔影
    ctx.fillStyle = '#eedac2';
    ctx.beginPath();
    ctx.arc(0, -size * 0.82, size * 0.095, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#242529';
    ctx.beginPath();
    ctx.arc(0, -size * 0.86, size * 0.095, Math.PI, Math.PI * 2);
    ctx.fill();
  }
}
