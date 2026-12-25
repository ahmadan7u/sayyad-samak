// الطريق للهدف: بيطلع من البيت من الباب، وبيمشي عالرصيف (أو نص الشارع بالسيارة) لحد المكان
const SX = [-200, -100, 0, 100, 200], SZ = [-160, -60, 40, 140, 220], hyp = Math.hypot;
const UP = [[294.9, 167.2], [295.8, 162], [295.4, 158.75], [287.9, 158.75], [288.1, 161], [295.6, 161.4]], OUT = [[296.3, 159.6], [296.3, 156.6], [296.5, 148.5], [296.5, 143.6]];
const inHome = p => p.x > 287 && p.x < 305 && p.z > 158 && p.z < 172;
const near = (P, p) => { let b = 0, d = 1e9; P.forEach((q, i) => { const e = hyp(q[0] - p.x, q[1] - p.z); if (e < d) { d = e; b = i; } }); return b; };
// شبكة كل الشوارع: نقاط ووصلات، وأقصر طريق عليها
let NG = null; function net(W) { if (NG) return NG; const N = [], E = [], add = (x, z, y, g) => { N.push({ x, z, y, g, e: [] }); return N.length - 1; }, link = (a, b) => { const l = hyp(N[a].x - N[b].x, N[a].z - N[b].z); N[a].e.push([b, l]); N[b].e.push([a, l]); E.push([a, b, l]); };
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) add(SX[i], SZ[j], 4, 1); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { if (i < 4) link(i * 5 + j, i * 5 + j + 5); if (j < 4) link(i * 5 + j, i * 5 + j + 1); }
  const road = (R, from, k = 4) => { let l = from; const o = []; R.forEach((q, i) => { if (i % k && i !== R.length - 1) return; const n = add(q[0], q[2], q[1], 0); o.push(n); if (l >= 0) link(l, n); l = n; }); return o; }; const at = (O, x, z) => O.reduce((b, n) => hyp(N[n].x - x, N[n].z - z) < hyp(N[b].x - x, N[b].z - z) ? n : b, O[0]);
  const m = road(W.roads.mount[0], 2, 3); road(W.roads.cape[0], 4); const air = road(W.roads.air[0], 10), east = road(W.roads.east[0], 23), ring = road(W.roads.ring[0], -1); link(at(air, 0, -212), ring[0]); link(ring[ring.length - 1], at(east, 326, 140)); const top = add(-345, -8, 72.8, 0); link(m[m.length - 1], top); return NG = { N, E }; }
