# درع وخوذة وشنطة بخامات مصوّرة (من Rocketbox Military_Male_01)، مقاسهم فوق كل الأجسام
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rocket as r, numpy as np
from rocket import *
from mathutils.bvhtree import BVHTree
from mathutils import Vector
SRC = 'Military_Male_01'; CACHE = ROOT + 'build/'
W_, H_ = 1024, 1024
REG = dict(body=((0, 0, 512, 880), (.28, .10, .72, .86)), helmet=((512, 0, 512, 384), (0, .25, 1, 1)), equipment=((512, 384, 512, 256), (0, 0, 1, 1)), head=((512, 640, 512, 224), (.14, .64, 1, 1)), fab=((512, 864, 256, 160), (.36, .005, .52, .10)), web=((768, 864, 256, 160), (.44, .125, .55, .16)))
def atlas():
    d = RB + 'Professions/' + SRC + '/Textures/sm002_'; at = np.zeros((H_, W_, 4), 'f4'); nm = np.zeros((H_, W_, 3), 'f4'); nm[...] = (.5, .5, .2)
    for k, ((x, y, w, h), (u0, v0, u1, v1)) in REG.items():
        s = 'body' if k in ('fab', 'web') else k; f = d + s + '_color' + ('' if s == 'head' else '_acu') + '.tga'; im = Image.open(f).convert('RGB'); nn = Image.open(d + s + '_normal.tga').convert('RGB'); sp = Image.open(d + s + '_specular.tga').convert('RGB'); A = np.asarray(im).copy(); q = A.shape
        if k == 'helmet': # شريطة الاسم: بنغطيها بالقماش اللي جنبها
            x0, x1, y0, y1 = [int(a * b) for a, b in zip((.598, .672, .545, .602), (q[1], q[1], q[0], q[0]))]; dx = int(-.105 * q[1]); dy = int(.028 * q[0]); src = A[y0 + dy:y1 + dy, x0 + dx:x1 + dx].astype('f4'); m = np.ones(src.shape[:2], 'f4'); e = 14; rr = np.minimum(np.arange(m.shape[0]), np.arange(m.shape[0])[::-1]) / e; cc = np.minimum(np.arange(m.shape[1]), np.arange(m.shape[1])[::-1]) / e; m = np.clip(np.minimum(rr[:, None], cc[None]), 0, 1)[..., None]; A[y0:y1, x0:x1] = (A[y0:y1, x0:x1] * (1 - m) + src * m).astype('u1')
        if k == 'body': # المقبض الأسود ورا + الاسم
            x0, x1, y0, y1 = [int(a * b) for a, b in zip((.478, .532, .160, .268), (q[1], q[1], q[0], q[0]))]; A[y0:y1, x0:x1] = A[y0:y1, x0 - int(.056 * q[1]):x1 - int(.056 * q[1])]
            x0, x1, y0, y1 = [int(a * b) for a, b in zip((.47, .53, .357, .374), (q[1], q[1], q[0], q[0]))]; A[y0:y1, x0:x1] = np.median(A[y0 - 14:y0 - 4, x0:x1], 0)[None].astype('u1')
        bx = (int(u0 * q[1]), int(v0 * q[0]), int(u1 * q[1]), int(v1 * q[0])); a = np.asarray(Image.fromarray(A).crop(bx).resize((w, h), Image.LANCZOS)).astype('f4') / 255; l = a @ np.array([.3, .59, .11], 'f4'); sat = a.max(2) - a.min(2); red = (a[..., 0] > a[..., 1] * 1.35) & (a[..., 0] > .35) & (k == 'body'); l = np.where(red, l * .5, l)
        if k == 'body': yy = np.linspace(v0, v1, h)[:, None]; l = np.where((yy > .685) & (yy < .73) & (l > .5), .30, l); l = np.where(l > .80, .16 + (l - .8) * .4, l)   # الإبزيم الأبيض بيصير أسود
        g = {'helmet': .92, 'equipment': .95, 'body': .98, 'fab': .95, 'web': 1.}.get(k, 1); own = 1. if k == 'head' else 0.; c = a if own else np.stack([l * g] * 3, 2) * (.75 + .25 * a / np.maximum(a.mean(2, keepdims=True), .02)); at[y:y + h, x:x + w, :3] = np.clip(c, 0, 1); at[y:y + h, x:x + w, 3] = own
        n = np.asarray(nn.crop(bx).resize((w, h), Image.LANCZOS)).astype('f4') / 255; s_ = np.asarray(sp.crop(bx).resize((w, h), Image.LANCZOS)).astype('f4').max(2) / 255; nm[y:y + h, x:x + w, :2] = n[..., :2]; nm[y:y + h, x:x + w, 2] = s_
    # نسيج الأحزمة
    (x, y, w, h), _ = REG['web']; yy, xx = np.mgrid[0:h, 0:w]; rng = np.random.default_rng(4); L = .50 + .05 * np.sin(yy * 2.1) * np.sin(xx * 1.05 + (yy // 3) * 1.57) + rng.normal(0, .02, (h, w)); e = np.minimum(xx, w - 1 - xx) / w; L *= np.clip(.62 + e * 7, 0, 1); st = (np.abs(e - .10) < .012) & ((yy // 5) % 2 == 0); L = np.where(st, L * 1.35, L); L *= .92 + .08 * np.sin(yy * .07 + 1); at[y:y + h, x:x + w, :3] = np.clip(L, 0, 1)[..., None]; at[y:y + h, x:x + w, 3] = 0; nm[y:y + h, x:x + w] = (.5, .5, .15)
    Image.fromarray((at * 255 + .5).astype('u1'), 'RGBA').save(OUT + 'g.webp', quality=82, alpha_quality=70, exact=True, method=6); Image.fromarray((nm * 255 + .5).astype('u1'), 'RGB').resize((512, 512), Image.LANCZOS).save(OUT + 'g_n.webp', quality=88, method=6)
def mapuv(k, uv): (x, y, w, h), (u0, v0, u1, v1) = REG[k]; u = np.clip((uv[..., 0] - u0) / (u1 - u0), .002, .998); v = np.clip((1 - uv[..., 1] - v0) / (v1 - v0), .002, .998); return np.stack([(x + u * w) / W_, (y + v * h) / H_], -1)
def bodies(k):
    out = []
    for t, j in JOB.items():
        if j['k'] != k: continue
        f = CACHE + t + '.npz'
        if not os.path.exists(f):
            A = load(j['av'], False); base = None if t in 'hl' else json.load(open(ROOT + f"build/{'h' if k == 'm' else 'l'}.json"))['heads']
            for e in ('LEye', 'REye', 'MJaw'): A.h.setdefault(e, A.h['Head'])
            repose(A, k, base); np.savez(f, p=A.p, t=A.lv[A.T], w=A.W, m=np.array([A.mats[i] for i in A.mt]), u=A.uv[A.T], h=A.H)
        z = np.load(f); out.append((t, z['p'], z['t'], z['w'], z['m']))
    return out
class Shell:  # أغلفة الأجسام: كم لازم نبعد عشان ما يفوت القماش
    def __init__(s, B, test):
        s.b = []
        for t, p, tr, w, m in B: q = test(p, tr, w, m); s.b.append(BVHTree.FromPolygons([Vector(x) for x in p], tr[q].tolist()))
    def need(s, v, n, m):
        d = np.zeros(len(v))
        for b in s.b:
            for i, x in enumerate(v):
                hit = b.ray_cast(Vector(x + n[i] * .055), Vector(-n[i]), .16)
                if hit[0] is not None: d[i] = max(d[i], .055 - hit[3] + m)
        return d
def topo(p, tr):
    pid = np.unique(np.round(p, 4), axis=0, return_inverse=True)[1].ravel(); return pid, pid.max() + 1
def vnorm(p, tr, sm=True):
    pid, n = topo(p, tr) if sm else (np.arange(len(p)), len(p)); f = np.cross(p[tr[:, 1]] - p[tr[:, 0]], p[tr[:, 2]] - p[tr[:, 0]]); a = np.zeros((n, 3))
    for i in range(3): np.add.at(a, pid[tr[:, i]], f)
    a = a[pid]; return a / np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-12)
def relax(p, tr, d, it=6, keep=None):
    pid, n = topo(p, tr); E = np.unique(np.sort(np.concatenate([pid[tr[:, [0, 1]]], pid[tr[:, [1, 2]]], pid[tr[:, [2, 0]]]]), 1), axis=0); x = np.zeros(n); np.maximum.at(x, pid, d); low = x.copy()
    for _ in range(it):
        s = np.zeros(n); c = np.zeros(n); np.add.at(s, E[:, 0], x[E[:, 1]]); np.add.at(s, E[:, 1], x[E[:, 0]]); np.add.at(c, E[:, 0], 1); np.add.at(c, E[:, 1], 1); x = np.maximum(low, x * .4 + .6 * s / np.maximum(c, 1))
    return x[pid]
def bedges(p, tr): pid, _ = topo(p, tr); e = np.concatenate([tr[:, [0, 1]], tr[:, [1, 2]], tr[:, [2, 0]]]); k = np.sort(pid[e], 1); _, inv, c = np.unique(k, axis=0, return_inverse=True, return_counts=True); return pid, e[c[inv.ravel()] == 1]
def fillsmall(p, tr, n=9):  # ثقوب صغيرة بطرف الدرع
    from mathutils.geometry import tessellate_polygon
    pid, b = bedges(p, tr); nx = {}
    for i, j in b: nx.setdefault(pid[i], []).append((i, j))
    used = set(); add = []
    for i, j in b:
        if (i, j) in used: continue
        L = [i]; used.add((i, j)); cur = pid[j]
        while cur != pid[L[0]] and len(L) < 400:
            q = [x for x in nx.get(cur, []) if x not in used]
            if not q: break
            used.add(q[0]); L.append(q[0][0]); cur = pid[q[0][1]]
        if 3 <= len(L) <= n: add.append(np.array(L)[np.array([[0, a + 1, a] for a in range(1, len(L) - 1)])])
    print('   small holes', len(add)); return np.concatenate([tr] + add)
def backpanel(p, uv, W, tr, H, ny=9, nx=7):  # ورا الدرع كان مفتوح (الشنطة الأصلية بتغطيه): لوح قماش بين الطرفين
    _, b = bedges(p, tr); v = np.unique(b); q = p[v]; ok = (q[:, 2] < H[11][2] - .035) & (np.abs(q[:, 0]) < .13) & (np.abs(q[:, 0]) > .02) & (q[:, 1] > H[9][1] + .07) & (q[:, 1] < H[12][1] + .01); v = v[ok]; L = v[p[v, 0] > 0]; R = v[p[v, 0] < 0]; L = L[np.argsort(p[L, 1])]; R = R[np.argsort(p[R, 1])]; y0 = max(p[L, 1].min(), p[R, 1].min()); y1 = min(p[L, 1].max(), p[R, 1].max()); ys = np.linspace(y0 - .012, y1 + (H[12][1] + .02 - y1), ny); f = lambda S, a: np.stack([np.interp(ys, p[S, 1], a[S, i]) for i in range(a.shape[1])], 1); pl, pr, ul, ur, wl, wr = f(L, p), f(R, p), f(L, uv), f(R, uv), f(L, W), f(R, W); t = np.linspace(-.06, 1.06, nx)[None, :, None]; mixv = lambda a, b: a[:, None] * (1 - t) + b[:, None] * t
    ex = (np.maximum(ys - y1, 0) + np.minimum(ys - y0, 0)); sl = (ul[ny // 2, 1] - ul[1, 1] + ur[ny // 2, 1] - ur[1, 1]) / 2 / (ys[ny // 2] - ys[1]); ul[:, 1] += ex * sl; ur[:, 1] += ex * sl; pl[:, 1] = pr[:, 1] = ys; P = mixv(pl, pr); P[..., 2] -= .016 * np.sin(np.clip(t[..., 0], 0, 1) * math.pi); P[..., 2] += .004 * ((t[..., 0] < 0) | (t[..., 0] > 1)); T_ = []
    for a in range(ny - 1):
        for b_ in range(nx - 1): i = a * nx + b_; T_ += [[i, i + 1, i + nx], [i + 1, i + nx + 1, i + nx]]
    o = len(p); print('   back panel', len(L), len(R), round(y0, 2), round(y1, 2)); return np.concatenate([p, P.reshape(-1, 3)]), np.concatenate([uv, mixv(ul, ur).reshape(-1, 2)]), np.concatenate([W, mixv(wl, wr).reshape(-1, W.shape[1])]), np.concatenate([tr, np.array(T_) + o])
def edges(p, tr): pid, n = topo(p, tr); return pid, n, np.unique(np.sort(np.concatenate([pid[tr[:, [0, 1]]], pid[tr[:, [1, 2]]], pid[tr[:, [2, 0]]]]), 1), axis=0)
def avg(E, x): s = np.zeros_like(x); c = np.zeros((len(x), 1)); np.add.at(s, E[:, 0], x[E[:, 1]]); np.add.at(s, E[:, 1], x[E[:, 0]]); np.add.at(c, E[:, 0], 1); np.add.at(c, E[:, 1], 1); return s / np.maximum(c, 1)
def smooth(p, tr, v, it):  # تنعيم متجهات عالشبكة
    if not it: return v
    pid, n, E = edges(p, tr); x = np.zeros((n, 3)); x[pid] = v
    for _ in range(it): x = x * .5 + avg(E, x) * .5
    x = x[pid]; return x / np.maximum(np.linalg.norm(x, axis=1, keepdims=True), 1e-9)
def lap(p, tr): pid, n, E = edges(p, tr); x = np.zeros((n, 3)); x[pid] = p; return (avg(E, x) - x)[pid]
def border(p, uv, W, tr, n, d=.026):  # سماكة الطرف: بيدخل لجوا
    pid, _ = topo(p, tr); e = np.concatenate([tr[:, [0, 1]], tr[:, [1, 2]], tr[:, [2, 0]]]); k = np.sort(pid[e], 1); _, inv, c = np.unique(k, axis=0, return_inverse=True, return_counts=True); b = e[c[inv.ravel()] == 1]; o = len(p); i0, i1 = b[:, 0], b[:, 1]; m = len(b); P2 = np.concatenate([p, p[i0], p[i1], p[i0] - n[i0] * d, p[i1] - n[i1] * d]); ix = np.concatenate([i0, i1, i0, i1]); a, bb, c_, dd = [o + np.arange(m) + m * q for q in range(4)]; return P2, np.concatenate([uv, uv[ix]]), np.concatenate([W, W[ix]]), np.concatenate([tr, np.stack([bb, a, c_], 1), np.stack([bb, c_, dd], 1)])
def flat(A, q, reg):  # مثلثات منفصلة إلى نقاط
    lv = A.lv[A.T[q]]; key = np.concatenate([lv.reshape(-1, 1), np.round(A.uv[A.T[q]].reshape(-1, 2) * 8192).astype(int)], 1); un, fi, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); f = lv.reshape(-1)[fi]; return A.p[f].copy(), mapuv(reg, A.uv[A.T[q]].reshape(-1, 2)[fi]), A.W[f].copy(), inv.ravel().reshape(-1, 3)
def strip(pts, up, w, th, reg='web', rep=6.):  # شريط: مقطع منتفخ شوي عالطول
    V = []; U = []; n = len(pts); (x, y, W0, H0), _ = REG[reg]; L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))])
    for i in range(n):
        t = n1(pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]); s = n1(np.cross(t, up[i])); u = n1(np.cross(s, t))
        for a, b in ((-1, 0), (-.86, 1), (0, 1.15), (.86, 1), (1, 0)): V.append(pts[i] + s * a * w / 2 + u * b * th); q = (L[i] * rep) % 2; q = q if q < 1 else 2 - q; U.append([(x + 4 + (a * .5 + .5) * (W0 - 8)) / W_, (y + 4 + q * (H0 - 8)) / H_])
    T_ = []
    for i in range(n - 1):
        for j in range(4): a = i * 5 + j; T_ += [[a, a + 1, a + 6], [a, a + 6, a + 5]]
    return np.array(V), np.array(U), np.array(T_)
