// السيارات عن قرب، مع سواق وراكب
__t.start(0, 5, 0); const S = __t.S, me = __t.me, W = window.__W, view = __t.view; document.querySelector('#hud').style.display = 'none'; S.plane.on = 0; S.noAi = 1; S.zone.safe = 1; const bots = S.A.filter(a => a.bot);
for (const a of S.A) if (a.bot) { a.dummy = 1; a.mode = 'ground'; a.x = 1100; a.z = 1100; a.y = -3; }
const X0 = +(window.X0 ?? 300), Z0 = +(window.Z0 ?? -150); const gy = W.terr(X0, Z0); log('ground', gy, 'road', W.roadD(X0, Z0, 30), 'cars', S.cars.length);
const pick = ['suv', 'pickup', 'van', 'teal'].map(k => S.cars.find(c => c.k === k)); pick.forEach((v, i) => { v.x = X0 + i * 5.2; v.z = Z0; v.h = .35; v.y = W.ground(v.x, v.z, 99); v.vx = v.vz = 0; });
const pos = (a, v, seat) => { a.mode = 'car'; a.car = v.id; a.seat = seat; v.seat[seat] = a.id; a.rx = undefined; a.yaw = v.h; a.pitch = 0; };
me.guns = [{ k: 'ar', n: 30, sc: 'rds' }, null, null]; me.cur = 0; me.vest = { l: 2, d: 200 }; me.pack = 2; pos(me, pick[0], 0);
bots.slice(0, 7).forEach((b, i) => { b.guns = [{ k: 'ak', n: 30 }, null, null]; b.cur = 0; b.dummy = 1; pos(b, pick[(i + 1) >> 1 > 3 ? 3 : (i + 1) >> 1], (i + 1) % 2); });
adv(.5); const R = (window.ROWS || 'a,b,c,d,e').split(',');
const shot = async (n, v, r, yaw, h, ly, fov = 50) => { const s = Math.sin(v.h + yaw), c = Math.cos(v.h + yaw); const p = [v.x + s * r, v.y + h, v.z + c * r]; for (let i = 0; i < 3; i++) view.frame(S, me, .016, { cam: { p, l: [v.x, v.y + ly, v.z], sh: 0 }, fov }); log(n, view.r.info.render.calls, (view.r.info.render.triangles / 1000 | 0) + 'k'); await snap('car_' + n); };
for (const q of R) { if (q === 'a') await shot('all', { x: X0 + 7.8, z: Z0, y: gy, h: .35 }, 13, .9, 3.2, .8, 55); const ix = 'bcde'.indexOf(q); if (ix >= 0) { await shot(q + '1', pick[ix], 5.2, .75, 1.7, .9); await shot(q + '2', pick[ix], 3.4, Math.PI / 2, 1.45, 1.05); } if (q === 'f') { const v = pick[0]; await shot('f', v, 5.5, Math.PI - .5, 1.8, .9); } }
