/* ============================================================
   E-Kids Learning — Web Audio API Cute Sound Synthesizer
   Zero external audio files needed — works 100% offline!
   ============================================================ */

window.EKids = window.EKids || {};

EKids.Audio = (function () {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.12, type = "triangle", gainVal = 0.11, delay = 0, slideTo = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setMuted(v) { muted = !!v; },
    isMuted() { return muted; },
    toggleMute() { muted = !muted; return muted; },

    pop() {
      tone(520, 0.08, "sine", 0.09, 0, 760);
    },
    click() {
      tone(420, 0.055, "triangle", 0.07, 0, 560);
    },
    correct() {
      tone(523.25, 0.11, "triangle", 0.12, 0);
      tone(659.25, 0.11, "triangle", 0.12, 0.08);
      tone(783.99, 0.18, "triangle", 0.14, 0.16);
    },
    wrong() {
      tone(280, 0.14, "sine", 0.1, 0, 210);
      tone(220, 0.18, "sine", 0.08, 0.1, 165);
    },
    tick() {
      tone(880, 0.04, "sine", 0.045, 0);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => tone(n, i === 3 ? 0.35 : 0.12, "triangle", 0.13, i * 0.09));
    },
    badge() {
      tone(659.25, 0.1, "sine", 0.12, 0);
      tone(880, 0.1, "sine", 0.12, 0.08);
      tone(1174.66, 0.28, "triangle", 0.13, 0.16);
    },
    select() {
      tone(440, 0.08, "sine", 0.09, 0);
      tone(660, 0.14, "triangle", 0.1, 0.06);
    }
  };
})();
