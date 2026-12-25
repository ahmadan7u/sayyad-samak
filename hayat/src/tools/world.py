# مرسى الورد: المدينة كلها. الناتج: شبكات بمربعات 128م، نسخ متكررة، حواجز، أرض، إضاءة محسوبة
import sys, json, zlib, os, math, numpy as np, time
from texnames import T
from props import P as PROPS
from scipy.ndimage import gaussian_filter as gf, map_coordinates
OUT = '/home/user/hayat/assets/'; rng = np.random.default_rng(11); T0 = time.time()
CY, SW = 4.0, 4.15; lin = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], 'f8') if isinstance(c, str) else np.array(c, 'f8')
V_, N_, C_, UV_, L_, F_, D_ = [], [], [], [], [], [], []   # نقاط المثلثات
COL, PTS, INST, LAMPS, ILAMP, PARK, SIGN = [], [], {}, [], [], [], []
def tris(v, n, c, uv, lay, fl=0, det=0):
    v = np.asarray(v, 'f8').reshape(-1, 3); k = len(v); V_.append(v); N_.append(np.broadcast_to(np.asarray(n, 'f8'), (k, 3))); C_.append(np.broadcast_to(np.asarray(c, 'f8'), (k, 3))); UV_.append(np.asarray(uv, 'f8').reshape(-1, 2)); L_.append(np.full(k, T[lay] if isinstance(lay, str) else lay)); F_.append(np.full(k, fl)); D_.append(np.full(k, det))
def quad(a, b, c, d, col='#ffffff', lay='plaster', uv=None, fl=0, det=0, sub=(1, 1), s=.4):   # a→b عرض، a→d ارتفاع، الوجه باتجاه (b-a)x(d-a)
    a, b, c, d = [np.array(p, 'f8') for p in (a, b, c, d)]; n = np.cross(b - a, d - a); n /= np.linalg.norm(n) + 1e-12; w, h = np.linalg.norm(b - a), np.linalg.norm(d - a); uv = uv or (0, 0, w * s, h * s); u0, v0, u1, v1 = uv; nx, ny = sub; col = lin(col)
    g = lambda i, j: ((a * (1 - i) + b * i) * (1 - j) + (d * (1 - i) + c * i) * j, (u0 + (u1 - u0) * i, v0 + (v1 - v0) * j)); Vv, Uu = [], []
    for i in range(nx):
        for j in range(ny): p = [g(i / nx, j / ny), g((i + 1) / nx, j / ny), g((i + 1) / nx, (j + 1) / ny), g(i / nx, (j + 1) / ny)]; [(Vv.append(p[q][0]), Uu.append(p[q][1])) for q in (0, 1, 2, 0, 2, 3)]
    # نصلي اللفّة حسب الناظم
    tris(Vv, n, col, Uu, lay, fl, det)
def rot2(yaw): c, s = math.cos(yaw), math.sin(yaw); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def box(x0, y0, z0, x1, y1, z1, col='#ffffff', lay='plaster', faces='nsewt', fl=0, det=0, s=.4, col_top=None, lay_top=None, sub=1, solid=False):
    q = dict(col=col, lay=lay, fl=fl, det=det, s=s); k = max(1, sub)
    if 's' in faces: quad((x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1), **q, sub=(k, 1))
    if 'n' in faces: quad((x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0), **q, sub=(k, 1))
    if 'e' in faces: quad((x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1), **q, sub=(k, 1))
    if 'w' in faces: quad((x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0), **q, sub=(k, 1))
    if 't' in faces: quad((x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0), **{**q, 'col': col_top or col, 'lay': lay_top or lay}, sub=(k, k))
    if 'b' in faces: quad((x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1), **q)
    if solid: solid_(x0, y0, z0, x1, y1, z1)
def solid_(x0, y0, z0, x1, y1, z1, yaw=0): COL.append([(x0 + x1) / 2, (z0 + z1) / 2, abs(x1 - x0) / 2, abs(z1 - z0) / 2, yaw, y0, y1, 0])
def ramp(cx, cz, hx, hz, yaw, y0, y1): COL.append([cx, cz, hx, hz, yaw, y0, y1, 1])   # بيطلع باتجاه z المحلي
CACHE = {}
def pr(n):
    if n not in CACHE: CACHE[n] = PROPS[n]().arr()
    return CACHE[n]
CNT = {}
def put(n, x, y, z, yaw=0, fl=0, sc=1, det=1, solid=None, tint=None):
    if fl == 0 and tint is None and n in ('ac', 'tank', 'solar', 'dish', 'plant'): return inst(n, x, y, z, yaw, sc, solid)
    CNT[n] = CNT.get(n, 0) + len(pr(n)['v']) // 3
    a = pr(n); R = rot2(math.radians(yaw)); v = a['v'] * sc @ R.T + [x, y, z]; nn = a['n'] @ R.T; c = a['c'] * 255 * (1 if tint is None else np.array(lin(tint)) / 255); m = a['m']; f = np.where(m == 8, fl | 8, np.where(np.isin(m, (3, 10)), fl | 32, fl)); V_.append(v); N_.append(nn); C_.append(c); UV_.append(a['uv']); L_.append(a['l']); F_.append(f); D_.append(np.full(len(v), det))
    if solid: hx, hz, y1 = solid; COL.append([x, z, hx, hz, math.radians(yaw), y, y + y1, 0])
def inst(n, x, y, z, yaw=0, sc=1, solid=None):
    INST.setdefault(n, []).append([round(x, 2), round(y, 2), round(z, 2), round(math.radians(yaw), 3), round(sc, 3)])
    if solid: COL.append([x, z, solid[0], solid[1], math.radians(yaw), y, y + solid[2], 0])
