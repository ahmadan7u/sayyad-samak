// شكل الصورة: ضو، خامات، ظلال، انعكاس، ضباب، توهّج، وألوان سينمائية (ACES).
// كله محسوب جوا مواد اللعبة نفسها بدون مراحل إضافية على الشاشة، مشان يضل سلس عالجوال.
import * as THREE from 'three';

export const U = { noise: { value: null }, weave: { value: null }, wood: { value: null }, uTime: { value: 0 }, cheer: { value: 0 }, refl: { value: null }, reflM: { value: new THREE.Matrix4() }, reflOn: { value: 1 }, shad: { value: null }, uFire: { value: new THREE.Vector4(0, -9, 0, 0) } };
export const KEY = new THREE.Vector3(-0.46, 0.76, 0.46).normalize();          // اتجاه الضو الأساسي
const SW = 34, SD = 20;                                                       // مساحة خريطة الظل بالمتر

// كل لون بالشاشة بيمر من هون: ACES Filmic، وبعده تحويل للشاشة
THREE.ShaderChunk.colorspace_pars_fragment += `
vec3 film(vec3 x) { x *= 1.18; x = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); return pow(x, vec3(0.4545)); }
`;
THREE.ShaderChunk.colorspace_fragment = 'gl_FragColor.rgb = film(gl_FragColor.rgb);';

// ضباب الصالة: غبار خفيف بيتلوّن من كشافات كل جهة، وأكثف بالعالي
const HAZE = `
vec3 haze(vec3 c, vec3 w) { float d = distance(cameraPosition, w); float a = 1.0 - exp(-max(d - 7.0, 0.0) * 0.0105 * (0.75 + 0.07 * clamp(w.y, 0.0, 9.0)));
  vec3 h = mix(vec3(0.030, 0.050, 0.105), vec3(0.082, 0.036, 0.062), smoothstep(-15.0, 15.0, w.x)) + vec3(0.050, 0.036, 0.022) * smoothstep(12.0, 3.0, abs(w.z)); return mix(c, h, a); }
// ضو الملعب قوي، والمدرجات معتّمة زي المباريات
float court(vec3 w) { return mix(0.26, 1.0, smoothstep(6.0, 0.8, length(max(abs(w.xz) - vec2(15.0, 8.5), 0.0)))); }
`;
const WPOS = ['#include <project_vertex>', '#include <project_vertex>\nvec4 wpq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nwpq = instanceMatrix * wpq;\n#endif\nvW = (modelMatrix * wpq).xyz;'];
function patch(m, key, uni, frag) {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, uni); s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace(...WPOS); s.fragmentShader = frag(s.fragmentShader); };
  m.customProgramCacheKey = () => key; return m;
}
// حيطان ومدرجات: خامة طوب مدهون وباطون من نويز، بروز بالنتوءات، وأوساخ خفيفة
export const wallMat = map => patch(new THREE.MeshBasicMaterial({ map }), 'wall', { noise: U.noise }, f => 'varying vec3 vW; uniform sampler2D noise;\n' + HAZE + f.replace('#include <map_fragment>', `#include <map_fragment>
  { diffuseColor.rgb *= 3.0; vec3 fn = normalize(cross(dFdx(vW), dFdy(vW))); vec3 an = abs(fn); vec2 q = an.y > 0.6 ? vW.xz : an.x > 0.6 ? vW.zy : vW.xy;
    vec3 n1 = texture2D(noise, q * 0.11).rgb, n2 = texture2D(noise, q * 0.9).rgb; float g = (n1.r - 0.5) * 0.7 + (n2.g - 0.5) * 0.6;
    if (an.y < 0.6 && vW.y > 2.2 && (abs(vW.x) > 20.3 || abs(vW.z) > 20.5)) { vec2 b = q / vec2(0.8, 0.4); b.x += 0.5 * mod(floor(b.y), 2.0); vec2 e = abs(fract(b) - 0.5); float fw = clamp(fwidth(q.y) * 6.0, 0.0, 1.0);
      float up = smoothstep(0.42, 0.47, fract(b.y) - 0.5 + 0.0), jt = max(smoothstep(0.455, 0.49, e.x), smoothstep(0.43, 0.48, e.y)); g += (-0.42 * jt + 0.18 * up) * (1.0 - fw) + (fract(sin(dot(floor(b), vec2(12.99, 78.2))) * 43758.5) - 0.5) * 0.12; }
    diffuseColor.rgb *= max(0.0, 1.0 + g) * court(vW) * (abs(vW.x) > 20.2 ? (vW.y < 2.12 ? 0.42 : 0.62) : 1.0); diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15))), diffuseColor.rgb, 0.7) * vec3(1.0, 0.95, 0.88); diffuseColor.rgb = haze(diffuseColor.rgb, vW); }`));
