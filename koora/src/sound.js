// الصوت: ملفات صغيرة + مزج حسب مجرى اللعب
let ctx, master, crowdG, chantG; const B = {}; let muted = false, wantB = null;
const LIST = ['crowd', 'goal', 'ooh', 'chant', 'kick', 'net', 'post', 'w1', 'w2'];
export const Snd = {
  async prep(base) { wantB = {}; await Promise.all(LIST.map(async n => { try { wantB[n] = await (await fetch(base + n + '.mp3')).arrayBuffer(); } catch (e) {} })); if (ctx) this.decode(); },
  unlock() { if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; } try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } master = ctx.createGain(); master.gain.value = muted ? 0 : .8; const c = ctx.createDynamicsCompressor(); c.threshold.value = -14; master.connect(c).connect(ctx.destination); crowdG = ctx.createGain(); crowdG.gain.value = 0; crowdG.connect(master); chantG = ctx.createGain(); chantG.gain.value = 0; chantG.connect(master); this.decode(); },
  async decode() { if (!wantB || !ctx) return; const w = wantB; wantB = null; for (const n in w) { try { B[n] = await ctx.decodeAudioData(w[n]); } catch (e) {} } for (const [n, g] of [['crowd', crowdG], ['chant', chantG]]) if (B[n]) { const s = ctx.createBufferSource(); s.buffer = B[n]; s.loop = true; s.loopStart = .03; s.loopEnd = B[n].duration - .06; s.connect(g); s.start(); } },
  play(n, v = 1, r = 1, pan = 0) { if (!ctx || !B[n]) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = B[n]; s.playbackRate.value = r; g.gain.value = v; let o = s.connect(g); if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-.8, Math.min(.8, pan)); o = o.connect(p); } o.connect(master); s.start(); },
  mood(c, h) { if (!ctx) return; crowdG.gain.setTargetAtTime(c, ctx.currentTime, .5); chantG.gain.setTargetAtTime(h, ctx.currentTime, 1.2); },
  tick(f, v = .1) { if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = ctx.currentTime; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g).connect(master); o.start(t); o.stop(t + .13); },
  mute(v) { muted = v; if (master) master.gain.value = v ? 0 : .8; }, get muted() { return muted; } };
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
