// ============================================================================
// GLYPHCASTER: RUNES OF FLOW — Core Game Engine & Arcane Slate
// ============================================================================

const SAVE_KEY = 'glyphcaster_save_v1';

const App = {
  view: 'map', // 'map' | 'battle' | 'grimoire'
  save: loadSave(),
  battle: null,
  strokes: [],
  sparks: [],
  isDrawing: false,
  liveMatches: [],
  showTraceUntil: 0,
  animRaf: null
};

function defaultSave() {
  return {
    xp: 0,
    unlockedSpells: [...STARTER_SPELLS],
    completedEncounters: {}, // encId -> { stars }
    spellMastery: {},        // spellId -> count
    sandboxMode: false,
    trialClears: 0
  };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultSave(), ...parsed };
    const set = new Set(Array.isArray(merged.unlockedSpells) && merged.unlockedSpells.length
      ? merged.unlockedSpells : STARTER_SPELLS);
    STARTER_SPELLS.forEach(s => set.add(s));
    merged.unlockedSpells = Array.from(set);
    return merged;
  } catch {
    return defaultSave();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(App.save));
  } catch {}
}

function getSpellById(id) {
  return SPELLS.find(s => s.id === id);
}

function getUnlockedSpellIds() {
  if (App.save.sandboxMode) return SPELLS.map(s => s.id);
  const set = new Set(App.save.unlockedSpells || STARTER_SPELLS);
  STARTER_SPELLS.forEach(s => set.add(s));
  return Array.from(set);
}

function getAllEncounters() {
  const list = [];
  CHAPTERS.forEach(ch => ch.encounters.forEach(enc => list.push({ ch, enc })));
  return list;
}

function isEncounterUnlocked(encId) {
  if (App.save.sandboxMode) return true;
  const all = getAllEncounters();
  const idx = all.findIndex(x => x.enc.id === encId);
  if (idx <= 0) return true;
  return Boolean(App.save.completedEncounters[all[idx - 1].enc.id]);
}

function getNextEncounter() {
  const all = getAllEncounters();
  return all.find(x => !App.save.completedEncounters[x.enc.id]) || all[all.length - 1];
}

function getWizardRank(xp) {
  if (xp >= 2200) return { title: 'Grand Archmage of Flow', level: 6 };
  if (xp >= 1300) return { title: 'High Rune Architect', level: 5 };
  if (xp >= 750)  return { title: 'Arcane Control Weaver', level: 4 };
  if (xp >= 380)  return { title: 'Sigil Tactician', level: 3 };
  if (xp >= 120)  return { title: 'Glyph Apprentice', level: 2 };
  return { title: 'Novice Rune Initiate', level: 1 };
}

function getStars(count) {
  if (!count) return 0;
  if (count >= 5) return 3;
  if (count >= 2) return 2;
  return 1;
}

// ============================================================================
// BATTLE & SPELLCASTING FLOW
// ============================================================================
function startEncounter(chId, encId) {
  if (chId !== 'trial' && !isEncounterUnlocked(encId)) {
    ArcaneSFX.wrongRune();
    return;
  }
  ArcaneSFX.blip();

  let waveQueue = [];
  let isTrial = false;
  let chapterColor = '#38bdf8';

  if (chId === 'trial') {
    isTrial = true;
    const unlockedIds = getUnlockedSpellIds();
    const allStory = getAllEncounters();
    // Weight toward lowest-mastery unlocked spells
    const sorted = [...unlockedIds].sort((a, b) => {
      const ma = App.save.spellMastery[a] || 0;
      const mb = App.save.spellMastery[b] || 0;
      return (ma - mb) + (Math.random() * 1.4 - 0.7);
    });
    const picks = sorted.slice(0, Math.min(3, sorted.length));
    waveQueue = picks.map(spId => {
      const match = allStory.find(x => x.enc.targetSpell === spId);
      if (match) return { ...match.enc, isTrial: true };
      const sp = getSpellById(spId);
      return {
        id: 'trial-' + spId,
        enemy: 'Arcane Chaos Echo',
        icon: '🌀',
        prompt: `Channel the rune that means: "${sp.meaning}"`,
        targetSpell: spId,
        unlocks: [],
        isTrial: true
      };
    });
  } else {
    const ch = CHAPTERS.find(c => c.id === chId);
    const enc = ch.encounters.find(e => e.id === encId);
    chapterColor = ch.color;
    waveQueue = [enc];
  }

  App.battle = {
    chId,
    isTrial,
    chapterColor,
    waveQueue,
    waveIdx: 0,
    hp: 100,
    mistakes: 0,
    usedTrace: false,
    finished: false,
    newlyUnlocked: [],
    lastCast: null,
    log: [
      { type: 'info', text: 'Draw the needed diagram component rune on the Arcane Slate, then click Cast Rune!' }
    ]
  };
  App.strokes = [];
  App.liveMatches = [];
  App.showTraceUntil = 0;
  App.view = 'battle';
  render();
}

