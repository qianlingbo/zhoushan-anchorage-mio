/** 连续山水长卷。静态皴染按境缓存；云水留白由整个画幅共享。 */
const PAPER = '#e9dfc6';
const INK = '#39433b';
const cache = new Map();

function random(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function ridgeHeight(column, layer) {
  const jitter = random(column * 513 + layer * 781 + 41)() * 0.035;
  return 0.36 + layer * 0.115 - Math.pow(Math.sin(column * 0.19 + layer * 1.4), 2) * (0.13 + layer * 0.035) + jitter;
}

export function createInkSegment(index) {
  const rng = random(index * 3917 + 733);
  return {
    ridges: Array.from({ length: 3 }, (_, layer) => Array.from({ length: 37 }, (_, j) => ({
      x: j / 36,
      y: ridgeHeight(index * 36 + j, layer)
    }))),
    texture: Array.from({ length: 95 }, () => ({ x: rng(), y: rng(), size: rng(), lean: rng() - 0.5 })),
    trees: Array.from({ length: 14 }, () => ({ x: rng(), y: rng(), scale: 0.55 + rng() * 0.6 })),
    seed: index
  };
}

function line(ctx, points, color = INK, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const p of points.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.stroke();
}

function mountain(ctx, points, w, h, layer, texture) {
  const colors = ['#b5b9a5', '#8b9a89', '#657e70'];
  ctx.save();
  ctx.globalAlpha = [0.36, 0.39, 0.65][layer];
  ctx.beginPath();
  ctx.moveTo(0, h * 0.74);
  for (const p of points) ctx.lineTo(p.x * w, p.y * h);
  ctx.lineTo(w, h * 0.74);
  ctx.closePath();
  ctx.fillStyle = colors[layer];
  ctx.fill();
  ctx.strokeStyle = '#536b5d';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.clip();
  // 披麻皴：顺山势疏密相间，不用整片深色填满山腹。
  for (const t of texture) {
    const x = t.x * w;
    const y = (0.24 + t.y * 0.42) * h;
    const length = (0.025 + t.size * 0.09) * h;
    ctx.globalAlpha = 0.1 + t.size * 0.16;
    ctx.strokeStyle = '#344b40';
    ctx.lineWidth = 0.6 + t.size * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 11, y + length * 0.3, x + t.lean * 27, y + length * 0.65, x + t.lean * 42, y + length);
    ctx.stroke();
    ctx.globalAlpha *= 0.45;
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 3);
    ctx.lineTo(x + t.lean * 42 + 4, y + length);
    ctx.stroke();
  }
  ctx.restore();
}

