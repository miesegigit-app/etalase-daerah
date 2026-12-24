/**
 * Brand Jingle & UI Sound Synthesizer (Web Audio API)
 * Menghasilkan nada jingle ceria dan modern tanpa perlu file audio eksternal.
 */
let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = 'triangle', peakGain = 0.14) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playBrandJingle() {
  // Nada ceria & berwibawa: C5 -> E5 -> G5 -> C6 (dengan harmoni lembut)
  const notes = [
    { f: 523.25, t: 0.0, d: 0.22 },
    { f: 659.25, t: 0.14, d: 0.22 },
    { f: 783.99, t: 0.28, d: 0.22 },
    { f: 1046.5, t: 0.44, d: 0.55 }
  ];
  notes.forEach((n) => playTone(n.f, n.t, n.d, 'triangle', 0.15));
  playTone(523.25, 0.44, 0.55, 'sine', 0.08);
}

const cashDrawerAudio = new Audio('./assets/audio/cash-drawer.mp3');

export function playCartChime() {
  cashDrawerAudio.currentTime = 0;
  cashDrawerAudio.play().catch(() => {});
}