function getCurrentWave() {
  if (!App.battle) return null;
  return App.battle.waveQueue[App.battle.waveIdx];
}

function clearSlate() {
  ArcaneSFX.blip();
  App.strokes = [];
  App.liveMatches = [];
  drawSlate();
  updateResonanceUI();
}

function undoStroke() {
  if (!App.strokes.length) return;
  ArcaneSFX.blip();
  App.strokes.pop();
  evaluateLiveResonance();
  drawSlate();
  updateResonanceUI();
}

function showTraceGuide() {
  if (!App.battle || App.battle.finished) return;
  ArcaneSFX.blip();
  App.battle.usedTrace = true;
  App.showTraceUntil = performance.now() + 3500;
  drawSlate();
}

function evaluateLiveResonance() {
  const candidates = getUnlockedSpellIds();
  App.liveMatches = RuneRecognizer.recognize(App.strokes, candidates);
}

function castDrawnSpell() {
  const b = App.battle;
  const wave = getCurrentWave();
  if (!b || !wave || b.finished) return;

  if (!App.strokes.length || RuneRecognizer.strokeLength(App.strokes) < 28) {
    ArcaneSFX.fizzle();
    b.log.unshift({ type: 'warn', text: 'Draw a rune on the slate before casting!' });
    renderBattleLog();
    return;
  }

  const candidates = getUnlockedSpellIds();
  const matches = RuneRecognizer.recognize(App.strokes, candidates);
  if (!matches.length || matches[0].confidence < 22) {
    ArcaneSFX.fizzle();
    b.log.unshift({ type: 'warn', text: 'The rune fizzled—shapes were too faint or tangled. Try Clear Slate or Faint Trace!' });
    renderBattleLog();
    return;
  }

  const top1 = matches[0];
  const top2 = matches[1];
  const targetId = wave.targetSpell;
  const targetSpell = getSpellById(targetId);

  const isDirectHit = top1.spell.id === targetId && top1.confidence >= 34;
  const isCloseSecond = top2 && top2.spell.id === targetId && top2.confidence >= 36 && (top2.loss - top1.loss) < 0.28;

  if (isDirectHit || isCloseSecond) {
    ArcaneSFX.castHit();
    const matched = isDirectHit ? top1 : top2;
    App.save.spellMastery[targetId] = (App.save.spellMastery[targetId] || 0) + 1;
    const xpGain = b.usedTrace ? 15 : 35;
    App.save.xp += xpGain;
    saveProgress();

    b.lastCast = { spell: targetSpell, confidence: matched.confidence, hit: true };
    b.log.unshift({
      type: 'hit',
      text: `⚡ CAST ${targetSpell.name.toUpperCase()} (${matched.confidence}% resonance)! ${targetSpell.meaning}`
    });
    triggerStageFX('cast-success');

    // Clear strokes & advance wave or finish
    App.strokes = [];
    App.liveMatches = [];
    App.showTraceUntil = 0;

    if (b.waveIdx + 1 < b.waveQueue.length) {
      b.waveIdx++;
      b.usedTrace = false;
      render();
    } else {
      completeBattle();
    }
  } else {
    ArcaneSFX.wrongRune();
    b.mistakes++;
    b.hp = Math.max(0, b.hp - 20);
    if (b.hp === 0) b.hp = 100;

    b.lastCast = { spell: top1.spell, confidence: top1.confidence, hit: false };
    b.log.unshift({
      type: 'miss',
      text: `You cast ${top1.spell.name} (${top1.confidence}%), which does "${top1.spell.meaning}" — not what this threat needs! (Hint: ${targetSpell.cue})`
    });
    triggerStageFX('cast-miss');
    App.strokes = [];
    App.liveMatches = [];
    render();
  }
}

