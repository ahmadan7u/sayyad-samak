// صياد السمك 3D: حمود ضد لولو
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { makeArena, makeBall, setupRenderer } from './arena.js';
import { Actor } from './actor.js';
import { U, makePasses, glow } from './look.js';
import { Sfx } from './sfx.js';
import { Net } from './net.js';
import { makeCoop, WAVES } from './coop.js';
import { TYPES } from './robot.js';
import { makeSoft } from './soft.js';
import { GFX, pickLevel, saveLevel, arm, guardTick, disarm, liteModel, blob, blobTick } from './gfx.js';

const $ = s => document.querySelector(s);
const NAME = { h: 'حمود', l: 'لولو' };
const OTHER = p => (p === 'h' ? 'l' : 'h');
const SIDE = { h: -1, l: 1 };              // نص الملعب: حمود سالب x، لولو موجب
// كل القياسات بالمتر، والجاذبية حقيقية. الملعب 28×15 زي ملعب السلة.
const G = 9.8, BR = 0.13;
const WALL_X = 20.2, WALL_Z = 10.4;
const HALF_MIN = 0.5, HALF_MAX = 13.4, ZMAX = 7.1;
const RUN = 5, SHOT = 10;                  // SHOT ثواني قبل ما تنرمى لحالها
const REACH = 0.8, RELEASE = 0.15;         // طول الإيد للمسكة، والوقت من الفلتة لتطلع الطابة من الإيد
const Q = new URLSearchParams(location.search);

// ---------------- state ----------------
let kind = 'duel', coop = null;            // kind: 'duel' ضد بعض | 'coop' سوا ضد الروبوتات
let me = null, mode = null;               // mode: 'online' | 'bot'
try { me = localStorage.getItem('mk_me'); } catch (e) {}
if (Q.get('me')) me = Q.get('me');
const room = (() => { try { return localStorage.getItem('mk_room'); } catch (e) { return null; } })();

const P = {};                              // players h,l
const ball = { p: new THREE.Vector3(0, BR, 0), v: new THREE.Vector3(), state: 'held', holder: 'l', owner: 'l', thrower: null, live: false, id: 0, t: 0, bounced: 0, loose: 0, fire: false };
const match = { on: false, round: 1, rounds: { h: 0, l: 0 }, hearts: { h: 3, l: 3 }, speed: 1, pause: true, over: false, countdown: 0, fire: { h: 0, l: 0 } };
let camMode = 0, shake = 0, slowmo = 1;
let botLevel = 1;

// ---------------- renderer / scene ----------------
let canvas = $('#c');
let W = innerWidth, H = innerHeight, turned = false, inGame = false;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const diag = m => { try { window.__diag && __diag('dodge', m); } catch (e) {} };
let quality = pickLevel(), pr = 1.35;      // شوف gfx.js للمستويات
if (GFX.crashed) diag('crashed last time, now level ' + GFX.level);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(52, W / H, 0.1, 120);
let R = null;
function newCanvas() { const c = document.createElement('canvas'); c.id = 'c'; canvas.replaceWith(c); canvas = c; }
function goSoft(why) {                     // الرسم البسيط: آخر حل، بس اللعبة بتضل شغالة
  if (R && R.soft) return;
  diag('soft: ' + why); disarm(); GFX.level = quality = -1; newCanvas();
  R = makeSoft(canvas, () => ({ P, ball, ballMesh, coop, kind, aim: ret, stars, types: TYPES, cheer: arena ? arena.userData.cheer.value : 0 }));
  R.setPixelRatio(devicePixelRatio || 1); R.setSize(W, H, false); gfxRow();
}
function startGL() {
  if (GFX.level < 0) { goSoft(GFX.crashed ? 'crash' : 'chosen'); return; }
  arm(8);
  try {
    R = setupRenderer(canvas, W, H);
    canvas.addEventListener('webglcontextlost', () => { GFX.lost = true; const bg = document.hidden || performance.now() - shownAt < 3000; if (!bg) saveLevel(GFX.level - 1); goSoft('context lost'); hud.toast('حوّلنا لرسومات أبسط', 'small'); });
    const gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info');
    diag('gl ok level ' + GFX.level + ' ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''));
  } catch (e) { R = null; GFX.lost = true; goSoft('no webgl ' + (e && e.message)); }
}
let shownAt = 0; document.addEventListener('visibilitychange', () => { if (!document.hidden) shownAt = performance.now(); });
let arena = null;
async function buildArena() {
  if (!arena) {
    if (R.soft) arena = { userData: { time: { value: 0 }, cheer: { value: 0 }, score() {}, hide() {}, anim() {} } };
    else { try { arena = await makeArena(scene, R, n => { got.a = n; progress(); }); } catch (e) { diag('arena ' + (e && e.message)); goSoft('arena failed'); return buildArena(); } }
  }
  if (!R.soft) applyQuality(); updateBoard();
}
// درجات الرسم: إذا الجوال تعب، بننزّل درجة. كل درجة: [دقة الشاشة، انعكاس، أشعة وغبار، حجم الانعكاس]
const STEP = [[1.0, 1, 1, 512], [0.85, 1, 1, 384], [0.85, 1, 0, 256], [0.75, 0, 0, 0], [0.6, 0, 0, 0]];
let step = 0, pass = null; try { step = Math.min(STEP.length - 1, +localStorage.getItem('dodge_step') || 0); } catch {}
const ballGlow = glow(0xff7a26, 1.9, 0); scene.add(ballGlow);
function applyQuality() {
  const u = arena.userData, S = STEP[step]; pr = (quality >= 2 ? 2 : quality >= 1 ? 1.6 : 1.3) * S[0];
  if (!pass) pass = makePasses(R, scene, () => [u.floor, u.fx, ret, dots, P.h && P.h.ring, P.l && P.l.ring].filter(Boolean));
  if (S[3]) pass.refl.setSize(S[3] * (quality >= 1 ? 2 : 1), S[3] / 2 * (quality >= 1 ? 2 : 1));
  if (u.fx) u.fx.visible = !!S[2];
  R.setPixelRatio(Math.min(devicePixelRatio || 1, pr)); R.setSize(W, H, false); if (u.dust) u.dust.material.uniforms.h.value = H * R.getPixelRatio();
}
function draw() {
  if (!R.soft && pass) { const f = ball.fire && ball.state === 'flying' ? 1 : match.fire.h >= 3 && P.h.hasBall || match.fire.l >= 3 && P.l.hasBall ? .55 : 0; U.uFire.value.set(ballMesh.position.x, ballMesh.position.y, ballMesh.position.z, kind === 'duel' ? f : 0); ballGlow.position.copy(ballMesh.position); ballGlow.material.opacity = kind === 'duel' ? f * (1.1 + .25 * Math.random()) : 0; pass.draw(cam, !!STEP[step][1], quality < 1); }
  R.render(scene, cam);
}
scene.add(cam);
// إذا التلفون واقف بالطول وقت اللعب، اللعبة نفسها بتنلف بالعرض. ما في داعي لأي إعداد.
function layout() {
  const iw = innerWidth, ih = innerHeight; turned = inGame && ih > iw; W = turned ? ih : iw; H = turned ? iw : ih;
  const b = document.body; b.style.width = W + 'px'; b.style.height = H + 'px'; b.style.setProperty('--iw', iw + 'px');
  b.classList.toggle('turn', turned); b.classList.toggle('play', inGame); b.classList.toggle('short', H <= 460);
  document.documentElement.style.setProperty('--s', Math.max(0.72, Math.min(1.25, H / 430)).toFixed(3));
  if (R) R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
}
function setInGame(v) { inGame = v; fpsLog = 0; layout(); if (v) arm(8); }
addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 250));

// ball mesh + trail + shadow blob
const ballMesh = makeBall(); scene.add(ballMesh);
const trail = [];
for (let i = 0; i < 10; i++) { const m = glow(0xffffff, .3, 0); scene.add(m); trail.push(m); }
let trailPts = [];