// أشياء ملوّنة بدون صورة (كشافات، سلال، جسور)
export const flatMat = () => patch(new THREE.MeshBasicMaterial({ vertexColors: true }), 'flat', {}, f => 'varying vec3 vW;\n' + HAZE + f.replace('#include <color_fragment>', `#include <color_fragment>
  { float l = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lamp = step(10.0, vW.y) * step(0.8, l) * step(0.6, diffuseColor.b); diffuseColor.rgb = lamp > 0.5 ? diffuseColor.rgb * 7.0 : haze(diffuseColor.rgb * 0.9, vW); }`));
// شاشات مضوية
export const screenMat = (map, k = 1.5) => patch(new THREE.MeshBasicMaterial({ map }), 'scr' + k, {}, f => 'varying vec3 vW;\n' + HAZE + f.replace('#include <map_fragment>', `#include <map_fragment>\ndiffuseColor.rgb = haze(diffuseColor.rgb * ${k.toFixed(2)}, vW);`));

// أرضية الخشب: ورنيش بخدوش، حواف ألواح، انعكاس مشوّش حسب الخشونة، وظلال ناعمة
export function floorMat(map) {
  return patch(new THREE.MeshBasicMaterial({ map }), 'floor', { wood: U.wood, noise: U.noise, refl: U.refl, reflM: U.reflM, reflOn: U.reflOn, shad: U.shad, uFire: U.uFire }, f => `varying vec3 vW; uniform sampler2D wood, noise, refl, shad; uniform mat4 reflM; uniform float reflOn; uniform vec4 uFire;\n` + HAZE + f.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 dv = cameraPosition - vW; float dl = length(dv), near = clamp(1.0 - dl / 15.0, 0.0, 1.0);
    vec3 n1 = texture2D(noise, vW.xz * vec2(0.09, 0.13)).rgb, n2 = texture2D(noise, vW.xz * vec2(0.45, 0.6)).rgb; float wd = texture2D(wood, vW.xz * vec2(0.37, 0.75)).r;
    vec2 pl = vec2(vW.x * 0.6 + sin(floor((vW.z + 9.5) / 0.0834) * 91.7) * 7.0, (vW.z + 9.5) / 0.0834); float ed = (smoothstep(0.40, 0.5, abs(fract(pl.y) - 0.5)) * (1.0 - clamp(fwidth(pl.y) * 1.4, 0.0, 1.0)));
    float tilt = fract(sin(dot(floor(pl), vec2(12.9898, 78.233))) * 43758.5) - 0.5;                 // كل لوح مايل شعرة، فاللمعة بتنكسر عليه
    vec3 al = diffuseColor.rgb * mix(1.0, wd * 2.0, 0.8 * near) * (1.0 - 0.45 * ed) * (0.93 + (n1.r - 0.5) * 0.5 + 0.10 * tilt);
    al = pow(al, vec3(1.18)) * 1.08; al = mix(vec3(dot(al, vec3(0.3, 0.55, 0.15))), al, 0.88); float rough = clamp(0.42 + (n1.r - 0.5) * 1.3 + (n2.g - 0.5) * 0.35 + n2.b * 0.35 * near, 0.08, 1.0);
    // ظل ناعم: حاد عند القدم وبيتفتّح كل ما بعد
    vec2 sp = vW.xz / vec2(${SW}.0, ${SD}.0) + 0.5; float sh = textureLod(shad, sp, 0.9).r * 0.85 + textureLod(shad, sp, 3.2).r * 0.7;
    vec3 col = al * court(vW) * (1.0 - vec3(0.80, 0.76, 0.68) * clamp(sh, 0.0, 1.0));
    float cs = max(abs(dv.y) / dl, 0.02), fr = 0.045 + 0.95 * pow(1.0 - cs, 4.2); vec3 rf = vec3(0.10, 0.08, 0.09);
    if (reflOn > 0.5) { vec4 rp = reflM * vec4(vW, 1.0); vec2 uvr = rp.xy / rp.w + vec2((n2.g - 0.5) * 0.010 + tilt * 0.010 * near, (wd - 0.5) * 0.03 * near + tilt * 0.012 + (n1.r - 0.5) * 0.02);
      vec3 a = textureLod(refl, uvr, 0.4 + rough * 2.4).rgb, b = textureLod(refl, uvr + vec2(0.0, 0.012), 1.6 + rough * 2.6).rgb; rf = pow(mix(a, b, 0.45), vec3(2.2)); vec3 r2 = rf * rf; rf += r2 * r2 * 3.0; }
    col = mix(col, rf * (1.15 - 0.35 * rough), clamp(fr * (1.15 - 0.6 * rough), 0.0, 0.85));
    float fd = distance(vW, uFire.xyz); col += vec3(1.0, 0.33, 0.07) * uFire.w * 0.9 / (0.6 + fd * fd) * al;
    diffuseColor.rgb = haze(col, vW); }`));
}

// اللاعبين والطابات والروبوتات: نتوءات قماش وبشرة، لمعة كشافات السقف، ضو على الأطراف، وبشرة بينفذ منها الضو
const LIT = `
uniform sampler2D noise, weave; uniform vec4 uFire; varying vec3 vW;
vec3 bump(vec3 N, vec3 P, vec2 uv, vec3 t) { vec3 a = dFdx(P), b = dFdy(P); vec2 c = dFdx(uv), d = dFdy(uv); vec3 p = cross(b, N), q = cross(N, a); vec3 T = p * c.x + q * d.x, B = p * c.y + q * d.y; float i = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); return normalize(T * (t.x * i) + B * (t.y * i) + N * t.z); }
vec3 roof(vec3 w, vec3 R) {                    // صالة مبسّطة: صفوف كشافات فوق، مدرجات معتّمة، وأرضية خشب
  vec3 side = mix(vec3(0.10, 0.17, 0.36), vec3(0.34, 0.12, 0.23), smoothstep(-0.8, 0.8, R.x)) * 0.8; if (R.y < 0.0) return mix(side, vec3(0.42, 0.25, 0.13), smoothstep(0.0, -0.35, R.y));
  vec2 q = w.xz + R.xz / max(R.y, 0.06) * 9.0; vec2 g = abs(fract(q / vec2(6.0, 6.5) + 0.5) - 0.5) * vec2(6.0, 6.5); float l = smoothstep(1.7, 0.7, g.x) * smoothstep(1.1, 0.25, g.y) * smoothstep(24.0, 14.0, length(q)); return mix(side, vec3(0.05), smoothstep(0.1, 0.5, R.y)) + vec3(3.4, 3.1, 2.7) * l; }