function completeBattle() {
  const b = App.battle;
  b.finished = true;
  ArcaneSFX.victory();

  const stars = b.mistakes === 0 && !b.usedTrace ? 3 : (b.mistakes <= 2 ? 2 : 1);
  const newlyUnlocked = [];

  if (!b.isTrial) {
    const enc = b.waveQueue[0];
    const prev = App.save.completedEncounters[enc.id]?.stars || 0;
    App.save.completedEncounters[enc.id] = { stars: Math.max(prev, stars) };
    (enc.unlocks || []).forEach(spId => {
      if (!App.save.unlockedSpells.includes(spId)) {
        App.save.unlockedSpells.push(spId);
        newlyUnlocked.push(spId);
      }
    });
  } else {
    App.save.trialClears = (App.save.trialClears || 0) + 1;
  }

  b.newlyUnlocked = newlyUnlocked;
  App.save.xp += stars * 30;
  saveProgress();
  render();
}

function triggerStageFX(cls) {
  setTimeout(() => {
    const el = document.getElementById('arena-stage');
    if (!el) return;
    el.classList.remove('cast-success', 'cast-miss');
    void el.offsetWidth;
    el.classList.add(cls);
  }, 15);
}

// ============================================================================
// CANVAS DRAWING & SPARK PARTICLES
// ============================================================================
function attachCanvasHandlers() {
  const canvas = document.getElementById('rune-canvas');
  if (!canvas) return;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  canvas.onpointerdown = (e) => {
    if (App.battle?.finished) return;
    canvas.setPointerCapture(e.pointerId);
    App.isDrawing = true;
    const p = getPos(e);
    App.strokes.push([p]);
    spawnSparks(p.x, p.y, 4);
    drawSlate();
  };

  canvas.onpointermove = (e) => {
    if (!App.isDrawing) return;
    const p = getPos(e);
    const cur = App.strokes[App.strokes.length - 1];
    const last = cur[cur.length - 1];
    if (Math.hypot(p.x - last.x, p.y - last.y) >= 3) {
      cur.push(p);
      if (Math.random() < 0.45) spawnSparks(p.x, p.y, 1);
      drawSlate();
    }
  };

  const endStroke = () => {
    if (!App.isDrawing) return;
    App.isDrawing = false;
    evaluateLiveResonance();
    drawSlate();
    updateResonanceUI();
  };

  canvas.onpointerup = endStroke;
  canvas.onpointercancel = endStroke;

  drawSlate();
}

function spawnSparks(x, y, count) {
  for (let i = 0; i < count; i++) {
    App.sparks.push({
      x, y,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2.2 - 0.5,
      life: 1
    });
  }
  if (!App.animRaf) {
    App.animRaf = requestAnimationFrame(tickSparks);
  }
}

function tickSparks() {
  App.animRaf = null;
  if (App.view !== 'battle') { App.sparks = []; return; }
  App.sparks = App.sparks
    .map(s => ({ ...s, x: s.x + s.vx, y: s.y + s.vy, life: s.life - 0.05 }))
    .filter(s => s.life > 0);
  drawSlate();
  if (App.sparks.length > 0 || performance.now() < App.showTraceUntil) {
    App.animRaf = requestAnimationFrame(tickSparks);
  }
}

