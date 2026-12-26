// اللاعبين: هيكل عظمي محسوب عالمعالج، ورسم كل اللاعبين بدفعات قليلة (instancing)
import * as THREE from 'three';
import { cad } from './sim.js';
export const SUN = [-0.6603, 0.5002, -0.5602]; // شمس قبل المغرب: واطية ومن ورا اللاعبين، فبترسم أطرافهم وبتطوّل ظلالهم
export const COMMON = `
precision highp float;
uniform float uExp;
const vec3 SD=vec3(-0.6603,0.5002,-0.5602),SC=vec3(3.15,2.22,1.28),SK=vec3(.47,.50,.62);
float sunAt(vec3 p){vec2 q=abs(p.xz+SD.xz*(32.8-p.y)*.62)-vec2(56.,37.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);return smoothstep(9.9,9.1,d);} // ظل السقف
// هوا الملعب: غبار ناعم بيضوّي جهة الشمس، وأشعة بتبيّن من تحت السقف
vec3 air(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float g=pow(.5+.5*dot(r,normalize(vec3(SD.x,.12,SD.z))),3.5);float a=(1.-exp(-max(d-20.,0.)*mix(.0022,.0052,g)))*mix(.85,.22,smoothstep(5.,18.,cameraPosition.y)); if(a<.004)return c; // من فوق طبقة الغبار أخفّ
 float L=.75; if(cameraPosition.y<14.){L=0.;for(int i=0;i<3;i++)L+=sunAt(cameraPosition+r*d*(.42+.24*float(i)));L/=3.;}
 return mix(c,mix(vec3(.30,.31,.38),vec3(1.55,.98,.50),g)*(.40+.75*L),a);}
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);float l_=dot(c,vec3(.3,.6,.1));c=mix(vec3(l_),c,1.10);c*=mix(vec3(.90,.97,1.12),vec3(1.05,1.,.93),smoothstep(.0,.45,l_));c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`;
export const U = { uExp: { value: 1.0 }, uTime: { value: 0 } };
const TW = 82, NB = 22;
let P, A, pb, ab; const CL = {}; const IDX = {};
const SW = {};
export async function loadPeople(base, tick = () => {}) {
  const j = async u => { const r = await fetch(base + u + '?v=' + (window.__v || '')); if (!r.ok) throw new Error(u); tick(); return r; };
  const tl = new THREE.TextureLoader(); const tx = u => new Promise((ok, no) => tl.load(base + u + '?v=' + (window.__v || ''), t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; tick(); ok(t); }, undefined, no));
  let T; [P, pb, A, ab, ...T] = await Promise.all([j('people.json').then(r => r.json()), j('people.bin').then(r => r.arrayBuffer()), j('anim.json').then(r => r.json()), j('anim.bin').then(r => r.arrayBuffer()), tx('m.webp'), tx('f.webp'), tx('mh.webp'), tx('fh.webp')]);
  P.tex = { m: T[0], f: T[1], mh: T[2], fh: T[3] };
  P.bones.forEach((b, i) => IDX[b] = i); P.bones.forEach((b, i) => SW[i] = IDX[b.endsWith('_l') ? b.slice(0, -1) + 'r' : b.endsWith('_r') ? b.slice(0, -1) + 'l' : b]);
  for (const n in A) {
    const [o, f, loop, ev] = A[n], a = new Int16Array(ab, o, f * 91), d = new Float32Array(f * 91); for (let i = 0; i < d.length; i++) d[i] = i % 91 < 3 ? a[i] / 8000 : a[i] / 32767;
    CL[n] = { n, f, loop: !!loop, ev, d, dur: (loop ? f : f - 1) / 30 };
    const m = new Float32Array(d.length); for (let k = 0; k < f; k++) { const b = k * 91; m[b] = -d[b]; m[b + 1] = d[b + 1]; m[b + 2] = d[b + 2]; for (let i = 0; i < NB; i++) { const s = b + 3 + SW[i] * 4, t = b + 3 + i * 4; m[t] = d[s]; m[t + 1] = -d[s + 1]; m[t + 2] = -d[s + 2]; m[t + 3] = d[s + 3]; } }
    CL[n + 'M'] = { n: n + 'M', f, loop: !!loop, ev, d: m, dur: CL[n].dur };
  }
  for (const g of 'mf') { const h = P[g].heads; P[g].off = P.parents.map((p, i) => p < 0 ? h[i] : [h[i][0] - h[p][0], h[i][1] - h[p][1], h[i][2] - h[p][2]]); P[g].leg = h[IDX.pelvis][1] / .94234; // طول الحوض اللي انعملت عليه الحركات
    }
  return P;
}
export const clips = CL, bones = IDX, info = () => P;
// ---------- مشغّل الحركة ----------
const UP = new Set(['spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r']);
const tmp = new Float32Array(91), W = new Float32Array(NB * 4), HP = new Float32Array(NB * 3);
function sample(c, t, out) {
  let f = t * 30; if (c.loop) { f %= c.f; if (f < 0) f += c.f; } else f = Math.max(0, Math.min(c.f - 1, f));
  const i = Math.floor(f), k = f - i, j = c.loop ? (i + 1) % c.f : Math.min(c.f - 1, i + 1), a = i * 91, b = j * 91, d = c.d; for (let q = 0; q < 91; q++) out[q] = d[a + q] + (d[b + q] - d[a + q]) * k;
}
function mix(o, s, w, mask) {
  if (w <= 0) return; if (!mask) for (let q = 0; q < 3; q++) o[q] += (s[q] - o[q]) * w;
  for (let i = 0; i < NB; i++) { if (mask && !mask[i]) continue; const b = 3 + i * 4; const dt = o[b] * s[b] + o[b + 1] * s[b + 1] + o[b + 2] * s[b + 2] + o[b + 3] * s[b + 3], g = dt < 0 ? -w : w; for (let q = 0; q < 4; q++) o[b + q] = o[b + q] * (1 - w) + s[b + q] * g; }
}
function norm(o) { for (let i = 0; i < NB; i++) { const b = 3 + i * 4, l = 1 / (Math.hypot(o[b], o[b + 1], o[b + 2], o[b + 3]) || 1); o[b] *= l; o[b + 1] *= l; o[b + 2] *= l; o[b + 3] *= l; } }
function rotLocal(o, i, ax, a) { const b = 3 + i * 4, s = Math.sin(a / 2), w = Math.cos(a / 2), x = ax === 0 ? s : 0, y = ax === 1 ? s : 0, z = ax === 2 ? s : 0, X = o[b], Y = o[b + 1], Z = o[b + 2], Q = o[b + 3]; o[b] = w * X + x * Q + y * Z - z * Y; o[b + 1] = w * Y - x * Z + y * Q + z * X; o[b + 2] = w * Z + x * Y - y * X + z * Q; o[b + 3] = w * Q - x * X - y * Y - z * Z; }
const STR = .48, KEV = { shot: .345, pass: .30, drive: .30 }; let MASK = null, ARM = null; const OFF = [0, .18, 0, .80, 0, 0]; // حتى تتقدّم نفس الرجل بالمشي والهرولة والركض بنفس اللحظة
export class Anim {
  constructor(k, scale = 1) { this.k = k; this.scale = scale; this.o = new Float32Array(91); this.ph = Math.random(); this.idt = Math.random() * 3; this.w = [1, 0, 0, 0, 0, 0]; this.act = null; this.aw = 0; this.at = 0; this.old = null; this.ow = 0; this.lean = 0; this.pitch = 0; this.look = 0; this.up = 0; this.upc = null; this.bones = new Float32Array(NB * 12); this.joint = new Float32Array(NB * 3); this.lv = 0; const R = () => Math.random() - .5; this.sty = [R() * .7 + .1, R() * .3 + .08, R() * .6, R() * .16]; if (!ARM) { ARM = P.bones.map(() => -1); for (const s of ['_l', '_r']) { ARM[IDX['upperarm' + s]] = IDX['lowerarm' + s]; ARM[IDX['lowerarm' + s]] = IDX['hand' + s]; } } if (!MASK) MASK = P.bones.map(b => UP.has(b)); }
  // st: x,y,z,h (اتجاه), vx,vz, act (اسم الحركة), at (وقتها), up (حركة للجزء العلوي), look (زاوية الراس)
  update(st, dt) {
    const o = this.o, sp = Math.hypot(st.vx, st.vz), s = Math.sin(st.h), c = Math.cos(st.h), fw = st.vx * s + st.vz * c, sd = st.vx * c - st.vz * s; // sd: يسار اللاعب +
    const k = 1 - Math.exp(-dt * 11), g = this.w; let tw = [0, 0, 0, 0, 0, 0];
    const lat = sp > .5 ? Math.abs(sd) / sp : 0, back = fw < -.35 * sp && sp > .5;
    if (sp < .35) tw[0] = 1; else if (lat > .72 && sp < 5.2) { tw[sd > 0 ? 4 : 5] = Math.min(1, sp / 1.6); tw[0] = 1 - Math.min(1, sp / 1.6); }
    else if (sp < 1.7) { const q = (sp - .35) / 1.35; tw[0] = 1 - q; tw[1] = q; } else if (sp < 3.6) { const q = (sp - 1.7) / 1.9; tw[1] = 1 - q; tw[2] = q; } else { const q = Math.min(1, (sp - 3.6) / 2.6); tw[2] = 1 - q; tw[3] = q; }
    let tot = 0; for (let i = 0; i < 6; i++) { g[i] += (tw[i] - g[i]) * k; tot += g[i]; }
    // إيقاع الخطوة: دورة وحدة لكل الحركات حتى تضل القدمين متزامنة
    this.ph += (back ? -1 : 1) * dt * cad(sp) * (sp > .2 ? 1 : 0); if (st.gp >= 0 && sp > .6) { let q = st.gp - this.ph; q -= Math.round(q); this.ph += q * Math.min(1, dt * 15); } this.ph -= Math.floor(this.ph); this.idt += dt;
    let first = true, acc = 0; const L = [CL.idle, CL.walk, CL.jog, CL.run, CL.side, CL.sideM];
    for (let i = 0; i < 6; i++) { const w = g[i] / tot; if (w < .01) continue; sample(st.idle && i === 0 ? CL[st.idle] : L[i], i ? ((this.ph + OFF[i]) % 1) * L[i].dur : this.idt, tmp); acc += w; if (first) { o.set(tmp); first = false; } else mix(o, tmp, w / acc); }
    // حركة فوق الحركة
    if (st.act !== (this.act && this.act.n)) { if (this.act && this.aw > .05) { this.old = this.act; this.ot = this.at; this.ow = this.aw; } this.act = st.act ? CL[st.act] : null; if (this.act) this.aw = 0; else this.aw = 0; }
    if (this.old) { this.ow -= dt * 5; if (this.ow <= 0) this.old = null; else { sample(this.old, this.ot += dt, tmp); mix(o, tmp, Math.min(1, this.ow)); } }
    if (this.act) { this.at = st.at || 0; const a = this.act, end = a.loop ? 1 : Math.min(1, Math.max(0, (a.dur + .02 - this.at) / .2)); this.aw = Math.min(1, this.aw + dt * (st.snap ? 60 : 13)); sample(a, this.at, tmp); mix(o, tmp, this.aw * (a.n[0] === 'f' ? 1 : end)); if (!a.loop && a.n[0] !== 'f') this.aw = Math.min(this.aw, Math.max(end, .001)); }
    if (st.up) this.upc = CL[st.up]; this.up += ((st.up ? 1 : 0) - this.up) * (1 - Math.exp(-dt * 9)); if (this.up > .02 && this.upc) { sample(this.upc, this.idt, tmp); mix(o, tmp, this.up * .92, MASK); }
    norm(o);
    // خطوة أوسع كل ما زادت السرعة حتى القدم ما تزحلق عالعشب، وحركة إيدين خاصة بكل لاعب
    { const q = (1 - this.aw * (this.act ? 1 : 0)) * (g[1] + g[2] + g[3]) / tot, k = q * Math.max(0, Math.min(1, (sp - 2.6) / 4.4)), S = this.sty; if (k > .01) { const T = [IDX.thigh_l, IDX.thigh_r].map(i => 2 * Math.atan2(o[3 + i * 4], o[6 + i * 4])); this.tm = (this.tm ?? -.3) + ((T[0] + T[1]) / 2 - (this.tm ?? -.3)) * (1 - Math.exp(-dt * 5)); ['_l', '_r'].forEach((s, j) => { const e = (T[j] - this.tm) * k * STR; rotLocal(o, IDX['thigh' + s], 0, e); rotLocal(o, IDX['foot' + s], 0, -e * .45); const m = j ? -1 : 1, i = IDX['upperarm' + s], u = 2 * Math.atan2(o[3 + i * 4], o[6 + i * 4]); rotLocal(o, i, 0, u * k * S[0]); rotLocal(o, i, 2, m * S[1] * k); rotLocal(o, IDX['lowerarm' + s], 0, S[2] * k); }); rotLocal(o, IDX.spine_01, 0, S[3] * k); } }
    if (this.act && KEV[this.act.n.replace(/M$/, '')]) { const n = this.act.n, m = n.endsWith('M') && KEV[n.slice(0, -1)], ev = KEV[m ? n.slice(0, -1) : n], R = m ? '_l' : '_r', u = (this.at - ev + .16) / .16, v = (this.at - ev) / .3, w = this.aw; // سحب الرجل لورا قبل الضربة ومتابعتها بعدها
      if (u > 0 && u < 1) { const e = Math.sin(u * Math.PI) * w; rotLocal(o, IDX['thigh' + R], 0, .42 * e); rotLocal(o, IDX['calf' + R], 0, .75 * e); rotLocal(o, IDX.spine_01, 0, -.08 * e); } else if (v > 0 && v < 1) { const e = Math.sin(v * Math.PI) * w; rotLocal(o, IDX['thigh' + R], 0, (n[0] === 'p' ? -.12 : -.32) * e); rotLocal(o, IDX.spine_01, 0, .14 * e); } }
    // ميلان الجسم مع اللفّة والتسارع
    const ac = dt > 0 ? (sp - this.lv) / dt : 0; this.lv = sp; const free = 1 - this.aw * (this.act ? 1 : 0); const dh = this.ph0 === undefined ? 0 : Math.atan2(Math.sin(st.h - this.ph0), Math.cos(st.h - this.ph0)) / Math.max(dt, .004); this.ph0 = st.h;
    const kl = 1 - Math.exp(-dt * 7); this.lean += (Math.max(-.44, Math.min(.44, -dh * sp * .0155)) - this.lean) * kl; this.pitch += (Math.max(-.16, Math.min(.2, ac * .016 + sp * .009)) - this.pitch) * kl;
    const lk = Math.max(-1.15, Math.min(1.15, st.look || 0)); this.look += (lk - this.look) * (1 - Math.exp(-dt * 8)); if (free > .1 || st.lookAlways) { rotLocal(o, IDX.head, 1, this.look * .55); rotLocal(o, IDX.neck_01, 1, this.look * .3); rotLocal(o, IDX.spine_03, 1, this.look * .15); }
    if (st.nod) { rotLocal(o, IDX.head, 0, st.nod * .5); rotLocal(o, IDX.spine_02, 0, st.nod * .5); rotLocal(o, IDX.spine_01, 0, st.nod * .3); }
    if (st.idle === 'stand' || st.calm) { const q = free * (this.w[0]); rotLocal(o, IDX.thigh_l, 2, -.16 * q); rotLocal(o, IDX.thigh_r, 2, .16 * q); }
    { const t = st.jk && !st.act && !st.sk ? st.jk : 0; this.jk = (this.jk || 0) + (t - (this.jk || 0)) * (1 - Math.exp(-dt * 8)); this.cr = (this.cr || 0) + (Math.max(st.cr || 0, st.sk && st.sk !== 'trap' && st.sk !== 'spin' && st.sk !== 'drag' ? .42 * Math.sin(Math.min(1, st.sku) * Math.PI) : 0) - (this.cr || 0)) * (1 - Math.exp(-dt * 16)); const q = Math.max(this.jk * free, this.cr); st.dn = 0; if (q > .02) { const a = .27 * q + .84 * this.cr; for (const s of ['_l', '_r']) { const m = s === '_l' ? 1 : -1; rotLocal(o, IDX['thigh' + s], 0, -a); rotLocal(o, IDX['calf' + s], 0, a * 2); rotLocal(o, IDX['foot' + s], 0, -a); rotLocal(o, IDX['thigh' + s], 2, -.13 * m * q); rotLocal(o, IDX['upperarm' + s], 2, .34 * m * q); } rotLocal(o, IDX.spine_01, 0, .20 * q); rotLocal(o, IDX.head, 0, -.16 * q); st.dn = -.84 * (1 - Math.cos(a)) * this.scale - .008 * q; } } // وقفة المدافع قدام حامل الكورة: ركب مثنية وإيدين مفتوحة
    if (st.sk === 'trap') { const w = Math.sin(st.sku * Math.PI); rotLocal(o, IDX.thigh_r, 0, -.50 * w); rotLocal(o, IDX.calf_r, 0, .42 * w); rotLocal(o, IDX.spine_01, 0, .12 * w); rotLocal(o, IDX.upperarm_l, 2, .3 * w); rotLocal(o, IDX.upperarm_r, 2, -.3 * w); } else if (st.sk) { // مهارة: رجل بتلف حوالين الكورة والدراعين مفتوحين
      const u = st.sku, w = Math.sin(Math.min(1, u * 1.15) * Math.PI), m = st.sk === 'stepM' || st.sk === 'fakeM' ? -1 : 1;
      if (st.sk === 'spin') { rotLocal(o, IDX.thigh_r, 0, -.55 * w); rotLocal(o, IDX.calf_r, 0, .8 * w); } else if (st.sk === 'drag') { rotLocal(o, IDX.thigh_r, 0, -.7 * w); rotLocal(o, IDX.calf_r, 0, .5 * w); } else { const F = m > 0 ? '_r' : '_l', q = Math.sin(Math.min(1, u / .5) * Math.PI), v = u > .5 ? Math.sin((u - .5) * 2 * Math.PI) : 0, stp = st.sk[0] === 's'; if (stp) { rotLocal(o, IDX['thigh' + F], 0, -.85 * q); rotLocal(o, IDX['calf' + F], 0, .55 * q); rotLocal(o, IDX['thigh' + F], 2, -m * (.62 * Math.sin(Math.min(1, u / .5) * Math.PI * .75) * (u < .5 ? 1 : 1 - (u - .5) * 2) - .30 * Math.sin(Math.min(1, u / .22) * Math.PI))); } else { rotLocal(o, IDX['thigh' + F], 2, -m * .55 * q); rotLocal(o, IDX['calf' + F], 0, .25 * q); } const b = stp ? .30 : .42; rotLocal(o, IDX.spine_01, 2, m * (b * q - .22 * v)); rotLocal(o, IDX.spine_02, 2, m * (b * .7 * q - .15 * v)); rotLocal(o, IDX.head, 2, -m * b * .8 * q); }
      rotLocal(o, IDX.upperarm_l, 2, .5 * w); rotLocal(o, IDX.upperarm_r, 2, -.5 * w); rotLocal(o, IDX.spine_01, 0, .16 * w);
    }
    this.celP(st, dt, o); if (st.ik) { this.ik = st.ik; } { const t = st.ik ? 1 : 0; this.ikw = st.snap ? t : (this.ikw || 0) + (t - (this.ikw || 0)) * (1 - Math.exp(-dt * (t ? 22 : 7))); }
    st.lw = 0; if (st.tap > 0 && !st.sk && st.bl) { st.lw = st.tap; const s = st.tapS; st.lt = IDX['thigh' + s]; st.lc = IDX['calf' + s]; st.lf = IDX['foot' + s]; } if (st.sk && st.bl) { const u = st.sku, b = (a, c) => u <= a || u >= c ? 0 : Math.min(1, Math.sin((u - a) / (c - a) * Math.PI) * 1.8); let s = '_r'; if (st.sk === 'trap') st.lw = b(-.35, .8); else if (st.sk === 'drag') st.lw = b(.02, .75); else if (st.sk[0] === 'f' || st.sk.startsWith('step')) { st.lw = b(.5, .9); s = st.sk.endsWith('M') ? '_l' : '_r'; } else if (st.sk === 'spin') { st.lw = b(.0, .48); const q = b(.46, .95); if (q > st.lw) { st.lw = q; s = '_l'; } } st.lt = IDX['thigh' + s]; st.lc = IDX['calf' + s]; st.lf = IDX['foot' + s]; }
    st.roll = 0; if (st.dv) { const e = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, q = e(.08, .30, st.at) * (1 - e(.62, .95, st.at)), y = o[1] * P[this.k].leg * this.scale; if (st.dv < 0) st.y = -Math.max(0, y - .26) * .85 * q; else { st.y = .30 * q; st.roll = .55 * q * st.ds; } } // غطسة واطية أو عالية
    if (st.dn && !st.dv) st.y = (st.y || 0) + st.dn; this.solve(st, free);
  }
  // الاحتفالات: نطّة بقبضة لفوق، قلب بالإيدين فوق الراس، ركض بإيد مرفوعة، وركض مثل الطيارة
  celP(st, dt, o) {
    this.cw = (this.cw || 0) + ((st.cel ? 1 : 0) - (this.cw || 0)) * (1 - Math.exp(-dt * 10)); if (st.cel) { this.cn = st.cel; this.ct = st.at; } const w = this.cw, t = this.ct || 0; if (w < .02) return;
    const arm = (s, up, bend, fwd = 0) => { const m = s === '_l' ? 1 : -1; for (const n of ['upperarm', 'lowerarm']) { const b = 3 + IDX[n + s] * 4; for (let q = 0; q < 4; q++) o[b + q] = o[b + q] * (1 - w) + (q === 3 ? w : 0); } rotLocal(o, IDX['upperarm' + s], 2, m * up * w); rotLocal(o, IDX['upperarm' + s], 0, -fwd * w); rotLocal(o, IDX['lowerarm' + s], 2, m * bend * w); }, R = this.sty[0];
    if (this.cn === 'crun') { arm('_r', 2.75 + Math.sin(t * 9) * .12, .1); rotLocal(o, IDX.head, 0, -.18 * w); }
    else if (this.cn === 'cfly') { arm('_l', 1.5, .05); arm('_r', 1.5, .05); rotLocal(o, IDX.spine_01, 2, Math.sin(t * 4.2) * .30 * w); }
    else if (this.cn === 'heart') { const k = Math.sin(t * 3) * .05; arm('_l', 2.55 + k, 1.4); arm('_r', 2.55 + k, 1.4); rotLocal(o, IDX.spine_01, 2, Math.sin(t * 2.6) * .10 * w); rotLocal(o, IDX.head, 2, Math.sin(t * 2.6) * -.06 * w); }
    else { const u = (t / 1.35) % 1, a = Math.max(0, Math.min(1, (u - .2) / .4)), y = u > .2 && u < .6 ? 4 * a * (1 - a) : 0, c = u < .2 ? Math.sin(u / .2 * Math.PI * .5) : u < .6 ? 1 - Math.min(1, a * 5) : Math.sin(Math.min(1, (u - .6) / .25) * Math.PI) * .7; st.y = (st.y || 0) + (y * (.38 + R * .2) - .16 * c) * w;
      const e = Math.min(1, Math.max(0, (u - .14) / .16)) * (1 - Math.min(1, Math.max(0, (u - .7) / .25))); arm('_r', .5 + 2.25 * e, .9 * (1 - e) + .15); arm('_l', .55 + (R > .1 ? 2.1 : .5) * e, 1 - .7 * e * (R > .1 ? 1 : .2)); const L = Math.acos(1 - Math.min(.9, .19 * c)) * w; for (const s of ['_l', '_r']) { const f = s === '_l' ? 1 : .55; rotLocal(o, IDX['thigh' + s], 0, -L - .35 * y * w * f); rotLocal(o, IDX['calf' + s], 0, 2 * L + 1.2 * y * w * f); rotLocal(o, IDX['foot' + s], 0, -L + .4 * y * w); } rotLocal(o, IDX.head, 0, -.22 * e * w); }
  }
  solve(st, free = 1) {
    const ik = this.ikw > .01 ? this.ik : null, kw = this.ikw, o = this.o, off = P[this.k].off, hd = P[this.k].heads, sc = this.scale, par = P.parents, B = this.bones, J = this.joint;
    // جذر: اتجاه + ميلان
    const l = this.lean * free + (st.roll || 0), p = this.pitch * free, sh = Math.sin(st.h / 2), ch = Math.cos(st.h / 2), sl = Math.sin(l / 2), cl = Math.cos(l / 2), sp = Math.sin(p / 2), cp = Math.cos(p / 2);
    let ax = sp * cl, ay = sp * -sl * 0, az = cp * sl, aw = cp * cl; const n = 1 / Math.hypot(ax, ay, az, aw); ax *= n; az *= n; aw *= n; // pitch*roll تقريباً
    const rx = ch * ax + sh * az, ry = ch * ay + sh * aw, rz = ch * az - sh * ax, rw = ch * aw - sh * ay;
    for (let i = 0; i < NB; i++) {
      const b = 3 + i * 4, x = o[b], y = o[b + 1], z = o[b + 2], w = o[b + 3], pi = par[i], q = i * 4; let X, Y, Z, Q, px, py, pz, ox, oy, oz;
      if (pi < 0) { X = rx; Y = ry; Z = rz; Q = rw; px = st.x; py = st.y || 0; pz = st.z; ox = o[0] * sc; oy = o[1] * P[this.k].leg * sc; oz = o[2] * sc; } else { const r = pi * 4; X = W[r]; Y = W[r + 1]; Z = W[r + 2]; Q = W[r + 3]; px = HP[pi * 3]; py = HP[pi * 3 + 1]; pz = HP[pi * 3 + 2]; const f = off[i]; ox = f[0] * sc; oy = f[1] * sc; oz = f[2] * sc; }
      const tx = 2 * (Y * oz - Z * oy), ty = 2 * (Z * ox - X * oz), tz = 2 * (X * oy - Y * ox); px += ox + Q * tx + Y * tz - Z * ty; py += oy + Q * ty + Z * tx - X * tz; pz += oz + Q * tz + X * ty - Y * tx; HP[i * 3] = J[i * 3] = px; HP[i * 3 + 1] = J[i * 3 + 1] = py; HP[i * 3 + 2] = J[i * 3 + 2] = pz;
      let a = Q * x + X * w + Y * z - Z * y, bb = Q * y - X * z + Y * w + Z * x, cc = Q * z + X * y - Y * x + Z * w, d = Q * w - X * x - Y * y - Z * z;
      let tg = ik && ARM[i] > 0 && (!st.one || i === IDX.upperarm_r || i === IDX.lowerarm_r) ? ik : null, tw = kw; // الإيدين بتروح للكورة نفسها
      if (st.lw > .02 && (i === st.lt || i === st.lc)) { // الرجل بتنحط عالكورة: مفصل الركبة محسوب
        const c = st.lc, fo = st.lf, L1 = Math.hypot(...off[c]) * sc, L2 = Math.hypot(...off[fo]) * sc, T = [st.bl[0], st.bl[1] + .20, st.bl[2]]; tw = st.lw;
        if (i === st.lt) { let dx = T[0] - px, dy = T[1] - py, dz = T[2] - pz; const D = Math.hypot(dx, dy, dz) || 1, R = Math.min(D, (L1 + L2) * .985); st.lk = Math.max(0, Math.min(1, (L1 + L2 + .22 - D) / .2)); dx /= D; dy /= D; dz /= D; const ca = Math.max(-1, Math.min(1, (L1 * L1 + R * R - L2 * L2) / (2 * L1 * R))), sa = Math.sqrt(1 - ca * ca); let fx = Math.sin(st.h), fz = Math.cos(st.h), fy = 0; const k = fx * dx + fz * dz; fx -= dx * k; fy -= dy * k; fz -= dz * k; const fl = Math.hypot(fx, fy, fz) || 1; tg = [px + (dx * ca + fx / fl * sa) * L1, py + (dy * ca + fy / fl * sa) * L1, pz + (dz * ca + fz / fl * sa) * L1]; } else tg = T; tw *= st.lk; }
      if (tg) {
        const f = off[ARM[i] > 0 ? ARM[i] : i === st.lt ? st.lc : st.lf], ux = 2 * (bb * f[2] - cc * f[1]), uy = 2 * (cc * f[0] - a * f[2]), uz = 2 * (a * f[1] - bb * f[0]); let cx = f[0] + d * ux + bb * uz - cc * uy, cy = f[1] + d * uy + cc * ux - a * uz, cz = f[2] + d * uz + a * uy - bb * ux; const cn = Math.hypot(cx, cy, cz) || 1; cx /= cn; cy /= cn; cz /= cn; let gx = tg[0] - px, gy = tg[1] - py, gz = tg[2] - pz; const gn = Math.hypot(gx, gy, gz) || 1; gx = cx + (gx / gn - cx) * tw; gy = cy + (gy / gn - cy) * tw; gz = cz + (gz / gn - cz) * tw; const g2 = Math.hypot(gx, gy, gz) || 1; gx /= g2; gy /= g2; gz /= g2;
        let ex = cy * gz - cz * gy, ey = cz * gx - cx * gz, ez = cx * gy - cy * gx, ew = 1 + cx * gx + cy * gy + cz * gz; const en = Math.hypot(ex, ey, ez, ew); if (en > 1e-4) { ex /= en; ey /= en; ez /= en; ew /= en; const A = ew * a + ex * d + ey * cc - ez * bb, B2 = ew * bb - ex * cc + ey * d + ez * a, C2 = ew * cc + ex * bb - ey * a + ez * d, D2 = ew * d - ex * a - ey * bb - ez * cc; a = A; bb = B2; cc = C2; d = D2; } }
      W[q] = a; W[q + 1] = bb; W[q + 2] = cc; W[q + 3] = d;
      const h = hd[i], m = i * 12, m00 = (1 - 2 * (bb * bb + cc * cc)) * sc, m01 = 2 * (a * bb - cc * d) * sc, m02 = 2 * (a * cc + bb * d) * sc, m10 = 2 * (a * bb + cc * d) * sc, m11 = (1 - 2 * (a * a + cc * cc)) * sc, m12 = 2 * (bb * cc - a * d) * sc, m20 = 2 * (a * cc - bb * d) * sc, m21 = 2 * (bb * cc + a * d) * sc, m22 = (1 - 2 * (a * a + bb * bb)) * sc;
      B[m] = m00; B[m + 1] = m01; B[m + 2] = m02; B[m + 3] = px - (m00 * h[0] + m01 * h[1] + m02 * h[2]); B[m + 4] = m10; B[m + 5] = m11; B[m + 6] = m12; B[m + 7] = py - (m10 * h[0] + m11 * h[1] + m12 * h[2]); B[m + 8] = m20; B[m + 9] = m21; B[m + 10] = m22; B[m + 11] = pz - (m20 * h[0] + m21 * h[1] + m22 * h[2]);
    }
  }
}
// ---------- الرسم ----------
const VS = `
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.0005)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`;
export const LIT = `
vec3 lit(vec3 n,float sun,vec3 wrap){ // شمس + سما + ارتداد من العشب
  vec3 r=mix(vec3(.20,.25,.10),SK,smoothstep(-1.,.9,n.y))*(1.+.55*(1.-sun));
  return r+SC*sun*max(vec3(0.),(dot(n,SD)+wrap)/(1.+wrap));
}`;
export class Squad {
  constructor(scene, max, shadows = 2) {
    this.max = max; this.data = new Float32Array(TW * max * 4); const t = this.tex = new THREE.DataTexture(this.data, TW, max, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
    this.kit = document.createElement('canvas'); this.kit.width = 1024; this.kit.height = 1024; this.kt = new THREE.CanvasTexture(this.kit); this.kt.flipY = false; this.kt.anisotropy = 4;
    this.people = []; this.group = new THREE.Group(); scene.add(this.group); this.batches = {}; this.shScene = new THREE.Scene(); this.shU = { uR: { value: new THREE.Vector4(0, 0, 40, 24) } }; this.feet(max);
    this.uni = { uB: { value: t }, uKit: { value: this.kt }, uExp: U.uExp, uM: { value: new THREE.Vector4() } };
  }
  batch(k, name, lod, only) {
    const id = k + name + lod + (only ? 'S' : ''); if (this.batches[id]) return this.batches[id];
    const [vo, vn, io, n] = P[k].meshes[name + '_' + lod], ib = new THREE.InterleavedBuffer(new Int16Array(pb, vo, vn * 12), 12), g = new THREE.InstancedBufferGeometry(); const u8 = new THREE.InterleavedBuffer(new Uint8Array(pb, vo, vn * 24), 24), i8 = new THREE.InterleavedBuffer(new Int8Array(pb, vo, vn * 24), 24), u16 = new THREE.InterleavedBuffer(new Uint16Array(pb, vo, vn * 12), 12);
    g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0, true)); g.setAttribute('part', new THREE.InterleavedBufferAttribute(u8, 1, 6, false)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(i8, 3, 8, true)); g.setAttribute('uv', new THREE.InterleavedBufferAttribute(u16, 2, 6, true)); g.setAttribute('bj', new THREE.InterleavedBufferAttribute(u8, 4, 16, false)); g.setAttribute('bw', new THREE.InterleavedBufferAttribute(u8, 4, 20, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(pb, io, n), 1)); const row = new THREE.InstancedBufferAttribute(new Float32Array(this.max), 1); row.setUsage(THREE.DynamicDrawUsage); g.setAttribute('row', row); g.instanceCount = 0;
    const hair = name !== 'body', m = new THREE.Mesh(g, this.mat(k, hair)); m.frustumCulled = false; m.renderOrder = 5; this.group.add(m); const o = { g, row, m, n: 0, only }; if (only) { this.group.remove(m); m.material = this.smat(); this.shScene.add(m); }
    return this.batches[id] = o;
  }
  // الظلال: بنرسم خيال اللاعبين من فوق بصورة وحدة، والعشب بيقرأها ويطرّي حوافها
  smat() {
    return this.sm || (this.sm = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...this.uni, ...this.shU }, depthTest: false, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'uniform vec4 uR;' + VS + `void main(){vec3 p,n;skin(p,n);p.xz-=vec2(${(SUN[0] / SUN[1] * 1).toFixed(4)},${(SUN[2] / SUN[1] * 1).toFixed(4)})*max(p.y,0.);gl_Position=vec4((p.xz-uR.xy)/uR.zw,0.,1.);}`, fragmentShader: 'precision mediump float;out vec4 o;void main(){o=vec4(1.,0.,0.,1.);}' }));
  }
  feet(max) { // عتمة خفيفة مكان ما القدم بتلمس الأرض
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.fa = new THREE.InstancedBufferAttribute(new Float32Array(max * 12), 4); this.fa.setUsage(THREE.DynamicDrawUsage); g.setAttribute('f', this.fa); g.instanceCount = 0;
    this.fm = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.shU, depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, vertexShader: 'uniform vec4 uR;in vec4 f;out vec3 v;void main(){v=vec3(position.xy,f.w);gl_Position=vec4((f.xy+position.xy*f.z-uR.xy)/uR.zw,0.,1.);}', fragmentShader: 'precision mediump float;in vec3 v;out vec4 o;void main(){float a=max(0.,1.-dot(v.xy,v.xy));o=vec4(0.,a*a*v.z,0.,0.);}' })); this.fm.frustumCulled = false; this.fm.renderOrder = 9; this.shScene.add(this.fm);
  }
  mat(k, hair) {
    const h = P[k]; return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...this.uni, uT: { value: P.tex[k + (hair ? 'h' : '')] }, uD: { value: new THREE.Vector4(h.knee, h.short, h.top, h.sleeve) }, uE: { value: new THREE.Vector4(h.wrist, h.ankle, h.hem, h.height) } },
      vertexShader: VS + `out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: COMMON + LIT + `precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