`;
export function litMat(o, { detail = null, kind = 'x', shine = 0.3, rim = 1 } = {}) {
  const m = new THREE.MeshLambertMaterial(o), uni = { noise: U.noise, weave: U.weave, uFire: U.uFire, det: { value: detail } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni); s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace(...WPOS);
    s.fragmentShader = 'uniform sampler2D det;\n' + LIT + HAZE + s.fragmentShader.replace('#include <normal_fragment_maps>', `
      float outgoingLightBoost = 1.0, ao = 1.0, gl = ${shine.toFixed(2)}, skin = 0.0, cloth = 0.0; vec3 N0 = normal;
      ${kind === 'man' ? `vec2 uv0 = vMapUv; vec3 dt = texture2D(det, uv0).rgb; ao = dt.b; ao *= ao; vec2 nn = (dt.rg * 2.0 - 1.0) * 0.75; bool top = uv0.y < 0.6667;
      if (top && uv0.x < 0.5) { skin = 1.0; gl = 0.34; nn += vec2(texture2D(weave, uv0 * 34.0).b - 0.5) * 0.25; }
      else if (top) { cloth = 1.0; gl = 0.03; nn += (texture2D(weave, uv0 * 26.0).rg - 0.5) * 1.1; }
      else if (uv0.x < 0.25) { cloth = 1.0; gl = 0.05; nn += (texture2D(weave, uv0 * 30.0).rg - 0.5) * 0.8; }
      else if (uv0.x < 0.5) { gl = 0.05; cloth = 0.8; outgoingLightBoost = 1.35; } else if (uv0.x > 0.625 && uv0.y < 0.84) gl = 1.6; else gl = 0.35;
      normal = bump(normal, -vViewPosition, uv0, vec3(nn, 1.0));`
      : kind === 'ball' ? `{ vec2 c = vMapUv * vec2(64.0, 32.0); c.x += 0.5 * mod(floor(c.y), 2.0); vec2 e = fract(c) - 0.5; float r = length(e); vec2 nn = -e * smoothstep(0.5, 0.2, r) * 2.4 * clamp(1.0 - fwidth(c.y) * 1.5, 0.0, 1.0); ao = 0.8 + 0.2 * smoothstep(0.55, 0.25, r); normal = bump(normal, -vViewPosition, vMapUv, vec3(nn, 1.0)); }`
      : `{ vec3 n = texture2D(noise, vW.xy * 0.7 + vW.zz).rgb; gl *= 0.55 + n.r * 0.9; }`}`).replace('#include <opaque_fragment>', `
      { vec3 V = normalize(vViewPosition), Nw = inverseTransformDirection(normal, viewMatrix), Vw = inverseTransformDirection(V, viewMatrix); vec3 Kw = vec3(${KEY.toArray().map(v => v.toFixed(4)).join(', ')});
        float nv = clamp(dot(normal, V), 0.0, 1.0), ndl = dot(Nw, Kw), up = Nw.y * 0.5 + 0.5; outgoingLight *= outgoingLightBoost * ao * mix(vec3(0.66, 0.62, 0.66), vec3(1.0), up);
        // بشرة: الضو بينفذ جوّاها فبتحمر عند حد الظل وعلى الأطراف الرقيقة
        if (skin > 0.0) { float wr = clamp((ndl + 0.55) / 1.55, 0.0, 1.0) - clamp(ndl, 0.0, 1.0); outgoingLight += diffuseColor.rgb * vec3(0.95, 0.26, 0.13) * wr * 0.55 * ao; float bk = pow(clamp(dot(-Vw, Kw) + 0.35, 0.0, 1.0), 2.0) * (1.0 - nv); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.25, 0.1) * bk * 0.5; }
        vec3 H = normalize(Kw + Vw); float ex = mix(14.0, 90.0, clamp(gl, 0.0, 1.0)); float fz = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
        outgoingLight += vec3(1.0, 0.95, 0.86) * pow(clamp(dot(Nw, H), 0.0, 1.0), ex) * gl * 0.9 * ao; outgoingLight += roof(vW, reflect(-Vw, Nw)) * fz * gl * 1.6 * ao;
        // ضو على الأطراف: أزرق من جهة حمود ووردي من جهة لولو، وأقوى من فوق
        float rm = pow(1.0 - nv, 3.0) * (0.35 + 0.65 * up) * ao * ${rim.toFixed(2)}; outgoingLight += mix(vec3(0.42, 0.66, 1.25), vec3(1.25, 0.50, 0.80), smoothstep(-0.7, 0.7, Nw.x)) * rm * (0.6 - 0.25 * skin - 0.3 * cloth) + diffuseColor.rgb * cloth * pow(1.0 - nv, 2.0) * 0.28;
        vec3 fd = uFire.xyz - vW; float f2 = dot(fd, fd); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.36, 0.08) * uFire.w * 2.2 * clamp(dot(Nw, normalize(fd)) + 0.3, 0.0, 1.0) / (0.5 + f2);
        outgoingLight *= 1.0 - 0.16 * skin; outgoingLight = haze(outgoingLight, vW); }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'lit' + kind + shine + rim; return m;
}

