// أصوات مصنوعة بالكود (بدون ملفات)
let ctx = null, master = null, crowdGain = null, noiseBuf = null;
function noise(sec) {
  const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0);
  let last = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = w * 0.5 + last * 3; }
  return b;
}
function env(g, t, a, d, v) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function osc(type, f, t, dur, v, f2) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  env(g, t, 0.005, dur, v); o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function nz(t, dur, v, type, f, q, f2) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q;
  const g = ctx.createGain(); env(g, t, 0.01, dur, v); s.connect(fl).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
export const Sfx = {
  unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination);
    noiseBuf = noise(3);
    // ضجة الجمهور
    const s = ctx.createBufferSource(); s.buffer = noise(4); s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.6;
    crowdGain = ctx.createGain(); crowdGain.gain.value = 0.05; s.connect(f).connect(crowdGain).connect(master); s.start();
  },
  crowd(v) { if (!ctx) return; const t = ctx.currentTime; crowdGain.gain.cancelScheduledValues(t); crowdGain.gain.setValueAtTime(crowdGain.gain.value, t); crowdGain.gain.linearRampToValueAtTime(0.05 + 0.3 * v, t + 0.15); crowdGain.gain.linearRampToValueAtTime(0.05, t + 2.2); },
  bounce(v = 1) { if (!ctx) return; const t = ctx.currentTime; osc('sine', 150, t, 0.14, 0.5 * v, 60); nz(t, 0.05, 0.25 * v, 'lowpass', 1800, 0.7); },
  whoosh(v = 1) { if (!ctx) return; const t = ctx.currentTime; nz(t, 0.28, 0.35 * v, 'bandpass', 500, 1.2, 2600); },
  hit() { if (!ctx) return; const t = ctx.currentTime; osc('sine', 120, t, 0.25, 0.9, 45); nz(t, 0.18, 0.5, 'lowpass', 2500, 0.8, 300); osc('square', 520, t + 0.02, 0.08, 0.08, 260); },
  catch() { if (!ctx) return; const t = ctx.currentTime; osc('sine', 120, t, 0.12, 0.5, 70); [660, 880, 1320].forEach((f, i) => osc('triangle', f, t + 0.05 + i * 0.07, 0.25, 0.18)); },
  pick() { if (!ctx) return; const t = ctx.currentTime; osc('triangle', 520, t, 0.08, 0.15, 780); },
  jump() { if (!ctx) return; const t = ctx.currentTime; osc('sine', 300, t, 0.15, 0.15, 600); },
  charge() { if (!ctx) return; const t = ctx.currentTime; osc('sawtooth', 160, t, 0.6, 0.04, 420); },
  beep(n) { if (!ctx) return; const t = ctx.currentTime; osc('square', 660, t, 0.15, 0.12); },
  whistle() { if (!ctx) return; const t = ctx.currentTime; const o = ctx.createOscillator(), l = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = 2900; l.frequency.value = 28; lg.gain.value = 140; l.connect(lg).connect(o.frequency); env(g, t, 0.02, 0.55, 0.22); o.connect(g).connect(master); o.start(t); l.start(t); o.stop(t + 0.65); l.stop(t + 0.65); },
};