def pt(t, x, y, z, yaw=0, **k): PTS.append(dict(t=t, p=[round(x, 2), round(y, 2), round(z, 2)], h=round(math.radians(yaw), 3), **k))
# ============ الأرض ============
S = 1024; ax = np.arange(S) - 511.5; X, Z = np.meshgrid(ax, ax)   # صف=z
def nz(f, o, seed):
    r = np.random.default_rng(seed); out = np.zeros((S, S)); a = 1; t = 0
    for k in range(o): n = f * 2 ** k; g = r.random((n + 3, n + 3)); c = np.arange(S) / S * n + 1; out += a * map_coordinates(g, np.meshgrid(c, c, indexing='ij'), order=3, mode='nearest'); t += a; a *= .5
    return out / t
ss = lambda a, b, t: np.clip((t - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((t - a) / (b - a), 0, 1))
from skimage.draw import polygon2mask
from scipy.ndimage import distance_transform_edt as edt
coast = [(-215, 285), (72, 285), (80, 240), (214, 240), (222, 222), (300, 214), (392, 208), (418, 130), (405, 0), (398, -140), (372, -250), (330, -392), (120, -412), (-140, -408), (-300, -396), (-420, -300), (-478, -150), (-484, 10), (-455, 130), (-425, 205), (-392, 262), (-352, 268), (-318, 246), (-262, 262)]
n1 = nz(8, 5, 3); mk = polygon2mask((S, S), np.array([(z + 511.5 + 0, x + 511.5) for x, z in coast])); d = edt(mk) - edt(~mk); city_edge = (X > -225) & (X < 225) & (Z > 150); d = d + np.where(city_edge, 0, (n1 - .5) * 46)
d = np.where(city_edge, d, gf(d, 3))
land = np.where(d > 0, np.minimum(d * .075, 1.9) + ss(16, 60, d) * 2.4 + ss(70, 190, d) * (nz(6, 6, 5) * 15 - 2.5).clip(0) + ss(30, 90, d) * nz(20, 4, 6) * 1.4, np.maximum(d * .085, -14))
sea = -14 + 6 * nz(10, 4, 9); land = np.where(d < -120, land + ss(120, 260, -d) * (sea + 14) * .6, land)
# الجبل
MX, MZ = -345., 0.; r = np.hypot(X - MX, Z - MZ); th = np.arctan2(Z - MZ, X - MX); H0 = 74.
mt = H0 * (1 - ss(0, 1, ((r - 30) / 112).clip(0, 1) ** .86)) * (.90 + .24 * nz(14, 5, 12)) + (nz(28, 4, 13) - .5) * 9 * ss(140, 90, r) * ss(28, 48, r); land = np.maximum(land, np.where(mk, mt * ss(4, 55, d), -99))
h = land.copy()
def flat(x0, z0, x1, z1, y, bl): global h; dd = np.maximum(np.maximum(x0 - X, X - x1), np.maximum(z0 - Z, Z - z1)); w = 1 - ss(0, bl, dd); h = h * (1 - w) + y * w
flat(-262, -384, 262, -258, 5.0, 34); flat(204, 112, 388, 204, CY, 22)
flat(-206, -166, 206, 226, CY, 26)
# الشاطئ والمرسى
bm = (X > -214) & (X < 76) & (Z > 232); by = np.where(Z < 300, 2.7 - (Z - 233) * .052, -.78 - (Z - 300) * .075); by = by + np.sin(X * .09) * .12 * ss(233, 250, Z); wb = ss(-240, -205, X) * ss(84, 70, X); h = np.where(Z > 232, h * (1 - wb) + np.maximum(by, -13) * wb, h)
mar = (X > 78) & (X < 216) & (Z > 236); h = np.where(mar, -4.5 - (Z - 236).clip(0, 80) * .06, h)
h = np.where((X >= -206) & (X <= 206) & (Z > 200) & (Z <= 232.6) , CY, h); h = np.where((X > 76) & (X < 214) & (Z > 200) & (Z <= 236), CY, h)
# الطرق برا المدينة
def spline(P, n=14):
    P = np.array(P, 'f8'); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
    for i in range(1, len(Q) - 2):
        for t in np.linspace(0, 1, n, endpoint=False): a, b, c, e = Q[i - 1:i + 3]; o.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t ** 3))
    return np.array(o + [P[-1]])
def resample(p, st): s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p[:, [0, -1]], axis=0), axis=1))]; n = max(2, int(s[-1] / st)); u = np.linspace(0, s[-1], n + 1); return np.stack([np.interp(u, s, p[:, k]) for k in range(p.shape[1])], 1), s[-1]
samp = lambda f, x, z: map_coordinates(f, [np.atleast_1d(z) + 511.5, np.atleast_1d(x) + 511.5], order=1, mode='nearest')
a = np.linspace(0, 1.72 * 2 * np.pi, 60); rr = np.interp(a, [0, a[-1]], [133, 41]); mr = [(-206, 40), (-216, 40)] + [(MX + q * math.cos(t + .24), MZ + q * math.sin(t + .24)) for t, q in zip(a, rr)] + [(MX + 24 * math.cos(a[-1] + .62), MZ + 24 * math.sin(a[-1] + .62))]
RD = {}
RD['mount'] = (spline(mr, 4), 8.0, 'climb'); RD['cape'] = (spline([(-206, 220), (-245, 222), (-290, 226), (-330, 216), (-362, 222)]), 8.5, None); RD['air'] = (spline([(0, -166), (0, -200), (0, -262)]), 11, None); RD['east'] = (spline([(206, 140), (300, 140), (384, 140)]), 10, None)
RD['ring'] = (spline([(0, -212), (60, -216), (140, -222), (220, -216), (290, -180), (328, -110), (336, -30), (330, 50), (326, 110), (326, 140)]), 9.5, None)
rdist = np.full((S, S), 99.); ROADP = {}
for k, (p, w, mode) in RD.items():
    q, Ln = resample(p, 3.0); y = samp(h, q[:, 0], q[:, 1])
    if mode == 'climb': u = np.linspace(0, 1, len(q)); y = CY + (H0 - 1.2 - CY) * np.clip((u - .02) / .93, 0, 1)
    else:
        e0, e1 = y[0], y[-1]; y = gf(y, 9, mode='nearest'); m = np.minimum(np.arange(len(y)), 8) / 8; y = y * m + e0 * (1 - m); m = m[::-1]; y = y * m + e1 * (1 - m); y = np.maximum(y, 2.4)
    ROADP[k] = (np.stack([q[:, 0], y, q[:, 1]], 1), w)