vec4 I(int i){return texelFetch(uB,ivec2(66+i,vRow),0);}
float st(float x){float w=fwidth(x)*.75+1e-4;return smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.);}
float ed(float a,float x){float w=fwidth(x)+1e-4;return smoothstep(a-w,a+w,x);}
void main(){
  vec4 t=texture(uT,vU,-.9); vec3 c; float sp=.04,gl=18.,wrap=.25,skin=0.; vec4 A=I(0),Bc=I(1); // A: لون أول+نقشة، B: لون تاني+رقم
  int pat=int(A.w+.5); bool gk=I(2).w>.5;
  ${hair ? `if(t.a<.42)discard; c=I(6).rgb*(.35+1.5*t.r*t.r); sp=.035;gl=14.;wrap=.35;` : `
  if(vPart==0){ vec4 S=I(5); c=t.rgb*S.rgb; c=mix(c,I(6).rgb*.6,(1.-t.a)*S.w); float leg=step(abs(vR.x),.45)*step(vR.y,uD.x-.035);
    if(leg>.5){ c=I(3).rgb*(.90+.10*sin(vR.y*900.)); float b=ed(uD.x-.075,vR.y); c=mix(c,Bc.rgb,b*.9); } else if(gk&&abs(vR.x)>uD.w-.06){ c=abs(vR.x)>uE.x-.05?vec3(.9,.92,.95):A.rgb*.92; } else {sp=.055;gl=26.;skin=1.;c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),.24);} }
  else if(vPart==1){ vec3 a=A.rgb,b=Bc.rgb; float m=0.; vec2 q=vR.xy; float body=1.-ed(uD.w-.16,abs(q.x));
    if(pat==1)m=st(q.x*7.2+.0); else if(pat==2)m=st(q.y*6.)*body; else if(pat==3){float s=q.y-uD.z+.33-q.x*1.05;m=ed(-.062,s)*(1.-ed(.062,s))*body;} else if(pat==4)m=ed(0.,q.x); else if(pat==5)m=st(q.x*24.)*.55*body; else if(pat==6){ vec2 g=vec2(q.x,q.y-uD.z+.27)*92.; vec2 cc=abs(mod(floor(g)+vec2(7.,0.),14.)-7.); float yy=abs(floor(g.y)); float d=cc.x+yy; float on=(d<2.||(d>3.&&d<5.)||(d>6.&&d<8.))?1.:0.; float fw=smoothstep(.35,1.1,fwidth(g.y)+fwidth(g.x)); float yf=abs(g.y),wy=fwidth(g.y); m=mix(on,.46,fw)*(1.-smoothstep(6.6-wy,6.6+wy,yf))*body*.62*step(-.15,vRn.z); } else if(pat==7)m=ed(uD.z-.20,q.y);
    float slv=ed(uD.w-.028,abs(q.x)); c=mix(a,b,clamp(m+slv,0.,1.)); 
    // رقم واسم
    float id=Bc.w; vec2 cell=vec2(mod(id,8.),floor(id/8.)); vec4 NC=I(4); float bk=step(vRn.z,-.15),fr=step(.15,vRn.z);
    vec2 nu=vec2(-q.x/.25+.5,(uD.z-.165-q.y)/.26); vec2 fu=vec2((q.x-.0)/.13+.5,(uD.z-.20-q.y)/.135); vec2 mu=vec2(-q.x/.31+.5,(uD.z-.075-q.y)/.078);
    vec2 e=vec2(.004,.004); float al=0.;
    vec2 dx=dFdx(q),dy=dFdy(q);
    if(bk>.5&&all(greaterThan(nu,vec2(0.)))&&all(lessThan(nu,vec2(1.))))al=textureGrad(uKit,(cell+nu)/vec2(8.,8.),dx*.5,dy*.5).a;
    if(fr>.5&&pat!=6&&all(greaterThan(fu,vec2(0.)))&&all(lessThan(fu,vec2(1.))))al=textureGrad(uKit,(cell+fu)/vec2(8.,8.),dx,dy).a;
    if(bk>.5&&all(greaterThan(mu,vec2(0.)))&&all(lessThan(mu,vec2(1.))))al=textureGrad(uKit,vec2(mod(id,4.)*.25+mu.x*.25,.5+(floor(id/4.)+mu.y)/16.),dx*.4,dy*.8).a;
    c=mix(c,NC.rgb,al); c*=t.r*1.55; sp=.05;gl=12.; }
  else if(vPart==2){ c=I(2).rgb; float sd=ed(.90,abs(vRn.x)); c=mix(c,Bc.rgb,sd*.85); c*=t.r*1.55; }
  else if(vPart==3){ c=I(7).rgb*clamp(.25+dot(t.rgb,vec3(.33))*3.2,0.,1.05); if(vR.y>uE.y-.02)c=I(3).rgb*(.90+.10*sin(vR.y*900.)); else {sp=.3;gl=40.;} }
  else { if(vPart==5&&t.a<.4)discard; c=t.rgb; if(vPart==5)c*=I(6).rgb*2.; else {sp=.5;gl=90.;} }`}
  vec3 n=normalize(vN); ${hair ? '' : 'if(vPart==1||vPart==2){float fr_=float(vRow)*1.7,ff=1.-smoothstep(.003,.014,fwidth(vR.y));vec2 q=vR.xy;float sg=q.x<0.?-1.:1.;float a1=q.y*19.+q.x*sg*24.+1.4*sin(q.x*13.+fr_)+.8*sin(q.y*11.+fr_*2.),a2=q.y*31.-q.x*sg*15.+1.7*sin(q.x*9.-fr_)+vR.z*8.;float r1=pow(1.-abs(sin(a1)),4.),r2=pow(1.-abs(sin(a2)),5.);float lo=vPart==1?1.-smoothstep(-.02,.20,abs(q.y-uE.z-.05)-.02):.6;float mk=smoothstep(.35,.95,.5+.5*sin(q.x*17.+q.y*13.+fr_)*sin(q.y*21.-q.x*7.+fr_));float k1=r1*(.35+.65*lo)*mk*.7,k2=r2*.45*(1.-mk);n=normalize(n+ff*vec3(sg*cos(a1)*k1*.30,cos(a1)*k1*.55+cos(a2)*k2*.45,0.));c*=1.-ff*(k1*.20+k2*.14);}'} vec3 v=normalize(cameraPosition-vP); if(dot(n,v)<0.&&${hair})n=-n;
  float sun=sunAt(vP); vec3 l=lit(n,sun,skin>0.?vec3(.40,.28,.23):vec3(wrap)*.5); if(skin>0.)l+=vec3(.42,.40,.36)*max(0.,dot(n,v))*(.4+.6*sun); float ao=smoothstep(-.05,.5,vP.y)*.25+.75; float s=pow(max(0.,dot(n,normalize(v+SD))),gl)*sp*2.*sun; float fr=pow(1.-max(0.,dot(n,v)),3.),rim=fr*.30*max(0.,n.y*.5+.5),bk=fr*pow(max(0.,dot(-v,SD)*.5+.5),2.)*max(0.,dot(n,SD)*.7+.45)*sun; // ضو الأطراف
  if(!gl_FrontFacing&&${!hair})c*=.55; c=c*l*ao+s*SC*.5+rim*SK*(c+.10)+bk*SC*(c*.9+.16); if(skin>0.)c+=vec3(.34,.07,.03)*pow(max(0.,1.-abs(dot(n,SD))),3.)*sun*.35; c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(air(c,vP)),1.); }` });
  }
  // معلومات اللاعب: ألوان وشكل
  add(p) { p.row = this.people.length; p.an = new Anim(p.k, p.scale || 1); this.people.push(p); this.paint(p); return p; }
  clear() { this.people.length = 0; }
  paint(p) {
    const lin = c => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; }, b = (p.row * TW + 66) * 4, S = (i, c, w) => { this.data.set(typeof c === 'string' ? lin(c) : c, b + i * 4); this.data[b + i * 4 + 3] = w; };
    const K = p.kit; S(0, K.a, K.p); S(1, K.b, p.row % 32); S(2, K.s, p.gk ? 1 : 0); S(3, K.o, 0); S(4, K.n, 0); S(5, p.skin, p.beard || 0); S(6, p.hc, 0); S(7, K.shoe || '#ffffff', 0); S(8, [0, 0, 0], 0);
  }
  names(font) {
    const x = this.kit.getContext('2d'); x.clearRect(0, 0, 1024, 1024); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
    for (const p of this.people) { const i = p.row % 32, cx = i % 8 * 128, cy = (i >> 3) * 128; x.font = `700 ${p.num > 9 ? 104 : 118}px ${font}`; x.save(); x.translate(cx + 64, cy + 70); x.scale(p.num > 9 ? .92 : 1, 1); x.fillText(p.num, 0, 0); x.restore(); const nx = i % 4 * 256, ny = 512 + (i >> 2) * 64; x.font = `700 46px ${font}`; x.fillText(p.name, nx + 128, ny + 33, 240); }
    this.kt.needsUpdate = true;
  }
  draw(cam, hiDist = 16, midDist = 90) {
    const F = this.fa.array, j0 = 0; let nf = 0;
    for (const i in this.batches) this.batches[i].n = 0; const put = (k, n, l, r, s) => { const b = this.batch(k, n, l, s); b.row.array[b.n++] = r; };
    for (const p of this.people) {
      if (p.hide) continue; this.data.set(p.an.bones, p.row * TW * 4); const j = p.an.joint, d = Math.hypot(j[0] - cam.x, j[1] - cam.y, j[2] - cam.z), l = d < hiDist ? 'hi' : d < midDist ? 'mid' : 'low'; put(p.k, 'body', l, p.row); if (p.hair) put(p.k, p.hair, l, p.row);
      p.lod = l; put(p.k, 'body', d < hiDist ? 'mid' : 'low', p.row, true); if (p.hair) put(p.k, p.hair, 'low', p.row, true); for (const f of [bones.foot_l, bones.foot_r, bones.pelvis]) { const b = f * 3, h = Math.max(0, j[b + 1] - (f === bones.pelvis ? .9 : .09)), w = f === bones.pelvis ? .62 : .30; F.set([j[b], j[b + 2], w * (1 + h), (f === bones.pelvis ? .42 : .85) / (1 + h * 5)], nf++ * 4); }
    }
    for (const i in this.batches) { const b = this.batches[i]; b.g.instanceCount = b.n; b.m.visible = b.n > 0; b.row.needsUpdate = b.n > 0; } this.fa.needsUpdate = true; this.fm.geometry.instanceCount = nf;
    this.tex.needsUpdate = true;
  }
}
export const bake = p => p.an.bones;
