// الصورة النهائية: ظل القمر/الشمس، انعكاس البحر، توهّج الضو، أشعة الشمس
import * as THREE from 'three';
import { U, CM, MATS } from './gl.js';
const V3 = THREE.Vector3, FV = 'varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
const pass = (frag, uni) => new THREE.ShaderMaterial({ uniforms: uni, vertexShader: FV, fragmentShader: 'precision highp float; varying vec2 v;' + frag, depthTest: false, depthWrite: false });
// المراحل: 0 بدون شي (جوال ضعيف)، 1 توهّج، 2 + ظلال، 3 + انعكاس البحر
export class FX {
  constructor(ren, scene) {
    this.ren = ren; this.scene = scene; this.k = -1; this.q = -1; this.fr = 0; this.cast = []; this.solids = []; this.hide = [];
    this.quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), null); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.Camera();
    this.lc = new THREE.OrthographicCamera(-15, 15, 15, -15, 1, 140); this.lc.layers.set(2); this.mc = new THREE.PerspectiveCamera();
    // خامة الظل: للشخصيات وللعالم المضغوط
    this.dm = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false });
    const VS = CM + 'attribute vec2 auv; attribute vec4 mis; attribute float lay; varying vec2 vU; flat varying float vL; void main(){ vec3 p=position/128.; float w=mis.w<127.5?mis.w/100.:0.;\n#ifdef USE_INSTANCING\n p=(instanceMatrix*vec4(p,1.)).xyz;\n#endif\n p+=w*(.05+.10*uGust)*vec3(sin(uTime*1.7+p.x*.9+p.z*.5),sin(uTime*2.3+p.x*1.7)*.5,cos(uTime*1.4+p.z*1.1)); vU=auv/1024.; vL=lay; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }';
    const mk = leaf => new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: 'precision highp float; precision highp sampler2DArray; uniform sampler2DArray uTex; varying vec2 vU; flat varying float vL; void main(){ ' + (leaf ? 'if(texture(uTex,vec3(vU,vL)).a<.42) discard; ' : '') + 'gl_FragColor=vec4(1.); }', side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 });
    this.dw = mk(false); this.dl = mk(true);
    const t = () => ({ value: null });
    this.bright = pass('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); vec3 s=texture2D(t,v+o*d).rgb; float m=max(s.r,max(s.g,s.b)); c+=s*s*smoothstep(.74,1.,m); } gl_FragColor=vec4(c*.25,1.); }', { t: t(), d: { value: new THREE.Vector2() } });
    this.blur = pass('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }', { t: t(), d: { value: new THREE.Vector2() } });
    this.rays = pass('uniform sampler2D t; uniform vec3 s; void main(){ vec2 d=(s.xy-v)/14.; vec2 p=v; vec3 c=vec3(0.); float w=1.; for(int i=0;i<14;i++){ p+=d; c+=texture2D(t,p).rgb*w; w*=.91; } gl_FragColor=vec4(texture2D(t,v).rgb+c*vec3(1.1,.86,.62)*.055*s.z*smoothstep(1.1,.0,distance(v,s.xy)),1.); }', { t: t(), s: { value: new V3() } });
    this.fin = pass('uniform sampler2D t,b0,b1,b2; uniform float uT,uD; void main(){ vec3 c=texture2D(t,v).rgb; vec3 g=texture2D(b0,v).rgb*.30+texture2D(b1,v).rgb*.42+texture2D(b2,v).rgb*.55; g*=mix(vec3(1.),vec3(.62,.50,.40),uD); c=1.-(1.-c)*(1.-clamp(g,0.,1.)*.62); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.05); c+=mix(vec3(-.012,-.002,.020),vec3(.022,.006,-.018),smoothstep(.1,.75,l))*(1.-l*.5); vec2 q=v-.5; c*=1.-dot(q,q)*.62; float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); c+=(n-.5)*.022; gl_FragColor=vec4(c,1.); }', { t: t(), b0: t(), b1: t(), b2: t(), uT: { value: 0 }, uD: U.uDay });
    this.sm = this.rt = this.mr = null;
  }
  // stage: المرحلة، q: مستوى الجودة
  set(stage, q) {
    const S = [512, 1024, 2048][q]; this.stage = stage; this.q = q; this.A2C = stage > 0;
    if (!this.sm || this.sm.width !== S) { this.sm && this.sm.dispose(); const d = new THREE.DepthTexture(S, S, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; this.sm = new THREE.WebGLRenderTarget(S, S, { depthTexture: d, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }); U.uSM.value = d; this.ren.initRenderTarget(this.sm); }
    U.uShK.value = 0; U.uRefK.value = 0; for (const m of MATS) { const lo = stage < 1, a = m.leaf && stage > 0; if (!!m.defines.LO !== lo || !!m.defines.A2C !== a) { lo ? m.defines.LO = 1 : delete m.defines.LO; a ? m.defines.A2C = 1 : delete m.defines.A2C; m.alphaToCoverage = a; m.needsUpdate = true; } }
    if (stage < 1) this.free(); else this.size();
  }
  free() { for (const k of ['rt', 'mr']) if (this[k]) { this[k].dispose(); this[k] = null; } if (this.b) { this.b.forEach(p => p.forEach(r => r.dispose())); this.b = null; } }
  size() {
    if (this.stage < 1) return; const c = this.ren.domElement, w = c.width, h = c.height; if (this.rt && this.rt.width === w && this.rt.height === h && !!this.mr === this.stage > 2) return; this.free(); const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: 4 }); this.b = [4, 8, 16].map(k => [0, 1].map(() => new THREE.WebGLRenderTarget(Math.max(2, w / k | 0), Math.max(2, h / k | 0), o)));
    if (this.stage > 2) { const f = [.4, .5, .6][this.q]; this.mr = new THREE.WebGLRenderTarget(w * f | 0, h * f | 0, { ...o, depthBuffer: true }); U.uRef.value = this.mr.texture; }
  }
  draw(m, to) { this.quad.material = m; this.ren.setRenderTarget(to); this.ren.render(this.qs, this.qc); }
  shadow(f) {
    const { lc, ren } = this, D = U.uSunD.value, S = this.sm.width, R = this.q ? 17 : 12; lc.left = lc.bottom = -R; lc.right = lc.top = R; lc.updateProjectionMatrix(); lc.position.copy(f).addScaledVector(D, 60); lc.up.set(0, 1, 0); lc.lookAt(f); lc.updateMatrixWorld();
    const t = 2 * R / S, p = this.o_ ||= new V3(); p.set(0, 0, 0).applyMatrix4(lc.matrixWorldInverse); const dx = Math.round(p.x / t) * t - p.x, dy = Math.round(p.y / t) * t - p.y; lc.translateX(-dx); lc.translateY(-dy); lc.updateMatrixWorld();
    const L = this.cast.concat(this.solids), keep = L.map(m => m.material); L.forEach((m, i) => { m.layers.enable(2); m.material = m.dk === 1 ? this.dm : m.dk === 2 ? [this.dw, this.dl] : this.dw; });
    ren.setRenderTarget(this.sm); ren.clear(); ren.render(this.scene, lc); L.forEach((m, i) => { m.material = keep[i]; });
    U.uSMm.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(lc.projectionMatrix).multiply(lc.matrixWorldInverse); U.uShK.value = 1;
  }
  mirror(cam, water) {
    const m = this.mc, y = cam.position.y, t = this.t_ ||= new V3(), p = this.p_ ||= new THREE.Plane(), c = this.c_ ||= new THREE.Vector4(), q = this.q_ ||= new THREE.Vector4(); cam.getWorldDirection(t); m.position.set(cam.position.x, -y, cam.position.z); m.up.set(0, -1, 0).applyQuaternion(cam.quaternion); m.up.set(0, 1, 0); t.y *= -1; t.add(m.position); m.lookAt(t); m.projectionMatrix.copy(cam.projectionMatrix); m.updateMatrixWorld();
    U.uRefM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    p.setFromNormalAndCoplanarPoint(new V3(0, 1, 0), new V3(0, -.05, 0)).applyMatrix4(m.matrixWorldInverse); c.set(p.normal.x, p.normal.y, p.normal.z, p.constant); const P = m.projectionMatrix, e = P.elements; q.x = (Math.sign(c.x) + e[8]) / e[0]; q.y = (Math.sign(c.y) + e[9]) / e[5]; q.z = -1; q.w = (1 + e[10]) / e[14]; c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1; e[14] = c.w; m.projectionMatrixInverse.copy(P).invert();
    const H = this.hide.concat(water).filter(o => o && o.visible); H.forEach(o => { o.visible = false; }); const uc = U.uCam.value, ky = uc.y; uc.y = -ky; U.uMir.value = 1; this.ren.setRenderTarget(this.mr); this.ren.clear(); this.ren.render(this.scene, m); U.uMir.value = 0; uc.y = ky; H.forEach(o => { o.visible = true; });
  }
  render(cam, focus, water, sea) {
    const r = this.ren; this.fr++; if (this.stage < 1) { r.setRenderTarget(null); r.render(this.scene, cam); return; }
    const ai = r.info.autoReset; r.info.autoReset = false; r.info.reset();
    if (this.stage > 1) this.shadow(focus); if (this.stage > 2) { if (sea) { if (this.fr & 1 || this.q > 1 || U.uRefK.value < .01) this.mirror(cam, water); U.uRefK.value = 1; } else U.uRefK.value = 0; }
    r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, cam);
    const B = this.b; this.bright.uniforms.t.value = this.rt.texture; this.bright.uniforms.d.value.set(1 / this.rt.width, 1 / this.rt.height); this.draw(this.bright, B[0][0]);
    // أشعة من الشمس وقت الشروق
    const D = U.uSunD.value, y = .42 + (.13 - .42) * U.uDay.value, s = this.s_ ||= new V3(); s.set(D.x, y, D.z).normalize().multiplyScalar(400).add(cam.position); const fw = this.f_ ||= new V3(); cam.getWorldDirection(fw); const fc = fw.dot(this.n_ ||= new V3().set(D.x, y, D.z).normalize()); s.project(cam); let src = B[0][0]; if (fc > .25) { const u = this.rays.uniforms; u.t.value = src.texture; u.s.value.set(s.x * .5 + .5, s.y * .5 + .5, Math.min(1, (fc - .25) * 2) * (.25 + .95 * U.uDay.value)); this.draw(this.rays, B[0][1]); src = B[0][1]; }
    for (let i = 0; i < 3; i++) { const [a, b] = B[i], u = this.blur.uniforms; const T = src === b ? a : b; u.t.value = src.texture; u.d.value.set(1 / b.width, 0); this.draw(this.blur, T); const Z = T === b ? a : b; u.t.value = T.texture; u.d.value.set(0, 1 / b.height); this.draw(this.blur, Z); this.fin.uniforms['b' + i].value = Z.texture; src = Z; if (i < 2) { /* المستوى التالي بيقرا من هاد */ } }
    this.fin.uniforms.t.value = this.rt.texture; this.fin.uniforms.uT.value = this.fr % 64; this.draw(this.fin, null); r.info.autoReset = ai;
  }
}
