// ============================================================================
// FLOWFORGE: ARCHITECTS OF SIGNAL — Game Engine & Adaptive Learning System
// ============================================================================

const STORAGE_KEY = 'flowforge_save_v1';

const State = {
  view: 'map', // 'map' | 'battle' | 'dex'
  save: loadSave(),
  activeRegionId: 'reg-1',
  battle: null,
  dexTab: 'diagrams', // 'diagrams' | 'symbols'
  dexFilter: 'all'
};

function defaultSave() {
  return {
    xp: 0,
    unlockedDiagrams: [STARTER_DIAGRAM_ID],
    sandboxMode: false,
    completedEncounters: {}, // encId -> { stars: number }
    diagramMastery: {},      // diagramId -> count
    symbolMastery: {},       // symbolId -> count
    silhouetteMode: false,
    wildClears: 0
  };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultSave(), ...parsed };
    // Migrate older saves seamlessly
    const unlockedSet = new Set(Array.isArray(merged.unlockedDiagrams) && merged.unlockedDiagrams.length
      ? merged.unlockedDiagrams
      : [STARTER_DIAGRAM_ID]);
    unlockedSet.add(STARTER_DIAGRAM_ID);
    Object.keys(merged.completedEncounters || {}).forEach(encId => {
      (ENCOUNTER_UNLOCKS[encId] || []).forEach(dId => unlockedSet.add(dId));
    });
    merged.unlockedDiagrams = Array.from(unlockedSet);
    return merged;
  } catch {
    return defaultSave();
  }
}

function getAllStoryEncounters() {
  const list = [];
  REGIONS.forEach(reg => {
    reg.encounters.forEach(enc => list.push({ reg, enc }));
  });
  return list;
}

function isEncounterUnlocked(encId) {
  if (State.save.sandboxMode) return true;
  const all = getAllStoryEncounters();
  const idx = all.findIndex(x => x.enc.id === encId);
  if (idx <= 0) return true;
  const prevId = all[idx - 1].enc.id;
  return Boolean(State.save.completedEncounters[prevId]);
}

function getNextStoryEncounter() {
  const all = getAllStoryEncounters();
  return all.find(x => !State.save.completedEncounters[x.enc.id]) || all[all.length - 1];
}

function getUnlockedDiagramIds() {
  if (State.save.sandboxMode) return DIAGRAM_TYPES.map(d => d.id);
  const set = new Set(State.save.unlockedDiagrams || [STARTER_DIAGRAM_ID]);
  set.add(STARTER_DIAGRAM_ID);
  return Array.from(set);
}

function persistSave() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(State.save));
  } catch {
    // ignore storage quota errors
  }
}

function getRank(xp) {
  if (xp >= 2500) return { title: 'Grandmaster Architect', level: 6 };
  if (xp >= 1500) return { title: 'Principal Systems Lead', level: 5 };
  if (xp >= 900)  return { title: 'Control Loop Specialist', level: 4 };
  if (xp >= 450)  return { title: 'Flowchart Tactician', level: 3 };
  if (xp >= 150)  return { title: 'Signal Apprentice', level: 2 };
  return { title: 'Junior Systems Cadet', level: 1 };
}

function getStars(count) {
  if (!count) return 0;
  if (count >= 5) return 3;
  if (count >= 2) return 2;
  return 1;
}

function getDiagramById(id) {
  return DIAGRAM_TYPES.find(d => d.id === id);
}

function getSymbolById(id) {
  return SYMBOLS.find(s => s.id === id);
}

