// التصادم: صناديق ودرج (صندوق مايل) وأسطوانات، بشبكة 8 متر
export class Phys {
  constructor(W, U) {
    this.W = W; this.G = new Map(); this.L = { h: null, l: null, rh: 0, rl: 0 }; this.gone = new Set(); this.st = 0; const C = 8;
    this.C = C; this.items = [];
    for (const c of W.J.col) this.add(c);
  }
  add(c) {
    let o, r; if (c.length === 5) { o = { cyl: 1, x: c[0], z: c[1], r: c[2], y0: c[3], y1: c[4] }; r = c[2]; } else { o = { x: c[0], y: c[1], z: c[2], hx: c[3], hy: c[4], hz: c[5], c: Math.cos(c[6]), s: Math.sin(c[6]), k: c[7], act: c[8] || 0, yaw: c[6] }; r = Math.hypot(c[3], c[5]); }
    o.q = -1; this.items.push(o); const C = this.C, g = this.G; for (let i = Math.floor((o.x - r - 1) / C); i <= Math.floor((o.x + r + 1) / C); i++) for (let j = Math.floor((o.z - r - 1) / C); j <= Math.floor((o.z + r + 1) / C); j++) { const k = i * 1000 + j; g.has(k) ? g.get(k).push(o) : g.set(k, [o]); } return o;
  }
  near(x, z) {
    const a = this.G.get(Math.floor(x / this.C) * 1000 + Math.floor(z / this.C)) || []; const D = this.dyn; if (!D || this.nodyn) return a; let b = null; for (const o of D) if (Math.abs(o.x - x) < 1.6 && Math.abs(o.z - z) < 1.6) (b ||= a.slice()).push(o); return b || a;
  }
  live(o, x, y, z) {
    const a = o.act; if (!a) return true; const L = this.L;
    if (a === 'past') return L.rh > 0 && Math.hypot(x - L.h.x, y + .2 - L.h.y, z - L.h.z) < L.rh - .5;
    if (a === 'secret') return L.rl > 0 && Math.hypot(x - L.l.x, y + .2 - L.l.y, z - L.l.z) < L.rl - .5;
    return !this.gone.has(a);
  }
  // أعلى سطح تحت النقطة
  ground(x, z, y, r = .16) {
    let g = this.W.groundY(x, z), hit = null; const d = this.W.disc; if (d && Math.hypot(x - d[0], z - d[1]) < d[2] && d[3] < y + .6 && d[3] > g) g = d[3];
    for (const o of this.near(x, z)) {
      if (o.cyl) { if (Math.hypot(x - o.x, z - o.z) < o.r + r * .5 && o.y1 <= y + .55 && o.y1 > g) { g = o.y1; hit = o; } continue; }
      const dx = x - o.x, dz = z - o.z, a = dx * o.c - dz * o.s, b = dx * o.s + dz * o.c; if (Math.abs(a) > o.hx + r || Math.abs(b) > o.hz + r) continue;
      const t = o.y + o.hy + o.k * Math.max(-o.hx, Math.min(o.hx, a)); if (t <= y + .55 && t > g && this.live(o, x, t, z)) { g = t; hit = o; }
    }
    this.on = hit; return g;
  }
  push(p, r) {                                    // بيطلّع اللاعب من الحيطان
    let any = false; for (let it = 0; it < 2; it++) for (const o of this.near(p.x, p.z)) {
      if (o.cyl) { if (o.y1 <= p.y + .5 || o.y0 > p.y + 1.5) continue; const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), m = o.r + r; if (d < m) { const k = d > 1e-4 ? (m - d) / d : 0; p.x += dx * k; p.z += dz * k; any = true; } continue; }
      const dx = p.x - o.x, dz = p.z - o.z, a = dx * o.c - dz * o.s, b = dx * o.s + dz * o.c, cx = Math.max(-o.hx, Math.min(o.hx, a)), cz = Math.max(-o.hz, Math.min(o.hz, b)), ex = a - cx, ez = b - cz, d2 = ex * ex + ez * ez; if (d2 >= r * r) continue;
      const top = o.y + o.hy + o.k * cx, bot = o.y - o.hy + o.k * cx; if (top <= p.y + .5 || bot > p.y + 1.5) continue; if (!this.live(o, p.x, p.y + .8, p.z)) continue;
      let na, nb; if (d2 > 1e-8) { const d = Math.sqrt(d2), k = r / d; na = cx + ex * k; nb = cz + ez * k; } else { const l = o.hx - Math.abs(a), m = o.hz - Math.abs(b); if (l < m) { na = (a < 0 ? -1 : 1) * (o.hx + r); nb = b; } else { nb = (b < 0 ? -1 : 1) * (o.hz + r); na = a; } }
      p.x = o.x + na * o.c + nb * o.s; p.z = o.z - na * o.s + nb * o.c; any = true;
    } return any;
  }
  solid(x, y, z, m = .12) {                       // نقطة جوا حيط؟ (للكاميرا والعشب)
    if (y < this.W.groundY(x, z) + m) return true; for (const o of this.near(x, z)) { if (o.cyl) { if (Math.hypot(x - o.x, z - o.z) < o.r + m && y > o.y0 && y < o.y1) return true; continue; } if (o.act) continue; const dx = x - o.x, dz = z - o.z, a = dx * o.c - dz * o.s, b = dx * o.s + dz * o.c; if (Math.abs(a) < o.hx + m && Math.abs(b) < o.hz + m && y < o.y + o.hy + o.k * a + m && y > o.y - o.hy + o.k * a - m) return true; } return false;
  }
}