def carve(pts, w, bl):
    global h, rdist; fine, _ = resample(np.stack([pts[:, 0], pts[:, 1], pts[:, 2]], 1), .7); from scipy.spatial import cKDTree
    m = np.zeros((S, S), bool); ix = np.clip((fine[:, [2, 0]] + 511.5).astype(int), 0, S - 1); m[ix[:, 0], ix[:, 1]] = 1; near = edt(~m) < w / 2 + bl + 2; c = np.argwhere(near); D, I = cKDTree(fine[:, [2, 0]]).query(c - 511.5); y = fine[I, 1]; k = 1 - ss(w / 2 + 1.2, w / 2 + bl, D); o = h[near]; h[near] = o * (1 - k) + y * k; rdist[near] = np.minimum(rdist[near], D - w / 2)
flatm = ((X >= -206) & (X <= 206) & (Z >= -166) & (Z <= 236)); hs = h.copy()
flat(MX - 1, MZ - 1, MX + 1, MZ + 1, H0 - 1.2, 1); dd = np.hypot(X - MX, Z - MZ); w_ = 1 - ss(33, 46, dd); h = h * (1 - w_) + (H0 - 1.2) * w_
for k in ('mount', 'cape', 'air', 'ring', 'east'): carve(*ROADP[k], 13 if k == 'mount' else 11)
h = np.where(flatm, hs, h); h = np.where(np.hypot(X + 372, Z - 232) < 26, 3.6 + 0 * h, h) if 1 else h
# مسبح بيتكم
HX, HZ = 300., 176.   # بيت حمود ولولو
POOL = (HX + 10.5, HZ + 5, HX + 17.5, HZ + 17); pm = (X > POOL[0]) & (X < POOL[2]) & (Z > POOL[1]) & (Z < POOL[3]); h = np.where(pm, CY - 1.7, h)
gnd = h.copy(); print('terrain', round(time.time() - T0, 1))
def G_(x, z): return float(samp(gnd, x, z)[0])
# شبكة الأرض 4م، بدون المدينة
def terrain():
    st = 4; g = np.arange(-512, 513, st); n = len(g); gx, gz = np.meshgrid(g, g); mesh = gnd - np.where(rdist < 1.0, .35, 0) - np.where((rdist >= 1.0) & (rdist < 3.2), .10, 0); y = samp(mesh, gx.ravel(), gz.ravel()).reshape(n, n); y = np.minimum(y, samp(np.where(rdist < 2.5, gnd - .2, 99), gx.ravel(), gz.ravel()).reshape(n, n)); y = np.where(np.abs(gx) == 512, -14, y); e = np.gradient(gf(gnd, 1.2)); sl = np.hypot(e[0], e[1]); sl = samp(sl, gx.ravel(), gz.ravel()).reshape(n, n); nx = -samp(gf(e[1], 1), gx.ravel(), gz.ravel()).reshape(n, n); nzz = -samp(gf(e[0], 1), gx.ravel(), gz.ravel()).reshape(n, n); nn = np.stack([nx, np.ones_like(nx), nzz], 2); nn /= np.linalg.norm(nn, axis=2, keepdims=True); nv = samp(nz(40, 3, 21), gx.ravel(), gz.ravel()).reshape(n, n)
    sand = ss(3.2, 1.9, y + (nv - .5) * 1.2); rock = ss(.50, .78, sl + (nv - .5) * .35) * (1 - sand); dirt = np.clip(ss(.30, .5, sl + (nv - .5) * .4) + ss(3.5, .5, samp(rdist, gx.ravel(), gz.ravel()).reshape(n, n)) * .8 + ss(.60, .72, nv) * .5, 0, 1) * (1 - sand) * (1 - rock)
    ix = []
    for j in range(n - 1):
        for i in range(n - 1):
            x0, z0 = g[i], g[j]; x1, z1 = x0 + st, z0 + st
            if x0 >= -206 and x1 <= 206 and z0 >= -166 and z1 <= 232: continue
            if x0 >= 76 and x1 <= 212 and z0 >= -166 and z1 <= 236: continue
            if max(y[j, i], y[j + 1, i], y[j, i + 1], y[j + 1, i + 1]) < -9: continue
            if POOL[0] - 6 < x0 < POOL[2] + 2 and POOL[1] - 6 < z0 < POOL[3] + 2: continue
            ix += [(j, i), (j + 1, i), (j + 1, i + 1), (j, i), (j + 1, i + 1), (j, i + 1)] if (i + j) % 2 else [(j, i), (j + 1, i), (j, i + 1), (j + 1, i), (j + 1, i + 1), (j, i + 1)]
    ix = np.array(ix); a, b = ix[:, 0], ix[:, 1]; v = np.stack([gx[a, b], y[a, b], gz[a, b]], 1); c = np.stack([sand[a, b], rock[a, b], dirt[a, b]], 1) * 255; V_.append(v.astype('f8')); N_.append(nn[a, b]); C_.append(c); UV_.append(v[:, [0, 2]] * .25); L_.append(np.full(len(v), 200)); F_.append(np.full(len(v), 1)); D_.append(np.zeros(len(v), int))
