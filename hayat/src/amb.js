// حياة الشارع: سيارات مصفوفة عالرصيف، وناس قاعدة وواقفة بتحكي. نفس المكان عند التلفونين بدون شبكة
import { mkVeh, COLORS } from './veh.js';
const SX = [-200, -100, 0, 100, 200], SZ = [-160, -60, 40, 140, 220], S = Math.sin, C = Math.cos;
const seed = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const PK = 5.02; // بعد السيارة المصفوفة عن نص الشارع
export function parked(W, info, veh) {
  const R = seed(777), T = ['sedan', 'hatch', 'suv', 'three', 'teal', 'van', 'pickup', 'lux', 'mini', 'hatch', 'coupe'], CC = [1, 6, 3, 2, 6, 0, 1, 5, 3, 6, 9, 4, 1], out = []; let n = 0;
  const add = (x, y, z, h) => { const t = T[R() * T.length | 0], c = COLORS[CC[R() * CC.length | 0]]; if (veh.some(v => Math.hypot(v.x - x, v.z - z) < 5)) return; out.push(mkVeh('r' + n++, t, c, x, y, z, h, { I: info[t], wh: R() * 3 | 0, own: 'x', pk: 1 })); };
  const row = (fx, a, b) => { for (let s = a + 19, run = 0; s < b - 18; s += 6.1) { if (run <= 0) run = R() < .3 ? 1 + (R() * 4 | 0) : -(1 + (R() * 5 | 0)); if (run > 0) { fx(s + R() * .5); run--; } else { run++; if (run === 0) run = 0; } } };
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (const d of [1, -1]) { if ((i === 0 && d < 0) || (i === 4 && d > 0)) continue; row(s => add(SX[i] + d * PK, 4, s, d > 0 ? Math.PI : 0), SZ[j], SZ[j + 1]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) for (const d of [1, -1]) { if (j === 0 && d < 0) continue; row(s => add(s, 4, SZ[j] + d * PK, d > 0 ? Math.PI / 2 : -Math.PI / 2), SX[i], SX[i + 1]); }
  // المواقف: نتركلكم أماكن فاضية
  W.W.park.forEach((p, i) => { if (i % 3 === 2) add(p[0], p[1], p[2], p[3]); }); return out;
}
export function folk(W, pts) {
  const R = seed(4242), out = []; let n = 0; const tint = () => [.25 + R() * .75, .25 + R() * .7, .25 + R() * .75, .8]; const add = o => { out.push({ id: 'm' + n, tag: 'n' + ((n * 5 + (R() * 3 | 0)) % 8), tint: tint(), ph: R() * 40, ...o }); n++; };
  pts.forEach((p, i) => { const x = p.p[0]; if (x > 250) return; if (p.t === 'bench' && i % 3 === 0) { p.occ = 1; const l = [C(p.h), -S(p.h)], two = R() < .6; for (const s of two ? [.3, -.3] : [.2]) add({ k: 'sit', st: 'bench', x: p.p[0] + l[0] * s, y: p.p[1], z: p.p[2] + l[1] * s, h: p.h, tk: two ? -Math.sign(s) : 0 }); } });
  const tb = {}; pts.forEach(p => { if (p.t === 'seat' && p.p[0] < 250) { const k = p.tb.join(); (tb[k] = tb[k] || []).push(p); } }); Object.values(tb).forEach((L, i) => { const p = L[0].p; if (p[2] < 203 ? !(p[0] > 28 && p[2] > 193) : i % 2) return; L.forEach((p, q) => { p.occ = 1; add({ k: 'sit', st: 'seat', x: p.p[0], y: p.p[1], z: p.p[2], h: p.h, tk: q % 2 ? 2 : 3 }); }); });
  const fr = (x, z) => { const o = { x, z }; return !W.push(o, .45, 4.16, 1.7, .4) && Math.abs(W.floor(x, z, 5, .5) - 4.16) < .12; };
  const grp = (x, z, a) => { const m = R(), d = .5, u = [S(a), C(a)]; const P = [[x + u[0] * d, z + u[1] * d, a + Math.PI], [x - u[0] * d, z - u[1] * d, a]]; if (!P.every(p => fr(p[0], p[1]))) return; if (m < .3) add({ k: 'phone', x, y: 4.16, z, h: a + 1.57 }); else { P.forEach((p, i) => add({ k: 'talk', x: p[0], y: 4.16, z: p[1], h: p[2] + (R() - .5) * .3, tk: i })); if (m > .75 && fr(x + u[1] * .85, z - u[0] * .85)) add({ k: 'listen', x: x + u[1] * .85, y: 4.16, z: z - u[0] * .85, h: Math.atan2(-u[1], u[0]) }); } };
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (const d of [1, -1]) for (let q = 0; q < 2; q++) if (R() < .85 && !(i === 0 && d < 0) && !(i === 4 && d > 0)) grp(SX[i] + d * 10.1, SZ[j] + 18 + R() * (SZ[j + 1] - SZ[j] - 36), R() * 6.28);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) for (const d of [1, -1]) for (let q = 0; q < 2; q++) if (R() < .85 && !(j === 0 && d < 0)) grp(SX[i] + 18 + R() * 64, SZ[j] + d * 10.1, R() * 6.28);
  for (let i = 0; i < 14; i++) grp(-50 + (i % 2 ? 1 : -1) * (2.2 + R() * 2.6), 149 + i * 4.3, R() * 6.28); for (let i = 0; i < 6; i++) grp(-88 + i * 14, 180, R() * 6.28); for (let i = 0; i < 7; i++) grp(-90 + R() * 80, -48 + R() * 76, R() * 6.28); for (let i = 0; i < 6; i++) grp(14 + R() * 70, 150 + R() * 56, R() * 6.28); return out;
}
export const awake = h => h > 6.4 && h < 23.2;