// ============================================================================
// WILD CHAOS PATROL (Adaptive Endless Encounter Generator)
// Prioritizes diagrams & symbols with the lowest mastery!
// ============================================================================
const WILD_SCENARIOS = [
  {
    crisis: 'A petrochemical facility needs a bird\'s-eye schematic of its Heat Exchangers, Desalter, Pumps, and Distillation Column—skipping minor bolts and gauges.',
    ideal: ['flow-pfd'], okay: ['block-control'],
    enemyName: 'Wild Vapor Surge', icon: '⚗️',
    reveal: 'Process Flow Diagrams (PFD) focus on major chemical/process plant equipment without insignificant details.'
  },
  {
    crisis: 'An automotive ABS braking controller must model real-time states, `SET` timeout flags, and incoming interrupt signals.',
    ideal: ['flow-sdl'], okay: ['flow-basic'],
    enemyName: 'Real-Time Drift', icon: '🚗',
    reveal: 'SDL Diagrams model object-oriented real-time state machines in automotive, telecom, aviation & medical systems.'
  },
  {
    crisis: 'An investor faces uncertain market demand and an analyst forecast; a decision tree is getting impossibly wide—model Decision, Chance & Utility mathematically!',
    ideal: ['flow-id'], okay: ['block-general'],
    enemyName: 'Volatility Phantom', icon: '📈',
    reveal: 'Influence Diagrams generalize Bayesian networks as a hierarchical, compact alternative to decision trees.'
  },
  {
    crisis: 'A manufacturing line has 120 seconds of actual weld time but a 6-day System Lead Time! Map material + information flow to expose lean waste.',
    ideal: ['flow-vsm'], okay: ['flow-swimlane'],
    enemyName: 'Lead-Time Slime', icon: '📦',
    reveal: 'Value Stream Mapping (VSM) tracks material & info flow in lean manufacturing with Lead Time as its key indicator.'
  },
  {
    crisis: 'A complex enterprise computerization program needs SADT-based functional modeling of activities, controls, and authorizations.',
    ideal: ['flow-idef'], okay: ['flow-epc'],
    enemyName: 'Bureaucracy Titan', icon: '🏢',
    reveal: 'IDEF uses SADT (Structured Analysis & Design Technique) to model complex organizational functions, decisions & activities.'
  },
  {
    crisis: 'A business process starts with an Event ("Order Received"), alternates with Functions, branches at an XOR operator, and must end with an Event!',
    ideal: ['flow-epc'], okay: ['flow-bpmn'],
    enemyName: 'Broken Chain Imp', icon: '🔗',
    reveal: 'EPC Diagrams alternate Events & Functions, use AND/OR/XOR gates, and MUST start and end with an Event.'
  },
  {
    crisis: 'An online bookstore must trace how Order data flows between Customers, Order Processing, Inventory Files, and Warehouse entities.',
    ideal: ['flow-dfd'], okay: ['flow-workflow'],
    enemyName: 'Null-Pointer Wraith', icon: '💾',
    reveal: 'Data Flow Diagrams (DFD) hierarchically analyze information systems via external sources, processes & data stores.'
  },
  {
    crisis: 'A support ticket bounces between Triage, Engineering, QA, and Billing—nobody knows which team is causing delays and defects!',
    ideal: ['flow-swimlane'], okay: ['flow-cross'],
    enemyName: 'Handoff Gremlin', icon: '🏊',
    reveal: 'Swimlane Flowcharts assign tasks to departments/workers to expose delays, defects, and bottlenecks.'
  },
  {
    crisis: 'A thermostat regulates room heat despite an open-window Disturbance—map ONLY the control signal paths from Setpoint -> Summing Point -> Plant -> Feedback!',
    ideal: ['block-control'], okay: ['block-general'],
    enemyName: 'Thermal Oscillation', icon: '🔥',
    reveal: 'Process Control Block Diagrams track control signal paths (never physical energy transfer!) via Feedback & Summing Points.'
  },
  {
    crisis: 'Hardware, Kernel Driver, and User App all participate in a low-level Deployment sequence—show their vertical interaction lanes!',
    ideal: ['flow-cross'], okay: ['flow-swimlane'],
    enemyName: 'Kernel Deadlock', icon: '⚙️',
    reveal: 'Cross-Functional (Deployment) Flowcharts show lower-level algorithms and interactions across horizontal or vertical swimlanes.'
  },
  {
    crisis: 'Standardize a Client Application & Invoicing workflow using pools, message envelopes, gateways, and a 2-day timer!',
    ideal: ['flow-bpmn'], okay: ['flow-swimlane'],
    enemyName: 'Unstandard Chaos', icon: '📋',
    reveal: 'BPMN is the standardized notation for business process workflows using events, tasks, gateways, messages & timers.'
  },
  {
    crisis: 'Trace a 10-stage satellite weather pipeline from raw air/water observation through numerical models to the final forecast delivered to users!',
    ideal: ['flow-workflow'], okay: ['flow-dfd'],
    enemyName: 'Pipeline Fog', icon: '🛰️',
    reveal: 'Workflow Diagrams trace information flows and processing stages/objects clearly from initial to final stage.'
  },
  {
    crisis: 'Show a high-level view of Input -> CPU (Control Unit + ALU + Memory) -> Output without bogging down in silicon gates!',
    ideal: ['block-computer'], okay: ['block-general'],
    enemyName: 'Bus Contention', icon: '💻',
    reveal: 'Computer Block Diagrams show Input -> CPU (CU + ALU + Memory Unit) -> Output.'
  },
  {
    crisis: 'Trace a BF3 radiation sensor signal through Preamp, Pulse Shaper, Integrator, and Level Amp to a Display Gage!',
    ideal: ['block-ee'], okay: ['block-general'],
    enemyName: 'Noise Floor Static', icon: '⚡',
    reveal: 'Electrical Engineering Block Diagrams show signal development stages from sensor to display gage or trip alarm.'
  }
];

function generateWildEncounter() {
  const unlockedIds = new Set(getUnlockedDiagramIds());
  const availableScenarios = WILD_SCENARIOS.filter(s => unlockedIds.has(s.ideal[0]));
  const pool = availableScenarios.length
    ? availableScenarios
    : [{
        crisis: 'A system needs a quick high-level input/output view—hiding individual wires so you can spot trouble blocks fast!',
        ideal: ['block-general'], okay: [],
        enemyName: 'Wild Wire Tangle', icon: '🔌',
        reveal: 'Block Diagrams use the Black Box principle: focus on input/output & high-level blocks rather than every wire.'
      }];

  // Sort scenarios so least-mastered unlocked diagrams appear most often
  const weighted = [...pool].sort((a, b) => {
    const ma = State.save.diagramMastery[a.ideal[0]] || 0;
    const mb = State.save.diagramMastery[b.ideal[0]] || 0;
    return (ma - mb) + (Math.random() * 1.5 - 0.75);
  });
  const pick = weighted[0];

  // Pick 4 symbols (preferring seen symbols + core flow symbols if early game)
  const flowSymbols = SYMBOLS.filter(s => s.category !== 'Block Elements');
  const seenSyms = flowSymbols.filter(s => (State.save.symbolMastery[s.id] || 0) > 0);
  const symPool = seenSyms.length >= 6
    ? seenSyms
    : flowSymbols.filter(s => s.category === 'Core Flow' || s.category === 'Human & Output');

  const sortedSyms = [...symPool].sort((a, b) => {
    const sa = State.save.symbolMastery[a.id] || 0;
    const sb = State.save.symbolMastery[b.id] || 0;
    return (sa - sb) + (Math.random() * 1.4 - 0.7);
  });
  const chosen = sortedSyms.slice(0, 4);
  const chosenIds = new Set(chosen.map(s => s.id));
  const distractors = flowSymbols.filter(s => !chosenIds.has(s.id)).slice(0, 4).map(s => s.id);

  return {
    id: 'wild-' + Date.now(),
    isWild: true,
    title: 'Wild System Anomaly',
    enemyName: pick.enemyName,
    enemyIcon: pick.icon,
    crisis: pick.crisis,
    idealDiagrams: pick.ideal,
    okayDiagrams: pick.okay,
    weakHints: {},
    winReveal: pick.reveal,
    phase2: {
      type: 'symbol-socket',
      prompt: 'Adaptive Symbol Forge! Match the shape to each step based on what the step physically DOES:',
      nodes: chosen.map(s => ({
        label: s.meaning.length > 46 ? s.meaning.slice(0, 44) + '…' : s.meaning,
        symId: s.id,
        socket: true
      })),
      distractors
    }
  };
}

