// اللاعب: جسم حقيقي + حركات مسجّلة، بطبقتين (رجلين / جسم فوق) عشان يركض وهو بيشحن الرمية
import * as THREE from 'three';
const LOW = /^(pelvis|thigh_|calf_|foot_|ball_|spine_01)/;
const RUN_V = 3.57, SIDE_V = 2.8;              // سرعة الحركة الأصلية بالمتر
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const CAPS = [['pelvis', 'spine_03', .17], ['spine_03', 'neck_01', .19], ['neck_01', 'head', .1], ['head', '', .14], ['thigh_l', 'calf_l', .1], ['calf_l', 'foot_l', .075], ['foot_l', 'ball_l', .06], ['thigh_r', 'calf_r', .1], ['calf_r', 'foot_r', .075], ['foot_r', 'ball_r', .06], ['upperarm_l', 'lowerarm_l', .06], ['lowerarm_l', 'hand_l', .055], ['upperarm_r', 'lowerarm_r', .06], ['lowerarm_r', 'hand_r', .055]];

export class Actor {
  constructor(g) {
    this.o = g.scene; this.b = {}; this.o.traverse(n => { if (n.isBone) this.b[n.name] = n; });
    this.real = !!this.b.pelvis; this.mixer = new THREE.AnimationMixer(this.o); this.A = {}; this.w = {}; this.ph = Math.random(); this.t = Math.random() * 3;
    for (const c of g.animations) {
      const mk = low => { const k = new THREE.AnimationClip(c.name + (low ? 'L' : 'U'), c.duration, c.tracks.filter(t => LOW.test(t.name) === low)); const a = this.mixer.clipAction(k); a.play(); a.setEffectiveWeight(0); return a; };
      this.A[c.name] = { L: mk(true), U: mk(false), d: c.duration };
    }
    this.shot = null; this.o1 = 0; this.ch = 0; this.saved = []; this.flT = 0; this.flD = new THREE.Vector3(); this.look = 0; this.lookP = 0; this.fresh = false; this.cur = 'idle';
  }
  // حركة لمرة وحدة. to: وين تخلص، hold: تضل واقفة على آخرها
  play(name, { rate = 1, from = 0, to = 1, hold = false } = {}) { const a = this.A[name]; if (!a) return 0; this.shot = { name, t: from * a.d, end: to * a.d, rate, hold }; this.cur = name; return (to - from) * a.d / rate; }
  stop() { this.shot = null; }
  flinch(dir, k = 1) { this.flT = 0.45; this.flK = k; this.flD.copy(dir).setY(0).normalize(); }
  set(name, wl, wu, time) { const a = this.A[name]; if (!a) return; a.L.enabled = wl > 0.004; a.U.enabled = wu > 0.004; a.L.setEffectiveWeight(wl); a.U.setEffectiveWeight(wu); a.L.time = a.U.time = Math.max(0, Math.min(a.d - 1e-3, time)); }
  update(dt, S) {                              // S: f/r سرعة لقدام ولليمين، charge قوة الشحن أو -1، pose وضعية ثابتة، look زاوية الراس
    this.fresh = false; if (!this.real) return;
    for (const [b, q] of this.saved) b.quaternion.copy(q); this.saved.length = 0;
    const s = Math.hypot(S.f, S.r), m = Math.min(1, s / 1.4), af = Math.abs(S.f), ar = Math.abs(S.r), sum = af + ar || 1, T = {};
    if (S.pose) T[S.pose] = 1; else { T.idle = 1 - m; T.run = m * af / sum; T[S.r >= 0 ? 'sideR' : 'sideL'] = m * ar / sum; }
    let tot = 0; const k = 1 - Math.exp(-13 * dt);
    for (const n of ['idle', 'run', 'sideL', 'sideR', 'win', 'sad']) { const w = this.w[n] = (this.w[n] || 0) + ((T[n] || 0) - (this.w[n] || 0)) * k; tot += w; }
    this.t += dt; this.ph += dt * (af / RUN_V * (S.f < 0 ? -1 : 1) * (af / sum) / 0.733 + ar / SIDE_V * (ar / sum) / 0.6); const ph = ((this.ph % 1) + 1) % 1;
    const sh = this.shot; if (sh) { sh.t += dt * sh.rate; if (sh.t >= sh.end) { if (sh.hold) sh.t = sh.end; else this.shot = null; } }
    this.o1 += ((this.shot ? 1 : 0) - this.o1) * (1 - Math.exp(-(this.shot ? 24 : 9) * dt)); if (this.shot) this.last = { ...this.shot };
    this.ch += ((S.charge >= 0 ? 1 : 0) - this.ch) * (1 - Math.exp(-(S.charge >= 0 ? 14 : 30) * dt));
    const o = this.last ? this.o1 : 0, c = this.ch * (1 - o);
    for (const n in this.A) {
      const w = (this.w[n] || 0) / (tot || 1), a = this.A[n]; let l = w * (1 - o), u = w * (1 - o) * (1 - this.ch), t = 0;
      if (n === 'idle' || n === 'win' || n === 'sad') t = this.t % a.d; else if (n === 'run' || n === 'sideL' || n === 'sideR') t = ph * a.d;
      if (n === 'windup') { u += c; t = Math.max(0, S.charge) * a.d; if (S.charge < 0) t = a.d; }
      if (this.last && this.last.name === n && o > 0.004) { if (w > 0.3 && o < 0.5) continue; l += o; u += o; t = this.last.t; }
      this.set(n, l, u, t);
    }
    this.mixer.update(0);
    // رد فعل الضربة، والراس بيلحق الطابة
    if (this.flT > 0) { this.flT -= dt; const e = Math.sin(Math.max(0, this.flT) / 0.45 * Math.PI) * 0.42 * this.flK; v1.crossVectors(Y, this.flD).normalize(); this.o.updateMatrixWorld(true); this.twist('spine_01', v1, e * 0.5); this.twist('spine_03', v1, e); this.twist('head', v1, -e * 0.8); }
    this.look += (Math.max(-1, Math.min(1, S.look || 0)) - this.look) * (1 - Math.exp(-9 * dt));
    if (Math.abs(this.look) > 0.03 && o < 0.6) { this.twist('neck_01', Y, this.look * 0.4); this.twist('head', Y, this.look * 0.5); }
  }
  twist(n, axis, a) { const b = this.b[n]; if (!b) return; this.saved.push([b, b.quaternion.clone()]); b.parent.getWorldQuaternion(q1); q2.setFromAxisAngle(axis, a); b.quaternion.premultiply(q1).premultiply(q2).premultiply(q1.invert()); }
  bones() { if (!this.fresh) { this.o.updateMatrixWorld(true); this.fresh = true; } }
  pos(n, out) { this.bones(); return out.setFromMatrixPosition(this.b[n].matrixWorld); }
  hold(out, both) { if (!this.real) { const p = this.o.position, r = this.o.rotation.y; return out.set(p.x + Math.sin(r) * .3 - Math.cos(r) * .35, p.y + 1.15, p.z + Math.cos(r) * .3 + Math.sin(r) * .35); } this.pos('hold_r', out); if (both > 0) out.lerp(this.pos('hold_l', v3), 0.5 * both); return out; }
  // هل الطابة لمست الجسم؟ بيرجع اسم الجزء. الفحص على العظام نفسها
  touch(p, r, low) {
    if (!this.real) { const b = this.o.position, y = Math.max(b.y + .15, Math.min(b.y + (low ? .85 : 1.65), p.y)); return Math.hypot(p.x - b.x, p.y - y, p.z - b.z) < .27 + r ? 'body' : ''; }
    const b = this.o.position; if (Math.hypot(p.x - b.x, p.z - b.z) > 1.3) return '';
    this.bones();
    for (const [a, c, R] of CAPS) {
      v1.setFromMatrixPosition(this.b[a].matrixWorld); if (c) v2.setFromMatrixPosition(this.b[c].matrixWorld); else v2.copy(v1).y += .13;
      const dx = v2.x - v1.x, dy = v2.y - v1.y, dz = v2.z - v1.z, L = dx * dx + dy * dy + dz * dz || 1e-6, t = Math.max(0, Math.min(1, ((p.x - v1.x) * dx + (p.y - v1.y) * dy + (p.z - v1.z) * dz) / L));
      if ((p.x - v1.x - dx * t) ** 2 + (p.y - v1.y - dy * t) ** 2 + (p.z - v1.z - dz * t) ** 2 < (R + r) ** 2) return a;
    }
    return '';
  }
}
// نسخة معكوسة بالأرضية اللامعة، بنفس العظام
export function mirrorOf(root) {
  const out = []; root.traverse(m => { if (m.isMesh) out.push(m); });
  for (const m of out) {
    const mt = m.material.clone(); mt.side = THREE.BackSide; mt.alphaTest = m.material.alphaTest;
    mt.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', 'vec4 wpm = modelMatrix * vec4(transformed, 1.0); wpm.y = -wpm.y; vec4 mvPosition = viewMatrix * wpm; gl_Position = projectionMatrix * mvPosition;'); };
    mt.customProgramCacheKey = () => 'mir';
    let c; if (m.isSkinnedMesh) { c = new THREE.SkinnedMesh(m.geometry, mt); c.bind(m.skeleton, m.bindMatrix); } else c = new THREE.Mesh(m.geometry, mt);
    c.frustumCulled = false; c.userData.mirror = true; m.add(c);
  }
}