// التوجيه: علامة بالمكان اللي رح توصله الطابة بالضبط، ونقط على أول الطريق
const mkTex = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n / 2); return new THREE.CanvasTexture(c); };
const ret = new THREE.Sprite(new THREE.SpriteMaterial({ map: mkTex(128, (x, h) => { for (const [c, w] of [['#0009', 13], ['#fff', 7]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(h, h, 44, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; x.beginPath(); x.moveTo(h + Math.cos(a) * 34, h + Math.sin(a) * 34); x.lineTo(h + Math.cos(a) * 57, h + Math.sin(a) * 57); x.stroke(); } x.fillStyle = c; x.beginPath(); x.arc(h, h, w * .8, 0, 7); x.fill(); } }), transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
ret.renderOrder = 9; scene.add(ret);
const DOTS = 16, dotPos = new THREE.BufferAttribute(new Float32Array(DOTS * 3), 3), dotG = new THREE.BufferGeometry(); dotG.setAttribute('position', dotPos);
const dots = new THREE.Points(dotG, new THREE.PointsMaterial({ map: mkTex(32, (x, h) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(h, h, h - 2, 0, 7); x.fill(); }), size: 0.11, transparent: true, opacity: 0.85, depthWrite: false, alphaTest: 0.1 })); dots.frustumCulled = false; dots.visible = false; dots.renderOrder = 8; scene.add(dots);

// hit stars
const starGeo = new THREE.OctahedronGeometry(0.05);
const stars = [];
for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ color: 0xffc23d, toneMapped: false, transparent: true })); s.visible = false; scene.add(s); stars.push({ m: s, v: new THREE.Vector3(), t: 0 }); }
function burst(pos, color) {
  stars.forEach((s, i) => { s.m.visible = true; s.m.material.color.set(color || (i % 3 ? 0xffc23d : 0xffffff)); s.m.position.copy(pos); s.v.set((Math.random() - .5) * 5, Math.random() * 4 + 1.5, (Math.random() - .5) * 5); s.t = 0.9; });
}

// ---------------- characters ----------------
const loader = new GLTFLoader();
async function loadChar(id) {
  let g = null;
  if (!R.soft) for (let n = 0; n < 3 && !g; n++) { try { g = await loader.loadAsync(`./assets/${id === 'h' ? 'hamoud' : 'lulu'}.glb`, e => { got[id] = e.loaded / (e.total || 1e6); progress(); }); } catch (e) { if (n === 2) { diag('model ' + id + ' ' + (e && e.message)); goSoft('model failed'); } } }
  if (!g) g = { scene: new THREE.Group(), animations: [] };
  const o = g.scene; let det = null; if (!R.soft) try { det = await new THREE.TextureLoader().loadAsync(`./assets/${id === 'h' ? 'hamoud' : 'lulu'}_d.webp`); det.flipY = false; } catch (e) {}
  liteModel(o, det); blob(scene, o, 0.42);
  o.traverse(m => { if (m.isMesh) m.frustumCulled = false; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.46, 40), new THREE.MeshBasicMaterial({ color: id === 'h' ? 0x3d9bff : 0xff5c9a, transparent: true, opacity: 0.7, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; ring.renderOrder = 2; scene.add(ring); scene.add(o);
  return {
    id, o, ring, act: new Actor(g),
    x: SIDE[id] * 6, z: 0, vx: 0, vz: 0, y: 0, vy: 0, face: -SIDE[id] * Math.PI / 2,
    hasBall: false, charging: false, power: 0, aimZ: 0, aimY: 1.2, rel: 0, roll: 0, rollDir: 1, rollCd: 0, duck: 0, catchA: 9, hitT: 0, both: 0, local: false, buf: [],
  };
}
const got = { h: 0, l: 0, a: 0 };
function progress() { $('#lmsg').textContent = `عم نجهّز الملعب… ${Math.min(99, Math.round((got.h * 0.35 + got.l * 0.35 + got.a / 5 * 0.3) * 100))}%`; }
// كل حركة إلها اسم، وبتوصل للجوال التاني باسمها
const ACT = { throw: { }, throwNow: { clip: 'throw', from: 0.19 }, leapL: {}, leapR: {}, duck: { rate: 1.25 }, jump: { rate: 1.25, from: 0.05 }, catch: { rate: 1.15 }, catchHi: { rate: 1.15 }, fall: { hold: true, rate: 1.1 } };
let myAct = '', actSeq = 0;
function act(p, name) { const a = ACT[name] || {}; p.act.play(a.clip || name, a); if (p.id === me) myAct = name + '#' + (++actSeq); }
function react(p, v, k = 1) { p.act.flinch(v, k); }

// ---------------- HUD ----------------
const hud = {
  set(sel, html) { const e = $(sel); if (e && e.innerHTML !== html) e.innerHTML = html; },
  toast(t, cls = '') { const e = $('#toast'); e.className = 'toast show ' + cls; e.textContent = t; clearTimeout(hud._t); hud._t = setTimeout(() => e.className = 'toast', 1300); },
};
function hearts(n) { return '♥'.repeat(Math.max(0, n)) + '<i>' + '♥'.repeat(Math.max(0, 3 - n)) + '</i>'; }
const fireDots = id => isCoop() ? '' : match.fire[id] >= 3 ? '🔥' : `<small>${'●'.repeat(match.fire[id])}<i>${'●'.repeat(3 - match.fire[id])}</i></small>`;
function updateHud() {
  const o = OTHER(me);
  hud.set('#hme', `<b>${NAME[me]}</b> <span class="hr">${hearts(match.hearts[me])}</span> ${fireDots(me)}`);
  hud.set('#hop', `${fireDots(o)} <span class="hr">${hearts(match.hearts[o])}</span> <b>${NAME[o]}</b>${mode === 'bot' ? ' 🤖' : ''}`);
  hud.set('#hmid', `الجولة ${match.round} · ${match.rounds[me]} - ${match.rounds[o]}`);
  $('#hme').className = 'pill ' + me; $('#hop').className = 'pill ' + o;
  if (isCoop()) hud.set('#hmid', `الموجة ${Math.max(1, coop.wave)} من ${WAVES.length} · 🤖 ${coop.robots.filter(r => r.hp > 0).length}`);
  const mine = P[me];
  $('#bpass').classList.toggle('show', !!(isCoop() && mine && mine.hasBall));
  $('#bthrow').classList.toggle('show', !!(mine && mine.hasBall));
  $('#bcatch').classList.toggle('show', !(mine && mine.hasBall));
  updateBoard();
}
function updateBoard() { if (arena && arena.userData.score) arena.userData.score(match.hearts.h, match.hearts.l, match.rounds.h, match.rounds.l, match.on ? (isCoop() ? 'الموجة ' + coop.wave : 'الجولة ' + match.round) : 'صياد السمك'); }

// ---------------- input ----------------
const input = { jx: 0, jy: 0, throwDown: false, jump: false, roll: false, catch: false, ax: 0, ay: 0 };
(function setupInput() {
  const joy = $('#joy'), knob = $('#knob');
  let jid = null, cx = 0, cy = 0;
  const zone = $('#lzone');
  const at = e => turned ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
  zone.addEventListener('pointerdown', e => { if (jid !== null) return; e.preventDefault(); jid = e.pointerId; [cx, cy] = at(e); Object.assign(joy.style, { left: (cx - 70) + 'px', top: (cy - 70) + 'px', bottom: 'auto' }); joy.classList.add('on'); try { zone.setPointerCapture(jid); } catch (x) {} Sfx.unlock(); });
  zone.addEventListener('pointermove', e => { if (e.pointerId !== jid) return; const q = at(e); let dx = q[0] - cx, dy = q[1] - cy; const d = Math.hypot(dx, dy), m = 55; if (d > m) { dx *= m / d; dy *= m / d; } knob.style.transform = `translate(${dx}px,${dy}px)`; input.jx = dx / m; input.jy = -dy / m; });
  const stop = () => { jid = null; input.jx = input.jy = 0; knob.style.transform = ''; joy.classList.remove('on'); joy.style.left = joy.style.top = joy.style.bottom = ''; };
  const end = e => { if (e.pointerId === jid) stop(); };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, end);
  addEventListener('blur', () => { stop(); input.throwDown = false; }); addEventListener('contextmenu', e => e.preventDefault());
  const btn = (id, down, up) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('dn'); Sfx.unlock(); down(); }); const u = e => { b.classList.remove('dn'); up && up(); }; b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u); b.addEventListener('pointerleave', u); };
  // ارمي: اكبس وطوّل للقوة، واسحب نفس الإصبع لتوجّه، وفلّت لترمي
  const tb = $('#bthrow'); let tid = null, tx = 0, ty = 0;
  tb.addEventListener('pointerdown', e => { e.preventDefault(); if (tid !== null) return; tid = e.pointerId; [tx, ty] = at(e); tb.classList.add('dn'); try { tb.setPointerCapture(tid); } catch (x) {} Sfx.unlock(); input.throwDown = input.tap = true; input.ax = input.ay = 0; });
  tb.addEventListener('pointermove', e => { if (e.pointerId !== tid) return; const q = at(e); input.ax += q[0] - tx; input.ay += q[1] - ty; [tx, ty] = q; });
  const tu = e => { if (e.pointerId !== tid) return; tid = null; tb.classList.remove('dn'); input.throwDown = false; }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) tb.addEventListener(n, tu);
  btn('#bcatch', () => input.catch = true);
  btn('#bpass', () => input.pass = true);
  btn('#bjump', () => input.jump = true);
  btn('#broll', () => input.roll = true);
  $('#bcam').onclick = () => { camMode = (camMode + 1) % 2; hud.toast(camMode ? 'كاميرا من الجنب' : 'كاميرا ورا اللاعب'); try { localStorage.setItem('dodge_cam', camMode); } catch (e) {} };
  const keys = {};
  addEventListener('keydown', e => { keys[e.code] = 1; if (e.code === 'Space') input.throwDown = true; if (e.code === 'KeyJ') input.jump = true; if (e.code === 'KeyK') input.roll = true; if (e.code === 'KeyL') input.catch = true; if (e.code === 'KeyP') input.pass = true; kj(); });
  addEventListener('keyup', e => { keys[e.code] = 0; if (e.code === 'Space') input.throwDown = false; kj(); });
  function kj() { if (jid !== null) return; input.jx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0); input.jy = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0); }
  try { camMode = +(localStorage.getItem('dodge_cam') || 0); } catch (e) {}
})();

