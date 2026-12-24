// مستويات الرسومات: 2 عالية، 1 وسط، 0 خفيفة (للجوال)، 1- رسم بسيط بدون كرت الشاشة
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
const Q = new URLSearchParams(location.search);
const phone = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (window.matchMedia && matchMedia('(pointer:coarse)').matches);
export const GFX = { level: 0, crashed: false, lost: false };

export function saveLevel(l) { store.set('dodge_g', l); }
export function pickLevel() {
  const saved = store.get('dodge_g');
  let l = Q.has('q') ? +Q.get('q') : saved !== null ? +saved : phone ? 0 : 2;
  // إذا المرة الماضية وقّعت الصفحة بنص الرسم، بننزل درجة
  const t = store.get('dodge_try');
  if (t !== null && !Q.has('q')) { l = Math.min(l, +t - 1); GFX.crashed = true; saveLevel(Math.max(-1, l)); }
  store.set('dodge_try', null);
  return (GFX.level = Math.max(-1, Math.min(2, Number.isFinite(l) ? l : 0)));
}
// حارس الوقوع: علامة بتنحط قبل الرسم وبتنشال بعد كم ثانية سليمة أو لما تطلع من الصفحة
let guard = 0;
export function arm(sec) { if (GFX.level < 0) return; guard = Math.max(guard, sec); if (!document.hidden) store.set('dodge_try', GFX.level); }
export function guardTick(dt) { if (guard > 0) { guard -= dt; if (guard <= 0) store.set('dodge_try', null); } }
export function disarm() { guard = 0; store.set('dodge_try', null); }
addEventListener('pagehide', () => store.set('dodge_try', null));
document.addEventListener('visibilitychange', () => { if (document.hidden) store.set('dodge_try', null); else if (guard > 0) store.set('dodge_try', GFX.level); });

export const lite = () => GFX.level <= 0;
export function mat(o) {
  if (!lite()) return new THREE.MeshStandardMaterial(o);
  const { roughness, metalness, ...r } = o; return new THREE.MeshLambertMaterial(r);
}
export function liteModel(o) {
  if (!lite()) return; const done = new Map();
  o.traverse(m => { if (!m.isMesh) return; const s = m.material; if (!done.has(s)) done.set(s, new THREE.MeshLambertMaterial({ name: s.name, color: s.color, map: s.map, emissive: s.emissive, emissiveIntensity: Math.min(1, s.emissiveIntensity), transparent: s.transparent, opacity: s.opacity, alphaTest: s.alphaTest, side: s.side })); m.material = done.get(s); m.castShadow = false; });
}
// دمج القطع الثابتة بقطعة وحدة: أقل شغل عالجوال
export function mergeStatic(g) {
  for (const type of ['isMeshLambertMaterial', 'isMeshBasicMaterial']) {
    const geos = [], gone = [];
    g.updateMatrixWorld(true);
    g.traverse(m => {
      if (!m.isMesh || m.isInstancedMesh || !m.material[type] || m.material.map || m.material.transparent || m.material.vertexColors) return;
      const q = m.geometry.clone().applyMatrix4(m.matrixWorld); q.deleteAttribute('uv'); paint(q, m.material.color); geos.push(q); gone.push(m);
    });
    if (!geos.length) continue;
    gone.forEach(m => m.removeFromParent());
    g.add(new THREE.Mesh(mergeGeometries(geos), type === 'isMeshBasicMaterial' ? new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) : new THREE.MeshLambertMaterial({ vertexColors: true })));
  }
}
export function paint(geo, col) { const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; } geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo; }

// ظل دائري خفيف تحت الأشياء بدل الظلال الحقيقية
const blobs = []; let bm = null, bg = null;
export function blob(scene, obj, r) {
  if (GFX.level !== 0) return;
  if (!bm) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(0,0,0,.62)'); q.addColorStop(0.55, 'rgba(0,0,0,.36)'); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); bm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); bg = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); }
  const m = new THREE.Mesh(bg, bm); m.renderOrder = 1; scene.add(m); blobs.push({ m, obj, r });
}
export function blobTick() {
  for (let i = blobs.length - 1; i >= 0; i--) {
    const b = blobs[i]; if (!b.obj.parent) { b.m.removeFromParent(); blobs.splice(i, 1); continue; }
    b.m.visible = b.obj.visible; const p = b.obj.position; b.m.position.set(p.x, 0.012, p.z); b.m.scale.setScalar(b.r * Math.max(0.35, 1 - p.y * 0.09));
  }
}
