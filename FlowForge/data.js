// ============================================================================
// FLOWFORGE: ARCHITECTS OF SIGNAL — Complete Diagram & Symbol Data
// Covers 100% of Dr. Monaliza S. Jimenez's "BLOCK DIAGRAMS AND FLOWCHARTS"
// ============================================================================

const DIAGRAM_TYPES = [
  {
    id: 'block-general',
    name: 'Block Diagram',
    shortName: 'Block',
    category: 'Block Systems',
    color: '#ec4899',
    accent: '#8b5cf6',
    power: 'Black-Box Vision',
    tagline: 'Hides messy wires; reveals high-level inputs, outputs & trouble spots.',
    bestAgainst: ['High-level hardware/system overview', 'Rapidly spotting trouble spots', 'Black-box input/output mapping', 'Porter-style competitive forces or IC scoreboards'],
    notFor: 'Every individual wire and physical switch (that is a Circuit Diagram!).',
    slideNotes: 'Principal parts/functions are blocks connected by lines/arrows. Follows the Black Box principle: focuses on input & output, not internal details.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="6" y="26" width="24" height="18" rx="3" fill="rgba(236,72,153,0.28)" stroke="#f472b6" stroke-width="2"/>
      <rect x="48" y="18" width="26" height="34" rx="3" fill="rgba(236,72,153,0.45)" stroke="#f472b6" stroke-width="2"/>
      <rect x="90" y="10" width="24" height="18" rx="3" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" stroke-width="2"/>
      <rect x="90" y="42" width="24" height="18" rx="3" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" stroke-width="2"/>
      <path d="M30 35 H46 M74 27 L88 19 M74 43 L88 51" stroke="#f9a8d4" stroke-width="2" fill="none"/>
      <polygon points="46,35 41,32 41,38" fill="#f9a8d4"/>
      <polygon points="88,19 82,19 85,24" fill="#c4b5fd"/>
      <polygon points="88,51 85,46 82,51" fill="#c4b5fd"/>
    </svg>`
  },
  {
    id: 'block-computer',
    name: 'Computer / Software Block',
    shortName: 'CPU Block',
    category: 'Block Systems',
    color: '#38bdf8',
    accent: '#0284c7',
    power: 'Compute Architecture',
    tagline: 'Input -> CPU (Control Unit + ALU + Memory) -> Output.',
    bestAgainst: ['Computer architecture', 'Software execution flow', 'Tracing Input -> CPU (CU/ALU/Memory) -> Output'],
    notFor: 'Chemical plants or business department handoffs.',
    slideNotes: 'CU + ALU form the CPU (brain & heart). Memory Unit stores intermediate data/results; disk storage holds data & instructions from input.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="3" y="28" width="20" height="16" rx="2" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="33" y="6" width="54" height="60" rx="3" fill="rgba(14,165,233,0.12)" stroke="#7dd3fc" stroke-width="1.5"/>
      <rect x="40" y="12" width="40" height="12" rx="2" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="1.2"/>
      <rect x="40" y="29" width="40" height="14" rx="2" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="1.2"/>
      <rect x="40" y="48" width="40" height="12" rx="2" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="1.2"/>
      <rect x="97" y="28" width="20" height="16" rx="2" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.5"/>
      <path d="M23 36 H33 M87 36 H97 M60 24 V29 M60 43 V48" stroke="#bae6fd" stroke-width="1.5"/>
      <text x="60" y="20" text-anchor="middle" fill="#e0f2fe" font-size="6.5" font-weight="bold">CU</text>
      <text x="60" y="38" text-anchor="middle" fill="#e0f2fe" font-size="6.5" font-weight="bold">ALU</text>
      <text x="60" y="56" text-anchor="middle" fill="#e0f2fe" font-size="6.5" font-weight="bold">MEM</text>
    </svg>`
  },
  {
    id: 'block-control',
    name: 'Process Control Block',
    shortName: 'Control Loop',
    category: 'Block Systems',
    color: '#10b981',
    accent: '#059669',
    power: 'Closed-Loop Feedback',
    tagline: 'Tracks control signals (NOT energy!) via Setpoint, Summing Point, Plant & Feedback.',
    bestAgainst: ['Feedback control systems', 'Countering Plant disturbances', 'Stabilizing Controlled Variables via Setpoints'],
    notFor: 'Tracking physical energy transfer (it ONLY shows control signal paths!).',
    slideNotes: 'Setpoint -> Summing Point -> Actuating Signal -> Control Elements -> Manipulated Variable -> Plant (+ Disturbance) -> Output -> Feedback Elements.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <circle cx="24" cy="24" r="7" fill="rgba(16,185,129,0.25)" stroke="#34d399" stroke-width="1.8"/>
      <path d="M19 19 L29 29 M29 19 L19 29" stroke="#34d399" stroke-width="1.4"/>
      <rect x="40" y="14" width="24" height="20" rx="2" fill="rgba(16,185,129,0.3)" stroke="#34d399" stroke-width="1.6"/>
      <rect x="74" y="14" width="24" height="20" rx="2" fill="rgba(16,185,129,0.45)" stroke="#6ee7b7" stroke-width="1.6"/>
      <rect x="52" y="46" width="30" height="16" rx="2" fill="rgba(5,150,105,0.35)" stroke="#34d399" stroke-width="1.6"/>
      <path d="M4 24 H17 M31 24 H40 M64 24 H74 M98 24 H114 M104 24 V54 H82 M52 54 H24 V31" stroke="#a7f3d0" stroke-width="1.6" fill="none"/>
      <circle cx="104" cy="24" r="2.2" fill="#a7f3d0"/>
      <path d="M86 3 V14" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2,2"/>
    </svg>`
  },
  {
    id: 'block-ee',
    name: 'Electrical Instrumentation Block',
    shortName: 'EE Signal',
    category: 'Block Systems',
    color: '#f59e0b',
    accent: '#d97706',
    power: 'Signal Stage Chain',
    tagline: 'Maps sensor-to-meter signal stages like Neutron Flux channels & bistable trips.',
    bestAgainst: ['Electrical engineering signal chains', 'Sensor -> Preamp -> Shaper -> Meter stages', 'Bistable circuit & setpoint alarms'],
    notFor: 'Raw wire-by-wire PCB soldering (circuit diagram) or business org charts.',
    slideNotes: 'Each block marks a stage in developing a signal for a display meter or external system (e.g., BF3 -> Preamp -> Pulse Shaper -> Level Amp -> Display Gage).',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <circle cx="20" cy="14" r="8" fill="rgba(245,158,11,0.25)" stroke="#fbbf24" stroke-width="1.6"/>
      <rect x="8" y="28" width="26" height="14" rx="2" fill="rgba(245,158,11,0.35)" stroke="#fbbf24" stroke-width="1.5"/>
      <rect x="8" y="49" width="26" height="14" rx="2" fill="rgba(245,158,11,0.35)" stroke="#fbbf24" stroke-width="1.5"/>
      <rect x="50" y="28" width="26" height="14" rx="2" fill="rgba(245,158,11,0.25)" stroke="#fcd34d" stroke-width="1.5"/>
      <rect x="88" y="45" width="24" height="18" rx="2" fill="rgba(245,158,11,0.45)" stroke="#fde68a" stroke-width="1.5"/>
      <path d="M20 22 V28 M20 42 V49 M34 56 H42 V35 H50 M76 35 H100 V45" stroke="#fde68a" stroke-width="1.5" fill="none"/>
      <text x="20" y="16" text-anchor="middle" fill="#fef3c7" font-size="6.5">BF3</text>
    </svg>`
  },
  {
    id: 'flow-basic',
    name: 'Basic Flowchart',
    shortName: 'Basic Flow',
    category: 'Core Flowcharts',
    color: '#22c55e',
    accent: '#16a34a',
    power: 'Step-by-Step Logic',
    tagline: 'Simple visual step-by-step execution of an algorithm using core shapes & arrows.',
    bestAgainst: ['Step-by-step algorithm execution', 'Simple decision & loop logic', 'Lowest-level clear visual instructions'],
    notFor: 'Multi-department handoffs or chemical plant distillation towers.',
    slideNotes: 'A simple diagram of step-by-step execution of an algorithm; used at the lowest level of business model description.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="40" y="5" width="40" height="13" rx="6.5" fill="rgba(34,197,94,0.4)" stroke="#4ade80" stroke-width="1.6"/>
      <rect x="38" y="25" width="44" height="14" rx="2" fill="rgba(34,197,94,0.25)" stroke="#4ade80" stroke-width="1.6"/>
      <polygon points="60,45 78,56 60,67 42,56" fill="rgba(34,197,94,0.35)" stroke="#86efac" stroke-width="1.6"/>
      <path d="M60 18 V25 M60 39 V45 M78 56 H95 V32 H82" stroke="#bbf7d0" stroke-width="1.5" fill="none"/>
    </svg>`
  },
  {
    id: 'flow-bpmn',
    name: 'Business Process Modeling (BPMN)',
    shortName: 'BPMN',
    category: 'Business & Process',
    color: '#60a5fa',
    accent: '#2563eb',
    power: 'Standardized Workflow',
    tagline: 'Universal business notation with Start/End events, gateways, timers & message envelopes.',
    bestAgainst: ['Standardized business workflows', 'Client invoicing, approvals & 2-day timers', 'Cross-party messaging between Client & System'],
    notFor: 'Low-level hardware interrupts or chemical plant engineering.',
    slideNotes: 'Standardized graphical notation that creates a visual view of business processes in a workflow; common standard for design & implementation.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="4" y="6" width="112" height="60" rx="3" fill="rgba(59,130,246,0.1)" stroke="#60a5fa" stroke-width="1.4"/>
      <circle cx="19" cy="36" r="7" fill="rgba(34,197,94,0.45)" stroke="#4ade80" stroke-width="1.6"/>
      <polygon points="40,27 49,36 40,45 31,36" fill="rgba(251,146,60,0.4)" stroke="#fb923c" stroke-width="1.5"/>
      <rect x="57" y="26" width="26" height="20" rx="4" fill="rgba(59,130,246,0.35)" stroke="#93c5fd" stroke-width="1.5"/>
      <circle cx="101" cy="36" r="7" fill="rgba(239,68,68,0.45)" stroke="#f87171" stroke-width="2"/>
      <path d="M26 36 H31 M49 36 H57 M83 36 H94" stroke="#bfdbfe" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: 'flow-cross',
    name: 'Cross-Functional (Deployment)',
    shortName: 'Cross-Func',
    category: 'Business & Process',
    color: '#14b8a6',
    accent: '#0d9488',
    power: 'Multi-Unit Execution',
    tagline: 'Detailed deployment algorithm across horizontal/vertical swimlanes (e.g. Hardware / CPU / Software).',
    bestAgainst: ['Detailed deployment algorithms across participants', 'Interactions between Hardware, Processor & Software', 'Lower-level participant execution'],
    notFor: 'High-level chemical plants or pure mathematical Bayesian decisions.',
    slideNotes: 'Also known as Deployment Flowchart. Shows processes on lower level, detailed algorithm, participants & interactions using horizontal/vertical swim lanes.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="6" y="6" width="36" height="60" fill="rgba(20,184,166,0.12)" stroke="#2dd4bf" stroke-width="1.3"/>
      <rect x="42" y="6" width="36" height="60" fill="rgba(20,184,166,0.18)" stroke="#2dd4bf" stroke-width="1.3"/>
      <rect x="78" y="6" width="36" height="60" fill="rgba(20,184,166,0.12)" stroke="#2dd4bf" stroke-width="1.3"/>
      <rect x="12" y="15" width="24" height="12" rx="1.5" fill="#0f766e" stroke="#5eead4" stroke-width="1.2"/>
      <rect x="48" y="31" width="24" height="12" rx="1.5" fill="#0f766e" stroke="#5eead4" stroke-width="1.2"/>
      <rect x="84" y="48" width="24" height="12" rx="1.5" fill="#0f766e" stroke="#5eead4" stroke-width="1.2"/>
      <path d="M24 27 V37 H48 M60 43 V54 H84" stroke="#99f6e4" stroke-width="1.4" fill="none"/>
    </svg>`
  },
  {
    id: 'flow-swimlane',
    name: 'Swimlane Flowchart',
    shortName: 'Swimlane',
    category: 'Business & Process',
    color: '#a855f7',
    accent: '#9333ea',
    power: 'Bottleneck Hunter',
    tagline: 'Maps work across Sales, Legal, Contracts & Fulfillment to expose delays, defects & bottlenecks.',
    bestAgainst: ['Pinpointing delays, defects & narrow bottlenecks', 'Allotting tasks among workers/departments working in turns or simultaneously', 'Corporate approval handoff chaos'],
    notFor: 'Single-CPU arithmetic or real-time telecom state timers.',
    slideNotes: 'When processes are allotted among workers/departments simultaneously or by turns, Swimlane exposes delays, defects, and narrow places.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="6" y="6" width="108" height="20" fill="rgba(168,85,247,0.15)" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="6" y="26" width="108" height="20" fill="rgba(168,85,247,0.22)" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="6" y="46" width="108" height="20" fill="rgba(168,85,247,0.15)" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="14" y="10" width="22" height="12" rx="6" fill="rgba(192,132,252,0.4)" stroke="#e9d5ff" stroke-width="1.2"/>
      <polygon points="58,28 68,36 58,44 48,36" fill="rgba(232,121,249,0.45)" stroke="#f5d0fe" stroke-width="1.2"/>
      <rect x="82" y="50" width="24" height="12" rx="2" fill="rgba(168,85,247,0.5)" stroke="#e9d5ff" stroke-width="1.2"/>
      <path d="M36 16 H58 V28 M68 36 H94 V50" stroke="#e9d5ff" stroke-width="1.4" fill="none"/>
    </svg>`
  },
  {
    id: 'flow-dfd',
    name: 'Data Flow Diagram (DFD)',
    shortName: 'DFD',
    category: 'Systems & Data',
    color: '#06b6d4',
    accent: '#0891b2',
    power: 'Data Routing Lens',
    tagline: 'Hierarchical model showing how information flows between external sources, processes & files.',
    bestAgainst: ['Structural analysis of information systems', 'Tracking data stores, external entities & info flow', 'Accounts receivable / order data pipelines'],
    notFor: 'Control-loop feedback math or lean factory lead-time tracking.',
    slideNotes: 'Main tool for structural analysis & design of information systems. Hierarchical model showing interactions with external data sources via data flows.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="6" y="24" width="24" height="22" fill="rgba(6,182,212,0.25)" stroke="#22d3ee" stroke-width="1.6"/>
      <circle cx="60" cy="22" r="13" fill="rgba(6,182,212,0.35)" stroke="#67e8f9" stroke-width="1.6"/>
      <path d="M46 50 H80 M46 62 H80" stroke="#22d3ee" stroke-width="1.6"/>
      <rect x="90" y="24" width="24" height="22" fill="rgba(6,182,212,0.25)" stroke="#22d3ee" stroke-width="1.6"/>
      <path d="M30 30 Q40 20 47 22 M60 35 V50 M73 22 Q83 22 90 28" stroke="#a5f3fc" stroke-width="1.4" fill="none"/>
    </svg>`
  },
  {
    id: 'flow-epc',
    name: 'Event-driven Process Chain (EPC)',
    shortName: 'EPC',
    category: 'Business & Process',
    color: '#6366f1',
    accent: '#4f46e5',
    power: 'Event-Logic Chain',
    tagline: 'Must START and END with an Event! Alternates Events & Functions with AND / OR / XOR gates.',
    bestAgainst: ['Processes driven by Events & Functions', 'Branching with AND / OR / XOR logical operators', 'Linking org units, documents & automation systems'],
    notFor: 'Continuous chemical distillation or Bayesian utility math.',
    slideNotes: 'Uses Events (hexagons) and Functions as key elements. MUST start and end with an Event! Uses AND, OR, XOR logical operators for branching.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <polygon points="10,20 26,20 31,32 26,44 10,44 5,32" fill="rgba(99,102,241,0.4)" stroke="#818cf8" stroke-width="1.5"/>
      <rect x="40" y="20" width="26" height="24" rx="5" fill="rgba(79,70,229,0.45)" stroke="#a5b4fc" stroke-width="1.5"/>
      <circle cx="78" cy="32" r="6" fill="rgba(249,115,22,0.4)" stroke="#fb923c" stroke-width="1.4"/>
      <polygon points="94,20 110,20 115,32 110,44 94,44 89,32" fill="rgba(99,102,241,0.4)" stroke="#818cf8" stroke-width="1.5"/>
      <path d="M31 32 H40 M66 32 H72 M84 32 H89" stroke="#c7d2fe" stroke-width="1.4"/>
      <text x="78" y="34" text-anchor="middle" fill="#ffedd5" font-size="6" font-weight="bold">XOR</text>
    </svg>`
  },
  {
    id: 'flow-idef',
    name: 'Integrated DEFinition (IDEF)',
    shortName: 'IDEF',
    category: 'Systems & Data',
    color: '#84cc16',
    accent: '#65a30d',
    power: 'SADT Complex Systems',
    tagline: 'SADT-based functional modeling of decisions, actions & activities in complex industry systems.',
    bestAgainst: ['Complex system/organization functional modeling', 'Industrial computerization decisions & actions', 'SADT structured activity chains'],
    notFor: 'Simple 3-step beginner algorithms or chemical tank levels.',
    slideNotes: 'Functional modeling method describing business processes, decisions, actions & activities of complex systems. Based on SADT (Structured Analysis & Design Technique).',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <circle cx="24" cy="36" r="9" fill="rgba(132,204,22,0.25)" stroke="#a3e635" stroke-width="1.5"/>
      <circle cx="58" cy="22" r="9" fill="rgba(132,204,22,0.25)" stroke="#a3e635" stroke-width="1.5"/>
      <circle cx="58" cy="52" r="9" fill="rgba(132,204,22,0.25)" stroke="#a3e635" stroke-width="1.5"/>
      <rect x="82" y="14" width="28" height="16" fill="rgba(101,163,13,0.45)" stroke="#bef264" stroke-width="1.5"/>
      <circle cx="96" cy="52" r="9" fill="rgba(132,204,22,0.35)" stroke="#a3e635" stroke-width="1.5"/>
      <path d="M33 34 L49 24 M33 38 L49 50 M67 22 H82 M67 52 H87" stroke="#d9f99d" stroke-width="1.4"/>
    </svg>`
  },
  {
    id: 'flow-id',
    name: 'Influence Diagram (ID)',
    shortName: 'Influence ID',
    category: 'Decision & Math',
    color: '#f43f5e',
    accent: '#e11d48',
    power: 'Bayesian Decision',
    tagline: 'Mathematical decision model generalizing Bayesian networks — compact alternative to decision trees.',
    bestAgainst: ['Mathematical & probabilistic decision modeling', 'Replacing overgrown decision trees', 'Linking Investment Decision + Uncertainty -> Financial Gain'],
    notFor: 'Step-by-step assembly lines or chemical distillation.',
    slideNotes: 'Graphical & mathematical representation of a decision. Generalization of Bayesian network; hierarchical; alternative to decision tree.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="10" y="10" width="38" height="20" fill="rgba(244,63,94,0.25)" stroke="#fb7185" stroke-width="1.6"/>
      <ellipse cx="90" cy="20" rx="22" ry="12" fill="rgba(244,63,94,0.2)" stroke="#fda4af" stroke-width="1.6"/>
      <polygon points="29,40 48,40 55,52 48,64 29,64 22,52" fill="rgba(244,63,94,0.4)" stroke="#fb7185" stroke-width="1.6"/>
      <ellipse cx="90" cy="53" rx="20" ry="11" fill="rgba(244,63,94,0.2)" stroke="#fda4af" stroke-width="1.6"/>
      <path d="M29 30 V40 M72 27 L52 45 M90 32 V42" stroke="#fecdd3" stroke-width="1.4"/>
    </svg>`
  },
  {
    id: 'flow-pfd',
    name: 'Process Flow Diagram (PFD)',
    shortName: 'PFD',
    category: 'Industrial & Tech',
    color: '#0ea5e9',
    accent: '#0369a1',
    power: 'Chemical Plant View',
    tagline: 'High-level chemical & process engineering map showing major towers, pumps & heat exchangers.',
    bestAgainst: ['Chemical industry & refinery plants', 'High-level major plant equipment (towers, pumps, condensers)', 'Ignoring insignificant pipe/valve clutter'],
    notFor: 'Software algorithms or corporate HR approvals.',
    slideNotes: 'Illustrates high-level processes in chemical industry & process engineering; displays only major plant processes without insignificant details.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="48" y="8" width="20" height="54" rx="10" fill="rgba(14,165,233,0.3)" stroke="#38bdf8" stroke-width="1.7"/>
      <circle cx="22" cy="22" r="9" fill="rgba(14,165,233,0.25)" stroke="#7dd3fc" stroke-width="1.5"/>
      <circle cx="96" cy="46" r="9" fill="rgba(14,165,233,0.25)" stroke="#7dd3fc" stroke-width="1.5"/>
      <path d="M6 22 H13 M31 22 H48 M68 20 H108 M68 46 H87 M105 46 H115" stroke="#bae6fd" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: 'flow-sdl',
    name: 'Specification & Description Language (SDL)',
    shortName: 'SDL',
    category: 'Industrial & Tech',
    color: '#2dd4bf',
    accent: '#0f766e',
    power: 'Real-Time State Machine',
    tagline: 'Object-oriented state machines for real-time telecom, automotive, aviation & medical systems.',
    bestAgainst: ['Real-time state machines & timers (SET)', 'Telecom, communication, automotive, aviation & medical systems', 'State transitions like connecting -> connected'],
    notFor: 'Lean warehouse shipping or chemical distillation towers.',
    slideNotes: 'Specification language for behavior, data & inheritance of real-time systems. Visualizes state machines in telecom, automotive, aviation & medical.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="12" y="8" width="32" height="14" rx="7" fill="rgba(45,212,191,0.35)" stroke="#5eead4" stroke-width="1.5"/>
      <polygon points="12,30 42,30 48,37 42,44 12,44" fill="rgba(45,212,191,0.25)" stroke="#5eead4" stroke-width="1.5"/>
      <rect x="68" y="20" width="38" height="14" rx="2" fill="rgba(45,212,191,0.3)" stroke="#99f6e4" stroke-width="1.5"/>
      <polygon points="87,42 104,52 87,62 70,52" fill="rgba(45,212,191,0.35)" stroke="#5eead4" stroke-width="1.5"/>
      <path d="M28 22 V30 M48 37 H58 V27 H68 M87 34 V42" stroke="#ccfbf1" stroke-width="1.4" fill="none"/>
    </svg>`
  },
  {
    id: 'flow-vsm',
    name: 'Value Stream Mapping (VSM)',
    shortName: 'VSM',
    category: 'Industrial & Tech',
    color: '#fb923c',
    accent: '#ea580c',
    power: 'Lean Lead-Time Slasher',
    tagline: 'Lean manufacturing map tracking material & info flows with System Lead Time as key metric.',
    bestAgainst: ['Lean manufacturing waste elimination', 'Tracking material & info flow to consumer', 'Measuring & slashing Lead Time vs Processing Time'],
    notFor: 'Software CPU architecture or Bayesian probability graphs.',
    slideNotes: 'Supports lean manufacturing to analyze/design flow of materials and information at system level. Lead time is a key indicator.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <rect x="44" y="6" width="32" height="14" fill="rgba(251,146,60,0.4)" stroke="#fdba74" stroke-width="1.5"/>
      <rect x="10" y="30" width="26" height="18" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="1.5"/>
      <rect x="47" y="30" width="26" height="18" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="1.5"/>
      <rect x="84" y="30" width="26" height="18" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="1.5"/>
      <path d="M8 58 H36 V64 H60 V58 H84 V64 H112" stroke="#fed7aa" stroke-width="1.6" fill="none"/>
      <path d="M44 13 L23 30 M76 13 L97 30" stroke="#fdba74" stroke-width="1.2" stroke-dasharray="2,2"/>
    </svg>`
  },
  {
    id: 'flow-workflow',
    name: 'Workflow Diagram',
    shortName: 'Workflow',
    category: 'Business & Process',
    color: '#ef4444',
    accent: '#dc2626',
    power: 'End-to-End Stage Tracer',
    tagline: 'Traces stages & objects of information processing from initial input to final delivery (e.g., Weather Forecast 1-10).',
    bestAgainst: ['Tracing stages from initial to final output', 'Information processing & objects across numbered pipeline steps', 'Clear end-to-end progress visibility'],
    notFor: 'Closed-loop feedback math or low-level hardware bit flags.',
    slideNotes: 'Graphical description of information flows and relationships between info processing & objects across stages from initial to final stage.',
    miniSvg: `<svg viewBox="0 0 120 72" class="mini-diag">
      <circle cx="18" cy="22" r="9" fill="rgba(239,68,68,0.35)" stroke="#f87171" stroke-width="1.5"/>
      <circle cx="52" cy="18" r="9" fill="rgba(239,68,68,0.35)" stroke="#f87171" stroke-width="1.5"/>
      <circle cx="88" cy="24" r="9" fill="rgba(239,68,68,0.35)" stroke="#f87171" stroke-width="1.5"/>
      <circle cx="62" cy="52" r="9" fill="rgba(239,68,68,0.45)" stroke="#fca5a5" stroke-width="1.5"/>
      <circle cx="102" cy="52" r="9" fill="rgba(239,68,68,0.45)" stroke="#fca5a5" stroke-width="1.5"/>
      <path d="M27 21 L43 19 M61 19 L79 23 M84 32 L68 45 M71 52 H93" stroke="#fecaca" stroke-width="1.6"/>
    </svg>`
  }
];

// ============================================================================
// ALL 28 FLOWCHART & BLOCK DIAGRAM SYMBOLS FROM DR. JIMENEZ'S SLIDES
// ============================================================================
const SYMBOLS = [
  // --- Block Diagram Elements ---
  {
    id: 'sym-block',
    name: 'Block (Transfer Function)',
    category: 'Block Elements',
    cue: 'Rectangle with single input & single output: Y(s) = G(s)X(s)',
    meaning: 'Represents transfer function G(s) = Y(s)/X(s) of a component; multiplies input by G(s).',
    svg: `<svg viewBox="0 0 64 44"><rect x="10" y="8" width="44" height="28" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="32" y="26" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">G(s)</text></svg>`
  },
  {
    id: 'sym-summing',
    name: 'Summing Point',
    category: 'Block Elements',
    cue: 'Circle with an X inside; 2+ inputs, 1 output',
    meaning: 'Produces algebraic sum or difference of inputs based on + / - polarity.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="32" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M21 11 L43 33 M43 11 L21 33" stroke="currentColor" stroke-width="2.2"/></svg>`
  },
  {
    id: 'sym-takeoff',
    name: 'Take-off Point',
    category: 'Block Elements',
    cue: 'Junction dot splitting one signal into two+ branches',
    meaning: 'Passes the exact same input signal through more than one branch to other blocks or summing points.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 20 H56 M32 20 V38" stroke="currentColor" stroke-width="2.5" fill="none"/><circle cx="32" cy="20" r="4.5" fill="currentColor"/></svg>`
  },

  // --- Flowchart Core Shapes (Slide 1 & Annotated) ---
  {
    id: 'sym-terminator',
    name: 'Terminator',
    category: 'Core Flow',
    cue: 'Oval / pill capsule',
    meaning: 'Indicates the beginning (Start) or end (End) of a program flow.',
    svg: `<svg viewBox="0 0 64 44"><rect x="8" y="10" width="48" height="24" rx="12" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`
  },
  {
    id: 'sym-process',
    name: 'Process',
    category: 'Core Flow',
    cue: 'Plain rectangle',
    meaning: 'Indicates any processing function or action step to be carried out.',
    svg: `<svg viewBox="0 0 64 44"><rect x="8" y="9" width="48" height="26" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`
  },
  {
    id: 'sym-decision',
    name: 'Decision',
    category: 'Core Flow',
    cue: 'Diamond shape',
    meaning: 'Indicates a decision point branching between two or more paths (e.g., Yes / No).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="32,5 58,22 32,39 6,22" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`
  },
  {
    id: 'sym-yesno',
    name: 'YES / NO',
    category: 'Core Flow',
    cue: 'Small paired circles labeled YES and NO',
    meaning: 'Indicates positive or negative decision outcome.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="20" cy="22" r="11" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="45" cy="22" r="11" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="20" y="25" text-anchor="middle" fill="currentColor" font-size="7.5" font-weight="700">YES</text><text x="45" y="25" text-anchor="middle" fill="currentColor" font-size="7.5" font-weight="700">NO</text></svg>`
  },
  {
    id: 'sym-data',
    name: 'Data (I/O)',
    category: 'Core Flow',
    cue: 'Parallelogram',
    meaning: 'Represents any type of data (input or output of information).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="16,9 56,9 48,35 8,35" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`
  },
  {
    id: 'sym-predefined',
    name: 'Predefined Process',
    category: 'Core Flow',
    cue: 'Rectangle with double vertical side bars',
    meaning: 'Indicates a named process, subroutine, module, or procedure call defined elsewhere.',
    svg: `<svg viewBox="0 0 64 44"><rect x="8" y="9" width="48" height="26" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 9 V35 M48 9 V35" stroke="currentColor" stroke-width="2.2"/></svg>`
  },
  {
    id: 'sym-connector',
    name: 'Dynamic Connector',
    category: 'Core Flow',
    cue: 'Right-angled routed arrow',
    meaning: 'Shows flow direction and automatically routes between connected shapes using right-angled lines.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 12 H34 V32 H52" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="55,32 47,27 47,37" fill="currentColor"/></svg>`
  },

  // --- Data & Storage Shapes ---
  {
    id: 'sym-internal-storage',
    name: 'Internal Storage',
    category: 'Storage & Media',
    cue: 'Rectangle with inner top & left cross-lines',
    meaning: 'Indicates an internal storage device (e.g. RAM / internal memory).',
    svg: `<svg viewBox="0 0 64 44"><rect x="12" y="7" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M21 7 V37 M12 16 H52" stroke="currentColor" stroke-width="2.2"/></svg>`
  },
  {
    id: 'sym-sequential-data',
    name: 'Sequential Data',
    category: 'Storage & Media',
    cue: 'Circle with flat horizontal tail at bottom-right (tape reel)',
    meaning: 'Data accessible sequentially, such as data stored on magnetic tape.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="30" cy="21" r="14" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M30 35 H52" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-direct-data',
    name: 'Direct Data',
    category: 'Storage & Media',
    cue: 'Horizontal cylinder (rounded left & right sides)',
    meaning: 'Data directly accessible, such as data stored on disk drives.',
    svg: `<svg viewBox="0 0 64 44"><path d="M14 9 H50 C57 9 57 35 50 35 H14 C7 35 7 9 14 9 Z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M50 9 C44 9 44 35 50 35" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
  },
  {
    id: 'sym-stored-data',
    name: 'Stored Data',
    category: 'Storage & Media',
    cue: 'Concave-left, convex-right curved cylinder',
    meaning: 'Indicates any general type of stored data.',
    svg: `<svg viewBox="0 0 64 44"><path d="M16 9 H50 C43 16 43 28 50 35 H16 C9 28 9 16 16 9 Z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-card',
    name: 'Card',
    category: 'Storage & Media',
    cue: 'Rectangle with top-left corner clipped',
    meaning: 'Data input via punch cards or mark-sense forms.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="20,9 54,9 54,35 10,35 10,19" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-paper-tape',
    name: 'Paper Tape',
    category: 'Storage & Media',
    cue: 'Wavy ribbon top and bottom',
    meaning: 'Data that is stored on paper tape.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 12 Q21 5 32 12 T54 12 V32 Q43 39 32 32 T10 32 Z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },

  // --- Human & Output Shapes ---
  {
    id: 'sym-manual-input',
    name: 'Manual Input',
    category: 'Human & Output',
    cue: 'Sloped-top trapezoid (higher on right)',
    meaning: 'Operation/input performed manually by a person (e.g., keyboard entry).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="10,18 54,9 54,35 10,35" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-manual-operation',
    name: 'Manual Operation',
    category: 'Human & Output',
    cue: 'Inverted trapezoid (wide top, narrow flat bottom)',
    meaning: 'Any operation performed manually by a person (not automated).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="8,9 56,9 46,35 18,35" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-document',
    name: 'Document',
    category: 'Human & Output',
    cue: 'Rectangle with wavy bottom edge (torn paper)',
    meaning: 'Data that can be read by people, such as printed paper output.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 9 H54 V31 Q43 24 32 32 T10 32 Z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-display',
    name: 'Display',
    category: 'Human & Output',
    cue: 'Bullet/CRT screen shape (curved nose left, rounded-flat right)',
    meaning: 'Data displayed for people to read, such as on a monitor or projector screen.',
    svg: `<svg viewBox="0 0 64 44"><path d="M22 10 H48 C56 10 56 34 48 34 H22 L8 22 Z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },

  // --- Control, Loops & References ---
  {
    id: 'sym-preparation',
    name: 'Preparation',
    category: 'Control & Links',
    cue: 'Hexagon',
    meaning: 'Modification to a process, such as setting a switch or initializing a routine.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="18,9 46,9 57,22 46,35 18,35 7,22" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-loop-limit',
    name: 'Loop Limit',
    category: 'Control & Links',
    cue: 'House/beveled top rectangle (flip vertically for end of loop)',
    meaning: 'Indicates the start of a loop (flip vertically to indicate the end of a loop).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="18,9 46,9 55,18 55,35 9,35 9,18" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-parallel',
    name: 'Parallel Mode',
    category: 'Control & Links',
    cue: 'Two horizontal bars with vertical lines above & below',
    meaning: 'Indicates synchronization of two or more parallel operations.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 18 H56 M8 26 H56 M20 6 V18 M44 6 V18 M32 26 V38" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-onpage',
    name: 'On-Page Reference',
    category: 'Control & Links',
    cue: 'Small circle',
    meaning: 'Cross-reference from one process to another on the same page of the flowchart.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="32" cy="22" r="14" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-offpage-out',
    name: 'Off-Page Reference (Outgoing)',
    category: 'Control & Links',
    cue: 'Downward pentagon (home-plate)',
    meaning: 'Sends flow off this page to another page.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="14,7 50,7 50,24 32,38 14,24" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-offpage-in',
    name: 'Off-Page Reference (Incoming)',
    category: 'Control & Links',
    cue: 'Ribbon/banner with inverted-V notch at bottom',
    meaning: 'Receives flow incoming from another page.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="14,7 50,7 50,37 32,26 14,37" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-offpage-arrow',
    name: 'Off-Page Reference (Arrow)',
    category: 'Control & Links',
    cue: 'Right-pointing block arrow',
    meaning: 'Cross-page reference arrow linking to another page.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="10,14 36,14 36,7 55,22 36,37 36,30 10,30" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-annotation',
    name: 'Annotation',
    category: 'Control & Links',
    cue: 'Diagonal stem connected to open square bracket + Text',
    meaning: 'Adjustable text box with bracket for callouts or notes.',
    svg: `<svg viewBox="0 0 64 44"><path d="M12 36 L30 18 M38 9 H30 V29 H38" fill="none" stroke="currentColor" stroke-width="2.4"/><text x="41" y="23" fill="currentColor" font-size="11" font-weight="700">Txt</text></svg>`
  },
  {
    id: 'sym-control-transfer',
    name: 'Control Transfer',
    category: 'Control & Links',
    cue: 'Right-pointing triangle sitting on a horizontal line',
    meaning: 'A location in the diagram where control is transferred.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 22 H24 M42 22 H56" stroke="currentColor" stroke-width="2.2"/><polygon points="24,10 44,22 24,34" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`
  },
  {
    id: 'sym-condition',
    name: 'Condition',
    category: 'Control & Links',
    cue: 'Large triangle with vertical branches below',
    meaning: 'Condition branching indicator across sub-paths.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="32,6 54,26 10,26" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 26 V39 M32 26 V39 M46 26 V39" stroke="currentColor" stroke-width="2.2"/></svg>`
  }
];

// ============================================================================
// 5 REGIONS & 20 HANDCRAFTED ORGANIC ENCOUNTERS
// Each encounter has:
//   Phase 1: Scenario Crisis -> Pick the Right Diagram Blueprint (Pokémon Type Matchup)
//   Phase 2: Live Interactive Diagram Puzzle -> Fix the broken flow/signal/symbol!
// ============================================================================
const REGIONS = [
  {
    id: 'reg-1',
    name: 'Black-Box Highlands',
    subtitle: 'Block Diagrams, Signal Flow & Control Loops',
    badge: 'Signal Crest',
    color: '#ec4899',
    unlockedByDefault: true,
    encounters: [
      {
        id: 'enc-1-1',
        title: 'The Tangled Arcade Cabinet',
        enemyName: 'Wire-Spaghetti Hydra',
        enemyIcon: '🕹️',
        crisis: 'The arcade scoreboard (Clock Pulse -> RNG IC4033 -> Switch Controller IC4017 -> Foul Play Checker -> Score Counter) is flickering! The technician drowned the desk in 400 resistor schematics, but you only need a quick high-level input/output view to spot the trouble block.',
        idealDiagrams: ['block-general'],
        okayDiagrams: ['block-ee'],
        weakHints: {
          'flow-pfd': 'Too industrial! There are no chemical distillation towers inside an arcade cabinet.',
          'flow-swimlane': 'These are electronic IC chips, not corporate Sales & Legal departments!',
          'block-computer': 'Close, but this scoreboard is custom IC logic, not a general CU/ALU/Memory computer.'
        },
        winReveal: 'Block Diagrams use the BLACK BOX principle: hide every wire & switch (that is a Circuit Diagram!) and focus on high-level Input -> Output blocks.',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'The Arcade Block Diagram still has a glitch! Click the broken rule/node to restore clean Black-Box signal flow.',
          schematicTitle: 'Arcade Scoreboard Block Diagram',
          nodes: [
            { id: 'n1', label: 'Clock Pulse\nGen', x: 8, y: 38, w: 18, h: 24, ok: true },
            { id: 'n2', label: 'RNG\nIC4033', x: 34, y: 14, w: 18, h: 22, ok: true },
            { id: 'n3', label: '42 Tiny\nResistors & Copper', x: 34, y: 56, w: 22, h: 24, ok: false, glitch: 'Circuit-level wire clutter inside a Block Diagram!' },
            { id: 'n4', label: 'Foul Play\nIC4027', x: 60, y: 56, w: 17, h: 24, ok: true },
            { id: 'n5', label: 'Scoreboard\nDisplay', x: 80, y: 34, w: 16, h: 24, ok: true }
          ],
          edges: [['n1','n2'],['n1','n3'],['n2','n3'],['n3','n4'],['n4','n5']],
          targetNodeId: 'n3',
          choices: [
            { label: 'Replace with Black-Box: "Switch Controller IC4017"', correct: true, feedback: 'Clean! Now it hides wire clutter and shows the high-level functional block.' },
            { label: 'Add 12 more transistor pin numbers', correct: false, feedback: 'Adding every wire & switch turns it into a Circuit Diagram, defeating the Black Box principle!' },
            { label: 'Remove all arrows between blocks', correct: false, feedback: 'Without directional lines, signal relationships vanish.' }
          ]
        }
      },
      {
        id: 'enc-1-2',
        title: 'Market Forces Collision',
        enemyName: 'Five-Force Golem',
        enemyIcon: '🏛️',
        crisis: 'Five pressures—Suppliers, Buyers, Potential Entrants, Substitutes, and Industry Competitors—are pushing on the central firm. We need a simple high-level block-and-arrow relationship map, NOT step-by-step code.',
        idealDiagrams: ['block-general'],
        okayDiagrams: ['flow-id'],
        weakHints: {
          'flow-basic': 'This is not a chronological step-by-step algorithm; all 5 forces act simultaneously on the center.',
          'flow-sdl': 'No real-time telecom timers here!'
        },
        winReveal: 'Block diagrams map relationships too—just like Porter\'s Five Forces around Industry Competitors!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'One arrow direction in this Five-Forces Block Diagram is reversed, breaking the system logic. Click the glitched block to fix it!',
          schematicTitle: 'Competitive Forces Block Map',
          nodes: [
            { id: 'top', label: 'Potential\nEntrants', x: 39, y: 6, w: 22, h: 18, ok: true },
            { id: 'left', label: 'Suppliers', x: 6, y: 40, w: 22, h: 20, ok: true },
            { id: 'mid', label: 'Industry\nCompetitors', x: 38, y: 38, w: 24, h: 24, ok: true },
            { id: 'right', label: 'Buyers', x: 72, y: 40, w: 22, h: 20, ok: true },
            { id: 'bot', label: '???\n(Missing Force)', x: 39, y: 74, w: 22, h: 20, ok: false, glitch: 'Fourth external threat pushing on Industry Competitors is missing!' }
          ],
          edges: [['top','mid'],['left','mid'],['right','mid'],['bot','mid']],
          targetNodeId: 'bot',
          choices: [
            { label: 'Substitutes (Threat of Substitute Products)', correct: true, feedback: 'Locked in! Suppliers, Buyers, Potential Entrants & Substitutes all converge on Industry Competitors.' },
            { label: 'Magnetic Tape Storage', correct: false, feedback: 'That is a flowchart storage medium, not an industry competitive force.' },
            { label: 'ALU Multiplier', correct: false, feedback: 'That belongs inside a CPU!' }
          ]
        }
      },
      {
        id: 'enc-1-3',
        title: 'Amnesiac Mainframe',
        enemyName: 'Silicon Brain Phantom',
        enemyIcon: '🖥️',
        crisis: 'Data enters the computer, gets processed, and exits—but intermediate results are disappearing mid-calculation because the Control Unit, ALU, and Memory Unit are wired wrong!',
        idealDiagrams: ['block-computer'],
        okayDiagrams: ['block-general'],
        weakHints: {
          'flow-dfd': 'DFD tracks enterprise info systems & external files; here we are modeling the internal CPU hardware/software computer blocks.',
          'block-control': 'A computer CPU is not a closed-loop chemical plant with a Setpoint disturbance!'
        },
        winReveal: 'Computer Block Diagrams pair the Control Unit (CU) + Arithmetic & Logical Unit (ALU) as the CPU, backed by the Memory Unit for intermediate data!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'Inside the CPU container, the module storing intermediate data & results awaiting processing is corrupted. Click the broken block!',
          schematicTitle: 'Fig. Block Diagram of Computer',
          nodes: [
            { id: 'in', label: 'Input\nDevice', x: 4, y: 38, w: 16, h: 22, ok: true },
            { id: 'cu', label: 'Control\nUnit (CU)', x: 34, y: 10, w: 32, h: 18, ok: true },
            { id: 'alu', label: 'Arithmetic &\nLogical Unit', x: 34, y: 38, w: 32, h: 20, ok: true },
            { id: 'mem', label: 'CORRUPTED\n[Intermediate Cache?]', x: 34, y: 68, w: 32, h: 20, ok: false, glitch: 'Intermediate data & results have nowhere to wait!' },
            { id: 'out', label: 'Output', x: 80, y: 38, w: 16, h: 22, ok: true }
          ],
          edges: [['in','cu'],['cu','alu'],['alu','cu'],['alu','mem'],['cu','out'],['mem','out']],
          targetNodeId: 'mem',
          choices: [
            { label: 'Memory Unit (holds intermediate data & results)', correct: true, feedback: 'System stabilized! CU + ALU = CPU, while the Memory Unit holds intermediate data awaiting processing.' },
            { label: 'Distillation Tower', correct: false, feedback: 'That is chemical plant equipment (PFD), not computer hardware!' },
            { label: 'Summing Point X', correct: false, feedback: 'Summing points belong to control-signal feedback loops.' }
          ]
        }
      },
      {
        id: 'enc-1-4',
        title: 'Reactor Flux Surge',
        enemyName: 'Neutron Spike',
        enemyIcon: '☢️',
        crisis: 'A BF3 neutron-flux instrumentation channel needs every signal conditioning stage mapped—from Preamp -> Pulse Shaper -> Log Pulse Integrator -> Display Gage—including setpoint trip alarms!',
        idealDiagrams: ['block-ee'],
        okayDiagrams: ['block-general'],
        weakHints: {
          'flow-pfd': 'PFD is for chemical pipes & distillation towers; this is an electronic signal-stage instrumentation channel!',
          'block-computer': 'This is analog/pulse signal conditioning (Preamp, Discriminator, Shaper), not a CU/ALU computer.'
        },
        winReveal: 'Electrical Engineering Block Diagrams trace each stage developing a measurement signal toward a meter or external alarm!',
        phase2: {
          type: 'signal-wire',
          prompt: 'Wire the Signal Math Chain! Choose the missing Block G(s) transfer gain and Summing Point operation so Input X(s)=4 produces Output Y(s)=12.',
          mathRule: 'Output of a Block: Y(s) = G(s) * X(s). Summing Point adds/subtracts inputs by polarity.',
          targetOutput: 12,
          slots: [
            { id: 's1', kind: 'fixed', text: 'BF3 Input\nX(s) = 4' },
            { id: 's2', kind: 'choice', role: 'Summing Point (+2 bias)', options: [
              { label: 'Summing Point (+2)', symId: 'sym-summing', delta: 2, correct: true },
              { label: 'Summing Point (-2)', symId: 'sym-summing', delta: -2, correct: false },
              { label: 'Take-off Point (split)', symId: 'sym-takeoff', delta: 0, correct: false }
            ]},
            { id: 's3', kind: 'choice', role: 'Block G(s) Gain', options: [
              { label: 'Block G(s) = × 2', symId: 'sym-block', mult: 2, correct: true },
              { label: 'Block G(s) = × 5', symId: 'sym-block', mult: 5, correct: false },
              { label: 'Block G(s) = × 1', symId: 'sym-block', mult: 1, correct: false }
            ]}
          ],
          evalFn: (vals) => (4 + (vals[0]?.delta ?? 0)) * (vals[1]?.mult ?? 1)
        }
      },
      {
        id: 'enc-1-5',
        title: 'Runaway Boiler Plant',
        enemyName: 'Disturbance Vortex',
        enemyIcon: '🌡️',
        crisis: 'BOSS ALERT! A sudden external Disturbance is slamming the Plant! We need to track CONTROL SIGNAL paths (NOT energy transfer!) from Reference Setpoint through Control Elements, Plant, and Feedback Elements back to a Summing Point.',
        idealDiagrams: ['block-control'],
        okayDiagrams: ['block-general'],
        weakHints: {
          'flow-pfd': 'Careful! PFD shows chemical plant equipment/fluid flow, whereas a Process Control Block Diagram strictly tracks CONTROL SIGNAL paths (not energy)!',
          'flow-basic': 'Basic flowcharts lack Summing Points, Take-off Points, and continuous feedback loops.'
        },
        winReveal: 'Mastery! Process Control Block Diagrams ONLY show control signal paths (Setpoint -> Summing Point -> Control Elements -> Plant -> Feedback), NEVER energy transfer!',
        phase2: {
          type: 'signal-wire',
          prompt: 'Complete the Closed-Loop Feedback! Place the Take-off Point to split C(s) back to Feedback, and set Summing Point polarity to NEGATIVE feedback so Setpoint(10) - Feedback(4) = 6 actuating signal -> × 2 = 12!',
          mathRule: 'Summing Point subtracts negative feedback; Take-off Point sends the same output signal down the feedback branch.',
          targetOutput: 12,
          slots: [
            { id: 's1', kind: 'fixed', text: 'Setpoint R(s)=10\nFeedback=4' },
            { id: 's2', kind: 'choice', role: 'Summing Polarity', options: [
              { label: 'Summing Point (+ / -)', symId: 'sym-summing', val: 6, correct: true },
              { label: 'Summing Point (+ / +)', symId: 'sym-summing', val: 14, correct: false }
            ]},
            { id: 's3', kind: 'fixed', text: 'Control & Plant\nG(s) = × 2' },
            { id: 's4', kind: 'choice', role: 'Branching Element', options: [
              { label: 'Take-off Point (to Feedback H)', symId: 'sym-takeoff', mult: 1, correct: true },
              { label: 'Terminator Pill', symId: 'sym-terminator', mult: 0, correct: false }
            ]}
          ],
          evalFn: (vals) => (vals[0]?.val ?? 0) * 2 * (vals[1]?.mult ?? 0)
        }
      }
    ]
  },

  {
    id: 'reg-2',
    name: 'Algorithm Valley',
    subtitle: 'Basic Flowcharts & Essential Symbol Shapes',
    badge: 'Logic Crest',
    color: '#22c55e',
    unlockedByDefault: true,
    encounters: [
      {
        id: 'enc-2-1',
        title: 'The Endless Wiki Edit War',
        enemyName: 'Consensus Loop Slime',
        enemyIcon: '🔁',
        crisis: 'Editors keep tweaking an article with no clear step-by-step path! We need the simplest visual step-by-step algorithm flow: Start -> Edit -> Edited further? (Yes/No) -> Agree? -> Seek Compromise or Reach New Consensus.',
        idealDiagrams: ['flow-basic'],
        okayDiagrams: ['flow-workflow'],
        weakHints: {
          'flow-vsm': 'VSM is for lean manufacturing lead times, way overkill for a simple algorithm!',
          'flow-pfd': 'No chemical distillation towers in an editorial decision loop!'
        },
        winReveal: 'Basic Flowcharts are the simplest, lowest-level visual diagrams for step-by-step algorithm execution!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Plug the right Flowchart Shapes into the live packet flow so the algorithm knows where to START, PROCESS, BRANCH, and confirm YES/NO!',
          packets: ['Start', 'Edit', 'Edited?', 'Yes/No', 'End'],
          nodes: [
            { label: 'Start Flow', symId: 'sym-terminator', socket: true },
            { label: 'Make an Edit (Action)', symId: 'sym-process', socket: true },
            { label: 'Edited Further? (Branch)', symId: 'sym-decision', socket: true },
            { label: 'YES / NO Outcome', symId: 'sym-yesno', socket: true },
            { label: 'New Consensus', symId: 'sym-terminator', socket: false }
          ],
          distractors: ['sym-data', 'sym-document', 'sym-manual-input', 'sym-predefined']
        }
      },
      {
        id: 'enc-2-2',
        title: 'The Blind Terminal',
        enemyName: 'I/O Poltergeist',
        enemyIcon: '⌨️',
        crisis: 'A data-entry script needs to accept typed user keyboard input, print a physical paper receipt for the customer, and show a live confirmation on the projector screen—using Basic Flowchart logic!',
        idealDiagrams: ['flow-basic'],
        okayDiagrams: ['flow-dfd'],
        weakHints: {
          'flow-id': 'Influence Diagrams model Bayesian investment math, not keyboard->printer->screen steps.',
          'block-control': 'No physical Plant disturbance or feedback control loop here.'
        },
        winReveal: 'Different shapes distinguish HUMAN input (sloped Manual Input), PAPER output (wavy Document), and SCREEN output (bullet Display)!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Match each I/O hardware step to its exact Flowchart Symbol!',
          nodes: [
            { label: 'Human Types Key', symId: 'sym-manual-input', socket: true },
            { label: 'Compute Receipt', symId: 'sym-process', socket: false },
            { label: 'Print Paper Receipt', symId: 'sym-document', socket: true },
            { label: 'Show on Monitor', symId: 'sym-display', socket: true }
          ],
          distractors: ['sym-card', 'sym-paper-tape', 'sym-sequential-data', 'sym-decision']
        }
      },
      {
        id: 'enc-2-3',
        title: 'The Vintage Archive Vault',
        enemyName: 'Tape-Tangle Mimic',
        enemyIcon: '📼',
        crisis: 'A legacy banking routine reads ancient punch cards and paper tape, caches numbers in internal RAM, spins sequential magnetic tape, and finally writes to a direct-access disk drive!',
        idealDiagrams: ['flow-basic'],
        okayDiagrams: ['flow-dfd'],
        weakHints: {
          'flow-pfd': 'No chemical processing here—just classic computer storage media symbols!',
          'flow-epc': 'This is a storage-media routine, not an Event-Function AND/OR/XOR business chain.'
        },
        winReveal: 'Flowcharts have distinct storage silhouettes: Tape Reel (Sequential Data), Cylinder (Direct Disk Data), Cross-lined Box (Internal Storage), Clipped Corner (Card), Wavy Ribbon (Paper Tape)!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Identify the exact storage media shapes before the archive corrupts!',
          nodes: [
            { label: 'Punch Card Input', symId: 'sym-card', socket: true },
            { label: 'Magnetic Tape (Sequential)', symId: 'sym-sequential-data', socket: true },
            { label: 'Disk Drive (Direct Access)', symId: 'sym-direct-data', socket: true },
            { label: 'Internal Storage (RAM)', symId: 'sym-internal-storage', socket: true }
          ],
          distractors: ['sym-stored-data', 'sym-paper-tape', 'sym-document', 'sym-data']
        }
      },
      {
        id: 'enc-2-4',
        title: 'The Multithreaded Hydra',
        enemyName: 'Race-Condition Drake',
        enemyIcon: '🐉',
        crisis: 'A program must initialize a switch (Preparation), call an external subroutine (Predefined Process), run a bounded loop (Loop Limit), and synchronize two parallel threads (Parallel Mode)!',
        idealDiagrams: ['flow-basic'],
        okayDiagrams: ['flow-cross'],
        weakHints: {
          'flow-vsm': 'This is algorithmic control flow, not lean manufacturing lead time.',
          'block-ee': 'No analog BF3 sensors or preamps here.'
        },
        winReveal: 'Advanced flow control symbols keep algorithms clean: Hexagon = Preparation, Double-barred Rect = Predefined Process, Beveled Rect = Loop Limit, Twin Bars = Parallel Mode!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Slot the exact control-flow symbols into the live execution track!',
          nodes: [
            { label: 'Initialize Switch (Prep)', symId: 'sym-preparation', socket: true },
            { label: 'Call Subroutine Module', symId: 'sym-predefined', socket: true },
            { label: 'Start Loop Limit', symId: 'sym-loop-limit', socket: true },
            { label: 'Sync Parallel Tracks', symId: 'sym-parallel', socket: true }
          ],
          distractors: ['sym-manual-operation', 'sym-process', 'sym-terminator', 'sym-condition']
        }
      }
    ]
  },

  {
    id: 'reg-3',
    name: 'Enterprise Metropolis',
    subtitle: 'BPMN, Swimlane, Cross-Functional, DFD, EPC & Workflow',
    badge: 'Process Crest',
    color: '#60a5fa',
    unlockedByDefault: true,
    encounters: [
      {
        id: 'enc-3-1',
        title: 'Invoice & 2-Day Timer Crisis',
        enemyName: 'Unbilled Specter',
        enemyIcon: '✉️',
        crisis: 'A Client submits an application; the company checks correctness, sends an Email message, waits on a 2-Day Timer, and emits a Client Invoice or Refusal using standardized business workflow notation!',
        idealDiagrams: ['flow-bpmn'],
        okayDiagrams: ['flow-swimlane'],
        weakHints: {
          'flow-dfd': 'DFD maps data stores & external sources, NOT standardized BPMN message envelopes and 2-day timers!',
          'flow-pfd': 'Invoices are business processes, not oil refinery distillation!'
        },
        winReveal: 'BPMN (Business Process Modeling Diagram) is the standardized business notation featuring start/end events, gateways, message envelopes, and timers!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'The standardized workflow runs across pages and needs manual inspection + notes. Patch the 3 missing shapes!',
          nodes: [
            { label: 'Manual Clerk Check', symId: 'sym-manual-operation', socket: true },
            { label: 'Add Callout Note', symId: 'sym-annotation', socket: true },
            { label: 'Jump to Page 2 (Outgoing)', symId: 'sym-offpage-out', socket: true }
          ],
          distractors: ['sym-manual-input', 'sym-offpage-in', 'sym-onpage', 'sym-paper-tape']
        }
      },
      {
        id: 'enc-3-2',
        title: 'Contracts & Legal Gridlock',
        enemyName: 'Bottleneck Kraken',
        enemyIcon: '⏳',
        crisis: 'Sales, Contracts, Legal, and Fulfillment are all working on Purchase Orders simultaneously and in turns—nobody knows WHO is causing the delays, defects, and narrow bottlenecks!',
        idealDiagrams: ['flow-swimlane'],
        okayDiagrams: ['flow-cross', 'flow-bpmn'],
        weakHints: {
          'flow-basic': 'A Basic Flowchart shows steps, but mixes everyone together so you cannot spot which department is the bottleneck!',
          'flow-id': 'Influence Diagrams do Bayesian decision math, not departmental delay tracking.'
        },
        winReveal: 'Swimlane Flowcharts allot business steps across workers & departments to pinpoint delays, defects, and narrow bottlenecks!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'The Swimlane board has an unowned orphan step hiding a bottleneck! Click the glitched node to assign it and fix cross-page links.',
          schematicTitle: 'Approvals Swimlane Flowchart',
          nodes: [
            { id: 'c1', label: 'Customer\nSubmits PO', x: 6, y: 18, w: 20, h: 20, ok: true },
            { id: 's1', label: 'Sales Logs\nPO Order', x: 30, y: 18, w: 20, h: 20, ok: true },
            { id: 'l1', label: 'UNOWNED STEP\n(Mystery Delay!)', x: 54, y: 54, w: 22, h: 24, ok: false, glitch: 'Steps outside department lanes hide who caused the delay!' },
            { id: 'f1', label: 'Fulfillment\nShips Order', x: 78, y: 18, w: 18, h: 20, ok: true }
          ],
          edges: [['c1','s1'],['s1','l1'],['l1','f1']],
          targetNodeId: 'l1',
          choices: [
            { label: 'Assign to Legal Lane: "Attorney Reviews Terms"', correct: true, feedback: 'Bottleneck exposed! Now Legal\'s turnaround delay is clearly visible in its own lane.' },
            { label: 'Delete all lane borders', correct: false, feedback: 'Removing lanes hides departmental accountability and delays!' },
            { label: 'Convert into a Summing Point', correct: false, feedback: 'Legal approval is not an algebraic signal sum.' }
          ]
        }
      },
      {
        id: 'enc-3-3',
        title: 'Interrupt Storm across Silicon',
        enemyName: 'IRQ Collision',
        enemyIcon: '⚡',
        crisis: 'An Interrupt Request (IRQ) hits across three participants: Hardware, Processor, and Software! We need a lower-level Deployment / participant interaction chart showing exact vertical swimlanes of execution.',
        idealDiagrams: ['flow-cross'],
        okayDiagrams: ['flow-swimlane'],
        weakHints: {
          'block-ee': 'That maps analog sensor signal stages, not software/hardware participant execution lanes.',
          'flow-pfd': 'No chemical towers here!'
        },
        winReveal: 'Cross-Functional Flowcharts (also called Deployment Flowcharts!) display lower-level execution algorithms and interactions across horizontal or vertical swimlanes!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'The IRQ Cross-Functional flow spans multiple page references and control transfers. Slot the missing link symbols!',
          nodes: [
            { label: 'Same-Page Jump', symId: 'sym-onpage', socket: true },
            { label: 'Return from Page 2 (Incoming)', symId: 'sym-offpage-in', socket: true },
            { label: 'Transfer Control Point', symId: 'sym-control-transfer', socket: true }
          ],
          distractors: ['sym-offpage-out', 'sym-offpage-arrow', 'sym-loop-limit', 'sym-condition']
        }
      },
      {
        id: 'enc-3-4',
        title: 'Accounts Receivable Blackout',
        enemyName: 'Data-Leak Hydra',
        enemyIcon: '🗄️',
        crisis: 'Customer orders, Credit Checks, Customer Information Files, Warehouse Shipping Details, and Invoice Verification are crossing wires! We need a hierarchical structural model of how DATA flows between external sources, processes, and files.',
        idealDiagrams: ['flow-dfd'],
        okayDiagrams: ['flow-workflow'],
        weakHints: {
          'flow-bpmn': 'BPMN models business tasks & timers, whereas this problem is pure structural information/data-store flow!',
          'block-control': 'Control loops track physical plant signals, not Account Receivable files and external entities.'
        },
        winReveal: 'Data Flow Diagrams (DFD) are hierarchical models for structural analysis of information systems—tracking external sources, processes, and data stores!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'One DFD node is missing its data store link, causing Account Receivable records to vanish into thin air! Click the broken node.',
          schematicTitle: 'Data Flow Diagram: Account Receivable',
          nodes: [
            { id: 'cust', label: 'Customer\n[External]', x: 6, y: 34, w: 18, h: 22, ok: true },
            { id: 'proc', label: 'Process\nOrder', x: 38, y: 16, w: 20, h: 22, ok: true },
            { id: 'file', label: 'VOID\n[Lost Invoices]', x: 38, y: 64, w: 24, h: 22, ok: false, glitch: 'Invoice Verification has no Data Store file to write to!' },
            { id: 'wh', label: 'Warehouse\n[External]', x: 74, y: 34, w: 20, h: 22, ok: true }
          ],
          edges: [['cust','proc'],['proc','wh'],['cust','file'],['proc','file']],
          targetNodeId: 'file',
          choices: [
            { label: 'Attach Data Store: "Account Receivable File"', correct: true, feedback: 'DFD balanced! External entities feed processes which read/write Data Stores.' },
            { label: 'Add a 2-Day BPMN Timer', correct: false, feedback: 'DFDs focus on data flows & stores, not BPMN timer events.' },
            { label: 'Add a BF3 Neutron Sensor', correct: false, feedback: 'Wrong domain entirely!' }
          ]
        }
      },
      {
        id: 'enc-3-5',
        title: 'The Orphan Function',
        enemyName: 'Gatekeeper XOR',
        enemyIcon: '🔀',
        crisis: 'A sales order process uses alternating Events and Functions plus AND / OR / XOR logical branching gates, linking automation systems and departments—but the chain refuses to compile!',
        idealDiagrams: ['flow-epc'],
        okayDiagrams: ['flow-bpmn'],
        weakHints: {
          'flow-dfd': 'DFDs do not use Events, Functions, and AND/OR/XOR branching operators!',
          'flow-pfd': 'No chemical processing equipment here.'
        },
        winReveal: 'EPC (Event-driven Process Chain) models business processes with Events & Functions, AND/OR/XOR logic gates, and MUST start and end with an Event!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'EPC Compilation Error! Spot and fix the structural rule violation in this Event-driven Process Chain.',
          schematicTitle: 'EPC Order Chain',
          nodes: [
            { id: 'e1', label: 'FUNCTION:\nSign Agreement', x: 6, y: 36, w: 20, h: 24, ok: false, glitch: 'EPC started with a Function instead of an Event!' },
            { id: 'f1', label: 'FUNCTION:\nAnalyze Order', x: 31, y: 36, w: 20, h: 24, ok: true },
            { id: 'g1', label: 'XOR\nGate', x: 56, y: 39, w: 12, h: 18, ok: true },
            { id: 'e2', label: 'EVENT:\nOrder Completed', x: 74, y: 36, w: 22, h: 24, ok: true }
          ],
          edges: [['e1','f1'],['f1','g1'],['g1','e2']],
          targetNodeId: 'e1',
          choices: [
            { label: 'Replace with EVENT: "Client Order Made"', correct: true, feedback: 'Rule satisfied! An EPC diagram MUST start and end with an Event, alternating with Functions.' },
            { label: 'Replace ending Event with a Function', correct: false, feedback: 'No! EPCs must BOTH start AND end with an Event.' },
            { label: 'Remove the XOR logical gate', correct: false, feedback: 'EPCs explicitly use AND, OR, XOR for branching!' }
          ]
        }
      },
      {
        id: 'enc-3-6',
        title: 'Forecast Pipeline Scatter',
        enemyName: 'Storm-Data Wyrm',
        enemyIcon: '🌦️',
        crisis: 'From geophysical observations (Stage 1-2) -> data collection (3) -> assimilation (4) -> numerical weather models (5) -> statistical post-processing (6-8) -> meteorologist interpretation (9) -> final user forecast (10): trace every processing stage & object clearly!',
        idealDiagrams: ['flow-workflow'],
        okayDiagrams: ['flow-dfd'],
        weakHints: {
          'flow-pfd': 'Weather data stages are information processing, not chemical oil refining!',
          'flow-vsm': 'VSM is for lean manufacturing lead time, not tracing numbered information-processing stages.'
        },
        winReveal: 'Workflow Diagrams graphically describe information flows and relationships between processing stages & objects from initial to final stage!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Complete the end-to-end Workflow stage links using these remaining Flowchart symbols!',
          nodes: [
            { label: 'Cross-Page Forecast Link', symId: 'sym-offpage-arrow', socket: true },
            { label: 'Multi-Path Forecast Condition', symId: 'sym-condition', socket: true },
            { label: 'Stored Archive Data', symId: 'sym-stored-data', socket: true }
          ],
          distractors: ['sym-paper-tape', 'sym-card', 'sym-loop-limit', 'sym-summing']
        }
      }
    ]
  },

  {
    id: 'reg-4',
    name: 'Industrial & Real-Time Frontier',
    subtitle: 'PFD, VSM, SDL, IDEF & Influence Diagrams',
    badge: 'Forge Crest',
    color: '#fb923c',
    unlockedByDefault: true,
    encounters: [
      {
        id: 'enc-4-1',
        title: 'Crude Distillation Surge',
        enemyName: 'Refinery Leviathan',
        enemyIcon: '🏭',
        crisis: 'Crude oil enters the Desalter, Fired Heater, Crude Oil Distillation Tower, Sidecut Strippers, and Air-Cooled Condenser! Engineers need a high-level plant map of major equipment—ignoring insignificant valve details.',
        idealDiagrams: ['flow-pfd'],
        okayDiagrams: ['block-control'],
        weakHints: {
          'flow-dfd': 'DFD is for software/info systems (Account Receivable), NOT chemical plant distillation towers!',
          'flow-bpmn': 'Distillation columns and pumps do not use corporate invoice envelopes!'
        },
        winReveal: 'Process Flow Diagrams (PFD) illustrate high-level chemical & process engineering plants, focusing only on major equipment (towers, pumps, heat exchangers)!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'Someone accidentally pasted a software shape inside the Chemical PFD! Click the out-of-place unit to swap in major plant equipment.',
          schematicTitle: 'Crude Oil Process Flow Diagram (PFD)',
          nodes: [
            { id: 'p1', label: 'Desalter &\nPump', x: 6, y: 36, w: 18, h: 24, ok: true },
            { id: 'p2', label: 'Fired\nHeater', x: 30, y: 36, w: 18, h: 24, ok: true },
            { id: 'p3', label: 'SQL Database\n& Payroll Clerk', x: 54, y: 20, w: 20, h: 52, ok: false, glitch: 'Software/HR node inside a chemical refinery PFD!' },
            { id: 'p4', label: 'Jet Fuel &\nNaphtha Out', x: 80, y: 36, w: 16, h: 24, ok: true }
          ],
          edges: [['p1','p2'],['p2','p3'],['p3','p4']],
          targetNodeId: 'p3',
          choices: [
            { label: 'Crude Oil Distillation Tower & Condenser', correct: true, feedback: 'Refinery online! PFD displays major chemical plant units without tiny instrument noise.' },
            { label: 'Tiny 2mm Bolt & Wire Spec', correct: false, feedback: 'PFD explicitly avoids insignificant details!' },
            { label: 'Bayesian Utility Hexagon', correct: false, feedback: 'That belongs to an Influence Diagram.' }
          ]
        }
      },
      {
        id: 'enc-4-2',
        title: '4.5-Day Factory Lead Time',
        enemyName: 'Waste-Hoarder Golem',
        enemyIcon: '🚚',
        crisis: 'Metalservice ships coils -> Stamping -> Weld+Assy -> Shipping -> Customer. Processing takes only 166 seconds, yet System Lead Time is 4.5 DAYS! We need a Lean Manufacturing map of material + info flow to slash lead time.',
        idealDiagrams: ['flow-vsm'],
        okayDiagrams: ['flow-swimlane'],
        weakHints: {
          'flow-pfd': 'PFD models chemical plant equipment, NOT lean manufacturing material/info flow and lead time!',
          'flow-sdl': 'SDL is for real-time telecom state machines, not factory Takt/Changeover/Lead Time.'
        },
        winReveal: 'Value Stream Mapping (VSM) drives lean manufacturing by mapping material & information flow at system level—with LEAD TIME as its key indicator!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'The VSM timeline ladder at the bottom is broken, hiding why Lead Time is 4.5 days vs 166s Processing Time! Click the glitched metric block.',
          schematicTitle: 'Lean Value Stream Map (VSM)',
          nodes: [
            { id: 'v1', label: 'Production\nControl', x: 38, y: 8, w: 24, h: 20, ok: true },
            { id: 'v2', label: 'Stamping\n(C/O < 10m)', x: 10, y: 40, w: 22, h: 24, ok: true },
            { id: 'v3', label: 'Weld + Assy\n(165 sec)', x: 40, y: 40, w: 22, h: 24, ok: true },
            { id: 'v4', label: 'BROKEN KPI:\nIgnore Waiting Time', x: 68, y: 66, w: 28, h: 24, ok: false, glitch: 'Lean VSM cannot optimize waste without its key Lead Time indicator!' }
          ],
          edges: [['v1','v2'],['v2','v3'],['v3','v4'],['v1','v4']],
          targetNodeId: 'v4',
          choices: [
            { label: 'Track Key Indicator: System Lead Time (4.5 days)', correct: true, feedback: 'Waste exposed! Comparing System Lead Time (4.5 days) vs Processing Time (166s) is the heart of VSM.' },
            { label: 'Replace with Chemical Distillation Column', correct: false, feedback: 'Wrong diagram domain (PFD).' },
            { label: 'Hide Customer & Supplier Trucks', correct: false, feedback: 'VSM requires end-to-end material & information flow to the consumer!' }
          ]
        }
      },
      {
        id: 'enc-4-3',
        title: 'Handshake Timer Timeout',
        enemyName: 'State-Machine Glitch',
        enemyIcon: '📡',
        crisis: 'A real-time telecom protocol cycles through `connecting`, `conReq`, `SET(5, conReqTimer)`, `myVariable < 10`, and `connected`! We need an object-oriented state-machine diagram for real-time communication/automotive/medical systems.',
        idealDiagrams: ['flow-sdl'],
        okayDiagrams: ['flow-basic'],
        weakHints: {
          'flow-vsm': 'VSM is for factory lead time, not real-time telecom timers & state machines!',
          'flow-id': 'Influence Diagrams model Bayesian decisions, not `conReqTimer` state machines.'
        },
        winReveal: 'SDL (Specification and Description Language) visualizes object-oriented behavior, data, and state machines for real-time telecom, automotive, aviation & medical systems!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'The real-time state machine loops infinitely because the timer expiration transition is corrupted! Click the broken state node.',
          schematicTitle: 'SDL Real-Time State Machine',
          nodes: [
            { id: 's1', label: 'State:\nconnecting', x: 10, y: 12, w: 22, h: 20, ok: true },
            { id: 's2', label: 'Signal:\nconReqTimer', x: 10, y: 44, w: 22, h: 20, ok: true },
            { id: 's3', label: 'Check:\nmyVar < 10', x: 44, y: 44, w: 22, h: 22, ok: true },
            { id: 's4', label: 'STUCK STATE:\nNo conConf Exit', x: 74, y: 18, w: 22, h: 24, ok: false, glitch: 'Real-time state machine never reaches connected state!' }
          ],
          edges: [['s1','s2'],['s2','s3'],['s1','s4']],
          targetNodeId: 's4',
          choices: [
            { label: 'Input Signal "conConf" -> State "connected"', correct: true, feedback: 'Handshake complete! Real-time SDL state machines transition cleanly on signal events and timers.' },
            { label: 'Add a Punch Card Reader', correct: false, feedback: 'Punch cards are not real-time telecom signals!' },
            { label: 'Add a Swimlane for HR', correct: false, feedback: 'Wrong diagram type!' }
          ]
        }
      },
      {
        id: 'enc-4-4',
        title: 'Industry Computerization Maze',
        enemyName: 'SADT Monolith',
        enemyIcon: '🏗️',
        crisis: 'A massive enterprise computerization project must model complex functional activities, purchase request authorizations, account managers, and rules based on SADT (Structured Analysis and Design Technique).',
        idealDiagrams: ['flow-idef'],
        okayDiagrams: ['flow-epc'],
        weakHints: {
          'flow-basic': 'A Basic Flowchart is too simple for SADT-based complex enterprise functional modeling.',
          'flow-pfd': 'PFD models chemical fluids, not SADT functional organization models.'
        },
        winReveal: 'IDEF (Integrated DEFinition) is the SADT-based functional modeling method born from industry computerization to model complex decisions, actions & activities!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'The authorization chain in this IDEF model is missing its SADT control link! Click the broken node.',
          schematicTitle: 'IDEF Functional Model (SADT)',
          nodes: [
            { id: 'i1', label: 'Requestor\nSubmits PR', x: 6, y: 36, w: 20, h: 22, ok: true },
            { id: 'i2', label: 'UOB: Obtain\nAcct Mgr Approval', x: 34, y: 18, w: 24, h: 24, ok: true },
            { id: 'i3', label: 'MISSING:\nNo Auth Rule', x: 34, y: 58, w: 24, h: 24, ok: false, glitch: 'Complex system decision lacks authorization signature constraint!' },
            { id: 'i4', label: 'PO Issued', x: 72, y: 36, w: 20, h: 22, ok: true }
          ],
          edges: [['i1','i2'],['i1','i3'],['i2','i4'],['i3','i4']],
          targetNodeId: 'i3',
          choices: [
            { label: 'Add UOB: "Request Authorization Signature"', correct: true, feedback: 'SADT model verified! All complex organizational decisions, actions & activities are accounted for.' },
            { label: 'Replace with a 7-Segment LED Display', correct: false, feedback: 'That belongs to an electronic hardware block diagram!' },
            { label: 'Swap to Paper Tape input', correct: false, feedback: 'Does not model organizational authorization.' }
          ]
        }
      },
      {
        id: 'enc-4-5',
        title: 'The Venture Gamble',
        enemyName: 'Bayesian Oracle',
        enemyIcon: '🎲',
        crisis: 'Should we invest? An Investment Decision interacts with uncertain Success of the Venture and an Expert Forecast to determine Financial Gain. A decision tree would explode into branches—we need its compact mathematical Bayesian alternative!',
        idealDiagrams: ['flow-id'],
        okayDiagrams: ['block-general'],
        weakHints: {
          'flow-basic': 'Decision trees & basic flowcharts get messy for probabilistic Bayesian influence!',
          'flow-vsm': 'VSM tracks factory lead time, not probabilistic investment utility.'
        },
        winReveal: 'Influence Diagrams (ID) are hierarchical graphical & mathematical decision models—generalizing Bayesian networks as a clean alternative to decision trees!',
        phase2: {
          type: 'anatomy-fix',
          prompt: 'One shape in this Influence Diagram is wrong—making Financial Gain look like an uncertain chance oval instead of a utility value node! Click the broken node.',
          schematicTitle: 'Influence Diagram (Bayesian Decision)',
          nodes: [
            { id: 'd1', label: 'RECTANGLE:\nInvestment Decision', x: 8, y: 14, w: 28, h: 24, ok: true },
            { id: 'c1', label: 'OVAL:\nSuccess of Venture', x: 60, y: 14, w: 30, h: 24, ok: true },
            { id: 'v1', label: 'GLITCHED:\nFinancial Gain', x: 8, y: 58, w: 28, h: 24, ok: false, glitch: 'Utility / Financial Gain must be clearly connected from Decision & Chance!' },
            { id: 'c2', label: 'OVAL:\nExpert Forecast', x: 60, y: 58, w: 30, h: 24, ok: true }
          ],
          edges: [['d1','v1'],['c1','v1'],['c1','c2']],
          targetNodeId: 'v1',
          choices: [
            { label: 'Hexagon Value Node: "Financial Gain"', correct: true, feedback: 'Bayesian network locked! Decisions (Rect) + Chance (Oval) converge on Value/Utility (Hexagon).' },
            { label: 'Wavy Document Output', correct: false, feedback: 'Wavy Document is a flowchart printout symbol, not an Influence Diagram utility node.' },
            { label: 'Distillation Column', correct: false, feedback: 'Wrong domain (PFD)!' }
          ]
        }
      }
    ]
  },

  {
    id: 'reg-5',
    name: "The Architect's Spire",
    subtitle: 'Grandmaster Gauntlet — Rapid Diagnosis & Full Symbol Mastery',
    badge: 'Grand Architect Crest',
    color: '#fbbf24',
    unlockedByDefault: true,
    encounters: [
      {
        id: 'enc-5-1',
        title: 'Trial of the Four Tips',
        enemyName: 'Chaos Architect',
        enemyIcon: '👑',
        crisis: 'FINAL GAUNTLET: A chaotic hybrid factory-and-cloud facility needs a clear high-level Block Diagram of its Control Loop first (remember: control signals ONLY, not energy!), plus exact symbol verification!',
        idealDiagrams: ['block-control'],
        okayDiagrams: ['block-general'],
        weakHints: {
          'flow-pfd': 'Wait—they asked specifically for the CONTROL SIGNAL feedback loop, NOT fluid/energy plant pipes!',
          'flow-swimlane': 'No department handoffs here—pure closed-loop control.'
        },
        winReveal: 'Remember Dr. Jimenez\'s 4 Tips: (1) Identify system, (2) Create & label, (3) Indicate input & output, (4) Verify accuracy with stakeholders!',
        phase2: {
          type: 'signal-wire',
          prompt: 'Master Signal Challenge: Setpoint R(s)=20 minus Feedback(5) -> Block G(s) = × 3 -> Take-off Point. Hit Output C(s)=45!',
          mathRule: 'Remember: Output Y(s) = G(s)X(s), Summing Point computes algebraic sum, Take-off splits without altering signal.',
          targetOutput: 45,
          slots: [
            { id: 's1', kind: 'fixed', text: 'R(s)=20, Fb=5' },
            { id: 's2', kind: 'choice', role: 'Summing Polarity', options: [
              { label: 'Summing Point (+ / -)', symId: 'sym-summing', val: 15, correct: true },
              { label: 'Summing Point (+ / +)', symId: 'sym-summing', val: 25, correct: false }
            ]},
            { id: 's3', kind: 'choice', role: 'Block G(s)', options: [
              { label: 'Block G(s) = × 3', symId: 'sym-block', mult: 3, correct: true },
              { label: 'Block G(s) = × 2', symId: 'sym-block', mult: 2, correct: false }
            ]},
            { id: 's4', kind: 'choice', role: 'Output Split', options: [
              { label: 'Take-off Point', symId: 'sym-takeoff', mult: 1, correct: true },
              { label: 'Manual Operation', symId: 'sym-manual-operation', mult: 0, correct: false }
            ]}
          ],
          evalFn: (vals) => (vals[0]?.val ?? 0) * (vals[1]?.mult ?? 0) * (vals[2]?.mult ?? 0)
        }
      },
      {
        id: 'enc-5-2',
        title: 'The Shape-Shifter Trial',
        enemyName: 'Mimic Glyph',
        enemyIcon: '🔮',
        crisis: 'The Spire tests whether you recognize Flowchart symbols purely by their visual silhouette and function! Pick a Basic Flowchart to deploy, then restore the 4 shape sockets!',
        idealDiagrams: ['flow-basic'],
        okayDiagrams: ['flow-workflow'],
        weakHints: {
          'block-ee': 'This trial tests Flowchart algorithm shapes, not analog EE blocks.',
          'flow-id': 'Not a Bayesian decision graph.'
        },
        winReveal: 'Silhouette Mastery! Your brain now maps shapes directly to functions just like Pokémon type icons!',
        phase2: {
          type: 'symbol-socket',
          prompt: 'Silhouette Check: Plug the right shape for each job!',
          nodes: [
            { label: 'General Input/Output Data', symId: 'sym-data', socket: true },
            { label: 'General Stored Data', symId: 'sym-stored-data', socket: true },
            { label: 'Paper Tape Archive', symId: 'sym-paper-tape', socket: true },
            { label: 'Dynamic Right-Angle Route', symId: 'sym-connector', socket: true }
          ],
          distractors: ['sym-direct-data', 'sym-document', 'sym-display', 'sym-manual-input']
        }
      }
    ]
  }
];

// ============================================================================
// POKÉMON-STYLE STARTER PROGRESSION (Start with 1 Diagram, Capture the Rest!)
// ============================================================================
const STARTER_DIAGRAM_ID = 'block-general';

const ENCOUNTER_UNLOCKS = {
  'enc-1-1': ['block-computer'],
  'enc-1-3': ['block-ee'],
  'enc-1-4': ['block-control'],
  'enc-1-5': ['flow-basic'],
  'enc-2-4': ['flow-bpmn', 'flow-swimlane'],
  'enc-3-1': ['flow-cross'],
  'enc-3-2': ['flow-dfd'],
  'enc-3-3': ['flow-epc'],
  'enc-3-4': ['flow-workflow'],
  'enc-3-6': ['flow-pfd', 'flow-vsm'],
  'enc-4-1': ['flow-sdl'],
  'enc-4-2': ['flow-idef'],
  'enc-4-3': ['flow-id']
};