// ---------------- network ----------------
let net = null;
function send(t, d) { if (mode === 'online' && net) net.send(t, d); }
// الأحداث المهمة مرقّمة، وآخر 4 منها بينبعتوا مع كل تحديث حركة: إذا ضاع واحد بالنت بيوصل بعده بلحظة
const sess = Math.random().toString(36).slice(2, 8);
let evSeq = 0, evLog = [], peerSess = null, peerSeen = 0, lastSt = 0, netWait = false;
function sendEv(t, d) { if (mode !== 'online' || !net) return; const e = { n: ++evSeq, s: sess, t, d }; evLog.push(e); if (evLog.length > 8) evLog.shift(); net.send('ev', e); }
function onEv(e, fromLog) {
  if (!e || !P.h || !P.l) return;
  if (e.t === 'start') { if (!iamReady || e.d.rid !== iamReady) return; peerSess = e.s; peerSeen = e.n; mode = 'online'; P[OTHER(me)].local = false; evLog = []; setKind(e.d.k || 'duel'); isCoop() ? startCoop() : startMatch(e.d.first); return; }
  if (mode !== 'online' || e.s !== peerSess || e.n <= peerSeen) return;
  if (!fromLog && e.n !== peerSeen + 1) return;   // في حدث ضايع قبله، بيجي مع التحديث
  peerSeen = e.n; lastSt = performance.now();
  const d = e.d;
  if (e.t === 'verdict') onVerdict(d, false);
  else if (e.t === 'pop') { if (d.id === ball.id) popBall(d.who, new THREE.Vector3().fromArray(d.bp), new THREE.Vector3().fromArray(d.bv)); }
  else if (e.t === 'c') coop.onEvent(d);
  else if (e.t === 'pick') { if (d.id === ball.id) giveBall(d.who); }
  else if (e.t === 'throw') {
    if (timers.length && match.hearts && (match.hearts.h <= 0 || match.hearts.l <= 0)) runTimers(99);
    if (match.countdown > 0) { match.countdown = 0; $('#cd').className = 'cd'; } match.pause = false;
    match.speed = d.sp; if (d.f) { match.fire[d.by] = 0; hud.toast('رمية نار! دير بالك 🔥', 'bad'); }
    launch(d.by, new THREE.Vector3().fromArray(d.p0), new THREE.Vector3().fromArray(d.v0), d.id, net.lat(), d.f);
    P[d.by].charging = false; const sh = P[d.by].act.shot; if (!sh || sh.name !== 'throw') act(P[d.by], 'throwNow'); Sfx.whoosh(0.8); updateHud();
  }
}

// ---------------- game logic ----------------
function resetPositions(firstHolder) {
  for (const id of ['h', 'l']) { const p = P[id]; p.x = SIDE[id] * 6.5; p.z = 0; p.aimZ = 0; p.holdT = 0; p.vx = p.vz = 0; p.y = 0; p.vy = 0; p.hasBall = false; p.charging = false; p.power = 0; p.rel = 0; p.roll = 0; p.rollCd = 0; p.duck = 0; p.catchA = 9; p.hitT = 0; p.both = 0; p.pose = ''; p.buf = []; p.act.stop(); }
  giveBall(firstHolder);
}
function giveBall(id) {
  for (const k of ['h', 'l']) { P[k].hasBall = k === id; P[k].holdT = 0; P[k].charging = false; P[k].power = 0; P[k].rel = 0; }
  ball.state = 'held'; ball.holder = id; ball.owner = id; ball.live = false; ball.thrower = null;
  updateHud();
}
function myHalf(id, x) { const s = SIDE[id]; return s * Math.min(HALF_MAX, Math.max(HALF_MIN, s * x)); }

let timers = [];
function later(sec, fn) { timers.push({ t: sec, fn }); }
function runTimers(dt) { if (!timers.length) return; const due = []; timers = timers.filter(x => { x.t -= dt; if (x.t <= 0) { due.push(x); return false; } return true; }); due.forEach(x => x.fn()); }
function startMatch(first) {
  timers = []; slowmo = 1; match.fire = { h: 0, l: 0 }; iamReady = false; if (net) net.setReady(0);
  lastSt = performance.now(); $('#wait').classList.add('hide');
  match.on = true; match.over = false; match.round = 1; match.rounds = { h: 0, l: 0 }; match.hearts = { h: 3, l: 3 }; match.speed = 1;
  $('#lobby').classList.add('hide'); $('#end').classList.add('hide'); setInGame(true); diag('match ' + kind + ' ' + mode + ' ' + W + 'x' + H + (turned ? ' turned' : ''));
  resetPositions(first);
  if (isCoop()) { giveBall(null); coop.start(); } else coop.stop();
  countdown(); updateHud();
}
function countdown() {
  match.countdown = 3.2; match.pause = true;
  Sfx.crowd(0.6);
}
function nextRound(loser) {
  match.round++; match.hearts = { h: 3, l: 3 }; match.speed = 1;
  resetPositions(loser);
  countdown(); updateHud();
}
function endMatch(winner) {
  match.over = true; match.on = false; match.pause = true; slowmo = 1;
  for (const id of ['h', 'l']) { P[id].hasBall = false; P[id].act.stop(); P[id].pose = id === winner ? 'win' : 'sad'; }
  ball.state = 'loose'; ball.owner = me;
  Sfx.whistle(); Sfx.crowd(1);
  const e = $('#end'); e.classList.remove('hide');
  $('#endt').textContent = winner === me ? 'فزت! 🏆' : `${NAME[winner]} ${winner === 'h' ? 'فاز' : 'فازت'} 🏆`;
  $('#ends').textContent = `${match.rounds.h} - ${match.rounds.l} (حمود - لولو)`;
  if (mode === 'online' && me === 'h' && net) net.saveResult(winner);
  if (mode === 'bot') { try { const k = 'dodge_bot_' + me, s = JSON.parse(localStorage.getItem(k) || '{"w":0,"l":0}'); s[winner === me ? 'w' : 'l']++; localStorage.setItem(k, JSON.stringify(s)); } catch (e) {} }
}

// --- throwing ---
const isCoop = () => kind === 'coop';
function setKind(k) {
  kind = k; SIDE.l = k === 'coop' ? -1 : 1; document.body.classList.toggle('coop', k === 'coop'); ballMesh.visible = k !== 'coop'; if (arena && arena.userData.ban) arena.userData.ban.visible = k !== 'coop';
}
function startCoop() {
  startMatch('h'); hud.toast('سوا ضد الروبوتات! 🤖');
}
function endCoop(win, C) {
  match.over = true; match.on = false; match.pause = true; slowmo = 1;
  for (const id of ['h', 'l']) { P[id].act.stop(); P[id].pose = win ? 'win' : 'sad'; }
  Sfx.whistle(); if (win) { Sfx.crowd(1); arena.userData.cheer.value = 1; }
  $('#end').classList.remove('hide');
  $('#endt').textContent = win ? 'فزتوا سوا! 🏆🤖' : `وصلتوا للموجة ${C.wave} من ${WAVES.length}`;
  $('#ends').textContent = `روبوتات كسرها كل واحد: حمود ${C.score.h} · لولو ${C.score.l}`;
  const best = Math.max(+(store.get('dodge_coop') || 0), win ? WAVES.length : C.wave - 1); store.set('dodge_coop', best);
}
const foe = p => isCoop() ? coop.target(p) : P[OTHER(p.id)];
const speedOf = p => (12 + 12 * p.power) * match.speed * (!isCoop() && match.fire[p.id] >= 3 ? 1.2 : 1);   // م/ث: من رمية خفيفة لرمية قوية جد
// سرعة البداية اللي بتوصّل الطابة لنقطة معيّنة. ما في أي سحب للخصم: وين وجّهت، هناك بتروح.
function solve(p0, x, y, z, vh) { const dx = x - p0.x, dz = z - p0.z, d = Math.max(0.5, Math.hypot(dx, dz)), t = d / vh; return new THREE.Vector3(dx / d * vh, (y - p0.y + 0.5 * G * t * t) / t, dz / d * vh); }
const handOf = p => { p.act.hold(_h, 0); return _h; }, _h = new THREE.Vector3();
function aimStart(p) { const o = foe(p); p.aimZ = Math.max(-ZMAX, Math.min(ZMAX, o.z)); p.aimY = isCoop() && o.type ? 1.05 * TYPES[o.type].s : 1.2; }
function release(p) { if (p.rel > 0) return; if (!p.charging) aimStart(p); p.charging = false; p.rel = RELEASE; act(p, 'throw'); Sfx.whoosh(0.5 + p.power * 0.4); }
function doThrow(p) {
  p.rel = 0;
  if (isCoop()) { coop.throwBall(p, false); return; }
  const p0 = handOf(p).clone(), v0 = solve(p0, foe(p).x, p.aimY, p.aimZ, speedOf(p)), fire = match.fire[p.id] >= 3;
  if (fire) match.fire[p.id] = 0;
  p.hasBall = false; p.power = 0;
  match.speed = Math.min(1.2, match.speed + 0.02);
  launch(p.id, p0, v0, ++ball.id, 0, fire);
  sendEv('throw', { by: p.id, p0: p0.toArray(), v0: v0.toArray(), id: ball.id, sp: match.speed, f: fire ? 1 : 0 });
  if (fire) hud.toast('رمية نار! 🔥', 'gold');
  updateHud();
}
function launch(by, p0, v0, id, ahead, fire) {
  ball.fire = !!fire;
  ball.state = 'flying'; ball.thrower = by; ball.owner = OTHER(by); ball.holder = null; ball.live = true; ball.bounced = 0; ball.note = ''; ball.id = id; ball.loose = 0;
  ball.p.copy(p0); ball.v.copy(v0); trailPts = [];
  P[by].hasBall = false; P[OTHER(by)].hasBall = false;
  if (ahead > 0) stepBall(Math.min(ahead, 0.15), true);
}

