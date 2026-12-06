// ============================================================================
// FLOWFORGE AUDIO ENGINE — Zero-dependency Web Audio API Retro Synth
// ============================================================================

const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur = 0.08, type = 'triangle', gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gainVal, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      return muted;
    },
    blip() {
      tone(520, 0.05, 'triangle', 0.06);
    },
    socketSnap() {
      tone(587.33, 0.07, 'sine', 0.08, 0);
      tone(880, 0.09, 'triangle', 0.07, 0.05);
    },
    superEffective() {
      tone(523.25, 0.09, 'square', 0.05, 0);
      tone(659.25, 0.09, 'square', 0.05, 0.07);
      tone(783.99, 0.09, 'square', 0.05, 0.14);
      tone(1046.5, 0.18, 'triangle', 0.09, 0.21);
    },
    okayHit() {
      tone(440, 0.09, 'triangle', 0.07, 0);
      tone(554.37, 0.12, 'triangle', 0.07, 0.08);
    },
    notEffective() {
      tone(220, 0.12, 'sawtooth', 0.06, 0);
      tone(164.81, 0.18, 'sawtooth', 0.06, 0.1);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
      const times = [0, 0.09, 0.18, 0.28, 0.37, 0.48];
      notes.forEach((f, i) => {
        tone(f, i === notes.length - 1 ? 0.35 : 0.1, 'triangle', 0.09, times[i]);
      });
    }
  };
})();