// ============================================================================
// BATTLE LOGIC
// ============================================================================
function startEncounter(regionId, encId) {
  if (regionId !== 'wild' && !isEncounterUnlocked(encId)) {
    SoundFX.notEffective();
    return;
  }
  SoundFX.blip();
  let enc;
  if (regionId === 'wild') {
    enc = generateWildEncounter();
  } else {
    const region = REGIONS.find(r => r.id === regionId);
    enc = region.encounters.find(e => e.id === encId);
  }
  State.activeRegionId = regionId;

  // Clone mutable Phase 2 state
  const p2 = JSON.parse(JSON.stringify(enc.phase2));
  if (p2.type === 'symbol-socket') {
    p2.placed = {}; // nodeIdx -> symId
    const requiredIds = p2.nodes.filter(n => n.socket).map(n => n.symId);
    const poolIds = Array.from(new Set([...requiredIds, ...(p2.distractors || [])]));
    p2.beltIds = shuffle(poolIds);
    p2.activeSocketIdx = p2.nodes.findIndex(n => n.socket);
  } else if (p2.type === 'signal-wire') {
    p2.selected = {}; // slotIdx -> optionIdx
    p2.evalFn = enc.phase2.evalFn;
  } else if (p2.type === 'anatomy-fix') {
    p2.selectedNodeId = null;
    p2.fixed = false;
  }

  State.battle = {
    enc,
    regionId,
    phase: 1, // 1 = Diagram Type Matchup, 2 = Live Schematic Patch, 3 = Victory
    playerHp: 100,
    enemyHp: 100,
    deployedDiagramId: null,
    phase1Perfect: false,
    mistakes: 0,
    log: [
      { type: 'info', text: `Wild Anomaly "${enc.enemyName}" appeared! Analyze the symptoms and deploy the best Diagram Blueprint.` }
    ],
    p2
  };
  State.view = 'battle';
  render();
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deployDiagram(diagramId) {
  const b = State.battle;
  if (!b || b.phase !== 1) return;
  const diag = getDiagramById(diagramId);
  const enc = b.enc;

  b.deployedDiagramId = diagramId;
  // Discovering/trying a diagram counts toward seeing it, mastery increments on good hit
  if (enc.idealDiagrams.includes(diagramId)) {
    SoundFX.superEffective();
    b.enemyHp = Math.max(35, b.enemyHp - 65);
    b.phase1Perfect = true;
    State.save.diagramMastery[diagramId] = (State.save.diagramMastery[diagramId] || 0) + 1;
    State.save.xp += 35;
    persistSave();

    b.log.unshift({
      type: 'super',
      text: `SUPER EFFECTIVE! ${diag.name} locked onto the anomaly! ${enc.winReveal}`
    });
    triggerArenaFX('enemy-hit-super');
    b.phase = 2;
  } else if (enc.okayDiagrams && enc.okayDiagrams.includes(diagramId)) {
    SoundFX.okayHit();
    b.enemyHp = Math.max(45, b.enemyHp - 45);
    State.save.diagramMastery[diagramId] = (State.save.diagramMastery[diagramId] || 0) + 1;
    State.save.xp += 15;
    persistSave();

    b.log.unshift({
      type: 'okay',
      text: `EFFECTIVE! ${diag.name} partially contains it—though an even sharper match exists (${enc.idealDiagrams.map(id => getDiagramById(id).shortName).join(' / ')}). Advancing to Live Patch!`
    });
    triggerArenaFX('enemy-hit');
    b.phase = 2;
  } else {
    SoundFX.notEffective();
    b.mistakes++;
    b.playerHp = Math.max(0, b.playerHp - 20);
    const customHint = (enc.weakHints && enc.weakHints[diagramId])
      ? enc.weakHints[diagramId]
      : `${diag.name} is meant for ${diag.bestAgainst[0].toLowerCase()}, not this crisis!`;

    b.log.unshift({
      type: 'weak',
      text: `NOT VERY EFFECTIVE... ${customHint}`
    });
    triggerArenaFX('player-hit');

    if (b.playerHp <= 0) {
      b.playerHp = 100;
      b.log.unshift({
        type: 'info',
        text: 'Terminal Shield rebooted to 100%! Read the anomaly clues and deploy another Blueprint.'
      });
    }
  }
  render();
}

function selectSocket(idx) {
  const b = State.battle;
  if (!b || b.p2.type !== 'symbol-socket') return;
  if (!b.p2.nodes[idx].socket || b.p2.placed[idx]) return;
  SoundFX.blip();
  b.p2.activeSocketIdx = idx;
  render();
}

function placeSymbolInSocket(symId) {
  const b = State.battle;
  if (!b || b.phase !== 2 || b.p2.type !== 'symbol-socket') return;
  const idx = b.p2.activeSocketIdx;
  if (idx === -1 || idx == null) return;

  const node = b.p2.nodes[idx];
  const pickedSym = getSymbolById(symId);
  const expectedSym = getSymbolById(node.symId);

  if (symId === node.symId) {
    SoundFX.socketSnap();
    b.p2.placed[idx] = symId;
    State.save.symbolMastery[symId] = (State.save.symbolMastery[symId] || 0) + 1;
    const bonus = State.save.silhouetteMode ? 20 : 12;
    State.save.xp += bonus;
    persistSave();

    b.log.unshift({
      type: 'super',
      text: `Snapped ${pickedSym.name}! (${pickedSym.meaning})`
    });

    // Advance to next open socket
    const nextIdx = b.p2.nodes.findIndex((n, i) => n.socket && !b.p2.placed[i]);
    b.p2.activeSocketIdx = nextIdx;

    if (nextIdx === -1) {
      finishEncounter();
    } else {
      render();
    }
  } else {
    SoundFX.notEffective();
    b.mistakes++;
    b.playerHp = Math.max(0, b.playerHp - 15);
    b.log.unshift({
      type: 'weak',
      text: `Signal stalled! You slotted ${pickedSym.name} (${pickedSym.cue}), which means "${pickedSym.meaning}" — but "${node.label}" needs the shape for: ${expectedSym.cue}.`
    });
    triggerArenaFX('player-hit');
    if (b.playerHp <= 0) b.playerHp = 100;
    render();
  }
}

function selectSignalOption(slotIdx, optIdx) {
  const b = State.battle;
  if (!b || b.phase !== 2 || b.p2.type !== 'signal-wire') return;
  const opt = b.p2.slots[slotIdx].options[optIdx];
  SoundFX.blip();
  b.p2.selected[slotIdx] = optIdx;

  // Record mastery if symbol used
  if (opt.symId && opt.correct) {
    State.save.symbolMastery[opt.symId] = (State.save.symbolMastery[opt.symId] || 0) + 1;
    persistSave();
  }

  // Evaluate live output if all choice slots filled
  const choiceSlots = b.p2.slots
    .map((s, i) => ({ s, i }))
    .filter(x => x.s.kind === 'choice');

  const allPicked = choiceSlots.every(x => b.p2.selected[x.i] !== undefined);
  if (allPicked) {
    const pickedOpts = choiceSlots.map(x => x.s.options[b.p2.selected[x.i]]);
    const out = b.p2.evalFn(pickedOpts);
    b.p2.liveOutput = out;
    if (out === b.p2.targetOutput) {
      b.log.unshift({
        type: 'super',
        text: `SIGNAL EQUILIBRIUM! Output Y(s) = ${out} matches Target ${b.p2.targetOutput}!`
      });
      finishEncounter();
      return;
    } else {
      SoundFX.notEffective();
      b.mistakes++;
      b.log.unshift({
        type: 'weak',
        text: `Live Output is ${out}, but Target is ${b.p2.targetOutput}. Adjust the Summing polarity, Block gain, or Take-off branch!`
      });
    }
  }
  render();
}

function clickAnatomyNode(nodeId) {
  const b = State.battle;
  if (!b || b.phase !== 2 || b.p2.type !== 'anatomy-fix') return;
  SoundFX.blip();
  b.p2.selectedNodeId = nodeId;
  const node = b.p2.nodes.find(n => n.id === nodeId);
  if (node && node.ok) {
    b.log.unshift({
      type: 'info',
      text: `"${node.label.replace(/\n/g, ' ')}" looks healthy! Look for the pulsing corrupted red node.`
    });
  }
  render();
}

function chooseAnatomyFix(choiceIdx) {
  const b = State.battle;
  if (!b || b.phase !== 2 || b.p2.type !== 'anatomy-fix') return;
  const choice = b.p2.choices[choiceIdx];
  if (choice.correct) {
    SoundFX.socketSnap();
    b.p2.fixed = true;
    const targetNode = b.p2.nodes.find(n => n.id === b.p2.targetNodeId);
    if (targetNode) {
      targetNode.ok = true;
      targetNode.label = 'FIXED ✓';
    }
    State.save.xp += 30;
    persistSave();
    b.log.unshift({ type: 'super', text: choice.feedback });
    finishEncounter();
  } else {
    SoundFX.notEffective();
    b.mistakes++;
    b.playerHp = Math.max(0, b.playerHp - 15);
    b.log.unshift({ type: 'weak', text: choice.feedback });
    triggerArenaFX('player-hit');
    if (b.playerHp <= 0) b.playerHp = 100;
    render();
  }
}

function finishEncounter() {
  const b = State.battle;
  b.enemyHp = 0;
  b.phase = 3;
  SoundFX.victory();

  const stars = b.mistakes === 0 && b.phase1Perfect ? 3 : (b.mistakes <= 2 ? 2 : 1);
  const newlyUnlocked = [];
  if (!b.enc.isWild) {
    const prev = State.save.completedEncounters[b.enc.id]?.stars || 0;
    State.save.completedEncounters[b.enc.id] = { stars: Math.max(prev, stars) };
    const rewards = ENCOUNTER_UNLOCKS[b.enc.id] || [];
    rewards.forEach(dId => {
      if (!State.save.unlockedDiagrams.includes(dId)) {
        State.save.unlockedDiagrams.push(dId);
        newlyUnlocked.push(dId);
      }
    });
  } else {
    State.save.wildClears = (State.save.wildClears || 0) + 1;
  }
  b.newlyUnlocked = newlyUnlocked;

  // Bonus XP for ideal diagram
  b.enc.idealDiagrams.forEach(dId => {
    State.save.diagramMastery[dId] = (State.save.diagramMastery[dId] || 0) + 1;
  });
  State.save.xp += stars * 40;
  persistSave();
  render();
}

function triggerArenaFX(cls) {
  setTimeout(() => {
    const el = document.getElementById('battle-stage');
    if (!el) return;
    el.classList.remove('enemy-hit', 'enemy-hit-super', 'player-hit');
    void el.offsetWidth;
    el.classList.add(cls);
  }, 15);
}

// ============================================================================
// UI RENDERING
// ============================================================================
function render() {
  renderTopBar();
  const main = document.getElementById('app-main');
  if (State.view === 'map') {
    main.innerHTML = renderWorldMap();
  } else if (State.view === 'battle') {
    main.innerHTML = renderBattle();
  } else if (State.view === 'dex') {
    main.innerHTML = renderDex();
  }
}

function renderTopBar() {
  const rank = getRank(State.save.xp);
  const unlockedDiags = getUnlockedDiagramIds().length;
  const unlockedSyms = SYMBOLS.filter(s => (State.save.symbolMastery[s.id] || 0) > 0).length;
  const clearedStory = Object.keys(State.save.completedEncounters).length;
  const totalStory = REGIONS.reduce((acc, r) => acc + r.encounters.length, 0);

  document.getElementById('hud-rank').textContent = `Lv.${rank.level} ${rank.title}`;
  document.getElementById('hud-xp').textContent = `${State.save.xp} XP`;
  document.getElementById('hud-progress').textContent = `${clearedStory}/${totalStory} Crises`;
  document.getElementById('hud-dex').textContent = `${unlockedDiags}/${DIAGRAM_TYPES.length} Diagrams · ${unlockedSyms}/${SYMBOLS.length} Shapes`;

  const muteBtn = document.getElementById('btn-mute');
  muteBtn.textContent = SoundFX.isMuted() ? '🔇 Sound Off' : '🔊 Sound On';

  const silBtn = document.getElementById('btn-silhouette');
  silBtn.textContent = State.save.silhouetteMode ? '👁️ Silhouette Mode: ON (+XP)' : '🏷️ Shape Labels: ON';
  silBtn.classList.toggle('active-pill', State.save.silhouetteMode);
}

function renderWorldMap() {
  const totalStory = REGIONS.reduce((acc, r) => acc + r.encounters.length, 0);
  const cleared = Object.keys(State.save.completedEncounters).length;
  const pct = Math.round((cleared / totalStory) * 100);
  const nextUp = getNextStoryEncounter();
  const starter = getDiagramById(STARTER_DIAGRAM_ID);
  const unlockedCount = getUnlockedDiagramIds().length;

  return `
    <section class="hero-banner">
      <div>
        <div class="eyebrow">POKÉMON-STYLE STARTER PROGRESSION</div>
        <h1>Start with 1 Diagram. Capture them all as you play.</h1>
        <p class="hero-sub">
          ${cleared === 0
            ? `Prof. Jimenez issued your Starter Blueprint: <strong>${starter.name}</strong>! Clear crises along the route to capture new Diagrams (${unlockedCount}/${DIAGRAM_TYPES.length} unlocked) and register Shapes in your DiagramDex.`
            : `You currently command <strong>${unlockedCount}/${DIAGRAM_TYPES.length} Diagram Blueprints</strong>. Clear the next crisis on your route to capture more and master every symbol organically.`
          }
        </p>
      </div>
      <div class="hero-actions">
        <button class="btn-primary btn-glow" onclick="startEncounter('${nextUp.reg.id}', '${nextUp.enc.id}')">
          ▶ ${cleared === 0 ? 'Start Journey: ' : 'Next Crisis: '}${nextUp.enc.title}
        </button>
        <div class="hero-row-btns">
          <button class="btn-secondary" onclick="startEncounter('wild', 'wild')">
            ⚡ Wild Patrol
          </button>
          <button class="btn-secondary" onclick="switchView('dex')">
            📘 DiagramDex (${unlockedCount}/${DIAGRAM_TYPES.length})
          </button>
        </div>
        <div class="campaign-meter">
          <div class="meter-head">
            <span>Campaign Mastery: ${cleared}/${totalStory} (${pct}%)</span>
            <button class="sandbox-toggle ${State.save.sandboxMode ? 'on' : ''}" onclick="toggleSandboxMode()" title="Unlock all regions & diagrams immediately">
              ${State.save.sandboxMode ? '🔓 Sandbox: ON' : '🔒 Guided Route'}
            </button>
          </div>
          <div class="meter-track"><div class="meter-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
    </section>

    <div class="regions-grid">
      ${REGIONS.map(reg => {
        const regCleared = reg.encounters.filter(e => State.save.completedEncounters[e.id]).length;
        const badgeEarned = regCleared === reg.encounters.length;
        const regHasUnlocked = reg.encounters.some(e => isEncounterUnlocked(e.id));
        return `
          <div class="region-card ${regHasUnlocked ? '' : 'region-locked'}" style="--reg-color:${reg.color}">
            <div class="region-header">
              <div>
                <div class="region-badge ${badgeEarned ? 'earned' : ''}">
                  ${badgeEarned ? '🏅 ' + reg.badge : regHasUnlocked ? '🛡️ ' + reg.badge : '🔒 Locked Region'}
                </div>
                <h2>${reg.name}</h2>
                <p>${reg.subtitle}</p>
              </div>
              <div class="region-count">${regCleared}/${reg.encounters.length}</div>
            </div>
            <div class="encounter-list">
              ${reg.encounters.map((enc, idx) => {
                const done = State.save.completedEncounters[enc.id];
                const unlocked = isEncounterUnlocked(enc.id);
                const isNext = nextUp && nextUp.enc.id === enc.id && !done;
                const stars = done ? '★'.repeat(done.stars) + '☆'.repeat(3 - done.stars) : '☆☆☆';
                const rewardNames = (ENCOUNTER_UNLOCKS[enc.id] || []).map(id => getDiagramById(id).shortName);
                return `
                  <button class="encounter-btn ${done ? 'cleared' : ''} ${!unlocked ? 'locked' : ''} ${isNext ? 'next-quest' : ''}"
                    ${unlocked ? `onclick="startEncounter('${reg.id}','${enc.id}')"` : 'disabled'}>
                    <span class="enc-icon">${unlocked ? enc.enemyIcon : '🔒'}</span>
                    <span class="enc-meta">
                      <strong>${idx + 1}. ${enc.title} ${isNext ? '<span class="next-tag">NEXT</span>' : ''}</strong>
                      <small>${unlocked ? `vs ${enc.enemyName}${rewardNames.length && !done ? ' · Captures: ' + rewardNames.join(' + ') : ''}` : 'Clear previous crisis to unlock'}</small>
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
  const b = State.battle;
  const enc = b.enc;
  const deployed = b.deployedDiagramId ? getDiagramById(b.deployedDiagramId) : null;

  return `
    <div class="battle-topbar">
      <button class="btn-ghost" onclick="switchView('map')">← Back to Realms</button>
      <div class="battle-title">
        <span class="phase-pill">${b.phase === 1 ? 'Phase 1/2: Blueprint Matchup' : b.phase === 2 ? 'Phase 2/2: Live Schematic Patch' : '✓ Victory: System Stabilized!'}</span>
        <strong>${enc.title}</strong>
      </div>
      <button class="btn-ghost" onclick="switchView('dex')">📘 DiagramDex</button>
    </div>

    <div id="battle-stage" class="battle-stage">
      <div class="combatant player-side">
        <div class="combatant-head">
          <span>🛡️ Architect Terminal</span>
          <span>${b.playerHp}/100 HP</span>
        </div>
        <div class="hp-track"><div class="hp-fill player" style="width:${b.playerHp}%"></div></div>
        <div class="deployed-slot">
          ${deployed ? `
            <div class="deployed-badge" style="border-color:${deployed.color}">
              ${deployed.miniSvg}
              <div>
                <small>ACTIVE BLUEPRINT</small>
                <strong>${deployed.name}</strong>
              </div>
            </div>
          ` : `<div class="deployed-empty">Select a Diagram Blueprint below to engage!</div>`}
        </div>
      </div>

      <div class="vs-divider">VS</div>

      <div class="combatant enemy-side">
        <div class="combatant-head">
          <span>${enc.enemyIcon} ${enc.enemyName}</span>
          <span>${b.enemyHp}/100 Chaos</span>
        </div>
        <div class="hp-track"><div class="hp-fill enemy" style="width:${b.enemyHp}%"></div></div>
        <div class="crisis-box">
          <div class="crisis-label">SYSTEM SYMPTOMS</div>
          <p>${enc.crisis}</p>
        </div>
      </div>
    </div>

    <div class="battle-log">
      ${b.log.slice(0, 2).map(item => `
        <div class="log-entry ${item.type}">${item.text}</div>
      `).join('')}
    </div>

    ${b.phase === 1 ? renderPhase1Deck() : ''}
    ${b.phase === 2 ? renderPhase2Workspace() : ''}
    ${b.phase === 3 ? renderVictoryPanel() : ''}
  `;
}

function renderPhase1Deck() {
  const unlockedSet = new Set(getUnlockedDiagramIds());
  const deck = DIAGRAM_TYPES.filter(d => unlockedSet.has(d.id));
  return `
    <div class="deck-panel">
      <div class="panel-head">
        <h3>Your Blueprint Party (${deck.length}/${DIAGRAM_TYPES.length} Unlocked)</h3>
        <span class="hint-text">
          ${deck.length === 1
            ? 'Starter Blueprint equipped! Deploy it to engage the crisis and unlock your next Blueprint.'
            : 'Think: What is the system actually made of? Pick the Blueprint that fits best.'}
        </span>
      </div>
      <div class="blueprint-grid">
        ${deck.map(d => {
          const stars = getStars(State.save.diagramMastery[d.id] || 0);
          return `
            <button class="blueprint-card" style="--card-color:${d.color}" onclick="deployDiagram('${d.id}')">
              <div class="bp-top">
                <span class="bp-cat">${d.category}</span>
                <span class="bp-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
              </div>
              <div class="bp-svg">${d.miniSvg}</div>
              <div class="bp-name">${d.name}</div>
              <div class="bp-tag">${d.tagline}</div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderPhase2Workspace() {
  const p2 = State.battle.p2;
  if (p2.type === 'symbol-socket') {
    const activeNode = p2.activeSocketIdx >= 0 ? p2.nodes[p2.activeSocketIdx] : null;
    return `
      <div class="workspace-panel">
        <div class="panel-head">
          <h3>Live Flowchart Socket Patch</h3>
          <span class="hint-text">${p2.prompt}</span>
        </div>

        <div class="flow-pipeline">
          ${p2.nodes.map((node, i) => {
            const placedSym = node.placed || p2.placed[i];
            const symObj = placedSym ? getSymbolById(placedSym) : (!node.socket ? getSymbolById(node.symId) : null);
            const isSelected = p2.activeSocketIdx === i;
            const isFilled = Boolean(symObj);
            return `
              <div class="pipe-item">
                <button class="pipe-node ${node.socket ? 'is-socket' : 'is-fixed'} ${isSelected ? 'selected' : ''} ${isFilled ? 'filled' : ''}"
                  onclick="selectSocket(${i})">
                  <div class="pipe-shape">
                    ${symObj ? symObj.svg : '<span class="q-mark">?</span>'}
                  </div>
                  <div class="pipe-label">${node.label}</div>
                </button>
                ${i < p2.nodes.length - 1 ? '<div class="pipe-arrow"><span class="pulse-dot"></span>→</div>' : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="symbol-belt-box">
          <div class="belt-header">
            <span>
              ${activeNode ? `Target Socket: <strong>${activeNode.label}</strong>` : 'All sockets patched!'}
            </span>
            <span class="belt-sub">${State.save.silhouetteMode ? 'Silhouette Mode (no names — trust the shape!)' : 'Hover or click a shape to plug it into the pulsing socket'}</span>
          </div>
          <div class="symbol-belt">
            ${p2.beltIds.map(id => {
              const s = getSymbolById(id);
              const alreadyUsed = Object.values(p2.placed).includes(id) &&
                p2.nodes.filter(n => n.socket && n.symId === id).length <= Object.values(p2.placed).filter(v => v === id).length;
              return `
                <button class="sym-btn ${alreadyUsed ? 'used' : ''}" onclick="placeSymbolInSocket('${id}')" title="${State.save.silhouetteMode ? s.cue : s.meaning}">
                  <div class="sym-icon">${s.svg}</div>
                  ${State.save.silhouetteMode ? '' : `<div class="sym-name">${s.name}</div>`}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (p2.type === 'signal-wire') {
    const choiceSlots = p2.slots.map((s, i) => ({ s, i })).filter(x => x.s.kind === 'choice');
    const allPicked = choiceSlots.every(x => p2.selected[x.i] !== undefined);
    const liveOut = allPicked
      ? p2.evalFn(choiceSlots.map(x => x.s.options[p2.selected[x.i]]))
      : '?';

    return `
      <div class="workspace-panel">
        <div class="panel-head">
          <h3>Live Block Signal Simulator</h3>
          <span class="hint-text">${p2.prompt}</span>
        </div>
        <div class="math-banner">
          <span>📐 ${p2.mathRule}</span>
          <span class="target-pill">Target Output: <strong>${p2.targetOutput}</strong> · Live Output: <strong>${liveOut}</strong></span>
        </div>
        <div class="signal-chain">
          ${p2.slots.map((slot, i) => {
            if (slot.kind === 'fixed') {
              return `
                <div class="sig-slot fixed">
                  <div class="sig-box">${slot.text.replace(/\n/g, '<br>')}</div>
                </div>
                ${i < p2.slots.length - 1 ? '<div class="pipe-arrow"><span class="pulse-dot"></span>→</div>' : ''}
              `;
            }
            const pickedIdx = p2.selected[i];
            const pickedOpt = pickedIdx !== undefined ? slot.options[pickedIdx] : null;
            const sym = pickedOpt ? getSymbolById(pickedOpt.symId) : null;
            return `
              <div class="sig-slot choice">
                <div class="sig-role">${slot.role}</div>
                <div class="sig-current">${sym ? sym.svg : '<span>Choose Below</span>'}</div>
                <div class="sig-options">
                  ${slot.options.map((opt, oi) => `
                    <button class="opt-chip ${pickedIdx === oi ? 'active' : ''}" onclick="selectSignalOption(${i}, ${oi})">
                      ${opt.label}
                    </button>
                  `).join('')}
                </div>
              </div>
              ${i < p2.slots.length - 1 ? '<div class="pipe-arrow"><span class="pulse-dot"></span>→</div>' : ''}
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (p2.type === 'anatomy-fix') {
    const selected = p2.nodes.find(n => n.id === p2.selectedNodeId);
    return `
      <div class="workspace-panel">
        <div class="panel-head">
          <h3>Interactive Schematic Inspector — ${p2.schematicTitle}</h3>
          <span class="hint-text">${p2.prompt}</span>
        </div>
        <div class="anatomy-layout">
          <div class="schematic-board">
            <svg class="schematic-edges" viewBox="0 0 100 100" preserveAspectRatio="none">
              ${p2.edges.map(([aId, bId]) => {
                const a = p2.nodes.find(n => n.id === aId);
                const b = p2.nodes.find(n => n.id === bId);
                if (!a || !b) return '';
                const x1 = a.x + a.w / 2, y1 = a.y + a.h / 2;
                const x2 = b.x + b.w / 2, y2 = b.y + b.h / 2;
                return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(56,189,248,0.55)" stroke-width="0.9" stroke-dasharray="2,1.2"/>`;
              }).join('')}
            </svg>
            ${p2.nodes.map(n => `
              <button
                class="sch-node ${n.ok ? 'healthy' : 'glitched'} ${p2.selectedNodeId === n.id ? 'selected' : ''}"
                style="left:${n.x}%; top:${n.y}%; width:${n.w}%; height:${n.h}%;"
                onclick="clickAnatomyNode('${n.id}')">
                <span>${n.label.replace(/\n/g, '<br>')}</span>
              </button>
            `).join('')}
          </div>

          <div class="inspector-side">
            ${selected && !selected.ok ? `
              <div class="glitch-report">
                <div class="glitch-tag">⚠️ GLITCH DETECTED</div>
                <p>${selected.glitch}</p>
                <div class="fix-list">
                  ${p2.choices.map((c, ci) => `
                    <button class="fix-btn" onclick="chooseAnatomyFix(${ci})">${c.label}</button>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div class="inspector-idle">
                <div class="glitch-tag info">🔍 INSPECTOR READY</div>
                <p>Click the pulsing red glitched node on the schematic to diagnose and repair the diagram.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
  return '';
}

function renderVictoryPanel() {
  const b = State.battle;
  const enc = b.enc;
  const stars = b.mistakes === 0 && b.phase1Perfect ? 3 : (b.mistakes <= 2 ? 2 : 1);
  const idealNames = enc.idealDiagrams.map(id => getDiagramById(id).name).join(' / ');
  const captured = (b.newlyUnlocked || []).map(id => getDiagramById(id)).filter(Boolean);
  return `
    <div class="victory-panel">
      <div class="victory-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <h2>System Stabilized!</h2>
      <p class="victory-takeaway"><strong>Core Takeaway (${idealNames}):</strong> ${enc.winReveal}</p>

      ${captured.length ? `
        <div class="capture-showcase">
          <div class="capture-banner">✨ NEW BLUEPRINT CAPTURED &amp; ADDED TO YOUR PARTY!</div>
          <div class="capture-cards">
            ${captured.map(d => `
              <div class="capture-card" style="--card-color:${d.color}">
                <div class="capture-svg">${d.miniSvg}</div>
                <div class="capture-info">
                  <strong>${d.name}</strong>
                  <span>${d.tagline}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="victory-actions">
        ${enc.isWild ? `
          <button class="btn-primary" onclick="startEncounter('wild', 'wild')">⚡ Next Wild Anomaly</button>
        ` : `
          <button class="btn-primary" onclick="nextStoryEncounter()">Next Crisis →</button>
        `}
        <button class="btn-secondary" onclick="switchView('map')">🗺️ Region Map</button>
        <button class="btn-ghost" onclick="switchView('dex')">📘 Check DiagramDex</button>
      </div>
    </div>
  `;
}

function nextStoryEncounter() {
  const b = State.battle;
  const regIdx = REGIONS.findIndex(r => r.id === b.regionId);
  if (regIdx === -1) { switchView('map'); return; }
  const reg = REGIONS[regIdx];
  const encIdx = reg.encounters.findIndex(e => e.id === b.enc.id);
  if (encIdx + 1 < reg.encounters.length) {
    startEncounter(reg.id, reg.encounters[encIdx + 1].id);
  } else if (regIdx + 1 < REGIONS.length) {
    const nextReg = REGIONS[regIdx + 1];
    startEncounter(nextReg.id, nextReg.encounters[0].id);
  } else {
    switchView('map');
  }
}

function renderDex() {
  const unlockedSet = new Set(getUnlockedDiagramIds());
  const unlockedDiagCount = unlockedSet.size;
  const seenSymCount = State.save.sandboxMode
    ? SYMBOLS.length
    : SYMBOLS.filter(s => (State.save.symbolMastery[s.id] || 0) > 0).length;

  return `
    <div class="dex-header">
      <div>
        <button class="btn-ghost" onclick="switchView('map')">← Back to Realms</button>
        <h2>📘 DiagramDex &amp; Symbol Compendium</h2>
        <p class="hint-text">Only Diagrams you've captured and Shapes you've wired appear here—no spoilers or overwhelming manuals! (${unlockedDiagCount}/${DIAGRAM_TYPES.length} Diagrams · ${seenSymCount}/${SYMBOLS.length} Shapes)</p>
      </div>
      <div class="dex-tabs">
        <button class="tab-btn ${State.dexTab === 'diagrams' ? 'active' : ''}" onclick="setDexTab('diagrams')">Diagram Types (${unlockedDiagCount}/${DIAGRAM_TYPES.length})</button>
        <button class="tab-btn ${State.dexTab === 'symbols' ? 'active' : ''}" onclick="setDexTab('symbols')">Symbols (${seenSymCount}/${SYMBOLS.length})</button>
      </div>
    </div>

    ${State.dexTab === 'diagrams' ? `
      <div class="dex-grid">
        ${DIAGRAM_TYPES.map((d, idx) => {
          const count = State.save.diagramMastery[d.id] || 0;
          const stars = getStars(count);
          const unlocked = unlockedSet.has(d.id);
          if (!unlocked) {
            return `
              <div class="dex-card mystery-card">
                <div class="bp-top">
                  <span class="bp-cat">#${String(idx + 1).padStart(2, '0')} · ${d.category}</span>
                  <span class="bp-stars">🔒</span>
                </div>
                <div class="mystery-slot">?</div>
                <h3>??? (Undiscovered)</h3>
                <p class="dex-meaning">Progress through the Realms to capture this Blueprint organically.</p>
              </div>
            `;
          }
          return `
            <div class="dex-card unlocked" style="--card-color:${d.color}">
              <div class="bp-top">
                <span class="bp-cat">#${String(idx + 1).padStart(2, '0')} · ${d.category}</span>
                <span class="bp-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
              </div>
              <div class="bp-svg">${d.miniSvg}</div>
              <h3>${d.name}</h3>
              <p class="dex-tag">${d.tagline}</p>
              <div class="dex-notes">
                <div><strong>Strong vs:</strong> ${d.bestAgainst.join(' · ')}</div>
                <div><strong>Weak vs:</strong> ${d.notFor}</div>
                <div class="slide-note"><em>Slide Note:</em> ${d.slideNotes}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="dex-grid symbols-dex">
        ${SYMBOLS.map((s, idx) => {
          const count = State.save.symbolMastery[s.id] || 0;
          const stars = getStars(count);
          const seen = State.save.sandboxMode || count > 0;
          if (!seen) {
            return `
              <div class="dex-card sym-dex-card mystery-card">
                <div class="bp-top">
                  <span class="bp-cat">#${String(idx + 1).padStart(2, '0')} · ${s.category}</span>
                  <span class="bp-stars">🔒</span>
                </div>
                <div class="mystery-slot">?</div>
                <h3>??? (Unseen Shape)</h3>
                <p class="dex-meaning">Encounter and snap this shape in a battle to register it in your DiagramDex.</p>
              </div>
            `;
          }
          return `
            <div class="dex-card sym-dex-card unlocked">
              <div class="bp-top">
                <span class="bp-cat">#${String(idx + 1).padStart(2, '0')} · ${s.category}</span>
                <span class="bp-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
              </div>
              <div class="sym-dex-svg">${s.svg}</div>
              <h3>${s.name}</h3>
              <p class="dex-tag"><strong>Shape:</strong> ${s.cue}</p>
              <p class="dex-meaning">${s.meaning}</p>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function toggleSandboxMode() {
  SoundFX.blip();
  State.save.sandboxMode = !State.save.sandboxMode;
  persistSave();
  render();
}

function switchView(view) {
  SoundFX.blip();
  State.view = view;
  render();
}

function setDexTab(tab) {
  SoundFX.blip();
  State.dexTab = tab;
  render();
}

function toggleMute() {
  SoundFX.toggleMute();
  renderTopBar();
}

function toggleSilhouette() {
  SoundFX.blip();
  State.save.silhouetteMode = !State.save.silhouetteMode;
  persistSave();
  render();
}

function resetProgress() {
  if (confirm('Reset all FlowForge XP, badges, and DiagramDex mastery?')) {
    State.save = defaultSave();
    persistSave();
    State.view = 'map';
    render();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  render();
});
