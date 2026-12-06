// ============================================================================
// GLYPHCASTER: RUNES OF FLOW — All 30 Diagram & Flowchart Component Spells
// ============================================================================

const SPELLS = [
  // ---------------- CHAPTER 1: FOUNDATION RUNES ----------------
  {
    id: 'terminator',
    name: 'Terminator',
    element: 'Foundation',
    color: '#22c55e',
    cue: 'Wide oval / pill capsule',
    meaning: 'Marks the beginning (Start) or end (End) of a program flow.',
    svg: `<svg viewBox="0 0 64 44"><rect x="7" y="10" width="50" height="24" rx="12" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      const x = s * 0.08, y = s * 0.29, w = s * 0.84, h = s * 0.42, r = h / 2;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(x + r, y + h);
      ctx.arc(x + r, y + r, r, Math.PI / 2, -Math.PI / 2);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'process',
    name: 'Process',
    element: 'Foundation',
    color: '#38bdf8',
    cue: 'Plain sharp rectangle',
    meaning: 'Indicates any processing function or action step to be carried out.',
    svg: `<svg viewBox="0 0 64 44"><rect x="8" y="9" width="48" height="26" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.strokeRect(s * 0.12, s * 0.22, s * 0.76, s * 0.56);
    }
  },
  {
    id: 'decision',
    name: 'Decision',
    element: 'Foundation',
    color: '#f59e0b',
    cue: 'Diamond (4 angled corners)',
    meaning: 'Indicates a decision point branching between two or more paths.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="32,5 58,22 32,39 6,22" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.5, s * 0.2);
      ctx.lineTo(s * 0.9, s * 0.5);
      ctx.lineTo(s * 0.5, s * 0.8);
      ctx.lineTo(s * 0.1, s * 0.5);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'data',
    name: 'Data (I/O)',
    element: 'Foundation',
    color: '#06b6d4',
    cue: 'Slanted parallelogram',
    meaning: 'Represents any type of data input or output in a flowchart.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="17,9 56,9 47,35 8,35" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.26, s * 0.22);
      ctx.lineTo(s * 0.88, s * 0.22);
      ctx.lineTo(s * 0.74, s * 0.78);
      ctx.lineTo(s * 0.12, s * 0.78);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'yesno',
    name: 'YES / NO',
    element: 'Foundation',
    color: '#a3e635',
    cue: 'Two side-by-side small circles (O O)',
    meaning: 'Indicates positive (YES) or negative (NO) decision outcome.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="20" cy="22" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="44" cy="22" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/><text x="20" y="25" text-anchor="middle" fill="currentColor" font-size="7" font-weight="700">YES</text><text x="44" y="25" text-anchor="middle" fill="currentColor" font-size="7" font-weight="700">NO</text></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.arc(s * 0.26, s * 0.5, s * 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s * 0.74, s * 0.5, s * 0.16, 0, Math.PI * 2);
      ctx.stroke();
    }
  },
  {
    id: 'connector',
    name: 'Dynamic Connector',
    element: 'Foundation',
    color: '#4ade80',
    cue: 'Right-angled step line with arrow tip (┐→)',
    meaning: 'Shows flow direction and routes between shapes using a right-angled line.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 12 H34 V32 H52" fill="none" stroke="currentColor" stroke-width="2.6"/><polygon points="56,32 47,26 47,38" fill="currentColor"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.14, s * 0.25);
      ctx.lineTo(s * 0.5, s * 0.25);
      ctx.lineTo(s * 0.5, s * 0.72);
      ctx.lineTo(s * 0.86, s * 0.72);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.73, s * 0.6);
      ctx.lineTo(s * 0.88, s * 0.72);
      ctx.lineTo(s * 0.73, s * 0.84);
      ctx.stroke();
    }
  },

  // ---------------- CHAPTER 2: CONTROL & SUBROUTINE SIGILS ----------------
  {
    id: 'predefined',
    name: 'Predefined Process',
    element: 'Control',
    color: '#818cf8',
    cue: 'Rectangle with 2 inner vertical bars',
    meaning: 'Named process, subroutine, module, or procedure call defined elsewhere.',
    svg: `<svg viewBox="0 0 64 44"><rect x="8" y="9" width="48" height="26" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M17 9 V35 M47 9 V35" stroke="currentColor" stroke-width="2.3"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.strokeRect(s * 0.12, s * 0.22, s * 0.76, s * 0.56);
      ctx.beginPath();
      ctx.moveTo(s * 0.27, s * 0.22); ctx.lineTo(s * 0.27, s * 0.78);
      ctx.moveTo(s * 0.73, s * 0.22); ctx.lineTo(s * 0.73, s * 0.78);
      ctx.stroke();
    }
  },
  {
    id: 'preparation',
    name: 'Preparation',
    element: 'Control',
    color: '#c084fc',
    cue: 'Horizontal hexagon (6 sides)',
    meaning: 'Modification to a process, such as setting a switch or initializing a routine.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="18,9 46,9 57,22 46,35 18,35 7,22" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.26, s * 0.2);
      ctx.lineTo(s * 0.74, s * 0.2);
      ctx.lineTo(s * 0.9, s * 0.5);
      ctx.lineTo(s * 0.74, s * 0.8);
      ctx.lineTo(s * 0.26, s * 0.8);
      ctx.lineTo(s * 0.1, s * 0.5);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'loop-limit',
    name: 'Loop Limit',
    element: 'Control',
    color: '#a855f7',
    cue: 'Flat-bottom box with both top corners clipped',
    meaning: 'Indicates the start of a loop (flip vertically to indicate the end of a loop).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="18,9 46,9 55,19 55,35 9,35 9,19" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.28, s * 0.2);
      ctx.lineTo(s * 0.72, s * 0.2);
      ctx.lineTo(s * 0.88, s * 0.42);
      ctx.lineTo(s * 0.88, s * 0.78);
      ctx.lineTo(s * 0.12, s * 0.78);
      ctx.lineTo(s * 0.12, s * 0.42);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'parallel',
    name: 'Parallel Mode',
    element: 'Control',
    color: '#ec4899',
    cue: 'Two horizontal bars with 2 top & 1 bottom stem',
    meaning: 'Indicates synchronization of two or more parallel operations.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 18 H56 M8 26 H56 M20 6 V18 M44 6 V18 M32 26 V38" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.12, s * 0.41); ctx.lineTo(s * 0.88, s * 0.41);
      ctx.moveTo(s * 0.12, s * 0.59); ctx.lineTo(s * 0.88, s * 0.59);
      ctx.moveTo(s * 0.32, s * 0.14); ctx.lineTo(s * 0.32, s * 0.41);
      ctx.moveTo(s * 0.68, s * 0.14); ctx.lineTo(s * 0.68, s * 0.41);
      ctx.moveTo(s * 0.5, s * 0.59); ctx.lineTo(s * 0.5, s * 0.86);
      ctx.stroke();
    }
  },
  {
    id: 'control-transfer',
    name: 'Control Transfer',
    element: 'Control',
    color: '#f472b6',
    cue: 'Horizontal line passing through a right-pointing triangle',
    meaning: 'Location in the diagram where control is transferred.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 22 H24 M44 22 H56" stroke="currentColor" stroke-width="2.4"/><polygon points="24,10 44,22 24,34" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.1, s * 0.5); ctx.lineTo(s * 0.36, s * 0.5);
      ctx.moveTo(s * 0.68, s * 0.5); ctx.lineTo(s * 0.9, s * 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.36, s * 0.22);
      ctx.lineTo(s * 0.68, s * 0.5);
      ctx.lineTo(s * 0.36, s * 0.78);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'condition',
    name: 'Condition',
    element: 'Control',
    color: '#fb7185',
    cue: 'Upward triangle with 3 vertical legs beneath',
    meaning: 'Condition indicator splitting across sub-branches.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="32,6 54,26 10,26" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 26 V39 M32 26 V39 M46 26 V39" stroke="currentColor" stroke-width="2.3"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.5, s * 0.14);
      ctx.lineTo(s * 0.86, s * 0.58);
      ctx.lineTo(s * 0.14, s * 0.58);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.28, s * 0.58); ctx.lineTo(s * 0.28, s * 0.88);
      ctx.moveTo(s * 0.5, s * 0.58); ctx.lineTo(s * 0.5, s * 0.88);
      ctx.moveTo(s * 0.72, s * 0.58); ctx.lineTo(s * 0.72, s * 0.88);
      ctx.stroke();
    }
  },

  // ---------------- CHAPTER 3: HUMAN & OUTPUT GLYPHS ----------------
  {
    id: 'manual-input',
    name: 'Manual Input',
    element: 'Human/IO',
    color: '#fb923c',
    cue: 'Sloped top rising left-to-right (keyboard profile)',
    meaning: 'Operation or input performed manually by a person (e.g., typing).',
    svg: `<svg viewBox="0 0 64 44"><polygon points="10,20 54,9 54,35 10,35" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.14, s * 0.44);
      ctx.lineTo(s * 0.86, s * 0.2);
      ctx.lineTo(s * 0.86, s * 0.8);
      ctx.lineTo(s * 0.14, s * 0.8);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'manual-operation',
    name: 'Manual Operation',
    element: 'Human/IO',
    color: '#f97316',
    cue: 'Inverted trapezoid (wide top, narrow bottom)',
    meaning: 'Any operation performed manually by a person.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="8,9 56,9 46,35 18,35" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.1, s * 0.22);
      ctx.lineTo(s * 0.9, s * 0.22);
      ctx.lineTo(s * 0.72, s * 0.78);
      ctx.lineTo(s * 0.28, s * 0.78);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'document',
    name: 'Document',
    element: 'Human/IO',
    color: '#fde047',
    cue: 'Rectangle with a wavy torn-paper bottom',
    meaning: 'Data that can be read by people, such as printed output.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 9 H54 V31 Q43 24 32 32 T10 32 Z" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.14, s * 0.2);
      ctx.lineTo(s * 0.86, s * 0.2);
      ctx.lineTo(s * 0.86, s * 0.7);
      ctx.quadraticCurveTo(s * 0.68, s * 0.56, s * 0.5, s * 0.72);
      ctx.quadraticCurveTo(s * 0.32, s * 0.88, s * 0.14, s * 0.72);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'display',
    name: 'Display',
    element: 'Human/IO',
    color: '#38bdf8',
    cue: 'Bullet/CRT shape: pointed nose left, curved right',
    meaning: 'Data displayed for people to read on a monitor or projector screen.',
    svg: `<svg viewBox="0 0 64 44"><path d="M22 10 H48 C56 10 56 34 48 34 H22 L8 22 Z" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.32, s * 0.22);
      ctx.lineTo(s * 0.78, s * 0.22);
      ctx.quadraticCurveTo(s * 0.92, s * 0.5, s * 0.78, s * 0.78);
      ctx.lineTo(s * 0.32, s * 0.78);
      ctx.lineTo(s * 0.1, s * 0.5);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'annotation',
    name: 'Annotation',
    element: 'Human/IO',
    color: '#94a3b8',
    cue: 'Diagonal line up-right to an open square bracket [',
    meaning: 'Callout bracket for notes and explanations.',
    svg: `<svg viewBox="0 0 64 44"><path d="M12 36 L32 19 M44 9 H32 V31 H44" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.15, s * 0.82);
      ctx.lineTo(s * 0.5, s * 0.45);
      ctx.moveTo(s * 0.75, s * 0.18);
      ctx.lineTo(s * 0.5, s * 0.18);
      ctx.lineTo(s * 0.5, s * 0.72);
      ctx.lineTo(s * 0.75, s * 0.72);
      ctx.stroke();
    }
  },

  // ---------------- CHAPTER 4: MEMORY & ARCHIVE RELICS ----------------
  {
    id: 'internal-storage',
    name: 'Internal Storage',
    element: 'Storage',
    color: '#2dd4bf',
    cue: 'Square box with 1 left vertical & 1 top horizontal inner line',
    meaning: 'Indicates an internal storage device (RAM / internal memory).',
    svg: `<svg viewBox="0 0 64 44"><rect x="12" y="7" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M22 7 V37 M12 16 H52" stroke="currentColor" stroke-width="2.3"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.strokeRect(s * 0.16, s * 0.16, s * 0.68, s * 0.68);
      ctx.beginPath();
      ctx.moveTo(s * 0.34, s * 0.16); ctx.lineTo(s * 0.34, s * 0.84);
      ctx.moveTo(s * 0.16, s * 0.34); ctx.lineTo(s * 0.84, s * 0.34);
      ctx.stroke();
    }
  },
  {
    id: 'sequential-data',
    name: 'Sequential Data',
    element: 'Storage',
    color: '#14b8a6',
    cue: 'Circle with flat horizontal tail at bottom-right (tape reel)',
    meaning: 'Data accessible sequentially, such as on magnetic tape.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="29" cy="21" r="14" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M29 35 H53" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.arc(s * 0.42, s * 0.46, s * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.42, s * 0.74);
      ctx.lineTo(s * 0.88, s * 0.74);
      ctx.stroke();
    }
  },
  {
    id: 'direct-data',
    name: 'Direct Data',
    element: 'Storage',
    color: '#0ea5e9',
    cue: 'Horizontal cylinder with rounded ends & inner right curve',
    meaning: 'Data directly accessible, such as on disk drives.',
    svg: `<svg viewBox="0 0 64 44"><path d="M14 9 H50 C57 9 57 35 50 35 H14 C7 35 7 9 14 9 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M50 9 C44 9 44 35 50 35" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.22, s * 0.22);
      ctx.lineTo(s * 0.78, s * 0.22);
      ctx.quadraticCurveTo(s * 0.92, s * 0.5, s * 0.78, s * 0.78);
      ctx.lineTo(s * 0.22, s * 0.78);
      ctx.quadraticCurveTo(s * 0.08, s * 0.5, s * 0.22, s * 0.22);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.78, s * 0.22);
      ctx.quadraticCurveTo(s * 0.66, s * 0.5, s * 0.78, s * 0.78);
      ctx.stroke();
    }
  },
  {
    id: 'stored-data',
    name: 'Stored Data',
    element: 'Storage',
    color: '#0284c7',
    cue: 'Curved bow-cylinder (both vertical sides curve inward/left)',
    meaning: 'Indicates any general type of stored data.',
    svg: `<svg viewBox="0 0 64 44"><path d="M16 9 H50 C43 16 43 28 50 35 H16 C9 28 9 16 16 9 Z" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.24, s * 0.22);
      ctx.lineTo(s * 0.84, s * 0.22);
      ctx.quadraticCurveTo(s * 0.68, s * 0.5, s * 0.84, s * 0.78);
      ctx.lineTo(s * 0.24, s * 0.78);
      ctx.quadraticCurveTo(s * 0.08, s * 0.5, s * 0.24, s * 0.22);
      ctx.stroke();
    }
  },
  {
    id: 'card',
    name: 'Card',
    element: 'Storage',
    color: '#34d399',
    cue: 'Rectangle with ONLY the top-left corner snipped',
    meaning: 'Data input via punch cards or mark-sense forms.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="21,9 54,9 54,35 10,35 10,20" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.32, s * 0.22);
      ctx.lineTo(s * 0.88, s * 0.22);
      ctx.lineTo(s * 0.88, s * 0.78);
      ctx.lineTo(s * 0.12, s * 0.78);
      ctx.lineTo(s * 0.12, s * 0.44);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'paper-tape',
    name: 'Paper Tape',
    element: 'Storage',
    color: '#6ee7b7',
    cue: 'Wavy ribbon on BOTH top and bottom edges',
    meaning: 'Data stored on paper tape.',
    svg: `<svg viewBox="0 0 64 44"><path d="M10 13 Q21 6 32 13 T54 13 V31 Q43 38 32 31 T10 31 Z" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.12, s * 0.28);
      ctx.quadraticCurveTo(s * 0.31, s * 0.12, s * 0.5, s * 0.28);
      ctx.quadraticCurveTo(s * 0.69, s * 0.44, s * 0.88, s * 0.28);
      ctx.lineTo(s * 0.88, s * 0.72);
      ctx.quadraticCurveTo(s * 0.69, s * 0.88, s * 0.5, s * 0.72);
      ctx.quadraticCurveTo(s * 0.31, s * 0.56, s * 0.12, s * 0.72);
      ctx.closePath();
      ctx.stroke();
    }
  },

  // ---------------- CHAPTER 5: CROSS-PAGE PORTALS ----------------
  {
    id: 'onpage',
    name: 'On-Page Reference',
    element: 'Portal',
    color: '#60a5fa',
    cue: 'Single clean circle (○)',
    meaning: 'Cross-reference connecting one process to another on the same page (Slide 1 also notes a circle for Off-Page hyperlink).',
    svg: `<svg viewBox="0 0 64 44"><circle cx="32" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, s * 0.33, 0, Math.PI * 2);
      ctx.stroke();
    }
  },
  {
    id: 'offpage-out',
    name: 'Off-Page (Outgoing)',
    element: 'Portal',
    color: '#3b82f6',
    cue: 'Home-plate pentagon pointing DOWN',
    meaning: 'Off-page reference sending flow out to another page.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="14,7 50,7 50,24 32,38 14,24" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.2, s * 0.14);
      ctx.lineTo(s * 0.8, s * 0.14);
      ctx.lineTo(s * 0.8, s * 0.54);
      ctx.lineTo(s * 0.5, s * 0.86);
      ctx.lineTo(s * 0.2, s * 0.54);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'offpage-in',
    name: 'Off-Page (Incoming)',
    element: 'Portal',
    color: '#6366f1',
    cue: 'Ribbon banner with an inverted V-notch at the bottom',
    meaning: 'Off-page reference receiving flow from another page.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="14,7 50,7 50,37 32,26 14,37" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.2, s * 0.14);
      ctx.lineTo(s * 0.8, s * 0.14);
      ctx.lineTo(s * 0.8, s * 0.86);
      ctx.lineTo(s * 0.5, s * 0.58);
      ctx.lineTo(s * 0.2, s * 0.86);
      ctx.closePath();
      ctx.stroke();
    }
  },
  {
    id: 'offpage-arrow',
    name: 'Off-Page (Arrow)',
    element: 'Portal',
    color: '#8b5cf6',
    cue: 'Thick right-pointing block arrow (⇨)',
    meaning: 'Cross-page reference arrow linking across pages.',
    svg: `<svg viewBox="0 0 64 44"><polygon points="10,14 36,14 36,7 55,22 36,37 36,30 10,30" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.12, s * 0.34);
      ctx.lineTo(s * 0.56, s * 0.34);
      ctx.lineTo(s * 0.56, s * 0.16);
      ctx.lineTo(s * 0.88, s * 0.5);
      ctx.lineTo(s * 0.56, s * 0.84);
      ctx.lineTo(s * 0.56, s * 0.66);
      ctx.lineTo(s * 0.12, s * 0.66);
      ctx.closePath();
      ctx.stroke();
    }
  },

  // ---------------- CHAPTER 6: BLOCK DIAGRAM ARCANA ----------------
  {
    id: 'block-gs',
    name: 'Block G(s)',
    element: 'Block Arcana',
    color: '#ec4899',
    cue: 'Box with input arrow left & output arrow right (→[ ]→)',
    meaning: 'Represents transfer function G(s) = Y(s)/X(s); output Y(s) = G(s)X(s).',
    svg: `<svg viewBox="0 0 64 44"><path d="M4 22 H16 M48 22 H60" stroke="currentColor" stroke-width="2.4"/><rect x="16" y="10" width="32" height="24" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="32" y="26" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">G(s)</text></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.06, s * 0.5); ctx.lineTo(s * 0.24, s * 0.5);
      ctx.moveTo(s * 0.76, s * 0.5); ctx.lineTo(s * 0.94, s * 0.5);
      ctx.stroke();
      ctx.strokeRect(s * 0.24, s * 0.24, s * 0.52, s * 0.52);
    }
  },
  {
    id: 'summing-point',
    name: 'Summing Point',
    element: 'Block Arcana',
    color: '#f43f5e',
    cue: 'Circle with a big X crossed inside (⊗)',
    meaning: 'Has 2+ inputs and 1 output; computes algebraic sum or difference (+ / -) of signals.',
    svg: `<svg viewBox="0 0 64 44"><circle cx="32" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M21 11 L43 33 M43 11 L21 33" stroke="currentColor" stroke-width="2.4"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, s * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.26, s * 0.26); ctx.lineTo(s * 0.74, s * 0.74);
      ctx.moveTo(s * 0.74, s * 0.26); ctx.lineTo(s * 0.26, s * 0.74);
      ctx.stroke();
    }
  },
  {
    id: 'takeoff-point',
    name: 'Take-off Point',
    element: 'Block Arcana',
    color: '#fbbf24',
    cue: 'T-junction: horizontal wire with vertical drop & center dot',
    meaning: 'Splits the exact same input signal through multiple branches to other blocks or summing points.',
    svg: `<svg viewBox="0 0 64 44"><path d="M8 16 H56 M32 16 V38" stroke="currentColor" stroke-width="2.6" fill="none"/><circle cx="32" cy="16" r="4.5" fill="currentColor"/></svg>`,
    drawTemplate(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(s * 0.1, s * 0.35); ctx.lineTo(s * 0.9, s * 0.35);
      ctx.moveTo(s * 0.5, s * 0.35); ctx.lineTo(s * 0.5, s * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.35, s * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
  }
];

// ============================================================================
// 6 STORY CHAPTERS (Start with 2 Starter Spells, Unlock All 30 Organically!)
// ============================================================================
const STARTER_SPELLS = ['terminator', 'process'];

const CHAPTERS = [
  {
    id: 'chap-1',
    name: 'Chapter I: Foundation Runes',
    subtitle: 'Boundaries, Actions, Branches, I/O & Routing',
    color: '#22c55e',
    encounters: [
      {
        id: 'c1-1',
        enemy: 'Runaway Program Wraith',
        icon: '👻',
        prompt: 'The algorithm has no beginning or end—it runs off into the void! Cast the boundary rune that marks START or END.',
        targetSpell: 'terminator',
        unlocks: ['decision']
      },
      {
        id: 'c1-2',
        enemy: 'Frozen Calculation Golem',
        icon: '🗿',
        prompt: 'We need to actually execute an action step (`Calculate Tax`). Draw the rune for any processing step!',
        targetSpell: 'process',
        unlocks: ['data']
      },
      {
        id: 'c1-3',
        enemy: 'Forked-Path Imp',
        icon: '😈',
        prompt: 'The flow must check `Is Data Valid?` and branch into two paths! Draw the branching rune.',
        targetSpell: 'decision',
        unlocks: ['yesno']
      },
      {
        id: 'c1-4',
        enemy: 'Unlabeled Stream Phantom',
        icon: '🌊',
        prompt: 'Information is entering and exiting the program (`Initial Data Entry` / `Output Result`). Cast the general Input/Output Data rune!',
        targetSpell: 'data',
        unlocks: ['connector']
      },
      {
        id: 'c1-5',
        enemy: 'Binary Twins',
        icon: '☯️',
        prompt: 'After the diamond branch, mark the positive or negative outcome using the paired decision indicator circles!',
        targetSpell: 'yesno',
        unlocks: []
      },
      {
        id: 'c1-6',
        enemy: 'Broken-Route Hydra (Boss)',
        icon: '🐉',
        prompt: 'Shapes are disconnected! Draw the right-angled arrow that automatically routes flow from one shape to the next.',
        targetSpell: 'connector',
        unlocks: ['predefined', 'preparation']
      }
    ]
  },
  {
    id: 'chap-2',
    name: 'Chapter II: Control & Subroutine Sigils',
    subtitle: 'Subroutines, Switch Setup, Loops, Parallel Sync & Conditions',
    color: '#a855f7',
    encounters: [
      {
        id: 'c2-1',
        enemy: 'Spaghetti Monolith',
        icon: '🍝',
        prompt: 'Instead of copying 50 steps, call a named subroutine (`Procedure Call`) defined elsewhere!',
        targetSpell: 'predefined',
        unlocks: ['loop-limit']
      },
      {
        id: 'c2-2',
        enemy: 'Cold-Start Gremlin',
        icon: '🔧',
        prompt: 'Before the main steps run, we must initialize a routine and set a switch! Cast the Preparation hexagon.',
        targetSpell: 'preparation',
        unlocks: ['parallel']
      },
      {
        id: 'c2-3',
        enemy: 'Infinite Counter Demon',
        icon: '♾️',
        prompt: 'Mark the explicit START boundary of a bounded loop (flip vertically to end the loop)!',
        targetSpell: 'loop-limit',
        unlocks: ['control-transfer']
      },
      {
        id: 'c2-4',
        enemy: 'Desynced Twin-Cores',
        icon: '⚡',
        prompt: 'Two simultaneous operations are drifting out of order! Draw the synchronization barrier rune.',
        targetSpell: 'parallel',
        unlocks: ['condition']
      },
      {
        id: 'c2-5',
        enemy: 'Detached Jump Spirit',
        icon: '🔀',
        prompt: 'Pinpoint the exact spot on the flow line where control is transferred!',
        targetSpell: 'control-transfer',
        unlocks: []
      },
      {
        id: 'c2-6',
        enemy: 'Tri-Branch Sphinx (Boss)',
        icon: '🦁',
        prompt: 'Split the path across three sub-lines beneath a condition triangle!',
        targetSpell: 'condition',
        unlocks: ['manual-input', 'manual-operation']
      }
    ]
  },
  {
    id: 'chap-3',
    name: 'Chapter III: Human & Output Glyphs',
    subtitle: 'Keyboards, Hand Cranks, Printed Paper, Screens & Callouts',
    color: '#fb923c',
    encounters: [
      {
        id: 'c3-1',
        enemy: 'Mute Terminal',
        icon: '⌨️',
        prompt: 'Wait for a human person to manually type input at the keyboard! Draw the sloped-top keyboard profile.',
        targetSpell: 'manual-input',
        unlocks: ['document']
      },
      {
        id: 'c3-2',
        enemy: 'Unautomated Gear',
        icon: '🛠️',
        prompt: 'A person must perform this physical step by hand (not an automated computer step). Cast Manual Operation!',
        targetSpell: 'manual-operation',
        unlocks: ['display']
      },
      {
        id: 'c3-3',
        enemy: 'Paperless Auditor',
        icon: '🧾',
        prompt: 'Output data that people can hold and read on physical printed paper! Draw the wavy-bottom Document rune.',
        targetSpell: 'document',
        unlocks: ['annotation']
      },
      {
        id: 'c3-4',
        enemy: 'Dark Projector',
        icon: '🖥️',
        prompt: 'Show live output on a monitor or projector screen for people to read!',
        targetSpell: 'display',
        unlocks: []
      },
      {
        id: 'c3-5',
        enemy: 'Cryptic Architect (Boss)',
        icon: '📜',
        prompt: 'Attach a callout note bracket so teammates understand a tricky step!',
        targetSpell: 'annotation',
        unlocks: ['internal-storage', 'sequential-data']
      }
    ]
  },
  {
    id: 'chap-4',
    name: 'Chapter IV: Memory & Archive Relics',
    subtitle: 'Internal RAM, Magnetic Tape, Disk Drives, Punch Cards & Paper Tape',
    color: '#14b8a6',
    encounters: [
      {
        id: 'c4-1',
        enemy: 'Amnesiac Cache',
        icon: '🧠',
        prompt: 'Store values inside an internal storage device (RAM)! Draw the box with inner cross-bars.',
        targetSpell: 'internal-storage',
        unlocks: ['direct-data']
      },
      {
        id: 'c4-2',
        enemy: 'Spooling Tape Ghost',
        icon: '📼',
        prompt: 'Read archive records accessible only sequentially from magnetic tape! Draw the tape reel with a flat tail.',
        targetSpell: 'sequential-data',
        unlocks: ['stored-data']
      },
      {
        id: 'c4-3',
        enemy: 'Seek-Latency Hydra',
        icon: '💽',
        prompt: 'Jump straight to data stored on a disk drive! Cast Direct Data (horizontal cylinder).',
        targetSpell: 'direct-data',
        unlocks: ['card']
      },
      {
        id: 'c4-4',
        enemy: 'Fading Ledger',
        icon: '🗄️',
        prompt: 'Represent any general stored data with the concave-convex cylinder!',
        targetSpell: 'stored-data',
        unlocks: ['paper-tape']
      },
      {
        id: 'c4-5',
        enemy: 'Mainframe Relic 1968',
        icon: '🪪',
        prompt: 'Feed data using punch cards or mark-sense forms (one clipped top-left corner)!',
        targetSpell: 'card',
        unlocks: []
      },
      {
        id: 'c4-6',
        enemy: 'Teletype Leviathan (Boss)',
        icon: '〰️',
        prompt: 'Store legacy data on a wavy strip of paper tape!',
        targetSpell: 'paper-tape',
        unlocks: ['onpage', 'offpage-out']
      }
    ]
  },
  {
    id: 'chap-5',
    name: 'Chapter V: Cross-Page Portals',
    subtitle: 'On-Page Circles & Outgoing / Incoming / Arrow Off-Page Links',
    color: '#60a5fa',
    encounters: [
      {
        id: 'c5-1',
        enemy: 'Tangled Wire Knot',
        icon: '⭕',
        prompt: 'Cross-reference a distant step on the SAME page without crossing lines! Cast the clean Circle.',
        targetSpell: 'onpage',
        unlocks: ['offpage-in']
      },
      {
        id: 'c5-2',
        enemy: 'Page-1 Overflow',
        icon: '📤',
        prompt: 'Send flow OUT to Page 2 using the downward home-plate pentagon!',
        targetSpell: 'offpage-out',
        unlocks: ['offpage-arrow']
      },
      {
        id: 'c5-3',
        enemy: 'Page-2 Orphan',
        icon: '📥',
        prompt: 'Receive incoming flow FROM Page 1 using the notched ribbon banner!',
        targetSpell: 'offpage-in',
        unlocks: []
      },
      {
        id: 'c5-4',
        enemy: 'Multipage Archmage (Boss)',
        icon: '➡️',
        prompt: 'Link directly to another page using the bold Off-Page Reference Arrow!',
        targetSpell: 'offpage-arrow',
        unlocks: ['block-gs', 'summing-point', 'takeoff-point']
      }
    ]
  },
  {
    id: 'chap-6',
    name: 'Chapter VI: Block Diagram Arcana',
    subtitle: 'Transfer Function G(s), Summing Point & Take-off Point',
    color: '#ec4899',
    encounters: [
      {
        id: 'c6-1',
        enemy: 'Raw Signal Chaos',
        icon: '📦',
        prompt: 'Transform input X(s) into output Y(s) = G(s)X(s) inside a single-input, single-output Block with side wires!',
        targetSpell: 'block-gs',
        unlocks: []
      },
      {
        id: 'c6-2',
        enemy: 'Feedback Collision',
        icon: '⊕',
        prompt: 'Combine Setpoint (+) and Feedback (-) algebraically! Draw the Summing Point (circle with X inside).',
        targetSpell: 'summing-point',
        unlocks: []
      },
      {
        id: 'c6-3',
        enemy: 'Closed-Loop Overlord (Final Boss)',
        icon: '👑',
        prompt: 'Split the output signal down a second branch to Feedback without altering it! Draw the T-shaped Take-off Point.',
        targetSpell: 'takeoff-point',
        unlocks: []
      }
    ]
  }
];
