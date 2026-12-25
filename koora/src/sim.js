// قلب اللعبة: فيزياء الكورة، اللاعبين، ذكاء الفريقين، القوانين. بدون أي رسم، فبينفحص لحاله
export const DT = 1 / 60, FL = 52.5, FW = 34, GW = 3.66, GH = 2.44, BR = .11;
export const ACT = ['', 'shot', 'shotM', 'pass', 'passM', 'drive', 'driveM', 'jump', 'fall', 'slide', 'dive', 'diveM', 'high', 'gkcatch', 'throwin', 'win', 'knees', 'sad', 'lift', 'arms', 'stand', 'spin', 'step', 'stepM', 'drag', 'diveL', 'diveLM', 'diveH', 'diveHM', 'trap'];
export const PH = ['wait', 'set', 'play', 'dead', 'goal', 'replay', 'half', 'full', 'pen', 'intro'];
export const KINDS = ['kickoff', 'throw', 'goalkick', 'corner', 'free', 'penalty'];
const DUR = { shot: .93, pass: .9, drive: .86, jump: 1.1, fall: 1.85, slide: 1.6, dive: 1.9, diveL: 1.9, diveH: 1.9, high: .75, gkcatch: .5, throwin: .85, spin: .56, step: .42, drag: .46, trap: .32 };
export const SKT = { spin: .56, step: .42, stepM: .42, drag: .46, trap: .32 }; // مدة كل مهارة
const EV = { shot: .345, pass: .30, drive: .30, throwin: .64 };
// وين الكورة من جسم اللاعب لحظة ما الرجل بتضربها: لجنب، لقدام (من الحركة المسجّلة نفسها)
const HIT = { shot: [.58, .50], pass: [.62, .48], drive: [.58, .56] };
//        x دفاع، x هجوم، z ، دور
export const SLOTS = [[-50, -46, 0, 'G'], [-37, 14, -24, 'D'], [-41, 2, -8, 'D'], [-41, 2, 8, 'D'], [-37, 14, 24, 'D'], [-30, 17, 0, 'M'], [-26, 30, -13, 'M'], [-26, 30, 13, 'M'], [-12, 42, -25, 'F'], [-6, 44, 0, 'F'], [-12, 42, 25, 'F']];
export const DIFF = [
  { think: .5, pass: 1.1, shot: 1.4, tackle: .24, press: 1, gk: 2.0, run: .90, bold: .45, react: .34, dive: .78, mark: .16, steal: .5 },
  { think: .36, pass: .75, shot: 1.05, tackle: .40, press: 1, gk: 1.6, run: .96, bold: .86, react: .26, dive: .9, mark: .26, steal: .62 },
  { think: .30, pass: .7, shot: .95, tackle: .38, press: 2, gk: 1.45, run: 1.0, bold: .92, react: .20, dive: 1, mark: .38, steal: .74 },
  { think: .20, pass: .42, shot: .6, tackle: .60, press: 2, gk: 1.05, run: 1.04, bold: 1, react: .16, dive: 1.08, mark: .5, steal: .82 }];
