import * as THREE from 'three';
import { mat, lite } from './gfx.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// أنواع الروبوتات: عادي، سريع، كبير، الزعيم
export const TYPES = {
  a: { hp: 1, s: 1, col: 0x6fd3c7, sp: 1.9, cd: 3, v: 11 },
  f: { hp: 1, s: 0.85, col: 0xffc23d, sp: 3.8, cd: 2.5, v: 13 },
  b: { hp: 4, s: 1.4, col: 0x9a6bff, sp: 1.2, cd: 2.8, v: 14 },
  z: { hp: 20, s: 2.1, col: 0xe23b4e, sp: 1.6, cd: 1.5, v: 15 },
};
const G = {};
const box = (w, h, d, r) => G[[w, h, d]] || (G[[w, h, d]] = new RoundedBoxGeometry(w, h, d, lite() ? 2 : 3, r));
let dark = null;
export function makeRobot(type) {
  dark = dark || mat({ color: 0x23262f, roughness: 0.4, metalness: 0.7 });
  const T = TYPES[type], g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const shell = mat({ color: T.col, roughness: 0.3, metalness: 0.35 });
  const eye = new THREE.MeshBasicMaterial({ color: 0x9ff4ff, toneMapped: false });
  const add = (p, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };
  add(body, box(0.78, 0.72, 0.56, 0.16), shell, 0, 0.98, 0);
  add(body, box(0.46, 0.3, 0.06, 0.03), dark, 0, 1.02, 0.28);
  const core = add(body, G.core || (G.core = new THREE.SphereGeometry(0.09, 16, 12)), eye, 0, 1.02, 0.32);
  const head = new THREE.Group(); head.position.y = 1.58; body.add(head);
  add(head, box(0.72, 0.5, 0.54, 0.17), shell, 0, 0, 0);
  add(head, box(0.58, 0.28, 0.08, 0.04), dark, 0, 0, 0.26);
  for (const s of [-1, 1]) { add(head, G.eye || (G.eye = new THREE.SphereGeometry(0.075, 16, 12)), eye, s * 0.14, 0.01, 0.3); add(head, G.ear || (G.ear = new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16).rotateZ(Math.PI / 2)), dark, s * 0.4, 0, 0); }
  add(head, G.ant || (G.ant = new THREE.CylinderGeometry(0.02, 0.02, 0.24, 8)), dark, 0, 0.36, 0);
  add(head, G.tip || (G.tip = new THREE.SphereGeometry(0.06, 12, 8)), eye, 0, 0.5, 0);
  const arms = [];
  for (const s of [-1, 1]) {
    const a = new THREE.Group(); a.position.set(s * 0.5, 1.22, 0); body.add(a); arms.push(a);
    add(a, G.sh || (G.sh = new THREE.SphereGeometry(0.14, 16, 12)), dark, 0, 0, 0);
    add(a, box(0.2, 0.52, 0.2, 0.08), shell, 0, -0.32, 0);
    add(a, G.hand || (G.hand = new THREE.SphereGeometry(0.13, 16, 12)), dark, 0, -0.62, 0);
  }
  add(body, G.neck || (G.neck = new THREE.CylinderGeometry(0.16, 0.24, 0.24, 16)), dark, 0, 0.58, 0);
  add(body, G.wheel || (G.wheel = new THREE.SphereGeometry(0.29, 20, 14)), dark, 0, 0.29, 0);
  // شريط الطاقة
  const bar = new THREE.Group(); bar.position.y = 2.4; g.add(bar);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.14), new THREE.MeshBasicMaterial({ color: 0x14060c }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.08), new THREE.MeshBasicMaterial({ color: 0x5fe3a1, toneMapped: false })); fill.position.z = 0.01;
  bar.add(bg, fill); bar.visible = T.hp > 1;
  g.scale.setScalar(T.s);
  return { g, body, head, arms, eye, shell, core, bar, fill };
}
export function freeRobot(m) { m.shell.dispose(); m.eye.dispose(); m.bar.children.forEach(c => { c.geometry.dispose(); c.material.dispose(); }); }
