// الصالة: مبنية ببلندر وإضاءتها محسوبة جوا الصور، فبتطلع حقيقية وخفيفة عالجوال
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GFX } from './gfx.js';
import { U as LK, KEY, wallMat, flatMat, screenMat, floorMat, litMat, glow, beams, dust } from './look.js';

const T = new THREE.TextureLoader();
const load = (u, o = {}) => new Promise((ok, no) => T.load(u, t => { t.colorSpace = o.lin ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.flipY = !!o.flip; t.anisotropy = o.an || 1; if (o.rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; ok(t); }, undefined, () => no(new Error('texture ' + u))));
const text = (draw, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const FONT = '"Segoe UI",Tahoma,"Noto Sans Arabic","DejaVu Sans",sans-serif';
export const COURT = { x: 14, z: 7.5, wallX: 20.4, wallZ: 10.6 };

export async function makeArena(scene, R, tick) {
  const an = Math.min(GFX.level > 0 ? 8 : 4, R.capabilities.getMaxAnisotropy()); let n = 0; const p = q => q.then(v => { tick && tick(++n); return v; });
  const [g, atlas, floorT, crowdT, wood, noise, weave] = await Promise.all([p(new GLTFLoader().loadAsync('./assets/arena.glb')), p(load('./assets/atlas.webp', { an: 2 })), p(load('./assets/floor.webp', { flip: true, an })), p(load('./assets/crowd.webp', { flip: true })), p(load('./assets/wood.webp', { lin: true, rep: true, an: 2 })), load('./assets/noise.webp', { lin: true, rep: true, an: 2 }), load('./assets/weave.webp', { lin: true, rep: true })]);
  LK.wood.value = wood; LK.noise.value = noise; LK.weave.value = weave;
  const root = new THREE.Group(), stat = new THREE.Group(); scene.add(root); root.add(stat);
  const M = {}; g.scene.traverse(m => { if (m.isMesh) M[m.name] = m; });
  const base = wallMat(atlas), vc = flatMat();
  for (const k in M) { const m = new THREE.Mesh(M[k].geometry, k === 'arena' ? base : vc); m.name = k; m.matrixAutoUpdate = false; stat.add(m); M[k] = m; }
  const u = root.userData; u.time = LK.uTime; u.cheer = LK.cheer; u.hoops = [M.hoopL, M.hoopR];

  // شاشات الإعلانات على طول المدرج
  const led = text((x, w, h) => { const q = x.createLinearGradient(0, 0, w, 0); q.addColorStop(0, '#0b2f86'); q.addColorStop(.5, '#a3145a'); q.addColorStop(1, '#0b2f86'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.font = `bold ${h * .6 | 0}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
    ['حمود ♥ لولو', 'صياد السمك', 'يلا يا حمود!', 'يلا يا لولو!'].forEach((t, i) => { x.fillStyle = i % 2 ? '#ffd34d' : '#fff'; x.fillText(t, w * (i + .5) / 4, h * .54); }); x.fillStyle = 'rgba(0,0,0,.16)'; for (let i = 0; i < h; i += 4) x.fillRect(0, i, w, 1); }, 2048, 96);
  led.wrapS = THREE.RepeatWrapping; led.repeat.x = 2; const ledM = screenMat(led, 1.4);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(41, .82), ledM); m.position.set(0, .5, s * 10.66); m.rotation.y = s > 0 ? Math.PI : 0; stat.add(m); }
  // يافطات الفريقين
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.3), screenMat(text((x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, s < 0 ? '#1c62c4' : '#d1306f'); q.addColorStop(1, s < 0 ? '#0d3470' : '#7c1440'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffffff90'; x.lineWidth = 8; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = '#f4f4f8'; x.font = `bold ${h * .5 | 0}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillText(s < 0 ? 'فريق حمود' : 'فريق لولو', w / 2, h * .53); }, 1024, 262), 0.55)); m.position.set(s * 20.42, 6.6, 0); m.rotation.y = -s * Math.PI / 2; stat.add(m); if (s > 0) u.ban = m; }
  // شاشة النتيجة بالنص
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 240; const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace;
  u.score = (hh, lh, hr, lr, msg) => { const x = sc.getContext('2d'), w = 512, h = 240; x.fillStyle = '#070912'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 52px ${FONT}`; x.fillStyle = '#5aa7ff'; x.fillText('حمود', w * .22, 48); x.fillStyle = '#ff6ea8'; x.fillText('لولو', w * .78, 48); x.fillStyle = '#fff'; x.font = `bold 92px ${FONT}`; x.fillText(hr, w * .22, 122); x.fillText(lr, w * .78, 122); x.font = `30px ${FONT}`; x.fillStyle = '#ff4f7f'; x.fillText('♥'.repeat(Math.max(0, hh)), w * .22, 188); x.fillText('♥'.repeat(Math.max(0, lh)), w * .78, 188); x.fillStyle = '#ffd34d'; x.font = `bold 32px ${FONT}`; x.fillText(msg || '', w / 2, 122); st.needsUpdate = true; };
  u.score(3, 3, 0, 0, ''); const sm = screenMat(st, 1.7);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 2.02), sm), a = i * Math.PI / 2; m.position.set(Math.sin(a) * 2.33, 7.8, Math.cos(a) * 2.33); m.rotation.y = a; stat.add(m); }

  // الجمهور: صور لناس حقيقيين (نفس الشخصيات بألوان تانية)، بيوقفوا ويهللوا
  const P = [], C = [], U = [], S = [], I = []; let q = 0, rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  for (const s of [-1, 1]) for (let r = 0; r < 11; r++) for (let x = -19.6; x < 19.7; x += .74) {
    if (Math.abs(((x + 24.5) % 7) - 3.5) < .62 || rnd() < .16) continue; const v = rnd() * 16 | 0, fl = rnd() < .5 ? 1 : -1, sd = rnd(), hs = 1.0 + rnd() * .1, sh = .62 + .3 * (1 - r / 12) + rnd() * .1;
    const cx = x + (rnd() - .5) * .16, cy = .58 + r * .44, cz = s * (11.3 + r * .9);
    for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(cx, cy, cz); C.push(a * .57 * hs * fl, b * 2.28 * hs); U.push((v % 8 + (a + 1) / 2) / 8, 1 - ((v >> 3) * .5 + (1 - b) * .25)); S.push(sd, sh); }
    I.push(q, q + 1, q + 2, q, q + 2, q + 3); q += 4;
  }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); cg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); cg.setAttribute('cn', new THREE.Float32BufferAttribute(C, 2)); cg.setAttribute('sd', new THREE.Float32BufferAttribute(S, 2)); cg.setIndex(I);
  const cm = new THREE.ShaderMaterial({ uniforms: { map: { value: crowdT }, uTime: u.time, cheer: u.cheer }, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 cn; attribute vec2 sd; varying vec2 vUv; varying float vS; varying float vD; varying vec2 vR; uniform float uTime; uniform float cheer;
      void main(){ float up = step(1.0 - clamp(cheer * 1.25, 0.05, 0.96), fract(sd.x * 7.13 + floor(uTime * 1.6 + sd.x * 9.0) * 0.37)); vUv = uv - vec2(0.0, 0.25 * up); vS = sd.y; vR = vec2(cn.x, position.x);
        vec3 w = (modelMatrix * vec4(position, 1.0)).xyz; float sy = modelMatrix[1][1]; vec2 d = normalize(cameraPosition.xz - w.xz + vec2(0.0, 0.0001)); vec3 r = vec3(d.y, 0.0, -d.x);
        w += r * cn.x + vec3(0.0, sy * (cn.y + (0.02 + 0.22 * cheer) * abs(sin(uTime * (5.0 + sd.x * 3.0) + sd.x * 40.0)) * up), 0.0); vD = distance(cameraPosition, w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    // الجمهور بالعتمة، والضو من الملعب بيبيّن أطرافهم
    fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vS; varying float vD; varying vec2 vR; void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard; vec3 k = c.rgb * c.rgb; float eg = 1.0 - smoothstep(0.5, 0.9, texture2D(map, vUv + vec2(0.0, 0.012)).a);
      vec3 tm = mix(vec3(0.45, 0.65, 1.2), vec3(1.2, 0.5, 0.85), smoothstep(-13.0, 13.0, vR.y)); k = mix(vec3(dot(k, vec3(0.33))), k, 0.75) * vS * mix(vec3(0.56), tm * 0.75, 0.2) + tm * eg * 0.05 * vS; float a = 1.0 - exp(-max(vD - 7.0, 0.0) * 0.016); gl_FragColor = vec4(mix(k, mix(vec3(0.030, 0.050, 0.105), vec3(0.082, 0.036, 0.062), smoothstep(-15.0, 15.0, vR.y)), a), 1.0);
#include <colorspace_fragment>
      }` });
  const crowd = new THREE.Mesh(cg, cm); crowd.frustumCulled = false; stat.add(crowd);

  // الأرضية
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(32, 19).rotateX(-Math.PI / 2), floorMat(floorT)); root.add(fl); u.floor = fl;

  // ضو: أساسي دافي من فوق، ضو سما الصالة، وتعبئة خفيفة من جهة الكاميرا حتى تبين الوجوه
  scene.add(new THREE.HemisphereLight(0xdfe4ff, 0xc98a58, 1.3));
  const fill = new THREE.DirectionalLight(0xffeedd, 0.85); scene.add(fill, fill.target); u.fill = fill;
  const key = new THREE.DirectionalLight(0xfff0d8, 3.1); key.position.copy(KEY).multiplyScalar(14); scene.add(key, key.target); u.key = key;

  // أشعة الكشافات وتوهّجها والغبار
  const fx = new THREE.Group(); root.add(fx); u.fx = fx; const B = [], W = [.052, .046, .037];
  for (const x of [-12, -4, 4, 12]) for (const z of [-5.5, 5.5]) B.push({ p: [x, 10.3, z], d: [-x * .012, -1, -z * .03], r: [.7, 3.0], len: 10.2, c: W });
  for (const s of [-1, 1]) for (const z of [-7, 7]) B.push({ p: [s * 15.5, 10.8, z], d: [s * .42, -.82, z * .05], r: [.25, 2.3], len: 9, c: s < 0 ? [.03, .075, .2] : [.2, .04, .11] });
  fx.add(beams(B)); u.dust = dust(); fx.add(u.dust);
  if (M.lamps) { const q = M.lamps.geometry.attributes.position, seen = new Set(); M.lamps.updateMatrixWorld(); for (let i = 0; i < q.count; i++) { const k = Math.round(q.getX(i) / 2.4) + ',' + Math.round(q.getZ(i) / 2.4); if (seen.has(k) || q.getY(i) < 9.5) continue; seen.add(k); const e = glow(0xffe2b8, 2.6, .34); e.position.set(q.getX(i), q.getY(i) - .1, q.getZ(i)); fx.add(e); } }
  for (const s of [-1, 1]) for (let x = -16; x <= 16; x += 8) { const e = glow(s * x < 0 ? 0x3a63ff : 0xff3a86, 1, .13); e.scale.set(10, 2.6, 1); e.position.set(x, .62, s * 10.4); fx.add(e); }
  const jg = glow(0x7aa0ff, 9, .13); jg.position.set(0, 7.8, 0); fx.add(jg);
  scene.background = new THREE.Color(0x1a1722);
  u.hide = x => { u.hoops.forEach((h, i) => { h.visible = (i % 2 ? 1 : -1) * x < 12; }); };    // السلة اللي ورا الكاميرا بتختفي
  u.anim = dt => { u.time.value += dt; led.offset.x = (led.offset.x + dt * .012) % 1; };
  return root;
}

let ballT = null;
export function makeBall() {                   // طابة صياد: مطاط أحمر محبّب
  if (!ballT) ballT = text((x, w, h) => { x.fillStyle = '#c4302b'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? '#d8453e40' : '#8f1c1b40'; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 1.6, 0, 7); x.fill(); } x.strokeStyle = '#7d1716'; x.lineWidth = 3; for (const a of [0, 128, 256, 384, 512]) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, h); x.stroke(); } x.strokeStyle = '#f3e9dc'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); }, 512, 256);
  const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 24, 16), litMat({ map: ballT }, { kind: 'ball', shine: .55, rim: .8 })); m.layers.enable(1); return m;
}
export function setupRenderer(canvas, w, h) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: GFX.level > 0 ? 'high-performance' : 'default' });
r.setPixelRatio(1); r.setSize(w, h, false); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; return r;
}