// توهّج: هالة حوالين كل إشي مضوي (كشافات، شاشات، طابة النار)
let glowT = null;
function glowTex() { if (glowT) return glowT; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [a, b] of [[0, 1], [.08, .62], [.2, .3], [.42, .11], [.7, .03], [1, 0]]) g.addColorStop(a, `rgba(255,255,255,${b})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return (glowT = new THREE.CanvasTexture(c)); }
export function glow(color, size, op = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, opacity: op, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); s.renderOrder = 6; return s; }

// أشعة الضو بالغبار: مخاريط شفافة من الكشافات، والغبار بيتحرك جوّاها، وذرات بتلمع
export function beams(lamps) {
  const P = [], A = [], C = [], I = []; let n = 0;
  for (const { p, d, r, len, c } of lamps) {                                  // كل شعاع لوحين متقاطعين بيلفّوا للكاميرا
    for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(...p); A.push(d[0] * len, d[1] * len, d[2] * len); C.push(s, t, r[0], r[1], c[0], c[1], c[2]); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
  }
  const g = new THREE.BufferGeometry(), ib = new THREE.InterleavedBuffer(new Float32Array(C), 7); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('ax', new THREE.Float32BufferAttribute(A, 3));
  g.setAttribute('st', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('col', new THREE.InterleavedBufferAttribute(ib, 3, 4)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, noise: U.noise }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 ax, col; attribute vec4 st; varying vec3 vC; varying vec2 vS; varying vec3 vP; varying float vN;
      void main(){ vec3 w = position + ax * st.y; vec3 dir = normalize(ax), tc = cameraPosition - w; vec3 s = normalize(cross(dir, tc)); w += s * st.x * mix(st.z, st.w, st.y); vC = col; vS = st.xy; vP = w; vN = smoothstep(2.0, 7.0, length(tc)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: `uniform sampler2D noise; uniform float uTime; varying vec3 vC; varying vec2 vS; varying vec3 vP; varying float vN;
      void main(){ float e = 1.0 - vS.x * vS.x; e *= e; float n = texture2D(noise, vP.xy * 0.05 + vec2(uTime * 0.006, vP.z * 0.05 - uTime * 0.004)).r; float a = e * pow(1.0 - vS.y, 1.3) * smoothstep(0.0, 0.03, vS.y) * (0.35 + 1.3 * n) * vN; gl_FragColor = vec4(vC * a, 1.0); }` }));
  m.frustumCulled = false; m.renderOrder = 5; return m;
}
export function dust(n = 150) {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 26; p[i * 3 + 1] = .6 + Math.random() * 6; p[i * 3 + 2] = (Math.random() - .5) * 15; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, h: { value: 400 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, h; varying float a; void main(){ vec3 q = position; float k = q.x * 3.1 + q.z * 7.7; q += vec3(sin(uTime * 0.13 + k), sin(uTime * 0.19 + k * 1.7) * 0.6, cos(uTime * 0.11 + k)) * 0.7; vec4 v = viewMatrix * vec4(q, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = clamp(h * 0.018 / -v.z, 1.0, 4.0); a = (0.5 + 0.5 * sin(uTime * 0.9 + k * 5.0)) * smoothstep(1.0, 3.0, -v.z) * smoothstep(20.0, 8.0, -v.z); }`,
    fragmentShader: `varying float a; void main(){ float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a * smoothstep(0.5, 0.1, r) * 0.42, 1.0); }` }));
  m.frustumCulled = false; m.renderOrder = 6; return m;
}