// --- ball physics (fixed step) ---
function stepBall(dt, silent) {
  const n = Math.max(1, Math.ceil(dt / (1 / 240))), h = dt / n;
  for (let i = 0; i < n; i++) {
    const b = ball;
    b.v.y -= G * h;
    b.p.addScaledVector(b.v, h);
    if (b.p.y < BR) {
      b.p.y = BR;
      if (b.v.y < -1.2) { if (!silent) Sfx.bounce(Math.min(1, -b.v.y / 10)); b.bounced++; }
      b.v.y = -b.v.y * 0.68; b.v.x *= 0.86; b.v.z *= 0.86;
      if (Math.abs(b.v.y) < 0.6) b.v.y = 0;
      if (b.live) { b.live = false; verdictMiss(); } else if (b.state === 'pop') popLost();
    }
    if (b.p.x > WALL_X - BR) { b.p.x = WALL_X - BR; b.v.x = -Math.abs(b.v.x) * 0.55; if (!silent) Sfx.bounce(0.5); if (b.live) { b.live = false; verdictMiss(); } }
    if (b.p.x < -WALL_X + BR) { b.p.x = -WALL_X + BR; b.v.x = Math.abs(b.v.x) * 0.55; if (!silent) Sfx.bounce(0.5); if (b.live) { b.live = false; verdictMiss(); } }
    if (b.p.z > WALL_Z - BR) { b.p.z = WALL_Z - BR; b.v.z = -Math.abs(b.v.z) * 0.55; if (!silent) Sfx.bounce(0.4); }
    if (b.p.z < -WALL_Z + BR) { b.p.z = -WALL_Z + BR; b.v.z = Math.abs(b.v.z) * 0.55; if (!silent) Sfx.bounce(0.4); }
    // بعد ما تموت الطابة، ما بتقطع لنص الرامي (حاجز وهمي بالنص)
    if (!b.live && b.state === 'loose') {
      const s = SIDE[b.owner];
      if (s * b.p.x < 0.3 && b.p.y < 3) { b.p.x = s * 0.3; b.v.x = s * Math.abs(b.v.x) * 0.4; }
    }
    if (b.live && b.state === 'flying') checkHit(); else if (b.state === 'pop') checkPop();
  }
}
// الحكم: تلفون المدافع هو اللي بيقرر (أو هذا التلفون إذا المدافع روبوت)
function isAuth(id) { return mode === 'bot' || id === me; }
const _a = new THREE.Vector3();
// معايير المسكة: لازم الطابة توصل لمدى إيديك، من قدامك، وتكون كبست قبل وصولها بوقت مناسب. كل ما كانت أسرع، الوقت أضيق.
const catchWin = v => Math.max(0.14, Math.min(0.32, 0.47 - 0.0128 * v));
function inReach(p, b, r = REACH) { const dx = b.x - p.x, dz = b.z - p.z, y = b.y - p.y; return Math.hypot(dx, dz) < r && y > (p.duck > 0 ? 0.1 : 0.35) && y < (p.duck > 0 ? 1.4 : 2.2) && dx * Math.sin(p.face) + dz * Math.cos(p.face) > -0.12; }
function judgeCatch(p, b, v, fire) {        // 'catch' مسكة | 'pop' انفلتت من إيده | '' لا
  if (p.catchA > 0.7 || !inReach(p, b)) return '';
  const w = catchWin(v.length()) * (fire ? 0.6 : 1);
  if (p.catchA >= 0.05 && p.catchA <= w) return 'catch';
  if (p.catchA < 0.05 || p.catchA <= w + 0.13) return 'pop';
  return 'early';
}
function gotIt(id) {
  const p = P[id]; ball.live = false; match.hearts[ball.thrower]--; const bid = ball.id; giveBall(id); p.both = 0.6;
  const msg = { kind: 'catch', id: bid, who: id, hearts: { ...match.hearts } }; sendEv('verdict', msg); onVerdict(msg, true);
}
function popVel(p) { return new THREE.Vector3(Math.sin(p.face) * 0.9 + p.vx * 0.5, 4.3, Math.cos(p.face) * 0.9 + p.vz * 0.5 + (Math.random() - .5) * 1.2); }
function popBall(id, bp, bv) { ball.live = false; ball.state = 'pop'; ball.owner = id; ball.p.copy(bp); ball.v.copy(bv); ball.popT = 0; P[id].catchA = 9; Sfx.bounce(0.8); if (id === me) hud.toast('فلتت! امسكها قبل ما توقع 🧤', 'gold'); }
function checkPop() {                       // الطابة بالهوا بعد ما فلتت من الإيد: لسا فيك تلحقها
  const id = ball.owner, p = P[id]; if (!isAuth(id) || ball.popT < 0.2 || match.pause) return;
  if (p.catchA <= 0.35 && inReach(p, ball.p, 1.0)) gotIt(id);
}
function popLost() { if (isAuth(ball.owner)) hitNow(ball.owner, 'pop'); else { ball.state = 'loose'; } }
function hitNow(id, part) {
  const p = P[id]; ball.live = false; match.hearts[id]--;
  const dir = ball.v.clone(), msg0 = { d: [+dir.x.toFixed(1), +dir.z.toFixed(1)] };
  if (part !== 'pop') ball.v.set(-dir.x * 0.22, 1.2 + Math.random() * 1.5, dir.z * 0.3 + (Math.random() - .5) * 2);   // ارتداد عن الجسم
  ball.state = 'loose'; ball.owner = id; ball.loose = 0;
  const msg = { ...msg0, kind: 'hit', part, id: ball.id, who: id, hearts: { ...match.hearts }, bp: ball.p.toArray(), bv: ball.v.toArray(), late: ball.note };
  p.hitId = ball.id; p.hitAt = performance.now(); sendEv('verdict', msg); onVerdict(msg, true);
}
function checkHit() {
  const id = ball.owner, p = P[id];
  if (!isAuth(id)) return;
  const c = judgeCatch(p, ball.p, ball.v, ball.fire);
  if (c === 'catch') { gotIt(id); return; }
  if (c === 'pop') { const v = popVel(p); popBall(id, ball.p, v); sendEv('pop', { who: id, id: ball.id, bp: ball.p.toArray(), bv: v.toArray() }); return; }
  if (c === 'early') ball.note = 'early';
  const part = p.act.touch(ball.p, BR, p.duck > 0 || p.roll > 0); if (part) hitNow(id, part);
}
function verdictMiss() {
  const id = ball.owner;
  ball.state = 'loose';
  if (!isAuth(id)) return;
  const msg = { kind: 'miss', id: ball.id, who: id, hearts: { ...match.hearts }, bp: ball.p.toArray(), bv: ball.v.toArray() };
  sendEv('verdict', msg); onVerdict(msg, true);
}
function onVerdict(m, local) {
  if (!local) {
    if (m.id !== ball.id) return;
    match.hearts = { ...m.hearts };
    if (m.kind === 'catch') { ball.live = false; giveBall(m.who); P[m.who].both = 0.6; }
    else { ball.live = false; ball.state = 'loose'; ball.owner = m.who; if (m.bp) { ball.p.fromArray(m.bp); ball.v.fromArray(m.bv); } if (m.kind === 'hit') P[m.who].hitT = 0.6; }
  }
  const p = P[m.who];
  if (m.kind === 'hit') {
    _a.set(m.d ? m.d[0] : -SIDE[m.who], 0, m.d ? m.d[1] : 0); if (m.part !== 'pop') react(p, _a, m.part === 'head' ? 1.5 : 1); p.hitT = m.part === 'pop' ? 0.1 : 0.45;
    if (match.hearts[m.who] <= 0) act(p, 'fall');
    burst(m.bp ? _a.fromArray(m.bp) : _a.set(p.x, 1.2, p.z));
    Sfx.hit(); Sfx.crowd(1);
    if (m.who === me) { shake = 0.5; flash('hitf'); try { navigator.vibrate && navigator.vibrate([60, 40, 120]); } catch (e) {} hud.toast(m.part === 'pop' ? 'وقعت عالأرض! راح قلب' : m.late === 'early' ? 'كبست بكير! ⏱️' : m.part === 'head' ? 'براسك! 💥' : 'انصبت! 💥', 'bad'); }
    else { shake = 0.2; hud.toast(`صبت ${NAME[m.who]}! 🎯`, 'good'); try { navigator.vibrate && navigator.vibrate(40); } catch (e) {} }
    slowmo = 0.25; later(0.45, () => slowmo = 1);
  } else if (m.kind === 'catch') {
    burst(new THREE.Vector3(p.x, 1.4, p.z), 0x7dffb0);
    Sfx.catch(); Sfx.crowd(1);
    hud.toast(m.who === me ? 'مسكتها! 🧤 ' + NAME[OTHER(me)] + ' خسر' + (OTHER(me) === 'l' ? 'ت' : '') + ' قلب' : `${NAME[m.who]} ${m.who === 'h' ? 'مسكها' : 'مسكتها'}! 🧤`, m.who === me ? 'good' : 'bad');
    if (m.who === me) try { navigator.vibrate && navigator.vibrate(50); } catch (e) {}
  } else {
    hud.toast(m.who === me ? (p.catchA < 1 ? 'بعيدة عن إيدك' : 'ما صابتك! 😎') : `${NAME[m.who]} ${m.who === 'h' ? 'تهرّب' : 'تهرّبت'}!`, m.who === me ? 'good' : '');
    Sfx.crowd(0.5);
  }
  if (m.kind !== 'hit') { const was = match.fire[m.who]; match.fire[m.who] = Math.min(3, was + 1); if (was === 2 && m.who === me) later(0.9, () => hud.toast('رميتك الجاي نار! 🔥', 'gold')); }
  arena.userData.cheer.value = 1;
  updateHud();
  // نهاية الجولة؟
  const dead = ['h', 'l'].find(k => match.hearts[k] <= 0);
  if (dead && match.on) {
    const win = OTHER(dead);
    match.rounds[win]++;
    match.pause = true;
    Sfx.whistle();
    later(0.9, () => {
      hud.toast(`${NAME[win]} ${win === 'h' ? 'ربح' : 'ربحت'} الجولة!`, 'gold');
      for (const id of ['h', 'l']) { if (id === win) P[id].act.stop(); P[id].pose = id === win ? 'win' : 'sad'; }
    });
    later(3, () => { P.h.pose = P.l.pose = ''; if (match.rounds[win] >= 2) endMatch(win); else nextRound(dead); });
  }
}
function flash(cls) { const f = $('#flash'); f.className = cls; void f.offsetWidth; f.className = cls + ' go'; }

