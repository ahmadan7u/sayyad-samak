// سوا ضد الروبوتات: حمود ولولو فريق واحد.
// تلفون حمود (أو تلفونك إذا بتلعب مع شريك كمبيوتر) بيدير الروبوتات والطابات، وكل تلفون بيقرر إذا صاحبه انصاب.
import * as THREE from 'three';
import { TYPES, makeRobot, freeRobot } from './robot.js';
import { makeBall } from './arena.js';
import { blob } from './gfx.js';
import { mirrorOf } from './actor.js';

const G = 9.8, BR = 0.13, STEP = 1 / 120, MAXB = 5, REVIVE = 2.5;
export const WAVES = ['aa', 'aaf', 'abf', 'ffab', 'bbfa', 'fffbb', 'zaaf'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function makeCoop(c) {
  const { P, scene, match, hud, Sfx, NAME, OTHER } = c;
  const C = { robots: [], balls: [], wave: 0, gap: 0, score: { h: 0, l: 0 }, rev: { h: 0, l: 0 }, nid: 1, over: false };
  const host = () => c.solo() || c.me() === 'h';
  const mine = id => id === c.me() || c.solo();
  const ally = { t: 0, tx: -7, tz: 0, hold: 0, dodge: 0 };

  // ---------- balls ----------
  function addBall(id, x, y, z) {
    const m = makeBall(); m.material.emissive.set(0); scene.add(m); blob(scene, m, 0.2); mirrorOf(m);
    const b = { id, m, p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(), st: 'loose', by: null, team: null, live: false, pass: false, hot: false, age: 0, acc: 0, touch: 0 };
    C.balls.push(b); return b;
  }
  const ballOf = id => C.balls.find(b => b.id === id);
  function dropBall(b) { scene.remove(b.m); b.m.geometry.dispose(); b.m.material.dispose(); C.balls = C.balls.filter(x => x !== b); }
  function hold(b, who) { if (b.by && b.by !== who && P[b.by] && P[b.by].cb === b) release(P[b.by]); b.st = 'held'; b.by = who; b.live = false; b.team = null; b.pass = false; b.touch = 0.8; const p = P[who]; p.hasBall = true; p.holdT = 0; p.cb = b; c.refresh(); }
  function release(p) { const b = p.cb; p.cb = null; p.hasBall = false; p.charging = false; p.power = 0; return b; }
  function loose(b, v) { b.st = 'loose'; b.live = false; b.pass = false; b.hot = false; b.by = null; b.team = null; b.age = 0; b.touch = 0.8; if (v) b.v.copy(v); }
  function fly(b, d, ahead) {
    b.st = 'fly'; b.live = true; b.p.fromArray(d.p0); b.v.fromArray(d.v0); b.by = d.by; b.team = d.team; b.pass = !!d.pass; b.dmg = d.dmg || 1; b.hot = !!d.hot; b.age = 0; b.acc = 0; b.touch = 0.8;
    for (let t = Math.min(ahead || 0, 0.15); t > 0; t -= STEP) phys(b, STEP);
  }
  const plan = (p0, x, y, z, vh) => c.solve(p0, x, y, z, vh).toArray();
  function phys(b, h) {
    b.v.y -= G * h; b.p.addScaledVector(b.v, h);
    if (b.p.y < BR) { b.p.y = BR; if (b.v.y < -1.5) Sfx.bounce(Math.min(0.7, -b.v.y / 12)); b.v.y = b.v.y < -1 ? -b.v.y * 0.66 : 0; b.v.x *= 0.86; b.v.z *= 0.86; if (b.live) dead(b); }
    if (Math.abs(b.p.x) > 20.2) { b.p.x = Math.sign(b.p.x) * 20.2; b.v.x *= -0.5; if (b.live) dead(b); }
    if (Math.abs(b.p.z) > 10.4) { b.p.z = Math.sign(b.p.z) * 10.4; b.v.z *= -0.5; if (b.live) dead(b); }
  }
  function dead(b) { b.live = false; b.st = 'loose'; b.pass = false; b.hot = false; b.team = null; b.by = null; b.age = 0; }

  // ---------- targeting ----------
  C.target = p => {                          // أقرب روبوت لخط اللاعب
    const live = C.robots.filter(r => r.hp > 0 && r.y < 0.5); if (!live.length) return { x: 8, z: p.z, none: true };
    if (p.lock && p.lock.hp > 0 && (p.charging || p.rel > 0)) return p.lock;
    return (p.lock = live.reduce((a, r) => Math.abs(r.z - p.z) + Math.abs(r.x - p.x) * 0.3 < Math.abs(a.z - p.z) + Math.abs(a.x - p.x) * 0.3 ? r : a));
  };
  C.throwBall = (p, pass) => {
    const b = p.cb; if (!b) return;
    const p0 = c.handOf(p).clone(), o = P[OTHER(p.id)]; let v0, dmg = 1;
    if (pass) { p.charging = false; const d = Math.hypot(o.x - p0.x, o.z - p0.z); v0 = plan(p0, o.x + o.vx * 0.3, 1.25, o.z + o.vz * 0.3, clamp(d * 1.5, 5, 11)); }
    else { v0 = plan(p0, C.target(p).x, p.aimY, p.aimZ, 12 + 12 * p.power); dmg = b.hot ? 3 : p.power > 0.85 ? 2 : 1; }
    const d = { k: 'pt', id: b.id, by: p.id, team: 'P', p0: p0.toArray(), v0, pass: pass ? 1 : 0, dmg, hot: !pass && b.hot ? 1 : 0 };
    release(p); fly(b, d); c.sendEv('c', d); if (pass) c.act(p, 'throwNow'); Sfx.whoosh(pass ? 0.4 : 0.9); c.refresh();
  };

  // ---------- events (بيوصلوا بالترتيب) ----------
  function emit(d) { c.sendEv('c', d); apply(d, true); }
  C.onEvent = d => { if (match.on) apply(d, false); };
  function apply(d, local) {
    const b = d.id ? ballOf(d.id) : null, p = d.who ? P[d.who] : null, lat = local ? 0 : c.lat();
    switch (d.k) {
      case 'pt': { const q = P[d.by]; if (q.cb) release(q); const bb = b || addBall(d.id, 0, 1, 0); if (bb.st === 'held' && bb.by && bb.by !== d.by) release(P[bb.by]); fly(bb, d, lat); if (!q.act.shot || q.act.shot.name !== 'throw') c.act(q, 'throwNow'); Sfx.whoosh(0.7); break; }
      case 'rt': { const bb = b || addBall(d.id, 0, 1, 0); fly(bb, d, lat); const r = C.robots.find(x => x.id === d.r); if (r) { r.chg = 0; r.kick = 0.35; } Sfx.whoosh(0.7); break; }
      case 'pick': if (b) { if (p.cb && p.cb !== b) { const old = release(p); loose(old); } const by = d.pass; hold(b, d.who); b.hot = !!by; Sfx.pick(); if (by) { hud.toast(d.who === c.me() ? 'تمريرة حلوة! ضربتك الجاي ×3 🔥' : 'تمريرة وصلت! 🔥', 'gold'); p.both = 0.6; c.act(p, 'catch'); } } break;
      case 'ph': {                            // لاعب انصاب
        match.hearts[d.who] = d.h; if (b) loose(b, new THREE.Vector3(2, 2.2, (Math.random() - 0.5) * 2));
        c.react(p, new THREE.Vector3(-1, 0, 0)); p.hitT = 0.5; c.burst(p, 1.2); Sfx.hit(); if (p.cb) { const o = release(p); loose(o, new THREE.Vector3(1, 2, 0)); }
        if (d.who === c.me()) c.hurt(); if (d.h <= 0) { p.down = true; c.act(p, 'fall'); hud.toast(d.who === c.me() ? 'وقعت! خلّي شريكك يوقف جنبك' : `ساعد ${NAME[d.who]}! وقّف جنب${d.who === 'h' ? 'ه' : 'ها'} 🆘`, 'bad'); }
        else if (d.who === c.me()) hud.toast('انصبت! 💥', 'bad');
        break; }
      case 'pc': {                            // لاعب مسك طابة روبوت
        p.both = 0.6; Sfx.catch(); c.burst(p, 1.2, 0x7dffb0); hud.toast(d.who === c.me() ? 'مسكتها! 🧤 والروبوت تأذّى' : `${NAME[d.who]} ${d.who === 'h' ? 'مسكها' : 'مسكتها'}! 🧤`, 'good');
        const from = b && b.by; if (b) { if (p.cb) loose(b); else hold(b, d.who); }
        if (host() && from) { const r = C.robots.find(x => 'r' + x.id === from); if (r && r.hp > 0) emit({ k: 'rh', r: r.id, hp: Math.max(0, r.hp - 1), who: d.who }); }
        break; }
      case 'pb': if (b) loose(b, new THREE.Vector3(...d.v)); Sfx.bounce(0.8); if (d.who === c.me()) hud.toast('فلتت من إيدك، بس ما صابتك', 'gold'); break;
      case 'rh': {                            // روبوت انصاب
        const r = C.robots.find(x => x.id === d.r); if (b) loose(b, new THREE.Vector3(-6, 3, (Math.random() - 0.5) * 3));
        if (!r) break; r.hp = d.hp; r.flash = 0.25; r.chg = 0; c.burst({ x: r.x, y: 0, z: r.z }, 1.3 * TYPES[r.type].s, TYPES[r.type].col); Sfx.hit(); c.cheer(d.hp <= 0 ? 1 : 0.5);
        if (d.hp <= 0) { C.score[d.who]++; r.die = 0.9; if (d.who === c.me()) hud.toast('كسرته! 🤖💥', 'good'); }
        c.shake(d.hp <= 0 ? 0.25 : 0.1); break; }
      case 'wave': {
        C.wave = d.n; C.gap = 0; C.robots.forEach(kill); C.robots = []; for (const r of d.rs) spawn(r);
        if (d.n > 1) for (const k of ['h', 'l']) { match.hearts[k] = Math.min(3, match.hearts[k] + 1); up(P[k]); }
        hud.toast(d.n === WAVES.length ? 'الزعيم وصل! 👹' : `الموجة ${d.n}`, 'gold'); Sfx.whistle(); break; }
      case 'rev': match.hearts[d.who] = 1; up(p); Sfx.catch(); hud.toast(`${NAME[d.who]} ${d.who === 'h' ? 'رجع' : 'رجعت'}! 💪`, 'good'); break;
      case 'over': finish(d.win); break;
    }
    c.refresh();
  }
  function up(p) { if (p.down) p.act.stop(); p.down = false; C.rev[p.id] = 0; }
  function spawn([id, type, x, z]) { const m = makeRobot(type); scene.add(m.g); blob(scene, m.g, 0.62 * TYPES[type].s); C.robots.push({ id, type, m, x, z, tx: x, tz: z, y: 9 + Math.random() * 3, hp: TYPES[type].hp, chg: 0, cd: 2 + Math.random() * 2, mv: 0, vx: 0, vz: 0, flash: 0, die: 0, kick: 0, ph: Math.random() * 6 }); }
  function kill(r) { scene.remove(r.m.g); freeRobot(r.m); }
  function nextWave() {
    const n = C.wave + 1, s = WAVES[n - 1];
    emit({ k: 'wave', n, rs: [...s].map((t, i) => [C.nid++, t, t === 'z' ? 9 : 5 + (i % 2) * 3.4, t === 'z' ? 0 : clamp((i - (s.length - 1) / 2) * 3, -6, 6)]) });
  }
  function finish(win) { C.over = true; c.end(win, C); }

  // ---------- start / stop ----------
  C.start = () => {
    C.stop(); C.wave = 0; C.gap = 0; C.over = false; C.nid = 1; C.score = { h: 0, l: 0 };
    ['h', 'l'].forEach((k, i) => { const p = P[k]; Object.assign(p, { x: -6.5, z: i ? -2 : 2, aimZ: 0, holdT: 0, hasBall: false, cb: null, lock: null }); up(p); });
    addBall(1001, -3, BR, 2); addBall(1002, -3, BR, -2);
    C.bid = 2000; Object.assign(ally, { t: 0, hold: 0, dodge: 0, seen: 0 });
  };
  C.stop = () => { C.robots.forEach(kill); C.robots = []; [...C.balls].forEach(dropBall); for (const k of ['h', 'l']) if (P[k]) { P[k].cb = null; P[k].down = false; P[k].lock = null; } };

  // ---------- network snapshot ----------
  C.snap = () => host() ? { w: C.wave, r: C.robots.filter(r => r.hp > 0).map(r => [r.id, +r.x.toFixed(2), +r.z.toFixed(2), r.hp, +r.chg.toFixed(2), r.tgt || '']), b: C.balls.filter(b => b.st !== 'fly').map(b => [b.id, b.st === 'held' ? b.by : '', ...b.p.toArray().map(v => +v.toFixed(2))]) } : { x: 1 };
  C.onSnap = s => {
    if (!s || !s.r || s.w !== C.wave) return;
    for (const [id, x, z, hp, chg, tgt] of s.r) { const r = C.robots.find(q => q.id === id); if (r) { r.tx = x; r.tz = z; r.chg = r.hp > 0 ? chg : 0; r.tgt = tgt; if (hp < r.hp) r.hp = hp; } }
    const ids = new Set(s.b.map(b => b[0]));
    for (const [id, by, x, y, z] of s.b) { let b = ballOf(id); if (!b) b = addBall(id, x, y, z); if (b.touch > 0 || b.live) continue; if (!by && b.st === 'loose') b.net = new THREE.Vector3(x, y, z); }
    for (const b of [...C.balls]) if (b.st === 'loose' && b.touch <= 0 && !ids.has(b.id) && b.age > 1.5) dropBall(b);
  };

  // ---------- per-frame ----------
  function robotAI(r, dt) {
    const T = TYPES[r.type]; if (match.pause || r.y > 0.05 || r.hp <= 0) return;
    r.mv -= dt; if (r.mv <= 0) { r.mv = 1 + Math.random() * 1.8; r.gx = 3 + Math.random() * 8; r.gz = (Math.random() - 0.5) * 13; }
    let dx = r.gx - r.x, dz = r.gz - r.z; const d = Math.hypot(dx, dz) || 1, sp = d > 0.25 && !r.chg ? T.sp : 0;
    for (const o of C.robots) if (o !== r && o.hp > 0) { const q = Math.hypot(r.x - o.x, r.z - o.z), need = 0.8 * (T.s + TYPES[o.type].s) / 1.4; if (q < need && q > 0.01) { r.x += (r.x - o.x) / q * dt * 2; r.z += (r.z - o.z) / q * dt * 2; } }
    r.x = clamp(r.x + dx / d * sp * dt, 1.6, 12.5); r.z = clamp(r.z + dz / d * sp * dt, -6.8, 6.8);
    if (r.chg) {
      r.chg += dt; if (r.chg < 1) return;
      const p = P[r.tgt]; r.chg = 0; r.cd = T.cd * (0.75 + Math.random() * 0.6); if (!p || p.down) return;
      const shots = r.type === 'z' && r.hp <= 10 ? [-1.7, 0, 1.7] : [0];
      for (const off of shots) {
        const p0 = new THREE.Vector3(r.x - 0.5 * T.s, 1.6 * T.s, r.z), vh = T.v + 2 + C.wave * 0.5, t = Math.hypot(p.x - p0.x, p.z - p0.z) / vh;
        const v0 = plan(p0, p.x, 0.75 + Math.random() * 0.5, p.z + p.vz * t * Math.random() * 0.7 + (Math.random() - 0.5) * 0.7 + off, vh);
        emit({ k: 'rt', id: ++C.bid, r: r.id, by: 'r' + r.id, team: 'R', p0: p0.toArray(), v0 });
      }
      return;
    }
    r.cd -= dt;
    if (r.cd <= 0 && C.robots.filter(o => o.chg).length < (C.wave > 5 ? 3 : C.wave > 1 ? 2 : 1)) { const t = ['h', 'l'].filter(k => !P[k].down); if (t.length) { r.tgt = t[Math.random() * t.length | 0]; r.chg = 0.01; } }
  }
  function drawRobot(r, dt, t) {
    const m = r.m, T = TYPES[r.type];
    if (r.y > 0) { r.y = Math.max(0, r.y - 13 * dt); if (!r.y) { Sfx.bounce(1); c.shake(0.12 * T.s); } }
    if (!host()) { const k = 1 - Math.exp(-10 * dt), ox = r.x, oz = r.z; r.x += (r.tx - r.x) * k; r.z += (r.tz - r.z) * k; r.vx = (r.x - ox) / dt; r.vz = (r.z - oz) / dt; }
    let fx = -1, fz = 0; const p = r.tgt && P[r.tgt]; if (p) { fx = p.x - r.x; fz = p.z - r.z; }
    const a = Math.atan2(fx, fz); let da = a - (r.face ?? a); da = Math.atan2(Math.sin(da), Math.cos(da)); r.face = (r.face ?? a) + da * (1 - Math.exp(-7 * dt));
    m.g.position.set(r.x, r.y + Math.abs(Math.sin(t * 4 + r.ph)) * 0.05, r.z); m.g.rotation.y = r.face;
    const ch = r.chg ? Math.min(1, r.chg / 0.6) : 0; r.kick = Math.max(0, r.kick - dt);
    m.arms[1].rotation.x = r.kick ? -1.5 : -2.7 * ch + Math.sin(t * 3 + r.ph) * 0.12; m.arms[0].rotation.x = -Math.sin(t * 3 + r.ph) * 0.12 - 0.5 * ch;
    m.body.rotation.x = r.kick ? 0.25 : -0.12 * ch; m.head.rotation.y = Math.sin(t * 1.3 + r.ph) * 0.2 * (1 - ch);
    m.eye.color.set(r.chg ? 0xff3b3b : r.type === 'z' ? 0xffd23b : 0x9ff4ff);
    r.flash = Math.max(0, r.flash - dt); m.shell.emissive.set(r.flash > 0 ? 0xffffff : 0); m.shell.emissiveIntensity = 0.7;
    m.fill.scale.x = Math.max(0.001, r.hp / T.hp); m.fill.position.x = -0.44 * (1 - r.hp / T.hp); m.bar.rotation.y = c.camYaw() - r.face;
    if (r.hp <= 0) { r.die -= dt; m.g.rotation.z = (0.9 - r.die) * 1.7; m.g.scale.setScalar(T.s * Math.max(0.01, r.die / 0.9)); }
  }
  function hitPlayers(b) {
    for (const k of ['h', 'l']) {
      const p = P[k]; if (!mine(k) || p.down || p.hitT > 0) continue;
      const j = c.judgeCatch(p, b.p, b.v, false);
      if (j === 'catch') emit({ k: 'pc', id: b.id, who: k });
      else if (j === 'pop') emit({ k: 'pb', id: b.id, who: k, v: c.popVel(p).toArray() });
      else if (p.act.touch(b.p, BR, p.duck > 0 || p.roll > 0)) emit({ k: 'ph', id: b.id, who: k, h: Math.max(0, match.hearts[k] - 1) });
      else continue;
      return;
    }
  }
  function hitRobots(b) {
    for (const r of C.robots) {
      if (r.hp <= 0 || r.y > 0.3) continue; const s = TYPES[r.type].s, y = clamp(b.p.y, 0.3 * s, 1.75 * s), q = 0.42 * s + BR;
      if ((r.x - b.p.x) ** 2 + (y - b.p.y) ** 2 + (r.z - b.p.z) ** 2 > q * q) continue;
      emit({ k: 'rh', id: b.id, r: r.id, hp: Math.max(0, r.hp - b.dmg), who: b.by }); return;
    }
  }
  function catchPass(b) { const p = P[OTHER(b.by)]; if (b.age > 0.12 && !p.down && !p.cb && Math.hypot(p.x - b.p.x, p.z - b.p.z) < 1.1 && b.p.y < 2.6 + p.y) emit({ k: 'pick', id: b.id, who: p.id, pass: 1 }); }
  // أقرب طابة جاي على اللاعب
  C.threat = p => C.balls.filter(b => b.live && b.team === 'R' && b.v.x < 0 && b.p.x > p.x - 0.5).sort((a, b) => a.p.x - b.p.x)[0] || null;
  C.update = (dt, t) => {
    const H = host();
    for (const b of [...C.balls]) {
      b.age += dt; b.touch -= dt;
      if (b.st === 'held') { const p = P[b.by]; p.act.hold(b.p, clamp(p.both * 4, 0, 1)); }
      else {
        b.acc += dt;
        while (b.acc >= STEP) {
          b.acc -= STEP; phys(b, STEP);
          if (b.live) { if (b.team === 'R') hitPlayers(b); else if (H) { if (b.pass) catchPass(b); else hitRobots(b); } }
          if (b.st === 'held') break;
        }
        if (b.st === 'loose') {
          if (!H && b.net && b.touch <= 0) { b.p.lerp(b.net, 1 - Math.exp(-9 * dt)); b.v.set(0, 0, 0); }
          else if (b.age > 0.7) {               // الطابة بترجع لنصّكم
            const gx = clamp(b.p.x, -10, -2), gz = clamp(b.p.z, -6, 6), k = 1 - Math.exp(-3 * dt);
            b.v.x += (clamp((gx - b.p.x) * 2, -10, 10) - b.v.x) * k; b.v.z += (clamp((gz - b.p.z) * 2, -8, 8) - b.v.z) * k;
          }
          if (H && b.age > 0.4 && !match.pause) for (const k of ['h', 'l']) { const p = P[k]; if (!p.cb && !p.down && p.hitT <= 0 && b.p.y < 1.6 && Math.hypot(p.x - b.p.x, p.z - b.p.z) < 0.95) { emit({ k: 'pick', id: b.id, who: k }); break; } }
        }
      }
      b.m.position.copy(b.p); if (b.st !== 'held') { b.m.rotation.x += b.v.z * dt * 3; b.m.rotation.z -= b.v.x * dt * 3; }
      b.m.material.emissive.set(b.team === 'R' ? 0xc01030 : b.hot ? 0xff5a00 : b.pass ? 0x30c060 : 0);
    }
    for (const r of C.robots) { if (H) robotAI(r, dt); drawRobot(r, dt, t); }
    C.robots = C.robots.filter(r => { if (r.hp <= 0 && r.die <= 0) { kill(r); return false; } return true; });
    // إنقاذ الشريك
    for (const k of ['h', 'l']) { const p = P[k], o = P[OTHER(k)]; if (p.down && !o.down && Math.hypot(p.x - o.x, p.z - o.z) < 1.5) C.rev[k] = Math.min(REVIVE, C.rev[k] + dt); else C.rev[k] = Math.max(0, C.rev[k] - dt * 2); }
    if (!H || C.over || match.pause) return;
    for (const k of ['h', 'l']) if (P[k].down && C.rev[k] >= REVIVE) emit({ k: 'rev', who: k });
    if (P.h.down && P.l.down) { emit({ k: 'over', win: 0 }); return; }
    const L = C.balls.filter(b => b.st === 'loose'); if (C.balls.length > MAXB && L.length > 2) dropBall(L.reduce((a, b) => b.age > a.age ? b : a));
    if (!C.robots.length) { C.gap += dt; if (C.gap > (C.wave ? 2.2 : 0.3)) { if (C.wave >= WAVES.length) emit({ k: 'over', win: 1 }); else nextWave(); } }
  };
  C.reviving = () => ['h', 'l'].map(k => P[k].down ? C.rev[k] / REVIVE : 0);

  // ---------- شريك الكمبيوتر ----------
  C.allyThink = (p, inp, dt) => {
    Object.assign(inp, { world: true, wx: 0, wz: 0, throwDown: false }); const o = P[OTHER(p.id)];
    ally.t -= dt; if (ally.t <= 0) { ally.t = 1 + Math.random(); ally.tx = -4 - Math.random() * 6; ally.tz = clamp((o.z > 0 ? -1 : 1) * (1 + Math.random() * 5), -6.5, 6.5); }
    let gx = ally.tx, gz = ally.tz;
    if (o.down) { gx = o.x + 0.7; gz = o.z; }
    else if (!p.cb) { const L = C.balls.filter(b => b.st === 'loose' && b.p.x < -0.5 && Math.hypot(b.p.x - p.x, b.p.z - p.z) < Math.hypot(b.p.x - o.x, b.p.z - o.z) + (o.cb ? 20 : 0)); if (L.length) { const b = L.reduce((a, q) => Math.hypot(q.p.x - p.x, q.p.z - p.z) < Math.hypot(a.p.x - p.x, a.p.z - p.z) ? q : a); gx = b.p.x; gz = b.p.z; } }
    const dx = gx - p.x, dz = gz - p.z, d = Math.hypot(dx, dz); if (d > 0.25) { inp.wx = dx / d * 0.85; inp.wz = dz / d * 0.85; }
    if (p.cb && C.robots.some(r => r.hp > 0 && r.y < 0.1)) { ally.hold += dt; inp.throwDown = ally.hold > 1.5 && ally.hold < 2; if (p.charging && ally.hold >= 1.95 && !ally.err) { ally.err = 1; const r = C.target(p); p.aimZ = (r.z || 0) + (Math.random() - 0.5) * 1.6; } if (ally.hold > 2.2) { ally.hold = 0; ally.err = 0; } } else ally.hold = 0;
    for (const b of C.balls) if (b.live && b.team === 'R' && b.v.x < 0 && b.id !== ally.seen) { const t = (p.x - b.p.x) / b.v.x; if (t > 0 && t < 0.32 && Math.abs(b.p.z + b.v.z * t - p.z) < 0.8) { ally.seen = b.id; const r = Math.random(); if (r < 0.55) { inp.roll = true; inp.wz = b.p.z + b.v.z * t > p.z ? -1 : 1; } else if (r < 0.7) inp.catch = true; } }
  };
  return C;
}