function proj(G, p) { let b = null; for (const [i, j, l] of G.E) { const a = G.N[i], c = G.N[j], dx = c.x - a.x, dz = c.z - a.z, k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / (l * l || 1))), x = a.x + dx * k, z = a.z + dz * k, y = a.y + (c.y - a.y) * k, d = hyp(p.x - x, p.z - z) + Math.max(0, Math.abs(y - (p.y || 4)) - 4) * 6; if (!b || d < b.d) b = { d, x, z, i, j, k, l }; } return b; }
export function navPath(p, t, W, car) {
  const s = [p.x, p.z], e = [t.x, t.z], hp = inHome(p), ht = inHome(t), stairs = hp && p.z < 159.4 && p.x < 295.3 && p.y > 4.5; let pre = [], q = p;
  if (hp) { if (ht) { if ((p.y > 6.2) === (t.y > 6.2) && !stairs) return [s, e]; return [s, ...(stairs ? (t.y > 6.2 ? [UP[2], UP[1]] : UP.slice(3)) : p.y > 6.2 ? UP.slice(Math.max(1, near(UP.slice(0, 3), p))) : UP.slice(0, 5).reverse()), e]; } if (stairs) pre.push(...UP.slice(3)); else if (p.y > 6.2) pre.push(...UP.slice(Math.max(1, near(UP.slice(0, 3), p)))); else if (p.x < 293 && p.z < 160.2) pre.push(...UP.slice(4)); pre.push(...OUT); q = { x: 296.5, z: 148, y: 4 }; }
  let end = [e], tq = t; if (ht) { end = [...OUT.slice().reverse(), ...(t.y > 6.2 ? UP.slice().reverse() : []), e]; tq = { x: 296.5, z: 148, y: 4 }; if (p.x > 285 && p.x < 322 && p.z > 143 && p.z < 158) return [s, ...end.slice(p.z > 149 && Math.abs(p.x - 296.3) < 3 ? 1 : 0)]; }
  if (!hp && !ht && hyp(s[0] - e[0], s[1] - e[1]) < 34) return [s, e];
  const yard = !hp && p.x > 279 && p.x < 323 && p.z > 145 && p.z < 206; if (yard) { if (p.z > 149) pre.push([296.5, 148.5]); pre.push([296.5, 143.6]); q = { x: 296.5, z: 143.6, y: 4 }; }
  const G = net(W), A = proj(G, q), B = proj(G, tq), D = G.N.map(() => 1e9), F = G.N.map(() => -1), done = new Set(); D[A.i] = A.k * A.l; D[A.j] = (1 - A.k) * A.l;
  for (;;) { let u = -1; for (let i = 0; i < D.length; i++) if (!done.has(i) && D[i] < 1e9 && (u < 0 || D[i] < D[u])) u = i; if (u < 0) break; done.add(u); for (const [v, l] of G.N[u].e) if (D[u] + l < D[v]) { D[v] = D[u] + l; F[v] = u; } }
  const same = A.i === B.i && A.j === B.j, v1 = D[B.i] + B.k * B.l, v2 = D[B.j] + (1 - B.k) * B.l; const M = []; if (!same) { let n = v1 < v2 ? B.i : B.j; while (n >= 0) { M.unshift(n); n = F[n]; } }
  // عالرصيف بالمشي: دايماً من جهة الهدف
  const o = car ? 0 : 7.4, sx = X => X + (Math.sign(tq.x - X) || 1) * o, sz = Z => Z + (Math.sign(tq.z - Z) || 1) * o, inG = P => G.N[P.i].g && G.N[P.j].g, off = P => !inG(P) ? [P.x, P.z] : G.N[P.i].x === G.N[P.j].x ? [sx(P.x), P.z] : [P.x, sz(P.z)]; const L = [off(A), ...M.map(n => G.N[n].g ? [sx(G.N[n].x), sz(G.N[n].z)] : [G.N[n].x, G.N[n].z]), off(B)];
  // بداية ناعمة: إذا نحن أصلاً عالشارع منطلع لقدام مش لنرجع عالنص
  let st = L; if (!hp && !yard && A.d < 11) { let r = car ? 13 : 11; st = L.slice(); while (st.length > 1) { const a = st[0], b = st[1], l = hyp(b[0] - a[0], b[1] - a[1]); if (r <= l) { st[0] = [a[0] + (b[0] - a[0]) * r / (l || 1), a[1] + (b[1] - a[1]) * r / (l || 1)]; break; } r -= l; st.shift(); } if (st.length === 1) st = []; }
  const out = [s]; for (const c of [...pre, ...st, ...end]) { const a = out[out.length - 1]; if (hyp(a[0] - c[0], a[1] - c[1]) > .8) out.push(c); } return out;
}
// إذا في حيط أو عمود بالطريق، لف حواليه (مشي بس)
const tO = { x: 0, z: 0 }; const free = (G, x, z, y) => { tO.x = x; tO.z = z; return !G.push(tO, .38, G.floor(x, z, y + .3, .5), 1.6); };
const clear = (G, a, b, y) => { const l = hyp(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / .5); for (let i = 1; i <= n; i++) if (!free(G, a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, y)) return i / n; return 0; };
export function detour(P, G, p) {
  if (!P || inHome(p) || P.length < 2) return P; const y = p.y; let acc = 0, bad = 0, goal = null, gi = 0, end = 0;
  for (let i = 1; i < P.length && !goal && acc < 34; i++) { const a = P[i - 1], b = P[i], l = hyp(b[0] - a[0], b[1] - a[1]); for (let s = .5; s <= l + .49; s += .5) { const k = Math.min(1, s / (l || 1)), x = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k; if (acc + s > 34) break; if (!free(G, x, z, y)) { bad = 1; end = acc + s; } else if (bad && acc + s > end + 1.4) { goal = [x, z]; gi = i; break; } } acc += l; }
  if (!bad || !goal) return P;
  const R = 42, N = R * 2 + 1, id = (i, j) => (i + R) * N + j + R, ox = p.x, oz = p.z, gx = Math.round(goal[0] - ox), gz = Math.round(goal[1] - oz), D = new Float32Array(N * N).fill(1e9), F = new Int32Array(N * N).fill(-1), S = new Uint8Array(N * N), B = Array.from({ length: 160 }, () => []); let at = 0, last = 0;
  const put = (k, i, j) => { const f = Math.min(159, Math.round(D[k] + hyp(gx - i, gz - j))); B[f].push([i, j]); if (f < at) at = f; }; D[id(0, 0)] = 0; put(id(0, 0), 0, 0); let ok = false;
  while (at < 160 && last < 5200) { const c = B[at].pop(); if (!c) { at++; continue; } const [i, j] = c, k = id(i, j); if (S[k] & 1) continue; S[k] |= 1; last++; if (i === gx && j === gz) { ok = true; break; } for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { if (!u && !v) continue; const a = i + u, b = j + v; if (Math.abs(a) > R || Math.abs(b) > R) continue; const m = id(a, b); if (S[m] & 5) continue; if (!(S[m] & 2)) { S[m] |= 2; if (!(a === gx && b === gz) && !free(G, ox + a, oz + b, y)) { S[m] |= 4; continue; } } const d = D[k] + (u && v ? 1.414 : 1); if (d < D[m] - 1e-4 && free(G, ox + i + u / 2, oz + j + v / 2, y)) { D[m] = d; F[m] = k; put(m, a, b); } } }
  if (!ok) return P; const L = []; for (let k = id(gx, gz); k >= 0; k = F[k]) L.unshift([ox + Math.floor(k / N) - R, oz + k % N - R]);
  const out = [L[0]]; let i = 0; while (i < L.length - 1) { let j = Math.min(L.length - 1, i + 14); while (j > i + 1 && clear(G, L[i], L[j], y)) j--; out.push(L[j]); i = j; } return [...out, ...P.slice(gi)];
}
