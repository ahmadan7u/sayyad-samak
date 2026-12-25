// حمود ولولو: جسم وحركات مسجّلة، عباية بفيزيا قماش، قنديل باليد
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { U, LIGHT, CM } from './gl.js';
const LOW = /^(pelvis|thigh_|calf_|foot_|ball_|spine_01)/, Y = new THREE.Vector3(0, 1, 0);
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), a3 = new THREE.Vector3(), a4 = new THREE.Vector3();
const SV = `#include <common>
#include <skinning_pars_vertex>
varying vec3 vP,vN; varying vec2 vU; void main(){
#include <skinbase_vertex>
 vec3 objectNormal=normal;
#include <skinnormal_vertex>
 vec3 transformed=position;
#include <skinning_vertex>
 vN=normalize(mat3(modelMatrix)*objectNormal); vP=(modelMatrix*vec4(transformed,1.)).xyz; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const CF = `uniform sampler2D map; varying vec3 vP,vN; varying vec2 vU; uniform float uSelf;
void main(){ vec4 t=texture2D(map,vU);
#ifdef CUT
 if(t.a<.45) discard;
#endif
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(uCam-vP); vec3 a=t.rgb*t.rgb; float sk=smoothstep(.10,.30,a.r-a.b)*smoothstep(.12,.3,a.r)*step(a.b*.8,a.g); // جلد
 float sh=shad(vP+uSunD*.05,N),nl=clamp(dot(N,uSunD)*.9+.1,0.,1.); vec3 wr=vec3(clamp(dot(N,uSunD)*.6+.4,0.,1.),nl,nl);
 vec3 L=mix(uGnd,uSky,N.y*.5+.5)*1.1+uSun*mix(vec3(nl),wr,sk*.7)*sh*.9; vec3 l1=lan(uLH,CH,N,vP),l2=lan(uLL,CL,N,vP); L+=min(l1,vec3(1.3))*.6+min(l2,vec3(1.3))*.6;
 float ro=mix(.72,.46,sk); vec3 c=a*L+(lans(uLH,CH,N,V,vP,ro)+lans(uLL,CL,N,V,vP,ro))*.22+uSun*min(spc(N,V,uSunD,ro),1.2)*nl*sh*.4;
 float r=pow(1.-max(dot(N,V),0.),3.); c+=r*(uSky*.8+uGlow*.4+uSun*.30*clamp(dot(N,uSunD)+.2,0.,1.)*sh)*.6;
 c+=sk*a*vec3(1.,.25,.12)*(lan(uLH,CH,-N,vP)*.12+uSun*pow(max(dot(-V,uSunD),0.),3.)*r*.8); // الضو بيخترق طرف الجلد
  gl_FragColor=vec4(tone(fog(c,vP)),1.); }`;
const GF = `uniform sampler2D map; uniform vec3 uCol; uniform float uA; varying vec3 vP,vN; varying vec2 vU;
void main(){ if(texture2D(map,vU).a<.45) discard; vec3 t=texture2D(map,vU).rgb; vec3 V=normalize(uCam-vP); float r=pow(1.-abs(dot(normalize(vN),V)),1.6); float n=vn(vP*4.+vec3(0.,-uTime*.6,0.)); float a=uA*(.30+.75*r)*(.6+.6*n); gl_FragColor=vec4(uCol*(.30+dot(t,vec3(.5))+r*1.1),clamp(a,0.,1.)); }`;
export const G = {};
export async function loadChars(base) { const L = new GLTFLoader(); const [h, l] = await Promise.all(['hamoud', 'lulu'].map(n => L.loadAsync(base + n + '.glb' + (window.__v ? '?v=' + window.__v : '')))); G.h = h; G.l = l; stand(h); stand(l); }
// وقفة مرتاحة: وسط بين خطوتين متعاكستين من المشي (الرجلين بيصيروا مستقيمين) مع نفس خفيف
function stand(g) {
  const o = cloneSk(g.scene), mx = new THREE.AnimationMixer(o), wk = g.animations.find(a => a.name === 'walk'), T = wk.duration, ac = mx.clipAction(wk), B = {}; o.traverse(n => { if (n.isBone) B[n.name] = n; }); ac.play();
  const at = p => { ac.time = (p % 1) * T * .999; mx.update(0); o.updateMatrixWorld(true); }, y = n => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld), low = () => Math.min(y('foot_l').y, y('foot_r').y);
  let bp = 0, bd = 0, gy = 1e9; for (let i = 0; i < 24; i++) { at(i / 24); const d = y('foot_l').distanceTo(y('foot_r')); if (d > bd) { bd = d; bp = i / 24; } gy = Math.min(gy, low()); }
  const S = p => { at(p); const r = {}; for (const n in B) r[n] = [B[n].position.clone(), B[n].quaternion.clone()]; return r; }, a = S(bp), b = S(bp + .5); mx.stopAllAction();
  for (const n in B) { B[n].position.copy(a[n][0]).lerp(b[n][0], .5); B[n].quaternion.copy(a[n][1]).slerp(b[n][1], .5); } o.updateMatrixWorld(true);
  const dy = gy - low(), P = B.pelvis, pw = y('pelvis'); pw.y += dy; P.position.copy(P.parent.worldToLocal(pw)); o.updateMatrixWorld(true);
  const D = 3.6, tr = []; for (const n in B) { const q = B[n].quaternion, k = []; const br = /spine|clavicle/.test(n) ? .014 : 0; for (let i = 0; i <= 8; i++) { const e = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), br * Math.sin(i / 8 * 6.2832)); k.push(...q.clone().multiply(e).toArray()); } const t = [...Array(9)].map((_, i) => i / 8 * D); tr.push(new THREE.QuaternionKeyframeTrack(n + '.quaternion', t, k)); }
  tr.push(new THREE.VectorKeyframeTrack('pelvis.position', [0, D], [...P.position.toArray(), ...P.position.toArray()])); g.animations = g.animations.filter(c => c.name !== 'idle'); g.animations.unshift(new THREE.AnimationClip('idle', D, tr));
}
const smat = (map, cut) => new THREE.ShaderMaterial({ uniforms: { ...U, map: { value: map } }, vertexShader: SV, fragmentShader: CM + LIGHT + CF, defines: cut ? { CUT: 1 } : {}, side: cut ? THREE.DoubleSide : THREE.FrontSide });
export const gmat = (map, col) => new THREE.ShaderMaterial({ uniforms: { ...U, map: { value: map }, uCol: { value: new THREE.Color(...col) }, uA: { value: 1 } }, vertexShader: SV, fragmentShader: CM + LIGHT + GF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
export function cloneSk(root) { const m = new Map(), c = root.clone(true), a = [], b = []; root.traverse(o => a.push(o)); c.traverse(o => b.push(o)); a.forEach((o, i) => m.set(o, b[i])); b.forEach((o, i) => { if (o.isSkinnedMesh) { o.skeleton = new THREE.Skeleton(a[i].skeleton.bones.map(x => m.get(x)), a[i].skeleton.boneInverses); o.bindMatrix.copy(a[i].bindMatrix); o.bindMatrixInverse.copy(a[i].bindMatrixInverse); o.frustumCulled = false; } }); return c; }
export class Actor {
  constructor(scene, who, ghost) {
    const g = G[who]; this.who = who; this.o = cloneSk(g.scene); this.b = {}; this.o.traverse(n => { if (n.isBone) this.b[n.name] = n; if (n.isMesh) { const m = n.material; n.material = ghost ? (this.gm = gmat(m.map, ghost)) : smat(m.map, m.name === 'cut'); n.frustumCulled = false; if (ghost) n.renderOrder = 7; } });
    scene.add(this.o); this.mx = new THREE.AnimationMixer(this.o); this.A = {}; this.w = {}; this.ph = Math.random(); this.t = Math.random() * 3; this.saved = []; this.arm = ghost ? 0 : 1; this.reach = 0; this.sit = 0; this.kneel = 0; this.dn = 0; this.air = 0; this.fr = 0; this.fly = 0; this.lookY = 0;
    for (const c of g.animations) { const mk = low => { const k = new THREE.AnimationClip(c.name + (low ? 'L' : 'U'), c.duration, c.tracks.filter(t => LOW.test(t.name) === low)), a = this.mx.clipAction(k); a.play(); a.setEffectiveWeight(0); return a; }; this.A[c.name] = { L: mk(true), U: mk(false), d: c.duration }; }
  }
  set(n, w, t) { const a = this.A[n]; if (!a) return; for (const k of ['L', 'U']) { a[k].enabled = w > .004; a[k].setEffectiveWeight(w); a[k].time = Math.max(0, Math.min(a.d - 1e-3, t)); } }
  // S: v السرعة, air, down, sit, kneel, reach نقطة لليد الشمال, lamp رفع القنديل
  update(dt, S) {
    for (const [b, q] of this.saved) b.quaternion.copy(q); this.saved.length = 0; if (this.pp) { this.b.pelvis.position.copy(this.pp); this.pp = null; }
    const e = (k, v, s) => this[k] += (v - this[k]) * (1 - Math.exp(-s * dt)); e('air', S.air ? 1 : 0, S.air ? 14 : 10); e('dn', S.down ? 1 : 0, S.down ? 7 : 4); e('sit', S.sit ? 1 : 0, 6); e('kneel', S.kneel ? 1 : 0, 8); e('arm', S.lamp ?? 1, 7); e('reach', S.reach ? 1 : 0, 8);
    const v = S.v || 0, T = {}; const m = Math.min(1, v / .8), r = Math.max(0, Math.min(1, (v - 1.5) / 1.4)); T.idle = 1 - m; T.walk = m * (1 - r); T.run = m * r; let tot = 0; const k = 1 - Math.exp(-11 * dt);
    for (const n of ['idle', 'walk', 'run']) { const w = this.w[n] = (this.w[n] || 0) + (T[n] - (this.w[n] || 0)) * k; tot += w; }
    this.t += dt; const rate = v < 1.6 ? v / 1.26 / 1.133 : v / 3.57 / .733; this.ph = (this.ph + dt * rate) % 1;
    const fl = this.dn, jp = this.air * (1 - fl), kn = this.kneel * (1 - fl) * (1 - jp), sd = this.sit * (1 - fl), bs = Math.max(0, 1 - fl - jp - kn);
    for (const n in this.A) { let w = (this.w[n] || 0) / (tot || 1) * bs, t = n === 'idle' ? this.t % this.A[n].d : this.ph * this.A[n].d; if (n === 'jump') { w = jp; t = .42 * this.A[n].d; } if (n === 'fall') { w = fl; t = this.A[n].d * Math.min(1, .35 + fl * .65); } if (n === 'duck') { w = kn; t = .5 * this.A[n].d; } if (n === 'win' && S.win) { w = 1; t = this.t % this.A[n].d; } this.set(n, w, t); }
    this.mx.update(0); this.o.updateMatrixWorld(true);
    const yaw = this.o.rotation.y, fx = Math.sin(yaw), fz = Math.cos(yaw);     // يمين الشخصية = -x المحلي
    const D = (o, f, s, u) => o.set(fx * f - fz * s, u, fz * f + fx * s).normalize();
    if (sd > .02) { const p = this.b.pelvis; this.pp = p.position.clone(); a1.set(0, -(S.sitH ?? .40) * sd, 0); p.parent.updateMatrixWorld(); q1.setFromRotationMatrix(p.parent.matrixWorld).invert(); p.position.add(a1.applyQuaternion(q1)); this.o.updateMatrixWorld(true); for (const s of ['l', 'r']) { const k = s === 'l' ? -.12 : .12; this.aim('thigh_' + s, 'calf_' + s, D(a4, 1, k, -.05), sd); this.aim('calf_' + s, 'foot_' + s, D(a4, .12, k * .3, -1), sd); } }
    e('fly', S.fly ? 1 : 0, 6); if (this.fly > .02) { const w = this.fly * (1 - fl), f = Math.sin(this.t * 2.2) * .06 + (S.flap || 0) * .7; this.aim('upperarm_l', 'lowerarm_l', D(a4, .10, -1, .12 - f), w * (1 - this.reach)); this.aim('lowerarm_l', 'hand_l', D(a4, .02, -1, -.02 - f * 1.2), w * (1 - this.reach)); for (const s of ['l', 'r']) { const k = (s === 'l' ? -.10 : .10), t = Math.sin(this.t * 2.6 + (s === 'l' ? 0 : 1.8)) * .10; this.aim('thigh_' + s, 'calf_' + s, D(a4, -.25 + t - (S.pitch || 0) * .9, k, -1 + (S.pitch || 0) * .55), w); this.aim('calf_' + s, 'foot_' + s, D(a4, -.55 - (S.pitch || 0) * .9, k * .5, -.85 + (S.pitch || 0) * .55), w); } }
    const up = this.arm * (1 - fl * .9); if (up > .01) { const sw = Math.sin(this.ph * 6.28) * .06 * m; this.aim('upperarm_r', 'lowerarm_r', D(a4, .62, .50, -.55 + sw), up); this.aim('lowerarm_r', 'hand_r', D(a4, .86, .10, .42 + sw * 2 + (S.flare ? .5 : 0)), up); }
    if (this.reach > .01) { if (S.reach) (this.rp ||= new THREE.Vector3()).copy(S.reach); this.bp('upperarm_l', a3); a4.copy(this.rp).sub(a3).normalize(); this.aim('upperarm_l', 'lowerarm_l', a4, this.reach); this.aim('lowerarm_l', 'hand_l', a4, this.reach); }
    this.lookY += (Math.max(-1, Math.min(1, S.look || 0)) - this.lookY) * (1 - Math.exp(-6 * dt)); if (Math.abs(this.lookY) > .03 && !S.down) { this.twist('neck_01', Y, this.lookY * .4); this.twist('head', Y, this.lookY * .45); }
  }
  bp(n, o) { return o.setFromMatrixPosition(this.b[n].matrixWorld); }
  aim(n, c, dir, w) { const b = this.b[n]; this.bp(n, a1); this.bp(c, a2).sub(a1).normalize(); q2.setFromUnitVectors(a2, dir); q1.identity(); q2.copy(q1.slerp(q2, w)); this.rot(b, q2); }
  twist(n, ax, a) { q2.setFromAxisAngle(ax, a); this.rot(this.b[n], q2); }
  rot(b, q) { this.saved.push([b, b.quaternion.clone()]); const p = new THREE.Quaternion(); p.setFromRotationMatrix(b.parent.matrixWorld); const pi = p.clone().invert(); b.quaternion.premultiply(p).premultiply(q).premultiply(pi); b.updateWorldMatrix(false, true); }
}
// عباية: شبكة نقاط بتتحرك مع الحركة والهوا
const CX = 7, CY = 9;
export class Cape {
  constructor(scene, who) {
    this.who = who; const n = CX * CY; this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.first = true; this.L = who === 'h' ? .118 : .112; this.Wd = who === 'h' ? .40 : .36;
    const g = this.g = new THREE.BufferGeometry(), uv = [], ix = []; for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) uv.push(i / (CX - 1), j / (CY - 1)); for (let j = 0; j < CY - 1; j++) for (let i = 0; i < CX - 1; i++) { const a = j * CX + i; ix.push(a, a + CX, a + 1, a + 1, a + CX, a + CX + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const c = who === 'h' ? [.15, .075, .03] : [.21, .014, .03];
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uC: { value: new THREE.Color(...c) } }, vertexShader: `varying vec3 vP,vN; varying vec2 vU; void main(){ vP=position; vN=normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, fragmentShader: CM + LIGHT + `uniform sampler2DArray uTex; uniform vec3 uC; varying vec3 vP,vN; varying vec2 vU;
    void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 a=uC*(.8+.4*vn(vec3(vU*vec2(90.,160.),1.))); float hem=step(.74,vU.y)*step(vU.y,.975); vec3 t=texture(uTex,vec3(vU.x*2.,(vU.y-.74)/.235*.44+.02,11.)).rgb; a=mix(a,t*t*1.3,hem); float sd=step(vU.x,.05)+step(.95,vU.x); a=mix(a,vec3(.62,.33,.08),clamp(sd,0.,1.)*(1.-hem)); if(!gl_FrontFacing) a*=.55; vec3 V=normalize(uCam-vP); float th=vn(vec3(vU*vec2(150.,260.),3.)); N=normalize(N+(vec3(vn(vP*38.),vn(vP*38.+9.),vn(vP*38.+19.))-.5)*.30); float sh=shad(vP+uSunD*.05,N),nl=clamp(dot(N,uSunD)*.9+.1,0.,1.),bk=clamp(-dot(N,uSunD),0.,1.);
     vec3 L=mix(uGnd,uSky,N.y*.5+.5)*1.1+uSun*(nl*.75+bk*vec3(.75,.42,.25)*.6)*sh+(lan(uLH,CH,-N,vP)+lan(uLL,CL,-N,vP))*vec3(.55,.35,.22)*.16+min(lan(uLH,CH,N,vP),vec3(.7))*.5+min(lan(uLL,CL,N,vP),vec3(.7))*.5; vec3 c=a*L*(.86+.28*th)+pow(1.-abs(dot(N,V)),3.)*(uSky*.35+uSun*.18*sh); gl_FragColor=vec4(tone(fog(c,vP)),1.); }` })); this.m.frustumCulled = false; scene.add(this.m);
  }
  update(dt, A, vel, wind) {
    const p = this.p, q = this.q, o = A.o, yaw = o.rotation.y, fx = Math.sin(yaw), fz = Math.cos(yaw), sl = A.bp('upperarm_l', new THREE.Vector3()), sr = A.bp('upperarm_r', new THREE.Vector3()), nk = A.bp('neck_01', new THREE.Vector3()), pv = A.bp('pelvis', new THREE.Vector3()), s3 = A.bp('spine_03', new THREE.Vector3());
    const pin = []; for (let i = 0; i < CX; i++) { const u = i / (CX - 1) * 2 - 1, e = Math.abs(u); const a = u < 0 ? sl : sr; pin.push([nk.x + (a.x - nk.x) * e * .92 - fx * (.115 - .05 * e), nk.y - .015 - e * e * .02 + (a.y + .055 - nk.y) * e * .5, nk.z + (a.z - nk.z) * e * .92 - fz * (.115 - .05 * e)]); }
    const n = CX * CY, bad = this.first || Math.hypot(p[0] - pin[0][0], p[1] - pin[0][1], p[2] - pin[0][2]) > 2; if (bad) { this.first = false; for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) { const k = (j * CX + i) * 3; p[k] = q[k] = pin[i][0] - fx * j * .02; p[k + 1] = q[k + 1] = pin[i][1] - j * this.L; p[k + 2] = q[k + 2] = pin[i][2] - fz * j * .02; } }
    const st = Math.min(3, Math.max(1, Math.round(dt * 60))), h = Math.min(dt, .05) / st, t = U.uTime.value, fy = A.fly || 0, ax = s3.x - pv.x, ay = s3.y - pv.y, az = s3.z - pv.z, al = Math.hypot(ax, ay, az) || 1, hf = (ax * fx + az * fz) / al, ux = -fx * ay / al, uy = hf, uz = -fz * ay / al, Gv = 7.5 * (1 - fy * .8); // لما بيطير: القماش بينفرد فوق الضهر
    for (let s = 0; s < st; s++) {
      for (let k = CX * 3; k < n * 3; k += 3) { const g = Math.sin(t * 2.1 + p[k] * 1.3 + p[k + 1] * 2) * .5 + .5, w = wind * g; const vx = (p[k] - q[k]) * .965, vy = (p[k + 1] - q[k + 1]) * .965, vz = (p[k + 2] - q[k + 2]) * .965; q[k] = p[k]; q[k + 1] = p[k + 1]; q[k + 2] = p[k + 2]; p[k] += vx + (-w * 1.6) * h * h; p[k + 1] += vy - Gv * h * h; p[k + 2] += vz + (-w * 1.0 + Math.cos(t * 3 + k) * .3 * wind) * h * h; }
      for (let i = 0; i < CX; i++) { p[i * 3] = pin[i][0]; p[i * 3 + 1] = pin[i][1]; p[i * 3 + 2] = pin[i][2]; }
      for (let it = 0; it < 4; it++) {
        const C = (a, b, l, wa) => { a *= 3; b *= 3; const dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], d = Math.hypot(dx, dy, dz) || 1e-6, f = (d - l) / d; p[a] += dx * f * wa; p[a + 1] += dy * f * wa; p[a + 2] += dz * f * wa; p[b] -= dx * f * (1 - wa); p[b + 1] -= dy * f * (1 - wa); p[b + 2] -= dz * f * (1 - wa); };
        for (let j = 1; j < CY; j++) for (let i = 0; i < CX; i++) { const k = j * CX + i; C(k - CX, k, this.L, j === 1 ? 0 : .5); if (i) C(k - 1, k, (this.Wd * (1 + j * .055)) / (CX - 1) * (1.12 + fy * .55), .5); }
        for (let k = CX * 3; k < n * 3; k += 3) { // الجسم: ما بتدخل فيه
          if (fy > .4) { const f = .17 + .05 * Math.sin(t * 9 + k) - ((p[k] - pv.x) * ux + (p[k + 1] - pv.y) * uy + (p[k + 2] - pv.z) * uz); if (f > 0) { p[k] += ux * f * .7; p[k + 1] += uy * f * .7; p[k + 2] += uz * f * .7; } const o_ = ((k / 3) % CX) / (CX - 1) * 2 - 1, rw = Math.floor(k / 3 / CX), sx = sr.x - sl.x, sz = sr.z - sl.z, sn = Math.hypot(sx, sz) || 1, e = o_ * .0016 * rw * fy; p[k] += sx / sn * e; p[k + 2] += sz / sn * e; continue; }
          const y = p[k + 1], T = Math.max(0, Math.min(1, (y - pv.y) / Math.max(.1, s3.y - pv.y))), cx = pv.x + (s3.x - pv.x) * T, cz = pv.z + (s3.z - pv.z) * T, r = y < pv.y ? .20 : .19; let dx = p[k] - cx, dz = p[k + 2] - cz; const bk = -(dx * fx + dz * fz); if (bk < r) { const f = r - bk; p[k] -= fx * f * .8; p[k + 2] -= fz * f * .8; }
          const gy = o.position.y + .06; if (p[k + 1] < gy) p[k + 1] = gy;
        }
      }
    }
    this.g.attributes.position.array.set(p); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals();
  }
}
// القنديل
export function makeLantern(scene, who) {
  const g = new THREE.Group(), gold = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vN,vP; void main(){ vN=normalize(mat3(modelMatrix)*normal); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, fragmentShader: CM + LIGHT + `varying vec3 vN,vP; void main(){ vec3 N=normalize(vN),V=normalize(uCam-vP); float f=pow(1.-max(dot(N,V),0.),2.); vec3 c=vec3(.38,.22,.08)*(uSky*1.4+uSun*max(dot(N,uSunD),0.)+.10)+vec3(.9,.6,.25)*f*.35; gl_FragColor=vec4(tone(c),1.); }` });
  const gc = who === 'h' ? [1.0, .62, .22] : [.45, .85, 1.0]; const glass = new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(...gc) }, uI: { value: 1 }, uTime: U.uTime }, vertexShader: `varying vec3 vN,vP,vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vP=position; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`, fragmentShader: `precision highp float; uniform vec3 uC; uniform float uI,uTime; varying vec3 vN,vP,vW; void main(){ vec3 V=normalize(cameraPosition-vW); float k=pow(max(dot(normalize(vN),V),0.),1.5); vec3 c=mix(uC*.7,mix(uC,vec3(1.),.75)*1.25,k*(.85+.15*sin(uTime*11.+vP.y*20.))); gl_FragColor=vec4(mix(vec3(.05,.05,.07),c,clamp(uI,0.,1.)),1.); }` });
  const L = (p, m, s = 8) => { const x = new THREE.Mesh(new THREE.LatheGeometry(p.map(a => new THREE.Vector2(...a)), s), m); g.add(x); return x; };
  L([[0, -.30], [.075, -.30], [.085, -.275], [.06, -.262]], gold); L([[.05, -.262], [.075, -.22], [.078, -.15], [.055, -.10]], glass); L([[.065, -.105], [.078, -.09], [.05, -.05], [.014, -.03], [.014, -.012], [0, -.01]], gold);
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.0045, .0045, .17, 4), gold); const a = i * Math.PI / 2 + .4; b.position.set(Math.cos(a) * .078, -.185, Math.sin(a) * .078); g.add(b); } const r = new THREE.Mesh(new THREE.TorusGeometry(.03, .005, 5, 12), gold); r.position.y = .012; g.add(r);
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(.18, 'rgba(255,255,255,.32)'); q.addColorStop(.5, 'rgba(255,255,255,.07)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color: new THREE.Color(...gc), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.position.y = -.18; s.scale.setScalar(1.3); s.renderOrder = 8; g.add(s); scene.add(g); g.userData = { glass, s, sw: 0, sv: 0 };
  g.up = (dt, hand, I, vx) => { g.position.copy(hand); const u = g.userData; u.sv += (-u.sw * 38 - u.sv * 3 - vx * .9) * dt; u.sw = Math.max(-.6, Math.min(.6, u.sw + u.sv * dt)); g.rotation.set(u.sw, 0, u.sw * .4); glass.uniforms.uI.value = I; s.material.opacity = Math.min(1, I * .75); s.scale.setScalar(.7 + Math.min(1.6, I) * .75); };
  return g;
}
