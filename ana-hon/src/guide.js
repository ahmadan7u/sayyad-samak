// الدليل: أسهم ضو عالأرض على طريق حقيقي (نفس تصادم اللاعب)، محسوب شوي شوي حتى ما يثقّل الجوال
import * as THREE from 'three';
import { U } from './gl.js';
const C = 1, N = 13, W_ = 1.7;
export class Guide {
  constructor(scene, PH, W) {
    this.PH = PH; this.W = W; this.path = null; this.job = null; this.age = 0; this.fade = 0; this.o = new THREE.Object3D();
    const g = new THREE.PlaneGeometry(1.1, 1.1).rotateX(Math.PI / 2); this.u = { uG: { value: 0 }, uK: { value: new THREE.Color(1, .75, .35) } };
    this.m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ uniforms: { ...this.u, uTime: U.uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, vertexShader: 'varying float vI; varying vec2 v; void main(){ vI=float(gl_InstanceID); v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: `precision highp float; varying float vI; varying vec2 v; uniform float uG,uTime; uniform vec3 uK; void main(){ vec2 p=vec2(abs(v.x),v.y); float d=max(abs(p.y-.20+p.x*.85)*.76-.085,p.x-.36); float a=1.-smoothstep(-.012,.012,d), b=1.-smoothstep(.02,.10,d); float w=.5+.5*cos(uTime*4.2-vI*.75); gl_FragColor=vec4(mix(vec3(.03,.04,.10),mix(uK,vec3(1.),.05+.25*w),a),uG*max(a,b*.6)*(.75+.25*w)*(1.-vI/${N + 4}.)); }` }), N);
    this.m.frustumCulled = false; this.m.renderOrder = 5; this.m.count = 0; scene.add(this.m);
  }
  ok(x, z, y) {
    const { PH, W } = this, g = PH.ground(x, z, y), on = PH.on; if (g - y > .5 || g < .4) return null; const q = { x, y: g, z }; PH.push(q, .33); if (Math.abs(q.x - x) + Math.abs(q.z - z) > .06) return null;
    if (!on) { const e = .45, a = (W.groundY(x + e, z) - W.groundY(x - e, z)) / .9, b = (W.groundY(x, z + e) - W.groundY(x, z - e)) / .9; if (a * a + b * b > 1) return null; } return g;
  }
  start(p, t, r) { const n = [Math.hypot(p.x - t[0], p.z - t[2]) * W_, 0, 0, p.y, 0, null]; this.job = { sx: p.x, sz: p.z, t: [...t], r, open: [n], best: new Map(), n: 0, near: n, nd: 1e9 }; }
  put(o) { const h = this.job.open; h.push(o); let i = h.length - 1; while (i) { const q = (i - 1) >> 1; if (h[q][0] <= h[i][0]) break; const c = h[i]; h[i] = h[q]; h[q] = c; i = q; } }
  pop() { const h = this.job.open, a = h[0], b = h.pop(); if (h.length) { h[0] = b; let i = 0; for (;;) { const l = 2 * i + 1; let m = i; if (l < h.length && h[l][0] < h[m][0]) m = l; if (l + 1 < h.length && h[l + 1][0] < h[m][0]) m = l + 1; if (m === i) break; const c = h[i]; h[i] = h[m]; h[m] = c; i = m; } } return a; }
  work(ms, cap = 14000) {
    if (!this.job) return; this.PH.nodyn = true; this.work_(ms, cap); this.PH.nodyn = false;
  }
  work_(ms, cap) {
    const J = this.job; const t0 = performance.now(); let k = 0;
    while (J.open.length && J.n < cap) {
      if ((++k & 7) === 0 && performance.now() - t0 > ms) return; J.n++; const o = this.pop(), x = J.sx + o[1] * C, z = J.sz + o[2] * C, d = Math.hypot(x - J.t[0], z - J.t[2]), dd = d + Math.abs(o[3] - J.t[1]) * .8; if (dd < J.nd) { J.nd = dd; J.near = o; }
      if (d < J.r && Math.abs(o[3] - J.t[1]) < 3.2) { J.hit = 1; J.near = o; break; }
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const i = o[1] + a, j = o[2] + b, X = J.sx + i * C, Z = J.sz + j * C, m = this.ok((X + x) / 2, (Z + z) / 2, o[3]); if (m === null) continue; const y = this.ok(X, Z, m); if (y === null) continue; const g = o[4] + Math.hypot(a, b) * C + (o[3] - y > .6 ? 4 : 0), key = (i + 500) * 1e6 + (j + 500) * 100 + Math.round(y / 2.5); const q = J.best.get(key); if (q !== undefined && q <= g) continue; J.best.set(key, g); this.put([g + Math.hypot(X - J.t[0], Z - J.t[2]) * W_, i, j, y, g, o]); }
    }
    const r = []; let q = J.near; while (q) { r.unshift([J.sx + q[1] * C, q[3], J.sz + q[2] * C]); q = q[5]; } this.path = r; this.hit = !!J.hit; this.tried = J.n; this.job = null;
  }
  up(dt, p, t, r, col, on) {
    this.age += dt; const T = this.T; if (on && t && (!T || Math.hypot(T[0] - t[0], T[2] - t[2]) > 1.5 || Math.abs(T[1] - t[1]) > 2)) { this.T = [...t]; this.path = null; this.job = null; this.age = 99; }
    let bi = 0, bd = 1e9; const L = this.path; if (L) for (let i = 0; i < L.length; i++) { const d = Math.hypot(L[i][0] - p.x, L[i][2] - p.z) + Math.abs(L[i][1] - p.y) * .5; if (d < bd) { bd = d; bi = i; } }
    if (on && t && !this.job && p.gr && (this.age > 7 || (bd > 3.5 && this.age > 1))) { this.age = 0; this.start(p, t, r); }
    this.work(2.2); const show = on && t && this.path && bd < 7; this.fade += ((show ? 1 : 0) - this.fade) * Math.min(1, dt * 5); this.u.uG.value = this.fade; this.m.visible = this.fade > .02; if (!this.m.visible || !this.path) return; this.u.uK.value.setRGB(...col);
    let n = 0, i = bi + 1; for (; i < this.path.length - 1 && n < N; i++) { const a = this.path[Math.max(0, i - 1)], b = this.path[i], c = this.path[i + 1], d = Math.hypot(b[0] - p.x, b[2] - p.z); if (d < 1.2) continue; const x = (a[0] + b[0] * 2 + c[0]) / 4, z = (a[2] + b[2] * 2 + c[2]) / 4, y = this.PH.ground(x, z, b[1] + .3) + .13, y2 = c[1], h = Math.hypot(c[0] - a[0], c[2] - a[2]) || 1; this.o.position.set(x, y, z); this.o.rotation.set(-Math.atan2(y2 - a[1], h), Math.atan2(c[0] - a[0], c[2] - a[2]), 0, 'YXZ'); this.o.updateMatrix(); this.m.setMatrixAt(n++, this.o.matrix); }
    this.m.count = n; this.m.instanceMatrix.needsUpdate = true;
  }
}