// --- pickup of loose ball ---
function tryPickup(dt) {
  if (ball.state !== 'loose' || match.over) return;
  const id = ball.owner, p = P[id];
  if (!isAuth(id)) return;
  ball.loose += dt;
  const d = Math.hypot(p.x - ball.p.x, p.z - ball.p.z);
  if (ball.loose > 1.1 && d > 0.3) {          // الطابة بترجع لصاحبها بدل ما تضيع ورا الملعب
    const k = 1 - Math.exp(-4 * dt), sp = Math.min(13, 4 + ball.loose * 2.2);
    ball.v.x += ((p.x - ball.p.x) / d * sp - ball.v.x) * k; ball.v.z += ((p.z - ball.p.z) / d * sp - ball.v.z) * k;
  }
  if ((ball.loose > 0.4 && d < 0.8 && ball.p.y < 1.7) || ball.loose > 5) {
    giveBall(id);
    sendEv('pick', { who: id, id: ball.id });
    Sfx.pick();
  }
}

// ---------------- players update ----------------
const camFwd = new THREE.Vector3(), camRight = new THREE.Vector3();
function controlLocal(p, dt, inp) {
  if (p.down) { Object.assign(inp, { jump: false, roll: false, catch: false, tap: false, pass: false }); inp = { jx: 0, jy: 0 }; }
  if (inp.pass && p.hasBall && isCoop() && !match.pause) coop.throwBall(p, true);
  // move
  let mx = 0, mz = 0;
  if (!match.pause && p.hitT <= 0 && !inp.world) {
    camFwd.set(0, 0, -1).applyQuaternion(cam.quaternion); camFwd.y = 0; camFwd.normalize();
    camRight.set(-camFwd.z, 0, camFwd.x);
    mx = camRight.x * inp.jx + camFwd.x * inp.jy; mz = camRight.z * inp.jx + camFwd.z * inp.jy;
    const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  }
  if (inp.world && !match.pause && p.hitT <= 0) { mx = inp.wx; mz = inp.wz; }
  if (p.charging) { mx *= 0.45; mz *= 0.45; }   // بتمشي شوي شوي وانت بتوجّه
  if (p.duck > 0) { mx *= 0.15; mz *= 0.15; }
  const k = 1 - Math.exp(-(mx || mz ? 6.5 : 9) * dt);   // تسارع زي جسم حقيقي
  if (p.roll > 0) { p.roll -= dt; p.vz = p.rollDir * 4.4 * Math.min(1, p.roll / 0.25 + 0.15); p.vx *= 1 - 3 * dt; }
  else if (p.y > 0) { /* بالهوا ما بتغيّر اتجاهك */ }
  else { p.vx += (mx * RUN - p.vx) * k; p.vz += (mz * RUN - p.vz) * k; }
  p.x += p.vx * dt; p.z += p.vz * dt;
  const cx = myHalf(p.id, p.x); if (cx !== p.x) { p.x = cx; p.vx = 0; }
  if (Math.abs(p.z) > ZMAX) { p.z = Math.sign(p.z) * ZMAX; p.vz = 0; }
  const free = p.y <= 0 && p.roll <= 0 && p.duck <= 0 && p.rollCd <= 0 && !match.pause && p.hitT <= 0 && p.rel <= 0;
  if (p.rollCd > 0) p.rollCd -= dt; if (p.duck > 0) p.duck -= dt;
  if (inp.jump && free) { p.charging = false; p.vy = 3.5; p.rollCd = 0.75; act(p, 'jump'); Sfx.jump(); }
  else if (inp.roll && free) {               // الجويستك لجنب: قفزة لجنب. بدون جويستك: وطّي
    p.charging = false;
    if (Math.abs(mz) > 0.25) { const s = Math.sign(mz); p.rollDir = s; p.roll = 0.5; p.rollCd = 0.85; act(p, s * Math.sin(p.face) > 0 ? 'leapR' : 'leapL'); }
    else { p.duck = 0.85; p.rollCd = 1.1; act(p, 'duck'); }
    Sfx.whoosh(0.35);
  }
  if (p.y > 0 || p.vy > 0) { p.vy -= G * dt; p.y += p.vy * dt; if (p.y <= 0) { p.y = 0; p.vy = 0; } }
  // امسك: الإيدين بيطلعوا، ومعايير المسكة نفسها فوق بـ judgeCatch
  p.catchA += dt;
  if (inp.catch && !p.hasBall && p.catchA > (ball.state === 'pop' && !isCoop() ? 0.25 : 0.65) && !match.pause && p.hitT <= 0) {
    p.catchA = 0; const b = isCoop() ? coop.threat(p) : ball.live || ball.state === 'pop' ? ball : null; let y = 1.2;
    if (b) { const t = Math.max(0, Math.min(1, Math.hypot(b.p.x - p.x, b.p.z - p.z) / (Math.hypot(b.v.x, b.v.z) || 1))); y = b.p.y + b.v.y * t - 0.5 * G * t * t; }
    if (p.duck <= 0) act(p, y > 1.55 || ball.state === 'pop' && !isCoop() ? 'catchHi' : 'catch');
    if (p.id === me && p.hitAt && performance.now() - p.hitAt < 220) hud.toast('متأخر شوي! ⏱️', 'bad');
  }
  // ارمي
  if (p.rel > 0) { p.rel -= dt; if (p.rel <= 0 && p.hasBall) { p.act.bones(); doThrow(p); } }
  else if (p.hasBall && !match.pause) {
    p.holdT = isCoop() && !coop.robots.length ? 0 : p.holdT + dt;
    const forced = p.holdT > SHOT;
    if ((inp.throwDown || inp.tap) && !forced && p.hitT <= 0 && p.roll <= 0 && p.duck <= 0 && p.y <= 0) {
      if (!p.charging) { p.charging = true; p.power = 0; aimStart(p); if (p.id === me) Sfx.charge(); }
      if (!inp.world) {                       // سحب الإصبع = نقل العلامة
        const o = foe(p), m = 2 * Math.hypot(o.x - cam.position.x, o.z - cam.position.z) * Math.tan(cam.fov * Math.PI / 360) / H * 1.7;
        p.aimZ = Math.max(-8, Math.min(8, p.aimZ + inp.ax * m * Math.sign(camRight.z || 1))); p.aimY = Math.max(0.1, Math.min(3.2, p.aimY - inp.ay * m)); inp.ax = inp.ay = 0;
      }
      p.power = Math.min(1, p.power + dt / 0.95);
    } else if (p.charging || forced) release(p);
  } else p.charging = false;
  inp.jump = inp.roll = inp.catch = inp.tap = inp.pass = false;
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function animate(p, dt) {
  if (p.hitT > 0) p.hitT -= dt; if (p.both > 0) p.both -= dt;
  const o = match.on || !isCoop() ? foe(p) : { x: 5, z: p.z }, tz = p.charging || p.rel > 0 ? p.aimZ : o.z;
  p.face += wrap(Math.atan2(o.x - p.x, tz - p.z) - p.face) * (1 - Math.exp(-9 * dt));
  const s = Math.sin(p.face), c = Math.cos(p.face), b = isCoop() ? null : ballMesh.position, d = b ? Math.hypot(b.x - p.x, b.z - p.z) : 0;
  p.act.update(dt, { f: p.vx * s + p.vz * c, r: -p.vx * c + p.vz * s, charge: p.charging ? Math.min(1, 0.25 + p.power) : p.rel > 0 ? 1 : -1, pose: p.pose || (p.down ? 'sad' : ''), look: b && d > 0.8 ? wrap(Math.atan2(b.x - p.x, b.z - p.z) - p.face) : 0 });
  p.o.position.set(p.x, p.y, p.z); p.o.rotation.y = p.face; p.act.fresh = false;
  p.ring.position.set(p.x, 0.02, p.z);
  p.ring.material.opacity = p.catchA < 0.35 ? 1 : 0.6;
  p.ring.scale.setScalar(p.catchA < 0.35 ? 1.5 : p.down ? 1.2 + 1.6 * (coop.rev[p.id] / 2.5) : 1);
}
function remoteUpdate(p, now) {
  // interpolation 110ms behind
  const t = now - 110, b = p.buf;
  while (b.length > 2 && b[1].t <= t) b.shift();
  if (!b.length) return;
  let s;
  if (b.length >= 2 && b[0].t <= t && b[1].t >= t) { const a = b[0], c = b[1], k = (t - a.t) / Math.max(1, c.t - a.t); s = { x: a.x + (c.x - a.x) * k, z: a.z + (c.z - a.z) * k, y: a.y + (c.y - a.y) * k, vx: c.vx, vz: c.vz }; }
  else s = b[b.length - 1];
  p.x = s.x; p.z = s.z; p.y = s.y; p.vx = s.vx; p.vz = s.vz;
}
function onState(d) {
  if (d.log) d.log.forEach(e => onEv(e, true));
  if (mode !== 'online' || d.s !== peerSess) return;
  const p = P[d.id]; if (!p || p.local) return;
  lastSt = performance.now();
  p.buf.push({ t: performance.now(), x: d.x, z: d.z, y: d.y, vx: d.vx, vz: d.vz });
  if (p.buf.length > 20) p.buf.shift();
  p.charging = !!d.ch; p.power = d.pw || 0; if (d.ch) p.aimZ = d.az || 0; p.catchA = d.ct ? 0 : 9; p.duck = d.dk ? 0.2 : 0;
  if (isCoop()) coop.onSnap(d.co);
  if (d.a && d.a !== p.lastA) { p.lastA = d.a; act(p, d.a.split('#')[0]); }
  if (d.bl && ball.state === 'loose' && ball.owner === d.id) { ball.p.fromArray(d.bl); ball.v.set(0, 0, 0); }
}
let stT = 0;
function sendState(dt) {
  stT -= dt; if (stT > 0) return; stT = 1 / 15;
  const p = P[me];
  send('st', { co: isCoop() && match.on ? coop.snap() : undefined, s: sess, log: evLog, az: +p.aimZ.toFixed(2), id: me, x: +p.x.toFixed(3), z: +p.z.toFixed(3), y: +p.y.toFixed(3), vx: +p.vx.toFixed(2), vz: +p.vz.toFixed(2), ch: p.charging ? 1 : 0, pw: +p.power.toFixed(2), ct: p.catchA < 0.35 ? 1 : 0, dk: p.duck > 0 ? 1 : 0, a: myAct, bl: ball.state === 'loose' && ball.owner === me ? ball.p.toArray().map(v => +v.toFixed(2)) : null });
}

// ---------------- الكمبيوتر ----------------
const bot = { tx: 6, tz: 0, t: 0, hold: 0, plan: null };
const botInp = { jx: 0, jy: 0, throwDown: false, jump: false, roll: false, catch: false };
const rnd = (a, b) => a + Math.random() * (b - a);
function botThink(p, dt) {
  const lv = [{ see: 0.28, dodge: 0.34, grab: 0.09, err: 1.35 }, { see: 0.38, dodge: 0.62, grab: 0.28, err: 0.55 }, { see: 0.5, dodge: 0.78, grab: 0.42, err: 0.28 }][botLevel], o = P[OTHER(p.id)], s = SIDE[p.id];
  bot.t -= dt;
  if (bot.t <= 0) { bot.t = rnd(0.9, 2.2); bot.tx = s * (p.hasBall ? rnd(1.5, 5) : rnd(4.5, 10)); bot.tz = rnd(-5, 5); }
  let mx = bot.tx - p.x, mz = bot.tz - p.z;
  if ((ball.state === 'loose' || ball.state === 'pop') && ball.owner === p.id) { mx = ball.p.x + ball.v.x * 0.2 - p.x; mz = ball.p.z + ball.v.z * 0.2 - p.z; }
  const L = Math.hypot(mx, mz), sp = L > 0.3 ? 0.7 + botLevel * 0.13 : 0;
  Object.assign(botInp, { world: true, wx: L ? mx / L * sp : 0, wz: L ? mz / L * sp : 0, throwDown: false });
  if (p.hasBall && !match.pause) {
    if (!bot.hold) { bot.charge = rnd(0.35, 1.0); bot.hold = bot.charge + rnd(0.5, 1.8); }
    bot.hold -= dt; botInp.throwDown = bot.hold > 0 && bot.hold < bot.charge;
    if (bot.hold <= dt * 1.5 && p.charging && !bot.aimed) {   // بيوجّه لوين رح تكون، مع نسبة غلط
      bot.aimed = true; const t = Math.hypot(o.x - p.x, o.z - p.z) / speedOf(p) + RELEASE, hs = [0.45, 0.9, 1.2, 1.35];
      p.aimZ = o.z + o.vz * t * rnd(0.3, 1.05) + rnd(-1, 1) * lv.err; p.aimY = hs[Math.random() * 4 | 0] + rnd(-0.25, 0.25) * lv.err;
    }
    if (bot.hold <= 0 && !p.charging) { bot.hold = 0; bot.aimed = false; }
  } else { bot.hold = 0; bot.aimed = false; }
  if (ball.state === 'pop' && ball.owner === p.id && ball.v.y < 0 && ball.p.y < 1.9 && ball.p.y > 1 && p.catchA > 0.5) { if (Math.random() < lv.dodge * 0.25) botInp.catch = true; }
  if (ball.state === 'flying' && ball.live && ball.owner === p.id) {
    const t = Math.abs((p.x - ball.p.x) / (ball.v.x || 1e-3));
    if (t < lv.see && !bot.plan) {
      const y = ball.p.y + ball.v.y * t - 0.5 * G * t * t, dz = ball.p.z + ball.v.z * t - p.z, r = Math.random();
      bot.plan = { k: '' };
      if (Math.abs(dz) < 1) {
        if (r < lv.grab && y > 0.5 && y < 2) bot.plan = { k: 'catch', at: t - 0.03 - rnd(0.02, 0.36 - botLevel * 0.05) };
        else if (r < lv.grab + lv.dodge * (1 - lv.grab)) { bot.dz = dz; bot.plan = { k: y < 0.5 ? 'jump' : 'roll', at: t - (y < 0.5 ? 0.3 : 0.33), duck: y > 1.35 }; }
      }
    }
  } else bot.plan = null;
  if (bot.plan && bot.plan.k) { bot.plan.at -= dt; if (bot.plan.at <= 0) { botInp[bot.plan.k] = true; if (bot.plan.k === 'roll') botInp.wz = bot.plan.duck ? 0 : bot.dz > 0 ? -1 : 1; bot.plan.k = ''; } }
}

// ---------------- camera ----------------
const camPos = new THREE.Vector3(-14, 4, 0), camLook = new THREE.Vector3();
function updateCam(dt) {
  const p = P[me], o = P[OTHER(me)]; if (!p) return;
  const dir = -SIDE[me];
  let tp, tl, fov; const ch = p.charging || p.rel > 0, r = Math.sign(dir), zx = isCoop() ? 6 : o.x, zz = isCoop() ? p.z * 0.6 : o.z;
  if (camMode === 0) {                       // ورا الكتف اليمين، زي بث المباريات القريب
    const bk = ch ? 4.4 : 6, sd = ch ? 0.95 : 0.75;
    tp = new THREE.Vector3(p.x - dir * bk, (ch ? 2.05 : 2.75) + p.y * 0.3, p.z + r * sd);
    const fz = ch ? p.aimZ * 0.55 + zz * 0.45 : p.z * 0.35 + zz * 0.65;
    tl = new THREE.Vector3(p.x + (zx - p.x) * 0.75, ch ? 1.3 : 0.95, p.z + (fz - p.z) * 0.75);
    fov = ch ? 29 : 39;
  } else {
    const sz = me === 'h' || isCoop() ? 1 : -1, mid = isCoop() ? 0 : (p.x + o.x) / 2, gap = isCoop() ? 13 : Math.abs(p.x - o.x);
    tp = new THREE.Vector3(mid, 5.6, sz * 12.4); tl = new THREE.Vector3(mid, 0.6, -sz * 0.6); fov = Math.max(36, Math.min(58, 23 + gap * 1.75));
  }
  const k = 1 - Math.exp(-5 * dt);
  camPos.lerp(tp, k); camLook.lerp(tl, k);
  cam.position.copy(camPos);
  if (shake > 0) { cam.position.x += (Math.random() - .5) * shake; cam.position.y += (Math.random() - .5) * shake; shake = Math.max(0, shake - dt * 1.4); }
  arena.userData.hide(cam.position.x); const fl = arena.userData.fill; if (fl) { fl.position.set(cam.position.x, 4, cam.position.z); fl.target.position.set(0, 0, 0); }
  cam.lookAt(camLook);
  if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * k; cam.updateProjectionMatrix(); }
}

