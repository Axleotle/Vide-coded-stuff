// ============================================================================
// GLYPHCASTER AUDIO — Arcane Web Audio Synth
// ============================================================================

const ArcaneSFX = (() => {
  const tracks = {
    normal: new Audio('Zoltraak.mp3'),
    recollection: new Audio('Recollection.mp3') // Drop your Recollection BGM here (or rename)
  };
  Object.values(tracks).forEach(t => {
    t.loop = true;
    t.volume = 0.25;
  });

  let currentMode = 'normal';
  let ctx = null;
  let muted = false;

  function ensure() {
    if (muted) return null;
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function note(freq, dur = 0.09, type = 'sine', gain = 0.07, delay = 0) {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  return {
    isMuted: () => muted,
    startBgm() {
      const t = tracks[currentMode];
      if (!muted && t && t.paused) {
        t.play().catch(() => {});
      }
    },
    setMode(mode) {
      const nextMode = tracks[mode] ? mode : 'normal';
      if (nextMode !== currentMode) {
        const prev = tracks[currentMode];
        if (prev) {
          prev.pause();
          prev.currentTime = 0;
        }
        currentMode = nextMode;
      }
      const next = tracks[currentMode];
      if (!muted && next && next.paused) {
        next.play().catch(() => {});
      }
    },
    toggleMute: () => {
      muted = !muted;
      const t = tracks[currentMode];
      if (t) {
        if (muted) t.pause();
        else t.play().catch(() => {});
      }
      return muted;
    },
    blip() { note(540, 0.05, 'triangle', 0.05); },
    castHit() {
      note(440, 0.08, 'triangle', 0.07, 0);
      note(659.25, 0.09, 'sine', 0.08, 0.06);
      note(880, 0.14, 'triangle', 0.08, 0.12);
      note(1174.66, 0.2, 'sine', 0.07, 0.18);
    },
    wrongRune() {
      note(293.66, 0.12, 'sawtooth', 0.05, 0);
      note(220, 0.16, 'sawtooth', 0.05, 0.09);
    },
    fizzle() {
      note(170, 0.12, 'triangle', 0.05);
    },
    victory() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        note(f, i === 4 ? 0.35 : 0.11, 'triangle', 0.08, i * 0.09);
      });
    }
  };
})();
