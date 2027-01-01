// كل سيارة لحالها عالأرض المفتوحة، من قريب
__t.start(0, 5, 0); const S = __t.S, me = __t.me, W = window.__W, view = __t.view; document.querySelector('#hud').style.display = 'none'; S.plane.on = 0; S.noAi = 1; S.zone.safe = 1; const bots = S.A.filter(a => a.bot); for (const a of bots) { a.dummy = 1; a.mode = 'ground'; a.x = 1100; a.z = 1100; a.y = -3; }
const rd = W.roads[+(window.RI ?? 0)].P, k0 = (rd.length * .5) | 0, [X0, Z0] = rd[k0], H0 = Math.atan2(rd[k0 + 3][0] - X0, rd[k0 + 3][1] - Z0); log('at', X0 | 0, Z0 | 0);
const pick = ['suv', 'pickup', 'van', 'teal'].map(k => S.cars.find(c => c.k === k)); for (const v of S.cars) if (!pick.includes(v)) v.x = 1150;
pick.forEach((v, i) => { const o = i * 8; v.x = X0 + Math.sin(H0) * o; v.z = Z0 + Math.cos(H0) * o; v.h = H0; v.y = W.ground(v.x, v.z, W.terr(v.x, v.z) + 1); v.vx = v.vz = 0; v.free = 1; v.R = null; });
const pos = (a, v, seat) => { a.mode = 'car'; a.car = v.id; a.seat = seat; v.seat[seat] = a.id; a.rx = undefined; a.yaw = v.h; a.pitch = 0; };
me.guns = [{ k: 'ar', n: 30, sc: 'rds' }, null, null]; me.cur = 0; me.vest = { l: 2, d: 200 }; me.helm = { l: 2, d: 100 }; me.pack = 2; pos(me, pick[0], 0); __t.look.yaw = H0;
bots.slice(0, 7).forEach((b, i) => { b.guns = [{ k: 'ak', n: 30 }, null, null]; b.cur = 0; if (i % 2) b.aimT = 1e9; pos(b, pick[(i + 1) >> 1 > 3 ? 3 : (i + 1) >> 1], (i + 1) % 2); });
adv(.6); const R = (window.ROWS || 'b,c,d,e').split(',');
const shot = async (n, v, r, yaw, h, ly, fov = 50) => { const s = Math.sin(v.h + yaw), c = Math.cos(v.h + yaw); const p = [v.x + s * r, v.y + h, v.z + c * r]; for (let i = 0; i < 3; i++) view.frame(S, me, .016, { cam: { p, l: [v.x, v.y + ly, v.z], sh: 0 }, fov }); log(n, view.r.info.render.calls, (view.r.info.render.triangles / 1000 | 0) + 'k'); await snap('c2_' + n); };
for (const q of R) { const ix = 'bcde'.indexOf(q); if (ix >= 0) { await shot(q + '1', pick[ix], 5.4, .62, 1.9, .8); await shot(q + '2', pick[ix], 3.3, Math.PI / 2, 1.5, 1.05); } if (q === 'f') { await shot('f1', pick[0], 2.6, .25, 1.6, 1.3, 45); await shot('f2', pick[3], 2.6, .25, 1.35, .95, 45); } }