terrain()
def ribbon(k):
    p, w = ROADP[k]; d_ = np.gradient(p, axis=0); d_[:, 1] = 0; d_ /= np.linalg.norm(d_, axis=1, keepdims=True); s_ = np.stack([-d_[:, 2], 0 * d_[:, 0], d_[:, 0]], 1); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; hw = w / 2
    for i in range(len(p) - 1):
        a, b = p[i] + [0, .04, 0], p[i + 1] + [0, .04, 0]; al, ar, bl, br = a - s_[i] * hw, a + s_[i] * hw, b - s_[i + 1] * hw, b + s_[i + 1] * hw; tris([al, ar, br, al, br, bl], (0, 1, 0), (235, 232, 226), [(0, s[i] / 12), (1, s[i] / 12), (1, s[i + 1] / 12), (0, s[i] / 12), (1, s[i + 1] / 12), (0, s[i + 1] / 12)], 'road', 1)
        for sg, e0, e1 in ((-1, al, bl), (1, ar, br)): o0, o1 = e0 + s_[i] * sg * 1.6 - [0, .5, 0], e1 + s_[i + 1] * sg * 1.6 - [0, .5, 0]; q = [e0, e1, o1, e0, o1, o0] if sg > 0 else [e0, o1, e1, e0, o0, o1]; tris(q, (0, 1, 0), (200, 186, 160), np.array(q)[:, [0, 2]] * .3, 'dirt', 1)
    return p, s_, hw
for k in RD: ribbon(k)
# حواجز الجبل وأعمدة الطريق
p, s_, hw = ROADP['mount'][0], None, 4.0; d_ = np.gradient(p, axis=0); d_[:, 1] = 0; d_ /= np.linalg.norm(d_, axis=1, keepdims=True); s_ = np.stack([-d_[:, 2], 0 * d_[:, 0], d_[:, 0]], 1)
for i in range(16, len(p) - 6, 1):
    out = s_[i] * (1 if np.dot(s_[i], p[i] - [MX, 0, MZ]) > 0 else -1); a = p[i] + out * 4.5; b = p[i + 1] + s_[i + 1] * (1 if np.dot(s_[i + 1], p[i + 1] - [MX, 0, MZ]) > 0 else -1) * 4.5; dv = b - a; L = np.hypot(dv[0], dv[2]); 
    for y0, y1 in ((.45, .75),): n = np.cross(dv, [0, 1, 0]); n /= np.linalg.norm(n); tris([a + [0, y0, 0], b + [0, y0, 0], b + [0, y1, 0], a + [0, y0, 0], b + [0, y1, 0], a + [0, y1, 0]], n, (205, 208, 212), [(0, 0), (1, 0), (1, .2), (0, 0), (1, .2), (0, .2)], 'metal', 32); tris([a + [0, y0, 0], b + [0, y1, 0], b + [0, y0, 0], a + [0, y0, 0], a + [0, y1, 0], b + [0, y1, 0]], -n, (205, 208, 212), [(0, 0), (1, .2), (1, 0), (0, 0), (0, .2), (1, .2)], 'metal', 32)
    box(a[0] - .06, a[1] - .3, a[2] - .06, a[0] + .06, a[1] + .72, a[2] + .06, '#8a8d90', 'white', 'nsew', det=1); m = (a + b) / 2; COL.append([m[0], m[2], .12, L / 2 + .05, math.atan2(dv[0], dv[2]), m[1] - .6, m[1] + .85, 0])
# ============ اليافطات ============
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
if not os.path.exists('/tmp/ch.ttf'): f = TTFont('/home/user/ref/koora/assets/changa-arabic-800-normal.woff2'); f.flavor = None; f.save('/tmp/ch.ttf')
SG = [('سوبرماركت الكرمل', '#1f7a4d', '#ffffff'), ('كافيه عالبحر', '#123a4a', '#ffd98a'), ('بوتيك لمسة', '#f3e6da', '#8a2a4a'), ('معرض الوادي للسيارات', '#15181c', '#ffffff'), ('شرطة مرسى الورد', '#16305c', '#ffffff'), ('كنافة أبو الليل', '#e07a1e', '#fff4dc'), ('فلافل الحارة', '#2f6b2f', '#ffe9a8'), ('مجوهرات قمر', '#1c1626', '#ffd878'), ('صيدلية النور', '#ffffff', '#148a4a'), ('مخبز البركة', '#7a4422', '#ffe6bf'), ('حلاق الباشا', '#b02430', '#ffffff'), ('مكتبة حرف', '#24506e', '#f2f6fa'), ('برج القمر', '#0e1626', '#cfe0ff'), ('مطار مرسى الورد', '#1a4a80', '#ffffff'), ('سوق البلد', '#6a4020', '#ffdf9e'), ('عطارة الشام', '#5a5a1e', '#fff0c0'), ('خضار وفواكه', '#3c7a2c', '#ffffff'), ('أقمشة وعبايات', '#7a2450', '#ffe2ee'), ('محطة الوردة', '#c8281f', '#ffffff'), ('دولاب الهوا', '#d83a6a', '#ffffff'), ('المرسى', '#0f4a6a', '#ffffff'), ('زهور لولو', '#f7d6e0', '#a8285a'), ('نادي المظلات', '#ff6a2a', '#ffffff'), ('فندق النورس', '#0c3a46', '#ffe2a8')]
at = Image.new('RGB', (1024, 1024), '#222222'); dr = ImageDraw.Draw(at)
for i, (t, bg, fg) in enumerate(SG):
    x, y = i % 2 * 512, i // 2 * 85; dr.rectangle([x, y, x + 511, y + 84], fill=bg); dr.rectangle([x + 4, y + 4, x + 507, y + 80], outline=fg, width=2); s = 60
    while True:
        f = ImageFont.truetype('/tmp/ch.ttf', s, layout_engine=ImageFont.Layout.RAQM); b = dr.textbbox((0, 0), t, font=f, direction='rtl', language='ar')
        if b[2] - b[0] < 470 and b[3] - b[1] < 66: break
        s -= 2
    dr.text((x + 256 - (b[2] + b[0]) / 2, y + 42 - (b[3] + b[1]) / 2), t, font=f, fill=fg, direction='rtl', language='ar')