// ---------------- main loop ----------------
let last = performance.now(), fpsN = 0, fpsT = 0, fpsLog = 0, errs = 0;
const locked = store.get('dodge_lock') !== null;
function slower() {
  if (R.soft) return;
  if (quality > 0 && !locked) { quality--; if (!quality) saveLevel(0); } else if (step < STEP.length - 1) { step++; try { localStorage.setItem('dodge_step', step); } catch {} } else return;
  diag('slower q' + quality + ' s' + step); applyQuality();
}
function frame(now) {
  requestAnimationFrame(frame);
  const raw = (now - last) / 1000; const rdt = Math.max(0, Math.min(0.05, raw)); last = now;
  if (raw < 1.5 && !document.hidden) { fpsT += raw; fpsN++; guardTick(rdt); }
  if (fpsT > 2) { const fps = fpsN / fpsT; fpsT = 0; fpsN = 0; if (++fpsLog > 1 && fps < 42 && inGame && P.h && P.l) slower(); $('#fps').textContent = Math.round(fps) + ' fps'; if (inGame && (fpsLog === 5 || fpsLog === 20)) diag('fps ' + Math.round(fps) + ' level ' + GFX.level + ' step ' + step + ' pr ' + R.getPixelRatio?.()); }
  try { if (P.h && P.l) update(rdt, now); } catch (e) { if (errs++ < 2) diag('update ' + (e && e.stack || e)); }
  try { blobTick(); draw(); } catch (e) { goSoft('render ' + (e && e.message)); }
}
function update(rdt, now) {
  runTimers(rdt);
  if (mode === 'online' && match.on) {
    const w = now - lastSt > 3500;
    if (w !== netWait) { netWait = w; $('#wait').classList.toggle('hide', !w); if (w) $('#waitt').textContent = `${NAME[OTHER(me)]} ${me === 'l' ? 'انقطع' : 'انقطعت'}…`; }
    if (w) { sendState(rdt); if (net.partnerReady()) { const k = net.partnerReady()[0]; toLobby(); goOnline(k); } return; }
  }
  const dt = rdt * slowmo;
  arena.userData.anim(rdt);
  arena.userData.cheer.value = Math.max(0, arena.userData.cheer.value - rdt * 0.6);
  // countdown
  if (match.countdown > 0) {
    const before = Math.ceil(match.countdown);
    match.countdown -= rdt;
    const n = Math.ceil(match.countdown);
    if (n !== before) { if (n > 0) { $('#cd').textContent = n; $('#cd').className = 'cd go'; Sfx.beep(n); } else { $('#cd').textContent = 'يلا!'; $('#cd').className = 'cd go'; Sfx.whistle(); match.pause = false; } }
    if (match.countdown <= 0) setTimeout(() => $('#cd').className = 'cd', 700);
  }
  // local players
  for (const id of ['h', 'l']) {
    const p = P[id];
    if (id === me) controlLocal(p, dt, input);
    else if (mode === 'bot') {
      isCoop() ? coop.allyThink(p, botInp, dt) : botThink(p, dt);
      controlLocal(p, dt, botInp);
    } else remoteUpdate(p, now);
    animate(p, dt);
  }
  // ball
  if (isCoop()) { if (!match.over) coop.update(dt, now / 1000); }
  else if (ball.state === 'held') {
    const hp = P[ball.holder];
    if (hp) hp.act.hold(ball.p, Math.min(1, hp.both * 4));
    ballMesh.position.copy(ball.p);
  } else {
    const remoteLoose = ball.state === 'loose' && !isAuth(ball.owner); if (ball.state === 'pop') ball.popT += dt;
    if (!remoteLoose) stepBall(dt);
    ballMesh.position.lerp(ball.p, remoteLoose ? 0.35 : 1);
    ballMesh.rotation.x += ball.v.z * dt * 1.5; ballMesh.rotation.z -= ball.v.x * dt * 1.5;
    tryPickup(dt);
  }
  // trail
  if (ball.state === 'flying' && ball.live) { trailPts.unshift(ballMesh.position.clone()); if (trailPts.length > 6) trailPts.pop(); } else if (trailPts.length) trailPts.pop();
  trail.forEach((m, i) => { const k = i * .5, j = k | 0, a = trailPts[j], b = trailPts[j + 1]; if (a && b) { m.position.lerpVectors(a, b, k - j); m.material.opacity = (ball.fire ? 0.95 : 0.13) * (1 - i / 10); m.scale.setScalar((ball.fire ? .85 : .34) * (1 - i * 0.06)); } else m.material.opacity = 0; });
  // aim ring on target
  const mp = P[me];
  dots.visible = mp.charging; ret.material.opacity = mp.charging ? 0.95 : 0;
  if (mp.charging) {
    const o = foe(mp), p0 = handOf(mp), v = solve(p0, o.x, mp.aimY, mp.aimZ, isCoop() ? 12 + 12 * mp.power : speedOf(mp)), T = Math.hypot(o.x - p0.x, mp.aimZ - p0.z) / Math.hypot(v.x, v.z) * 0.6;
    for (let i = 0; i < DOTS; i++) { const t = T * (i + 1.5) / DOTS; dotPos.setXYZ(i, p0.x + v.x * t, Math.max(0.05, p0.y + v.y * t - 0.5 * G * t * t), p0.z + v.z * t); } dotPos.needsUpdate = true;
    ret.position.set(o.x, mp.aimY, mp.aimZ); ret.scale.setScalar(0.045 * cam.position.distanceTo(ret.position)); ret.material.color.setHSL(0.14 - 0.14 * mp.power, 1, 0.5);
  }
  $('#bthrow').classList.toggle('hurry', mp.hasBall && mp.holdT > SHOT - 3.5);
  const hot = ball.fire && ball.state === 'flying';
  ballMesh.material.emissive.set(hot ? 0xff3300 : 0); trail.forEach(m => m.material.color.set(hot ? 0xff5a1f : 0xffffff));
  $('#pow').style.setProperty('--p', mp.charging ? mp.power : 0);
  // stars
  stars.forEach(s => { if (s.t > 0) { s.t -= rdt; s.v.y -= 9 * rdt; s.m.position.addScaledVector(s.v, rdt); s.m.rotation.y += rdt * 8; s.m.material.opacity = Math.min(1, s.t * 2); if (s.t <= 0) s.m.visible = false; } });
  if (mode === 'online') sendState(rdt);
  updateCam(rdt);
}

