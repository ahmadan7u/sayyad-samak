// رسم بسيط على كانفاس عادي: بيشتغل على أي جوال حتى لو كرت الشاشة ما زبط
import * as THREE from 'three';
export function makeSoft(canvas, get) {
  const x = canvas.getContext('2d'); let W = 1, H = 1, pr = 1, f = 1, cam = null; const v = new THREE.Vector3();
  const LX = 14, LZ = 7.5, crowd = [];
  const cols = ['#3d9bff', '#ff5c9a', '#ffc23d', '#fff', '#6b4fd8', '#2fbf8f', '#ff7a3d'];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) for (let k = -19; k < 19; k += 1.3) if (Math.random() > 0.2) crowd.push([k + Math.random() * 0.5, 1.2 + i * 0.75, s * (12 + i * 1.4), cols[Math.random() * cols.length | 0], Math.random() * 6]);
  const view = (a, b, c) => { v.set(a, b, c).applyMatrix4(cam.matrixWorldInverse); return [v.x, v.y, v.z]; };
  const pt = q => [W / 2 + q[0] / -q[2] * f, H / 2 - q[1] / -q[2] * f];
  function poly(pts, fill, stroke, lw) {
    const a = pts.map(p => view(...p)), o = [], N = -0.3;
    for (let i = 0; i < a.length; i++) { const p = a[i], q = a[(i + 1) % a.length], pi = p[2] < N, qi = q[2] < N; if (pi) o.push(p); if (pi !== qi) { const t = (N - p[2]) / (q[2] - p[2]); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, N]); } }
    if (o.length < 3) return; x.beginPath(); o.forEach((p, i) => { const s = pt(p); i ? x.lineTo(s[0], s[1]) : x.moveTo(s[0], s[1]); }); x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 2; x.stroke(); }
  }
  const rect = (x0, z0, x1, z1, fill, stroke) => poly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], fill, stroke, 2.5);
  const ring = (cx, cz, r, fill, stroke, lw) => { const p = []; for (let i = 0; i < 24; i++) p.push([cx + Math.cos(i / 12 * Math.PI) * r, 0, cz + Math.sin(i / 12 * Math.PI) * r]); poly(p, fill, stroke, lw); };
  const rr = (a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); r = Math.min(r, w / 2, h / 2); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.fill(); };
  const disc = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, Math.max(0.1, r), 0, 7); x.fill(); };
  function person(p, t) {
    const l = p.id === 'l', skin = l ? '#f4c3a0' : '#e0a27a', hair = l ? '#5a2d18' : '#20140e', shirt = l ? '#ff5c9a' : '#3d8bff', legs = l ? '#f3d3dc' : '#26304a';
    const run = Math.hypot(p.vx, p.vz) > 0.8 ? Math.sin(t * 13) * 0.2 : 0, up = p.charging || p.catchA < 0.35 || p.pose === 'win';
    x.lineCap = 'round'; x.scale(0.83, p.duck > 0 ? 0.55 : 0.83);
    if (p.roll > 0 || p.down) { x.translate(0, -0.35); x.rotate(p.down ? 1.45 : t * 14); x.translate(0, 0.9); }
    for (const s of [-1, 1]) { x.strokeStyle = legs; x.lineWidth = 0.2; x.beginPath(); x.moveTo(s * 0.13, -0.75); x.lineTo(s * 0.15 + s * run * 0.4, -0.1 - Math.max(0, s * run)); x.stroke(); disc(s * 0.15 + s * run * 0.4, -0.08 - Math.max(0, s * run), 0.12, l ? '#ff5c9a' : '#182033'); }
    if (l) rr(-0.42, -2.05, 0.84, 0.95, 0.35, hair);
    for (const s of [-1, 1]) { x.strokeStyle = skin; x.lineWidth = 0.16; x.beginPath(); x.moveTo(s * 0.3, -1.25); x.lineTo(s * 0.5, up ? -1.75 : -0.85 + s * run * 0.4); x.stroke(); }
    rr(-0.34, -1.4, 0.68, 0.75, 0.2, shirt);
    disc(0, -1.75, 0.38, skin); x.fillStyle = hair; x.beginPath(); x.arc(0, -1.78, 0.4, Math.PI * 0.98, Math.PI * 2.02); x.fill();
    if (l) { disc(-0.13, -2.17, 0.12, '#ff2f7d'); disc(0.13, -2.17, 0.12, '#ff2f7d'); }
    // الكاميرا ورا لاعبك: بنشوف قفا راسه، والتاني وجهه
    if (p.face3) { disc(-0.13, -1.7, 0.05, '#1a0d0a'); disc(0.13, -1.7, 0.05, '#1a0d0a'); x.strokeStyle = '#7a2a2a'; x.lineWidth = 0.04; x.beginPath(); x.arc(0, -1.62, 0.1, 0.3, 2.8); x.stroke(); } else disc(0, -1.78, 0.37, hair);
  }
  function robot(r, T, t) {
    const c = '#' + r.m.shell.color.getHexString(), s = T.s; x.scale(s, s); if (r.hp <= 0) { x.rotate((0.9 - r.die) * 1.7); x.globalAlpha = Math.max(0, r.die); }
    disc(0, -0.29, 0.29, '#23262f'); const ch = r.chg ? -1.9 : -0.75;
    for (const k of [-1, 1]) { x.strokeStyle = c; x.lineWidth = 0.2; x.beginPath(); x.moveTo(k * 0.48, -1.2); x.lineTo(k * 0.6, k > 0 ? ch : -0.75); x.stroke(); }
    rr(-0.4, -1.35, 0.8, 0.75, 0.18, r.flash > 0 ? '#fff' : c); rr(-0.38, -1.88, 0.76, 0.5, 0.16, r.flash > 0 ? '#fff' : c); rr(-0.29, -1.77, 0.58, 0.28, 0.1, '#15171d');
    const e = '#' + r.m.eye.color.getHexString(); disc(-0.14, -1.63, 0.08, e); disc(0.14, -1.63, 0.08, e); disc(0, -1, 0.09, e);
    if (T.hp > 1 && r.hp > 0) { rr(-0.47, -2.4, 0.94, 0.14, 0.05, '#14060c'); rr(-0.44, -2.37, 0.88 * r.hp / T.hp, 0.08, 0.03, '#5fe3a1'); }
  }
  return {
    soft: true, setPixelRatio(p) { pr = Math.min(p, 1.5); }, setSize(w, h) { W = w; H = h; canvas.width = Math.round(w * pr); canvas.height = Math.round(h * pr); },
    render(scene, c) {
      cam = c; cam.updateMatrixWorld(); f = H / 2 / Math.tan(cam.fov * Math.PI / 360); const S = get(), t = performance.now() / 1000;
      x.setTransform(pr, 0, 0, pr, 0, 0); x.globalAlpha = 1; const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#14060c'); bg.addColorStop(1, '#3b1524'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
      const cx = cam.position.x, cz = cam.position.z;
      for (const s of [-1, 1]) if (s * cz < 10) for (let i = 5; i >= 0; i--) { const z = s * (11 + i * 1.4), y = 0.8 + i * 0.75; poly([[-20, 0, z], [20, 0, z], [20, y, z], [-20, y, z]], i % 2 ? '#7c1a30' : '#5d1226'); }
      for (const s of [-1, 1]) if (s * cx < 18) poly([[s * 20.4, 0, -11], [s * 20.4, 0, 11], [s * 20.4, 6, 11], [s * 20.4, 6, -11]], s < 0 ? '#173a6b' : '#6b1a3f');
      for (const q of crowd) { if (q[2] * Math.sign(cz || 1) > 10 && Math.abs(cz) > 10) continue; const a = view(q[0], q[1] + Math.max(0, Math.sin(t * 9 + q[4])) * 0.35 * S.cheer, q[2]); if (a[2] > -1) continue; const p = pt(a), z = f / -a[2]; disc(p[0], p[1], z * 0.26, q[3]); disc(p[0], p[1] - z * 0.38, z * 0.17, '#e8b48f'); }
      rect(-20.4, -11, 20.4, 11, '#a9713d'); rect(-LX, -LZ, 0, LZ, '#7f86a0'); rect(0, -LZ, LX, LZ, S.kind === 'coop' ? '#8a6a8f' : '#c0708a');
      rect(-LX, -2.45, -8.2, 2.45, '#2c62b8'); rect(8.2, -2.45, LX, 2.45, '#b5386f'); rect(-LX, -LZ, LX, LZ, null, '#fff'); poly([[-0.03, 0, -LZ], [0.03, 0, -LZ], [0.03, 0, LZ], [-0.03, 0, LZ]], '#fff'); ring(0, 0, 1.8, null, '#fff', 2.5);
      
      const L = [];
      for (const k of ['h', 'l']) { const p = S.P[k]; if (p) { p.face3 = Math.sin(p.face) * (cx - p.x) + Math.cos(p.face) * (cz - p.z) > 0; L.push([p.x, p.y, p.z, 0.5, () => person(p, t)]); ring(p.x, p.z, p.catchA < 0.35 ? 0.75 : 0.55, null, k === 'h' ? '#3d9bff' : '#ff5c9a', 3); } }
      if (S.kind === 'coop' && S.coop) { for (const r of S.coop.robots) L.push([r.x, r.y, r.z, 0.5 * S.types[r.type].s, () => robot(r, S.types[r.type], t)]); for (const b of S.coop.balls) L.push([b.p.x, b.p.y, b.p.z, 0.18, () => { x.scale(.7, .7); if (b.live) disc(0, 0, 0.36, b.team === 'R' ? '#ff305080' : '#ffd36b80'); disc(0, 0, 0.23, b.team === 'R' ? '#ff5a4a' : '#ffb21f'); }]); }
      else { const b = S.ballMesh.position; L.push([b.x, b.y, b.z, 0.18, () => { x.scale(.7, .7); if (S.ball.live) disc(0, 0, 0.36, S.ball.fire ? '#ff5a1fa0' : '#ffd36b80'); disc(0, 0, 0.23, '#ffb21f'); x.strokeStyle = '#7a1f2a'; x.lineWidth = 0.03; x.beginPath(); x.arc(0, 0, 0.13, 0, 7); x.stroke(); }]); }
      for (const e of L) ring(e[0], e[2], e[3], 'rgba(0,0,0,.35)');
      L.map(e => [view(e[0], e[1], e[2]), e[4]]).filter(e => e[0][2] < -0.6).sort((a, b) => a[0][2] - b[0][2]).forEach(([q, fn]) => { const p = pt(q), z = f / -q[2]; x.save(); x.translate(p[0], p[1]); x.scale(z, z); fn(); x.restore(); });
      if (S.aim.material.opacity > 0.05) { const a = view(S.aim.position.x, S.aim.position.y, S.aim.position.z); if (a[2] < -0.5) { const p = pt(a); x.strokeStyle = '#ffd23d'; x.lineWidth = 3; x.beginPath(); x.arc(p[0], p[1], 14, 0, 7); x.stroke(); disc(p[0], p[1], 3, '#ffd23d'); } }
      for (const s of S.stars) if (s.m.visible) { const a = view(s.m.position.x, s.m.position.y, s.m.position.z); if (a[2] < -0.5) { const p = pt(a); disc(p[0], p[1], f / -a[2] * 0.09, '#ffc23d'); } }
    },
  };
}