def ao(p, n, trees, R=.10, k=28):
    rng = np.random.default_rng(3); D = rng.normal(size=(k, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True); o = np.ones(len(p))
    for i in range(len(p)):
        h = 0; w = 0
        for d in D:
            c = d @ n[i]; d2 = d if c > 0 else -d; c = abs(c); w += c; q = Vector(p[i] + n[i] * .004)
            for t in trees:
                hit = t.ray_cast(q, Vector(d2), R)
                if hit[0] is not None: h += c * (1 - hit[3] / R * .7); break
        o[i] = 1 - h / w
    return np.clip(o * 1.12, .25, 1)
def joinv(*L):
    o = 0; R = [[], [], [], []]
    for p, u, w, t in L: R[0].append(p); R[1].append(u); R[2].append(w); R[3].append(np.asarray(t) + o); o += len(p)
    return [np.concatenate(x) for x in R]
def make(k):
    base = json.load(open(ROOT + f"build/{'h' if k == 'm' else 'l'}.json"))['heads']; A = load(SRC, False)
    for e in ('LEye', 'REye', 'MJaw'): A.h.setdefault(e, A.h['Head'])
    A.p0 = A.p.copy(); repose(A, k, base); B = bodies(k); H = np.array(base); mi = {m: np.nonzero(A.mt == i)[0] for i, m in enumerate(A.mats)}
    if k == 'f': # أضيق من الرجال
        c = np.array([0, 0, H[10][2]]); t = np.clip(A.W[:, [9, 10, 11, 0, 12, 13]].sum(1), 0, 1); s = np.array([.90, 1, .93]); A.p = A.p + t[:, None] * ((A.p - c) * s + c - A.p)
    isl = islands(A, A.T[mi['body']]); G = lambda *ids: mi['body'][np.isin(isl, ids)]
    def comps(m):
        tr = A.T[mi[m]]; lv = A.lv[tr]; pid = np.unique(np.round(A.p0, 4), axis=0, return_inverse=True)[1].ravel(); kk = pid[lv]; par = np.arange(kk.max() + 1)
        def fd(x):
            while par[x] != x: par[x] = par[par[x]]; x = par[x]
            return x
        for a, b, c in kk: ra, rb = fd(a), fd(b); par[rb] = ra; par[fd(c)] = fd(ra)
        return np.array([fd(a) for a in kk[:, 0]])
    torso = Shell(B, lambda p, tr, w, m: (w[tr][:, :, [0, 9, 10, 11, 12, 13]].sum(2).mean(1) > .55) & (m != 'opacity') & (m != 'head') & ~((np.abs(p[tr].mean(1)[:, 0]) < .125) & (p[tr].mean(1)[:, 1] > H[12][1] - .015)))
    items = {}
    # ---- درع
    P_, U_, Ww, Tr = flat(A, G(1104, 340, 954), 'body'); Tr = fillsmall(P_, Tr); Vh = None; n = vnorm(P_, Tr); hz = np.clip((H[12][1] + .03 - P_[:, 1]) / .10, .15, 1); d = np.minimum(torso.need(P_, n, .004), .045) * hz; d = relax(P_, Tr, d, 16); n = smooth(P_, Tr, n, 6); P_ = P_ + n * d[:, None]; P_ = P_ + smooth(P_, Tr, lap(P_, Tr) * np.clip(d / .02, 0, 1)[:, None], 0) * .5; n = vnorm(P_, Tr); print(k, 'vest push max cm', round(d.max() * 100, 1)); vb = BVHTree.FromPolygons([Vector(x) for x in P_], Tr.tolist())
    Ww2 = np.zeros_like(Ww); keep = [0, 9, 10, 11, 12, 13]; Ww2[:, keep] = Ww[:, keep]; s_ = Ww2.sum(1, keepdims=True); Ww2 = np.where(s_ > .05, Ww2 / np.maximum(s_, 1e-6), 0); Ww2[(s_ <= .05)[:, 0], 11] = 1; Vb = border(P_, U_, Ww2, Tr, n); Vp = backpanel(P_, U_, Ww2, Tr, H); Vb = joinv(Vb, (Vp[0][len(P_):], Vp[1][len(P_):], Vp[2][len(P_):], Vp[3][len(Tr):] - len(P_)))
    def onvest(p, w, tr, m=.002):  # جيوب بتنحط عالدرع
        c = p.mean(0); o = np.array([0, c[1], H[10][2]]); dr = n1((c - o) * [1, 0, 1]); hit = vb.ray_cast(Vector(o + dr * .5), Vector(-dr), .5); far = (p - o) @ dr; lo = np.percentile(far, 6)
        if hit[0] is None: return p
        rv = .5 - hit[3]; return p + dr * (rv + m - lo)
    ce = comps('equipment'); E = lambda *ids: mi['equipment'][np.isin(ce, ids)]
    def pouch(*ids): p, u, w, t = flat(A, E(*ids), 'equipment'); p = onvest(p, w, t); w2 = np.zeros_like(w); y = p[:, 1].mean(); q = np.clip((y - H[9][1]) / (H[11][1] - H[9][1]), 0, 1) * 2; i = int(min(q, 1.999)); f = q - i; w2[:, 9 + i] = 1 - f; w2[:, 10 + i] = f; return p, u, w2, t
    join = joinv
    front = [pouch(3340, 4359), pouch(5275, 6800)]; side = [pouch(1449), pouch(612), pouch(7107)]; back = [pouch(845), pouch(1359)]
    items['vest1'] = Vb; items['vest2'] = join(Vb, *front, side[0]); items['vest3'] = join(Vb, *front, *side, *back, pouch(526), pouch(1490))
    # ---- خوذة
    eye = H[LID]; sk = [(p, w, m, tr) for t, p, tr, w, m in B]; hp = []
    for p, w, m, tr in sk: q = np.unique(tr[m == 'head']); hp.append(p[q][w[q][:, 21] > .5])
    ch = comps('head'); HE = mi['helmet']; GO = mi['head'][np.isin(ch, (4212, 4199, 3774))]; EA = E(1822, 6635, 1900, 2046, 2050, 2124, 2129, 2142, 2170, 2186, 2234, 5956, 6016, 6225, 6269, 6305, 6350, 6358, 6400, 6475, 6578)
    pe = A.p[np.unique(A.lv[A.T[mi['head'][ch == 4163]]])]; hs = 1.0 if k == 'm' else .97; ey0 = A.H[LID] if np.abs(A.H[LID] - A.H[21]).sum() > .01 else eye
    cen = np.array([0, eye[1] + .035, H[21][2] + .012]); parts = {}
    for nm, q, reg in (('h', HE, 'helmet'), ('g', GO, 'head'), ('e', EA, 'equipment')): p, u, w, t = flat(A, q, reg); w[:] = 0; w[:, 21] = 1; p = (p - cen) * hs + cen; parts[nm] = [p, u, w, t]
    skb = [BVHTree.FromPolygons([Vector(x) for x in p], tr[m == 'head'].tolist()) for p, w, m, tr in sk]
    # نكبّر الخوذة لحد ما تغطي كل الروس (الجلد فوق الحاجب، بدون الشعر الطويل)
    p, u, w, t = parts['h']; hv = BVHTree.FromPolygons([Vector(x) for x in p], t.tolist()); need = []
    for q in hp:
        q = q[(q[:, 1] > eye[1] + .045)]; dd = q - cen; L = np.linalg.norm(dd, axis=1)
        for a, l in zip(dd, L):
            hit = hv.ray_cast(Vector(cen + a / l * .3), Vector(-a / l), .3)
            if hit[0] is not None: need.append((l + .006) / (.3 - hit[3]))
    sc = float(np.clip(np.percentile(need, 88), 1, 1.12)); print(k, 'helmet scale', round(sc, 3), 'max', round(max(need), 3)); dy = .004
    for nm in parts: parts[nm][0] = (parts[nm][0] - cen) * [sc, 1 + (sc - 1) * .8, sc] + cen + [0, dy, 0]
    items['helm1'] = parts['h']; items['helm2'] = join(parts['h'], parts['g']); items['helm3'] = join(parts['h'], parts['g'], parts['e'])
    # ---- شنط: نفس الشنطة المصوّرة، مكبّرة، مع جيوب ولفة وأحزمة
    P0, U0, W0, T0 = flat(A, G(421, 1150, 527, 595), 'body'); zb = P_[(np.abs(P_[:, 0]) < .10) & (P_[:, 1] > H[10][1])][:, 2].min(); c = np.array([0, P0[:, 1].mean(), P0[:, 2].max()]); allT = np.concatenate([p for t, p, tr, w, m in B] + [P_])
    tw = np.concatenate([w for t, p, tr, w, m in B] + [Ww2])[:, [0, 9, 10, 11, 12, 13]].sum(1); tor = np.concatenate([P_, *[p[(w[:, [0, 9, 10, 11, 12, 13]].sum(1) > .8) & (np.abs(p[:, 0]) > .06)] for t, p, tr, w, m in B if t in 'hl']])
    fabU = lambda uv: np.stack([(REG['fab'][0][0] + 3 + uv[:, 0] * (REG['fab'][0][2] - 6)) / W_, (REG['fab'][0][1] + 3 + uv[:, 1] * (REG['fab'][0][3] - 6)) / H_], 1)
    def box(c, s, bev, seg=3, reg='fab', sag=0.):  # صندوق منفوخ بالقماش
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.mesh.primitive_cube_add(size=1); ob = bpy.context.object; ob.scale = s; bpy.ops.object.transform_apply(scale=True); md = ob.modifiers.new('b', 'BEVEL'); md.width = bev; md.segments = seg; bpy.ops.object.modifier_apply(modifier='b'); me = ob.data; me.calc_loop_triangles(); v = np.array([x.co for x in me.vertices]); t = np.array([x.vertices for x in me.loop_triangles]); f = v[t]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); ax = np.abs(nn).argmax(1); vv = f.reshape(-1, 3); a3 = np.repeat(ax, 3); u = np.where(a3 == 0, vv[:, 2], vv[:, 0]); w_ = np.where(a3 == 1, vv[:, 2], vv[:, 1]); uv = np.stack([u, w_], 1) * 2.1 + .5; uv = np.abs((uv + 1) % 2 - 1); vv = vv.copy(); vv[:, 1] -= sag * np.maximum(0, -vv[:, 2]) ; return vv + c, fabU(uv), np.zeros((len(vv), NX)), np.arange(len(vv)).reshape(-1, 3)
    def roll(c, L, R0):
        n_ = 14; V = []; U = []; T_ = []; prof = [(0, .0), (0, .55), (.0, .82), (.012, 1), (L - .012, 1), (L, .82), (L, .55), (L, 0)]
        for i, (x, q) in enumerate(prof):
            for j in range(n_ + 1): a = j / n_ * 2 * math.pi; V.append([x - L / 2, math.sin(a) * R0 * q, math.cos(a) * R0 * q]); U.append([abs((x * 3) % 2 - 1), abs((a / math.pi * 1.0) % 2 - 1)])
        for i in range(len(prof) - 1):
            for j in range(n_): a = i * (n_ + 1) + j; T_ += [[a, a + n_ + 2, a + 1], [a, a + n_ + 1, a + n_ + 2]]
        return np.array(V) + c, fabU(np.array(U)), np.zeros((len(V), NX)), np.array(T_)
    def flat_uv(v, reg, su, sv): (x, y, w, h), _ = REG[reg]; q = lambda a: np.abs((a + 1) % 2 - 1); return np.stack([(x + 3 + q(v[:, 0] * su + .5) * (w - 6)) / W_, (y + 3 + q(v[:, 1] * sv + .5) * (h - 6)) / H_], 1)
    def band(pts, up, w=.026, th=.0035): v, u, t = strip(np.array(pts, float), np.array(up, float), w, th); return v, u, np.zeros((len(v), NX)), t
    def bag(c, s, bev, taper=.0, bulge=.0, seg=4):  # كيس قماش: منفوخ من النص وأضيق من فوق
        v, u, w, t = box([0, 0, 0], s, bev, seg); y = v[:, 1] / s[1]; k_ = 1 - taper * (y + .5); v = v * np.stack([k_, np.ones(len(v)), np.where(v[:, 2] < 0, 1 + bulge * np.cos(np.clip(y * 1.9, -1.5, 1.5)) * np.cos(np.clip(v[:, 0] / s[0] * 2.4, -1.5, 1.5)), 1)], 1); return v + np.array(c), u, w, t
    def buckle(c, w=.034): v, u, w_, t = box(c, (w, .022, .009), .003, 1); (x, y, W0, H0), _ = REG['head']; u[:] = [(x + W0 * .50) / W_, (y + H0 * .72) / H_]; return v, u, w_, t
    for nm, (w, h, d) in dict(pack1=(.262, .36, .115), pack2=(.315, .455, .165)).items():
        top = H[12][1] + (.0 if nm == 'pack1' else .055); yc = top - h / 2; zf = zb - .004; big = nm == 'pack2'; Y = lambda a: yc + h * a; L = [bag([0, yc, zf - d / 2], (w, h, d), .038, .10, .16, 5)]
        L += [bag([0, Y(.465), zf - d * .50], (w * .99, h * .15, d * 1.10), .026, .0, .10)]                             # الغطا
        pz = zf - d * 1.10; ph = h * (.40 if big else .38); L += [bag([0, Y(-.24), pz - .020], (w * .78, ph, .062), .020, .04, .22), bag([0, Y(-.24) + ph * .44, pz - .026], (w * .80, ph * .22, .068), .015, 0, .2)]   # الجيب القدامي وغطاه
        for s_ in (1, -1):
            x1 = s_ * w * .27; zt = zf - d * .5; dd = d * .56 + .004; top_y = Y(.465) + h * .075 + .004
            L.append(band([[x1, top_y - .002, zf - d * .35], [x1, top_y + .001, zf - d * .62], [x1, top_y - .014, zf - d * 1.07 - .004], [x1, top_y - .050, zf - d * 1.115 - .004], [x1, Y(.25), zf - d * 1.15], [x1, Y(.10), zf - d * 1.165], [x1, Y(-.02), pz - .046], [x1, Y(-.10), pz - .062]], [[0, 1, -.1], [0, 1, -.3], [0, .7, -.7], [0, .1, -1], [0, 0, -1], [0, 0, -1], [0, .3, -1], [0, 0, -1]])); L.append(buckle([x1, Y(.18), zf - d * 1.165 - .006]))
            if big: L += [bag([s_ * (w * .5 + .022), Y(-.20), zf - d * .52], (.066, h * .42, d * .70), .020, .05, 0), bag([s_ * (w * .5 + .023), Y(-.20) + h * .185, zf - d * .52], (.070, h * .085, d * .74), .013)]
            else: L += [bag([s_ * (w * .5 + .010), Y(-.26), zf - d * .52], (.040, h * .30, d * .62), .013)]
        for q in ((.30, .22, .14) if big else (.28, .18)): L.append(band([[-w * .40, Y(q), zf - d * 1.045], [-w * .22, Y(q), zf - d * 1.135], [0, Y(q), zf - d * 1.165], [w * .22, Y(q), zf - d * 1.135], [w * .40, Y(q), zf - d * 1.045]], [[-.4, 0, -1], [-.2, 0, -1], [0, 0, -1], [.2, 0, -1], [.4, 0, -1]], .024, .003))
        L.append(band([[-.035, top + .004, zf - .012], [-.030, top + .036, zf - .010], [0, top + .046, zf - .010], [.030, top + .036, zf - .010], [.035, top + .004, zf - .012]], [[-1, 0, 0], [-.7, .7, 0], [0, 1, 0], [.7, .7, 0], [1, 0, 0]], .022, .004))
        if big:
            R0 = .060; yr = yc - h / 2 - R0 + .012; zr = zf - d * .55; L += [roll([0, yr, zr], w * 1.22, R0)]
            for s_ in (1, -1): a = np.linspace(-.3, 2 * math.pi - .3, 16); L.append(band(np.stack([np.full(16, s_ * w * .36), yr + np.sin(a) * (R0 + .002), zr + np.cos(a) * (R0 + .002)], 1), np.stack([np.zeros(16), np.sin(a), np.cos(a)], 1), .024, .003)); L.append(buckle([s_ * w * .36, yr, zr - R0 - .006]))
        # أحزمة الكتاف
        for s in (1, -1):
            x0 = .112 if k == 'm' else .098; f = tor[np.abs(tor[:, 0] - s * x0) < .028]; f = f[f[:, 1] > H[10][1] - .06]; o2 = np.array([H[14][1] - .10, H[10][2]]); an = np.linspace(-.75, math.pi + .42, 19); pts = []; upv = []; rr = []
            fr = f[:, [1, 2]] - o2; fa = np.arctan2(fr[:, 0], fr[:, 1]); fl_ = np.hypot(fr[:, 0], fr[:, 1])
            for a in an: q = np.abs((fa - a + math.pi) % (2 * math.pi) - math.pi) < .13; rr.append(np.percentile(fl_[q], 96) if q.sum() > 2 else np.nan)
            rr = np.array(rr); ok = ~np.isnan(rr); rr = np.interp(an, an[ok], rr[ok])
            rr = np.array(rr)
            for _ in range(3): rr[1:-1] = np.maximum(rr[1:-1], (rr[:-2] + rr[2:]) / 2 - .001)
            rr += .006
            for a, q in zip(an, rr): pts.append([s * (x0 + .010 * abs(math.cos(a))), math.sin(a) * q + o2[0], math.cos(a) * q + o2[1]]); upv.append([0, math.sin(a), math.cos(a)])
            v, u, t = strip(np.array(pts), np.array(upv), .058, .011); L.append((v, u, np.zeros((len(v), NX)), t))
        p, u, w_, t = join(*L); hz = np.clip((p[:, 2] - zb) / .05, 0, 1); w_[:] = 0; w_[:, 11] = 1; items[nm] = [p, u, w_, t]
    blob = b''; meta = {}; tb = BVHTree.FromPolygons([Vector(x) for x in B[0][1]], B[0][2].tolist())
    for nm, (p, u, w, t) in items.items():
        t = np.asarray(t); f = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]); fn = f / np.maximum(np.linalg.norm(f, axis=1, keepdims=True), 1e-12); pid = np.unique(np.round(p, 4), axis=0, return_inverse=True)[1].ravel(); vi = t.ravel(); fi = np.repeat(np.arange(len(t)), 3); N = np.zeros((len(vi), 3)); by = {}
        for a, b in enumerate(pid[vi]): by.setdefault(b, []).append(a)
        for L in by.values():
            fa = f[fi[L]]; fb = fn[fi[L]]; c_ = fb @ fb.T; N[L] = (c_ > .55).astype(float) @ fa
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); un, ix, inv = np.unique(np.concatenate([np.round(p[vi], 5), np.round(N, 2)], 1), axis=0, return_index=True, return_inverse=True); me = BVHTree.FromPolygons([Vector(x) for x in p], t.tolist()); a_ = ao(p[vi][ix], N[ix], [me, tb])[inv.ravel()]; v, I = pack(p[vi], N, u[vi], w[vi], np.full(len(vi), 8), np.arange(len(vi)).reshape(-1, 3), np.round(a_ * 255)); vb_ = v.tobytes(); ib = I.astype('<u2').tobytes(); meta[nm] = [len(blob), len(v), len(blob) + len(vb_), I.size, 0]; blob += vb_ + ib; blob += b'\0' * (-len(blob) % 4); print(k, nm, len(v), I.size // 3, 'y', p[:, 1].min().round(2), p[:, 1].max().round(2), 'z', p[:, 2].min().round(2))
    open(OUT + 'g_' + k + '.bin', 'wb').write(blob); json.dump(meta, open(ROOT + f'build/g_{k}.json', 'w'))
if __name__ == '__main__':
    if sys.argv[1] == 'tex': atlas()
    else: make(sys.argv[1])
