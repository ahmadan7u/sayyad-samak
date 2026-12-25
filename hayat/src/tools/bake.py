# حساب الإضاءة بالأشعة + حفظ
from embreex import rtcore_scene; from embreex.mesh_construction import TriangleMesh
Va, Na, Ca, Ua = [np.concatenate(q).astype('f8') for q in (V_, N_, C_, UV_)]; La, Fa, Da = [np.concatenate(q).astype(int) for q in (L_, F_, D_)]; print('tris', len(Va) // 3)
sc = rtcore_scene.EmbreeScene(); TriangleMesh(sc, Va.reshape(-1, 3, 3).astype('f4'))
def occ(o, dr, dist): return sc.run(o.astype('f4'), dr.astype('f4'), dists=np.asarray(dist, 'f4'), query='OCCLUDED') != -1
key = np.concatenate([np.round(Va * 64), np.round(Na * 60), (Fa & 2)[:, None]], 1).astype('i4'); _, fi, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); v, n = Va[fi], Na[fi] / np.maximum(np.linalg.norm(Na[fi], axis=1, keepdims=True), 1e-6); fl = Fa[fi]; ctr = Va.reshape(-1, 3, 3).mean(1)[fi // 3]; print('unique', len(v))
NR = 20; k = np.arange(NR) + .5; ph = k * 2.39996; rz = np.sqrt(1 - k / NR); rr = np.sqrt(k / NR)
def sky(o, nn, far):
    up = np.where(np.abs(nn[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); t = np.cross(up, nn); t /= np.linalg.norm(t, axis=1, keepdims=True); b = np.cross(nn, t); a = np.zeros(len(o))
    for q in range(NR): dr = t * (rr[q] * math.cos(ph[q])) + b * (rr[q] * math.sin(ph[q])) + nn * rz[q]; a += ~occ(o, dr, far)
    return a / NR
o = v + (ctr - v) * .04 + n * .03; ao = np.zeros(len(v)); m = (fl & 2) > 0; ao[~m] = sky(o[~m], n[~m], np.full((~m).sum(), 22.)); o2 = v + (ctr - v) * .42 + n * .03; ao[~m] = ao[~m] * .3 + .7 * sky(o2[~m], n[~m], np.full((~m).sum(), 22.)); ao[~m] = .22 + .78 * ao[~m]; ao[m] = sky(o[m], n[m], np.full(m.sum(), 1.6)) * .85 + .15; print('ao', round(time.time() - T0, 1))
from scipy.spatial import cKDTree
def lamps(o, nn, L, R, power):   # L: [x,y,z,r,k]
    out = np.zeros(len(o)); T_ = cKDTree(o)
    for q in L:
        r = q[3] if len(q) > 3 else R; kk = q[4] if len(q) > 4 else 1.; ix = np.array(T_.query_ball_point(q[:3], r), int)
        if not len(ix): continue
        dv = np.array(q[:3]) - o[ix]; dd = np.linalg.norm(dv, axis=1); c = np.einsum('ij,ij->i', nn[ix], dv) / np.maximum(dd, .05); g = c > -.15; ix, dv, dd, c = ix[g], dv[g], dd[g], c[g]; h_ = ~occ(o[ix], dv / dd[:, None], dd - .35); out[ix] += h_ * kk * power * (np.clip(c, 0, 1) * .85 + .15) * (1 - (dd / r) ** 2) ** 2 / (1 + (dd / 3.2) ** 2)
    return out
night = [l for l in ILAMP if 0]; insideL = ILAMP; la = lamps(o, n, insideL, 7, 1.0); ln = np.where(m, 0, lamps(o, n, LAMPS, 15, 1.5))
outd = ~m; ln = np.where(outd, ln + la, 0); la = np.where(outd, 0, la + .10); lamp = np.where(m, la, ln); print('lamps', round(time.time() - T0, 1))
AO = np.clip(ao, 0, 1)[inv]; LP = np.clip(lamp, 0, 1.6)[inv] / 1.6; Fa = np.where((Fa & 2) > 0, Fa | 4, Fa)
# خريطة إضاءة الأرض + ارتفاعات
gx, gz = np.meshgrid(ax, ax); ys = np.full((S, S), 60.); org = np.stack([gx.ravel(), gnd.ravel() + 1.2, gz.ravel()], 1); foot = gnd.copy()
for c in COL:   # أرضيات البيوت والأرصفة
    if c[7] == 0 and c[4] == 0 and c[6] < 5.6 and c[6] - c[5] > .1 and c[2] > .5 and c[3] > .5: i0, i1, j0, j1 = [int(np.clip(round(q + 511.5), 0, S - 1)) for q in (c[0] - c[2], c[0] + c[2], c[1] - c[3], c[1] + c[3])]; foot[j0:j1 + 1, i0:i1 + 1] = np.maximum(foot[j0:j1 + 1, i0:i1 + 1], np.where(c[6] - foot[j0:j1 + 1, i0:i1 + 1] < .7, c[6], -99))
go = np.stack([gx.ravel(), foot.ravel() + .12, gz.ravel()], 1); up = np.tile([[0, 1., 0]], (S * S, 1)); lm = (gnd > -1.5).ravel(); gao = np.ones(S * S); gao[lm] = sky(go[lm], up[lm], np.full(lm.sum(), 22.)); roofed = np.zeros(S * S, bool); roofed[lm] = occ(go[lm], up[lm], np.full(lm.sum(), 5.5)); gln = np.zeros(S * S); gla = np.zeros(S * S); gln[lm] = lamps(go[lm], up[lm], LAMPS, 15, 1.5); t = lamps(go[lm], up[lm], insideL, 7, 1.0); gla[lm] = np.where(roofed[lm], t + .1, 0); gln[lm] += np.where(roofed[lm], 0, t)
inn = np.zeros(S * S, bool); inn[lm] = roofed[lm]; gl3 = np.stack([gao.reshape(S, S), np.clip(gln / 1.6, 0, 1).reshape(S, S), np.clip(gla / 1.6, 0, 1).reshape(S, S)], 2); gl3 = np.stack([gf(gl3[..., q], .6) for q in range(3)], 2); Image.fromarray((np.clip(gl3, 0, 1) * 255).astype('u1')).save(OUT + 'glight.webp', quality=88); print('ground light', round(time.time() - T0, 1))
# أعلى سطح لكل متر (للظل)
hi = sc.run(np.stack([gx.ravel(), np.full(S * S, 200.), gz.ravel()], 1).astype('f4'), np.tile([[0, -1., 0]], (S * S, 1)).astype('f4'), query='DISTANCE'); topm = np.where((hi > 0) & (hi < 300), 200 - hi, gnd.ravel()).reshape(S, S); topm = np.maximum(topm, gnd)
from scipy.ndimage import maximum_filter
for kd, hh, rr_ in (('palm', 7.6, 2.3), ('tree', 5.2, 2.3), ('cyp', 7.5, 1.1), ('boug', 2.6, 1.6)):
    for x, y, z, yw, s in INST.get(kd, []):
        r = rr_ * s; i0, i1, j0, j1 = int(x - r + 511.5), int(x + r + 512.5), int(z - r + 511.5), int(z + r + 512.5)
        for j in range(max(0, j0), min(S, j1 + 1)):
            for i in range(max(0, i0), min(S, i1 + 1)):
                if (i - 511.5 - x) ** 2 + (j - 511.5 - z) ** 2 < r * r: topm[j, i] = max(topm[j, i], y + hh * s)
pq = lambda a: np.round((a + 32) * 100).clip(0, 65535).astype('<u2')
def delta(a): d_ = a.astype('i4').copy(); d_[:, 1:] -= a[:, :-1].astype('i4'); d_[1:, 0] -= a[:-1, 0].astype('i4'); d_ = (d_ & 65535).astype('<u2'); return d_.view('u1').reshape(-1, 2).T.tobytes()
# تقسيم المربعات
CH = 128; cen = Va.reshape(-1, 3, 3).mean(1); cxi = np.clip(((cen[:, 0] + 512) // CH).astype(int), 0, 7); czi = np.clip(((cen[:, 2] + 512) // CH).astype(int), 0, 7); terr = La[::3] == 200; cid = cxi + czi * 8; grp = np.where(terr, 0, np.where(Da[::3] > 0, 2, 1)); chunks = []; P4, NA, CO, UV2, IX = [], [], [], [], []
for c in range(64):
    for g in range(3):
        t = np.nonzero((cid == c) & (grp == g))[0]
        if not len(t): continue
        ii = (t[:, None] * 3 + np.arange(3)).ravel(); org_ = np.array([(c % 8) * CH - 512 + 64, 0, (c // 8) * CH - 512 + 64]); p = np.round((Va[ii] - org_) * 256).clip(-32767, 32767).astype('i2'); w = (np.where(La[ii] == 200, 0, La[ii]) | (Fa[ii] << 8)).astype('u2').view('i2'); na = np.concatenate([np.round(Na[ii] / np.maximum(np.linalg.norm(Na[ii], axis=1, keepdims=True), 1e-6) * 127), np.round(AO[ii] * 255 - 128)[:, None]], 1).clip(-128, 127).astype('i1'); co = np.concatenate([np.round(Ca[ii]).clip(0, 255), np.round(LP[ii] * 255)[:, None]], 1).astype('u1'); u = Ua[ii] - np.repeat(np.floor(Ua[ii].reshape(-1, 3, 2).min(1)), 3, 0) if g else Ua[ii] * 0; u = np.round(u * 256).clip(-32767, 32767).astype('i2')
        rec = np.zeros(len(ii), dtype=[('p', 'i2', 3), ('w', 'i2'), ('n', 'i1', 4), ('c', 'u1', 4), ('u', 'i2', 2)]); rec['p'] = p; rec['w'] = w; rec['n'] = na; rec['c'] = co; rec['u'] = u; uq, first, iv = np.unique(rec, return_index=True, return_inverse=True); od = np.argsort(first); rk = np.empty(len(od), int); rk[od] = np.arange(len(od)); uq = uq[od]; iv = rk[iv.ravel()]; assert len(uq) < 65536, len(uq)
        chunks.append([c, g, len(uq), len(iv), round(float(Va[ii, 1].min()), 1), round(float(Va[ii, 1].max()), 1)]); P4.append(np.concatenate([uq['p'], uq['w'][:, None]], 1)); NA.append(uq['n']); CO.append(uq['c']); UV2.append(uq['u']); IX.append(iv.astype('u2'))
P4, NA, CO, UV2 = [np.concatenate(q) for q in (P4, NA, CO, UV2)]; IXc = np.concatenate(IX)
# النسخ المتكررة: نفس صيغة الموديلات
from props import P as PR_; imesh = {}; EXT = []
def leafm(k):
    import random; R_ = np.random.default_rng(5); Vv, Nn, Uu, Cc_, Aa, Ww = [], [], [], [], [], []
    def card(c, r, up, cell, cen, ns=1, col=(255, 255, 255)):
        c, r, up = [np.array(q, 'f8') for q in (c, r, up)]; q = [c - r - up, c + r - up, c + r + up, c - r + up]; uvq = [(0, 1), (1, 1), (1, 0), (0, 0)]
        for a in (0, 1, 2, 0, 2, 3): p = q[a]; nn = p - cen; nn = nn / (np.linalg.norm(nn) + 1e-6); Vv.append(p); Nn.append(nn); Uu.append((uvq[a][0] * .98 + .01, (cell + uvq[a][1] * .98 + .01) / 4)); Cc_.append(col); Aa.append(np.clip(.45 + .55 * (np.dot(nn, [0, 1, 0]) * .5 + .5) , 0, 1) if k != 'palm' else .9); Ww.append(min(255, 60 + 60 * np.linalg.norm(p - c)))
    if k == 'palm':
        for i in range(15):
            a = i * 2.39996; el = [.75, .35, -.1, -.5][i % 4] + R_.uniform(-.1, .1); L = 2.7; d0 = np.array([math.cos(a), 0, math.sin(a)]); p0 = np.array([0, 6.9, 0]); sd = np.array([-d0[2], 0, d0[0]]); pts = [p0 + d0 * L * t * math.cos(el * (1 - t * .3)) + np.array([0, 1, 0]) * (math.sin(el) * L * t - 1.25 * t * t) for t in np.linspace(0, 1, 4)]
            for q in range(3):
                for sgn in (-1, 1):
                    A, B_ = pts[q], pts[q + 1]; w = .78; dn = np.array([0, -.28, 0]); quadp = [A, B_, B_ + sd * w * sgn + dn, A + sd * w * sgn + dn]; t0, t1 = q / 3, (q + 1) / 3; uq_ = [(.5, 1 - t0), (.5, 1 - t1), (.5 + .5 * sgn, 1 - t1), (.5 + .5 * sgn, 1 - t0)]
                    for e in (0, 1, 2, 0, 2, 3): Vv.append(quadp[e]); Nn.append(np.array([d0[0] * .5, .85, d0[2] * .5]) + sd * sgn * .25); Uu.append((uq_[e][0], uq_[e][1] * .98 / 4 + .002)); Cc_.append((255, 255, 250)); Aa.append(.95 if i % 4 < 2 else .7); Ww.append(80 + 60 * (q + (e in (1, 2))))
    elif k == 'cyp':
        for i in range(9): y = .9 + i * .82; r = .95 * math.sin(math.pi * (i + 1.2) / 11) + .15; [card((0, y, 0), (r * math.cos(b), 0, r * math.sin(b)), (0, .75, 0), 3, np.array([0, y - .2, 0])) for b in (i * .7, i * .7 + 1.57)]
    elif k == 'boug':
        for i in range(12): a = i * 2.4; r = .85 * math.sqrt((i + .5) / 12); y = 1.1 + .8 * R_.random(); c = (r * math.cos(a), y, r * math.sin(a)); b = R_.random() * 3; card(c, (.8 * math.cos(b), .0, .8 * math.sin(b)), (.2, .72, .1), 2, np.array([0, .6, 0]))
    else:
        for i in range(24): u = R_.normal(size=3); u /= np.linalg.norm(u); c = np.array([0, 3.9, 0]) + u * [1.45, 1.05, 1.45] * R_.uniform(.65, 1); b = R_.random() * 3; tl = R_.uniform(-.5, .5); card(c, (1.05 * math.cos(b), 0, 1.05 * math.sin(b)), (tl * .6 * math.sin(b), .95, -tl * .6 * math.cos(b)), 1, np.array([0, 3.3, 0]), col=(255, 255, 235) if i % 3 else (235, 245, 215))
    return [np.array(q, 'f8') for q in (Vv, Nn, Uu, Cc_, Aa, Ww)]
from bl import M as MM
def trunk(k): m = MM(); (m.tube([(0, -.3, 0), (.1, 2, 0), (.02, 4.6, .05), (0, 6.95, 0)], [.24, .17, .14, .17], '#ffffff', n=8, lay='bark', uv=1) if k == 'palm' else m.tube([(0, -.3, 0), (.04, 1.2, .02), (0, 2.6, 0), (.15, 3.6, .1)], [.17, .12, .10, .05], '#b8a48a', n=6, lay='bark', uv=1) if k == 'tree' else m.tube([(0, -.3, 0), (0, 1.4, 0)], .1, '#b8a48a', n=5, lay='bark')); return m.arr()
Pi, Ni, Ci, Ui, Ii = [], [], [], [], []
def addi(n, v_, n_, c_, u_, l_, f_, ao_, sc_=256): 
    p = np.round(v_ * sc_).clip(-32767, 32767).astype('i2'); w = (l_.astype(int) | (f_.astype(int) << 8)).astype('u2').view('i2'); na = np.concatenate([np.round(n_ / np.linalg.norm(n_, axis=1, keepdims=True) * 127), np.round(ao_ * 255 - 128)[:, None]], 1).astype('i1'); co = np.concatenate([np.round(c_).clip(0, 255), np.zeros((len(v_), 1))], 1).astype('u1'); u = np.round(u_ * (256 if n[0] != '~' else 16384)).clip(-32767, 32767).astype('i2'); rec = np.zeros(len(p), dtype=[('p', 'i2', 3), ('w', 'i2'), ('n', 'i1', 4), ('c', 'u1', 4), ('u', 'i2', 2)]); rec['p'], rec['w'], rec['n'], rec['c'], rec['u'] = p, w, na, co, u; uq, iv = np.unique(rec, return_inverse=True); iv = iv.ravel(); imesh[n] = [len(uq), len(iv)]; Pi.append(np.concatenate([uq['p'], uq['w'][:, None]], 1)); Ni.append(uq['n']); Ci.append(uq['c']); Ui.append(uq['u']); Ii.append(iv.astype('u2'))
for n_ in list(INST):
    if n_ in ('palm', 'tree', 'cyp', 'boug'): a = trunk(n_); addi(n_ + '_t', a['v'], a['n'], a['c'] * 255, a['uv'], a['l'], a['l'] * 0, np.full(len(a['v']), .8)); v_, nn, uu, cc, aa, ww = leafm(n_); addi('~' + n_, v_, nn, cc, uu, uu[:, 0] * 0, ww.clip(0, 127), aa)
    else: a = PR_[n_]().arr(); m_ = a['m']; yy = a['v'][:, 1]; addi(n_, a['v'], a['n'], a['c'] * 255, a['uv'], a['l'], np.where(m_ == 8, 8, 0), np.clip(.6 + yy * .5, 0, 1) if n_ != 'lamp' else np.ones(len(yy)))
pal = [np.concatenate(q) for q in (Pi, Ni, Ci, Ui)]; IXi = np.concatenate(Ii)
def pack16(a): a = a.astype('i4'); d_ = a.copy(); d_[1:] -= a[:-1]; return (d_ & 65535).astype('<u2').T.reshape(-1).view('u1').reshape(-1, 2).T.tobytes()
def pack8(a): a = a.view('u1').astype('i4'); d_ = a.copy(); d_[1:] -= a[:-1]; return (d_ & 255).astype('u1').T.tobytes()
blob = b''; dirr = {}
for nme, dat in (('g', delta(pq(gnd))), ('t', delta(pq(topm))), ('p', pack16(P4)), ('n', pack8(NA)), ('c', pack8(CO)), ('u', pack16(UV2)), ('i', pack16(IXc[:, None])), ('P', pack16(pal[0])), ('N', pack8(pal[1])), ('C', pack8(pal[2])), ('U', pack16(pal[3])), ('I', pack16(IXi[:, None]))): c = zlib.compressobj(9, zlib.DEFLATED, -15); z_ = c.compress(dat) + c.flush(); dirr[nme] = [len(blob), len(z_), len(dat)]; blob += z_; print(nme, len(dat) // 1024, len(z_) // 1024)
open(OUT + 'world.bin', 'wb').write(blob); R2 = lambda q: [round(float(x), 3) for x in q]
json.dump(dict(dir=dirr, chunks=chunks, nv=len(P4), ni=len(IXc), imesh=imesh, inst=INST, col=[R2(c) for c in COL], pts=PTS, lamps=[R2(l) for l in LAMPS], park=PARK, home=PARK_HOME, show=SHOW, moor=MOOR, planes=[R2(p) for p in PLANES], lift=LIFT, wheel=WHL, sig=[R2(s) for s in SIGN_], glass=[R2(g) for g in GLASS], pool=POOL, roads={k: [np.round(ROADP[k][0], 2).tolist(), ROADP[k][1]] for k in RD}, sx=SX, sz=SZ, bed=[BD[0], y2, BD[1]], mount=[MX, MT, MZ], tower=[TWX, TOPY, TWZ]), open(OUT + 'world.json', 'w'), separators=(',', ':'), ensure_ascii=False, default=float); print('world.bin', len(blob) // 1024, 'KB json', os.path.getsize(OUT + 'world.json') // 1024, 'verts', len(P4), 'tris', len(IXc) // 3, round(time.time() - T0, 1))