function drawSlate() {
  const canvas = document.getElementById('rune-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Etched arcane magic circle watermark
  ctx.save();
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.43;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.13)';
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.56, 0, Math.PI * 2); ctx.stroke();

  // 12 radial rune ticks + 2 overlapping arcane triangles
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
  }
  for (let offset of [0, Math.PI / 3]) {
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = offset + (k / 3) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * R * 0.84;
      const py = cy + Math.sin(a) * R * 0.84;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // Optional Faint Trace guide
  const wave = getCurrentWave();
  if (wave && performance.now() < App.showTraceUntil) {
    const sp = getSpellById(wave.targetSpell);
    if (sp) {
      ctx.save();
      const pad = 42;
      const size = Math.min(w, h) - pad * 2;
      ctx.translate((w - size) / 2, (h - size) / 2);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.fillStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.lineWidth = 4;
      ctx.setLineDash([7, 6]);
      sp.drawTemplate(ctx, size);
      ctx.restore();
    }
  }

  // User glowing strokes
  ctx.save();
  ctx.strokeStyle = '#67e8f9';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 14;
  for (const st of App.strokes) {
    if (st.length < 2) continue;
    ctx.beginPath();
    ctx.moveTo(st[0].x, st[0].y);
    for (let i = 1; i < st.length; i++) {
      ctx.lineTo(st[i].x, st[i].y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Sparks
  for (const sp of App.sparks) {
    ctx.fillStyle = `rgba(192, 132, 252, ${sp.life})`;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, 2.5 * sp.life, 0, Math.PI * 2);
    ctx.fill();
  }
}

function updateResonanceUI() {
  const el = document.getElementById('resonance-readout');
  if (!el) return;
  if (!App.liveMatches.length) {
    el.innerHTML = `<span class="res-empty">Draw a shape on the slate to detect its rune resonance...</span>`;
    return;
  }
  el.innerHTML = App.liveMatches.slice(0, 2).map((m, i) => `
    <span class="res-pill ${i === 0 ? 'primary' : ''}" style="border-color:${m.spell.color}">
      ${i === 0 ? '✨' : '·'} ${m.spell.name} <strong>${m.confidence}%</strong>
    </span>
  `).join('');
}

function renderBattleLog() {
  const el = document.getElementById('battle-log');
  if (!el || !App.battle) return;
  el.innerHTML = App.battle.log.slice(0, 2).map(item => `
    <div class="log-entry ${item.type}">${item.text}</div>
  `).join('');
}

// ============================================================================
// VIEWS & RENDERING
// ============================================================================
function render() {
  renderHUD();
  const main = document.getElementById('app-main');
  if (App.view === 'map') {
    main.innerHTML = renderMap();
  } else if (App.view === 'battle') {
    main.innerHTML = renderBattle();
    attachCanvasHandlers();
    updateResonanceUI();
  } else if (App.view === 'grimoire') {
    main.innerHTML = renderGrimoire();
  }
}

function renderHUD() {
  const rank = getWizardRank(App.save.xp);
  const unlockedCount = getUnlockedSpellIds().length;
  const clearedCount = Object.keys(App.save.completedEncounters).length;
  const totalEnc = getAllEncounters().length;

  document.getElementById('hud-rank').textContent = `Lv.${rank.level} ${rank.title}`;
  document.getElementById('hud-xp').textContent = `${App.save.xp} Mana XP`;
  document.getElementById('hud-spells').textContent = `${unlockedCount}/${SPELLS.length} Runes`;
  document.getElementById('hud-progress').textContent = `${clearedCount}/${totalEnc} Sealed`;

  const muteBtn = document.getElementById('btn-mute');
  muteBtn.textContent = ArcaneSFX.isMuted() ? '🔇 Muted' : '🔊 Arcane SFX';
}

function renderMap() {
  const all = getAllEncounters();
  const cleared = Object.keys(App.save.completedEncounters).length;
  const pct = Math.round((cleared / all.length) * 100);
  const nextUp = getNextEncounter();
  const unlockedCount = getUnlockedSpellIds().length;

  return `
    <section class="hero-card">
      <div>
        <div class="eyebrow">ARCANE FLOWCHART &amp; BLOCK COMPONENT SPELLCASTER</div>
        <h1>Draw the Component. Cast the Spell.</h1>
        <p class="hero-sub">
          ${cleared === 0
            ? `You start with just <strong>2 Starter Runes</strong> (<em>Terminator</em> &amp; <em>Process</em>). Draw shapes on the Arcane Slate to defeat system threats and unlock all <strong>${SPELLS.length} component spells</strong> naturally!`
            : `You command <strong>${unlockedCount}/${SPELLS.length} Component Spells</strong>. Keep drawing runes to master every Flowchart &amp; Block Diagram piece without flashcards.`
          }
        </p>
      </div>
      <div class="hero-actions">
        <button class="btn-arcane" onclick="startEncounter('${nextUp.ch.id}','${nextUp.enc.id}')">
          ✨ ${cleared === 0 ? 'Start Quest: ' : 'Next Threat: '}${nextUp.enc.enemy}
        </button>
        <div class="hero-pair">
          <button class="btn-secondary" onclick="startEncounter('trial','trial')">🌀 Arcane Trial</button>
          <button class="btn-secondary" onclick="switchView('grimoire')">📖 Spellbook (${unlockedCount}/${SPELLS.length})</button>
        </div>
        <div class="meter-wrap">
          <div class="meter-row">
            <span>Campaign Mastery: ${cleared}/${all.length} (${pct}%)</span>
            <button class="sandbox-btn ${App.save.sandboxMode ? 'on' : ''}" onclick="toggleSandbox()">
              ${App.save.sandboxMode ? '🔓 Sandbox: ON' : '🔒 Guided Path'}
            </button>
          </div>
          <div class="meter-track"><div class="meter-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
    </section>

    <div class="chapters-grid">
      ${CHAPTERS.map(ch => {
        const chDone = ch.encounters.filter(e => App.save.completedEncounters[e.id]).length;
        const chUnlocked = ch.encounters.some(e => isEncounterUnlocked(e.id));
        return `
          <div class="chapter-card ${chUnlocked ? '' : 'locked'}" style="--ch-color:${ch.color}">
            <div class="chapter-head">
              <div>
                <span class="ch-pill">${chDone === ch.encounters.length ? '🏅 Mastered' : chUnlocked ? '🔮 Active Chapter' : '🔒 Locked'}</span>
                <h2>${ch.name}</h2>
                <p>${ch.subtitle}</p>
              </div>
              <div class="ch-count">${chDone}/${ch.encounters.length}</div>
            </div>
            <div class="enc-list">
              ${ch.encounters.map((enc, i) => {
                const done = App.save.completedEncounters[enc.id];
                const unlocked = isEncounterUnlocked(enc.id);
                const isNext = nextUp && nextUp.enc.id === enc.id && !done;
                const stars = done ? '★'.repeat(done.stars) + '☆'.repeat(3 - done.stars) : '☆☆☆';
                const rewards = (enc.unlocks || []).map(id => getSpellById(id).name);
                return `
                  <button class="enc-btn ${done ? 'done' : ''} ${!unlocked ? 'locked' : ''} ${isNext ? 'next' : ''}"
                    ${unlocked ? `onclick="startEncounter('${ch.id}','${enc.id}')"` : 'disabled'}>
                    <span class="enc-icon">${unlocked ? enc.icon : '🔒'}</span>
                    <span class="enc-text">
                      <strong>${i + 1}. ${enc.enemy} ${isNext ? '<span class="next-badge">NEXT</span>' : ''}</strong>
                      <small>${unlocked ? (rewards.length && !done ? 'Unlocks: ' + rewards.join(', ') : 'Ready to cast') : 'Clear previous threat to unlock'}</small>
                    </span>
                    <span class="enc-stars">${stars}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderBattle() {
  const b = App.battle;
  const wave = getCurrentWave();
  const unlockedIds = getUnlockedSpellIds();
  const unlockedSpells = SPELLS.filter(s => unlockedIds.includes(s.id));

  return `
    <div class="battle-nav">
      <button class="btn-ghost" onclick="switchView('map')">← Back to Chapters</button>
      <div class="battle-meta">
        <span class="wave-pill">${b.isTrial ? `Arcane Trial ${b.waveIdx + 1}/${b.waveQueue.length}` : wave.enemy}</span>
      </div>
      <button class="btn-ghost" onclick="switchView('grimoire')">📖 Spellbook</button>
    </div>

    <div id="arena-stage" class="arena-stage">
      <div class="mage-side">
        <div class="bar-head"><span>🧙 Rune Mage</span><span>${b.hp}/100 Ward</span></div>
        <div class="bar-track"><div class="bar-fill mage" style="width:${b.hp}%"></div></div>
        <div class="last-cast-box">
          ${b.lastCast
            ? `<div class="cast-echo ${b.lastCast.hit ? 'hit' : 'miss'}">
                 <div class="cast-svg">${b.lastCast.spell.svg}</div>
                 <div><small>${b.lastCast.hit ? 'CAST HIT' : 'CAST MISFIRE'}</small><strong>${b.lastCast.spell.name}</strong></div>
               </div>`
            : `<div class="cast-idle">Draw a component rune below to attack!</div>`}
        </div>
      </div>

      <div class="threat-side">
        <div class="threat-badge">${wave.icon} ${wave.enemy}</div>
        <div class="threat-prompt">${wave.prompt}</div>
      </div>
    </div>

    <div id="battle-log" class="battle-log">
      ${b.log.slice(0, 2).map(item => `<div class="log-entry ${item.type}">${item.text}</div>`).join('')}
    </div>

    ${b.finished ? renderVictory() : `
      <div class="caster-grid">
        <div class="slate-panel">
          <div class="slate-head">
            <h3>🪄 Arcane Drawing Slate</h3>
            <div class="slate-tools">
              <button class="tool-btn" onclick="showTraceGuide()" title="Show a faint outline for 3.5s">🕯️ Faint Trace</button>
              <button class="tool-btn" onclick="undoStroke()">↩ Undo</button>
              <button class="tool-btn" onclick="clearSlate()">🗑 Clear</button>
            </div>
          </div>

          <canvas id="rune-canvas" width="420" height="290"></canvas>

          <div class="slate-footer">
            <div id="resonance-readout" class="resonance-readout"></div>
            <button class="btn-cast" onclick="castDrawnSpell()">⚡ Cast Rune (Space)</button>
          </div>
        </div>

        <div class="belt-panel">
          <div class="belt-head">
            <h3>Unlocked Spell Belt (${unlockedSpells.length}/${SPELLS.length})</h3>
            <small>Reference shapes you know — draw one on the slate!</small>
          </div>
          <div class="spell-mini-grid">
            ${unlockedSpells.map(sp => `
              <div class="spell-chip" style="--sp-color:${sp.color}" title="${sp.meaning}">
                <div class="chip-svg">${sp.svg}</div>
                <div class="chip-name">${sp.name}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `}
  `;
}

function renderVictory() {
  const b = App.battle;
  const stars = b.mistakes === 0 && !b.usedTrace ? 3 : (b.mistakes <= 2 ? 2 : 1);
  const captured = (b.newlyUnlocked || []).map(id => getSpellById(id)).filter(Boolean);
  const lastTarget = getSpellById(b.waveQueue[b.waveQueue.length - 1].targetSpell);

  return `
    <div class="victory-box">
      <div class="v-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <h2>Threat Banished!</h2>
      <p class="v-note"><strong>${lastTarget.name}:</strong> ${lastTarget.meaning}</p>

      ${captured.length ? `
        <div class="unlock-box">
          <div class="unlock-title">✨ NEW COMPONENT SPELLS LEARNED!</div>
          <div class="unlock-grid">
            ${captured.map(sp => `
              <div class="unlock-card" style="--sp-color:${sp.color}">
                <div class="unlock-svg">${sp.svg}</div>
                <div>
                  <strong>${sp.name}</strong>
                  <small>${sp.cue}</small>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="v-actions">
        ${b.isTrial
          ? `<button class="btn-arcane" onclick="startEncounter('trial','trial')">🌀 Next Trial Wave</button>`
          : `<button class="btn-arcane" onclick="goNextEncounter()">Next Threat →</button>`}
        <button class="btn-secondary" onclick="switchView('map')">🗺️ Chapters</button>
        <button class="btn-ghost" onclick="switchView('grimoire')">📖 Spellbook</button>
      </div>
    </div>
  `;
}

function goNextEncounter() {
  const b = App.battle;
  const all = getAllEncounters();
  const idx = all.findIndex(x => x.enc.id === b.waveQueue[0].id);
  if (idx >= 0 && idx + 1 < all.length) {
    const next = all[idx + 1];
    startEncounter(next.ch.id, next.enc.id);
  } else {
    switchView('map');
  }
}

function renderGrimoire() {
  const unlockedSet = new Set(getUnlockedSpellIds());
  return `
    <div class="grim-head">
      <div>
        <button class="btn-ghost" onclick="switchView('map')">← Back to Chapters</button>
        <h2>📖 Arcane Spellbook (${unlockedSet.size}/${SPELLS.length} Runes Discovered)</h2>
        <p class="hero-sub">New component runes appear here as you unlock and cast them in battle.</p>
      </div>
    </div>
    <div class="grim-grid">
      ${SPELLS.map((sp, i) => {
        const unlocked = unlockedSet.has(sp.id);
        const stars = getStars(App.save.spellMastery[sp.id] || 0);
        if (!unlocked) {
          return `
            <div class="grim-card mystery">
              <div class="grim-top"><span>#${String(i + 1).padStart(2, '0')} · ${sp.element}</span><span>🔒</span></div>
              <div class="grim-mystery">?</div>
              <h3>??? (Undiscovered Rune)</h3>
              <p>Progress through chapters to learn this component spell.</p>
            </div>
          `;
        }
        return `
          <div class="grim-card" style="--sp-color:${sp.color}">
            <div class="grim-top"><span>#${String(i + 1).padStart(2, '0')} · ${sp.element}</span><span class="enc-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span></div>
            <div class="grim-svg">${sp.svg}</div>
            <h3>${sp.name}</h3>
            <p class="grim-cue"><strong>Draw:</strong> ${sp.cue}</p>
            <p>${sp.meaning}</p>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function switchView(v) {
  ArcaneSFX.blip();
  App.view = v;
  render();
}

function toggleMute() {
  ArcaneSFX.toggleMute();
  renderHUD();
}

window.addEventListener('pointerdown', () => ArcaneSFX.startBgm(), { once: true });

function toggleSandbox() {
  ArcaneSFX.blip();
  App.save.sandboxMode = !App.save.sandboxMode;
  saveProgress();
  render();
}

function resetSave() {
  if (confirm('Reset all GlyphCaster runes and chapter progress?')) {
    App.save = defaultSave();
    saveProgress();
    App.view = 'map';
    render();
  }
}

window.addEventListener('keydown', (e) => {
  if (App.view === 'battle' && App.battle && !App.battle.finished) {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      castDrawnSpell();
    } else if (e.key === 'c' || e.key === 'C') {
      clearSlate();
    } else if (e.key === 'z' || e.key === 'Z') {
      undoStroke();
    }
  }
});

window.addEventListener('DOMContentLoaded', () => {
  RuneRecognizer.init();
  render();
});