at.save(OUT + 'signs.webp', quality=90); SI = {t: i for i, (t, _, _) in enumerate(SG)}
def sign(name, x, y, z, w, yaw, hgt=None):   # مركز اليافطة، وجهها باتجاه yaw (0=جنوب +z)
    i = SI[name]; hh = (hgt or w * 85 / 512) / 2; R = rot2(math.radians(yaw)); q = [np.array([x, y, z]) + R @ np.array(p) for p in ((-w / 2, -hh, .09), (w / 2, -hh, .09), (w / 2, hh, .09), (-w / 2, hh, .09))]; u0, v0 = (i % 2) * .5 + .002, (i // 2) * 85 / 1024 + .002; u1, v1 = u0 + .496, v0 + 81 / 1024; tris([q[0], q[1], q[2], q[0], q[2], q[3]], R @ np.array([0, 0, 1.]), (255, 255, 255), [(u0, v1), (u1, v1), (u1, v0), (u0, v1), (u1, v0), (u0, v0)], 'white', 16 | 8)
    a, b = R @ np.array([w / 2, 0, 0]), None; c0 = np.array([x, y, z]); 
    bx = [(-w / 2 - .04, -hh - .04, -.06), (w / 2 + .04, hh + .04, .07)]; vs = lambda sx, sy, sz: c0 + R @ np.array([bx[sx][0], bx[sy][1], bx[sz][2]])
    for f in (((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1)), ((1, 0, 1), (1, 0, 0), (1, 1, 0), (1, 1, 1)), ((0, 0, 0), (0, 0, 1), (0, 1, 1), (0, 1, 0)), ((0, 1, 1), (1, 1, 1), (1, 1, 0), (0, 1, 0)), ((0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1)), ((1, 0, 0), (0, 0, 0), (0, 1, 0), (1, 1, 0))): quad(*[vs(*k) for k in f], col='#26282b', lay='white')
# ============ المدينة ============
SX, SZ = [-200, -100, 0, 100, 200], [-160, -60, 40, 140, 220]; RW = 12.0; hr = RW / 2; Cc = (232, 230, 226)
def flatq(x0, z0, x1, z1, y, lay, col, uv, fl=1, sub=(1, 1)): quad((x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0), col, lay, uv, fl, 0, sub)
for x in SX:
    for z in SZ: flatq(x - hr, z - hr, x + hr, z + hr, CY, 'asphalt', Cc, (0, 0, 3, 3))
for x in SX:
    for z0, z1 in zip(SZ[:-1], SZ[1:]):
        a, b = z0 + hr, z1 - hr; flatq(x - hr, a + 3.4, x + hr, b - 3.4, CY, 'road', Cc, (0, 0, 1, (b - a - 6.8) / 12)); flatq(x - hr, a, x + hr, a + 3.4, CY, 'cross', Cc, (0, 0, 1, 1)); flatq(x - hr, b - 3.4, x + hr, b, CY, 'cross', Cc, (0, 0, 1, 1))
for z in SZ:
    for x0, x1 in zip(SX[:-1], SX[1:]):
        a, b = x0 + hr, x1 - hr
        def rq(xa, xb, lay, v): quad((xa, CY, z + hr), (xb, CY, z + hr), (xb, CY, z - hr), (xa, CY, z - hr), Cc, lay, None, 1); u = UV_[-1]; v_ = V_[-1]; UV_[-1] = np.stack([(v_[:, 2] - z + hr) / RW, (v_[:, 0] - xa) / (xb - xa) * v], 1)
        rq(a + 3.4, b - 3.4, 'road', (b - a - 6.8) / 12); rq(a, a + 3.4, 'cross', 1); rq(b - 3.4, b, 'cross', 1)
# حواف المدينة من برا (رصيف محيط)
for x0, z0, x1, z1 in ((-214, -166, -206, 34), (-214, 46, -206, 214), (206, -166, 212, 134), (206, 146, 212, 232.6), (-206, -172, -6, -166), (6, -172, 206, -166)): flatq(x0, z0, x1, z1, SW, 'pave', '#e8e2d6', (0, 0, (x1 - x0) / 2, (z1 - z0) / 2)); solid_(x0, CY - 2, z0, x1, SW, z1); box(x0, CY - 2, z0, x1, SW, z1, '#cfc8ba', 'concrete', 'nsew')
def block(i, j, inner='pave', col='#ddd6c8'):
    x0, x1, z0, z1 = SX[i] + hr, SX[i + 1] - hr, SZ[j] + hr, SZ[j + 1] - hr; solid_(x0, CY - 2, z0, x1, SW, z1); box(x0, CY - .3, z0, x1, SW, z1, '#e2ddd2', 'concrete', 'nsew', s=.5); q = 3.6
    for a in ((x0, z0, x1, z0 + q), (x0, z1 - q, x1, z1), (x0, z0 + q, x0 + q, z1 - q), (x1 - q, z0 + q, x1, z1 - q)): flatq(*a, SW, 'pave', '#e6dfd2', (0, 0, (a[2] - a[0]) / 2, (a[3] - a[1]) / 2))
    flatq(x0 + q, z0 + q, x1 - q, z1 - q, SW, inner, col, (0, 0, (x1 - x0 - 2 * q) / 2.4, (z1 - z0 - 2 * q) / 2.4)); return x0 + q, z0 + q, x1 - q, z1 - q
STY = dict(shut=('fwin', 'plaster'), stone=('fstone', 'stone'), glass=('fglass', 'white'))
TINT = ['#f4ead6', '#f0d9bb', '#e9c9a8', '#e8dcd0', '#dfe3df', '#f2e2c6', '#e6bfa6', '#d9dfe2', '#f6f0e4']; BW, FH, GH = 3.4, 3.2, 3.8; AWN = ['#c8402e', '#2f6b4a', '#24567a', '#c8862a', '#7a2a4a']
def tree(k, x, y, z, sc=1): INST.setdefault(k, []).append([round(x, 2), round(y, 2), round(z, 2), round(rng.random() * 6.28, 3), round(sc * rng.uniform(.85, 1.15), 3)]); COL.append([x, z, .22, .22, 0, y, y + 4, 0])
def bld(x0, z0, x1, z1, fl_, style='shut', tint=None, shops='', bal=True, roof='flat', signs=(), base=None):
    tint = tint or TINT[rng.integers(len(TINT))]; up, pl = STY[style]; g0 = SW; g1 = SW + GH; top = g1 + fl_ * FH; solid_(x0, CY, z0, x1, top, z1); signs = list(signs)
    if roof == 'flat': [solid_(*q) for q in ((x0, top, z0, x1, top + .9, z0 + .22), (x0, top, z1 - .22, x1, top + .9, z1), (x0, top, z0, x0 + .22, top + .9, z1), (x1 - .22, top, z0, x1, top + .9, z1))]
    sides = dict(s=((x0, z1), (x1, z1), 0), n=((x1, z0), (x0, z0), 180), e=((x1, z1), (x1, z0), 90), w=((x0, z0), (x0, z1), -90))
    for sd, (a, b, yaw) in sides.items():
        w = math.hypot(b[0] - a[0], b[1] - a[1]); nb = max(1, round(w / BW)); A, B_ = np.array([a[0], 0, a[1]]), np.array([b[0], 0, b[1]]); at_ = lambda t, y: tuple(A * (1 - t) + B_ * t + [0, y, 0]); D = (B_ - A) / w; Nn = rot2(math.radians(yaw)) @ np.array([0, 0, 1.])
        if fl_: quad(at_(0, g1), at_(1, g1), at_(1, top), at_(0, top), tint if style != 'glass' else '#ffffff', up, (0, fl_, nb, 0), 0, 0, (max(1, nb // 2), max(1, fl_ // 2)))
        if sd in shops:
            ns = max(1, round(w / 6.8)); quad(at_(0, g0), at_(1, g0), at_(1, g1), at_(0, g1), tint, 'fshop', (0, 1, ns, 0), 0, 0, (ns, 1))
            for q in range(ns):
                t = (q + .5) / ns; c = A * (1 - t) + B_ * t + Nn * .12
                if signs: s_n = signs.pop(0); sign(s_n, c[0], g0 + GH - .42, c[2], min(5.2, w / ns * .8), yaw)
                elif rng.random() < .55: sign(['مخبز البركة', 'حلاق الباشا', 'مكتبة حرف', 'صيدلية النور', 'أقمشة وعبايات', 'زهور لولو'][rng.integers(6)], c[0], g0 + GH - .42, c[2], min(5.2, w / ns * .8), yaw)
                if rng.random() < .6:
                    aw = w / ns * .8; e0 = c - D * aw / 2; e1 = c + D * aw / 2; cc = AWN[rng.integers(5)]; o = Nn * 1.5; u = aw * .5; quad(tuple(e0 + o + [0, g0 + 2.55, 0]), tuple(e1 + o + [0, g0 + 2.55, 0]), tuple(e1 + [0, g0 + 2.95, 0]), tuple(e0 + [0, g0 + 2.95, 0]), cc, 'stripe', (0, 0, u, .8), 0, 1); quad(tuple(e1 + o + [0, g0 + 2.54, 0]), tuple(e0 + o + [0, g0 + 2.54, 0]), tuple(e0 + [0, g0 + 2.94, 0]), tuple(e1 + [0, g0 + 2.94, 0]), cc, 'stripe', (0, 0, u, .8), 0, 1); quad(tuple(e0 + o + [0, g0 + 2.33, 0]), tuple(e1 + o + [0, g0 + 2.33, 0]), tuple(e1 + o + [0, g0 + 2.55, 0]), tuple(e0 + o + [0, g0 + 2.55, 0]), cc, 'stripe', (0, 0, u, .2), 0, 1)
        else: quad(at_(0, g0), at_(1, g0), at_(1, g1), at_(0, g1), tint if style != 'glass' else '#c8ccd0', up if style != 'glass' else 'fglass', (0, 1, nb, 0), 0, 0, (max(1, nb // 2), 1))
        # بلاكين
        if bal and fl_ and style != 'glass':
            for q in range(nb):
                if (q * 7 + int(x0) + (yaw // 90)) % 4 != 1: continue
                for f in range(fl_):
                    t = (q + .5) / nb; c = A * (1 - t) + B_ * t + [0, g1 + f * FH, 0]; hw_ = min(1.5, w / nb * .47); e0, e1 = c - D * hw_, c + D * hw_; quad(tuple(e0 + [0, .06, 0] + Nn * .03), tuple(e1 + [0, .06, 0] + Nn * .03), tuple(e1 + [0, FH - .1, 0] + Nn * .03), tuple(e0 + [0, FH - .1, 0] + Nn * .03), tint, 'fbalc', (0, 1, 1, 0), 0, 1); o = Nn * 1.15; c2 = '#e8e0d0'
                    p = [e0, e1, e1 + o, e0 + o]; quad(tuple(p[3] + [0, .02, 0]), tuple(p[2] + [0, .02, 0]), tuple(p[1] + [0, .02, 0]), tuple(p[0] + [0, .02, 0]), c2, 'concrete', None, 0, 1); quad(tuple(p[0] - [0, .14, 0]), tuple(p[1] - [0, .14, 0]), tuple(p[2] - [0, .14, 0]), tuple(p[3] - [0, .14, 0]), c2, 'plaster', None, 0, 1)
                    for a_, b_ in ((p[3], p[2]), (p[2], p[1]), (p[0], p[3])):
                        quad(tuple(a_ - [0, .14, 0]), tuple(b_ - [0, .14, 0]), tuple(b_ + [0, .06, 0]), tuple(a_ + [0, .06, 0]), c2, 'plaster', None, 0, 1)
                        solidp = style == 'stone' or (int(x0) + yaw // 90) % 3 == 0
                        if solidp: quad(tuple(a_ + [0, .06, 0]), tuple(b_ + [0, .06, 0]), tuple(b_ + [0, .98, 0]), tuple(a_ + [0, .98, 0]), tint if style != 'stone' else '#ffffff', pl, None, 0, 1); quad(tuple(b_ + [0, .06, 0]), tuple(a_ + [0, .06, 0]), tuple(a_ + [0, .98, 0]), tuple(b_ + [0, .98, 0]), c2, 'plaster', None, 0, 1); continue
                        quad(tuple(a_ + [0, .93, 0]), tuple(b_ + [0, .93, 0]), tuple(b_ + [0, 1.02, 0]), tuple(a_ + [0, 1.02, 0]), '#34383a', 'white', None, 0, 1); quad(tuple(a_ + [0, .14, 0]), tuple(b_ + [0, .14, 0]), tuple(b_ + [0, .19, 0]), tuple(a_ + [0, .19, 0]), '#34383a', 'white', None, 0, 1)
                        Lb = np.linalg.norm(b_ - a_); nbar = max(2, int(Lb / .42)); dd_ = (b_ - a_) / Lb * .016
                        for g_ in range(nbar): m_ = a_ + (b_ - a_) * g_ / nbar; quad(tuple(m_ - dd_ + [0, .1, 0]), tuple(m_ + dd_ + [0, .1, 0]), tuple(m_ + dd_ + [0, .96, 0]), tuple(m_ - dd_ + [0, .96, 0]), '#34383a', 'white', None, 0, 1)
                    if rng.random() < .3: put('plant', *(c + o * .55 + D * .9 * hw_ * .7 + [0, .03, 0]), sc=.8)
        if fl_ and style != 'glass':
            for q in range(nb):
                if rng.random() < .22: t = (q + .5) / nb; f = rng.integers(fl_); c = A * (1 - t) + B_ * t + D * .0; put('ac', c[0], g1 + f * FH + .38, c[2], yaw)
        # كورنيش
        for yb, yt_, o_ in ((g1 - .16, g1 + .08, .14), (top - .12, top + .16, .24)):
            o = Nn * o_; e0, e1 = A - D * o_, B_ + D * o_; cc = '#efe8da' if style != 'glass' else '#9aa2a8'
            if yb < g1 and sd in shops and 0: continue
            quad(tuple(e0 + o + [0, yb, 0]), tuple(e1 + o + [0, yb, 0]), tuple(e1 + o + [0, yt_, 0]), tuple(e0 + o + [0, yt_, 0]), cc, 'plaster'); quad(tuple(e0 + o + [0, yt_, 0]), tuple(e1 + o + [0, yt_, 0]), tuple(B_ + [0, yt_, 0]), tuple(A + [0, yt_, 0]), cc, 'plaster'); quad(tuple(A + [0, yb, 0]), tuple(B_ + [0, yb, 0]), tuple(e1 + o + [0, yb, 0]), tuple(e0 + o + [0, yb, 0]), cc, 'plaster')
        if roof == 'flat': quad(at_(0, top), at_(1, top), at_(1, top + .9), at_(0, top + .9), tint, pl, None, 0, 0, (max(1, nb // 3), 1)); i_ = -Nn * .22; quad(tuple(B_ + i_ + [0, top, 0]), tuple(A + i_ + [0, top, 0]), tuple(A + i_ + [0, top + .9, 0]), tuple(B_ + i_ + [0, top + .9, 0]), tint, pl); quad(tuple(A + [0, top + .9, 0]), tuple(B_ + [0, top + .9, 0]), tuple(B_ + i_ + [0, top + .9, 0]), tuple(A + i_ + [0, top + .9, 0]), '#efe8da', 'plaster')
    if roof == 'flat':
        quad((x0, top, z1), (x1, top, z1), (x1, top, z0), (x0, top, z0), '#d8d0c2', 'concrete', None, 0, 0, (3, 3)); w, dp = x1 - x0, z1 - z0
        if w > 9 and dp > 9:
            box(x0 + w * .4, top, z0 + dp * .4, x0 + w * .4 + 3, top + 2.4, z0 + dp * .4 + 3, tint, pl)
            for q in range(rng.integers(2, 5)): put(['tank', 'tank', 'solar', 'dish'][rng.integers(4)], x0 + 1.6 + rng.random() * (w - 3.2), top, z0 + 1.6 + rng.random() * (dp * .32), rng.integers(4) * 90 if q else 180)
    else:
        rh = min(x1 - x0, z1 - z0) * .24; e = .5; lx = x1 - x0 >= z1 - z0; X0, X1, Z0, Z1 = x0 - e, x1 + e, z0 - e, z1 + e; mx, mz = (x0 + x1) / 2, (z0 + z1) / 2; hh = (Z1 - Z0) / 2 if lx else (X1 - X0) / 2; R0, R1 = ((X0 + hh, top + rh, mz), (X1 - hh, top + rh, mz)) if lx else ((mx, top + rh, Z0 + hh), (mx, top + rh, Z1 - hh)); c = [(X0, top, Z1), (X1, top, Z1), (X1, top, Z0), (X0, top, Z0)]
        def poly(ps, u): v = np.array(ps, 'f8'); n = np.cross(v[1] - v[0], v[2] - v[0]); n /= np.linalg.norm(n); t = [(0, i, i + 1) for i in range(1, len(v) - 1)]; q = np.array([v[k] for a_ in t for k in a_]); al = np.array(u, 'f8'); uu = q @ al * .5; vv = -q[:, 1] * 1.1; tris(q, n, (255, 250, 245), np.stack([uu, vv], 1), 'roof')
        if lx: poly([c[0], c[1], R1, R0], (1, 0, 0)); poly([c[2], c[3], R0, R1], (1, 0, 0)); poly([c[1], c[2], R1], (0, 0, 1)); poly([c[3], c[0], R0], (0, 0, 1))
        else: poly([c[0], c[1], R1], (1, 0, 0)); poly([c[1], c[2], R0, R1], (0, 0, 1)); poly([c[2], c[3], R0], (1, 0, 0)); poly([c[3], c[0], R1, R0], (0, 0, 1))
        quad((X0, top, Z0), (X1, top, Z0), (X1, top, Z1), (X0, top, Z1), '#e8dfce', 'plaster')
    return top
# كل بناية: نخلي السطح قاعدة للمشي (الحاجز فيه السور 0.9)؛ لذلك نعيد ارتفاع الكتلة لمستوى السطح
def wall(xa, za, xb, zb, y0, y1, op=(), t=.2, ci='#f3ede0', co='#f3ede0', li='plaster', lo='plaster', fi=2, fo=0, si=.35, so=.35, solid=True):
    """حيط بين نقطتين، الداخل على يسار الاتجاه. op: (s0,s1,yb,yt)"""
    A = np.array([xa, 0, za], 'f8'); B_ = np.array([xb, 0, zb], 'f8'); w = np.linalg.norm(B_ - A); D = (B_ - A) / w; Nn = np.array([D[2], 0, -D[0]]) * -1; Nn = np.array([D[2], 0, -D[0]])   # الداخل
    op = sorted(op); segs = []; s = 0
    for o in op:
        if o[0] > s: segs.append((s, o[0], y0, y1))
        if o[2] > y0: segs.append((o[0], o[1], y0, o[2]))
        if o[3] < y1: segs.append((o[0], o[1], o[3], y1))
        s = o[1]
    if s < w: segs.append((s, w, y0, y1))
    h_ = t / 2
    for a, b, ya, yb in segs:
        p = lambda s_, y, k: tuple(A + D * s_ + Nn * k * h_ + [0, y, 0]); n = max(1, int((b - a) / 2.5))
        quad(p(b, ya, 1), p(a, ya, 1), p(a, yb, 1), p(b, yb, 1), ci, li, (b * si, -ya * si, a * si, -yb * si), fi, 0, (n, 1)); quad(p(a, ya, -1), p(b, ya, -1), p(b, yb, -1), p(a, yb, -1), co, lo, (a * so, -ya * so, b * so, -yb * so), fo, 0, (n, 1))
        for s_, sg in ((a, 1), (b, -1)): q = [p(s_, ya, -1), p(s_, ya, 1), p(s_, yb, 1), p(s_, yb, -1)]; q = q if sg < 0 else [q[1], q[0], q[3], q[2]]; quad(*q, col=ci, lay='plaster', fl=fo, s=.35)
        quad(p(a, yb, -1), p(b, yb, -1), p(b, yb, 1), p(a, yb, 1), ci, 'plaster', None, fo); quad(p(a, ya, 1), p(b, ya, 1), p(b, ya, -1), p(a, ya, -1), ci, 'plaster', None, fo)
        if solid: m = A + D * (a + b) / 2; COL.append([m[0], m[2], h_, (b - a) / 2, math.atan2(D[0], D[2]), ya, yb, 0])
GLASS = []
def glass(xa, za, xb, zb, y0, y1, solid=True, mull=1.6, fr='#2a2d30'):   # زجاج شفاف حقيقي + إطارات
    GLASS.append([xa, za, xb, zb, y0, y1]); A = np.array([xa, 0, za], 'f8'); B_ = np.array([xb, 0, zb], 'f8'); w = np.linalg.norm(B_ - A); D = (B_ - A) / w; n = max(1, round(w / mull))
    for i in range(n + 1): p = A + D * w * i / n; box(p[0] - .035, y0, p[2] - .035, p[0] + .035, y1, p[2] + .035, fr, 'white', 'nsew')
    for y in (y0, y1 - .07): lo, hi = np.minimum(A, B_) - .035, np.maximum(A, B_) + .035; box(lo[0], y, lo[2], hi[0], y + .07, hi[2], fr, 'white', 'nsewtb')
    if solid: m = (A + B_) / 2; COL.append([m[0], m[2], .06, w / 2, math.atan2(D[0], D[2]), y0, y1, 0])
def floor(x0, z0, x1, z1, y, lay='parquet', col='#ffffff', s=.5, fl=2): quad((x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0), col, lay, (0, 0, (x1 - x0) * s, (z1 - z0) * s), fl | (32 if lay in ('marble', 'parquet') else 0), 0, (max(1, int((x1 - x0) / 2)), max(1, int((z1 - z0) / 2))))
def ceil(x0, z0, x1, z1, y, col='#f4f0e8', fl=2): quad((x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1), col, 'white', None, fl, 0, (max(1, int((x1 - x0) / 2.5)), max(1, int((z1 - z0) / 2.5))))
def roofslab(x0, z0, x1, z1, y, t=.35, col='#d8d0c2', walk=True): box(x0, y, z0, x1, y + t, z1, '#e9e2d4', 'plaster', 'nsewt', col_top=col, lay_top='concrete', sub=2); solid_(x0, y, z0, x1, y + t, z1)
def light(x, y, z, r=7, k=1.0): ILAMP.append([x, y, z, r, k]); box(x - .16, y - .03, z - .16, x + .16, y + .02, z + .16, '#fff2d8', 'white', 'nsewb', fl=2 | 8)
DIST = d.copy(); exec(open('/home/user/hayat/tools/city.py').read())
