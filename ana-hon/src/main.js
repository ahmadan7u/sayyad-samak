import * as THREE from 'three';
import { loadWorld, buildWorld, makeGrass, setDay, U, R0, regionAt } from './gl.js';
import { Phys } from './phys.js';
import { loadChars, Actor, Cape, makeLantern } from './chars.js';
import { buildProps, Thread, makeMotes, blobShadow, makeShade } from './props.js';
import { LETTERS, T, SYM, drawSym } from './story.js';
import { Store, Net } from './net.js';
import { A } from './audio.js';
import { Guide } from './guide.js';
import { Things, Dust } from './things.js';
const $ = s => document.querySelector(s), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = new URLSearchParams(location.search), TEST = Q.has('test');
const ls = { g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
const NAME = { h: 'حمود', l: 'لولو' }, OT = { h: 'l', l: 'h' }, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), hyp = Math.hypot;
const angd = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const diag = (k, m) => { try { window.__diag && window.__diag(k, m); } catch (e) {} };
let ren, scene, cam, W, PH, PR, grass, motes, thread, S, net = null, mode = null, me = 'h', K, started = false, lvl = 0, pxr = 1;
const P = {}, inp = { x: 0, y: 0, jump: 0, act: false, lamp: false }, view = { yaw: 0, pitch: .24, d: 5.0, dragT: 0, gx: 0, gy: 0, dip: 0, roll: 0, fk: 0, bob: 0, sens: 1, p: V(), l: V(), k: 0 };
let time = 0, day = 0, dayT = 0, cs = null, paused = false, warm = new Float32Array(7).fill(.4), cur = null, sitHint = 0, stats = { t: 0, near: 0, hand: 0, res: 0 };
// ===== الحالة =====
const EM = ['mill', 'town', 'val', 'cas'], REGN = { mill: 2, town: 3, val: 4, cas: 5 };
const nEm = () => EM.filter(k => S.has('e_' + k)).length, other = () => P[OT[me]], isHost = () => mode === 'solo' || me === 'h' || !net || !net.online();
const seedR = n => { const s = Math.sin((S.gen * 13.37 + n * 7.77)) * 43758.5453; return s - Math.floor(s); };
function perm() { const a = [0, 1, 2, 3, 4, 5], o = [0, 1, 2, 3]; for (let i = 5; i > 0; i--) { const j = Math.floor(seedR(i) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 3; i > 0; i--) { const j = Math.floor(seedR(i + 20) * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o.map((n, i) => ({ s: a[i], n })); }
const tune = r => { const o = []; let l = -1; for (let i = 0; i < 3 + r; i++) { let v = Math.floor(seedR(50 + r * 10 + i) * 5); if (v === l) v = (v + 1) % 5; o.push(l = v); } return o; };
const patt = r => { const k = 2 + r, o = []; for (let i = 0; i < k * 2; i++) o.push(seedR(100 + r * 10 + i) > .5 ? 'L' : 'S'); for (const b of [0, k]) if (o.slice(b, b + k).every(c => c === 'S')) o[b] = 'L'; return { h: o.slice(0, k).join(''), l: o.slice(k).join('') }; };
let PM = null;
function newP(w) { return { w, x: 0, y: 0, z: 0, yaw: 0, vx: 0, vy: 0, vz: 0, spd: 0, gr: true, air: 0, lamp: 1, flare: false, ft: 0, down: false, dt: 0, inv: 0, sit: -1, hold: 0, hand: false, kneel: false, safe: null, fly: false, fe: 8, flp: 0, ft2: 0, wx: 0, wz: 0, shove: 0, bank: 0, pit: 0, st: 0, stepT: 0, t: null, fol: true, stuck: 0, path: null }; }
// ===== واجهة =====
let toastT; function toast(m, t = 3200) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), t); }
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
function banner(a, b, t = 4200) { const e = $('#banner'); e.innerHTML = ''; const x = document.createElement('b'); x.textContent = a; const y = document.createElement('span'); y.textContent = b || ''; e.append(x, y); e.classList.add('on'); setTimeout(() => e.classList.remove('on'), t); }
let letterOpen = false; function showLetter(i, both) { const L = LETTERS[i], e = $('#letter'); $('#lfrom').textContent = L.from; const R = $('#lr'), F = $('#ll'); R.innerHTML = F.innerHTML = ''; for (const [a, b] of L.t) { const x = document.createElement('p'), y = document.createElement('p'); x.textContent = a; y.textContent = b; R.append(x); F.append(y); } e.className = 'on ' + (both || mode === 'solo' ? 'both' : me === 'h' ? 'rh' : 'lf'); $('#lnote').textContent = both || mode === 'solo' ? '' : `نص الرسالة عندك، ونصها عند ${NAME[OT[me]]}. اقروها لبعض`; letterOpen = true; A.paper(); }
function closeLetter() { $('#letter').className = ''; letterOpen = false; A.paper(); }
// ===== الأحداث =====
function onKV(k, v, old, remote, quiet) {
  if (quiet || !started) return;
  if (k === 't0' || k === 't1' || k === 't2') { A.burn(); toast('العتمة راحت'); }
  if (k === 'met' && v) { banner(T.title, 'سالم ونجمة تركوا إلكم القناديل، والعبايات اللي بتطير', 5200); A.ok(); vib(60); }
  if (k === 'mill' || k === 'val' || k === 'cas') { if (v) { A.ok(); toast(k === 'mill' ? 'الدولاب دار!' : k === 'val' ? 'العازف ارتاح' : 'المواقد ولعت'); vib([40, 60, 40]); } }
  if (k === 'khan' && v) { A.door(); vib(120); toast('باب الخان انفتح'); }
  if (k === 'door' && v) { A.door(); vib(200); banner('المنارة', 'ضلّكم جنب بعض'); }
  if (k.startsWith('e_') && v) { A.ember(); vib([60, 40, 120]); const n = nEm(); banner(['', 'الجمرة الأولى', 'الجمرة الثانية', 'الجمرة الثالثة', 'الجمرة الأخيرة'][n], ['', 'في شبابيك ضوّت', 'الليل خفّ شوي', 'الأفق عم يحمرّ', 'المنارة بتستناكم'][n]); emberCut(k.slice(2)); }
  if (k[0] === 'd' && k.length === 2) A.gear();
  if (k[0] === '_' && k[1] === 'o' && k[2] !== 'k' && remote) things.net(+k.slice(2), v);
  if (k === '_note' && v) hitStone(v[0]);
  if (k === 'vr' && v > 0 && v < 3) { A.ok(); toast(`${v} من 3. كمان لحن، أطول شوي`); }
  if (k === '_vbad' && v) { A.no(); toast('مش هيك اللحن. اسمعوه كمان مرة'); }
  if (k === '_gust' && v) gustStart();
  if (k === 'top' && v) { nightCut(); }
  if (k === 'nr' && v) { A.ok(); vib(80); if (v < 2) toast('رد عليكم. كمان مرة'); }
  if (k === '_nbad' && v) { A.no(); toast('ما فهم. جربوا كمان مرة'); }
  if (k === 'end' && v) { ending(); }
  if (k[0] === 'L' && v && !+old) { if (mode === 'on' || !remote) showLetter(+k.slice(1)); }
  if (k[0] === 's' && k[1] <= '9' && v) { A.up(); }
  if ((k === 'w_h' || k === 'w_l')) wishUI();
}
// ===== فيزيا اللاعب =====
let things = null, dust = null, rubT = 0;
const JV = 6.0, GR = 14, NF = 8;
// الطيران: نطّة، وبعدها كل ضغطة بالهوا بترفع وبتدفع لقدّام. بين الضغطات بتشلّح بالعباية
const canFly = p => S.has('met') && !p.down && !p.hold && !(S.has('door') && !S.has('end') && hyp(p.x - K.stair[5], p.z - K.stair[6]) < 18 && p.y > K.stair[4] + 5); // برج المنارة بينطلع عالدرج، بس تحته الطيران شغّال
function flap(p, ix, iz, mag, dt) {
  if (p.fe < 1 || p.vy > 3.4) return false; if (!p.fly) { p.fly = true; p.ft2 = 0; } p.fe -= 1; p.flp = 1; p.vy = Math.min(5.2, Math.max(p.vy, 0) + 4.7); const fx = mag > .08 ? ix : Math.sin(p.yaw), fz = mag > .08 ? iz : Math.cos(p.yaw), k = mag > .08 ? 1.9 : .9; p.vx += fx * k; p.vz += fz * k;
  if (dust && p.y - PH.ground(p.x, p.z, p.y) < 2.5) dust.puff(p.x, PH.ground(p.x, p.z, p.y), p.z, 7, 1.5); if (p.w === me) { A.flap(NF - p.fe); vib(18); tut.flew++; } return true;
}
function step(p, ix, iz, mag, dt, jump) {
  p.wx = ix * mag * 3.4; p.wz = iz * mag * 3.4; p.flp = Math.max(0, p.flp - dt * 2.6); const gr0 = p.gr, vy0 = p.vy; if (p.gr) { p.fly = false; p.fe = Math.min(NF, p.fe + dt * 9); }
  if (jump && !p.gr && p.air > .12 && canFly(p) && flap(p, ix, iz, mag, dt)) jump = false; if (p.fly && (p.down || !canFly(p))) p.fly = false; if (p.fly) p.ft2 += dt;
  const down = p.down, sit = p.sit >= 0, busy = p.hold; if (down || sit || busy) mag = 0;
  const boost = P[OT[p.w]].hand || p.hand ? 1.15 : 1, sp = (mag < .6 ? mag / .6 * 1.6 : 1.6 + (mag - .6) / .4 * 1.8) * boost * (p.fly ? 2.25 : 1), tx = mag > .08 ? ix * sp : 0, tz = mag > .08 ? iz * sp : 0, ac = p.fly ? (mag > .08 ? 1.7 : .7) : p.gr ? (mag > .08 ? 8 : 13) : 3.8, k = 1 - Math.exp(-ac * dt);
  p.vx += (tx - p.vx) * k; p.vz += (tz - p.vz) * k; if (mag > .08) { const a = Math.atan2(ix, iz); p.yaw += angd(a, p.yaw) * (1 - Math.exp(-(p.fly ? 3.2 : 8.5) * dt)); } if (p.fly) { p.wx = p.vx; p.wz = p.vz; }
  if (jump && (p.gr || p.air < .12) && !down && !busy && p.vy <= .1) { if (sit) p.sit = -1; p.vy = JV; p.gr = false; p.air = 1; if (p.w === me) A.jump(); }
  const ox = p.x, oz = p.z; p.x += p.vx * dt; p.z += p.vz * dt; PH.push(p, .3);
  let g = PH.ground(p.x, p.z, p.y), on = PH.on; const ty = W.groundY(p.x, p.z), dsk = hyp(p.x, p.z - 30) < 15.6;
  if (!on && !dsk && p.y < ty + .4) { // ميل الأرض
    const e = .45, sx = (W.groundY(p.x + e, p.z) - W.groundY(p.x - e, p.z)) / (2 * e), sz = (W.groundY(p.x, p.z + e) - W.groundY(p.x, p.z - e)) / (2 * e), s = hyp(sx, sz); if (s > 1.05) { const up = (p.x - ox) * sx + (p.z - oz) * sz; if (up > 0) { p.x -= sx / s / s * up * 1.02; p.z -= sz / s / s * up * 1.02; } p.x -= sx / s * dt * 2.6; p.z -= sz / s * dt * 2.6; PH.push(p, .3); g = PH.ground(p.x, p.z, p.y); on = PH.on; } }
  if (g - p.y > .56 && p.gr) { p.x = ox; p.z = oz; g = PH.ground(ox, oz, p.y); }
  if (p.gr && p.y - g < .5 && p.vy <= 0) { p.y += (g - p.y) * Math.min(1, dt * 22); if (Math.abs(p.y - g) < .015) p.y = g; p.vy = 0; p.air = 0; if (g > p.y + .3) p.y = g - .3; }
  else { if (p.fly) { p.vy -= (p.vy > 0 ? 8.5 : 5) * dt; const s = inp.jh && p.w === me ? -.75 : -1.9; if (p.vy < s) p.vy += (s - p.vy) * Math.min(1, dt * 4); } else p.vy -= GR * dt; p.y += p.vy * dt; p.air += dt; p.gr = false; if (p.y <= g && p.vy <= 0) { if (p.vy < -4 || p.ft2 > .6) { if (p.w === me) { A.land(); view.dip = Math.min(.22, .05 - p.vy * .02); vib(15); } dust && dust.puff(p.x, g, p.z, 8, 1); } p.ft2 = 0; p.fly = false; p.y = g; p.vy = 0; p.gr = true; p.air = 0; } }
  p.spd = hyp(p.vx, p.vz);
  if (p.gr && !down && !(on && on.act) && p.y > 1 && (p.st += dt) > .4) { p.st = 0; p.safe = [p.x, p.y, p.z]; }
  if (p.y < -.55) { const s = p.safe || sp0(p.w); p.x = s[0]; p.y = s[1]; p.z = s[2]; p.vx = p.vy = p.vz = 0; p.gr = true; if (p.w === me) { fade(); toast('المي باردة! رجّعناك للبر'); } }
}
const sp0 = w => { const s = K['spawn_' + w]; return [s[0], s[1], s[2]]; };
function fade() { const f = $('#fade'); f.classList.add('on'); setTimeout(() => f.classList.remove('on'), 250); }
const dist = (a, b) => hyp(a.x - b.x, a.y - b.y, a.z - b.z), dp = (p, q) => hyp(p.x - q[0], p.y - q[1], p.z - q[2]);
// ===== الشخصية التانية لما تلعب لحالك =====
function follow(p, q, dt) { const d = hyp(q.x - p.x, q.z - p.z), far = dist(p, q); if (p.fol && canFly(p) && (q.fly && !q.gr || p.fly) && p.sit < 0) { p.fe = NF; const m = clamp((d - 1.8) / 3, 0, 1) * (q.fly ? 1 : .6), up = q.fly ? p.y < q.y - .1 && p.vy < .4 : p.y < q.y - .4 && p.vy < .2; if (far < 26) return step(p, d > .1 ? (q.x - p.x) / d : 0, d > .1 ? (q.z - p.z) / d : 0, m, dt, up); } if (!p.fol || !S.has('met') || p.down || p.hold || p.sit >= 0) return step(p, 0, 0, 0, dt, false); if (far > 26 && q.gr) { const x = q.x - Math.sin(q.yaw) * 2.2, z = q.z - Math.cos(q.yaw) * 2.2, y = PH.ground(x, z, q.y + .3); if (Math.abs(y - q.y) < .6 && !PH.solid(x, y + .7, z)) { p.x = x; p.y = y; p.z = z; p.vx = p.vz = p.vy = 0; } } if (d < (q.down ? 1.3 : 2.6)) return step(p, 0, 0, 0, dt, false); const s = p.spd, m = q.down ? 1 : clamp((d - 1.6) / 2.5, .3, 1); if (s < .7) p.stuck += dt; else p.stuck = 0; let ix = (q.x - p.x) / d, iz = (q.z - p.z) / d; if (p.stuck > .9) { const a = Math.sin(time * 1.3) > 0 ? 1.1 : -1.1, c = Math.cos(a), n = Math.sin(a);[ix, iz] = [ix * c - iz * n, ix * n + iz * c]; } step(p, ix, iz, m, dt, p.stuck > .5 && Math.random() < .1 || (q.y - p.y > .5 && d < 4 && Math.random() < .06)); }
// ===== شو ممكن أعمل هون =====
const BEN = [[13.0, 5.6, 26.4, -2.0], [-13.2, 5.6, 33.5, 1.1]];
function acts(p) {
  const o = [], q = P[OT[p.w]], add = (x, y, z, r, label, fn, hold) => { const d = hyp(p.x - x, (p.y + .9 - y) * .7, p.z - z); if (d < r) o.push({ d, label, fn, hold }); };
  if (p.down) return null; LETTERS.forEach((L, i) => { if (!S.has('L' + i) && L.pos) add(L.pos.x, L.pos.y + .9, L.pos.z, 1.7, 'اقرأ', () => S.set('L' + i, 1)); });
  if (S.has('met')) {
    for (const [k, L] of [['A', K.leverA], ['B', K.leverB]]) if (!S.has('mill')) add(L[0], L[1] + .9, L[2], 1.6, 'اسحب', () => { p.hold = k; }, true);
    if (!S.has('khan')) K.dials.forEach((D, i) => add(D[0], D[1] + .9, D[2], 1.55, 'لفّ', () => { S.set('d' + i, (S.get('d' + i, i % 6) + 1) % 6); }));
    if (!S.has('val')) K.stones.forEach((D, i) => add(D[0], D[1] + .9, D[2], 1.9, 'دقّ', () => ring(i)));
    for (const k of EM) if (S.has(k === 'town' ? 'khan' : k) && !S.has('e_' + k)) { const E = PR.em[k]; add(E[0], E[1] - .3, E[2], 2.4, 'خدوها', () => { if (dist(p, q) > 4 || q.down) return toast(`الجمرة بتنشال باثنين. استنى ${NAME[OT[p.w]]}`); S.set('e_' + k, 1); }); }
    if (nEm() === 4 && !S.has('door')) add(K.ldoor[0], K.ldoor[1] + .9, K.ldoor[2], 3.2, 'افتح', () => { if (dist(p, q) > 6) return toast('الباب ما بينفتح إلا باثنين'); S.set('door', 1); });
    BEN.forEach((b, i) => { if (p.sit < 0) add(b[0], b[1] + .4, b[2], 1.6, 'اقعد', () => { p.sit = i; }); });
  }
  if (p.sit >= 0) return { label: 'قوم', fn: () => { p.sit = -1; }, d: 0 };
  o.sort((a, b) => a.d - b.d); return o[0] || null;
}
function ring(i) { S.set('_note', [i, Math.random()]); if (S.has('val')) return; const r = S.get('vr', 0), t = tune(r), I = S.get('_vi', []).slice(); I.push(i); const n = I.length; if (I[n - 1] !== t[n - 1]) { S.set('_vi', []); S.set('_vbad', Math.random()); } else if (n === t.length) { S.set('_vi', []); S.set('vr', r + 1); if (r + 1 >= 3) S.set('val', 1); } else S.set('_vi', I); }
function hitStone(i) { A.stone(i); if (PR) PR.stones[i].hit = 1; }
// ===== القنديل: ومضة قصيرة أو طويلة =====
function lampPress(p, on) { if (p.down) return; if (on && !p.flare) { tut.lamp = 1; p.flare = true; p.ft = 0; A.flare(p.w, false); } else if (!on && p.flare) { p.flare = false; signal(p.w, p.ft > .38 ? 'L' : 'S'); } }
let sigT = { h: 0, l: 0 }; function signal(w, c) { if (!S.has('top') || S.has('end') || cs) return; const r = S.get('nr', 0), k = '_e_' + w; if (S.get('_ok_' + w, -1) >= r) return; const want = r >= 2 ? 'LLS' : patt(r)[w]; const e = (time - sigT[w] > 4.5 ? '' : S.get(k, '')) + c; sigT[w] = time; if (want.startsWith(e)) { if (e === want) { S.set(k, ''); S.set('_ok_' + w, r); if (S.get('_ok_' + OT[w], -1) >= r) { S.set('nr', r + 1); if (r + 1 >= 3) S.set('end', 1); } else if (w === me) toast(`وصلت إشارتك. دور ${NAME[OT[w]]}`); } else S.set(k, e); } else { S.set(k, ''); S.set('_nbad', Math.random()); } }
// ===== الظلال =====
const POST = [[16, -20], [36, -57], [54, -46.5], [-41, -53], [-62, -69], [-72, -83], [-69, 27], [-101, 1], [111, 14], [91, 13], [-8, -50], [-1, -77]]; let SH = [];
function shades(dt) {
  if (!S.has('met')) return; const host = isHost(); SH.forEach((s, i) => {
    const freed = S.has('s' + i); if (freed) { s.die = Math.min(1, s.die + dt * .7); return; } s.die = 0; let best = null, bd = 1e9; for (const w of ['h', 'l']) { const p = P[w], d = hyp(p.x - s.x, p.z - s.z); if (!p.down && Math.abs(p.y - s.y) < 3.5 && d < bd) { bd = d; best = p; } }
    const lh = lampOn(P.h) && hyp(P.h.x - s.x, P.h.z - s.z, P.h.y - s.y) < 6.2, ll = lampOn(P.l) && hyp(P.l.x - s.x, P.l.z - s.z, P.l.y - s.y) < 6.2; s.lit += (((lh ? 1 : 0) + (ll ? 1 : 0)) / 2 - s.lit) * Math.min(1, dt * 5);
    if (s.net && !host) { s.x += (s.net[0] - s.x) * Math.min(1, dt * 8); s.z += (s.net[1] - s.z) * Math.min(1, dt * 8); s.hp = s.net[2]; } else {
      const both = lh && ll; s.hp = clamp(s.hp + (both ? -dt / 2.4 : dt / 5), 0, 1); if (s.hp <= 0) { S.set('s' + i, 1); return; }
      let tx = s.hx, tz = s.hz, sp = 1.0; const hd = hyp(s.x - s.hx, s.z - s.hz); if (best && bd < 13 && hd < 20 && best.inv <= 0 && !cs) { tx = best.x; tz = best.z; sp = both ? .2 : lh || ll ? .9 : 1.8; } else { tx += Math.sin(time * .25 + i * 2) * 4; tz += Math.cos(time * .21 + i) * 4; }
      const d = hyp(tx - s.x, tz - s.z); if (d > .5) { s.x += (tx - s.x) / d * sp * dt; s.z += (tz - s.z) / d * sp * dt; const q = { x: s.x, y: s.y, z: s.z }; PH.push(q, .35); s.x = q.x; s.z = q.z; } }
    s.y = PH.ground(s.x, s.z, s.y + .6); for (const w of mine()) { const p = P[w]; if (!p.down && p.inv <= 0 && !cs && Math.abs(p.y - s.y) < 1.6 && hyp(p.x - s.x, p.z - s.z) < .85) knock(p); }
    if (bd < 9 && time - s.wh > 5) { s.wh = time; if (best && best.w === me) A.whisper(); }
  });
}
const lampOn = p => p.lamp > .5 && !p.down, mine = () => mode === 'solo' ? ['h', 'l'] : [me];
function knock(p) { if (p.down) return; p.down = true; p.dt = 0; p.rv = 0; p.hold = 0; p.hand = false; p.flare = false; p.sit = -1; if (p.w === me || mode === 'solo') { A.down(); vib([100, 60, 200]); } if (p.w === me) { toast(`قنديلك انطفى. ${NAME[OT[p.w]]} لازم ييجي يضوّيه`.replace('ييجي', p.w === 'h' ? 'تيجي' : 'ييجي').replace('يضوّيه', p.w === 'h' ? 'تضوّيه' : 'يضوّيه')); if (mode === 'solo') setTimeout(() => { if (P[me].down && !other().down && !other().fol) swap(); }, 1200); } }
function revive(dt) { for (const w of mine()) { const p = P[w], q = P[OT[w]]; if (p.inv > 0) p.inv -= dt; if (!p.down) continue; p.dt += dt; if (!q.down && dist(p, q) < 2) { p.rv += dt; q.kneel = true; if (p.rv > 2) { p.down = false; p.inv = 4; q.kneel = false; A.up(); stats.res++; S.set('n_res', S.get('n_res', 0) + 1); } } else { p.rv = Math.max(0, p.rv - dt); } if (q.down && p.dt > 3 || (mode === 'on' && !net.online() && p.dt > 6)) { p.down = false; p.inv = 5; const s = p.safe; if (s) { p.x = s[0]; p.y = s[1]; p.z = s[2]; } if (w === me) { fade(); toast('القناديل رجعت لحالها. ضلّكم قراب من بعض'); } } } }
// ===== المهام المشتركة (كل جوال بيحسبها، والنتيجة نفسها) =====
const Z = { bas: 0, wh: 0, burn: { t0: 0, t1: 0, t2: 0 }, br: 0, f0: 0, f1: 0, wsp: 0 };
function onStair(p) { const s = K.stair; const r = hyp(p.x - s[5], p.z - s[6]); return p.y > s[4] + .8 && p.y < s[4] + s[3] - .4 && r < 8.2; }
let gustN = 0, gustT = -1, gustClock = 0; function gustStart() { gustT = 0; A.gust(); if (P[me] && onStair(P[me])) toast('الليل جاي! لازقوا ببعض', 2200); }
function quests(dt) {
  const h = P.h, l = P.l, D = dist(h, l);
  if (!S.has('met') && D < 3.4) S.set('met', 1);
  for (const k of ['t0', 't1', 't2']) { if (S.has(k)) { Z.burn[k] = Math.min(1, Z.burn[k] + dt * .8); continue; } const t = K.thorns[k]; const near = lampOn(l) && hyp(l.x - t[0], l.y + 1 - t[1] - 1, l.z - t[2]) < 4.6; Z.burn[k] = clamp(Z.burn[k] + (near ? dt * .5 : -dt), 0, .85); if (near && l.w === me && Z.burn[k] > .02 && Z.burn[k] < .06) A.burn(); if (Z.burn[k] >= .84) S.set(k, 1); }
  if (S.has('met')) { const by = (k, f) => { if (!S.has(k) && f(h) && f(l)) S.set(k, 1); }; by('t0', p => p.gr && p.z < 67 && p.y > 1); by('t1', p => p.gr && p.y > 18.5 && p.x < -74 && p.x > -114 && Math.abs(p.z) < 24); by('t2', p => p.gr && hyp(p.x + 66, p.z + 78) < 13 && p.y < 8); }
  // الطاحونة
  const lA = h.hold === 'A' || l.hold === 'A', lB = h.hold === 'B' || l.hold === 'B', g1 = lampOn(h) && dp(h, K.gap1) < 5.6, g2 = lampOn(h) && dp(h, K.gap2) < 5.6;
  if (!S.has('mill')) { Z.f0 = clamp(Z.f0 + (lA ? dt * .8 : -dt), 0, g1 ? 1 : 12 / 23); if (lA && g1 && Z.f0 > .98) Z.bas = Math.min(1, Z.bas + dt / 6); else Z.bas = Math.max(0, Z.bas - dt / 70); const fl = lB && Z.bas > .02; Z.f1 = clamp(Z.f1 + (fl ? dt * .9 : -dt), 0, g2 ? 1 : 5 / 17.4); if (fl) Z.bas = Math.max(0, Z.bas - dt / 16); if (fl && g2 && Z.f1 > .98) { Z.wh += dt / 4; if (Z.wh >= 1) S.set('mill', 1); } else Z.wh = Math.max(0, Z.wh - dt / 8); } else { Z.f0 = Z.f1 = 1; Z.bas = 1; Z.wh = 1; }
  // الخان
  if (!S.has('khan') && S.has('met')) { if (PM.every(q => S.get('d' + (3 - q.n), (3 - q.n) % 6) === q.s)) S.set('khan', 1); }
  // القلعة
  if (!S.has('cas') && S.has('met')) { const a = (p, b) => dp(p, b) < 2.3 && p.flare, ok = (a(h, K.br1) && a(l, K.br2)) || (a(h, K.br2) && a(l, K.br1)); Z.br = clamp(Z.br + (ok ? dt / 1.6 : -dt), 0, 1); if (Z.br >= 1) S.set('cas', 1); }
  // المنارة
  if (S.has('door') && !S.has('top')) { const gy = K.gal[1]; if (h.y > gy - .3 && l.y > gy - .3 && h.gr && l.gr) S.set('top', 1); else if (isHost() && (onStair(h) || onStair(l))) { gustClock += dt; if (gustClock > 9.5) { gustClock = 0; S.set('_gust', S.get('_gust', 0) + 1); } } }
  if (gustT >= 0) { const o = gustT; gustT += dt; if (o < 2.6 && gustT >= 2.6) for (const w of mine()) if (onStair(P[w]) && D > 2.9 && !P[w].down && !cs) knock(P[w]); if (gustT > 4.4) gustT = -1; }
  if (S.has('top') && !S.has('end')) { const r = S.get('nr', 0); if (S.get('_ok_h', -1) >= r && S.get('_ok_l', -1) >= r) { S.set('nr', r + 1); if (r + 1 >= 3) S.set('end', 1); } }
  // إيدين
  if ((h.hand || l.hand)) { stats.hand += dt; if (D > (h.fly || l.fly ? 5.5 : 3.6) || h.down || l.down) for (const w of mine()) P[w].hand = false; } if (D < 8) stats.near += dt; stats.t += dt;
}
// ===== شو المطلوب مني هلأ: جملة وحدة، ومكان، ونسبة =====
let guide = null; const seenG = new Map(), YT = 8.5;
const PN = { mill: 'الطاحونة', town: 'البلدة', val: 'الوادي', cas: 'القلعة' };
function goal() {
  const p = P[me], H = me === 'h', q = other(), r = regionAt(p.x, p.z), g = (t, at, lab, o) => ({ t, at, lab, r: 2, ...o });
  if (S.has('end')) { let b = null, d = 1e9; LETTERS.forEach((L, i) => { if (!S.has('L' + i) && L.pos) { const k = hyp(p.x - L.pos.x, p.z - L.pos.z); if (k < d) { d = k; b = L.pos; } } }); return g(T.o.done + restObj(), b && [b.x, b.y, b.z], 'رسالة'); }
  if (S.has('top')) return g(S.get('nr', 0) >= 2 ? 'آخر رد: طويلة، طويلة، قصيرة' : H ? 'هدول ومضات لولو. احكيلها إياهم، واسألها عن ومضاتك' : 'هدول ومضات حمود. احكيله إياهم، واسأليه عن ومضاتك', null);
  if (S.has('door')) { const s = K.stair; if (p.y < s[4] + .6) return g('اطلعوا درج المنارة سوا', [s[5] + s[2] * Math.sin(s[0]), s[4], s[6] + s[2] * Math.cos(s[0])], 'الدرج', { r: 1.6 }); const a = s[0] + Math.min(1, (p.y - s[4]) / s[3] + .09) * s[1] * 6.2832; return g('كمّلوا لفوق. لما يهبّ الليل، لازقوا ببعض', [s[5] + s[2] * Math.sin(a), Math.min(s[4] + s[3], p.y + 1.4), s[6] + s[2] * Math.cos(a)], 'لفوق', { nt: 1 }); }
  if (nEm() === 4) return g('معكم الأربع جمرات. افتحوا باب المنارة', K.ldoor, 'باب المنارة', { r: 2.5 });
  if (!S.has('met')) { if (H) return q.x < 4.2 ? g('خليك واقف. لولو جاية لعندك', [q.x, q.y, q.z], 'لولو', { nt: 1 }) : p.x > -2.5 ? g(mode === 'solo' ? 'قنديلك ماسك الجسر. اضغط «بدّل» فوق، واقطع بلولو' : 'خليك واقف هون، قنديلك ماسك الجسر للولو', null) : g('امشي لنص الجسر. قنديلك بيرجّعه', [0, 2.15, 86], 'الجسر', { r: 1 }); return p.x < 8 && hyp(q.x, q.z - 86) > 3.5 ? g(mode === 'solo' ? 'لازم قنديل حمود. اضغط «بدّل» فوق، ووقّفه بنص الجسر' : 'استني حمود ييجي عالجسر ويضوّيه', null) : p.x < 8 ? g('الجسر رجع! اقطعي لعند حمود', [q.x, q.y, q.z], 'حمود', { r: 1 }) : g('روحي لحافة الجسر المكسور', [6.6, 2.15, 86], 'الجسر', { r: 1 }); }
  const burn = (k, w) => g(H ? `العتمة سادّة ${w}. لولو بتحرقها، رافقها` : `العتمة سادّة ${w}. قرّبي قنديلك منها واستني`, K.thorns[k], 'العتمة', { r: 3, bar: Z.burn[k] > .02 ? [Z.burn[k] / .84, 'عم تنحرق'] : null });
  if (!S.has('t0')) return burn('t0', 'البوابة');
  let k = EM.find(k => REGN[k] === r && !S.has('e_' + k)) || EM.find(k => !S.has('e_' + k)); const go = (at, o) => g(`روحوا سوا عال${PN[k].slice(2)}. معكم ${nEm()} من 4 جمرات`, p.z > 47 ? [0, 5.1, 42] : at, PN[k], p.z > 47 ? {} : o);
  if (S.has(k === 'town' ? 'khan' : k)) { const e = PR.em[k]; return g('الجمرة صحيت! وقفوا جنبها سوا وخدوها', [e[0], e[1] - 1.2, e[2]], 'الجمرة', { r: 2 }); }
  if (k === 'mill') {
    if (!S.has('t1')) return p.x > -62 ? go(K.thorns.t1, { r: 3 }) : burn('t1', 'الطلعة'); if (Z.st ? Z.bas < .28 : Z.bas >= .97) Z.st = Z.st ? 0 : 1; const two = Z.st, w = Math.round(Z.bas * 100), held = H ? q.hold : p.hold, bar = two ? [Z.wh, 'الدولاب'] : [Z.bas, `الحوض ${w}%`];
    if (H) return g(two ? 'الحوض تعبّى. وقّف قنديلك عند الكسر الثاني بالقناة' : 'وقّف قنديلك عند أول كسر بالقناة، والمي بتمشي', two ? K.gap2 : K.gap1, two ? 'الكسر الثاني' : 'الكسر الأول', { r: 2.5, bar });
    return g(held ? 'ضلّي ماسكة الذراع' : two ? 'الحوض تعبّى. اسحبي الذراع الثاني وضلّي ماسكة' : 'اسحبي ذراع الخزان وضلّي ماسكة', two ? K.leverB : K.leverA, 'الذراع', { bar });
  }
  if (k === 'town') {
    if (r !== 3 && p.y < 7) return go([36, YT, -50]); let b = -1, d = 1e9; K.glyphs.forEach((s, i) => { if (seenG.has(i)) return; const e = hyp(p.x - s[0], p.z - s[2]) + Math.abs(p.y - s[1]) * 1.5; if (e < d) { d = e; b = i; } });
    if (b < 0) return g(H ? 'شفت اللوحات الأربع. احكوا لبعض، وركّبوا الرموز عالحجار. النقاط هي الترتيب' : 'شفتي اللوحات الأربع. احكوا لبعض، وركّبوا الرموز عالحجار. النقاط هي الترتيب', [47.2, YT, -59], 'باب الخان', { notes: 1 });
    const s = K.glyphs[b], n = seenG.size, t = (H ? 'عند كل لوحة بتشوف نقاط، ولولو بتشوف رمز' : 'عند كل لوحة بتشوفي رمز، وحمود بيشوف نقاط') + `. معك ${n} من 4`; if (s[1] > 12 && (p.y < 13 || hyp(p.x - s[0], p.z - s[2]) > 9)) return b === 1 ? g('لوحة عالسطح. الدرج بيرجع بقنديل حمود، اطلعوا قراب', [40.6, YT, -67.6], 'الدرج', { r: 1.4, notes: 1 }) : g('لوحة عالسطح. درجات لولو الزرقا بتطلّعكم بالنط، قراب من بعض', [62.6, YT, -32.9], 'الدرجات', { r: 1.4, notes: 1 });
    return g(t, [s[0] + Math.sin(s[3]) * 1.6, s[1] - 1.2, s[2] + Math.cos(s[3]) * 1.6], 'لوحة', { r: s[1] > 12 ? 2.6 : 1.4, notes: 1 });
  }
  if (k === 'val') {
    if (!S.has('t2')) return r === 4 || hyp(p.x + 30, p.z + 43) < 16 ? burn('t2', 'مدخل الوادي') : go(K.thorns.t2, { r: 3.5 }); const v = S.get('vr', 0), n = tune(v).length, c = S.get('_vi', []).length, bar = c ? [c / n, `${c} من ${n}`] : null;
    return H ? g(PR.oudOn ? 'احكي للولو الرموز اللي فوق العازف، بالترتيب' : 'وقّف جنب العازف بنص الساحة', K.oud, 'العازف', { r: 3.6, bar }) : g('حمود بيحكيلك الرموز، وانتي دقّي حجارها بالترتيب', [K.oud[0], K.oud[1], K.oud[2]], 'الحجار', { r: 6, bar });
  }
  if (p.y < 15) return go([106, 17, 17]); if (p.y > 29.5) { const b = H ? K.br1 : K.br2; return g(hyp(p.x - b[0], p.z - b[2]) < 2.3 ? (H ? 'طوّل على زر القنديل بنفس اللحظة مع لولو' : 'طوّلي على زر القنديل بنفس اللحظة مع حمود') : H ? 'روح لموقدك' : 'روحي لموقدك', b, 'موقدك', { r: 2, nt: 1, bar: Z.br > .02 ? [Z.br, ''] : null }); }
  let i = p.y < 17.4 ? 0 : K.plats.findIndex(a => a[1] > p.y + .3); if (i < 0) return g('اطلعوا الدرج لسطح القلعة', [97, 30, 11], 'السطح', { nt: 1 }); const a = K.plats[i]; return g(a[3] === 'past' ? 'الحجر الأصفر بيرجع لما حمود يقرّب. نطّوا وضلّكم قراب' : a[3] === 'secret' ? 'الحجر الأزرق بيبيّن لما لولو تقرّب. نطّوا وضلّكم قراب' : 'اطلعوا القلعة: نطّوا حجر حجر، أو طيروا', [a[0], a[1], a[2]], i ? 'نطّ لهون' : 'أول حجر', { r: 2.3, nt: i > 0 });
}
const objective = () => goal().t;
// أسهم الأرض وعلامة المكان
const mv = V(); let mkL = ''; function guideUp(dt) {
  const p = P[me], G = goal(), at = G.at, d = at ? hyp(p.x - at[0], p.z - at[2]) : 0, on = !!at && !cs && !letterOpen && !p.down, cl = me === 'h' ? [1, .68, .28] : [.42, .85, 1];
  guide.up(dt, p, at, G.r, cl, on && !G.nt && d > 3.5); const e = $('#mk'), sh = on && d > Math.min(2.2, G.r + .4); e.classList.toggle('on', sh); if (!sh) return;
  const w = document.body.clientWidth, h = document.body.clientHeight; mv.set(at[0], at[1] + (d > 12 ? 2.2 : 1.5), at[2]).applyMatrix4(cam.matrixWorldInverse); const bk = mv.z > -.2; let x, y; if (bk) { x = mv.x > 0 ? 9 : -9; y = -.2; } else { mv.applyMatrix4(cam.projectionMatrix); x = mv.x; y = mv.y; }
  const mx = 1 - 124 / w, a = clamp(x, -mx, mx), b = clamp(y, -.12, .5), off = Math.abs(x) > mx || bk; const mxp = (a * .5 + .5) * w, myp = Math.max((.5 - b * .5) * h, G.notes && mxp > w * .5 ? 168 : 0); e.style.transform = `translate(${mxp}px,${myp}px) translate(-50%,-100%)`; e.lastElementChild.style.transform = off ? `rotate(${a > 0 ? -90 : 90}deg)` : '';
  const l = `${G.lab} ${Math.round(d)} م`; if (l !== mkL) { mkL = l; e.firstElementChild.textContent = l; }
}
let ntK = ''; function goalUI(G) {
  const b = $('#gb'), on = !!G.bar && !cs; b.classList.toggle('on', on); if (on) { b.querySelector('span').textContent = G.bar[1]; b.querySelector('i').style.width = clamp(G.bar[0], 0, 1) * 100 + '%'; }
  // دفتر البلدة: كل واحد بيضل عنده اللي شافه بس
  const n = $('#nt'), nn = !!G.notes && !cs; n.classList.toggle('on', nn); if (!nn) return; const k = me + mode + S.gen + [...seenG].join(); if (k === ntK) return; ntK = k; n.innerHTML = ''; K.glyphs.forEach((_, i) => { const e = document.createElement('div'), s = seenG.get(i) || ''; e.append('لوحة ' + 'أبجد'[i]); if (s.includes('l')) { const c = document.createElement('canvas'); c.width = c.height = 60; const x = c.getContext('2d'); x.strokeStyle = '#7fd4f2'; drawSym(x, PM[i].s, 30, 30, 30); e.append(c); } const t = document.createElement('b'); t.textContent = s.includes('h') ? '•'.repeat(PM[i].n + 1) : s ? '' : '؟'; e.append(t); n.append(e); });
}
// ===== أول دقيقة: خطوة خطوة، وتلميح لأول ظل =====
const tut = { flew: 0, i: +(ls.g('hon_tut') || 0), look: 0, lamp: 0, w: 0, t: 0, el: '' };
function hints(dt) {
  const p = P[me], G2 = [['حرّك إبهامك الشمال: قليل بتمشي، ولآخره بتركض', '#joy', () => tut.w > 3], ['اسحب إصبعك على يمين الشاشة لتشوف حواليك', '', () => tut.look > 80 || tut.t > 14], ['اضغط زر القنديل: بيقوى ضوّك', '#blamp', () => tut.lamp || tut.t > 14], ['امشي على الأسهم المضوية، بتوصّلك للمطلوب', '', () => tut.t > 6]];
  if (!cs && !$('#banner').classList.contains('on')) { tut.w += p.spd * dt; tut.t += dt; } const s = G2[tut.i], e = $('#tut'); let tx = '', el = ''; if (s && !cs && !letterOpen && !$('#banner').classList.contains('on')) { if (s[2]() && tut.t > 1) { tut.i++; tut.t = 0; tut.look = tut.lamp = tut.w = 0; ls.s('hon_tut', tut.i); A.ui(); } else { tx = me === 'l' ? s[0].replace('حرّك', 'حرّكي').replace('اسحب ', 'اسحبي ').replace('اضغط', 'اضغطي').replace(/^امشي/, 'امشي') : s[0]; el = s[1]; } }
  if (!s && !cs && !letterOpen && !ls.g('hon_fly') && canFly(p) && !$('#banner').classList.contains('on')) { if (tut.flew >= 3) { ls.s('hon_fly', 1); A.ok(); } else { tx = p.gr ? 'صرتوا تطيروا! اضغط نط، وضلّك تضغط وانت بالهوا' : 'كمان! كل ضغطة بترفعك وبتدفعك. طوّل على الزر بتنزل عالهدا'; if (me === 'l') tx = tx.replace('اضغط نط، وضلّك تضغط وانت', 'اضغطي نط، وضلّك تضغطي وانتي').replace('طوّل', 'طوّلي').replace('بتنزل ', 'بتنزلي '); el = '#bjump'; } }
  else if (!s && !tut.sh) { if (tut.st > 0) { tx = 'ظل قريب! وقفوا الاثنين جنبه، بقنديلين بيتحرر. لا تخلّوه يلمسكم'; if ((tut.st -= dt) <= 0) { tut.sh = 1; ls.s('hon_sh', 1); } } else if (!ls.g('hon_sh') && S.has('met') && !cs && SH.some((q, i) => !S.has('s' + i) && hyp(q.x - p.x, q.z - p.z) < 12)) tut.st = 7; }
  if (tx !== tut.tx) { tut.tx = tx; if (tx) e.textContent = tx; e.classList.toggle('on', !!tx); } if (el !== tut.el) { document.querySelectorAll('.pu').forEach(x => x.classList.remove('pu')); if (el) $(el).classList.add('pu'); tut.el = el; }
  // لوحات البلدة اللي قدر يقراها
  if (S.has('t0') && !S.has('khan')) for (const w of mine()) { const q = P[w]; if (lampOn(q)) K.glyphs.forEach((s, i) => { if (hyp(q.x - s[0], q.y + 1.2 - s[1], q.z - s[2]) < 4.6 && Math.sin(s[3]) * (q.x - s[0]) + Math.cos(s[3]) * (q.z - s[2]) > .2) { const o = seenG.get(i) || ''; if (!o.includes(w)) { seenG.set(i, o + w); A.ui(); } } }); }
}
const restObj = () => { const n = LETTERS.filter((_, i) => !S.has('L' + i)).length; return n ? (n === 1 ? 'ضل رسالة وحدة ما قريتوها' : n === 2 ? 'ضل رسالتين ما قريتوهم' : `ضل ${n} رسايل ما قريتوها`) : 'اقعدوا وين ما بدكم'; };
// ===== مشاهد =====
function scene_(keys, dur, on = {}) { cs = { t: 0, dur, keys, on, done: false }; document.body.classList.add('cine'); for (const w of mine()) { P[w].hold = 0; P[w].flare = false; } inp.x = inp.y = 0; }
function endScene() { if (!cs) return; const c = cs; cs = null; document.body.classList.remove('cine'); $('#cap').classList.remove('on'); c.on.end && c.on.end(); }
const cap = (t) => { const e = $('#cap'); if (!t) return e.classList.remove('on'); if (e.textContent !== t) { e.classList.remove('on'); setTimeout(() => { e.textContent = t; e.classList.add('on'); }, 220); } else e.classList.add('on'); };
function sceneTick(dt) { const c = cs; c.t += dt; const k = c.keys; let i = 0; while (i < k.length - 2 && c.t > k[i + 1][0]) i++; const a = k[i], b = k[Math.min(i + 1, k.length - 1)], t = clamp((c.t - a[0]) / Math.max(.01, b[0] - a[0]), 0, 1), e = a[3] ? t : t * t * (3 - 2 * t); view.p.set(...a[1]).lerp(V(...b[1]), e); view.l.set(...a[2]).lerp(V(...b[2]), e); if (c.on.caps) { let T_ = ''; for (const [s, f, x] of c.on.caps) if (c.t >= s && c.t < f) T_ = x; cap(T_); } c.on.tick && c.on.tick(c.t, dt); if (c.t >= c.dur) endScene(); }
function introCut() { const w = me, s = w === 'h' ? -1 : 1; scene_([[0, [0, 60, 150], [0, 26, -60]], [6, [0, 26, 118], [0, 14, -40]], [9.5, [s * 14, 7, 104], [s * 20, 3, 90]], [13, [s * 25.5, 3.9, 96.5], [s * 21, 3.0, 91]]], 13, { caps: [[.6, 3, T.intro[0]], [3, 6, T.intro[1]], [6.2, 9, T.intro[2]], [9.2, 12.6, T.intro[3]]], end: () => { S.set('i_' + w, 1); banner(NAME[w], w === 'h' ? 'قنديلك بيرجّع اللي راح' : 'قنديلك بيكشف المخبّى'); } }); }
function emberCut(k) { const e = PR.emb[k], b = e.bas; if (cs) return; scene_([[0, [b.x * 1.5, 9.2, 30 + (b.z - 30) * 1.5 + 2], [b.x, 7.6, b.z]], [3, [b.x * 1.9, 11, 30 + (b.z - 30) * 1.9 + 3], [0, 14, -30]], [6, [b.x * 2.1, 13, 30 + (b.z - 30) * 2.1 + 3], [0, 26, -80]]], 6.2); }
function nightCut() { const g = K.gal; A.gust(); scene_([[0, [6.5, g[1] + 1.2, g[2] - 1], [1, g[1] - 14, -150]], [3.4, [6.8, g[1] + 1.5, g[2] - 4], [0, g[1] + 1, -150]], [8, [-2.5, g[1] + 2.4, g[2] - 6.6], [0, g[1] - 3, -150]]], 8, { caps: [[.5, 3.4, 'هاد هو. الليل كله.'], [3.6, 7.6, 'من سنين وهو يضوّي ومحدا بيرد.']], end: () => { view.yaw = Math.PI; view.pitch = .02; banner('ردّوا عليه', 'اضغطوا القنديل: قصيرة أو طويلة'); } }); }
function ending() {
  closeLetter(); A.final(); const g = K.gal; let sh = 0; const nx = 0;
  scene_([[0, [4, g[1] + 2.2, g[2] - 3], [0, g[1] - 2, -150]], [5, [1, g[1] + 3, g[2] - 5.5], [0, g[1] - 2, -150]], [5.01, [26, 44, -80], [0, 32, -113]], [13, [60, 52, -30], [0, 28, -113]], [14, [70, 40, 80], [-10, 8, -20]], [22, [-20, 34, 120], [0, 6, -20]], [27, [6.5, 4.6, 93], [0, 3.2, 86]], [36, [3.4, 3.9, 90.2], [0, 3.3, 86]], [41, [2.6, 5.6, 93.5], [0, 7, 40]]], 41, { caps: [[.4, 3, 'أنا هون.'], [3.2, 5.8, 'أنا هون.'], [7, 12.5, 'وطلعت الشمس.'], [23.5, 28, 'سالم ما كان ضايع.'], [28.2, 32.5, 'كان بس يستنى حدا يرد عليه.'], [33, 40, 'أنا هون.']], tick: t => { if (t > 26 && !sh) { sh = 1; } PR.gh.salem.S.show = PR.gh.najma.S.show = t > 24; }, end: () => { PR.gh.salem.S.show = PR.gh.najma.S.show = true; if (!S.has('w_' + me)) $('#wish').classList.add('on'), $('#wt').textContent = `اكتب لـ${NAME[OT[me]]} سطر واحد`.replace('اكتب', me === 'h' ? 'اكتب' : 'اكتبي'); else credits(); } });
}
function wishUI() { const m = S.get('w_' + me), o = S.get('w_' + OT[me]); const e = $('#wish'); if (m && (o || mode === 'solo')) { e.classList.remove('on'); if (S.has('end') && !cs) credits(); } else if (m) { $('#wform').style.display = 'none'; $('#wt').textContent = `بنستنى سطر ${NAME[OT[me]]}…`; } }
function credits() { const e = $('#cred'), m = Math.round(S.get('n_t', stats.t) / 60); $('#cw').innerHTML = ''; for (const w of ['h', 'l']) { const t = S.get('w_' + w); if (!t) continue; const p = document.createElement('p'); p.className = w; const b = document.createElement('small'); b.textContent = NAME[w]; const q = document.createElement('q'); q.textContent = t; p.append(b, q); $('#cw').append(p); } $('#cs').textContent = `${m} دقيقة سوا · ${S.get('n_res', 0)} مرات ضوّيتوا قنديل بعض · ${SH.filter((_, i) => S.has('s' + i)).length} ظلال رجعوا ناس · ${LETTERS.filter((_, i) => S.has('L' + i)).length} رسايل من 7`; e.classList.add('on'); }
// ===== خطوة اللعبة =====
function inputDir() { const c = Math.sin(view.yaw), d = Math.cos(view.yaw); let x = inp.x, y = inp.y; const m = Math.min(1, hyp(x, y)); if (m < .05) return [0, 0, 0]; x /= hyp(inp.x, inp.y); y /= hyp(inp.x, inp.y); return [c * y - d * x, d * y + c * x, m]; }
let sendT = 0, saveT = 0, jumpBuf = 0;
export function tick(dt) {
  time += dt; U.uTime.value += dt; const p = P[me]; if (cs) sceneTick(dt);
  for (const w of ['h', 'l']) P[w].kneel = false;
  if (!paused) {
    jumpBuf = Math.max(0, jumpBuf - dt); if (inp.jump) { jumpBuf = .22; inp.jump = 0; } const [ix, iz, m] = cs || letterOpen ? [0, 0, 0] : inputDir(); if (m > .3 && p.sit >= 0) p.sit = -1; const vy0 = p.vy; step(p, ix, iz, m, dt, jumpBuf > 0 && !cs); if (p.vy > vy0 + 1) jumpBuf = 0; if (p.shove > 0) p.shove -= dt; if (things) { things.up(dt, mode === 'solo' ? [p, other()] : [p], (i, v) => S.set('_o' + i, v)); if (things.rub > 0 && (rubT -= dt) <= 0) { rubT = .16; A.scrape(); } }
    { const q = other(), dx = p.x - q.x, dz = p.z - q.z, d = hyp(dx, dz); if (S.has('met') && !p.hand && !q.hand && !p.down && !q.down && p.gr && p.sit < 0 && q.sit < 0 && !p.hold && p.y < 17 && d < .62 && d > .01 && Math.abs(p.y - q.y) < 1) { const k = Math.min(1, dt * 8) * (.62 - d); p.x += dx / d * k; p.z += dz / d * k; PH.push(p, .3); } }
    if (p.hand || other().hand) { const q = other(), d = hyp(q.x - p.x, q.z - p.z); if (d > 1.5 && d < 5) { const f = (d - 1.5) * Math.min(1, dt * 3) * .5; p.x += (q.x - p.x) / d * f; p.z += (q.z - p.z) / d * f; PH.push(p, .3); } }
    if (mode === 'solo') follow(other(), p, dt); else netMove(other(), dt);
    if (p.sit >= 0) { const b = BEN[p.sit], o = other().sit === p.sit && me === 'l' ? .8 : -.2; const cx = Math.cos(b[3]), sx = Math.sin(b[3]); p.x = b[0] + cx * o + sx * .1; p.z = b[2] - sx * o + cx * .1; p.y = b[1] - .5; p.yaw = b[3]; p.vx = p.vz = 0; }
    if (p.hold && !inp.act && !(mode === 'solo' && p.latch)) p.hold = 0;
    for (const w of ['h', 'l']) { const q = P[w]; if (q.flare) q.ft += dt; q.lamp += ((q.down ? 0 : 1) - q.lamp) * Math.min(1, dt * 5); }
    lampsPhys(); quests(dt); shades(dt); revive(dt); hints(dt);
  }
  if (net) { if ((sendT -= dt) <= 0) { sendT = .083; sendP(); } } if ((saveT -= dt) <= 0) { saveT = 8; persist(); }
}
function lampsPhys() { const L = PH.L; for (const w of ['h', 'l']) { const p = P[w], o = lampOn(p); L[w] = { x: p.x, y: p.y + 1.2, z: p.z }; L['r' + w] = o ? R0 * (p.flare ? 1.12 : 1) : 0; } for (const k of ['t0', 't1', 't2']) S.has(k) ? PH.gone.add('thorn:' + k) : PH.gone.delete('thorn:' + k); for (const k of ['khan', 'door']) S.has(k) ? PH.gone.add('g:' + k) : PH.gone.delete('g:' + k); }
function sendP() { const p = P[me], r = v => Math.round(v * 100) / 100; const o = [r(p.x), r(p.y), r(p.z), r(p.yaw), r(p.vx), r(p.vz), (p.gr ? 1 : 0) | (p.down ? 2 : 0) | (p.flare ? 4 : 0) | (p.hand ? 8 : 0) | (p.fly ? 16 : 0) | (p.flp > .7 ? 32 : 0), p.sit, p.hold || 0]; if (isHost()) o.push(SH.map(s => [r(s.x), r(s.z), r(s.hp)]).flat()); net.send('p', o); }
function gotP(o) { const p = P[OT[me]]; p.t = { x: o[0], y: o[1], z: o[2], yaw: o[3], vx: o[4], vz: o[5], at: performance.now() }; if (!p.seen || hyp(p.x - o[0], p.z - o[2]) > 7) { p.x = o[0]; p.y = o[1]; p.z = o[2]; p.seen = true; } const f = o[6], fl = !!(f & 4); p.gr = !!(f & 1); p.down = !!(f & 2); if (fl !== p.flare) { p.flare = fl; if (fl) { p.ft = 0; A.flare(p.w); } } p.hand = !!(f & 8); p.fly = !!(f & 16); if (f & 32) p.flp = 1; p.sit = o[7]; p.hold = o[8] || 0; if (o[9] && !isHost()) SH.forEach((s, i) => { s.net = o[9].slice(i * 3, i * 3 + 3); }); }
function netMove(p, dt) { const t = p.t; if (!t) return; const a = Math.min(.25, (performance.now() - t.at) / 1000), k = 1 - Math.exp(-12 * dt), tx = t.x + t.vx * a, tz = t.z + t.vz * a, ox = p.x, oz = p.z; p.x += (tx - p.x) * k; p.z += (tz - p.z) * k; p.y += (t.y - p.y) * k; p.yaw += angd(t.yaw, p.yaw) * k; p.flp = Math.max(0, p.flp - dt * 2.6); p.vx = t.vx; p.vz = t.vz; p.spd = p.spd * .8 + Math.min(6, hyp(p.x - ox, p.z - oz) / Math.max(dt, .001)) * .2; }
function persist() { if (!started) return; const p = P[me]; if (p.safe) S.set('p_' + me, p.safe.map(v => Math.round(v * 10) / 10)); if (mode === 'solo' && other().safe) S.set('p_' + OT[me], other().safe.map(v => Math.round(v * 10) / 10)); if (isHost() && !S.has('end')) S.set('n_t', Math.round(S.get('n_t', 0) + stats.t - (stats.sv || 0))); stats.sv = stats.t; if (!S.dirty) return; S.dirty = false; const d = S.save(); ls.s(mode === 'solo' ? 'hon_solo' : 'hon_on', JSON.stringify(d)); if (net && mode === 'on') net.save(() => S); }
// ===== الصورة =====
const tmp = V(), lpH = V(), lpL = V(); let fpsN = 0, fpsT = 0, slow = 0, hudT = 0, noteT = 0, noteI = 0, flashT = 0, flashI = 0, nightK = 0, gustV = 0;
function visuals(dt) {
  const p = P[me];
  for (const w of ['h', 'l']) { const q = P[w], a = q.a, o = P[OT[w]]; a.o.position.set(q.x, q.y, q.z); a.o.rotation.order = 'YXZ'; a.o.rotation.y = q.yaw; { const fk = q.fly && !q.gr ? 1 : 0, sp = Math.min(1, q.spd / 7.6), tp = fk * (sp * .95 + .12 - q.flp * .25), sd = angd(Math.atan2(q.vx, q.vz), q.yaw), tb = fk * clamp(-angd(q.yaw, q.yw0 ?? q.yaw) / Math.max(dt, .01) * .28, -.6, .6), k = Math.min(1, dt * 5); q.yw0 = q.yaw; q.pit += (tp - q.pit) * k; q.bank += (tb - q.bank) * k; a.o.rotation.x = q.pit; a.o.rotation.z = q.bank; a.o.position.y += (1 - Math.cos(q.pit)) * .95; const b = Math.sin(q.pit) * .95; a.o.position.x -= Math.sin(q.yaw) * b; a.o.position.z -= Math.cos(q.yaw) * b; } let rc = null; if (q.hold) { const L = K['lever' + q.hold]; rc = V(L[0], L[1] + 1.3, L[2]); q.yaw += angd(Math.atan2(L[0] - q.x, L[2] - q.z), q.yaw) * .2; } else if (q.hand || o.hand) rc = V((q.x + o.x) / 2, (q.y + o.y) / 2 + .85, (q.z + o.z) / 2); else if (q.kneel && o.down) rc = V(o.x, o.y + .5, o.z); else if (q.shove > 0 && q.gr) rc = V(q.x + Math.sin(q.yaw) * .7 + Math.cos(q.yaw) * .15, q.y + .95, q.z + Math.cos(q.yaw) * .7 - Math.sin(q.yaw) * .15); const lk = clamp(angd(Math.atan2(o.x - q.x, o.z - q.z), q.yaw), -1, 1) * (dist(q, o) < 6 && q.spd < .5 ? 1 : 0);
    a.update(dt, { v: q.sit >= 0 || q.fly && !q.gr ? 0 : q.spd, fly: q.fly && !q.gr, flap: q.flp, pitch: q.pit, air: !q.gr && !q.fly && q.y - PH.ground(q.x, q.z, q.y) > .25, down: q.down, sit: q.sit >= 0, kneel: q.kneel, reach: rc, look: lk, flare: q.flare }); a.o.updateMatrixWorld(true); a.bp('hold_r', w === 'h' ? lpH : lpL); const lp = w === 'h' ? lpH : lpL; q.lan.up(dt, lp, q.lamp * (q.flare ? 1.9 : 1), q.spd * .5); lp.y -= .2; q.cape.update(dt, a, null, 1 + gustV * 4 + (q.fly ? q.spd * .35 : 0)); q.bl.position.set(q.x, PH.ground(q.x, q.z, q.y + .1) + .02, q.z); q.bl.material.uniforms.uK.value = clamp(1 - (q.y - q.bl.position.y) * .4, 0, 1);
    if (w === me && q.gr && q.spd > .6 && !q.down) { q.stepT += dt * q.spd; if (q.stepT > (q.spd > 2.4 ? 1.35 : .72)) { q.stepT = 0; A.step(q.y < 2.2 || hyp(q.x, q.z - 30) < 16); } } }
  const fl = 1 + .05 * Math.sin(U.uTime.value * 11) + .04 * Math.sin(U.uTime.value * 17.3), I = q => q.lamp * (q.flare ? 1.7 : 1) * fl; U.uLH.value.set(lpH.x, lpH.y, lpH.z, I(P.h)); U.uLL.value.set(lpL.x, lpL.y, lpL.z, I(P.l)); U.uRH.value += (PH.L.rh - U.uRH.value) * Math.min(1, dt * 8); U.uRL.value += (PH.L.rl - U.uRL.value) * Math.min(1, dt * 8);
  if (cs && S.has('end') && cs.t > 13.95) { U.uLH.value.set(0, 3.4, 86, 1.1); U.uRH.value = 10; } // الجسر بيرجع بالمشهد الأخير
  // الوقت والدفا
  dayT = S.has('end') ? (cs && cs.t < 5 ? .58 : 1) : S.has('top') ? .58 : nEm() * .13; day += clamp(dayT - day, -dt * .5, dt * (S.has('end') ? .07 : .05)); setDay(day); A.S.day = day; warm.forEach((v, i) => { const k = EM.find(k => REGN[k] === i), t = i === 0 ? .8 : i === 1 ? .55 + nEm() * .11 : i === 6 ? (nEm() === 4 ? 1 : .35) : S.has('e_' + k) ? 1.05 : .38; warm[i] += (t - v) * Math.min(1, dt * .8); U.uWarm.value[i] = warm[i]; });
  const gT = gustT >= 0 ? (gustT < 2.6 ? gustT / 2.6 : 1 - (gustT - 2.6) / 1.8) : 0; gustV += (gT - gustV) * Math.min(1, dt * 6); U.uGust.value = gustV; $('#gust').style.opacity = gustV * (P[me] && onStair(P[me]) ? .85 : .3);
  things.draw(); dust.u.uPx.value = ren.domElement.height / 390; dust.up(dt); A.fly(p.fly && !p.gr ? clamp(hyp(p.spd, p.vy) / 8, .1, 1) : 0);
  props(dt); camera(dt); guideUp(dt); W.updateTrees(cam, dt); if (grass) grass.up(cam.position, 0, (x, y, z) => PH.solid(x, y + .25, z, .05));
  thread.up(V(P.h.x, P.h.y + 1.05, P.h.z), V(P.l.x, P.l.y + 1.0, P.l.z), cam.position, S.has('met') && dist(P.h, P.l) > 3 && !cs && (mode === 'solo' || !!P[OT[me]].seen)); if (thread.m.visible) thread.m.material.uniforms.uA4.value = .75;
  let ten = 0; SH.forEach((s, i) => { if (!S.has('s' + i)) ten = Math.max(ten, 1 - hyp(p.x - s.x, p.z - s.z) / 13); }); if (gustT >= 0 || (S.has('top') && !S.has('end'))) ten = Math.max(ten, .6); A.tick(clamp(1 - (W.groundY(p.x, p.z) - 2) / 10, .1, 1) * clamp(hyp(p.x, p.z) / 110, .35, 1), clamp(p.y / 30, .05, .6) + gustV * .6, S.has('met') ? ten : 0);
  if ((hudT -= dt) <= 0) { hudT = .12; hud(); }
}
function props(dt) {
  const t = U.uTime.value, f = (o, k, v, s) => { o[k] += (v - o[k]) * Math.min(1, dt * s); };
  for (const g of W.ghosts) { if (g.t === 'thorn') { g.m.material.uniforms.uBurn.value = Z.burn[g.name]; g.m.visible = Z.burn[g.name] < 1; } else { const d = Math.min(g.c.distanceTo(cam.position), 999) - g.r; g.m.visible = d < 52; } }
  PR.khan.open += ((S.has('khan') ? 1 : 0) - PR.khan.open) * Math.min(1, dt * 1.2); PR.khan.set(PR.khan.open); PR.ldoor.open += ((S.has('door') ? 1 : 0) - PR.ldoor.open) * Math.min(1, dt * .9); PR.ldoor.set(PR.ldoor.open);
  PR.dials.forEach((g, i) => { const v = S.get('d' + i, i % 6), a = -Math.PI / 2 - (v * Math.PI / 3 + Math.PI / 6); g.cur += angd(a, g.cur) * Math.min(1, dt * 7); g.rotation.y = g.cur; f(g.top.material, 'opacity', S.has('khan') ? .9 : 0, 3); });
  PR.glyphs.forEach(g => { g.sym.material.uniforms.uRead.value = me === 'l' ? 1 : 0; g.num.material.uniforms.uRead.value = me === 'h' ? 1 : 0; });
  PR.stones.forEach(g => { g.hit = Math.max(0, g.hit - dt * 1.4); g.gl.material.opacity = g.hit * .9; g.f.forEach(m => m.material.uniforms.uRead.value = me === 'l' ? 1 : 0); });
  // بعيد؟ ما بنرسمه
  for (const g of PR.far) g.visible = hyp(g.position.x - cam.position.x, g.position.z - cam.position.z) < 62;
  // العازف
  const od = PR.gh.oud, nearH = lampOn(P.h) && dp(P.h, K.oud) < 6.2 && S.has('t2'), al = !S.has('e_val') && (nearH || S.has('val')) ? 1 : 0; PR.oudOn = nearH && !S.has('val'); if (PR.oudOn) { noteT -= dt; const tn = tune(S.get('vr', 0)); if (noteT <= 0) { if (noteI >= tn.length) { noteI = 0; noteT = 2.4; PR.note.material.opacity = 0; } else { const n = tn[noteI++]; noteT = .95; if (me === 'h' || mode === 'solo') A.oudn(n); PR.note.material.map = PR.noteT[n]; PR.note.material.needsUpdate = true; PR.note.position.set(K.oud[0], K.oud[1] + 2.1, K.oud[2]); PR.note.material.opacity = me === 'h' ? 1 : 0; } } PR.note.position.y += dt * .35; PR.note.material.opacity = Math.max(0, PR.note.material.opacity - dt * .85); } else { noteT = .8; noteI = 0; PR.note.material.opacity = 0; }
  od.S.want = al; for (const k in PR.gh) { const a = PR.gh[k]; const w = k === 'oud' ? al : a.S.show ? 1 : 0; a.al += (w - a.al) * Math.min(1, dt * 1.6); a.o.visible = a.al > .01; if (a.o.visible) { a.update(dt, a.S); a.o.traverse(m => { if (m.isMesh && m.material.uniforms.uA) m.material.uniforms.uA.value = a.al; }); } } PR.oudm.uniforms.uA2.value = od.al;
  // الماي
  PR.w0.value = Z.f0; PR.w1.value = Z.f1; PR.basin.position.y = PR.basinY - .75 + .62 * Z.bas; PR.fall.material.uniforms.uF.value += ((Z.f1 > .97 ? 1 : 0) - PR.fall.material.uniforms.uF.value) * Math.min(1, dt * 3); Z.wsp += ((Z.f1 > .97 ? 1.3 : 0) - Z.wsp) * Math.min(1, dt * .9); PR.wheel.r.rotation.z -= Z.wsp * dt;['A', 'B'].forEach((k, i) => { const on = P.h.hold === k || P.l.hold === k; const a = PR.lev[i].a; a.rotation.z += ((on ? .75 : -.6) - a.rotation.z) * Math.min(1, dt * 6); });
  // جمرات
  const E = nEm(); EM.forEach((k, i) => { const e = PR.emb[k], got = S.has('e_' + k), rdy = S.has(k === 'town' ? 'khan' : k); e.visible = rdy && !(S.has('door') && got); if (got) { e.position.lerp(e.bas, Math.min(1, dt * 1.5)); if (e.position.distanceTo(e.bas) > 40 && !cs) e.position.copy(e.bas); } else { e.position.copy(e.home); e.position.y += Math.sin(t * 1.7) * .12; } e.up(t + i); const b = PR.beam[k].material.uniforms.uA3; b.value += ((S.has('met') && !got ? 1 : 0) - b.value) * Math.min(1, dt); PR.beam[k].visible = b.value > .02; PR.sock[i].visible = S.has('door') || false; PR.sock[i].up(t + i); }); { const b = PR.beam.door.material.uniforms.uA3; b.value += ((E === 4 && !S.has('door') ? 1.3 : 0) - b.value) * Math.min(1, dt); PR.beam.door.visible = b.value > .02; }
  PR.br.forEach((s, i) => f(s.material, 'opacity', S.has('cas') ? .95 : Z.br * .8, 5)); const ray = S.has('end') ? 1 : 0; PR.rk = (PR.rk || 0) + (ray - (PR.rk || 0)) * Math.min(1, dt * .8); PR.setRay(PR.rk * (1 - day * .6)); PR.ray.rotation.y += dt * .35;
  SH.forEach((s, i) => { const m = s.m; m.visible = S.has('met') && s.die < 1 && hyp(s.x - cam.position.x, s.z - cam.position.z) < 60; m.position.set(s.x, s.y + .12 + Math.sin(t * 1.4 + i) * .08, s.z); m.u.uDie.value = s.die; m.u.uHit.value = s.lit * (1.1 - s.hp + .15); if (m.visible) m.scale.setScalar(1); });
  // الليل
  const nw = S.has('top') && !(S.has('end') && nightK <= .01) ? 1 : 0, fin = S.has('end'); nightK = clamp(nightK + (nw && !fin ? dt / 3 : -dt / 6), 0, 1); PR.night.visible = nightK > .01; PR.nl.visible = nightK > .3; if (PR.night.visible) { PR.night.position.y = -26 + 26 * Math.min(1, nightK * 1.1); PR.night.u.uDie.value = fin ? 1 - nightK : 0; let on = .12; if (S.has('top') && !fin && !cs) { const r = S.get('nr', 0); flashT += dt; const s = r >= 2 ? '' : patt(r)[OT[me]]; let c = .8, hit = false, idx = -1; for (let i = 0; i < s.length; i++) { const d = s[i] === 'L' ? 1.05 : .28; if (flashT >= c && flashT < c + d) { hit = true; idx = i; } c += d + .5; } if (hit) { on = 1; if (flashI !== idx) { flashI = idx; A.night(s[idx] === 'L'); } } else if (flashT > c + 2.2) { flashT = 0; flashI = -1; } } if (fin) on = 1; PR.nl.scale.setScalar(4 + on * 20); PR.nl.material.opacity = .25 + on * .75; }
  PR.paper.forEach((g, i) => { g.visible = !S.has('L' + i); g.rotation.y = t * .8; g.position.y = g.b + Math.sin(t * 1.5 + i) * .07; });
}
function camera(dt) {
  const p = P[me]; if (cs) { cam.position.copy(view.p); cam.lookAt(view.l); view.k = 0; } else {
    const q = 1 - Math.exp(-16 * dt), gx = view.gx * q, gy = view.gy * q; view.gx -= gx; view.gy -= gy; view.yaw -= gx; view.pitch = clamp(view.pitch + gy, -.5, 1.05);
    view.dragT -= dt; if (view.dragT <= 0 && p.spd > 1 && inp.y > .25) { const a = angd(p.yaw, view.yaw); if (Math.abs(a) < 1.35) view.yaw += Math.sin(a) * .5 * dt; }
    if (P[me].sit >= 0 && view.dragT <= 0) { view.yaw += dt * .04; }
    view.fk += ((p.fly && !p.gr ? .35 + .65 * Math.min(1, p.spd / 7.5) : 0) - view.fk) * Math.min(1, dt * 2.6); view.dip += (0 - view.dip) * Math.min(1, dt * 7); view.roll += (view.fk * p.bank * .16 - view.roll) * Math.min(1, dt * 4); if (p.gr && p.spd > .6) view.bob += dt * p.spd * 2.3; const fv = (cam.aspect > 1.6 ? 56 : 64) + view.fk * 12; if (Math.abs(fv - cam.fov) > .05) { cam.fov = fv; cam.updateProjectionMatrix(); }
    const hy = (p.down ? .7 : 1.55) - view.dip + Math.sin(view.bob) * .018 * Math.min(1, p.spd / 3), tx = p.x, ty = p.y + hy, tz = p.z, cp = Math.cos(view.pitch), dx = -Math.sin(view.yaw) * cp, dy = Math.sin(view.pitch), dz = -Math.cos(view.yaw) * cp, sx = -Math.cos(view.yaw) * .42, sz = Math.sin(view.yaw) * .42; view.sy = view.sy === undefined || Math.abs(view.sy - ty) > 5 ? ty : view.sy + (ty - view.sy) * Math.min(1, dt * 9);
    let d = S.has('top') && !S.has('end') && p.y > 30 ? 6 : view.d + view.fk * 2.6, dd = .5; for (let k = .5; k <= d; k += .22) { if (PH.solid(tx + sx * Math.min(1, k) + dx * k, view.sy + dy * k, tz + sz * Math.min(1, k) + dz * k, .22)) break; dd = k; } view.cd = view.cd === undefined ? dd : dd < view.cd ? view.cd + (dd - view.cd) * Math.min(1, dt * 18) : view.cd + (dd - view.cd) * Math.min(1, dt * 3.5); const c = view.cd; const X = tx + sx * Math.min(1, c) + dx * c, Y = Math.max(view.sy + dy * c, .25), Zz = tz + sz * Math.min(1, c) + dz * c; view.k = Math.min(1, view.k + dt * 1.2); cam.position.set(X, Y, Zz); tmp.set(tx + sx, view.sy + .05, tz + sz); cam.lookAt(tmp.x - dx * 6, tmp.y - dy * 6, tmp.z - dz * 6); if (Math.abs(view.roll) > .002) cam.rotateZ(view.roll); P[me].a.o.visible = c > .75; P[me].cape.m.visible = c > .75; }
  cam.updateMatrixWorld(); U.uCam.value.copy(cam.position);
}
let objTxt = ''; function hud() {
  const p = P[me], q = other(), a = cs || letterOpen ? null : acts(p); cur = a; const b = $('#bact'); b.classList.toggle('on', !!a); if (a) $('#bact span').textContent = p.hold ? 'ماسك' : a.label; const G_ = goal(), o = G_.t; goalUI(G_); if (o !== objTxt) { objTxt = o; const e = $('#obj'); e.classList.remove('on'); setTimeout(() => { e.textContent = o; e.classList.add('on'); }, 260); }
  const D = dist(p, q), on = mode === 'solo' || (net && net.online()); $('#bhand').classList.toggle('on', S.has('met') && D < 2.6 && !p.down && !q.down && !cs); { const j = $('#bjump'), cf = canFly(p), f = cf && (!p.gr || p.fe < NF - .1); j.classList.toggle('fl', f); j.style.setProperty('--e', Math.round(p.fe / NF * 100)); $('#jl').textContent = cf && !p.gr ? 'طير' : 'نط'; } $('#bhand').classList.toggle('held', p.hand || q.hand); $('#pn').textContent = NAME[OT[me]]; $('#pd').textContent = !on ? 'مش موجود' + (me === 'h' ? 'ة' : '') : q.down ? 'قنديلها مطفي'.replace('ها', me === 'h' ? 'ها' : 'ه') : D > 12 ? Math.round(D) + ' م' : 'جنبك'; $('#pdot').className = on ? (q.down ? 'dn' : 'ok') : ''; $('#pt').classList.toggle(me === 'h' ? 'l' : 'h', true);
  $('#bswap').style.display = $('#bfol').style.display = mode === 'solo' ? '' : 'none'; if (mode === 'solo') $('#bfol span').textContent = q.fol ? 'استنى' : 'تعال'; $('#rv').classList.toggle('on', p.down || q.down && D < 2); $('#rvf').style.width = clamp((p.down ? p.rv || 0 : q.rv || 0) / 2 * 100, 0, 100) + '%';
  const sg = $('#sig'); const st = S.has('top') && !S.has('end') && !cs; sg.classList.toggle('on', st); if (st) { const r = S.get('nr', 0), n = r >= 2 ? 3 : 2 + r, e = S.get('_e_' + me, ''), ok = S.get('_ok_' + me, -1) >= r; let h = ''; for (let i = 0; i < n; i++) h += `<i class="${ok ? 'f L' : i < e.length ? 'f ' + e[i] : ''}"></i>`; if (sg._h !== h) { sg._h = h; sg.innerHTML = h; } }
  const wt = mode === 'on' && started && !net.online(); $('#wait').classList.toggle('on', wt && !letterOpen);
}
// ===== تشغيل =====
function swap() { if (mode !== 'solo' || cs) return; const p = P[me]; p.latch = !!p.hold; if (p.flare) { p.flare = false; } me = OT[me]; const q = P[me]; q.latch = false; q.fol = true; if (q.hold) q.hold = 0; view.yaw = q.yaw; view.sy = undefined; view.cd = undefined; A.ui(); hudT = 0; document.body.dataset.me = me; P.h.a.o.visible = P.l.a.o.visible = P.h.cape.m.visible = P.l.cape.m.visible = true; }
function place() { for (const w of ['h', 'l']) { const p = P[w], s = S.get('p_' + w) || sp0(w); p.x = s[0]; p.y = s[1]; p.z = s[2]; p.yaw = w === 'h' ? 2.2 : -2.2; p.vx = p.vy = p.vz = 0; p.gr = true; p.safe = [...s]; p.down = false; p.sit = -1; p.hold = 0; p.hand = false; p.fol = true; } view.yaw = P[me].yaw; view.sy = view.cd = undefined; }
function applyState() { PM = perm(); PR.setGlyphs(PM); for (const k of ['t0', 't1', 't2']) Z.burn[k] = S.has(k) ? 1 : 0; Z.bas = Z.wh = Z.f0 = Z.f1 = 0; day = S.has('end') ? 1 : S.has('top') ? .58 : nEm() * .13; SH.forEach((s, i) => { s.x = s.hx; s.z = s.hz; s.hp = 1; s.die = S.has('s' + i) ? 1 : 0; s.y = PH.ground(s.x, s.z, 40); s.net = null; }); nightK = S.has('top') && !S.has('end') ? 1 : 0; if (S.has('end')) PR.gh.salem.S.show = PR.gh.najma.S.show = true; else PR.gh.salem.S.show = PR.gh.najma.S.show = false; for (const k of EM) if (S.has('e_' + k)) PR.emb[k].position.copy(PR.emb[k].bas); seenG.clear(); Z.st = 0; things.reset(); for (const w of ['h', 'l']) P[w].fly = false; $('#wform').style.display = ''; $('#wish').classList.remove('on'); $('#cred').classList.remove('on'); }
async function begin(m) {
  mode = m; $('#menu').classList.remove('on'); $('#loadb').classList.add('on'); S = new Store(me); S.on = onKV; S.onreset = () => { if (started) { applyState(); place(); introCut(); } }; const loc = ls.g(m === 'solo' ? 'hon_solo' : 'hon_on'); if (loc) try { S.merge(JSON.parse(loc), true); } catch (e) {}
  if (m === 'on') { if (!net) net = new Net(ls.g('mk_room'), me, { p: gotP, kv: x => { S.merge(x); }, ev: x => { if (x === 'full') net.send('kv', S.full()); if (x === 'unhand') P[me].hand = P[OT[me]].hand = false; }, online: (on, was) => { if (on && !was) { net.send('kv', S.full()); if (started) { toast(`${NAME[OT[me]]} ${me === 'h' ? 'وصلت' : 'وصل'}`); A.hand(); } } if (!on) { P[OT[me]].seen = false; P[OT[me]].hold = 0; P[OT[me]].flare = false; } } }); S.out = x => net.send('kv', x); const d = await Promise.race([net.load(), new Promise(r => setTimeout(r, 5000, null))]); if (d) S.merge(d, true); setInterval(() => { if (net.online()) net.send('kv', S.full()); }, 5000); }
  applyState(); place(); started = true; document.body.classList.add('play'); document.body.dataset.me = me; $('#loadb').classList.remove('on'); if (!S.has('i_' + me) && !S.has('met')) introCut(); else banner(T.title, objective()); if (S.has('end') && !S.has('w_' + me)) { $('#wish').classList.add('on'); } diag('hon', `start ${m} ${me} lvl${lvl}`);
}
function resize() { const iw = innerWidth, ih = innerHeight, turn = ih > iw && matchMedia('(pointer:coarse)').matches; document.body.classList.toggle('turn', turn); const w = turn ? ih : iw, h = turn ? iw : ih; document.body.style.setProperty('--iw', iw + 'px'); document.body.style.width = w + 'px'; document.body.style.height = h + 'px'; view.turn = turn; document.documentElement.style.setProperty('--s', clamp(h / 400, .72, 1.25)); if (ren) { ren.setPixelRatio(pxr); ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h > 1.6 ? 56 : 64; cam.updateProjectionMatrix(); if (motes) motes.material.uniforms.uPx.value = h * pxr / 390; } }
const LV = [{ px: 1, g: 650, far: 130, lod: 20 }, { px: 1.4, g: 1500, far: 170, lod: 32 }, { px: 2, g: 2600, far: 200, lod: 46 }];
function setLevel(l) { lvl = clamp(l, 0, 2); const c = LV[lvl]; pxr = Math.min(c.px, devicePixelRatio || 1); W.far = c.far; W.lod = c.lod; if (grass) { scene.remove(grass.m); grass.m.geometry.dispose(); } grass = makeGrass(scene, W, c.g); resize(); document.querySelectorAll('[data-g]').forEach(b => b.classList.toggle('sel', +b.dataset.g === lvl)); }
let last = 0; function frame(t) { requestAnimationFrame(frame); if (!ren || document.hidden) return; const raw = (t - last) / 1000; last = t; const dt = Math.min(.05, raw); if (started) { let r = Math.min(raw, .15); while (r > 0) { const s = Math.min(r, 1 / 30); tick(s); r -= s; } visuals(dt); } else idleCam(dt); ren.render(scene, cam); fpsN++; fpsT += raw; if (fpsT > 3) { const f = fpsN / fpsT; $('#fps').textContent = Math.round(f); if (f < 27 && raw < 1) { if (++slow >= 2) { slow = 0; if (pxr > .62) { pxr *= .84; resize(); } else if (lvl > 0) setLevel(lvl - 1); } } else slow = 0; if (!frame.sent && started && stats.t > 15) { frame.sent = 1; diag('hon-fps', Math.round(f) + ' px' + pxr.toFixed(2) + ' l' + lvl); } fpsN = fpsT = 0; } }
let ic = 0; function idleCam(dt) { U.uTime.value += dt; ic += dt * .02; setDay(.18); U.uWarm.value.fill(.9); const a = Math.sin(ic) * .5; cam.position.set(Math.sin(a) * 34 - 2, 12.5, 82 + Math.cos(a) * 44); cam.lookAt(0, 10, 20); cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); W.updateTrees(cam, dt); grass && grass.up(cam.position, 0, (x, y, z) => PH.solid(x, y + .25, z)); for (const g of W.ghosts) if (g.t !== 'thorn') g.m.visible = false; for (const k in PR.beam) PR.beam[k].visible = false; }
async function boot() {
  const bar = $('#lbar'); lvl = Q.has('q') ? +Q.get('q') : ls.g('hon_g') !== null ? +ls.g('hon_g') : /Android|iPhone|Mobile/i.test(navigator.userAgent) || matchMedia('(pointer:coarse)').matches ? 0 : 2; const tr = ls.g('hon_try'); if (tr !== null) { lvl = 0; } ls.s('hon_try', 1);
  ren = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: lvl > 0, powerPreference: 'high-performance', preserveDrawingBuffer: TEST }); ren.outputColorSpace = THREE.LinearSRGBColorSpace; ren.debug.checkShaderErrors = TEST; $('#c').addEventListener('webglcontextlost', e => { e.preventDefault(); ls.s('hon_g', 0); persist(); $('#err').classList.add('on'); diag('hon-err', 'context lost l' + lvl); });
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(56, 2, .12, 900); const [{ J, buf }] = await Promise.all([loadWorld('./assets/', p => { bar.style.width = p * 80 + '%'; }), loadChars('./assets/').then(() => { bar.style.width = '90%'; })]);
  K = J.mark; J.col.push([K.khan[0], K.khan[1] + 2, K.khan[2], .25, 2.4, 1.7, 0, 0, 'g:khan'], [0, 19.5, -95.5, 1.8, 2.8, .3, 0, 0, 'g:door']); W = buildWorld(scene, J, buf); W.disc = K.hubdisc; PH = new Phys(W); PR = buildProps(scene, W); thread = new Thread(scene); guide = new Guide(scene, PH, W); things = new Things(scene, K.dyn, PH, W); things.onbreak = o => { dust.shards(o.x, o.y, o.z, 16); A.crash(); vib(25); }; dust = new Dust(scene); motes = makeMotes(scene, 150);
  // نقاط على قواعد حجار الباب
  for (const w of ['h', 'l']) { const p = P[w] = newP(w); p.a = new Actor(scene, w); p.cape = new Cape(scene, w); p.lan = makeLantern(scene, w); p.bl = blobShadow(scene); }
  LETTERS.forEach(L => { const y = PH.ground(L.p[0], L.p[1], 60); const yy = PH.ground(L.p[0], L.p[1], W.groundY(L.p[0], L.p[1]) + .3); L.pos = V(L.p[0], yy, L.p[1]); PR.addPaper(L.p[0], yy, L.p[1]); }); SH = POST.map(([x, z], i) => ({ x, z, hx: x, hz: z, y: W.groundY(x, z), hp: 1, lit: 0, die: 0, wh: 0, m: makeShade(scene, i * 3.1) }));
  S = new Store(me); PM = perm(); setLevel(lvl); bar.style.width = '100%'; ren.compile(scene, cam); place(); ls.s('hon_try', null); $('#load').classList.remove('on'); menu(); if (!TEST) requestAnimationFrame(t => { last = t; frame(t); });
  window.__hon = { P, S: () => S, K, W, PH, PR, Z, SH, inp, view, tick, visuals, begin, swap, cam, ren, scene, setMe: w => { me = w; }, get me() { return me; }, get cs() { return cs; }, endScene, acts, act: on => actPress(on), lamp: on => lampPress(P[me], on), hand: () => handPress(), closeLetter, goal, get guide() { return guide; }, tut, things, tune, patt, get PM() { return PM; }, objective, get net() { return net; }, get mode() { return mode; }, shot: (n = 45) => { for (let i = 0; i < n; i++) visuals(1 / 30); ren.render(scene, cam); return $('#c').toDataURL('image/jpeg', .88); }, info: () => [ren.info.render.calls, ren.info.render.triangles], ready: 1, wish: t => sendWish(t), day: d => { day = d; } };
}
function menu() { const room = ls.g('mk_room'), w = ls.g('mk_me'); if (/^[hl]$/.test(w || '')) me = w; $('#menu').classList.add('on'); $('#bon').disabled = !room || !w; $('#nokey').style.display = room && w ? 'none' : ''; $('#hello').textContent = room && w ? `أهلين ${NAME[me]}` : ''; const has = ls.g('hon_on') || ls.g('hon_solo'); $('#breset').style.display = has ? '' : 'none'; }
// ===== لمس =====
function actPress(on) { inp.act = on; const p = P[me]; if (on) { if (letterOpen) return closeLetter(); const a = acts(p); if (a && !cs) { a.fn(); if (!a.hold) inp.act = false; hudT = 0; } } else if (p) p.hold = p.latch ? p.hold : 0; }
function handPress() { const p = P[me], q = other(); if (p.hand || q.hand) { p.hand = false; if (mode === 'solo') q.hand = false; else net.send('ev', 'unhand'); } else if (dist(p, q) < 2.8) { p.hand = true; A.hand(); vib(30); } }
function sendWish(t) { t = String(t || '').trim().slice(0, 140); if (!t) return; S.set('w_' + me, t); persist(); wishUI(); }
function controls() {
  const pt = e => view.turn ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY], J = $('#joy'), N = $('#knob'); let ji = null, jc = null, di = null, dl = null; const R = 60;
  const z = $('#zone'); z.addEventListener('pointerdown', e => { A.unlock(); const [x, y] = pt(e), w = document.body.clientWidth; if (x < w * .45 && ji === null) { ji = e.pointerId; jc = [x, y]; J.style.left = x - 65 + 'px'; J.style.top = y - 65 + 'px'; J.style.bottom = 'auto'; J.classList.add('on'); } else if (di === null) { di = e.pointerId; dl = [x, y]; } try { z.setPointerCapture(e.pointerId); } catch (_) {} });
  z.addEventListener('pointermove', e => { const [x, y] = pt(e); if (e.pointerId === ji) { let dx = x - jc[0], dy = y - jc[1], d = hyp(dx, dy); if (d > R * 1.5) { jc[0] += dx * (1 - R * 1.5 / d); jc[1] += dy * (1 - R * 1.5 / d); J.style.left = jc[0] - 65 + 'px'; J.style.top = jc[1] - 65 + 'px'; dx = x - jc[0]; dy = y - jc[1]; d = hyp(dx, dy); } const v = Math.min(1, d / R), k = v < .12 ? 0 : Math.pow((v - .12) / .88, 1.25); if (d > 0) { inp.x = dx / d * k; inp.y = -dy / d * k; N.style.transform = `translate(${dx / d * v * R}px,${dy / d * v * R}px)`; } } else if (e.pointerId === di) { view.gx += (x - dl[0]) * .0040 * view.sens; view.gy += (y - dl[1]) * .0028 * view.sens; tut.look += Math.abs(x - dl[0]); dl = [x, y]; view.dragT = 2.2; } });
  const up = e => { if (e.pointerId === ji) { ji = null; inp.x = inp.y = 0; N.style.transform = ''; J.classList.remove('on'); } if (e.pointerId === di) di = null; }; z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
  const hold = (s, a, b) => { const e = $(s); let on = false; e.addEventListener('pointerdown', v => { v.preventDefault(); A.unlock(); on = true; e.classList.add('dn'); try { e.setPointerCapture(v.pointerId); } catch (_) {} a(); }); const u = () => { if (!on) return; on = false; e.classList.remove('dn'); b && b(); }; e.addEventListener('pointerup', u); e.addEventListener('pointercancel', u); e.addEventListener('contextmenu', v => v.preventDefault()); };
  hold('#bjump', () => { inp.jump = 1; inp.jh = true; }, () => { inp.jh = false; }); hold('#blamp', () => lampPress(P[me], true), () => lampPress(P[me], false)); hold('#bact', () => actPress(true), () => actPress(false)); hold('#bhand', handPress); hold('#bswap', swap); hold('#bfol', () => { const q = other(); q.fol = !q.fol; hudT = 0; A.ui(); });
  const ky = {}; const kb = () => { inp.x = (ky.KeyD || ky.ArrowRight ? 1 : 0) - (ky.KeyA || ky.ArrowLeft ? 1 : 0); inp.y = (ky.KeyW || ky.ArrowUp ? 1 : 0) - (ky.KeyS || ky.ArrowDown ? 1 : 0); }; addEventListener('keydown', e => { if (!started || e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName)) return; ky[e.code] = 1; kb(); if (e.code === 'Space') { inp.jump = 1; inp.jh = true; e.preventDefault(); } if (e.code === 'KeyE') actPress(true); if (e.code === 'KeyF') lampPress(P[me], true); if (e.code === 'KeyH') handPress(); if (e.code === 'Tab') { swap(); e.preventDefault(); } }); addEventListener('keyup', e => { ky[e.code] = 0; if (e.code === 'Space') inp.jh = false; if (!started) return; if (/Arrow|Key[WASD]/.test(e.code)) kb(); if (e.code === 'KeyE') actPress(false); if (e.code === 'KeyF') lampPress(P[me], false); });
  addEventListener('blur', () => { inp.x = inp.y = 0; inp.jh = false; for (const k in ky) ky[k] = 0; if (started) { lampPress(P[me], false); actPress(false); } }); addEventListener('resize', resize); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (started) { persist(); if (net) net.save(() => S); } A.ctx && A.ctx.suspend(); } else A.ctx && A.ctx.resume(); });
  const click = (s, f) => $(s).addEventListener('click', () => { A.unlock(); A.ui(); f(); }); const fs = () => { try { if (!TEST && /Mobile|Android/i.test(navigator.userAgent)) { document.documentElement.requestFullscreen().then(() => screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } } catch (e) {} };
  click('#bon', () => { fs(); begin('on'); }); click('#bsolo', () => { fs(); begin('solo'); }); click('#lclose', closeLetter); click('#bmenu', () => { $('#pause').classList.add('on'); renderList(); }); click('#bres', () => $('#pause').classList.remove('on')); click('#skip', () => { if (cs && !S.has('end')) endScene(); }); click('#credx', () => $('#cred').classList.remove('on')); click('#wsend', () => sendWish($('#wi').value)); click('#bmute', () => { const m = A.S.on; A.mute(m); $('#bmute').textContent = m ? 'شغّل الصوت' : 'سكّر الصوت'; }); click('#bout', () => { persist(); location.reload(); }); let rs = 0; click('#bnew', () => { if (!rs) { rs = 1; $('#bnew').textContent = 'متأكد؟ بتنمسح كل اللعبة'; setTimeout(() => { rs = 0; $('#bnew').textContent = 'من الأول'; }, 4000); return; } $('#pause').classList.remove('on'); S.reset(); persist(); });
  const sens = v => { view.sens = +v; ls.s('hon_cam', v); document.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('sel', b.dataset.cam === String(v))); }; sens(ls.g('hon_cam') || '1'); document.querySelectorAll('[data-cam]').forEach(b => b.addEventListener('click', () => sens(b.dataset.cam)));
  document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { ls.s('hon_g', b.dataset.g); setLevel(+b.dataset.g); }));
}
function renderList() { const e = $('#lets'); e.innerHTML = ''; LETTERS.forEach((L, i) => { const b = document.createElement('button'); b.textContent = S.has('L' + i) ? L.from : '…'; b.disabled = !S.has('L' + i); b.onclick = () => { $('#pause').classList.remove('on'); showLetter(i, S.has('end')); }; e.append(b); }); }
controls(); resize(); boot().catch(e => { console.error(e); diag('hon-err', e.message); $('#lmsg').textContent = 'ما قدرنا نفتح اللعبة: ' + e.message; });
