// النادي: نقاط بتنكسب من الماتشات، سوق لاعبين بيتجدد، وتطوير. كله محفوظ عجوال صاحبه
import { POS, BENCH, over, posOf } from './sim.js';
import { freeAgent } from './data.js';
export const MAXUP = 8, posAt = i => i < 11 ? POS[i] : BENCH[i - 11];
export const club = { c: 600, t: {}, b: '' }; // c نقاط، t تعديلات كل فريق حسب الخانة، b اللي انشرى من السوق الحالي
let put = () => {};
export function openClub(txt, save) { put = save; try { const s = JSON.parse(txt || 'null'); if (s && s.c >= 0) Object.assign(club, { c: Math.floor(s.c), t: s.t || {}, b: s.b || '' }); } catch (e) {} }
const keep = () => put(JSON.stringify(club));
export const mods = id => club.t[id];
// بيطبّق التعديلات عالتشكيلة (وبتنبعت مع وصف الماتش، فبتطلع نفسها عالجوالين)
export function apply(list, x) {
  if (!x || typeof x !== 'object') return list;
  for (const k in x) { const p = list[k], m = x[k]; if (!p || !m) continue; if (m.p && Array.isArray(m.p.a) && !p.gk === (m.p.pos !== 'G')) { const { name, k: g, skin, hc, hair, beard, scale, a } = m.p; Object.assign(p, { name, k: g === 'f' ? 'f' : 'm', skin, hc, hair, beard, scale, a: a.map(v => Math.max(0, Math.min(95, +v || 0))), bought: true }); } p.up = Math.max(0, Math.min(MAXUP, m.u | 0)); if (p.up) p.a = p.a.map(v => v ? Math.min(97, v + p.up) : 0); }
  return list;
}
export const price = o => Math.round((60 + Math.max(0, o - 70) ** 2 * 7) / 10) * 10, trainCost = up => 80 + up * 60;
export const gain = (win, goals, diff) => Math.round((win > 0 ? 300 : win === 0 ? 150 : 80) * (.8 + diff * .25) / 10) * 10 + goals * 20;
export const earn = n => { club.c += n; keep(); };
export function train(id, i, up) { const c = trainCost(up); if (up >= MAXUP || club.c < c) return false; club.c -= c; const t = club.t[id] = club.t[id] || {}; (t[i] = t[i] || {}).u = up + 1; keep(); return true; }
// السوق: 8 لاعبين، بيتغيروا كل يوم وبعد كل 3 ماتشات
export const stamp = n => Math.floor(Date.now() / 864e5) * 100 + Math.floor(n / 3) % 100;
export function market(st) { const taken = club.b.startsWith(st + ':') ? club.b.slice(String(st).length + 1).split('') : []; return ['ST', 'CB', 'W', 'CM', 'FB', 'G', 'DM', ['ST', 'W', 'CB', 'CM'][st % 4]].map((pos, i) => { const p = freeAgent(pos, st * 11 + i * 131 + 5, [2, 9, 5, 0, 7, 4, 10, 6][(st + i) % 8]); p.o = over(p.a, pos); p.cost = price(p.o); p.sold = taken.includes(String(i)); p.id = i; return p; }); }
export function weakest(list, pos) { let b = -1; list.forEach((p, i) => { if (p.pos === pos && i !== 8 && i !== 9 && (b < 0 || over(p.a, pos) < over(list[b].a, pos))) b = i; }); return b; }
export function buy(id, slot, p, st) { if (p.sold || club.c < p.cost || slot < 0) return false; club.c -= p.cost; const { name, k, skin, hc, hair, beard, scale, a, pos } = p; (club.t[id] = club.t[id] || {})[slot] = { p: { name, k, skin, hc, hair, beard: +beard.toFixed(2), scale: +scale.toFixed(3), a, pos } }; club.b = (club.b.startsWith(st + ':') ? club.b : st + ':') + p.id; keep(); return true; }
// أحسن تشكيلة للخطة: الأقوى بمركزه أول
export function best(sq, fm, C) {
  const o = Array(11).fill(-1), used = new Set(); for (const k in C) { o[k] = +k; used.add(+k); } const g = over(sq[0].a, 'G') >= over(sq[11].a, 'G') ? 0 : 11; o[0] = g; used.add(0); used.add(11); const L = [];
  for (let k = 1; k < 11; k++) if (o[k] < 0) sq.forEach((p, i) => { if (!used.has(i)) L.push([over(p.a, posOf(fm, k)) + (p.pos === posOf(fm, k) ? 6 : 0), k, i]); }); L.sort((a, b) => b[0] - a[0]); for (const [, k, i] of L) if (o[k] < 0 && !used.has(i)) { o[k] = i; used.add(i); } return o;
}