// ---------------- lobby ----------------
function showLobby(msg) {
  setInGame(false); $('#lobby').classList.remove('hide');
  $('#lmsg').textContent = msg || '';
}
async function boot() {
  if (me !== 'h' && me !== 'l') { $('#loading').classList.add('hide'); $('#who').classList.remove('hide'); return; }
  $('#lme').textContent = NAME[me];
  $('#loading').classList.add('hide'); busy(true); showLobby('عم نجهّز الملعب…');
  await new Promise(r => setTimeout(r, 60));  // القائمة بتبيّن أول، وبعدين الرسم التقيل
  const t0 = performance.now(); startGL(); gfxRow();
  cam.position.set(-14, 4, 0); cam.lookAt(0, 1, 0);
  const [, h, l] = await Promise.all([buildArena(), loadChar('h'), loadChar('l')]);
  if (!R.soft) applyQuality(); requestAnimationFrame(frame);
  P.h = h; P.l = l; P[me].local = true;
  coop = makeCoop({ P, scene, match, hud, Sfx, NAME, OTHER, act, react, sendEv, solve, handOf, judgeCatch, popVel, me: () => me, solo: () => mode === 'bot', lat: () => net ? net.lat() : 0, refresh: updateHud, end: endCoop,
    burst: (p, y, col) => burst(new THREE.Vector3(p.x, y + (p.y || 0), p.z), col), hurt: () => { shake = 0.5; flash('hitf'); try { navigator.vibrate && navigator.vibrate([60, 40, 120]); } catch (e) {} },
    shake: v => shake = Math.max(shake, v), cheer: v => { arena.userData.cheer.value = v; Sfx.crowd(v); }, camYaw: () => Math.atan2(cam.position.x - camLook.x, cam.position.z - camLook.z) });
  resetPositions('l');
  busy(false); $('#lmsg').textContent = ''; updateHud(); diag('ready ' + Math.round(performance.now() - t0) + 'ms');
  if (room) {
    net = new Net(room, me, sess, {
      st: onState,
      ev: e => onEv(e, false),
      ready: () => lobbyState(),
      online: on => { lobbyState(); if (!on && mode === 'online' && match.on) hud.toast(`${NAME[OTHER(me)]} طلع${OTHER(me) === 'l' ? 'ت' : ''} من اللعبة`, 'bad'); },
    });
  } else $('#bonline').disabled = $('#bcoop').disabled = true;
  lobbyState(); showStats();
}
const busy = v => document.querySelectorAll('#bonline,#bcoop,#bsolo,[data-bot]').forEach(b => b.disabled = v);
function gfxRow() {
  document.querySelectorAll('[data-g]').forEach(b => { b.classList.toggle('sel', +b.dataset.g === GFX.level); b.onclick = () => { store.set('dodge_lock', 1); store.set('dodge_step', 0); saveLevel(+b.dataset.g); disarm(); location.reload(); }; });
  $('#gmsg').textContent = GFX.lost ? 'كروم وقّف الرسومات 3D، فشغّلنالك الرسم البسيط. لترجّعها: سكّر كروم كله وافتحه من جديد.' : '';
}
let iamReady = 0;
function toLobby() {
  coop.stop(); setKind('duel');
  match.on = false; match.over = false; match.pause = true; match.countdown = 0; mode = null; timers = []; slowmo = 1; netWait = false; iamReady = 0; if (net) net.setReady(0);
  $('#end').classList.add('hide'); $('#wait').classList.add('hide'); P[OTHER(me)].local = false;
  resetPositions('l'); showLobby(); lobbyState(); showStats();
}
async function showStats() {
  const t = [];
  const s = net && await net.getStats(); if (s && s.games) t.push(`حمود ${s.h || 0} - ${s.l || 0} لولو`);
  try { const b = JSON.parse(store.get('dodge_bot_' + me)); if (b) t.push(`ضد الكمبيوتر: ${b.w} فوز، ${b.l} خسارة`); } catch (e) {}
  const bw = +(store.get('dodge_coop') || 0); if (bw) t.push(`الروبوتات: خلّصتوا ${bw} من ${WAVES.length} موجات`);
  $('#lstats').textContent = t.join(' · ');
}
function lobbyState() {
  const o = OTHER(me);
  const on = net && net.isOnline();
  const st = $('#lpartner');
  st.innerHTML = on ? `<span class="dot on"></span> ${NAME[o]} موجود${o === 'l' ? 'ة' : ''} هون` : `<span class="dot"></span> ${NAME[o]} مش فاتح${o === 'l' ? 'ة' : ''} اللعبة هلّق`;
  const pr = net && net.partnerReady();
  const want = pr ? pr[0] : '', mineK = iamReady ? iamReady[0] : '';
  $('#bonline').textContent = mineK === 'd' ? `عم نستنى ${NAME[o]}…` : 'ضد بعض ⚔️';
  $('#bcoop').textContent = mineK === 'c' ? `عم نستنى ${NAME[o]}…` : 'سوا ضد الروبوتات 🤖';
  $('#bonline').classList.toggle('hot', want === 'd' && mineK !== 'd'); $('#bcoop').classList.toggle('hot', want === 'c' && mineK !== 'c');
  $('#lmsg').textContent = want && want !== mineK ? `${NAME[o]} ${o === 'h' ? 'جاهز وبيستناك' : 'جاهزة وبتستناك'}: ${want === 'c' ? 'سوا ضد الروبوتات' : 'ضد بعض'}` : '';
  if (iamReady && pr && want === mineK && on && me === 'h' && !match.on) {
    const rid = pr;
    const first = Math.random() < 0.5 ? 'h' : 'l';
    mode = 'online'; P[o].local = false;
    peerSess = net.partner.sess; peerSeen = 0; evLog = []; evSeq += 1; const e = { n: evSeq, s: sess, t: 'start', d: { first, rid, k: mineK === 'c' ? 'coop' : 'duel' } };
    evLog.push(e); net.send('ev', e); setKind(e.d.k); isCoop() ? startCoop() : startMatch(first);
  }
}
const goOnline = k => { Sfx.unlock(); goFull(); iamReady = k + Math.random().toString(36).slice(2, 9); net && net.setReady(iamReady); lobbyState(); };
$('#bonline').onclick = () => goOnline('d');
$('#bcoop').onclick = () => goOnline('c');
$('#bsolo').onclick = () => { Sfx.unlock(); goFull(); startSolo(); };
function startSolo() { mode = 'bot'; setKind('coop'); P[OTHER(me)].local = true; startCoop(); }
function startBot() { mode = 'bot'; P[OTHER(me)].local = true; Object.assign(bot, { t: 0, hold: 0, plan: null }); startMatch(me); }
document.querySelectorAll('[data-bot]').forEach(b => b.onclick = () => { Sfx.unlock(); goFull(); botLevel = +b.dataset.bot; startBot(); });
$('#bagain').onclick = () => { const m = mode, k = kind; toLobby(); if (m === 'bot') k === 'coop' ? startSolo() : startBot(); else goOnline(k === 'coop' ? 'c' : 'd'); };
$('#bmenu').onclick = $('#bleave').onclick = toLobby;
$('#bhome').onclick = () => { location.href = '../'; };
document.querySelectorAll('[data-who]').forEach(b => b.onclick = () => { me = b.dataset.who; try { localStorage.setItem('mk_me', me); } catch (e) {} $('#who').classList.add('hide'); boot().catch(fail); });
function goFull() {
  const el = document.documentElement;
  try { const r = el.requestFullscreen && el.requestFullscreen({ navigationUI: 'hide' }); if (r && r.then) r.then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => {}); } catch (e) {}
}
window.__dodge = { slower, draw, get pass() { return pass; }, GFX, blobTick, cam, scene, updateCam, act, get arena() { return arena; }, V: THREE.Vector3, get R() { return R; }, goSoft, get turned() { return turned; }, P, ball, match, input, get mode() { return mode; }, get me() { return me; }, get netWait() { return netWait; }, get net() { return net; }, get coop() { return coop; }, get kind() { return kind; }, shoot(id, y, z, pw) { const p = P[id]; giveBall(id); p.power = pw; p.aimY = y; p.aimZ = z; p.act.bones(); doThrow(p); }, toLobby, tick(n, dt = 1 / 60) { for (let i = 0; i < n; i++) update(dt, performance.now()); }, bot, setBot(v) { botLevel = v; } };
function fail(e) { console.error(e); window.__diag && __diag('dodge', String(e && e.message || e)); $('#loading').classList.remove('hide'); $('#loading .card').innerHTML = '<h1>ما زبط التحميل</h1><p>تأكد من النت وجرّب كمان مرة</p><button class="main" onclick="location.reload()">جرّب كمان مرة</button>'; }
layout();
boot().catch(fail);