export const cad = sp => Math.max(.62, Math.min(1.45, sp < 1.7 ? .85 + (sp - .35) * .2 : 1.1 + (sp - 1.7) * .085)) / .95; // دورات الركض بالثانية
const hyp = Math.hypot, cl = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export function stepBall(b, dt) { // حركة الكورة لحالها
  const s = hyp(b.vx, b.vy, b.vz);
  if (b.y > BR + .02 || b.vy > .6) {
    const k = .0095 * s; b.vx -= b.vx * k * dt; b.vz -= b.vz * k * dt; b.vy -= (b.vy * k + 9.81) * dt;
    if (b.cur) { const h = hyp(b.vx, b.vz) || 1, a = b.cur * h * dt; const vx = b.vx; b.vx += -b.vz / h * a; b.vz += vx / h * a; }
  } else { const h = hyp(b.vx, b.vz); if (h > 0) { const n = Math.max(0, h - (1.0 + .22 * h) * dt) / h; b.vx *= n; b.vz *= n; } b.cur = 0; b.y = BR; b.vy = 0; }
  b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; let hit = 0;
  if (b.y < BR) { b.y = BR; if (b.vy < -1.1) { hit = -b.vy; b.vy *= -.56; b.vx *= .80; b.vz *= .80; b.cur *= .4; } else b.vy = 0; }
  return hit;
}
const rollF = v => v / .22 - Math.log(1 + .22 * v) / .0484;
export function rollSpeed(d, end) { let lo = end, hi = 40; const t = d + rollF(end); for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; rollF(m) < t ? lo = m : hi = m; } return lo; }
// جدول: سرعة الكورة وهي باقي إلها r متر لتوصل، وكم ثانية باقي إلها
const RV = [], RT = [0]; for (let i = 0; i <= 70; i++) { RV.push(rollSpeed(i, 5.4)); if (i) RT.push(RT[i - 1] + 2 / (RV[i] + RV[i - 1])); }
const left = r => { r = cl(r, 0, 69.9); const i = Math.floor(r); return RT[i] + (RT[i + 1] - RT[i]) * (r - i); };
export function aim(b, x, y, z, T, cur = 0) { // سرعة البداية حتى توصل الكورة للنقطة بعد T ثانية
  let vx = (x - b.x) / T, vy = (y - b.y) / T + 4.905 * T, vz = (z - b.z) / T;
  for (let i = 0; i < 5; i++) { const q = { x: b.x, y: b.y + 50, z: b.z, vx, vy, vz, cur }; const n = Math.max(4, Math.round(T / .025)), h = T / n; for (let k = 0; k < n; k++) stepBall(q, h); vx += (x - q.x) / T; vy += (y + 50 - q.y) / T; vz += (z - q.z) / T; }
  return { vx, vy, vz, cur };
}
export class Sim {
  // cfg: {half: ثواني الشوط, teams:[{diff, name}], humans:[{id, team, cap}], cup, rng}
  constructor(cfg) {
    this.cfg = cfg; this.r = cfg.rng || Math.random; this.t = 0; this.clock = 0; this.halfN = 0; this.score = [0, 0]; this.dir = [1, -1]; this.ph = 'intro'; this.pt = 0; this.kind = 'kickoff'; this.kt = 0; this.taker = -1; this.evs = []; this.evn = 0; this.poss = 0; this.duo = 0; this.duoOn = false; this.pens = null; this.scorer = -1; this.scorT = 0; this.assist = -1; this.extra = 0;
    this.b = { x: 0, y: BR, z: 0, vx: 0, vy: 0, vz: 0, cur: 0 }; this.own = -1; this.hands = false; this.last = 0; this.lastK = null; this.shot = null; this.path = []; this.pathT = -1; this.off = null; this.goals = [];
    this.stats = [0, 1].map(() => ({ poss: 0, shots: 0, on: 0, pass: 0, ok: 0, corners: 0, fouls: 0, saves: 0, tackles: 0 }));
    this.P = []; for (let i = 0; i < 22; i++) { const team = i < 11 ? 0 : 1, k = i % 11, role = SLOTS[k][3], q = .5 + this.r() * .3; this.P.push({ i, team, k, role, x: 0, z: 0, vx: 0, vz: 0, h: 0, act: '', at: 0, stam: 1, busy: 0, cool: 0, noball: 0, tx: 0, tz: 0, ts: 1, th: null, nx: this.r() * .4, pace: q + (role === 'F' ? .15 : role === 'D' ? .02 : .06), sh: q + (role === 'F' ? .18 : 0), pa: q + (role === 'M' ? .16 : 0), tk: q + (role === 'D' ? .12 : 0), jm: .9 + this.r() * .2, run: 0, kick: null, buf: null, yel: 0, tkc: 0, foot: this.r() < .2 ? -1 : 1 }); }
    this.H = cfg.humans.map(h => ({ id: h.id, team: h.team, cap: h.cap === undefined ? 9 : h.cap, c: h.team * 11 + (h.cap === undefined ? 9 : h.cap), x: 0, z: 0, s: false, pr: false, seen: 0, q: [], idle: 0, sw: 0 }));
    for (const h of this.H) { const p = this.P[h.c]; p.star = true; p.pace = .95; p.sh = .97; p.pa = .95; p.tk = .8; }
    this.setup('kickoff', this.first = this.r() < .5 ? 0 : 1, 0, 0); this.ph = 'intro'; this.pt = 0;
  }
  ev(t, d) { this.evs.push([++this.evn, t, d]); if (this.evs.length > 14) this.evs.shift(); }
  input(id, m) { const h = this.H.find(q => q.id === id); if (!h) return; h.x = cl(+m.x || 0, -1, 1); h.z = cl(+m.z || 0, -1, 1); const l = hyp(h.x, h.z); if (l > 1) { h.x /= l; h.z /= l; } h.s = !!m.s; h.pr = +m.p || 0; if (m.e) for (const e of m.e) if (e[0] > h.seen) { h.seen = e[0]; h.q.push(e); } }
  human(i) { for (const h of this.H) if (h.c === i) return h; return null; }
  diff(t) { return DIFF[this.cfg.teams[t].diff]; }
  aiTeam(t) { return !this.H.some(h => h.team === t); }
  top(p) { const d = this.aiTeam(p.team) ? this.diff(p.team).run : 1; return (6.25 + p.pace * 1.1) * d * (.86 + .14 * p.stam); }
  // ---------- بداية اللعب والكرات الثابتة
  setup(kind, team, x, z) {
    this.kind = kind; this.kt = 0; this.ph = 'set'; this.inNet = 0; this.pt = 0; const b = this.b; Object.assign(b, { x, y: BR, z, vx: 0, vy: 0, vz: 0, cur: 0 }); this.own = -1; this.hands = false; this.shot = null; this.off = null; this.poss = team; this.last = team; this.setTeam = team; this.rcv = -1; this.lastK = null;
    const d = this.dir[team], P = this.P; for (const p of P) { p.act = ''; p.at = 0; p.kick = null; p.buf = null; p.tc = null; p.sk = null; p.lunge = 0; p.busy = 0; p.noball = 0; p.vx = p.vz = 0; p.run = 0; p.cool = 0; const a = this.anchor(p, x, z, p.team === team); p.x = a[0]; p.z = a[1]; p.h = Math.atan2(x - p.x, z - p.z); }
    let tk = -1; const near = (f) => { let q = -1, m = 1e9; for (const p of P) if (p.team === team && f(p)) { const e = hyp(p.x - x, p.z - z); if (e < m) { m = e; q = p.i; } } return q; };
    const hs = this.H.filter(h => h.team === team);
    if (kind === 'kickoff') {
      for (const p of P) { const s = SLOTS[p.k], D = this.dir[p.team]; p.x = D * (p.k === 0 ? -48 : Math.min(-1.2, s[0] * .62 - (p.role === 'F' ? 3 : 0))); p.z = s[2] * .95; if (p.team !== team && hyp(p.x, p.z) < 10) { const l = hyp(p.x, p.z) || 1; p.x = -Math.sqrt(Math.max(0, 100 - Math.min(99, p.z * p.z))) * D * -1 * -1; if (Math.abs(p.z) < 1) p.x = -D * 10.2; } p.h = Math.atan2(-p.x, -p.z); }
      tk = team * 11 + 9; P[tk].x = -d * .55; P[tk].z = .3; P[tk].h = Math.atan2(d, 0); const m = P[team * 11 + (hs.length > 1 ? 8 : 10)]; m.x = -d * 3.5; m.z = hs.length > 1 ? -6 : 6;
    } else if (kind === 'throw') { tk = near(p => p.k !== 0); P[tk].x = x; P[tk].z = Math.sign(z) * (FW + .35); P[tk].h = z > 0 ? Math.PI : 0; P[tk].act = 'throwin'; P[tk].at = 0; const m = P.filter(p => p.team === team && p.k && p.i !== tk).sort((a, c) => hyp(a.x - x, a.z - z) - hyp(c.x - x, c.z - z)); [[7, 6], [-6, 8], [2, 13]].forEach((o, i) => { if (m[i]) { m[i].x = cl(x + d * o[0], -50, 50); m[i].z = z - Math.sign(z) * o[1]; } }); }
    else if (kind === 'goalkick') { tk = team * 11; P[tk].x = x - d * 1.6; P[tk].z = z; P[tk].h = Math.atan2(d, 0); for (const p of P) { if (p.team !== team && p.x * -d > 34) p.x = -d * (32 - this.r() * 5); if (p.team === team && (p.k === 2 || p.k === 3)) { p.x = -d * 42; p.z = p.k === 2 ? -15 : 15; } } }
    else if (kind === 'corner') {
      tk = near(p => p.k !== 0 && p.role !== 'D' && (hs.length < 2 || !p.star)); const s = Math.sign(z); P[tk].x = x + d * .5; P[tk].z = z + s * .7; P[tk].h = Math.atan2(-d * .4, -s);
      const at = [[8, -3], [10.5, 1.5], [6.5, 3.5], [12, 5], [15, -5], [19, 2]]; let n = 0; for (const k of [9, 8, 10, 2, 3, 6, 7]) { const p = P[team * 11 + k]; if (p.i === tk || n >= at.length) continue; p.x = d * (FL - at[n][0]); p.z = at[n][1] * s; p.h = Math.atan2(0, s); n++; }
      const df = [[5, 3.4], [5.5, 0], [7, -3], [9.4, 1.9], [6, 4.4], [11, 5], [14, -4], [17, 3], [22, 0], [32, -6]]; let m = 0; for (let k = 1; k < 11; k++) { const p = P[(1 - team) * 11 + k]; p.x = d * (FL - df[m][0]); p.z = df[m][1] * s; p.h = Math.atan2(0, s); m++; } const g = P[(1 - team) * 11]; g.x = d * (FL - 1); g.z = -s * .4; g.h = Math.atan2(-d, s);
    } else if (kind === 'free') {
      tk = near(p => p.k !== 0); const gx = d * FL, dg = hyp(gx - x, z), a = Math.atan2(gx - x, -z); if (hs.length && dg < 32) { const h = hs[Math.floor(this.r() * hs.length)]; tk = team * 11 + h.cap; } P[tk].x = x - Math.sin(a) * 2; P[tk].z = z - Math.cos(a) * 2 + .4; P[tk].h = a;
      if (dg < 31) { let n = 0; for (const k of [5, 6, 7, 2]) { const p = P[(1 - team) * 11 + k], o = (n - 1.5) * .62; p.x = x + Math.sin(a) * 9.2 + Math.cos(a) * o; p.z = z + Math.cos(a) * 9.2 - Math.sin(a) * o; p.h = a + Math.PI; p.wall = 1.6; n++; } }
      for (const p of P) if (p.team !== team && !p.wall) { const l = hyp(p.x - x, p.z - z); if (l < 9.2) { p.x = x + (p.x - x) / (l || 1) * 9.3; p.z = z + (p.z - z) / (l || 1) * 9.3; } }
    } else if (kind === 'penalty') {
      tk = this.pens ? this.pens.tk : hs.length ? team * 11 + hs[Math.floor(this.r() * hs.length)].cap : team * 11 + 9; let n = 0; for (const p of P) { if (p.i === tk) continue; if (p.k === 0 && p.team !== team) { p.x = d * (FL - .35); p.z = 0; p.h = Math.atan2(-d, 0); continue; } if (this.pens) { p.x = p.team === team ? -4 * d : 4 * d; p.z = -10 + (p.k) * 1.5; if (p.k === 0) { p.x = d * 44; p.z = 26; } p.x = p.k === 0 ? p.x : (p.team ? 3 : -3); p.z = -9 + p.k * 1.4; p.h = Math.atan2(d, 0); } else { p.x = d * (FL - 17.5 - (n % 4) * 1.7); p.z = -16 + (n++) * 1.65; if (hyp(p.x - x, p.z) < 9.6) p.x = x - d * 10; p.h = Math.atan2(d, 0); } }
      P[tk].x = x - d * 3.4; P[tk].z = z + 1.1; P[tk].h = Math.atan2(d, -.3); this.keep = null;
    }
    for (const p of P) { p.x = cl(p.x, -FL - 1, FL + 1); p.z = cl(p.z, -FW - .8, FW + .8); }
    this.taker = tk; if (hs.length) { const h = hs.find(q => q.c === tk || q.team * 11 + q.cap === tk) || hs[Math.floor(this.r() * hs.length)]; h.c = tk; for (const o of hs) if (o !== h) { if (o.c === tk || P[o.c].k === 0) o.c = team * 11 + o.cap; if (o.c === tk) o.c = this.free(o, x, z); } }
    for (const h of this.H) { h.q.length = 0; if (h.team !== team) h.c = kind === 'penalty' ? h.team * 11 : this.free(h, x, z); }
    if (kind === 'penalty') { let u = false; for (const h of this.H) if (h.team !== team) { if (u) h.c = h.team * 11 + h.cap; u = true; } }
    this.setX = x; this.setZ = z;
  }
  free(h, x, z) { let q = h.c, m = 1e9; for (const p of this.P) { if (p.team !== h.team || p.k === 0 || p.act === 'fall' || this.H.some(o => o !== h && o.c === p.i)) continue; const d = hyp(p.x - x, p.z - z); if (d < m) { m = d; q = p.i; } } return q; }
  anchor(p, bx, bz, att) { // مكان اللاعب حسب مكان الكورة
    const s = SLOTS[p.k], d = this.dir[p.team], X = bx * d, u = cl((X + FL) / (2 * FL), 0, 1);
    if (p.k === 0) return this.gkPos(p, bx, bz);
    // خطوط واضحة: دفاع، وسط، هجوم. مع الكورة الملعب بيتفتح للعرض والطول، وبدونها الخطوط بتتلمّ وبتزحل لجهة الكورة
    const k = p.k, sg = Math.sign(s[2]); let x, z;
    if (att) {
      const back = cl(X - 19, -40, 6), side = sg * bz > 4; // الظهير اللي بجهة الكورة بيطلع
      if (k === 2 || k === 3) { x = back; z = sg * 9.5 + bz * .14; } else if (k === 1 || k === 4) { x = back + (side ? 13 : 5); z = sg * (side ? 25 : 21) + bz * .06; }
      else if (k === 5) { x = Math.max(back + 10, X - 9); z = bz * .22; } else if (p.role === 'M') { x = X + (side ? 6 : 3); z = sg * 13 + bz * .15; if (Math.abs(z - bz) < 6 && Math.abs(x - X) < 7) x += 7; }
      else if (k === 9) { x = X + 22; z = cl(bz * .22, -7, 7); } else { x = X + (side ? 17 : 19); z = sg * (side ? 28.5 : 24); }
      x = cl(x, -44, k < 5 ? 20 : 47);
    } else {
      const line = cl(X - 18 - cl(X, 0, 30) * .35, -40, -3), sh = cl(bz * .36, -11, 11); // خط الدفاع مستقيم
      if (p.role === 'D') { x = line; z = sh + (k === 2 || k === 3 ? sg * 5.2 : sg * 17); } else if (p.role === 'M') { x = line + (k === 5 ? 11 : 15); z = sh * 1.1 + sg * 11.5; }
      else if (k === 9) { x = Math.max(line + 30, X - 4); z = bz * .25; } else { x = line + 20; z = sh * .8 + sg * 22; }
      if (p.role !== 'F') x = Math.min(x, Math.max(X + 3, -44 + (p.role === 'M' ? 6 : 0)));
      if (p.role === 'D') x = Math.max(x, -46);
    }
    return [cl(x, -47, 49) * d, cl(z, -31, 31)];
  }
  gkPos(p, bx, bz) { const d = this.dir[p.team], gx = -d * FL, dx = bx - gx, l = hyp(dx, bz) || 1, o = l > 60 ? 9 : l > 36 ? 2.4 + (l - 36) * .27 : cl(.7 + l * .055, .9, 2.4); return [gx + dx / l * o, cl(bz / l * o, -2.9, 2.9)]; } // بينصّف الزاوية بين الكورة والقايمين
  // ---------- الخطوة
  train(on, x, z, own) { // التدريب: اللاعبين بالقائمة بس هن اللي بالملعب
    this.dir = [1, -1]; this.setup('kickoff', 0, 0, 0); this.ph = 'play'; this.kind = 'open'; this.taker = -1; this.tr = { on, out: false, goal: false }; this.off = null; for (const p of this.P) { const q = on[p.i]; p.vx = p.vz = 0; if (q) { p.x = q[0]; p.z = q[1]; p.h = q[2] || 0; p.act = ''; } }
    Object.assign(this.b, { x, z, y: BR, vx: 0, vy: 0, vz: 0, cur: 0 }); this.own = own; this.poss = own > 10 ? 1 : 0; if (own >= 0) this.P[own].gain = this.t; this.H[0].c = 9; this.park();
  }
  park() { for (const p of this.P) if (!this.tr.on[p.i]) { p.x = p.team ? 60 : -60; p.z = 0; p.vx = p.vz = 0; p.act = 'fall'; p.at = 0; p.kick = null; } }
  step() {
    if (this.tr) { this.clock = 0; this.park(); if (this.tr.out || this.tr.goal) { this.t += DT; this.move(DT, true); this.ballTick(DT, true); return; } }
    const dt = DT; this.t += dt; this.pt += dt; if (this.duoFx > 0) this.duoFx -= dt; const ph = this.ph;
    if (ph === 'intro') { this.anims(dt); return; }
    if (ph === 'half' || ph === 'full' || ph === 'wait') { this.anims(dt); return; }
    if (ph === 'goal') { this.celebrate(dt); this.ballTick(dt, true); if (this.pt > 5.2) { this.ph = 'replay'; this.pt = 0; } return; }
    if (ph === 'replay') { if (this.pt > 9) this.afterGoal(); return; }
    if (ph === 'dead') { this.move(dt, true); this.ballTick(dt, true); if (this.pt > this.deadT) this.nextSet(); return; }
    if (ph === 'set') { this.kt += dt; this.setTick(dt); if (this.kind !== 'penalty') { this.brains(dt); this.move(dt, false, true); } else this.penMove(dt); return; }
    // لعب
    this.clock += dt; const S = this.stats; S[this.own >= 0 ? this.P[this.own].team : this.poss].poss += dt;
    this.humans(dt); this.brains(dt); this.move(dt); this.kicks(dt); this.ballTick(dt); this.contacts(dt);
    if (this.ph === 'play' && this.kind !== 'penalty') { const H = this.cfg.half; if (this.clock >= H * (this.halfN + 1)) { const d = this.dir[this.poss], X = this.b.x * d; if ((X < 22 && !this.shot) || this.clock > H * (this.halfN + 1) + 9) this.whistleHalf(); } }
    else if (this.ph === 'play' && this.kind === 'penalty' && this.pens) this.penWatch(dt);
  }
  whistleHalf() { this.ev('whistle', 2); if (this.halfN === 0) { this.ph = 'half'; this.pt = 0; } else this.finish(); }
  finish() { if (this.cfg.cup && this.score[0] === this.score[1] && !this.pens) { this.startPens(); return; } this.ph = 'full'; this.pt = 0; const w = this.winner(); for (const p of this.P) { p.kick = null; p.vx = p.vz = 0; p.act = w < 0 ? '' : p.team === w ? 'win' : 'sad'; p.at = this.r(); } this.ev('full', w); }
  winner() { let [a, b] = this.score; if (this.pens) { a = this.pens.s[0].filter(x => x).length; b = this.pens.s[1].filter(x => x).length; } return a > b ? 0 : b > a ? 1 : -1; }
  second() { if (this.ph !== 'half') return; this.halfN = 1; this.clock = this.cfg.half; this.dir = [-1, 1]; this.setup('kickoff', 1 - this.first, 0, 0); }
  start() { if (this.ph === 'intro') { this.setup('kickoff', this.first, 0, 0); this.ev('whistle', 0); } }
  skip() { if (this.ph === 'replay' || (this.ph === 'goal' && this.pt > 1.5)) { this.afterGoal(); } }
  afterGoal() { if (this.pens) return; this.setup('kickoff', 1 - this.scorT, 0, 0); if (this.clock >= this.cfg.half * (this.halfN + 1)) this.whistleHalf(); }
  dead(kind, team, x, z, T = 1.25) { if (this.ph !== 'play') return; if (this.tr) { this.tr.out = true; return; } this.ph = 'dead'; this.pt = 0; this.deadT = T; this.next = [kind, team, x, z]; this.shot = null; for (const p of this.P) { p.kick = null; p.buf = null; } if (this.own >= 0 && kind !== 'penalty') this.own = -1; this.hands = false; }
  nextSet() { const [k, t, x, z] = this.next; if (this.clock >= this.cfg.half * (this.halfN + 1) && k !== 'penalty' && k !== 'free' && k !== 'corner') { this.whistleHalf(); return; } this.setup(k, t, x, z); }
  celebrate(dt) { const s = this.P[this.scorer], w = this.scorT; for (const p of this.P) { if (p.act === 'fall' || p.act.startsWith('dive') || p.act === 'slide' || p.act === 'high') { this.anim1(p, dt); p.vx *= .92; p.vz *= .92; this.integ(p, dt); continue; } if (p.team === w && s && p.k) { if (p === s) { if (this.pt < .5) { p.act = ''; } const cx = this.b.x > 0 ? 47 : -47, cz = (p.z >= 0 ? 1 : -1) * 30, d = hyp(cx - p.x, cz - p.z); if (this.pt < 2.6 && d > 3 && p.act !== 'knees') this.steer(p, cx, cz, 6.6, dt); else { if (p.act !== 'knees' && p.act !== 'win') { p.act = this.celK ? 'knees' : 'win'; p.at = 0; if (this.celK) p.h = Math.atan2(cx - p.x, cz - p.z); } const f = p.act === 'knees' ? .955 : .85; p.vx *= f; p.vz *= f; } } else { const d = hyp(s.x - p.x, s.z - p.z); if (d > 2.6 + p.k * .22) this.steer(p, s.x, s.z, 6, dt); else { p.vx *= .85; p.vz *= .85; if (!p.act) { p.act = 'win'; p.at = this.r(); } p.h = Math.atan2(s.x - p.x, s.z - p.z); } } } else { if (this.pt > .4 && p.act !== 'sad') { p.act = 'sad'; p.at = this.r() * 2; } p.vx *= .9; p.vz *= .9; } this.integ(p, dt); this.anim1(p, dt); } this.apart(); }
  anims(dt) { for (const p of this.P) { p.vx *= .9; p.vz *= .9; this.anim1(p, dt); } }
  anim1(p, dt) { if (!p.act) return; p.at += dt; const n = p.act.replace(/M$/, ''), d = DUR[n]; if (d && p.at >= d) { if (n.startsWith('dive')) { const s = (p.act.endsWith('M') ? -1 : 1) * 1.05; p.x += Math.cos(p.h) * s; p.z -= Math.sin(p.h) * s; } p.act = ''; p.at = 0; } }
  steer(p, x, z, sp, dt) { const dx = x - p.x, dz = z - p.z, l = hyp(dx, dz) || 1; const v = Math.min(sp, l * 3); this.accel(p, dx / l * v, dz / l * v, dt); }
  accel(p, wx, wz, dt) { const s = hyp(p.vx, p.vz), w = hyp(wx, wz); const u = p.ctl, a = (w < .3 ? (u ? 11 : 9) : u ? (w < 5.5 ? 12.5 : 11.5 - s * .55) : 9.5 - s * .4) * dt; let dx = wx - p.vx, dz = wz - p.vz; const l = hyp(dx, dz), m = Math.min(a, l * (u ? 13 : 7) * dt); if (l > m) { dx *= m / l; dz *= m / l; } p.vx += dx; p.vz += dz; }
  integ(p, dt) { p.x += p.vx * dt; p.z += p.vz * dt; p.x = cl(p.x, -FL - 4, FL + 4); p.z = cl(p.z, -FW - 3.6, FW + 3.6); }
  face(p, h, dt, k = 11) { const d = wrap(h - p.h); p.h = wrap(p.h + cl(d, -k * dt, k * dt)); }
  // ---------- اللاعب البشري
  humans(dt) {
    const b = this.b, own = this.own >= 0 ? this.P[this.own] : null;
    for (const h of this.H) {
      h.sw -= dt; let p = this.P[h.c]; const mine = own && own.team === h.team;
      if (mine && own.i !== h.c && !this.human(own.i) && !(own.k === 0 && this.hands && this.H.some(o => o !== h && o.team === h.team && o.c === own.i))) { const o2 = this.H.find(o => o !== h && o.team === h.team); if (!o2 || hyp(p.x - own.x, p.z - own.z) <= hyp(this.P[o2.c].x - own.x, this.P[o2.c].z - own.z)) { h.c = own.i; p = own; } }
      if (!mine && p.k === 0 && !(this.own === p.i)) { h.c = this.free(h, b.x, b.z); p = this.P[h.c]; }
      if (!mine && h.sw < 0 && !this.shot) { // تبديل تلقائي لما تكون بعيد كتير
        const me = hyp(p.x - b.x, p.z - b.z), q = this.P[this.free(h, b.x, b.z)], d = hyp(q.x - b.x, q.z - b.z); if (q !== p && this.rcv !== p.i && me > d + 11 && !h.pr) { h.c = q.i; h.sw = 1.2; p = q; } }
      const st = hyp(h.x, h.z); h.idle = st < .15 ? h.idle + dt : 0;
      for (const e of h.q) this.command(h, this.P[h.c], e); h.q.length = 0; p = this.P[h.c];
      if (p.busy > 0 || p.act === 'slide' || p.act === 'fall') continue;
      const top = this.top(p), has = this.own === p.i; let sp = st < .15 ? 0 : (h.s ? top : 4.5) * Math.min(1, st + .1) * (has ? (h.s ? .96 : .97) : 1); let wx = 0, wz = 0; if (st > .15) { wx = h.x / st; wz = h.z / st; }
      if (this.hands && has) sp = 0;
      p.th = null;
      if (!has && this.own < 0 && (this.rcv === p.i || this.chase[p.team] === p.i)) { const I = this.rcv === p.i ? this.recv(p, wx * sp, wz * sp) : this.meet(p); if (I) { const dx = I[0] - p.x, dz = I[1] - p.z, l = hyp(dx, dz); const dot = l > .1 ? (dx * wx + dz * wz) / l : 1; const rc = this.rcv === p.i && I[2] < 2; if (st < .15 || rc || (dot > .15 && l > .5)) { const k = st < .15 || rc ? 1 : .65; const need = Math.min(top, l < .4 ? 0 : Math.max(I[2] < .5 ? 2.4 : 0, l / Math.max(.15, I[2]) * 1.12)); wx = wx * (1 - k) + (l > .1 ? dx / l : 0) * k; wz = wz * (1 - k) + (l > .1 ? dz / l : 0) * k; const n = hyp(wx, wz) || 1; wx /= n; wz /= n; sp = st < .15 ? need : Math.max(need, sp); if (l < 1) p.th = Math.atan2(b.x - p.x, b.z - p.z); } } }
      if (p.lunge > 0) p.lunge -= dt; if (!mine && own && p.lunge > 0 && hyp(b.x - p.x, b.z - p.z) < 2.4) { const ex = b.x + own.vx * .12 - p.x, ez = b.z + own.vz * .12 - p.z, m = hyp(ex, ez) || 1; wx = ex / m; wz = ez / m; sp = Math.min(top, 3 + m * 4); p.want = 1; p.th = Math.atan2(ex, ez); }
      else if (!mine && h.pr && own) { // ضغط: بيوقف بين الكورة والمرمى ويفتك
        const gx = -this.dir[p.team] * FL, ax = gx - own.x, az = -own.z, l = hyp(ax, az) || 1, d = hyp(own.x - p.x, own.z - p.z), k = d > 3.5 ? 1.5 : .6; const x = b.x + own.vx * .22 + ax / l * k, z = b.z + own.vz * .22 + az / l * k, ex = x - p.x, ez = z - p.z, m = hyp(ex, ez) || 1; const f = st < .15 ? 1 : .75; if (h.pr > 1) p.stam = Math.max(0, p.stam - dt * .02); wx = wx * (1 - f) + ex / m * f; wz = wz * (1 - f) + ez / m * f; sp = Math.min(top, Math.max(m * 4, d > 2.5 ? top : 4)); p.want = 1; if (d < 3) p.th = Math.atan2(b.x - p.x, b.z - p.z);
      } else { p.want = 0;
        if (h.idle > .3 && this.ph === 'play' && !has && this.rcv !== p.i && this.chase[p.team] !== p.i && p.gx !== undefined) { // تارك العصا: لاعبك بيتمركز صح لحاله بدل ما يوقف
          let x = p.gx, z = p.gz, v = 5.4; if (!mine && own && own.k && hyp(own.x - p.x, own.z - p.z) < 14) { const gx = -this.dir[p.team] * FL, ax = gx - own.x, az = -own.z, l = hyp(ax, az) || 1; x = own.x + own.vx * .3 + ax / l * 2.6; z = own.z + own.vz * .3 + az / l * 2.6; v = Math.min(top, 6.6); p.th = Math.atan2(b.x - p.x, b.z - p.z); }
          const ex = x - p.x, ez = z - p.z, m = hyp(ex, ez) || 1; wx = ex / m; wz = ez / m; sp = m < .5 ? 0 : Math.min(v, .8 + m * 1.1); } }
      if (has && !this.hands) { if ((h.at = (h.at || 0) - dt) <= 0) { h.at = .1; const q = this.pick(p, st > .2 ? Math.atan2(h.x, h.z) : p.h, 10, false); h.aim = q ? q.i : -1; const dg = hyp(this.dir[p.team] * FL - p.x, p.z); h.gz = dg < 34 ? this.aimShot(p, h.x, h.z) : null; } } else h.gz = null, h.aim = this.rcv >= 0 && this.P[this.rcv].team === h.team ? this.rcv : -1;
      if (h.s && sp > 6) p.stam = Math.max(0, p.stam - dt * .035); p.wx = wx * sp; p.wz = wz * sp; p.ctl = 1;
    }
  }
  command(h, p, e) {
    const [, t, pw = 0] = e, b = this.b, has = this.own === p.i, mine = has || (this.own >= 0 && this.P[this.own].team === h.team) || (this.own < 0 && (this.rcv >= 0 ? this.P[this.rcv].team === h.team : this.poss === h.team));
    if (t === 'W') { if (this.own === p.i) return; let best = null, m = 1e9; for (const q of this.P) { if (q.team !== h.team || q.k === 0 || q.i === h.c || this.human(q.i) || q.act === 'fall') continue; const gx = -this.dir[q.team] * FL; const d = hyp(q.x - b.x, q.z - b.z) - (Math.abs(q.x - gx) < Math.abs(b.x - gx) ? 3 : 0) + (q.i === h.prev && h.sw > 0 ? 8 : 0); if (d < m) { m = d; best = q; } } if (best) { h.prev = h.c; h.c = best.i; h.sw = 1.6; } return; }
    if (t === 'L') { if (p.busy <= 0 && !p.act && !has) this.slide(p, h); return; }
    if (t === 'K') { if (has && !this.hands && p.busy <= 0 && !p.kick) this.skill(p, pw > 8 ? null : pw); return; }
    if (t === 'G') { if (!has && p.busy <= 0 && !p.act) p.lunge = .38; return; }
    if (has) { if (p.kick || p.busy > 0) return; this.humanKick(h, p, t, pw); return; }
    if (mine || hyp(p.x - b.x, p.z - b.z) < 7) p.buf = { t, pw, x: h.x, z: h.z, at: this.t, h };
  }
  // مهارات: كبسة = لفّة حول الكورة، سحبة لقدام = دفشة طويلة، لجنب = تمويه وقطع، لورا = سحب الكورة ولفّة
  skill(p, a) {
    if (this.t < (p.skT || 0) || p.stam < .06) return false; const b = this.b, r = a === null ? 0 : wrap(a - p.h), sp = hyp(p.vx, p.vz); p.skT = this.t + 1.6; p.stam = Math.max(0, p.stam - .07);
    if (a !== null && Math.abs(r) < .6) { b.vx = Math.sin(a) * 12.5; b.vz = Math.cos(a) * 12.5; this.own = -1; p.noball = .28; this.rcv = p.i; p.boost = .9; p.tc = null; this.pathT = -1; this.ev('touch', p.i); return true; }
    const k = a === null ? 'spin' : Math.abs(r) > 2.3 ? 'drag' : r > 0 ? 'step' : 'stepM', T = SKT[k], e = k === 'spin' ? p.h : k === 'drag' ? a : p.h + Math.sign(r) * Math.min(1.25, Math.abs(r)), v = k === 'spin' ? cl(sp, 3.6, 5.4) : k === 'drag' ? 3.2 : cl(sp, 4.2, 6.2), side = k === 'spin' ? (this.r() < .5 ? -1 : 1) * .55 : 0;
    p.sk = { k, t: 0, T, h0: p.h, a: e, vx: p.vx, vz: p.vz, ex: Math.sin(e) * v, ez: Math.cos(e) * v, px: Math.cos(p.h) * side, pz: -Math.sin(p.h) * side }; p.busy = T; p.act = k; p.at = 0; p.th = null;
    const s = p.sk, X = p.x + (s.vx + s.ex) / 2 * T + s.px, Z = p.z + (s.vz + s.ez) / 2 * T + s.pz; p.tc = { sk: 1, t: 0, T, f: 0, x0: b.x, z0: b.z, x1: X + Math.sin(e) * .5, z1: Z + Math.cos(e) * .5, wx: s.ex, wz: s.ez };
    for (const o of this.P) if (o.team !== p.team && o.k && !o.act) { const d = hyp(o.x - p.x, o.z - p.z); if (d < 2.7 && d > .7 && Math.abs(wrap(Math.atan2(o.x - p.x, o.z - p.z) - s.h0)) < 1.2) { const q = this.aiTeam(o.team) ? this.diff(o.team).tackle : .5; if (this.r() > q * (d < 1.1 || d > 2.3 ? 1.5 : .95)) { o.cool = Math.max(o.cool, .7); o.busy = Math.max(o.busy, .3); } } } // المدافع اللي قدّامه بينخدع
    this.ev('skill', p.i); return true;
  }
  humanKick(h, p, t, pw) {
    const sx = h.x, sz = h.z, st = hyp(sx, sz), a = st > .2 ? Math.atan2(sx, sz) : p.h; const d = this.dir[p.team];
    if (this.hands && 'SFHOU'.includes(t)) { this.loft(p, p.x + Math.sin(a) * 1 + d * 48, cl(p.z + Math.cos(a) * 18, -28, 28), -1); return; }
    if (t === 'S' || t === 'F' || t === 'H') { const dg = hyp(d * FL - p.x, p.z); if (dg > 48) { this.loft(p, p.x + Math.sin(a) * (24 + pw * 26), p.z + Math.cos(a) * (24 + pw * 26), -1); return; } this.shoot(p, this.aimShot(p, sx, sz), pw, false, t); return; }
    const X = p.x * d, wide = X > 30 && Math.abs(p.z) > 14; if (t === 'O' || (t === 'P' && wide && pw > .45)) { if (t === 'O') pw = Math.max(pw, .15); if (wide) { this.cross(p, pw); return; } const q = this.pick(p, a, 20 + pw * 28, true); if (q) { const T = 1; this.loft(p, q.x + q.vx * T, q.z + q.vz * T, q.i); } else this.loft(p, p.x + Math.sin(a) * (18 + pw * 26), p.z + Math.cos(a) * (18 + pw * 26), -1); return; }
    if (t === 'T' || t === 'U') { this.through(p, a, pw, t === 'U'); return; }
    const q = this.pick(p, a, 10 + pw * 26, false); if (q) this.pass(p, q, 0); else { const D = 10 + pw * 18; this.ground(p, p.x + Math.sin(a) * D, p.z + Math.cos(a) * D, -1, 3); }
  }
  aimShot(p, sx, sz) { // وين رايحة التسديدة بعرض المرمى: من -1 لـ 1
    if (Math.abs(sz) > .3) return Math.sign(sz) * (.62 + .38 * cl((Math.abs(sz) - .3) / .45, 0, 1)); const g = this.P[(1 - p.team) * 11], d = this.dir[p.team] * FL, k = (g.x - p.x) / ((d - p.x) || 1), at = p.z + (g.z - p.z) / (k || 1); return at > 0 ? -.9 : .9;
  }
  // كم ثانية بتسبق الكورة أقرب خصم على طول خط التمريرة. تحت الصفر يعني بتنقطع
  safe(team, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, D = hyp(dx, dz) || 1, T = left(D); let m = 3; for (const o of this.P) { if (o.team === team || o.act === 'fall') continue; const ox = o.x + o.vx * .2, oz = o.z + o.vz * .2; if (hyp(ox - ax - dx * .5, oz - az - dz * .5) > D * .5 + 14) continue; const n = Math.max(4, Math.min(9, Math.ceil(D / 3))); for (let k = 1; k <= n; k++) { const f = k / n, e = Math.max(0, hyp(ax + dx * f - ox, az + dz * f - oz) - .6) / 6.4 + .13 - (T - left(D * (1 - f))); if (e < m) m = e; } } return m; }
  pick(p, a, want, long) { let best = null, m = 1e9; for (const q of this.P) { if (q.team !== p.team || q === p || q.act === 'fall' || (q.k === 0 && Math.abs(q.x - p.x) > 25)) continue; const dx = q.x + q.vx * .35 - p.x, dz = q.z + q.vz * .35 - p.z, l = hyp(dx, dz); if (l < 2.5 || l > 62) continue; const e = Math.abs(wrap(Math.atan2(dx, dz) - a)); if (e > (l < 9 ? 1.0 : .75)) continue; let op = 9; for (const o of this.P) if (o.team !== p.team && o.act !== 'fall') op = Math.min(op, hyp(o.x - q.x, o.z - q.z)); const mg = long ? 1 : this.safe(p.team, p.x, p.z, q.x + q.vx * .4, q.z + q.vz * .4); const s = e * 22 + Math.abs(l - want) * (long ? .8 : .3) - (this.human(q.i) ? 3 : 0) + (this.isOff(q) ? 16 : 0) + (q.k === 0 ? 14 : 0) + (long ? 0 : cl(.25 - mg, 0, .8) * 14) + Math.max(0, 3 - op) * 1.5; if (s < m) { m = s; best = q; } } return best; }
  // ---------- أنواع الركلات
  begin(p, act, delay, fn) { const m = p.foot < 0 ? 'M' : ''; if (this.hands) { this.hands = false; p.act = act + m; } else p.act = act + m; p.at = Math.max(0, EV[act] - delay); p.kp = null; if (HIT[act] && this.own === p.i) { const b = this.b, a = p.th === null || p.th === undefined ? p.h : p.th, q = Math.min(.45, hyp(b.vx, b.vz) * delay * .5), l = hyp(b.vx, b.vz) || 1, X = b.x + b.vx / l * q, Z = b.z + b.vz / l * q, s = p.foot < 0 ? 1 : -1, S = Math.sin(a), C = Math.cos(a), [sd, fw] = HIT[act]; const x = X - S * fw - C * sd * s, z = Z - C * fw + S * sd * s, D = hyp(x - p.x, z - p.z); if (D / delay > 6.2) { delay += Math.min(.16, D / 6.2 - delay); p.at = Math.max(0, EV[act] - delay); } p.kp = [x, z, X, Z]; } p.kick = { t: delay, fn }; p.busy = delay + (act === 'shot' ? .34 : .16); p.buf = null; }
  err(p, base) { let pr = 0; for (const q of this.P) if (q.team !== p.team) { const d = hyp(q.x - p.x, q.z - p.z); if (d < 2.6) pr += (2.6 - d) / 2.6; } const D = this.aiTeam(p.team) ? this.diff(p.team).pass : .55; const g = (this.r() + this.r() + this.r() - 1.5) / 1.5; return g * base * D * (1.35 - p.pa) * (1 + Math.min(1.5, pr) * .7); }
  pass(p, q, lead = 0) { this.faceTo(p, q.x, q.z); this.begin(p, 'pass', .16, () => { let x = q.x, z = q.z, T = 0; for (let i = 0; i < 3; i++) { const d = hyp(x - this.b.x, z - this.b.z); T = d / (rollSpeed(d, 5.4) * .74); x = cl(q.x + q.vx * T * .8, -FL + 1, FL - 1); z = cl(q.z + q.vz * T * .8, -FW + 1, FW - 1); } this.rollTo(p, x, z, q.i, 5.4); }); }
  ground(p, x, z, i, end) { this.faceTo(p, x, z); this.begin(p, 'pass', .16, () => this.rollTo(p, x, z, i, end)); }
  rollTo(p, x, z, i, end) { const b = this.b; let dx = x - b.x, dz = z - b.z, d = hyp(dx, dz) || 1; const v = rollSpeed(d, end), a = Math.atan2(dx, dz) + this.err(p, .11); this.launch(p, { vx: Math.sin(a) * v, vy: d > 16 ? .9 : .2, vz: Math.cos(a) * v, cur: 0 }, 'pass', i); this.rx = b.x + Math.sin(a) * d; this.rz = b.z + Math.cos(a) * d; }
  // تمريرة بالمساحة: أحسن نقطة قدّام الراكض بيوصلها قبل المدافعين والحارس، وكم ثانية بيسبقهم
  space(p, q, want) { const d = this.dir[p.team]; let best = null; for (const L of [5, 8, 11, 15, 19]) { const x = q.x + d * L, z = q.z + (q.vz * .4) - Math.sign(q.z) * (Math.abs(q.z) > 12 ? L * .18 : 0); if (x * d > FL - 6 || Math.abs(z) > FW - 2) continue; const D = hyp(x - p.x, z - p.z); if (D > 46) break; const tb = .11 + Math.max(0, left(D) * .92), tq = Math.max(tb, hyp(x - q.x, z - q.z) / 7.1 + .1); let m = 9; for (const o of this.P) if (o.team !== p.team && o.act !== 'fall') m = Math.min(m, Math.max(0, hyp(x - o.x - o.vx * .3, z - o.z - o.vz * .3) - .8) / 6.7 + .3 - tq); const s = this.safe(p.team, p.x, p.z, x, z), v = Math.min(m, s + .15); const w = Math.min(v, .5) - Math.abs(L - want) * .02; if (!best || w > best.w) best = { x, z, v, w, L }; } return best; }
  through(p, a, pw, high) { let best = null, m = 1e9; const d = this.dir[p.team]; for (const q of this.P) { if (q.team !== p.team || q === p || q.k === 0 || q.act === 'fall') continue; const T = 8 + pw * 10, x = q.x + d * T, z = q.z, dx = x - p.x, dz = z - p.z, l = hyp(dx, dz), e = Math.abs(wrap(Math.atan2(dx, dz) - a)); if (e > .8 || l > 50) continue; const s = e * 24 + l * .15 - q.x * d * .12 + (this.isOff(q) ? 10 : 0); if (s < m) { m = s; best = q; } } if (!best) { const D = 14 + pw * 16; this.ground(p, p.x + Math.sin(a) * D, p.z + Math.cos(a) * D, -1, 2); return; } const q = best, L = 6.5 + pw * 11, sp = this.space(p, q, L); const x = sp ? sp.x : cl(q.x + d * L + q.vx * .3, -FL + 3, Math.abs(q.z) < 14 ? FL - 11.5 : FL - 5), z = sp ? sp.z : cl(q.z + q.vz * .5, -FW + 2, FW - 2); let blocked = 0; for (const o of this.P) if (o.team !== p.team && this.lane(p.x, p.z, x, z, o.x, o.z) < 1.4) blocked++; q.run = 2.2; if (high || blocked > 0 && hyp(x - p.x, z - p.z) > 20) this.loft(p, x, z, q.i); else this.ground(p, x, z, q.i, 2.6); }
  loft(p, x, z, i) { this.faceTo(p, x, z); x = cl(x, -FL + 1.5, FL - 1.5); z = cl(z, -FW + 1.5, FW - 1.5); this.begin(p, 'drive', .20, () => { const b = this.b, d = hyp(x - b.x, z - b.z), e = this.err(p, .1), T = .62 + d * .031; const c = Math.cos(e), s = Math.sin(e), dx = x - b.x, dz = z - b.z; const X = b.x + dx * c + dz * s, Z = b.z + dz * c - dx * s; this.launch(p, aim(b, X, .3, Z, T), 'loft', i); this.rx = X; this.rz = Z; }); }
  cross(p, pw) { const d = this.dir[p.team]; let best = null, m = -1e9; for (const q of this.P) { if (q.team !== p.team || q === p || q.k === 0) continue; const X = q.x * d; if (X < 32 || Math.abs(q.z) > 13) continue; let o = 9; for (const e of this.P) if (e.team !== p.team && e.k) o = Math.min(o, hyp(e.x - q.x, e.z - q.z)); const s = o + (X - 34) * .25 + (this.human(q.i) ? 4 : 0); if (s > m) { m = s; best = q; } } const x = best ? cl((best.x + best.vx * 1.0) * d, 36, FL - 5.6) * d : d * (FL - 9), z = best ? cl(best.z + best.vz * .8, -8, 8) : -Math.sign(p.z) * (2 + pw * 4); this.faceTo(p, x, z); this.begin(p, 'drive', .20, () => { const b = this.b, l = hyp(x - b.x, z - b.z), e = this.err(p, 2.2); this.launch(p, aim(b, x + e * .6, 1.75, z + e, .62 + l * .027, 0), 'cross', best ? best.i : -1); this.rx = x; this.rz = z; }); }
  // اتجاه: -1..1 عرض المرمى، قوة 0..1
  shoot(p, side, pw, head, kind) { // F مقوّسة بهدوء، H ساقطة فوق الحارس
    const d = this.dir[p.team], b = this.b, dg = hyp(d * FL - p.x, p.z); this.faceTo(p, d * FL, 0); const go = () => {
      const gk = this.P[(1 - p.team) * 11]; let s = side; if (s === null) s = gk.z > 0 ? -.86 : .86; const ai = this.aiTeam(p.team), D = ai ? this.diff(p.team).shot : .92; const duo = this.duoOn && !ai && this.duo >= 1;
      const g = () => (this.r() + this.r() + this.r() - 1.5) / 1.5; let pr = 0; for (const q of this.P) if (q.team !== p.team && q.k) { const e = hyp(q.x - p.x, q.z - p.z); if (e < 2.4) pr += (2.4 - e) / 2.4; } const turn = Math.abs(wrap(Math.atan2(d * FL - p.x, -p.z) - p.h)); const k = duo ? .35 : D * (1.5 - p.sh) * (1 + Math.min(1.4, pr) * .55 + turn * .35) * (.55 + dg / 26);
      const over = Math.max(0, pw - .82) * 7; let z = s * (GW - .62) + g() * 4.3 * k, y = (head ? .5 + this.r() * 1.2 : .25 + Math.pow(pw, 1.4) * 1.95) + g() * .95 * k + over * (duo ? .2 : .55 + this.r() * .6); y = Math.max(.12, y); if (kind === 'F') { z = s * (GW - .5) + g() * 2.6 * k; y = Math.max(.2, .5 + pw * 1.3 + g() * k); } else if (kind === 'H') { z = z * .75; y = 1.0 + pw * .9 + g() * .8 * k; } const sp = kind === 'H' ? 11.5 + dg * .16 : kind === 'F' ? 18.5 + pw * 5 : head ? 13 + p.jm * 2 : (18.5 + pw * 11.5 + p.sh * 2) * (duo ? 1.15 : 1), cur = kind === 'F' && dg > 9 ? (s > 0 ? 1 : -1) * d * .5 : head || kind === 'H' || dg < 13 ? 0 : (s > 0 ? 1 : -1) * d * (duo ? .5 : .16 + this.r() * .16) * (pw < .75 ? 1 : .4); const v = aim(b, d * FL, y, z, hyp(d * FL - b.x, z - b.z) / sp, cur);
      this.stats[p.team].shots++; this.launch(p, v, duo ? 'duo' : 'shot', -1); this.shot = { t: 0, team: p.team, by: p.i, z, y, on: Math.abs(z) < GW && y < GH, duo, done: false, lag: this.r() * .16, d0: dg, rq: .8 + this.r() * .32, react: this.diff(1 - p.team) && (this.aiTeam(1 - p.team) ? this.diff(1 - p.team).react : ai ? .2 : .3), e: g() }; if (this.shot.on) this.stats[p.team].on++; if (duo) { this.duo = 0; this.duoOn = false; this.duoFx = 1.6; }
    };
    if (head) go(); else this.begin(p, 'shot', .25, go);
  }
  launch(p, v, type, to) {
    const b = this.b; Object.assign(b, { vx: v.vx, vy: v.vy, vz: v.vz, cur: v.cur || 0 }); if (b.y < BR + .03) b.y = BR + .03; this.own = -1; this.hands = false; p.noball = .42; this.last = p.team; this.lastP = p.i; this.rcv = to; this.pathT = -1; const isP = type !== 'shot' && type !== 'duo' && type !== 'clear' && type !== 'touch'; this.lastK = { by: p.i, team: p.team, type, to, t: this.t, done: !isP }; if (isP) this.stats[p.team].pass++;
    this.off = null; if (isP && this.kind0 !== 'throw' && this.kind0 !== 'corner' && this.kind0 !== 'goalkick') { const L = []; for (const q of this.P) if (q.team === p.team && q !== p && this.isOff(q)) L.push(q.i); if (L.length) this.off = L; } this.kind0 = null;
    this.ev(type === 'shot' || type === 'duo' ? type : type === 'pass' ? 'pass' : 'kick', p.i);
    const h = this.human(p.i); if (h && to >= 0 && !this.human(to)) { h.c = to; h.sw = .6; }
  }
  isOff(q) { if (this.tr) return false; const d = this.dir[q.team], X = q.x * d; if (X < .5 || X < this.b.x * d + .2) return false; let a = -99, c = -99; for (const o of this.P) if (o.team !== q.team) { const v = o.x * d; if (v > a) { c = a; a = v; } else if (v > c) c = v; } return X > c + .35; }
  faceTo(p, x, z) { p.th = Math.atan2(x - p.x, z - p.z); }
  kicks(dt) { for (const p of this.P) { if (p.busy > 0) p.busy -= dt; if (p.noball > 0) p.noball -= dt; if (p.cool > 0) p.cool -= dt; if (p.boost > 0) p.boost -= dt; if (p.run > 0) p.run -= dt; if (p.wall > 0) p.wall -= dt; if (p.kick) { p.kick.t -= dt; if (p.th !== null && p.th !== undefined) this.face(p, p.th, dt, Math.max(13, Math.abs(wrap(p.th - p.h)) / Math.max(.05, p.kick.t))); if (p.kick.t <= 0) { const k = p.kick; p.kick = null; if (this.own === p.i) k.fn(); } } } }
  slide(p, h) { const b = this.b, st = h ? hyp(h.x, h.z) : 0; const T = .3; let a = Math.atan2(b.x + b.vx * T - p.x, b.z + b.vz * T - p.z); if (st > .3) { const s = Math.atan2(h.x, h.z); a = Math.abs(wrap(a - s)) < .9 ? a : s; } p.h = a; p.act = 'slide'; p.at = 0; p.busy = 1.5; p.sl = { hit: false, foul: false }; const v = Math.max(7.6, Math.min(9, hyp(p.vx, p.vz) + 1.5)); p.vx = Math.sin(a) * v; p.vz = Math.cos(a) * v; this.ev('slide', p.i); }
  // ---------- الذكاء
  predict() { if (this.t - this.pathT < .1 && this.pathT >= 0) return; this.pathT = this.t; const q = { ...this.b }; this.path.length = 0; for (let i = 0; i <= 50; i++) { this.path.push([q.x, q.y, q.z]); for (let k = 0; k < 4; k++) stepBall(q, .02); } for (const p of this.P) p.mt = null; }
  meet(p) { if (this.own >= 0) return null; if (this.pathT < 0 || !this.path.length) this.predict(); if (p.mt && p.mt[3] === this.pathT) return p.mt; const top = this.top(p) * .93, P = this.path; let r = null; for (let i = 0; i < P.length; i++) { const [x, y, z] = P[i], t = i * .08; if (y > (p.k === 0 ? 2.3 : 1.7)) continue; if (Math.abs(x) > FL + 1 || Math.abs(z) > FW + 1) break; const d = Math.max(0, hyp(x - p.x - p.vx * .12, z - p.z - p.vz * .12) - .55); if (d <= top * Math.max(0, t - .22) + .15) { r = [x, z, t, this.pathT, y]; break; } } if (!r) { const e = P[P.length - 1]; r = [cl(e[0], -FL, FL), cl(e[2], -FW, FW), 4 + hyp(e[0] - p.x, e[2] - p.z) / top, this.pathT, 0]; } return p.mt = r; }
  // المستلم ما بيركض دايماً باتجاه الممرّر: بيختار نقطة على طريق الكورة بتناسب وين بدو يروح، إذا ما في خصم بيسبقه
  recv(p, wx, wz) {
    const I = this.meet(p); if (!I || I[4] > .6) return I; const P = this.path, top = this.top(p) * .9; let r = I, m = 1e9; const op = this.P.filter(o => o.team !== p.team && o.act !== 'fall');
    for (let i = Math.max(0, Math.floor(I[2] / .08)); i < P.length; i++) { const [x, y, z] = P[i], t = i * .08; if (Math.abs(x) > FL - 1 || Math.abs(z) > FW - 1 || t > I[2] + 1.8) break; if (y > .6) continue; let ok = true; for (const o of op) if (hyp(x - o.x - o.vx * .3, z - o.z - o.vz * .3) - 1 < 7 * Math.max(0, t - .1) + .3) { ok = false; break; } if (!ok) break; const d = hyp(x - p.x, z - p.z); if (d - .5 > top * t) continue; const s = hyp(x - p.x - wx * t, z - p.z - wz * t) + t * .5; if (s < m) { m = s; r = [x, z, t, I[3], y]; } }
    return r;
  }
  lane(ax, az, bx, bz, px, pz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1, t = cl(((px - ax) * dx + (pz - az) * dz) / l, 0, 1); return hyp(ax + dx * t - px, az + dz * t - pz) + (t < .04 ? 3 : 0) - t * 1.2; }
  chase = [-1, -1];
  brains(dt) {
    const b = this.b, P = this.P, own = this.own >= 0 ? P[this.own] : null; if (this.own < 0) { this.predict(); for (const t of [0, 1]) { let m = 1e9, q = -1; for (const p of P) if (p.team === t && p.act !== 'fall' && p.act !== 'slide' && (p.k || Math.abs(b.x + this.dir[t] * FL) < 17)) { const e = this.meet(p)[2] + (p.i === this.rcv ? -.25 : 0) + (p.k === 0 ? .15 : 0); if (e < m) { m = e; q = p.i; } } this.chase[t] = q; this['ct' + t] = m; } } else this.chase = [-1, -1];
    if (own) this.poss = own.team;
    // خط الدفاع والضاغطين
    if (!this.mk || this.t - this.mk > .2) { this.mk = this.t; for (const t of [0, 1]) this.plan(t, own); }
    for (const p of P) {
      if (p.k === 0) { this.keeper(p, dt); continue; } if (this.human(p.i) && this.ph === 'play') continue; p.ctl = 0; p.want = 0;
      if (this.ph === 'set' && p.i === this.taker) { p.wx = p.wz = 0; continue; }
      if (p.busy > 0 || p.act === 'slide' || p.act === 'fall') { p.wx = p.wz = 0; continue; }
      const D = this.aiTeam(p.team) ? this.diff(p.team) : DIFF[2], top = this.top(p);
      if (own === p) { this.carry(p, D, dt, top); continue; }
      if (this.own < 0 && this.ph === 'play' && this.chase[p.team] === p.i && !(this.rcv >= 0 && this.rcv !== p.i && P[this.rcv].team === p.team && this.human(this.rcv))) { const I = this.rcv === p.i ? this.recv(p, p.run > 0 ? this.dir[p.team] * 5 : 0, 0) : this.meet(p), dx = I[0] - p.x, dz = I[1] - p.z, l = hyp(dx, dz) || 1; const early = I[2] > .5 && l < 1.2; const K = this.lastK; if (K && K.team !== p.team && this.t - K.t < D.react * 2.2 && l > 1.5) { continue; } const v = l < .25 ? 0 : Math.min(top, early ? 3 : Math.max(4.5, l / Math.max(.12, I[2] - .05) * 1.1)); p.wx = dx / l * v; p.wz = dz / l * v; p.th = l < 2 ? Math.atan2(b.x - p.x, b.z - p.z) : null; continue; }
      let x = p.gx, z = p.gz, v; if (p.press && own) { const gx = -this.dir[p.team] * FL, ax = gx - own.x, az = -own.z, l = hyp(ax, az) || 1, k = p.press === 1 ? .55 : 4.2; x = b.x + own.vx * .3 + ax / l * k; z = b.z + own.vz * .3 + az / l * k; p.want = p.press === 1 ? 1 : 0; }
      const dx = x - p.x, dz = z - p.z, l = hyp(dx, dz) || 1; v = l < .6 ? 0 : p.hard > this.t && p.press ? Math.min(top, 5 + l * 1.6) : p.press === 1 ? Math.min(top, 3.5 + l * 1.6) : p.run > 0 ? top * .98 : l > 7 ? top * .9 : Math.min(5.6, 1.1 + l * .85); p.wx = dx / l * v; p.wz = dz / l * v; p.th = (l < 3 && !p.run && (v < .7 || hyp(b.x - p.x, b.z - p.z) < 9)) || p.press === 1 && l < 2.5 ? Math.atan2(b.x - p.x, b.z - p.z) : null;
      if (p.press === 1 && own && p.want && this.aiTeam(p.team) && p.cool <= 0 && !p.act) { const d = hyp(b.x - p.x, b.z - p.z); if (d < 2.6 && d > 1.3 && this.r() < dt * .16 * D.bold && own.k) { this.slide(p, null); p.cool = 4; } }
    }
  }
  plan(t, own) {
    const P = this.P, b = this.b, d = this.dir[t], att = this.poss === t, D = this.aiTeam(t) ? this.diff(t) : DIFF[2]; const me = P.filter(p => p.team === t && p.k), op = P.filter(p => p.team !== t); for (const p of me) p.press = 0;
    const line = this.lineX(t); let runs = 0, nd = 99; for (const p of me) if (p.run > 0) runs++; if (own) for (const o of op) nd = Math.min(nd, hyp(o.x - own.x, o.z - own.z)); // آخر مدافع للخصم بمحور هجومنا
    for (const p of me) { const a = this.anchor(p, b.x, b.z, att); let X = a[0] * d, z = a[1];
      if (att) {
        if (p.run > 0) { X = Math.max(line - .9, b.x * d - 1); z = p.z * .85; if (this.rcv === p.i) { X = this.rx * d; z = this.rz; } }
        else { X = Math.min(X, Math.max(line - .9, b.x * d - 1)); if (own && own !== p) { // كل لاعب بيدوّر حوالين مكانه عنقطة مفتوحة الكورة بتوصلها، وبيضل فيها طول ما هي منيحة
            const cap = Math.max(line - .9, b.x * d - 1); let bs = -1e9, bx = X, bz = z; for (let i = -1; i < 9; i++) { let x1 = X, z1 = z; if (i < 0) { if (p.sx === undefined) continue; x1 = p.sx; z1 = p.sz; if (hyp(x1 - X, z1 - z) > 6) continue; } else if (i) { const A = i * Math.PI / 4; x1 += Math.sin(A) * 4; z1 += Math.cos(A) * 4; } x1 = Math.min(x1, cap); if (Math.abs(z1) > FW - 1.5) continue; const L = hyp(own.x - x1 * d, own.z - z1); let q = 9; for (const o of op) if (o.k) q = Math.min(q, hyp(o.x - x1 * d, o.z - z1)); for (const o of me) if (o !== p) q = Math.min(q, hyp(o.x - x1 * d, o.z - z1) * .8 + 1); let v = Math.min(q, 7) * .28 - hyp(x1 - X, z1 - z) * .16 + (i < 0 ? .55 : 0) - Math.max(0, 9 - L) * .35; if (L > 9 && L < 19) v += .45; if (L < 28) v += cl(this.safe(t, b.x, b.z, x1 * d, z1), -.3, .5) * 2.2; if (v > bs) { bs = v; bx = x1; bz = z1; } } X = bx; z = bz; p.sx = bx; p.sz = bz; }
          if (own && !runs && nd > 1.6 && this.t > (this['rn' + t] || 0) && (p.role === 'F' || p.k > 5) && p.x * d > line - 14 && p.x * d < line && b.x * d > -28 && b.x * d < line + 4 && hyp(p.x - b.x, p.z - b.z) < 34) { p.run = 1.8; runs++; this['rn' + t] = this.t + 2.6 - D.bold * 1.5; } }
        if (b.x * d > 30 && Math.abs(b.z) > 13 && (p.k === 9 || p.k === 7 || p.k === 6 || (b.z > 0 ? p.k === 8 : p.k === 10))) { const o = { 9: [8, -1.5], 7: [13, 3], 6: [15, -4], 8: [7, -5], 10: [7, 5] }[p.k]; X = Math.min(FL - o[0], Math.max(line, b.x * d - 1)); z = o[1] + Math.sin(this.t * .7 + p.k) * 2; }
      } p.gx = cl(X, -48, FL - 3) * d; p.gz = cl(z, -32.5, 32.5); }
    if (!att) {
      if (own) { const gx = -d * FL; const s = me.filter(p => !this.human(p.i) && p.act !== 'fall').map(p => [hyp(p.x - b.x - own.vx * .4, p.z - b.z - own.vz * .4) + (Math.abs(p.x - gx) > Math.abs(b.x - gx) + 1 ? 5 : 0), p]).sort((a, c) => a[0] - c[0]); const hp = this.H.some(h => h.team === t && hyp(P[h.c].x - b.x, P[h.c].z - b.z) < 7); const far = b.x * d > 24 && !this.aiTeam(t) ? 0 : 1; const two = this.H.some(h => h.team === t && h.pr > 1); if (s[0] && (far || two || s[0][0] < 8)) s[0][1].press = two ? 1 : hp || (!this.aiTeam(t) && b.x * d > -30) ? 2 : 1; if (two && s[0]) { s[0][1].hard = this.t + .4; if (s[1] && s[1][0] < 24) { s[1][1].press = 2; s[1][1].hard = this.t + .4; } } if (s[1] && s[1][0] < 16 && D.press > 1 && !hp && !two) s[1][1].press = 2; }
      // رقابة: كل مهاجم خطير إله مدافع بينه وبين المرمى
      const used = new Set(), gx = -d * FL; const th = op.filter(o => o.k && o !== own && hyp(o.x - gx, o.z) < 36).sort((a, c) => hyp(a.x - gx, a.z) - hyp(c.x - gx, c.z)); for (const o of th.slice(0, 6)) { let q = null, m = 8.5; for (const p of me) { if (p.press || used.has(p.i) || p.role === 'F' || this.human(p.i)) continue; const l = hyp(p.gx - o.x, p.gz - o.z) * .6 + hyp(p.x - o.x, p.z - o.z) * .4; if (l < m) { m = l; q = p; } } if (q) { used.add(q.i); const ax = gx - o.x, az = -o.z, l = hyp(ax, az) || 1, k = 1.3 + Math.min(3, hyp(o.x - b.x, o.z - b.z) * .07); const near = cl(1.25 - (hyp(o.x - gx, o.z) - 12) / 24, .25, 1), w = (this.aiTeam(t) ? .35 + D.mark : .8) * near; q.gx = q.gx * (1 - w * .8) + (o.x + ax / l * k + o.vx * .3) * w * .8; q.gz = q.gz * (1 - w) + (o.z + az / l * k + o.vz * .3) * w; } }
    }
  }
  lineX(t) { const d = this.dir[t]; let a = -99, c = -99; for (const o of this.P) if (o.team !== t) { const v = o.x * d; if (v > a) { c = a; a = v; } else if (v > c) c = v; } return Math.max(0, c); }
  carry(p, D, dt, top) {
    const b = this.b, d = this.dir[p.team], P = this.P; p.nx -= dt; const X = p.x * d, dg = hyp(FL - X, p.z); let nd = 99, no = null; for (const o of P) if (o.team !== p.team) { const l = hyp(o.x - p.x, o.z - p.z); if (l < nd) { nd = l; no = o; } }
    if (nd < 3 && p.nx > .14 && this.t - (p.gain || 0) > .3) p.nx = Math.min(p.nx, .1 + D.think * .3);
    if (p.nx <= 0 && !p.kick) {
      p.nx = D.think * (.9 + this.r() * .8); if (p.hold === undefined || p.hold < this.t - 6) p.hold = this.t; const held = this.t - (p.gain || this.t);
      // تسديد
      if (X > 24 && dg < 29) { const ang = Math.abs(Math.atan2(GW + p.z, FL - X) + Math.atan2(GW - p.z, FL - X)); let bl = 0; for (const o of P) if (o.team !== p.team && o.k && this.lane(p.x, p.z, d * FL, p.z * .2, o.x, o.z) < 1.2) bl++; const s = ang * 1.5 + (dg < 12 ? .4 : dg < 18 ? .2 : 0) - bl * .16 + (nd < 2 ? .08 : 0); if (s > .22 + this.r() * .30 * (1.6 - D.bold)) { this.shoot(p, this.r() < .75 ? null : this.r() * 2 - 1, cl(.38 + dg / 60 + this.r() * .3, 0, .86), false); return; } }
      if (X > 36 && Math.abs(p.z) > 14 && (nd < 5 || X > 45) && this.r() < .6) { this.cross(p, .5); return; }
      // تمرير
      let best = null, m = -1e9; for (const q of P) { if (q.team !== p.team || q === p || q.act === 'fall') continue; const l = hyp(q.x - p.x, q.z - p.z); if (l < 5 || l > 44) continue; if (this.isOff(q) && this.r() < .93) continue; let op = 14; for (const o of P) if (o.team !== p.team) op = Math.min(op, hyp(o.x - q.x, o.z - q.z)); const mg = this.safe(p.team, p.x, p.z, q.x + q.vx * .5, q.z + q.vz * .5), long = l > 30 || mg < .06; if (long && (l < 18 || op < 4.5)) continue; const ln = long ? 1 : 1.6 + mg * 5; const gain = q.x * d - X; let s = gain * (gain < 0 ? .075 : .095) + Math.min(op, 9) * .15 + Math.min(ln, 4) * .16 - l * .012 - (q.k === 0 ? 1.1 : 0) - (long ? 2.5 : 0) + (q.x * d > 30 && Math.abs(q.z) < 16 ? 1 : 0); s += (this.r() - .5) * .8 * (1.5 - D.bold); if (s > m) { m = s; best = [q, ln, long]; } }
      let rn = null; for (const q of P) if (q.team === p.team && q.run > .5 && q.k && !this.isOff(q) && q.x * d > X - 4 && hyp(q.x - p.x, q.z - p.z) < 34) rn = q;
      const rs = rn && held > .35 ? this.space(p, rn, 9) : null; if (rs && rs.v > -.03) { const a = Math.atan2(rn.x + d * 10 - p.x, rn.z - p.z); this.through(p, a, this.r() * .3); return; }
      const cv = no ? ((p.x - no.x) * (no.vx - p.vx) + (p.z - no.z) * (no.vz - p.vz)) / (nd || 1) : 0, ne = nd - cl(cv, 0, 6) * .35, pressed = ne < 3.6 ? cl(1 - ne / 3.6, 0, 1) : 0; const want = (held < .7 && ne > 2.4 ? -1.2 : 0) + .25 + pressed * 1.9 + Math.min(1.2, held * .3) - (X < -20 ? -.3 : 0); if (best && m + want > 1.75 + this.r() * .7) { if (best[2]) this.loft(p, best[0].x + best[0].vx * .8, best[0].z + best[0].vz * .8, best[0].i); else this.pass(p, best[0]); return; }
      if (X < -34 && pressed > .4) { this.loft(p, p.x + d * 42, p.z * 1.1 + (this.r() - .5) * 20, -1); return; }
      // مراوغة: أحسن اتجاه
      let bs = -1e9, ba = 0; for (let i = -4; i <= 4; i++) { const a0 = Math.atan2(d * (FL - X > 8 ? FL - X : 8), -p.z * (X > 15 ? 1 : .25)), a = a0 + i * .38; let s = Math.cos(i * .38) * 2.1; const x = p.x + Math.sin(a) * 5, z = p.z + Math.cos(a) * 5; if (Math.abs(z) > FW - 1.5 || Math.abs(x) > FL - 1.5) s -= 3; for (const o of P) if (o.team !== p.team) { const l = this.lane(p.x, p.z, x, z, o.x + o.vx * .3, o.z + o.vz * .3); if (l < 3) s -= (3 - l) * .85; } s -= Math.abs(wrap(a - p.h)) * .25; s += this.r() * .3; if (s > bs) { bs = s; ba = a; } } p.da = ba; p.ds = nd > 5 || (nd > 2.4 && no && (no.x - p.x) * Math.sin(ba) + (no.z - p.z) * Math.cos(ba) < 0) ? top * .9 : 5.0;
    }
    if (!p.kick && (!p.act || p.act === 'trap') && D.bold > .85 && nd < 2.3 && nd > 1.1 && no && this.t > (p.skT || 0) + 2.5 && Math.abs(wrap(Math.atan2(no.x - p.x, no.z - p.z) - p.h)) < .8 && this.r() < dt * 1.3 * D.bold) { if (this.skill(p, this.r() < .25 ? null : p.h + (this.lane(p.x, p.z, p.x + Math.sin(p.h + 1) * 5, p.z + Math.cos(p.h + 1) * 5, no.x, no.z) > this.lane(p.x, p.z, p.x + Math.sin(p.h - 1) * 5, p.z + Math.cos(p.h - 1) * 5, no.x, no.z) ? 1.1 : -1.1))) return; }
    if (p.kick) return; const a = p.da === undefined ? Math.atan2(d, 0) : p.da, v = p.ds || 5; p.wx = Math.sin(a) * v; p.wz = Math.cos(a) * v; p.th = null;
  }
  // ---------- الحارس
  keeper(p, dt) {
    const b = this.b, d = this.dir[p.team], gx = -d * FL, P = this.P, own = this.own >= 0 ? P[this.own] : null, D = this.aiTeam(p.team) ? this.diff(p.team) : { gk: 1.2, react: .22 }; p.th = Math.atan2(b.x - p.x, b.z - p.z); p.ctl = 0; p.want = 0;
    if (p.act.startsWith('dive') || p.act === 'high' || p.act === 'fall') { p.wx = p.dvx || 0; p.wz = p.dvz || 0; if (p.at > .5) p.wx = p.wz = 0; return; }
    if (this.ph === 'set' && p.i === this.taker) { p.wx = p.wz = 0; return; }
    if (own === p) { p.wx = p.wz = 0; if (this.human(p.i) && this.t - p.gain < 5) return; if (!p.kick && this.t - p.gain > 1.3) { let best = null, m = -9; for (const q of P) if (q.team === p.team && q.k) { let o = 20; for (const e of P) if (e.team !== p.team) o = Math.min(o, hyp(e.x - q.x, e.z - q.z)); const l = hyp(q.x - p.x, q.z - p.z); if (l > 34) continue; const s = Math.min(o, 12) - l * .1 + this.r() * 2; if (s > m) { m = s; best = q; } } if (best && m > 5) this.pass(p, best); else this.loft(p, p.x + d * 46, (this.r() - .5) * 36, -1); } return; }
    const S = this.shot; if (S && S.team !== p.team && !S.done && this.own < 0) {
      S.t += dt; const pen = this.kind === 'penalty', away = b.vx * d; if (!pen && away < -2) { // الكورة جاي عالمرمى: بيوقف مكانه، بعد ردة الفعل بيقرا وين رايحة وبيروح عليها دايماً
        const tc = (b.x - p.x) / -b.vx; p.wx = 0; p.wz = 0; const rt = Math.min(D.react * (S.duo ? 1.5 : 1) + S.lag, .03 + S.d0 * .0085 - Math.max(0, 13 - S.d0) * .009 + S.lag * .4), late = S.t < rt; if (tc < 0 || (late && tc > .13)) { p.vx *= .8; p.vz *= .8; return; }
        const q = { ...b }; for (let i = Math.min(100, Math.round(tc / .02)); i > 0; i--) stepBall(q, .02); const g = { ...q }; for (let i = 0; i < 40 && Math.abs(g.x) < FL; i++) stepBall(g, .02); const dz = q.z - p.z, L = Math.abs(dz); if (Math.abs(g.z) > GW + 1.3 || g.y > GH + 1) { p.wz = cl(dz, -1.5, 1.5); return; } // برّا: بيتابعها بعينه
        if (L < .6) { p.wz = cl(dz / Math.max(tc, .1), -3, 3); if (tc < .24) { if (q.y > 1.75) { p.act = 'high'; p.at = .1; p.dvx = 0; p.dvz = dz / Math.max(.1, tc); } else if (tc < .16) { p.act = 'gkcatch'; p.at = 0; } } return; }
        if (tc > .52) p.wz = Math.sign(dz) * Math.min(1.9, L * 3); else { this.dive(p, dz, tc, q.y); if (late && L > (S.d0 < 11 ? 1.18 : .9) * (S.rq || 1) * (.55 + .5 * (D.dive || .95))) { p.at = .08; p.done = S; } } return; } }
    if (this.kind === 'penalty' && (this.ph === 'set' || this.shot)) return;
    // طلعة عالكورة
    const inBox = (x, z) => Math.abs(x - gx) < 15.5 && Math.abs(z) < 19; if (this.own < 0 && this.chase[p.team] === p.i && this.ph === 'play') { const I = this.meet(p); if (inBox(I[0], I[1]) && I[2] < this['ct' + (1 - p.team)] - .1) { const l = hyp(I[0] - p.x, I[1] - p.z) || 1, v = Math.min(this.top(p), l / Math.max(.1, I[2]) * 1.2 + 1); p.wx = (I[0] - p.x) / l * v; p.wz = (I[1] - p.z) / l * v; return; } }
    let [x, z] = this.gkPos(p, b.x, b.z); if (own && own.team !== p.team && Math.abs(own.x - gx) < 19 && Math.abs(own.z) < 17) { let cov = 0; for (const q of P) if (q.team === p.team && q.k && Math.abs(q.x - gx) < Math.abs(own.x - gx) && this.lane(own.x, own.z, gx, 0, q.x, q.z) < 2.2) cov++; if (own.kick) { p.wx = p.wz = 0; return; } if (!cov) { const l = hyp(b.x - gx, b.z), o = Math.min(l - 3.4, l < 15 ? 5.2 : 3.4); if (o > 1) { x = gx + (b.x - gx) / l * o; z = b.z / l * o; } if (hyp(b.x - p.x, b.z - p.z) < 2.6 && !p.act && p.cool <= 0) { const dz = b.z - p.z; p.cool = 1.6; if (this.r() < .6 / D.gk) this.dive(p, dz, .25, .3); } } }
    const dx = x - p.x, dz = z - p.z, l = hyp(dx, dz) || 1, v = l < .2 ? 0 : Math.min(l > 2.5 ? 5.6 : 3.3, l * 3); p.wx = dx / l * v; p.wz = dz / l * v;
  }
  dive(p, dz, tc, y) { p.h = Math.atan2(this.dir[p.team], 0); const left = Math.sin(p.h) * -1 * 1; // يسار اللاعب بمحور z
    const lz = -Math.sin(p.h), s = Math.sign(dz) === Math.sign(lz) ? 1 : -1; p.act = s > 0 ? 'dive' : 'diveM'; p.at = Math.max(0, .34 - tc); p.dy = y; const D = this.aiTeam(p.team) ? this.diff(p.team).dive : 1; p.rch = D * (this.shot && this.shot.rq || 1); { const v = y < .62 ? 'L' : y > 1.62 ? 'H' : ''; if (v) p.act = 'dive' + v + (s > 0 ? '' : 'M'); } const reach = Math.abs(dz) - 1.25 * p.rch; p.dvz = Math.sign(dz) * cl(reach / Math.max(.2, tc), -1.2, 2.9 * p.rch); p.dvx = 0; p.busy = 1.5; p.dz = Math.sign(dz); this.ev('dive', p.i); }
  // ---------- الحركة
  move(dt, calm, set) {
    for (const p of this.P) {
      this.anim1(p, dt); if (calm) { p.wx = p.vx * .9; p.wz = p.vz * .9; } if (set && p.i === this.taker) { p.vx = p.vz = 0; continue; }
      if (this.own === p.i && !this.hands && !p.kick && this.ph === 'play' && !calm) { const b = this.b, dx = b.x + b.vx * .12 - p.x, dz = b.z + b.vz * .12 - p.z, l = hyp(dx, dz), w = hyp(p.wx || 0, p.wz || 0); if (l > .85) { const s = Math.max(4.2, w), k = Math.min(1, (l - .85) * 2.2) * (p.tc && hyp((p.wx || 0) - p.tc.wx, (p.wz || 0) - p.tc.wz) < 1.5 ? .3 : .85); p.wx = (p.wx || 0) * (1 - k) + dx / l * s * k; p.wz = (p.wz || 0) * (1 - k) + dz / l * s * k; } }
      if (p.sk) { const s = p.sk; if (this.own !== p.i || calm) { p.sk = null; } else { s.t += dt; const u = Math.min(1, s.t / s.T), e = u * u * (3 - 2 * u); p.vx = s.vx + (s.ex - s.vx) * u + s.px / s.T; p.vz = s.vz + (s.ez - s.vz) * u + s.pz / s.T; p.h = wrap(s.h0 + (s.k === 'spin' ? Math.sign(s.px * Math.cos(s.h0) - s.pz * Math.sin(s.h0)) * -6.2832 * e : wrap(s.a - s.h0) * e)); this.integ(p, dt); if (u >= 1) { p.sk = null; p.vx = s.ex; p.vz = s.ez; if (p.act === s.k) { p.act = ''; p.at = 0; } } continue; } }
      if (p.act === 'slide') { const k = p.at < .75 ? .982 : .86; p.vx *= k; p.vz *= k; } else if (p.act === 'fall') { p.vx *= .93; p.vz *= .93; } else if (p.act.startsWith('dive') || p.act === 'high') { p.vx = p.wx || 0; p.vz = p.wz || 0; } else if (p.wall > 0) { p.vx = p.vz = 0; } else if (p.kick && p.kp && !set) { const T = Math.max(DT, p.kick.t), x = (p.kp[0] - p.x) / T, z = (p.kp[1] - p.z) / T, l = hyp(x, z) || 1, m = Math.min(1, 8 / l), e = Math.min(1, dt * 22 + (T < .08 ? 1 : 0)); p.vx += (x * m - p.vx) * e; p.vz += (z * m - p.vz) * e; } else if (p.busy > 0 && (p.kick || p.act)) { p.vx *= .955; p.vz *= .955; } else { const f = p.boost > 0 ? 1.12 : 1; if (set && this.kind !== 'kickoff') { this.accel(p, (p.wx || 0) * .5, (p.wz || 0) * .5, dt); } else if (set) { p.vx = p.vz = 0; } else this.accel(p, (p.wx || 0) * f, (p.wz || 0) * f, dt); }
      this.integ(p, dt); if (p.k === 0) { const l = FL - .25; p.x = cl(p.x, -l, l); } const s = hyp(p.vx, p.vz); p.stam = Math.min(1, p.stam + dt * (s < 5.5 ? .03 : -.004)); if (p.act === 'slide' || p.act === 'fall' || p.act.startsWith('dive')) continue;
      if (p.th !== null && p.th !== undefined && (s < 5.6 || p.kick)) this.face(p, p.th, dt, 8); else if (s > .6) this.face(p, Math.atan2(p.vx, p.vz), dt, 11.5 - s * .6);
    } this.apart();
  }
  apart() { const P = this.P; for (let i = 0; i < 22; i++) for (let j = i + 1; j < 22; j++) { const a = P[i], c = P[j], dx = c.x - a.x, dz = c.z - a.z, q = dx * dx + dz * dz; if (q > .42 || q < 1e-6) continue; if (a.act === 'slide' || c.act === 'slide' || a.act === 'fall' || c.act === 'fall' || a.wall > 0 && c.wall > 0) continue; const l = Math.sqrt(q), o = (.65 - l) * .5, wa = a.i === this.own ? .35 : .5; a.x -= dx / l * o * wa * 2; a.z -= dz / l * o * wa * 2; c.x += dx / l * o * (1 - wa) * 2; c.z += dz / l * o * (1 - wa) * 2; } }
  // ---------- الكورة
  // الكورة بتتدحرج لحالها بخط مستقيم بين اللمسة واللمسة، وما بتغيّر اتجاهها إلا لما الرجل تلمسها
  touch(p) {
    const b = this.b, w = hyp(p.wx || 0, p.wz || 0), sp = hyp(p.vx, p.vz), inc = Math.max(0, hyp(b.vx, b.vz) - sp - 7), spr = w > 6 || sp > 6.4; if (p.gp === undefined) p.gp = .97;
    const near = Math.abs(((p.gp - .97 + 1.5) % 1) - .5) < .25 ? 0 : 1; let T, f, ex, sd, q = { x: p.x, z: p.z, vx: p.vx, vz: p.vz, ctl: p.ctl };
    if (w < .6 && sp < 1.6) { T = .2 + Math.min(.15, inc * .02); f = .6; ex = .40; sd = near ? -.09 : .09; const n = Math.round(T / DT); for (let i = 0; i < n; i++) { this.accel(q, 0, 0, DT); q.x += q.vx * DT; q.z += q.vz * DT; } q.h = p.th !== null && p.th !== undefined ? p.th : p.h; }
    else {
      const c = cad(Math.max(sp, w * .75)); p.gp = near ? .46 : .97; const foot = spr ? near : 1 - near; let d = ((foot ? .46 : .97) - p.gp + 1) % 1; if (d < .3) d += 1; T = Math.min(.7, d / c); f = spr ? .6 : .35; ex = (spr ? .54 : .41) + Math.min(.45, inc * .04); sd = foot ? -.1 : .1;
      const n = Math.round(T / DT); for (let i = 0; i < n; i++) { this.accel(q, p.wx || 0, p.wz || 0, DT); q.x += q.vx * DT; q.z += q.vz * DT; } q.h = hyp(q.vx, q.vz) > .5 ? Math.atan2(q.vx, q.vz) : Math.atan2(p.wx, p.wz);
    }
    const S = Math.sin(q.h), C = Math.cos(q.h); p.tc = { t: 0, T, f, x0: b.x, z0: b.z, x1: q.x + S * ex + C * sd, z1: q.z + C * ex - S * sd, wx: p.wx || 0, wz: p.wz || 0, spr };
  }
  dribble(p, dt) {
    const b = this.b; let c = p.tc; p.gp = ((p.gp === undefined ? .97 : p.gp) + dt * cad(hyp(p.vx, p.vz))) % 1; if (!c || (p.kick && !c.k)) { if (p.kick) { const T = Math.max(.05, p.kick.t), a = p.th === null || p.th === undefined ? p.h : p.th, k = (1 - Math.pow(.955, T * 60)) / 2.76; c = p.tc = { k: 1, t: 0, T, f: 0, x0: b.x, z0: b.z, x1: p.kp ? p.kp[2] : p.x + p.vx * k + Math.sin(a) * .46, z1: p.kp ? p.kp[3] : p.z + p.vz * k + Math.cos(a) * .46 }; } else { this.touch(p); c = p.tc; } }
    if (!p.kick && c.k) { this.touch(p); c = p.tc; }
    const d = hyp(b.x - p.x, b.z - p.z); if (!c.k && !p.sk && c.t > .11 && d < .85) { const wx = p.wx || 0, wz = p.wz || 0, w0 = hyp(c.wx, c.wz), w1 = hyp(wx, wz); if (Math.abs(w1 - w0) > 1.8 || (w1 > .6 && w0 > .6 && Math.abs(wrap(Math.atan2(wx, wz) - Math.atan2(c.wx, c.wz))) > .4)) { this.touch(p); c = p.tc; } }
    if (!c.k && c.t >= c.T && d < .95) { const still = hyp(p.vx, p.vz) < .4 && hyp(p.wx || 0, p.wz || 0) < .3 && Math.abs(wrap(Math.atan2(b.x - p.x, b.z - p.z) - p.h)) < .6; if (still) { b.vx = b.vz = 0; } else { this.touch(p); c = p.tc; } }
    if (c.t < c.T) { c.t += dt; const u = Math.min(1, c.t / c.T), e = (1 + c.f) * u - c.f * u * u, x = c.x0 + (c.x1 - c.x0) * e, z = c.z0 + (c.z1 - c.z0) * e; b.vx = (x - b.x) / dt; b.vz = (z - b.z) / dt; b.x = x; b.z = z; } else if (!c.k && hyp(b.vx, b.vz) > .05) { const y = b.y; b.vy = 0; stepBall(b, dt); b.y = y; }
    if (b.y > BR + .01) { b.vy -= 9.81 * dt; b.y = Math.max(BR, b.y + b.vy * dt); b.vy *= .9; } else { b.y = BR; b.vy = 0; } if (d > 2.4) { this.own = -1; p.tc = null; }
  }
  ballTick(dt, free) {
    const b = this.b, px = b.x, own = this.own >= 0 ? this.P[this.own] : null; if (own && !free) {
      if (this.hands) { const f = .34; b.x = own.x + Math.sin(own.h) * f; b.z = own.z + Math.cos(own.h) * f; b.y = 1.08; b.vx = own.vx; b.vz = own.vz; b.vy = 0; return; }
      this.dribble(own, dt); if (this.own < 0) return;
    } else { const hit = stepBall(b, dt); if (hit > 2) this.ev('bounce', Math.round(hit)); }
    if (this.path.length && this.own < 0 && !free) { const f = this.path[0]; }
    // قوائم وعارضة
    const ax = Math.abs(b.x), az = Math.abs(b.z), sg = Math.sign(b.x); if (ax > FL - .5 && ax < FL + .4 && !this.inNet) { const hitP = (nx, ny, nz, dep) => { const vn = b.vx * nx + b.vy * ny + b.vz * nz; b.x += nx * dep; b.y += ny * dep; b.z += nz * dep; if (vn < 0) { b.vx -= 1.62 * vn * nx; b.vy -= 1.62 * vn * ny; b.vz -= 1.62 * vn * nz; if (vn < -3) this.ev('post', 0); this.pathT = -1; if (this.shot && this.ph === 'play') { this.ev('ooh', 1); this.shot.done = true; } } }; const R = .06 + BR; if (b.y < 2.55) { const dx = b.x - sg * (FL + .06), dz = az - 3.72, l = hyp(dx, dz); if (l < R && l > 1e-4) hitP(dx / l, 0, dz / l * Math.sign(b.z), R - l); } if (az < 3.78) { const dx = b.x - sg * (FL + .06), dy = b.y - 2.5, l = hyp(dx, dy); if (l < R && l > 1e-4) hitP(dx / l, dy / l, 0, R - l); } }
    if (this.inNet) { const X = b.x * this.inNet; if (X > FL + 1.72) { b.x = this.inNet * (FL + 1.72); b.vx *= -.12; b.vz *= .5; } if (X < FL + .2) { b.x = this.inNet * (FL + .2); b.vx = Math.abs(b.vx) * .2 * this.inNet; } if (Math.abs(b.z) > 3.5) { b.z = Math.sign(b.z) * 3.5; b.vz *= -.15; } if (b.y > 2.3) { b.y = 2.3; b.vy *= -.1; } b.vx *= .985; b.vz *= .985; return; }
    if (free) return; if (this.ph !== 'play') return;
    if (ax > FL + BR) { if (az < GW && b.y < GH) { this.goal(sg); return; } const at = this.dir[0] === sg ? 0 : 1; // الفريق اللي بيهاجم هالجهة
      if (this.shot && this.shot.team === at && az < 9 && b.y < 6) this.ev('ooh', 0); if (this.pens) { this.penEnd(false); return; } const s = Math.sign(b.z) || 1; this.ev('out', 0); this.kind = 'x'; if (this.last === at) this.dead('goalkick', 1 - at, sg * (FL - 5.5), s * 5); else { this.stats[at].corners++; this.dead('corner', at, sg * (FL - .3), s * (FW - .3)); } }
    else if (az > FW + BR) { this.ev('out', 0); this.dead('throw', 1 - this.last, cl(b.x, -FL + 1, FL - 1), Math.sign(b.z) * (FW + .1), .95); }
  }
  goal(sg) {
    const t = this.dir[0] === sg ? 0 : 1; this.inNet = sg; this.ev('net', 0); if (this.tr) { this.tr.goal = true; this.own = -1; this.ev('ooh', 0); return; } if (this.pens) { this.penEnd(true); return; }
    this.score[t]++; let s = this.lastP; if (this.shot && this.shot.team === t) s = this.shot.by; this.og = this.P[s].team !== t; this.scorer = this.og ? t * 11 + 9 : s; this.scorT = t; this.assist = -1; if (!this.og && this.asst && this.asst[0] === s && this.t - this.asst[2] < 9) this.assist = this.asst[1]; this.goals.push([t, s, this.min(), this.og ? 1 : 0, this.assist]); if (this.stats[t].on < this.score[t]) this.stats[t].on++; this.celK = this.r() < .5; this.ph = 'goal'; this.pt = 0; this.own = -1; this.ev('goal', t); for (const p of this.P) { p.kick = null; p.buf = null; }
  }
  min() { return Math.min(90, Math.floor(Math.min(this.clock, this.cfg.half * (this.halfN + 1)) / this.cfg.half * 45) + 1); }
  // ---------- احتكاك: استلام، افتكاك، حارس، ضربات راس
  gainBall(p, soft) {
    const b = this.b, prev = this.lastK; if (this.off && this.off.includes(p.i)) { this.off = null; this.ev('offside', p.i); this.dead('free', 1 - p.team, cl(p.x, -FL + 1, FL - 1), cl(p.z, -FW + 1, FW - 1), 1.7); return; } this.off = null;
    if (prev && !prev.done && prev.team === p.team && prev.by !== p.i) { this.stats[p.team].ok++; this.asst = [p.i, prev.by, this.t]; const a = this.human(prev.by) || this.H.find(h => h.team === p.team && h.last === prev.by), c = this.human(p.i); if (this.H.length > 1 && this.H[0].team === this.H[1].team && this.passBy !== undefined) { const h1 = this.H.find(h => h.id === this.passBy); if (h1 && c && c !== h1) { this.duo = Math.min(1, this.duo + .25); if (this.duo >= 1) this.duoOn = true; this.ev('duo+', 0); } } } if (prev) prev.done = true;
    this.own = p.i; this.hands = false; this.last = p.team; this.lastP = p.i; this.shot = null; this.rcv = -1; p.gain = this.t; p.tc = null; p.nx = .16; if (p.k && !p.act && hyp(b.vx, b.vz) > 5 && hyp(p.vx, p.vz) < 5.5) { p.act = 'trap'; p.at = 0; } if (this.poss !== p.team) this.duo = Math.max(0, this.duo - (this.duo < 1 ? .12 : 0)); this.poss = p.team;
    if (p.buf && this.t - p.buf.at < .9 && p.buf.h.c === p.i) { const q = p.buf, h = q.h; p.buf = null; const sx = h.x, sz = h.z; if (hyp(h.x, h.z) < .2) { h.x = q.x; h.z = q.z; } this.humanKick(h, p, q.t, q.pw); h.x = sx; h.z = sz; } else p.buf = null;
  }
  contacts(dt) {
    if (this.ph !== 'play') return; const b = this.b, P = this.P;
    // زحلقة
    for (const p of P) if (p.act === 'slide' && p.at > .08 && p.at < .72) {
      const fx = p.x + Math.sin(p.h) * .85, fz = p.z + Math.cos(p.h) * .85; const o = this.own >= 0 ? P[this.own] : null; if (!p.sl.hit && b.y < .6 && !this.hands && hyp(b.x - fx, b.z - fz) < .8) { p.sl.hit = true; this.stats[p.team].tackles++; const a = p.h + (this.r() - .5) * .9, v = 5 + this.r() * 4; this.own = -1; this.last = p.team; this.lastP = p.i; this.lastK = null; this.off = null; this.shot = null; this.rcv = -1; b.vx = Math.sin(a) * v; b.vz = Math.cos(a) * v; b.vy = .8; this.pathT = -1; p.noball = .5; this.ev('tackle', p.i); if (o) { o.noball = .6; if (hyp(o.x - p.x, o.z - p.z) < 1.5 && this.r() < .7) { o.act = 'fall'; o.at = 0; o.busy = 1.7; } } }
      for (const q of P) if (q.team !== p.team && q.act !== 'fall' && q.act !== 'jump' && !p.sl.foul && hyp(q.x - fx, q.z - fz) < .55) { if (p.sl.hit) { if (this.r() < .3) { q.act = 'fall'; q.at = 0; q.busy = 1.6; } p.sl.foul = true; continue; } p.sl.foul = true; q.act = 'fall'; q.at = 0; q.busy = 1.7; this.foul(p, q); return; }
    }
    if (this.own >= 0) { // افتكاك
      const o = P[this.own]; if (this.hands) return; for (const p of P) { if (p.team === o.team || p.busy > 0 || p.cool > 0 || p.act === 'fall' || p.act === 'slide') continue; const d = hyp(p.x - b.x, p.z - b.z), dp = hyp(o.x - b.x, o.z - b.z); const hum = this.human(p.i), want = p.want || (hum && d < .75) || p.k === 0; if (!want || d > (p.k === 0 ? 1.5 : 1.12)) continue; const rel = Math.abs(wrap(Math.atan2(p.x - o.x, p.z - o.z) - o.h)); const D = this.aiTeam(p.team) ? this.diff(p.team).tackle : .62; const ho = this.human(o.i), ai = this.aiTeam(p.team), e = (dp - d) * 1.1 - .26 + (rel < 1.1 ? .24 : rel < 2 ? .02 : -.5) + (p.tk - .65) * .5 + (D - .5) * .75 + (hyp(o.vx, o.vz) > 6 ? .06 : 0) - (ho && ai ? (1 - this.diff(p.team).steal) * .5 : 0) + (this.r() - .5) * .16 - (o.sk ? .12 : 0); let win = e > 0; if (p.k === 0) win = this.r() < .5 / (ai ? this.diff(p.team).gk : 1); else if (!win && e < -.2 && D > .3) { p.cool = .16; continue; } // بيفتك لما الكورة تكون أقرب لرجله وقدّامه، وإذا مش مناسبة بيستنى
        if (win) { this.stats[p.team].tackles++; this.ev('tackle', p.i); if (p.k === 0 && this.keepBox(p)) { this.catchBall(p); return; } o.noball = .75; o.busy = .22; o.kick = null; this.lastK = null; this.off = null; if (d < .95) { this.gainBall(p); p.nx = .4; } else { const a = p.h + (this.r() - .5) * .5; this.own = -1; this.last = p.team; this.lastP = p.i; b.vx = Math.sin(a) * 4.5; b.vz = Math.cos(a) * 4.5; this.pathT = -1; } p.cool = .5; return; } p.cool = this.aiTeam(p.team) ? 1.15 + (1 - D) * .8 : .8; }
      return; }
    // كورة حرّة
    const sp = hyp(b.vx, b.vy, b.vz); let best = null, bd = 9; for (const p of P) {
      if (p.noball > 0 || p.act === 'fall' || p.act === 'slide' || this.ph !== 'play') continue; const d = hyp(p.x - b.x, p.z - b.z);
      if (p.k === 0) { if (this.save(p, d, sp)) return; continue; } if (p.busy > 0) continue;
      const R = p.i === this.rcv ? 1.1 : this.lastK && !this.lastK.done && this.last !== p.team ? .62 : .8; if (d > R + .2) continue; if (b.y < 1.25 && d < R) { if (this.last === p.team && d > .55 && (b.vx - p.vx) * (p.x - b.x) + (b.vz - p.vz) * (p.z - b.z) > d * 1.2 && !this.P.some(o => o.team !== p.team && hyp(o.x - b.x, o.z - b.z) < 1.5)) continue; /* بيستنى الكورة توصل لرجله */ if (d < bd) { bd = d; best = p; } } else if (b.y >= 1.25 && b.y < 2.6 * p.jm && !p.act && d < .95) {
        let op = 9; for (const o of P) if (o.team !== p.team && o.act !== 'fall') op = Math.min(op, hyp(o.x - p.x, o.z - p.z)); const X = p.x * this.dir[p.team], air = (X > 36 && Math.abs(p.z) < 11 && (!this.human(p.i) || p.buf)) || op < 1.9 || p.buf || X < -36 && b.vx * this.dir[p.team] < 0;
        if (air) { this.header(p); return; } if (b.y < 1.75 && d < .7) { b.vx *= .2; b.vz *= .2; b.vy = Math.min(b.vy, -.5); this.ev('touch', p.i); this.gainBall(p); return; } }
    }
    if (best) { const p = best, S = this.shot; const tm = this.last === p.team; if (sp > 19 && !(p.i === this.rcv && tm)) { // بلوك
        if (bd < .5 && (!S || this.r() < .8)) { b.vx *= -.25 + (this.r() - .5) * .3; b.vz = b.vz * .3 + (this.r() - .5) * 7; b.vy = 1 + this.r() * 3; this.last = p.team; this.lastP = p.i; this.lastK = null; this.off = null; if (S) S.done = true, this.shot = null; this.pathT = -1; p.noball = .3; this.ev('block', p.i); } return; }
      if (!tm && this.lastK && !this.lastK.done && sp > 16.5) { if (bd < .45) { b.vx = b.vx * .22 + p.vx * .6; b.vz = b.vz * .22 + p.vz * .6; this.last = p.team; this.lastP = p.i; this.lastK = null; this.off = null; p.noball = .12; this.rcv = -1; this.pathT = -1; this.ev('block', p.i); } return; }
      this.ev('touch', p.i); this.gainBall(p); }
  }
  keepBox(p) { const gx = -this.dir[p.team] * FL; return Math.abs(p.x - gx) < 16.5 && Math.abs(p.z) < 20; }
  catchBall(p) { this.gainBall(p); if (this.ph !== 'play') return; this.hands = true; if (!p.act) { p.act = 'gkcatch'; p.at = .1; } p.kick = null; p.gain = this.t; const h = this.H.filter(q => q.team === p.team); if (h.length && !this.human(p.i)) h[0].c = p.i; this.ev('catch', p.i); }
  save(p, d, sp) {
    const b = this.b, S = this.shot, box = this.keepBox(p); if (d > 3.2) return false; const back = this.lastK && this.lastK.team === p.team && this.lastK.to === p.i && this.lastK.type === 'pass';
    if (p.act.startsWith('dive') || p.act === 'high') { const s = p.dz || 1; let hit = false; if (p.act === 'high') hit = d < .75 && b.y < 2.75; else { const re = 1.56 * (p.rch || 1) * cl((p.at - .02) / .36, 0, 1) * cl(1.35 - (p.at - .42) * .55, .75, 1), lz = (b.z - p.z) * s; hit = Math.abs(b.x - p.x) < .55 && lz > -.45 && lz < re + .22 && b.y < 2.55 && !(b.y > 1.95 && lz > 1.35 && this.r() < .06) && p.at < 1.2; } if (!hit || p.done === S && S) return false; if (S) { this.stats[p.team].saves++; } const sf = sp < 15 && this.r() < .7 || (p.act === 'high' && sp < 22); if (S) p.done = S; if (sf && box) { this.catchBall(p); if (S) this.ev('save', p.i); if (this.pens) this.penEnd(false); return true; } const d0 = this.dir[p.team]; b.vx = d0 * (2 + this.r() * 4) * (Math.abs(b.z) > 2.2 && this.r() < .75 ? -1.6 : 1); b.vz = (p.dz || Math.sign(b.z) || 1) * (4 + this.r() * 5); b.vy = 1.5 + this.r() * 3; b.cur = 0; this.last = p.team; this.lastP = p.i; this.lastK = null; this.off = null; this.shot = null; this.rcv = -1; p.noball = .7; this.pathT = -1; this.ev('save', p.i); this.ev('ooh', 1); if (this.pens) this.penEnd(false); return true; }
    if (p.noball > 0 || p.act === 'fall' || d > (S && S.d0 < 12 && b.y < 1.7 ? 1.3 * (S.rq || 1) : sp > 14 ? .8 : 1.05) || b.y > 2.5) return false; if (back || !box) { if (b.y < 1) this.gainBall(p); return true; } if (S) this.stats[p.team].saves++; if (sp > 24 && this.r() < .45 || sp > 14 && d > .75) { if (!p.act) { p.act = 'gkcatch'; p.at = 0; } b.vx = this.dir[p.team] * 6; b.vz = (this.r() - .5) * 12; b.vy = 2; this.last = p.team; this.lastP = p.i; this.lastK = null; this.shot = null; this.off = null; p.noball = .4; this.pathT = -1; this.ev('save', p.i); if (this.pens) this.penEnd(false); return true; } this.catchBall(p); if (S) this.ev('save', p.i); if (this.pens) this.penEnd(false); return true;
  }
  header(p) {
    const b = this.b, P = this.P; let w = p, m = -1; for (const q of P) if (q.k && q.noball <= 0 && q.busy <= 0 && !q.act && hyp(q.x - b.x, q.z - b.z) < 1.15) { const s = q.jm + this.r() * .7 + (q.star ? .15 : 0) - hyp(q.x - b.x, q.z - b.z) * .4; if (s > m) { m = s; w = q; } } p = w; p.act = 'jump'; p.at = .42; p.nod = 1; const d = this.dir[p.team], X = p.x * d, dg = hyp(FL - X, p.z); this.ev('head', p.i); const hu = this.human(p.i), wantS = p.buf ? 'SFH'.includes(p.buf.t) : true; if (this.off && this.off.includes(p.i)) { this.gainBall(p); return; } if (this.lastK && !this.lastK.done && this.lastK.team === p.team) { this.stats[p.team].ok++; this.asst = [p.i, this.lastK.by, this.t]; }
    if (dg < 15 && Math.abs(p.z) < 12 && wantS) { const s = hu && hyp(hu.x, hu.z) > .3 ? cl(hu.z * 1.2, -1, 1) : null; this.shoot(p, s, .4, true); p.buf = null; return; }
    let q = null, bm = 1e9; const a0 = hu && hyp(hu.x, hu.z) > .3 ? Math.atan2(hu.x, hu.z) : X < -25 ? Math.atan2(d, Math.sign(p.z) * .5) : null; for (const o of P) if (o.team === p.team && o !== p && o.k) { const l = hyp(o.x - p.x, o.z - p.z); if (l < 4 || l > 18) continue; const e = a0 === null ? 0 : Math.abs(wrap(Math.atan2(o.x - p.x, o.z - p.z) - a0)); const s = l * .2 + e * 6 - (o.x - p.x) * d * .1; if (s < bm) { bm = s; q = o; } } let x, z; if (q && !(X < -34)) { x = q.x + q.vx * .5; z = q.z + q.vz * .5; } else { const a = a0 === null ? Math.atan2(d, 0) : a0; x = p.x + Math.sin(a) * 14; z = p.z + Math.cos(a) * 14; q = null; } const l = hyp(x - b.x, z - b.z); this.launch(p, aim(b, x + this.err(p, 3), .2, z + this.err(p, 3), .45 + l * .035), 'head', q ? q.i : -1); this.rx = x; this.rz = z; p.busy = .4; p.buf = null;
  }
  foul(p, q) { const d = this.dir[q.team], X = q.x * d, box = X > FL - 16.5 && Math.abs(q.z) < 20.16; this.stats[p.team].fouls++; this.ev('foul', p.i); if (this.r() < .4 && p.yel < 1) { p.yel++; this.ev('yellow', p.i); } if (box) { this.ev('pen', q.team); this.dead('penalty', q.team, d * (FL - 11), 0, 2.4); } else this.dead('free', q.team, cl(q.x, -FL + 2, FL - 2), cl(q.z, -FW + 1, FW - 1), 2.1); }
  // ---------- تنفيذ الكرات الثابتة
  setTick(dt) {
    const p = this.P[this.taker], b = this.b, k = this.kind, d = this.dir[p.team]; for (const h of this.H) { for (const e of h.q) { if (h.c === p.i) { if (!'WLKG'.includes(e[1]) && !p.kick) this.takeSet(p, h, 'FH'.includes(e[1]) ? 'S' : 'OU'.includes(e[1]) ? 'P' : e[1], 'OU'.includes(e[1]) ? Math.max(.6, e[2] || 0) : e[2] || 0); } else if (k === 'penalty' && h.c === (1 - p.team) * 11) this.keep = Math.sign(h.z) || (this.r() < .5 ? -1 : 1); else if (e[1] === 'W' && h.team !== p.team) h.c = this.nextFree(h); } h.q.length = 0; if (k === 'penalty' && h.team !== p.team && h.c === (1 - p.team) * 11) h.kz = h.z; }
    if (k === 'throw') { b.x = p.x + Math.sin(p.h) * .1; b.z = p.z + Math.cos(p.h) * .1; b.y = 2.05; p.act = 'throwin'; if (!p.kick) p.at = 0; }
    const hu = this.human(p.i); if (hu && k !== 'kickoff' && !p.kick) { if (hyp(hu.x, hu.z) > .3 && k !== 'penalty') { let a = Math.atan2(hu.x, hu.z); if (k === 'throw') { const c = b.z > 0 ? Math.PI : 0; a = c + cl(wrap(a - c), -1.2, 1.2); } this.face(p, a, dt, 4); if (k === 'free' || k === 'goalkick') { p.x = b.x - Math.sin(p.h) * 1.8; p.z = b.z - Math.cos(p.h) * 1.8; } } }
    const wait = hu ? (k === 'penalty' ? 12 : 9) : k === 'kickoff' ? 1.0 : k === 'penalty' ? 2.2 : 1.3; if (!p.kick && this.kt > wait) this.takeSet(p, null, 'P', .3);
    if (p.kick) { p.at += dt; p.kick.t -= dt; if (k !== 'throw' && p.kick.run) { const T = p.kick.run, f = cl(1 - p.kick.t / T, 0, 1); const ox = p.kick.ox, oz = p.kick.oz, a = p.kick.a; const H_ = HIT[p.kick.act] || [0, .45], s_ = p.foot < 0 ? 1 : -1, ex = b.x - Math.sin(a) * H_[1] - Math.cos(a) * H_[0] * s_, ez = b.z - Math.cos(a) * H_[1] + Math.sin(a) * H_[0] * s_; p.vx = (ex - ox) / T; p.vz = (ez - oz) / T; p.x = ox + (ex - ox) * f; p.z = oz + (ez - oz) * f; p.h = a; if (p.kick.t < EV[p.kick.act] && !p.act) { p.act = p.kick.act + (p.foot < 0 ? 'M' : ''); p.at = EV[p.kick.act] - p.kick.t; } } if (p.kick.t <= 0) { const f = p.kick.fn; p.kick = null; this.ph = 'play'; this.pt = 0; this.kind0 = k; this.own = p.i; this.mk = 0; p.busy = .3; p.wx = p.wz = 0; f(); if (k !== 'penalty') this.kind = 'open'; } }
  }
  nextFree(h) { const b = this.b, L = this.P.filter(q => q.team === h.team && q.k && !this.human(q.i)).sort((a, c) => hyp(a.x - b.x, a.z - b.z) - hyp(c.x - b.x, c.z - b.z)); return L[0].i; }
  takeSet(p, h, t, pw) {
    const k = this.kind, b = this.b, d = this.dir[p.team]; const st = h ? hyp(h.x, h.z) : 0, a = st > .25 ? Math.atan2(h.x, h.z) : p.h; let act = 'pass', fn, ang = a, T = 0; this.passBy = h ? h.id : undefined;
    const mate = (w, long) => this.pick(p, a, w, long); const near = () => { let q = null, m = 1e9; for (const o of this.P) if (o.team === p.team && o !== p && o.k) { let op = 9; for (const e of this.P) if (e.team !== p.team) op = Math.min(op, hyp(e.x - o.x, e.z - o.z)); const l = hyp(o.x - p.x, o.z - p.z); if (l < 4) continue; const s = l - op * 2.2 - (o.x - p.x) * d * .15 + (this.human(o.i) ? -2 : 0); if (s < m) { m = s; q = o; } } return q; };
    if (k === 'kickoff') { const q = this.P[p.team * 11 + (this.H.filter(x => x.team === p.team).length > 1 ? 8 : 10)] ; const m = h && st > .3 ? mate(12) || q : q; ang = Math.atan2(m.x - b.x, m.z - b.z); fn = () => this.rollTo(p, m.x, m.z, m.i, 5); }
    else if (k === 'throw') { const m = (h && st > .3 ? mate(8 + pw * 18) : null) || near(); const x = m ? m.x + m.vx * .5 : p.x + d * 8, z = m ? m.z + m.vz * .5 : p.z * .7; p.h = Math.atan2(x - p.x, z - p.z); p.at = 0; p.kick = { t: EV.throwin, fn: () => { const l = Math.min(26, hyp(x - b.x, z - b.z)); this.launch(p, aim(b, x, .35, z, .45 + l * .035), 'throw', m ? m.i : -1); this.rx = x; this.rz = z; } }; p.act = 'throwin'; return; }
    else if (k === 'penalty') { const ai = !h; let s = ai ? (this.r() < .5 ? -1 : 1) * (.55 + this.r() * .45) : st > .2 ? cl(h.z * 1.25, -1, 1) : 0, P_ = ai ? .3 + this.r() * .4 : pw; act = 'shot'; ang = Math.atan2(d * 11, s * 2.4); fn = () => this.penShot(p, s, P_, ai); }
    else if (k === 'corner') { act = 'drive'; const c = h && st > .3 && t === 'P' && pw < .15; const m = c ? near() : null; if (m) { ang = Math.atan2(m.x - b.x, m.z - b.z); fn = () => this.rollTo(p, m.x, m.z, m.i, 5); act = 'pass'; } else { const z0 = h && st > .3 ? cl(-Math.sign(b.z) * 0 + h.z * 6, -7, 7) : (this.r() - .5) * 9; const L = this.P.filter(o => o.team === p.team && o !== p && o.x * d > 33 && Math.abs(o.z) < 12).sort((x, y) => Math.abs(x.z - z0) - Math.abs(y.z - z0)), q = L[0]; const x = d * (FL - 6.5 - this.r() * 3), z = q ? q.z * .8 : z0; ang = Math.atan2(x - b.x, z - b.z); fn = () => { const l = hyp(x - b.x, z - b.z), e = this.err(p, 2); this.launch(p, aim(b, x + e, 1.8, z + e, .65 + l * .028, Math.sign(b.z) * d * .12), 'cross', q ? q.i : -1); this.rx = x; this.rz = z; if (q) q.run = 1; }; } }
    else { const dg = hyp(d * FL - b.x, b.z); const shot = (h && t === 'S' && dg < 36) || (!h && k === 'free' && dg < 27 && this.r() < .75); if (shot) { act = 'shot'; ang = Math.atan2(d * FL - b.x, -b.z); const s = h ? (st > .25 ? cl(h.z * 1.25, -1, 1) : null) : null, w = h ? pw : .5 + this.r() * .2; fn = () => { this.own = p.i; this.freeShot(p, s, w); }; } else { const long = k === 'goalkick' ? (h ? pw > .3 : this.r() < .5) : pw > .5; const m = (h && st > .3 ? mate(10 + pw * 34, long) : null) || (long ? this.P[p.team * 11 + [9, 6, 7, 5][Math.floor(this.r() * 4)]] : near()); act = long ? 'drive' : 'pass'; ang = Math.atan2(m.x - b.x, m.z - b.z); fn = () => { if (long) { const l = hyp(m.x - b.x, m.z - b.z); this.launch(p, aim(b, m.x, .3, m.z, .62 + l * .032), 'loft', m.i); } else this.rollTo(p, m.x, m.z, m.i, 6); this.rx = m.x; this.rz = m.z; }; } }
    T = k === 'kickoff' ? .32 : k === 'penalty' ? .85 : .62; p.act = ''; p.kick = { t: T, run: T, act, fn, ox: p.x, oz: p.z, a: ang };
  }
  freeShot(p, s, pw) { // فوق الحيطة ومع لفّة
    const b = this.b, d = this.dir[p.team], gk = this.P[(1 - p.team) * 11]; if (s === null) s = b.z > 0 ? -.8 : .8; const ai = this.aiTeam(p.team), D = ai ? this.diff(p.team).shot : .75, g = () => (this.r() + this.r() + this.r() - 1.5) / 1.5; const dg = hyp(d * FL - b.x, b.z), z = s * (GW - .55) + g() * 1.1 * D * dg / 22, y = 1.0 + pw * 1.35 + g() * .55 * D * dg / 22 + Math.max(0, pw - .85) * 6; const duo = this.duoOn && !ai && this.duo >= 1; const T = dg / (20 + pw * 5) + .12; const v = aim(b, d * FL, y, z, T, (z > 0 ? 1 : -1) * d * .42); this.stats[p.team].shots++; this.launch(p, v, 'shot', -1); this.shot = { t: 0, team: p.team, by: p.i, z, y, on: Math.abs(z) < GW && y < GH, duo, done: false, react: .32, e: g() }; if (this.shot.on) this.stats[p.team].on++; }
  // ---------- ضربات الجزاء
  penShot(p, s, pw, ai) { const b = this.b, d = this.dir[p.team], gk = this.P[(1 - p.team) * 11], g = () => (this.r() + this.r() + this.r() - 1.5) / 1.5; const D = ai ? this.diff(p.team).shot : .7; const z = s * (GW - .5) + g() * .55 * D * (1 + pw), y = .25 + pw * 1.55 + g() * .35 * D + Math.max(0, pw - .8) * 7; const sp = 19 + pw * 9; this.launch(p, aim(b, d * FL, Math.max(.12, y), z, hyp(d * FL - b.x, z - b.z) / sp), 'shot', -1); this.shot = { t: 0, team: p.team, by: p.i, z, y, on: Math.abs(z) < GW && y < GH, done: false, react: 9, e: 0 }; if (!this.pens) { this.stats[p.team].shots++; if (this.shot.on) this.stats[p.team].on++; }
    const hk = this.human(gk.i); let side = this.keep; if (hk && !side) side = Math.abs(hk.kz || 0) > .3 ? Math.sign(hk.kz) : 0; if (!hk) { const G = this.aiTeam(gk.team) ? this.diff(gk.team).gk : 1; side = this.r() < .52 / G ? Math.sign(z) : this.r() < .2 ? 0 : -Math.sign(z); } gk.dvx = gk.dvz = 0; if (side) { const tc = 11 / sp; const same = Math.sign(z) === side; this.dive(gk, side * (same ? Math.max(1.2, Math.min(2.6, Math.abs(z) + (this.r() - .5) * .8)) : 2.2), Math.max(.3, tc), y); gk.at = 0; } this.keep = null; }
  penMove(dt) { for (const p of this.P) { this.anim1(p, p.i === this.taker ? 0 : dt); if (p.i !== this.taker) p.vx = p.vz = 0; } const g = this.P[(1 - this.setTeam) * 11]; const h = this.human(g.i); g.z = cl(g.z + (h ? cl(h.z, -1, 1) * .9 : Math.sin(this.t * 2.2) * .5) * dt, -1, 1); g.vz = 0; }
  startPens() { this.pens = { s: [[], []], n: 0, turn: this.r() < .5 ? 0 : 1, order: [0, 0], over: 0 }; this.dir = [1, 1]; this.ev('pens', 0); this.ph = 'wait'; this.pt = 0; this.nextPen(); }
  nextPen() { const q = this.pens, t = q.turn, L = [9, 8, 10, 6, 7, 5, 4, 1, 3, 2], hs = this.H.filter(h => h.team === t); const caps = hs.map(h => h.cap), O = [...caps, ...L.filter(k => !caps.includes(k))]; q.tk = t * 11 + O[q.order[t] % O.length]; this.inNet = 0; this.dir = t === 0 ? [1, -1] : [-1, 1]; if (t === 1) this.dir = [-1, 1]; for (const p of this.P) p.done = null; this.setup('penalty', t, this.dir[t] * (FL - 11), 0); }
  penEnd(ok) { const q = this.pens; if (!q || q.wait) return; q.wait = 2.6; q.res = ok; q.s[q.turn].push(ok); q.order[q.turn]++; this.ev(ok ? 'pgoal' : 'pmiss', q.turn); const s = this.P[this.taker]; if (ok) { s.act = 'win'; s.at = 0; } else { s.act = 'sad'; s.at = 0; } this.shot = null; }
  penWatch(dt) { const q = this.pens; if (!q.wait && this.pt > 3.2) this.penEnd(false); if (q.wait) { q.wait -= dt; if (q.wait <= 0) { q.wait = 0; const a = q.s[0], b = q.s[1], A = a.filter(x => x).length, B = b.filter(x => x).length, ra = Math.max(0, 5 - a.length), rb = Math.max(0, 5 - b.length); let end = A > B + rb || B > A + ra; if (a.length >= 5 && b.length >= 5) end = a.length === b.length && A !== B; if (end) { this.finish(); return; } q.turn = 1 - q.turn; this.nextPen(); } } }
}
// ---------- لقطة صغيرة للشبكة والإعادة
export const FR = 22 * 5 + 7;
export function pack(s) { // مصفوفة أرقام: لكل لاعب x z h act at ثم الكورة
  const a = new Float32Array(FR); for (let i = 0; i < 22; i++) { const p = s.P[i], o = i * 5; a[o] = p.x; a[o + 1] = p.z; a[o + 2] = p.h; a[o + 3] = ACT.indexOf(p.act); a[o + 4] = p.at; } const o = 110; a[o] = s.b.x; a[o + 1] = s.b.y; a[o + 2] = s.b.z; a[o + 3] = s.own; a[o + 4] = s.hands ? 1 : 0; a[o + 5] = s.t; a[o + 6] = s.own >= 0 && !s.hands ? s.P[s.own].gp || 0 : 0; return a;
}
export function meta(s) { return { t: s.t, ph: s.ph, pt: s.pt, k: s.kind, tk: s.taker, st: s.setTeam, sc: s.score, cl: s.clock, hn: s.halfN, dir: s.dir, po: s.poss, own: s.own, hands: s.hands, rcv: s.rcv, H: s.H.map(h => [h.id, h.c, Math.round(s.P[h.c].stam * 100), h.aim === undefined ? -1 : h.aim, h.gz === null || h.gz === undefined ? -9 : Math.round(h.gz * 100) / 100]), ev: s.evs, duo: s.duo, dOn: s.duoOn, dfx: s.duoFx > 0, scr: s.scorer, sct: s.scorT, og: s.og, as: s.assist, G: s.goals, S: s.stats, pens: s.pens && { s: s.pens.s, turn: s.pens.turn, wait: s.pens.wait > 0 }, net: s.inNet || 0, bv: [s.b.vx, s.b.vy, s.b.vz] }; }