// قبل كل صورة: ظلال اللاعبين من جهة الضو (طبقة 1)، والصالة مقلوبة للانعكاس
export function makePasses(R, scene, noMirror) {
  const RT = (w, h, d) => new THREE.WebGLRenderTarget(w, h, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: d });
  const sT = RT(768, 384, false), rT = RT(512, 256, true); U.shad.value = sT.texture; U.refl.value = rT.texture;
  const sc = new THREE.OrthographicCamera(-SW / 2, SW / 2, SD / 2, -SD / 2, 0, 60); sc.layers.set(1);
  // إسقاط مايل: كل نقطة بتنزل عالأرض باتجاه الضو
  const kx = KEY.x / KEY.y, kz = KEY.z / KEY.y; sc.matrixAutoUpdate = false; sc.matrixWorldAutoUpdate = false; sc.projectionMatrix.set(2 / SW, -kx * 2 / SW, 0, 0, 0, -kz * 2 / SD, 2 / SD, 0, 0, -.02, 0, 0, 0, 0, 0, 1); sc.projectionMatrixInverse.copy(sc.projectionMatrix).invert();
  const black = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }); black.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <colorspace_fragment>', 'gl_FragColor = vec4(1.0);'); }; black.customProgramCacheKey = () => 'sil';
  const mc = new THREE.PerspectiveCamera(), bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), bg = scene.background, dir = new THREE.Vector3(), up = new THREE.Vector3(), at = new THREE.Vector3(), dark = new THREE.Color(0);
  let turn = 0; return { shadow: sT, refl: rT, draw(cam, shine, half) {
    scene.updateMatrixWorld(); cam.updateMatrixWorld();
    scene.background = null; scene.overrideMaterial = black; R.setRenderTarget(sT); R.setClearColor(dark, 1); R.render(scene, sc); scene.overrideMaterial = null; scene.background = bg;
    U.reflOn.value = shine ? 1 : 0;
    // الانعكاس محفوظ مع كاميرته، فبيضل بمكانه حتى لو انرسم صورة إه وصورة لأ
    if (shine && !(half && turn++ % 2)) {
      cam.getWorldDirection(dir); up.set(0, 1, 0).transformDirection(cam.matrixWorld); mc.position.copy(cam.position); mc.position.y *= -1; dir.y *= -1; up.y *= -1; up.negate(); at.copy(mc.position).add(dir); mc.up.copy(up); mc.lookAt(at);
      mc.projectionMatrix.copy(cam.projectionMatrix); mc.projectionMatrixInverse.copy(cam.projectionMatrixInverse); mc.updateMatrixWorld(); U.reflM.value.copy(bias).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
      const vis = noMirror().map(o => { const v = o.visible; o.visible = false; return [o, v]; }); R.setRenderTarget(rT); R.render(scene, mc); vis.forEach(([o, v]) => { o.visible = v; });
    }
    R.setRenderTarget(null);
  } };
}
