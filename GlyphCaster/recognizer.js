// ============================================================================
// GLYPHCASTER RUNE RECOGNIZER
// Multi-stroke Bidirectional Distance-Field Matcher (48x48 normalized grid)
// ============================================================================

const RuneRecognizer = (() => {
  const GRID = 48;
  const HI = 96;
  const templates = {}; // spellId -> { points, distGrid, aspect }
  let initialized = false;

  function computeDistanceGrid(binaryMask) {
    const N = GRID * GRID;
    const dist = new Float32Array(N);
    const INF = 1e6;
    for (let i = 0; i < N; i++) {
      dist[i] = binaryMask[i] ? 0 : INF;
    }
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const idx = y * GRID + x;
        if (dist[idx] === 0) continue;
        let d = dist[idx];
        if (x > 0) d = Math.min(d, dist[idx - 1] + 1);
        if (y > 0) d = Math.min(d, dist[idx - GRID] + 1);
        if (x > 0 && y > 0) d = Math.min(d, dist[idx - GRID - 1] + 1.414);
        if (x < GRID - 1 && y > 0) d = Math.min(d, dist[idx - GRID + 1] + 1.414);
        dist[idx] = d;
      }
    }
    for (let y = GRID - 1; y >= 0; y--) {
      for (let x = GRID - 1; x >= 0; x--) {
        const idx = y * GRID + x;
        let d = dist[idx];
        if (x < GRID - 1) d = Math.min(d, dist[idx + 1] + 1);
        if (y < GRID - 1) d = Math.min(d, dist[idx + GRID] + 1);
        if (x < GRID - 1 && y < GRID - 1) d = Math.min(d, dist[idx + GRID + 1] + 1.414);
        if (x > 0 && y < GRID - 1) d = Math.min(d, dist[idx + GRID - 1] + 1.414);
        dist[idx] = d;
      }
    }
    return dist;
  }

  function extractNormalizedFromMask(rawMask, rawSize) {
    let minX = rawSize, maxX = -1, minY = rawSize, maxY = -1;
    for (let y = 0; y < rawSize; y++) {
      for (let x = 0; x < rawSize; x++) {
        if (rawMask[y * rawSize + x]) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    const w = Math.max(1, maxX - minX + 1);
    const h = Math.max(1, maxY - minY + 1);
    const maxDim = Math.max(w, h);
    const targetSpan = GRID * 0.78;
    const scale = targetSpan / maxDim;
    const offsetX = (GRID - w * scale) / 2;
    const offsetY = (GRID - h * scale) / 2;

    const mask = new Uint8Array(GRID * GRID);
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (!rawMask[y * rawSize + x]) continue;
        const nx = Math.round((x - minX) * scale + offsetX);
        const ny = Math.round((y - minY) * scale + offsetY);
        for (let dy = 0; dy <= 1; dy++) {
          for (let dx = 0; dx <= 1; dx++) {
            const px = nx + dx, py = ny + dy;
            if (px >= 0 && px < GRID && py >= 0 && py < GRID) {
              mask[py * GRID + px] = 1;
            }
          }
        }
      }
    }

    const points = [];
    for (let i = 0; i < GRID * GRID; i++) {
      if (mask[i]) points.push(i);
    }

    return {
      points,
      distGrid: computeDistanceGrid(mask),
      aspect: w / h
    };
  }

  function rasterizeTemplate(drawFn) {
    const c = document.createElement('canvas');
    c.width = HI;
    c.height = HI;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, HI, HI);
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    drawFn(ctx, HI);

    const img = ctx.getImageData(0, 0, HI, HI).data;
    const rawMask = new Uint8Array(HI * HI);
    for (let i = 0; i < HI * HI; i++) {
      if (img[i * 4 + 3] > 40) rawMask[i] = 1;
    }
    return extractNormalizedFromMask(rawMask, HI);
  }

  function init() {
    if (initialized) return;
    SPELLS.forEach(sp => {
      templates[sp.id] = rasterizeTemplate((ctx, s) => sp.drawTemplate(ctx, s));
    });
    initialized = true;
  }

  function strokeLength(strokes) {
    let total = 0;
    for (const st of strokes) {
      for (let i = 1; i < st.length; i++) {
        total += Math.hypot(st[i].x - st[i - 1].x, st[i].y - st[i - 1].y);
      }
    }
    return total;
  }

  function rasterizeUserStrokes(strokes, stretchX = 1) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const st of strokes) {
      for (const p of st) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
    }
    const rawW = Math.max(12, maxX - minX);
    const rawH = Math.max(12, maxY - minY);
    const w = rawW * stretchX;
    const h = rawH;
    const maxDim = Math.max(w, h);
    const targetSpan = GRID * 0.78;
    const scale = targetSpan / maxDim;
    const offsetX = (GRID - w * scale) / 2;
    const offsetY = (GRID - h * scale) / 2;

    const c = document.createElement('canvas');
    c.width = GRID;
    c.height = GRID;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, GRID, GRID);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const st of strokes) {
      if (st.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo((st[0].x - minX) * stretchX * scale + offsetX, (st[0].y - minY) * scale + offsetY);
      for (let i = 1; i < st.length; i++) {
        ctx.lineTo((st[i].x - minX) * stretchX * scale + offsetX, (st[i].y - minY) * scale + offsetY);
      }
      ctx.stroke();
    }

    const img = ctx.getImageData(0, 0, GRID, GRID).data;
    const mask = new Uint8Array(GRID * GRID);
    const points = [];
    for (let i = 0; i < GRID * GRID; i++) {
      if (img[i * 4 + 3] > 40) {
        mask[i] = 1;
        points.push(i);
      }
    }
    return {
      points,
      distGrid: computeDistanceGrid(mask),
      aspect: rawW / rawH
    };
  }

  function scoreVariant(user, tpl, stretchPenalty) {
    let fwd = 0;
    for (let i = 0; i < user.points.length; i++) {
      fwd += tpl.distGrid[user.points[i]];
    }
    fwd /= user.points.length;

    let bwd = 0;
    for (let i = 0; i < tpl.points.length; i++) {
      bwd += user.distGrid[tpl.points[i]];
    }
    bwd /= tpl.points.length;

    const aspectDiff = Math.abs(Math.log((user.aspect || 1) / (tpl.aspect || 1)));
    return 0.50 * fwd + 0.50 * bwd + aspectDiff * 0.55 + stretchPenalty;
  }

  function recognize(strokes, candidateIds = null) {
    init();
    if (!strokes || !strokes.length || strokeLength(strokes) < 28) {
      return [];
    }

    const variants = [
      { user: rasterizeUserStrokes(strokes, 1.0), pen: 0 },
      { user: rasterizeUserStrokes(strokes, 0.82), pen: 0.14 },
      { user: rasterizeUserStrokes(strokes, 1.22), pen: 0.14 }
    ].filter(v => v.user.points.length > 0);

    if (!variants.length) return [];

    const pool = candidateIds
      ? SPELLS.filter(s => candidateIds.includes(s.id))
      : SPELLS;

    const results = pool.map(sp => {
      const tpl = templates[sp.id];
      let bestLoss = Infinity;
      for (const v of variants) {
        const l = scoreVariant(v.user, tpl, v.pen);
        if (l < bestLoss) bestLoss = l;
      }
      const confidence = Math.max(1, Math.min(99, Math.round(100 * Math.exp(-bestLoss * 0.21))));

      return { spell: sp, loss: bestLoss, confidence };
    });

    results.sort((a, b) => a.loss - b.loss);
    return results;
  }

  return { init, recognize, strokeLength };
})();
