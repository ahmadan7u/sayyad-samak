// الشخصيات: هيكل عظمي، مزج حركات، ومدّ الإيدين والأصابع حتى يمسكوا بعض عن جد
import * as THREE from 'three';
import { U, CM, FM } from './gfx.js';
const NB = 22, NX = 28, TW = 90, cl = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const KEEP = ['pelvis', 'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'lowerarm_l', 'hand_l', 'upperarm_r', 'lowerarm_r', 'hand_r', 'neck_01', 'head'];
export const I = {}; KEEP.forEach((b, i) => I[b] = i); const PAR = [-1, 0, 1, 2, 3, 0, 5, 6, 7, 0, 9, 10, 11, 11, 12, 14, 15, 13, 17, 18, 11, 20];
const UPB = KEEP.map((b, i) => i >= 10 ? 1 : 0), ARM = KEEP.map((b, i) => (i >= 12 && i <= 19) ? 1 : 0), RARM = KEEP.map((b, i) => (i === 13 || (i >= 17 && i <= 19)) ? 1 : 0);
export const CL = {}; let P, BASE, anLoaded; const TX = {}, BIN = {};
export async function loadAnim(base) { BASE = base; const [A, ab, p] = await Promise.all([fetch(base + 'anim.json').then(r => r.json()), fetch(base + 'anim.bin').then(r => r.arrayBuffer()), fetch(base + 'ch/people.json').then(r => r.json())]); P = p; for (const n in A) { const [o, f, loop, ev] = A[n], a = new Int16Array(ab, o, f * 91), d = new Float32Array(f * 91); for (let i = 0; i < d.length; i++) d[i] = i % 91 < 3 ? a[i] / 8000 : a[i] / 32767; CL[n] = { n, f, loop: !!loop, ev, d, dur: (loop ? f : f - 1) / 30 }; } for (const k in P) { const q = P[k], h = q.heads; q.off = PAR.map((p, i) => p < 0 ? h[i] : [h[i][0] - h[p][0], h[i][1] - h[p][1], h[i][2] - h[p][2]]); q.leg = h[0][1] / P.h1.heads[0][1]; } return P; }
export const info = t => P[t];
export function loadBody(t) { return BIN[t] || (BIN[t] = (async () => { const [b, tx] = await Promise.all([fetch(BASE + 'ch/' + t + '.bin?v=3').then(r => { if (!r.ok) throw new Error(t); return r.arrayBuffer(); }), new Promise((ok, no) => new THREE.TextureLoader().load(BASE + 'ch/' + t + '.webp', q => { q.flipY = false; q.colorSpace = THREE.NoColorSpace; q.anisotropy = 4; q.premultiplyAlpha = false; ok(q); }, undefined, () => no(new Error(t))))]); P[t].buf = b; TX[t] = tx; })()); }
export const ready = t => !!(P && P[t] && P[t].buf);
// ---------- رباعيات
const T1 = new Float32Array(91), T2 = new Float32Array(91);
const qm = (o, a, b) => { const x = a[0], y = a[1], z = a[2], w = a[3], X = b[0], Y = b[1], Z = b[2], Q = b[3]; o[0] = w * X + x * Q + y * Z - z * Y; o[1] = w * Y - x * Z + y * Q + z * X; o[2] = w * Z + x * Y - y * X + z * Q; o[3] = w * Q - x * X - y * Y - z * Z; return o; };
const qr = (q, v) => { const x = q[0], y = q[1], z = q[2], w = q[3], tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; };
const qax = (a, t) => { const s = Math.sin(t / 2); return [a[0] * s, a[1] * s, a[2] * s, Math.cos(t / 2)]; };
const nv = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, sb = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dt3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const qft = (a, b) => { a = nv(a); b = nv(b); const d = dt3(a, b); if (d < -.9999) { const c = nv(Math.abs(a[0]) < .9 ? cr(a, [1, 0, 0]) : cr(a, [0, 1, 0])); return [c[0], c[1], c[2], 0]; } const c = cr(a, b), w = 1 + d, l = Math.hypot(c[0], c[1], c[2], w); return [c[0] / l, c[1] / l, c[2] / l, w / l]; };
const qnl = (a, b, t) => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], g = d < 0 ? -t : t, o = [0, 1, 2, 3].map(i => a[i] * (1 - t) + b[i] * g), l = Math.hypot(...o) || 1; return o.map(v => v / l); };
const qbas = (x, y, z) => { const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z)), q = new THREE.Quaternion().setFromRotationMatrix(m); return [q.x, q.y, q.z, q.w]; }, qinv = q => [-q[0], -q[1], -q[2], q[3]];
export const qyaw = h => [0, Math.sin(h / 2), 0, Math.cos(h / 2)];
function sample(c, t, out) { let f = t * 30; if (c.loop) { f %= c.f; if (f < 0) f += c.f; } else f = cl(f, 0, c.f - 1); const i = Math.floor(f), k = f - i, j = c.loop ? (i + 1) % c.f : Math.min(c.f - 1, i + 1), a = i * 91, b = j * 91, d = c.d; for (let q = 0; q < 91; q++) out[q] = d[a + q] + (d[b + q] - d[a + q]) * k; }
function mix(o, s, w, mask) { if (w <= 0) return; if (!mask) for (let q = 0; q < 3; q++) o[q] += (s[q] - o[q]) * w; for (let i = 0; i < NB; i++) { if (mask && !mask[i]) continue; const b = 3 + i * 4, d = o[b] * s[b] + o[b + 1] * s[b + 1] + o[b + 2] * s[b + 2] + o[b + 3] * s[b + 3], g = d < 0 ? -w : w; for (let q = 0; q < 4; q++) o[b + q] = o[b + q] * (1 - w) + s[b + q] * g; } }
// تكبير وتصغير الخطوة: نبعد الفخذ والإيد عن وضعهم الوسطي
const AMP = [1, 5, 14, 17]; function amp(c, o, k) { if (!c.mean) { const m = c.mean = {}; for (const b of AMP) { const q = [0, 0, 0, 0], i = 3 + b * 4; for (let f = 0; f < c.f; f++) { const a = f * 91 + i, d = c.d, g = d[a] * d[i] + d[a + 1] * d[i + 1] + d[a + 2] * d[i + 2] + d[a + 3] * d[i + 3] < 0 ? -1 : 1; for (let u = 0; u < 4; u++) q[u] += d[a + u] * g; } const l = Math.hypot(...q); m[b] = q.map(v => v / l); } } for (const b of AMP) { const i = 3 + b * 4, m = c.mean[b], g = m[0] * o[i] + m[1] * o[i + 1] + m[2] * o[i + 2] + m[3] * o[i + 3] < 0 ? -1 : 1; let l = 0; for (let u = 0; u < 4; u++) { o[i + u] = m[u] * g * (1 - k) + o[i + u] * k; l += o[i + u] ** 2; } l = Math.sqrt(l) || 1; for (let u = 0; u < 4; u++) o[i + u] /= l; } }
export class Anim {
  constructor(tag) { this.o = new Float32Array(91); this.W = new Float32Array(NX * 4); this.J = new Float32Array(NX * 3); this.B = new Float32Array(NX * 12); this.ph = Math.random(); this.t = Math.random() * 9; this.w = [1, 0, 0, 0]; this.cur = null; this.cw = 0; this.ct = 0; this.old = null; this.upw = 0; this.upc = null; this.upt = 0; this.ly = 0; this.lp = 0; this.lean = 0; this.pit = 0; this.f = [.35, .35]; this.th = [.2, .2]; this.set(tag); }
  set(tag) { this.tag = tag; this.p = P[tag]; }
  // st: x y z h, sp سرعة الحركة, act {n, t?}, up حركة إيدين, lookY/lookP راس, q اتجاه كامل، hip مكان الحوض
  update(st, dt) {
    const o = this.o, g = this.w, sp = st.sp || 0; this.t += dt; const tw = [0, 0, 0, 0]; if (sp < .12) tw[0] = 1; else if (sp < 1.95) { tw[1] = Math.min(1, (sp - .12) / .4); tw[0] = 1 - tw[1]; } else if (sp < 3.2) { tw[2] = Math.min(1, (sp - 1.95) / .6); tw[1] = 1 - tw[2]; } else { tw[3] = Math.min(1, (sp - 3.2) / .9); tw[2] = 1 - tw[3]; }
    const k = 1 - Math.exp(-dt * 9); let tot = 0; for (let i = 0; i < 4; i++) { g[i] += (tw[i] - g[i]) * k; tot += g[i]; }
    // طول الخطوة من الحركة نفسها، حتى الرجل تثبت عالأرض وما تتزحلق
    const mv = g[1] + g[2] + g[3], str = mv > .02 ? (g[1] * 1.40 + g[2] * 2.32 + g[3] * 2.52) / mv * this.p.leg : 1.4, nat = mv > .02 ? (g[1] * 1.34 + g[2] * 3.0 + g[3] * 3.65) / mv : 1.3; const am = cl(Math.sqrt(sp / nat), .55, 1.24); this.am = am; if (sp > .05) { this.ph += (st.back ? -1 : 1) * dt * sp / (str * am); this.ph -= Math.floor(this.ph); }
    let first = true, acc = 0; const L = [CL[st.idle || 'stand'], CL.walk, CL.jog, CL.run]; for (let i = 0; i < 4; i++) { const w = g[i] / tot; if (w < .01) continue; sample(L[i], i ? this.ph * L[i].dur : this.t, T1); if (i) amp(L[i], T1, am); acc += w; if (first) { o.set(T1); first = false; } else mix(o, T1, w / acc); }
    const an = st.act || null; if (an !== this.cur) { if (this.cur && this.cw > .05) { this.old = this.cur; this.ot = this.ct; this.ow = this.cw; } this.cur = an; this.cw = 0; this.ct = st.at0 || 0; }
    if (this.old) { this.ow -= dt * 3.4; if (this.ow <= 0) this.old = null; else { sample(CL[this.old], this.ot += dt, T1); mix(o, T1, cl(this.ow, 0, 1)); } }
    if (an) { this.ct = st.at !== undefined ? st.at : this.ct + dt * (st.rate || 1); this.cw = Math.min(1, this.cw + dt * (st.snap ? 60 : 4.2)); sample(CL[an], this.ct, T1); const e = this.cw * this.cw * (3 - 2 * this.cw); mix(o, T1, e); }
    if (st.up) { if (st.up !== this.upn) { this.upn = st.up; this.upc = CL[st.up]; this.upt = 0; } } this.upt += dt; this.upw += ((st.up ? 1 : 0) - this.upw) * (1 - Math.exp(-dt * 6)); if (this.upw > .02 && this.upc) { sample(this.upc, st.upT !== undefined ? st.upT : this.upt, T1); mix(o, T1, this.upw, st.upm === 'arm' ? ARM : st.upm === 'r' ? RARM : UPB); }
    for (let i = 0; i < NB; i++) { const b = 3 + i * 4, l = 1 / (Math.hypot(o[b], o[b + 1], o[b + 2], o[b + 3]) || 1); o[b] *= l; o[b + 1] *= l; o[b + 2] *= l; o[b + 3] *= l; }
    const free = an ? 1 - this.cw : 1, dh = this.h0 === undefined || dt <= 0 ? 0 : wrap(st.h - this.h0) / dt; this.h0 = st.h; this.lean += (cl(-dh * sp * .014, -.3, .3) - this.lean) * (1 - Math.exp(-dt * 6)); this.pit += (cl(sp * .012, 0, .12) - this.pit) * k;
    const s = 1 - Math.exp(-dt * 5); this.ly += (cl(st.lookY || 0, -1.15, 1.15) - this.ly) * s; this.lp += (cl(st.lookP || 0, -.6, .6) - this.lp) * s; const rl = (i, ax, a) => { const b = 3 + i * 4, q = qm([], [o[b], o[b + 1], o[b + 2], o[b + 3]], qax(ax, a)); o[b] = q[0]; o[b + 1] = q[1]; o[b + 2] = q[2]; o[b + 3] = q[3]; }; rl(21, [0, 1, 0], this.ly * .6); rl(20, [0, 1, 0], this.ly * .3); rl(21, [1, 0, 0], this.lp * .65); rl(20, [1, 0, 0], this.lp * .35);
    if (st.bend) { rl(9, [1, 0, 0], st.bend * .4); rl(10, [1, 0, 0], st.bend * .6); } const br = Math.sin(this.t * 1.5) * .012; rl(11, [1, 0, 0], br); rl(21, [1, 0, 0], -br);
    let rq = st.q || qyaw(st.h); if (!st.q && (Math.abs(this.lean) > .004 || this.pit > .004)) rq = qm([], qm([], rq, qax([1, 0, 0], this.pit * free)), qax([0, 0, 1], this.lean * free)); this.rq = rq; this.solve(st);
  }
  solve(st) {
    const o = this.o, off = this.p.off, W = this.W, J = this.J, lg = this.p.leg;
    for (let i = 0; i < NB; i++) { const b = 3 + i * 4, pi = PAR[i], l = [o[b], o[b + 1], o[b + 2], o[b + 3]]; let pq, pp, of; if (pi < 0) { pq = this.rq; pp = [st.x, st.y, st.z]; of = [o[0], o[1] * lg, o[2]]; if (st.hip) { pp = st.hip; of = [0, 0, 0]; } } else { pq = W.subarray(pi * 4, pi * 4 + 4); pp = [J[pi * 3], J[pi * 3 + 1], J[pi * 3 + 2]]; of = off[i]; } const v = qr(pq, of); J[i * 3] = pp[0] + v[0]; J[i * 3 + 1] = pp[1] + v[1]; J[i * 3 + 2] = pp[2] + v[2]; const q = qm([], pq, l); W.set(q, i * 4); }
  }
  j(i) { return [this.J[i * 3], this.J[i * 3 + 1], this.J[i * 3 + 2]]; }
  // نقطة على عظمة: إزاحة بوضعية الوقوف
  at(i, v) { const r = qr(this.W.subarray(i * 4, i * 4 + 4), v); return [this.J[i * 3] + r[0], this.J[i * 3 + 1] + r[1], this.J[i * 3 + 2] + r[2]]; }
  shift(v) { for (let i = 0; i < NB; i++) { this.J[i * 3] += v[0]; this.J[i * 3 + 1] += v[1]; this.J[i * 3 + 2] += v[2]; } }
  limb(a, b, c, T, w, pole, kids) { // مفصلين لهدف
    if (w <= .001) return; const J = this.J, W = this.W, A = this.j(a), B = this.j(b), C = this.j(c); T = [C[0] + (T[0] - C[0]) * w, C[1] + (T[1] - C[1]) * w, C[2] + (T[2] - C[2]) * w]; const l1 = Math.hypot(...sb(B, A)), l2 = Math.hypot(...sb(C, B)); let d = sb(T, A), D = Math.hypot(...d); const mx = (l1 + l2) * .998; if (D > mx) { T = [A[0] + d[0] / D * mx, A[1] + d[1] / D * mx, A[2] + d[2] / D * mx]; D = mx; } const u = nv(sb(T, A)); let p = pole ? pole.map((v, i) => v * w + (B[i] - A[i]) * (1 - w) * 2) : sb(B, A); const du = dt3(p, u); p = nv([p[0] - u[0] * du, p[1] - u[1] * du, p[2] - u[2] * du]); const ca = cl((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1), sa = Math.sqrt(1 - ca * ca), E = [A[0] + (u[0] * ca + p[0] * sa) * l1, A[1] + (u[1] * ca + p[1] * sa) * l1, A[2] + (u[2] * ca + p[2] * sa) * l1];
    const R1 = qft(sb(B, A), sb(E, A)), R2 = qft(sb(C, B), sb(T, E)); W.set(qm([], R1, W.subarray(a * 4, a * 4 + 4)), a * 4); W.set(qm([], R2, W.subarray(b * 4, b * 4 + 4)), b * 4); const h = c * 4; if (!kids) W.set(qm([], R2, W.subarray(h, h + 4)), h); J.set(E, b * 3); J.set(T, c * 3); if (kids) { const f = this.p.off[kids], v = qr(W.subarray(h, h + 4), f); J.set([T[0] + v[0], T[1] + v[1], T[2] + v[2]], kids * 3); }
  }
  hand(s, T, w = 1, pole) { const r = s ? 17 : 14; this.limb(r, r + 1, r + 2, T, w, pole); }
  foot(s, T, w = 1, pole) { const r = s ? 5 : 1; this.limb(r, r + 1, r + 2, T, w, pole, r + 3); }
  aim(s, fd, pd, w = 1) { // اتجاه الأصابع والكف
    const [, , p0, f0] = this.p.fing[s], h = (s ? 19 : 16) * 4, x0 = nv(f0), z0 = nv(cr(x0, p0)), y0 = cr(z0, x0), x = nv(fd), z = nv(cr(x, pd)), y = cr(z, x), t = qm([], qbas(x, y, z), qinv(qbas(x0, y0, z0))); this.W.set(qnl(this.W.subarray(h, h + 4), t, w), h); }
  palm(s) { const h = s ? 19 : 16, [, , p0, f0] = this.p.fing[s], q = this.W.subarray(h * 4, h * 4 + 4); return { p: qr(q, p0), f: qr(q, f0), c: this.at(h, [f0[0] * .075 + p0[0] * .022, f0[1] * .075 + p0[1] * .022, f0[2] * .075 + p0[2] * .022]) }; }
  curl(s, f, t, k = 1) { this.f[s] += (f - this.f[s]) * k; this.th[s] += (t - this.th[s]) * k; }
  finish() { // أصابع + مصفوفات الرسم
    const W = this.W, J = this.J, H = this.p.heads, B = this.B; for (let s = 0; s < 2; s++) { const h = s ? 19 : 16, e = 22 + s * 3, [ca, ta] = this.p.fing[s], hq = W.subarray(h * 4, h * 4 + 4), of = (i, p) => [H[i][0] - H[p][0], H[i][1] - H[p][1], H[i][2] - H[p][2]]; let q = qm([], hq, qax(ca, this.f[s] * 1.25)); W.set(q, e * 4); J.set(this.at(h, of(e, h)), e * 3); W.set(qm([], q, qax(ca, this.f[s] * 1.5)), e * 4 + 4); J.set(this.at(e, of(e + 1, e)), e * 3 + 3); W.set(qm([], hq, qax(ta, this.th[s] * .9)), e * 4 + 8); J.set(this.at(h, of(e + 2, h)), e * 3 + 6); }
    for (let i = 0; i < NX; i++) { const a = W[i * 4], b = W[i * 4 + 1], c = W[i * 4 + 2], d = W[i * 4 + 3], h = H[i], m = i * 12, x = J[i * 3], y = J[i * 3 + 1], z = J[i * 3 + 2], m0 = 1 - 2 * (b * b + c * c), m1 = 2 * (a * b - c * d), m2 = 2 * (a * c + b * d), m3 = 2 * (a * b + c * d), m4 = 1 - 2 * (a * a + c * c), m5 = 2 * (b * c - a * d), m6 = 2 * (a * c - b * d), m7 = 2 * (b * c + a * d), m8 = 1 - 2 * (a * a + b * b); B[m] = m0; B[m + 1] = m1; B[m + 2] = m2; B[m + 3] = x - (m0 * h[0] + m1 * h[1] + m2 * h[2]); B[m + 4] = m3; B[m + 5] = m4; B[m + 6] = m5; B[m + 7] = y - (m3 * h[0] + m4 * h[1] + m5 * h[2]); B[m + 8] = m6; B[m + 9] = m7; B[m + 10] = m8; B[m + 11] = z - (m6 * h[0] + m7 * h[1] + m8 * h[2]); }
  }
  // مصفوفة لغرض بالإيد
  grip(s, M, up) { const h = this.palm(s), x = new THREE.Vector3(...h.p), y = new THREE.Vector3(...(up || [0, 1, 0])), z = new THREE.Vector3().crossVectors(x, y).normalize(); x.crossVectors(y, z).normalize(); M.makeBasis(x, y, z); M.setPosition(h.c[0] + h.p[0] * .02, h.c[1] + h.p[1] * .02, h.c[2] + h.p[2] * .02); return M; }
}
export const vec = { qm, qr, qax, nv, sb, cr, dt3, qnl, qft, qinv };
// ---------- الرسم
const SK = `precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute float part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`;
const VS = SK + `varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
#ifdef MORPH
attribute vec3 m0,m1,m2,m3;
#endif
void main(){ vec3 q=position*2.0479375;
#ifdef MORPH
 vec4 w=BB(86); q+=(m0*w.x+m1*w.y+m2*w.z+m3*w.w)*.05;
#endif
 vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vPt=int(part+.5); vHc=BB(84); vPr=BB(85); vTi=BB(87); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const FS = `uniform sampler2D uT; varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
void main(){ if(uBed.w>0.&&vP.z>uBed.z&&vP.z<uBed.z+1.6&&abs(vP.x-uBed.x)<1.2&&vP.y>uBed.y&&vP.y<uBed.y+1.4) discard; vec4 t=texture(uT,vU); float nr=length(uCam-vP); float cov=1.; if(vPt==6||vPt==5){ float w=max(fwidth(t.a),.02); cov=vPt==5?clamp(t.a*1.15-.12,0.,1.):clamp((t.a-.40)/w+.5,0.,1.); if(cov<.05) discard; } vec3 N=normalize(vN),V=normalize(uCam-vP); if(dot(N,V)<0.&&vPt==6) N=-N; vec3 a=t.rgb*t.rgb; float sv=min(sunV(vP,N*.35),dynS(vP,N)); float nl=dot(N,uSunD),nv=max(dot(N,V),0.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.); vec3 c; 
 float ao=vPr.x*mix(.72,1.,smoothstep(-.6,.6,N.y+.35)); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(1.5,.92,.45)*vPr.y*uNight*(.45+.55*max(N.y,0.))+vec3(1.22,1.02,.78)*vPr.z*(.62+.38*N.y); if(uNight>.05) amb+=head(vP,N);
 amb+=vec3(.05,.055,.075)*uNight;
 if(vPt==0){ vec3 wr=clamp((vec3(nl)+vec3(.36,.22,.16))/vec3(1.36,1.22,1.16),0.,1.); wr*=wr*.35+.65; c=a*(amb*1.18+uSun*wr*sv); float f=pow(1.-nv,4.); c+=uSun*sv*(pow(nh,28.)*.085+pow(nh,90.)*.05)*step(0.,nl)+(uSky*ao+vec3(.5,.4,.3)*vPr.z)*f*.10; c+=a*uSun*sv*pow(max(dot(-V,uSunD),0.),3.)*f*.6; c+=uSun*sunV(vP,vec3(0.))*pow(1.-nv,3.)*pow(max(dot(-V,uSunD),0.),1.5)*vec3(1.,.55,.4)*.7; c+=vPr.w*(uSky*.25*pow(nv,3.)+uSun*sv*pow(nh,120.)*.5); }
 else if(vPt==6){ float l=t.r; a=vHc.rgb*(.25+1.5*l*l); c=a*(amb+uSun*sv*(max(nl,0.)*.8+.2)); vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); float s=pow(sqrt(max(0.,1.-th*th)),70.); c+=(uSun*sv*.30+amb*.10)*s*l*(vHc.rgb*1.4+.12); }
 else if(vPt==4){ c=a*(amb*1.05+uSun*max(nl*.6+.3,0.)*sv)*.95; vec3 r=reflect(-V,N); c+=(uSun*sv+vec3(.8))*pow(max(dot(r,normalize(vec3(.3,.75,.3)+V*.6)),0.),90.)*.35+skyb(vec3(r.x,abs(r.y),r.z))*.035*ao; }
 else if(vPt==5){ c=(a*.4+vHc.rgb*.55)*(amb+uSun*max(nl,0.)*sv); }
 else { if(vPt==1) a=mix(a,(dot(a,vec3(.33)))*vTi.rgb*2.6,vTi.w); c=a*(amb+uSun*max(nl,0.)*sv); float f=pow(1.-nv,3.); c+=a*f*(amb*.9+uSun*sv*.12); c+=uSun*sunV(vP,vec3(0.))*pow(1.-nv,2.6)*max(dot(-V,uSunD)*.7+.3,0.)*(.05+a*.8)*.6; if(vPt==3) c+=uSun*sv*pow(nh,40.)*.25+uSky*f*.12*ao; c+=vPr.w*uSky*.12*pow(nv,2.); c*=1.-.35*vPr.w; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`;
export class Crowd {
  constructor(scene, dyn, max = 48) { this.max = max; this.scene = scene; this.dyn = dyn; this.data = new Float32Array(TW * max * 4); const t = this.tex = new THREE.DataTexture(this.data, TW, max, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; this.B = {}; this.list = []; this.hi = 7; this.mid = 32; this.dmat = new THREE.ShaderMaterial({ uniforms: { uB: { value: t } }, vertexShader: 'precision highp float;' + SK + 'void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}', side: THREE.DoubleSide }); }
  geo(tag, lod, max) { const p = P[tag], [vo, nvv, io, ni, mo] = p.mesh[lod], b = p.buf, A = THREE.InterleavedBufferAttribute, i16 = new THREE.InterleavedBuffer(new Int16Array(b, vo, nvv * 12), 12), u8 = new THREE.InterleavedBuffer(new Uint8Array(b, vo, nvv * 24), 24), i8 = new THREE.InterleavedBuffer(new Int8Array(b, vo, nvv * 24), 24), u16 = new THREE.InterleavedBuffer(new Uint16Array(b, vo, nvv * 12), 12), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new A(i16, 3, 0, true)); g.setAttribute('part', new A(u8, 1, 6)); g.setAttribute('normal', new A(i8, 3, 8, true)); g.setAttribute('uv', new A(u16, 2, 6, true)); g.setAttribute('bj', new A(u8, 4, 16)); g.setAttribute('bw', new A(u8, 4, 20, true)); if (lod === 'hi' && mo) { const m = new THREE.InterleavedBuffer(new Int8Array(b, mo, nvv * 16), 16); for (let i = 0; i < 4; i++) g.setAttribute('m' + i, new A(m, 3, i * 4, true)); } g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, io, ni), 1)); const row = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); row.setUsage(THREE.DynamicDrawUsage); g.setAttribute('row', row); g.instanceCount = 0; return { g, row }; }
  batch(tag, lod) { const id = tag + lod; let e = this.B[id]; if (e) return e; const { g, row } = this.geo(tag, lod, this.max), morph = lod === 'hi' && P[tag].mesh.hi[4]; const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, uB: { value: this.tex }, uT: { value: TX[tag] } }, vertexShader: CM + VS, fragmentShader: FM + FS, defines: morph ? { MORPH: 1 } : {}, side: THREE.DoubleSide, alphaToCoverage: true })); m.frustumCulled = false; m.renderOrder = 1; this.scene.add(m); return this.B[id] = { g, row, m, n: 0 }; }
  shadow(tag, lod) { const id = 's' + tag + lod; let e = this.B[id]; if (e) return e; const { g, row } = this.geo(tag, lod, this.max); const m = new THREE.Mesh(g, this.dmat); m.frustumCulled = false; this.dyn.add(m); return this.B[id] = { g, row, m, n: 0 }; }
  // p: {an, tag, hair:[r,g,b], pr:[ao,ln,la,wet], mo:[blink,smile,pout,jaw], tint:[r,g,b,w]}
  fo = { x: 0, z: 0 };
  begin() { this.n = 0; for (const k in this.B) this.B[k].n = 0; }
  put(p, cam) { if (this.n >= this.max || !ready(p.tag)) return; const r = this.n++, o = r * TW * 4, d = this.data; d.set(p.an.B, o); d.set(p.hair, o + 336); d.set(p.pr, o + 340); d.set(p.mo || M0, o + 344); d.set(p.tint || M0, o + 348); const J = p.an.J, D = Math.hypot(J[0] - cam.x, J[1] - cam.y, J[2] - cam.z), k = P[p.tag].mesh; let l = D < this.hi && k.hi ? 'hi' : D < this.mid ? 'mid' : 'low'; const e = this.batch(p.tag, l); e.row.array[e.n++] = r; if (Math.hypot(J[0] - this.fo.x, J[2] - this.fo.z) < 22) { const s = this.shadow(p.tag, D < 12 ? 'mid' : 'low'); s.row.array[s.n++] = r; } }
  end() { for (const k in this.B) { const e = this.B[k]; e.g.instanceCount = e.n; e.m.visible = e.n > 0; if (e.n) e.row.needsUpdate = true; } this.tex.needsUpdate = true; }
}
const M0 = [0, 0, 0, 0];