function pine(ctx, x, y, size, seed, peach = false) {
  const rng = random(seed);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#4b4b36';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-12, -28, 13, -46, -3, -79);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? -1 : 1;
    const by = -24 - i * 9;
    const bx = side * (25 - i * 2);
    line(ctx, [[0, by + 10], [bx * 0.55, by], [bx, by - 2]], '#4c4934', 1.5);
    for (let j = 0; j < 11; j++) {
      ctx.globalAlpha = 0.3 + rng() * 0.35;
      ctx.fillStyle = peach ? ['#9a5d56', '#b77c71', '#d1a39a'][j % 3] : ['#4c6450', '#667555', '#344e42'][j % 3];
      ctx.beginPath();
      ctx.ellipse(bx + (rng() - 0.5) * 36, by + (rng() - 0.5) * 14, 4 + rng() * 7, 2 + rng() * 4, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function house(ctx, x, y, scale, storeys = 1, red = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let level = 0; level < storeys; level++) {
    const base = -level * 28;
    const half = 25 - level * 2;
    ctx.fillStyle = '#d7ceb1';
    ctx.fillRect(-half, base - 28, half * 2, 28);
    ctx.strokeStyle = red ? '#92634d' : '#6a6751';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-half, base - 28, half * 2, 28);
    for (let j = -1; j <= 1; j++) {
      ctx.fillStyle = red ? '#976147' : '#77735a';
      ctx.fillRect(j * 14 - 2, base - 22, 4, 22);
    }
    ctx.beginPath();
    ctx.moveTo(-half - 14, base - 25);
    ctx.quadraticCurveTo(-half - 2, base - 25, 0, base - 43);
    ctx.quadraticCurveTo(half + 2, base - 25, half + 14, base - 25);
    ctx.quadraticCurveTo(0, base - 19, -half - 14, base - 25);
    ctx.fillStyle = '#596458';
    ctx.fill();
    ctx.strokeStyle = '#3d4e43';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    for (let j = -half; j < half; j += 5) line(ctx, [[j, base - 28], [j * 0.65, base - 35]], '#8a927a', 0.7);
  }
  ctx.restore();
}

function bridge(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#6e715c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-105, 5);
  ctx.quadraticCurveTo(0, -74, 105, 5);
  ctx.stroke();
  ctx.strokeStyle = '#c9c2a4';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = '#6e715c';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-108, -10);
  ctx.quadraticCurveTo(0, -94, 108, -10);
  ctx.stroke();
  for (let i = -90; i <= 90; i += 15) {
    const top = -54 * (1 - (i / 105) ** 2);
    line(ctx, [[i, top], [i, top + 14]], '#6e715c', 1.6);
  }
  ctx.restore();
}

function boat(ctx, x, y, scale, sail = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#74745c';
  ctx.beginPath();
  ctx.moveTo(-35, 0); ctx.quadraticCurveTo(0, 15, 35, -2); ctx.lineTo(27, 9); ctx.lineTo(-24, 11); ctx.closePath(); ctx.fill();
  if (sail) {
    line(ctx, [[0, 1], [0, -62]], '#5c604d', 1.8);
    ctx.beginPath(); ctx.moveTo(3, -59); ctx.quadraticCurveTo(30, -35, 24, -8); ctx.lineTo(3, -10); ctx.closePath();
    ctx.fillStyle = '#d3c7a8'; ctx.fill(); ctx.strokeStyle = '#8e876b'; ctx.lineWidth = 0.7; ctx.stroke();
    for (let i = 0; i < 5; i++) line(ctx, [[3, -16 - i * 8], [25 - i * 2, -15 - i * 8]], '#9b9175', 0.6);
  }
  ctx.restore();
}

function walker(ctx, x, y, color, basket = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#4c4d3b'; ctx.beginPath(); ctx.arc(0, -15, 2.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(-2, -12); ctx.lineTo(2, -12); ctx.lineTo(4, -3); ctx.lineTo(-5, -3); ctx.closePath(); ctx.fill();
  line(ctx, [[-2, -3], [-3, 1]], '#4c4d3b', 1);
  line(ctx, [[1, -3], [3, 1]], '#4c4d3b', 1);
  if (basket) {
    line(ctx, [[-10, -10], [11, -10]], '#625c42', 0.7);
    ctx.fillStyle = '#a49264'; ctx.fillRect(-10, -6, 5, 4); ctx.fillRect(7, -6, 5, 4);
    line(ctx, [[-8, -10], [-8, -6]], '#625c42', 0.6); line(ctx, [[9, -10], [9, -6]], '#625c42', 0.6);
  }
  ctx.restore();
}

