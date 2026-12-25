// أغراض بتندفع (صناديق وجرار) وغبار وشقف: فيزيا بسيطة عند اللي بيدفش، والموقع بيروح للجوال التاني
import * as THREE from 'three';
import { worldMat, U } from './gl.js';
import { wm } from './props.js';
export class Things {
  constructor(scene, list, PH, W) {
    this.PH = PH; this.W = W; this.L = list.map(([k, x, y, z, s, yaw], i) => { const h = k ? s * .82 : s, r = k ? s * .3 : s / 2; const o = { i, k, x, y, z, s, h, r, yaw, home: [x, y, z, yaw], vx: 0, vz: 0, vy: 0, w: 0, tx: 0, tz: 0, off: 0, st: 0, sent: 0 }; o.c = k ? { cyl: 1, x, z, r, y0: y, y1: y + h } : { x, y: y + h / 2, z, hx: s / 2, hy: h / 2, hz: s / 2, c: Math.cos(yaw), s: Math.sin(yaw), k: 0, act: 0, yaw }; o.c.dyn = o; return o; });
    PH.dyn = this.L.map(o => o.c); const mt = worldMat(0), box = wm(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), 6, [1.25, 1.0, .74], .55, 1, .8, .35), jar = wm(new THREE.LatheGeometry([[.12, 0], [.27, .22], [.30, .42], [.2, .66], [.12, .74], [.16, .82], [.1, .80]].map(a => new THREE.Vector2(...a)), 12), 1, [.95, .52, .32], .7, 1, .85, .35);
    this.m = [box, jar].map(q => q.geometry || q).map((g, k) => { const n = this.L.filter(o => o.k === k), m = new THREE.InstancedMesh(g, mt, n.length); n.forEach((o, j) => { o.j = j; }); m.frustumCulled = false; scene.add(m); return m; }); this.o3 = new THREE.Object3D(); this.dirty = true;
  }
  sync(o) { const c = o.c; c.x = o.x; c.z = o.z; if (o.off) { c.x = 9999; return; } if (o.k) { c.y0 = o.y; c.y1 = o.y + o.h; } else { c.y = o.y + o.h / 2; c.yaw = o.yaw; c.c = Math.cos(o.yaw); c.s = Math.sin(o.yaw); } }
  reset() { for (const o of this.L) { [o.x, o.y, o.z, o.yaw] = o.home; o.vx = o.vz = o.vy = o.off = 0; this.sync(o); } this.dirty = true; }
  // خبر من الجوال التاني
  net(i, v) { const o = this.L[i]; if (!o) return; if (!v) { if (!o.off) { o.off = 1; this.sync(o); this.dirty = true; this.onbreak && this.onbreak(o); } return; } if (hyp(v[0] - o.x, v[1] - o.y, v[2] - o.z) > .03) { [o.x, o.y, o.z, o.yaw] = v; o.vx = o.vz = 0; this.sync(o); this.dirty = true; } }
  up(dt, ps, send) {
    for (const o of this.L) {
      if (o.off) continue; let on = false; for (const p of ps) { if (p.down || p.sit >= 0) continue; const dx = o.x - p.x, dz = o.z - p.z, d = Math.hypot(dx, dz) || 1e-4; if (d > o.r * (o.k ? 1 : 1.35) + .42 || p.y > o.y + o.h - .15 || p.y + 1.5 < o.y) continue;
        const into = (p.wx * dx + p.wz * dz) / d; if (into < .4) continue; if (o.k && into > 5) { o.off = 1; this.sync(o); this.dirty = true; this.onbreak && this.onbreak(o); send(o.i, 0); break; }
        const f = o.k ? .75 : .62, k = 1 - Math.exp(-9 * dt); o.vx += (dx / d * into * f - o.vx) * k; o.vz += (dz / d * into * f - o.vz) * k; o.w += (p.wx * dz - p.wz * dx) / d * .5 * dt; on = true; p.shove = .25; }
      if (o.off) continue; const v = Math.hypot(o.vx, o.vz), g = this.gr(o); if (v < .02 && !on && Math.abs(g - o.y) < .02) { if (o.mv) { o.mv = false; send(o.i, this.pack(o)); } o.vx = o.vz = 0; continue; }
      const q = { x: o.x + o.vx * dt, y: o.y, z: o.z + o.vz * dt }, ax = q.x, az = q.z; const c = o.c.x; o.c.x = 9999; this.PH.push(q, o.r); const g2 = this.PH.ground(q.x, q.z, o.y, .1); o.c.x = c;
      if (g2 - o.y > .3) { o.vx = o.vz = 0; } else { if (Math.hypot(q.x - ax, q.z - az) > .002) { o.vx *= .6; o.vz *= .6; } o.x = q.x; o.z = q.z; }
      const gg = this.gr(o); if (gg < o.y - .03) { o.vy -= 12 * dt; o.y = Math.max(gg, o.y + o.vy * dt); } else { o.y += (gg - o.y) * Math.min(1, dt * 14); if (o.vy < -4 && o.k) { o.off = 1; this.onbreak && this.onbreak(o); send(o.i, 0); } o.vy = 0; } if (o.y < -.4) { o.y = -.4 + Math.sin(U.uTime.value) * .02; o.vy = 0; }
      const fr = Math.exp(-(on ? .5 : o.k ? 3 : 6) * dt); o.vx *= fr; o.vz *= fr; o.yaw += o.w * dt * 6; o.w *= Math.exp(-7 * dt); this.sync(o); this.dirty = true; o.mv = true; o.st += dt; if (o.st > .14) { o.st = 0; send(o.i, this.pack(o)); } if (on && v > .3) this.rub = .2;
    }
    if (this.rub > 0) this.rub -= dt;
  }
  gr(o) { const c = o.c.x; o.c.x = 9999; const g = this.PH.ground(o.x, o.z, o.y, .1); o.c.x = c; return g; }
  pack(o) { return [o.x, o.y, o.z, o.yaw].map(v => Math.round(v * 100) / 100); }
  draw() { if (!this.dirty) return; this.dirty = false; for (const o of this.L) { this.o3.position.set(o.x, o.off ? -50 : o.y - .03, o.z); this.o3.rotation.set(0, o.yaw, 0); this.o3.scale.setScalar(o.s); this.o3.updateMatrix(); this.m[o.k].setMatrixAt(o.j, this.o3.matrix); } for (const m of this.m) m.instanceMatrix.needsUpdate = true; }
}
const hyp = Math.hypot;
export class Dust {
  constructor(scene, n = 90) {
    this.n = n; this.i = 0; this.v = new Float32Array(n * 3); this.l = new Float32Array(n); this.g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); this.z = new Float32Array(n);
    this.g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); this.g.setAttribute('c', new THREE.BufferAttribute(this.c, 4)); this.g.setAttribute('s', new THREE.BufferAttribute(this.s, 1)); this.u = { uPx: { value: 1 } };
    this.m = new THREE.Points(this.g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 c; attribute float s; varying vec4 vC; uniform float uPx; void main(){ vC=c; vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(90.,uPx*340.*s/max(.4,-v.z)); }', fragmentShader: 'precision highp float; varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(.5,.1,d)); }' })); this.m.frustumCulled = false; this.m.renderOrder = 7; scene.add(this.m);
  }
  add(x, y, z, vx, vy, vz, s, col, a, life, grav) { const i = this.i = (this.i + 1) % this.n; this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.c.set([...col, a], i * 4); this.s[i] = s; this.l[i] = life; this.z[i] = grav; }
  puff(x, y, z, n, k = 1, col = [.55, .5, .42]) { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + Math.random(), v = (.8 + Math.random()) * k; this.add(x, y + .08, z, Math.cos(a) * v, .3 + Math.random() * .4, Math.sin(a) * v, .16, col, .32, .8, 0); } }
  shards(x, y, z, n) { for (let i = 0; i < n; i++) this.add(x, y + .3, z, (Math.random() - .5) * 4, 1.5 + Math.random() * 2.5, (Math.random() - .5) * 4, .05 + Math.random() * .06, [.55, .3, .18], 1, 1, 9); this.puff(x, y, z, 6, .7, [.6, .42, .3]); }
  up(dt) { let any = false; for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.c[i * 4 + 3] = 0; continue; } any = true; this.l[i] -= dt; const j = i * 3, g = this.z[i]; this.v[j + 1] -= g * dt; for (let k = 0; k < 3; k++) { if (!g) this.v[j + k] *= Math.exp(-2.5 * dt); this.p[j + k] += this.v[j + k] * dt; } if (!g) this.s[i] += dt * .35; this.c[i * 4 + 3] *= Math.exp(-(g ? 1 : 3) * dt); } this.m.visible = any; if (any) for (const k of ['position', 'c', 's']) this.g.attributes[k].needsUpdate = true; }
}