function paintSegment(ctx, w, h, index, realm, motifsOnly = false) {
  const data = createInkSegment(index);
  const rng = random(index * 41 + 200);
  const id = realm?.id || '';
  if (!motifsOnly) {
  for (let i = 0; i < 3; i++) mountain(ctx, data.ridges[i], w, h, i, data.texture);

  // 山腰云气用纸色洗出，留出人物与道路之间的呼吸。
  ctx.save();
  ctx.fillStyle = PAPER;
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = 0.11 + i * 0.025;
    ctx.beginPath(); ctx.ellipse(w * (i / 4), h * (0.53 + (i % 2) * 0.035), w * 0.29, h * 0.037, -0.03, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // 贯穿长卷的浅水、汀岸和游径，不以矩形场景分割。
  ctx.fillStyle = '#d3d5bd';
  ctx.globalAlpha = 0.5;
  ctx.beginPath(); ctx.moveTo(0, h * 0.68);
  ctx.bezierCurveTo(w * 0.28, h * 0.61, w * 0.71, h * 0.77, w, h * 0.68);
  ctx.lineTo(w, h * 0.84); ctx.lineTo(0, h * 0.84); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  for (let i = 0; i < 30; i++) {
    const x = rng() * w, y = h * (0.66 + rng() * 0.12);
    line(ctx, [[x, y], [x + 7 + rng() * 34, y - 1]], 'rgba(89,111,93,.2)', 0.7);
  }
  ctx.beginPath(); ctx.moveTo(0, h * 0.792);
  ctx.bezierCurveTo(w * 0.3, h * 0.779, w * 0.62, h * 0.811, w, h * 0.792);
  ctx.strokeStyle = '#d9caaa'; ctx.lineWidth = h * 0.057; ctx.stroke();
  ctx.strokeStyle = '#9b9d80'; ctx.lineWidth = 0.7; ctx.stroke();
  }

  // 台地、村舍与山寺：每境的行旅内容不同，仍用同一套墨色笔法。
  const palace = id === 'dragon_palace' || id === 'lingshan' || id === 'furnace';
  const village = id === 'companions' || id === 'brotherhood';
  if (id === 'raft') {
    boat(ctx, w * 0.34, h * 0.7, 0.85);
    boat(ctx, w * 0.77, h * 0.73, 0.58);
    bridge(ctx, w * 0.87, h * 0.66, 0.7);
  } else {
    const count = village ? 9 : palace ? 5 : 3;
    for (let i = 0; i < count; i++) {
      const x = w * (0.19 + i * (0.64 / count));
      const y = h * (0.59 + (i % 3) * 0.025);
      house(ctx, x, y, (0.6 + rng() * 0.4) * (palace ? 1.3 : 1), palace ? 2 + i % 2 : i % 3 === 0 ? 2 : 1, palace);
    }
    if (village || id === 'peach_garden') bridge(ctx, w * 0.73, h * 0.72, 0.8);
    boat(ctx, w * 0.12, h * 0.73, 0.48, index % 2 === 0);
  }
  for (let i = 0; i < (motifsOnly ? 4 : data.trees.length); i++) {
    const tree = data.trees[i];
    const y = h * (0.58 + tree.y * 0.12);
    pine(ctx, tree.x * w, y, tree.scale * h / 850, index * 100 + i, id === 'peach_garden' || id === 'waterfall');
  }

  if (id === 'waterfall' || id === 'stone') {
    for (let i = 0; i < 5; i++) line(ctx, [[w * 0.31 + i * 3, h * 0.32], [w * 0.305 + i * 3, h * 0.56]], 'rgba(240,235,214,.75)', 2);
  }
  if (id === 'wuzhi_mountain') {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#64745d'; ctx.globalAlpha = 0.58;
      ctx.beginPath(); ctx.ellipse(w * (0.39 + i * 0.052), h * 0.45, w * 0.041, h * (0.12 + Math.sin(i / 4 * Math.PI) * 0.09), 0.08, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (id === 'bull_betrayal' || id === 'furnace') {
    ctx.strokeStyle = 'rgba(148,76,43,.35)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 12; i++) {
      const x = w * (0.14 + i * 0.065);
      ctx.beginPath(); ctx.moveTo(x, h * 0.65); ctx.bezierCurveTo(x - 12, h * 0.59, x + 18, h * 0.57, x + 3, h * 0.51); ctx.stroke();
    }
  }
  // 卷中小人物仅作风俗点景，与可对话主角区分尺度。
  for (let i = 0; i < (village ? 12 : 5); i++) {
    walker(ctx, w * (0.1 + rng() * 0.8), h * (0.755 + rng() * 0.023), ['#6f7962', '#99765a', '#7c7c65'][i % 3], i % 3 === 0);
  }
  // 近岸苔点与芦草，均控制在人物脚下或远离主角的岸边。
  for (const t of data.texture) {
    const x = t.x * w, y = h * (0.84 + t.y * 0.08);
    ctx.fillStyle = 'rgba(79,95,66,.24)'; ctx.beginPath(); ctx.ellipse(x, y, 1 + t.size * 3, 0.7 + t.size, 0, 0, Math.PI * 2); ctx.fill();
    if (t.size > 0.7) line(ctx, [[x, y], [x - 4, y - 11], [x, y], [x + 2, y - 14]], 'rgba(85,100,69,.35)', 0.7);
  }
}

export function drawInkLandscape(ctx, { width, height, cameraX = 0, segmentWidth, realms = [], painting = null }) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, width, height);
  const paintingWidth = painting?.naturalWidth || painting?.width || 0;
  const paintingHeight = painting?.naturalHeight || painting?.height || 0;
  const hasPainting = paintingWidth > 0 && paintingHeight > 0;
  if (hasPainting) {
    // 全景横跨多个境域；相邻画段交替反向，画边会在同一山势上接合。
    // 镜头始终在这一张连续画面中移动，不在每境重新居中相同的背景。
    const tileWidth = Math.max(segmentWidth * 2.25, height * paintingWidth / paintingHeight);
    const tileFirst = Math.floor(cameraX / tileWidth);
    const tileLast = Math.floor((cameraX + width) / tileWidth);
    for (let tile = tileFirst; tile <= tileLast; tile++) {
      const left = tile * tileWidth - cameraX;
      ctx.save();
      ctx.translate(left + (tile % 2 ? tileWidth : 0), 0);
      if (tile % 2) ctx.scale(-1, 1);
      ctx.drawImage(painting, 0, 0, tileWidth, height);
      ctx.restore();
    }
    // 淡洗近岸，给可操作人物留出宣纸上的落脚位置。
    const wash = ctx.createLinearGradient(0, height * 0.68, 0, height);
    wash.addColorStop(0, 'rgba(233,223,198,0)');
    wash.addColorStop(0.48, 'rgba(233,223,198,.22)');
    wash.addColorStop(1, 'rgba(233,223,198,.6)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, height * 0.68, width, height * 0.32);
  }
  const first = Math.max(0, Math.floor(cameraX / segmentWidth));
  const last = Math.min(realms.length - 1, Math.ceil((cameraX + width) / segmentWidth));
  for (let index = first; index <= last; index++) {
    const key = `${index}:${Math.round(segmentWidth)}:${Math.round(height)}:${hasPainting ? `${paintingWidth}x${paintingHeight}` : 'ink'}`;
    let panel = cache.get(key);
    if (!panel) {
      panel = document.createElement('canvas');
      panel.width = Math.ceil(segmentWidth);
      panel.height = Math.ceil(height);
      paintSegment(panel.getContext('2d'), panel.width, panel.height, index, realms[index], hasPainting);
      cache.set(key, panel);
      if (cache.size > 6) cache.delete(cache.keys().next().value);
    }
    ctx.globalAlpha = hasPainting ? 0.32 : 1;
    ctx.drawImage(panel, index * segmentWidth - cameraX, 0, segmentWidth, height);
  }
  ctx.globalAlpha = 1;
  // 细纤维横贯整张宣纸，不随境域出现拼图边界。
  ctx.strokeStyle = 'rgba(97,84,54,.035)';
  ctx.lineWidth = 0.6;
  for (let y = 5; y < height; y += 6) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y + 0.6); ctx.stroke();
  }
  ctx.restore();
}
