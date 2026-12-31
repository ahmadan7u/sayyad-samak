# ناس حقيقيين (Microsoft Rocketbox، رخصة MIT): جسم وصورة حقيقية → نفس هيكل اللعبة ونفس وضعية البداية
# python -I rocket.py TAG AVATAR   بيكتب assets/ch/TAG.bin + TAG.webp + TAG_n.webp + build/TAG.json
import sys, os, json, glob, math
import numpy as np, bpy
from PIL import Image
ROOT = '/home/user/nafas/'; OUT = ROOT + 'assets/ch/'; RB = '/home/user/microsoft/microsoft-rocketbox/Assets/Avatars/'
REST = json.load(open(ROOT + 'tools/rest.json'))   # وضعية البداية اللي مسجّلة عليها الحركات
PAR = [-1, 0, 1, 2, 3, 0, 5, 6, 7, 0, 9, 10, 11, 11, 12, 14, 15, 13, 17, 18, 11, 20]
for s in range(2):
    for f in range(5):
        for j in range(3): PAR.append(22 + s * 15 + f * 3 + j - 1 if j else (19 if s else 16))
J = {'Pelvis': 0, 'L Thigh': 1, 'L Calf': 2, 'L Foot': 3, 'L Toe0': 4, 'R Thigh': 5, 'R Calf': 6, 'R Foot': 7, 'R Toe0': 8, 'Spine': 9, 'Spine1': 10, 'Spine2': 11, 'L Clavicle': 12, 'R Clavicle': 13, 'L UpperArm': 14, 'L Forearm': 15, 'L Hand': 16, 'R UpperArm': 17, 'R Forearm': 18, 'R Hand': 19, 'Neck': 20, 'Head': 21}
for s, S in enumerate('LR'):
    for f, F in enumerate((1, 2, 3, 4, 0)):
        for j in range(3): J[f'{S} Finger{F}{j or ""}'] = 22 + s * 15 + f * 3 + j
LID, EYL, EYR, JAW, NX = 52, 53, 54, 55, 56
n1 = lambda v: v / max(np.linalg.norm(v), 1e-9)
def frame(d, h): z = n1(d); x = n1(h - z * (h @ z)); return np.stack([x, np.cross(z, x), z], 1)
def rot(a, b):  # أقصر لفة من a لـ b
    a, b = n1(a), n1(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def axr(a, t): K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + math.sin(t) * K + (1 - math.cos(t)) * K @ K
def hand(h, s):  # راحة الكف واتجاه الأصابع
    o = 22 + s * 15; kn = (h[o + 3] + h[o + 6]) / 2; k2 = (h[o + 4] + h[o + 7]) / 2; a = n1(h[o + 9] - h[o]); fw = k2 - kn; palm = n1(np.cross(a, fw) * (-1 if s else 1)); return palm, n1(fw), kn   # جهة راحة الكف (الإبهام بينثني عليها)
def fing(h):
    out = []
    for s in range(2):
        o = 22 + s * 15; palm, fw, kn = hand(h, s); q = [palm, fw]
        for f in range(5):
            b = o + f * 3; d = n1(h[b + 1] - h[b]) if f < 4 else n1(h[b + 2] - h[b + 1]); c = np.cross(d, palm) if f < 4 else np.cross(d, kn + palm * .05 - h[b + 1]); q.append(n1(c))
        out.append(q)
    return out
class Av: pass
def load(av, facial=True):
    d = glob.glob(RB + '*/' + av)[0] + '/'; f = d + 'Export/' + av + ('_facial.fbx' if facial else '.fbx')
    bpy.ops.wm.read_factory_settings(use_empty=True); so = os.dup(1); nul = os.open(os.devnull, os.O_WRONLY); os.dup2(nul, 1)
    try: bpy.ops.import_scene.fbx(filepath=f, use_anim=False, automatic_bone_orientation=False)
    finally: os.dup2(so, 1)
    ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]; ar = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]; me = ob.data; me.calc_loop_triangles(); M = np.array(ob.matrix_world); A = Av(); A.d = d; A.name = av
    G = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float); L = G @ M[:3, :3]; T = G @ M[:3, 3]
    co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', co); A.p = co.reshape(-1, 3) @ L.T + T
    A.T = np.zeros(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('loops', A.T); A.T = A.T.reshape(-1, 3); A.lv = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', A.lv); A.uv = np.zeros(len(me.loops) * 2); me.uv_layers[0].data.foreach_get('uv', A.uv); A.uv = A.uv.reshape(-1, 2)
    A.mt = np.zeros(len(me.loop_triangles), 'i4'); me.loop_triangles.foreach_get('material_index', A.mt); A.mats = [m.name.split('_', 1)[1] if m else '' for m in me.materials]; A.pre = me.materials[0].name.split('_')[0]
    cn = np.zeros(len(me.loops) * 3); me.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3) @ L.T; A.n = cn / np.maximum(np.linalg.norm(cn, axis=1, keepdims=True), 1e-9)
    MA = np.array(ar.matrix_world); A.h = {b.name.replace('Bip01 ', ''): G @ (MA[:3, :3] @ np.array(b.head_local) + MA[:3, 3]) for b in ar.data.bones}; up = {b.name.replace('Bip01 ', ''): b.parent.name.replace('Bip01 ', '') if b.parent else None for b in ar.data.bones}
    A.W = np.zeros((len(A.p), NX)); gn = [g.name.replace('Bip01 ', '') for g in ob.vertex_groups]; A.raw = {}
    for v in me.vertices:
        for g in v.groups:
            n = gn[g.group]; A.raw.setdefault(n, []).append((v.index, g.weight)); q = n
            while q is not None and q not in J: q = up.get(q)
            A.W[v.index, J.get(q, 0)] += g.weight
    A.W /= np.maximum(A.W.sum(1, keepdims=True), 1e-9)
    A.key = {}
    if me.shape_keys:
        K = me.shape_keys.key_blocks; b = np.zeros(len(me.vertices) * 3); K['Basis'].data.foreach_get('co', b); b = b.reshape(-1, 3)
        for n in ('AK_09_EyeBlinkLeft', 'AK_10_EyeBlinkRight', 'AK_25_JawOpen', 'HB_07_MouthSmile', 'AK_44_MouthSmileLeft', 'AK_45_MouthSmileRight', 'AK_07_CheekSquintLeft', 'AK_08_CheekSquintRight'):
            if n in K: c = np.zeros_like(b).ravel(); K[n].data.foreach_get('co', c); A.key[n] = (c.reshape(-1, 3) - b) @ L.T
    return A
def tex(A, part, kind):
    f = [x for x in glob.glob(A.d + f'Textures/{A.pre}_{part}_{kind}*.tga') if ' - ' not in x]; return Image.open(sorted(f, key=len)[0]) if f else None
def tri_uv(A, m): t = A.T[A.mt == A.mats.index(m)]; return t, A.uv[t]
def islands(A, tris):  # جزر الصورة: مثلثات بتشترك بنفس النقطة ونفس الإحداثي
    key = np.unique(np.concatenate([A.lv[tris].reshape(-1, 1), np.round(A.uv[tris].reshape(-1, 2) * 4096).astype(int)], 1), axis=0, return_inverse=True)[1].ravel().reshape(-1, 3); par = np.arange(key.max() + 1)
    def fd(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for a, b, c in key: ra, rb, rc = fd(a), fd(b), fd(c); par[rb] = ra; par[fd(rc)] = ra
    return np.array([fd(a) for a in key[:, 0]])
SC = {'m': .985, 'f': .985}
def repose(A, k, base):
    """لفّ العظام لوضعية البداية تبع اللعبة، وبعدين قياس العظام بيصير مثل القياس الأساسي (عشان الدرع ومسكة الإيد تزبط عالكل)"""
    s = SC[k]; A.p = A.p * s; h = np.zeros((NX, 3))
    for n, i in J.items(): h[i] = A.h[n] * s
    for i in range(22, 52):
        if not h[i].any(): h[i] = h[PAR[i]]
    A.key = {a: b * s for a, b in A.key.items()}; h[EYL] = A.h['LEye'] * s; h[EYR] = A.h['REye'] * s; h[JAW] = A.h['MJaw'] * s; h[LID] = (h[EYL] + h[EYR]) / 2; R0 = np.array(REST[k]); R = np.stack([np.eye(3)] * NX)
    if k == 'f': h[[0, 1, 5], 2] -= .034 * s; h[9, 2] -= .022 * s; h[10, 2] -= .012 * s   # مفصل الورك لجوا الجسم مثل الرجال، عشان الجسم يضل فوق القدمين
    ang = lambda v: math.atan2(v[2], v[1]); R[[9, 10, 11, 12, 13]] = axr(np.array([1., 0, 0]), ang(R0[20] - R0[0]) - ang(h[20] - h[0]))   # ميلان الظهر
    for a in (14, 17):
        hr = np.cross(R0[a + 1] - R0[a], R0[a + 2] - R0[a + 1]); ho = np.cross(h[a + 1] - h[a], h[a + 2] - h[a + 1]); R[a] = frame(R0[a + 1] - R0[a], hr) @ frame(h[a + 1] - h[a], ho).T; R[a + 1] = frame(R0[a + 2] - R0[a + 1], hr) @ frame(h[a + 2] - h[a + 1], ho).T
        sd = int(a == 17); p1, f1, _ = hand(R0, sd); p0, f0, _ = hand(h, sd); R[a + 2] = frame(f1, p1) @ frame(f0, p0).T
        for f in range(5):
            b = 22 + sd * 15 + f * 3; Rp = R[a + 2]
            for j in range(2): d0 = h[b + j + 1] - h[b + j]; d1 = R0[b + j + 1] - R0[b + j]; Rp = rot(Rp @ d0, d1) @ Rp; R[b + j] = Rp
            R[b + 2] = Rp
    for a in (1, 5):
        for j in range(2): R[a + j] = rot(h[a + j + 1] - h[a + j], R0[a + j + 1] - R0[a + j])
        y = lambda v: math.atan2(v[0], v[2]); R[a + 2] = R[a + 3] = axr(np.array([0, 1., 0]), y(R0[a + 3] - R0[a + 2]) - y(h[a + 3] - h[a + 2]))
    P2 = PAR + [21] * 4; H = np.zeros((NX, 3)); H[0] = h[0]
    for i in range(1, NX): H[i] = H[P2[i]] + R[P2[i]] @ (h[i] - h[P2[i]])
    Mx = R.copy()
    if base is not None:  # نفس قياس الهيكل الأساسي
        B = np.array(base); B = B + [0, 0, 0]; H2 = H.copy(); H2[:22] = B[:22]
        for i in range(22, 52): H2[i] = B[i]
        for i in range(52, NX): H2[i] = H2[21] + (H[i] - H[21])
        for a, c in ((1, 2), (2, 3), (5, 6), (6, 7), (14, 15), (15, 16), (17, 18), (18, 19)):
            d = n1(H2[c] - H2[a]); q = np.linalg.norm(H2[c] - H2[a]) / np.linalg.norm(H[c] - H[a]); Mx[a] = (np.eye(3) + (q - 1) * np.outer(d, d)) @ R[a]
        H = H2
    v = np.zeros_like(A.p); N = np.zeros((len(A.p), 3, 3))
    for i in range(NX):
        w = A.W[:, i:i + 1]
        if w.any(): v += w * ((A.p - h[i]) @ Mx[i].T + H[i]); N += w[:, :, None] * R[i]
    for n in A.key: A.key[n] = np.einsum('nij,nj->ni', N, A.key[n])
    A.n = np.einsum('nij,nj->ni', N[A.lv], A.n); A.n /= np.maximum(np.linalg.norm(A.n, axis=1, keepdims=True), 1e-9); fl = np.sort(v[:, 1])[:12].mean() if base is None else 0; ft = np.isin(A.W.argmax(1), (3, 4, 7, 8)); lo = np.sort(v[ft, 1])[:12].mean(); v[:, 1] -= lo * (1 if base is None else np.clip(1 - v[:, 1] / .30, 0, 1)); A.p = v
    if base is None: H[:, 1] -= lo
    A.H = H; A.R = R; return A
def face(A, smile=0.):
    """الجفون والعيون والفك: كل وحدة مفصل، والأوزان محسوبة من أشكال الوجه الأصلية"""
    H = A.H
    if smile:
        for n in ('AK_44_MouthSmileLeft', 'AK_45_MouthSmileRight'):
            if n in A.key: A.p = A.p + A.key[n] * smile
        for n in ('AK_07_CheekSquintLeft', 'AK_08_CheekSquintRight'):
            if n in A.key: A.p = A.p + A.key[n] * smile * .5
    hd = 21; mv = np.zeros((len(A.p), NX))
    def fit(ds, piv, ang):
        q = A.p - piv; r = q @ axr(np.array([1., 0, 0]), ang).T - q; return np.clip((ds * r).sum(1) / np.maximum((r * r).sum(1), 1e-10), 0, 1)
    if 'AK_25_JawOpen' in A.key: mv[:, JAW] = fit(A.key['AK_25_JawOpen'], H[JAW], .19)
    if 'AK_09_EyeBlinkLeft' in A.key: d = A.key['AK_09_EyeBlinkLeft'] + A.key['AK_10_EyeBlinkRight']; mv[:, LID] = fit(d, H[LID], .85)
    for n, i in (('LEye', EYL), ('REye', EYR)):
        for v, w in A.raw.get(n, []): mv[v] = 0; mv[v, i] = w
    mv[mv < .03] = 0; t = mv.sum(1); ok = t > 0; f = np.minimum(1, A.W[:, hd] / np.maximum(t, 1e-9)); mv *= f[:, None]; A.W[:, hd] -= mv.sum(1) * ok; A.W += mv; A.W = np.maximum(A.W, 0); A.W /= A.W.sum(1, keepdims=True); A.eye = [A.raw.get(n) and len(A.raw[n]) for n in ('LEye', 'REye')]
# ---------- الصورة: جسم + راس + شعر بصورة وحدة. الشفافية بالجسم والراس = وين الجلد
def lin(im, w, h, mode='RGB'): return np.asarray(im.convert(mode).resize((w, h), Image.LANCZOS)).astype('f4') / 255
def blur(a, r):
    from scipy.ndimage import gaussian_filter
    return gaussian_filter(a, r)
def raster(uv, w, h, pad=0):  # خريطة المثلثات عالصورة
    from PIL import ImageDraw
    im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im)
    for t in uv: d.polygon([(float(x) * w, (1 - float(y)) * h) for x, y in t], fill=255, outline=255)
    return np.asarray(im) > 0
def skinmask(a, ref):
    l = a @ np.array([.3, .59, .11], 'f4'); s = a.sum(2, keepdims=True) + 1e-4; c = a / s; rl = ref @ np.array([.3, .59, .11]); rc = ref / ref.sum(); d = np.sqrt(((c - rc) ** 2).sum(2)); m = np.clip(1.9 - d / .062, 0, 1) * np.clip((l - rl * .30) / (rl * .24), 0, 1); return blur(m, a.shape[0] / 460)
def grade(a, sat=1., gain=1., gam=1.):
    l = (a @ np.array([.3, .59, .11], 'f4'))[..., None]; return np.clip((l + (a - l) * sat) * gain, 0, 1) ** gam
def stamp(a, boxes):  # شطب شارة أو رسمة: قماش من مكان ثاني بنفس الصورة، والحدود بتتطابق مع اللي حواليها (Poisson)
    from scipy.sparse import coo_matrix
    from scipy.sparse.linalg import spsolve
    h, w = a.shape[:2]
    for x0, y0, x1, y1, dx, dy in boxes:
        X0, Y0, X1, Y1 = [int(round(v)) for v in (x0 * w, y0 * h, x1 * w, y1 * h)]; DX, DY = int(round(dx * w)), int(round(dy * h)); n, m = Y1 - Y0, X1 - X0; src = a[Y0 + DY:Y1 + DY, X0 + DX:X1 + DX].copy(); dst = a[Y0:Y1, X0:X1]; e = dst - src; id_ = -np.ones((n, m), int); inn = np.zeros((n, m), bool); inn[1:-1, 1:-1] = True; id_[inn] = np.arange(inn.sum()); N = inn.sum(); yy, xx = np.nonzero(inn); r = [np.arange(N)]; c = [np.arange(N)]; v = [np.full(N, 4.)]; b = np.zeros((N, 3))
        for ox, oy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = id_[yy + oy, xx + ox]; k = q >= 0; r.append(np.nonzero(k)[0]); c.append(q[k]); v.append(np.full(k.sum(), -1.)); b[~k] += e[yy + oy, xx + ox][~k]
        M = coo_matrix((np.concatenate(v), (np.concatenate(r), np.concatenate(c))), (N, N)).tocsc(); d = np.stack([spsolve(M, b[:, i]) for i in range(3)], 1); out = src.copy(); out[inn] += d; out[~inn] = dst[~inn]; a[Y0:Y1, X0:X1] = np.clip(out, 0, 1)
    return a
def bleed(a, al, n=48):  # لون الشعر بيمتد برا حدوده عشان ما يطلع طرف أسود أو أبيض
    m = (al > .35).astype('f4'); c = a * m[..., None]; from scipy.ndimage import distance_transform_edt
    ix = distance_transform_edt(m < .5, return_distances=False, return_indices=True); f = a[ix[0], ix[1]]; k = np.clip(al / .5, 0, 1)[..., None]; return a * k + f * (1 - k)
def build(tag, av, k, base=None, hero=False, smile=0., opts={}):
    A = load(av); repose(A, k, base); face(A, smile); S = 1024 if hero else 512; W_, H_ = S * 2, S + S // 2; at = np.zeros((H_, W_, 4), 'f4'); at[..., 3] = 0; nm = np.zeros((H_, W_, 3), 'f4'); nm[...] = (.5, .5, .2); REG = {'body': (0, 0, S, S), 'head': (S, 0, S, S), 'opacity': (0, S, S * 2, S // 2)}
    part = np.zeros(len(A.T), int); dom = A.W[A.lv[A.T]].sum(1).argmax(1); cy = A.p[A.lv[A.T]].mean(1); H = A.H; ank = H[3][1]; wst = H[9][1]
    for m in A.mats:
        q = A.mt == A.mats.index(m); ix = np.nonzero(q)[0]
        if m == 'head':
            part[q] = 0; ey = np.isin(A.W[A.lv[A.T[q]]].argmax(2), (EYL, EYR)).all(1); part[ix[ey]] = 4
        elif m == 'opacity': # رموش أو شعر: الرموش عند العين
            isl = islands(A, A.T[q])
            for i in np.unique(isl): g = ix[isl == i]; c = A.p[A.lv[A.T[g]]].reshape(-1, 3); ex = np.abs(c - [0, H[LID][1], 0]); lash = np.ptp(c[:, 1]) < .03 and np.ptp(c[:, 0]) < .06 and abs(c[:, 1].mean() - H[LID][1]) < .025 and c[:, 2].mean() > H[LID][2]; part[g] = 5 if lash else 6
        elif m == 'body':
            isl = islands(A, A.T[q])
            for i in np.unique(isl):
                g = ix[isl == i]; w = A.W[A.lv[A.T[g]]].reshape(-1, NX).sum(0); w = w / w.sum(); c = A.p[A.lv[A.T[g]]].reshape(-1, 3); ft = w[[3, 4, 7, 8]].sum(); lg = w[[1, 2, 5, 6]].sum(); fn = w[22:52].sum() + w[16] + w[19]
                part[g] = 3 if ft > .45 and c[:, 1].max() < ank + .34 else 2 if lg > .5 and c[:, 1].max() < wst + .10 else 1
                if fn > .35: part[g] = 9  # كف
        else: part[q] = opts.get('extra', {}).get(m, 1)
    # الصور
    for m in ('body', 'head'):
        x, y, w, h = REG[m]; im = tex(A, m, 'color'); a = stamp(lin(im, w, h), opts.get('fix_' + m, [])); q = A.mt == A.mats.index(m); uv = A.uv[A.T[q]]; pq = part[q]
        if m == 'head':
            c = A.p[A.lv[A.T[q]]].mean(1); e = H[LID]; ck = (np.abs(np.abs(c[:, 0]) - .035) < .018) & (np.abs(c[:, 1] - (e[1] - .038)) < .014) & (c[:, 2] > e[2] - .035); cu = uv[ck].mean(1); px = a[np.clip(((1 - cu[:, 1]) * h).astype(int), 0, h - 1), np.clip((cu[:, 0] * w).astype(int), 0, w - 1)]; ref = np.median(px, 0); A.ref = ref; mk = skinmask(a, ref); eye = raster(uv[pq == 4], w, h); mk = np.where(blur(eye.astype('f4'), 2) > .1, 0, mk)
        else:
            mk = np.zeros((h, w), 'f4'); hd = raster(uv[pq == 9], w, h)
            if hd.any(): r0 = np.median(a[hd], 0); s0 = skinmask(a, r0); mk = np.maximum(mk, blur(hd.astype('f4'), 1.5) * s0)
            sk = skinmask(a, A.ref0) if hasattr(A, 'ref0') else None; tm = raster(uv[pq == 1], w, h)
            if opts.get('arms') and hd.any(): s1 = skinmask(a, r0); ar = raster(uv[(pq == 1) & np.isin(dom[q], (14, 15, 17, 18) if opts['arms'] == 1 else (1, 2, 5, 6, 14, 15, 17, 18))], w, h); mk = np.maximum(mk, s1 * blur(ar.astype('f4'), 1.5))
        a = grade(a, opts.get('sat', .96), opts.get('gain', 1.0)); at[y:y + h, x:x + w, :3] = a; at[y:y + h, x:x + w, 3] = mk
        nn = lin(tex(A, m, 'normal'), w, h); sp = lin(tex(A, m, 'specular'), w, h).max(2); nm[y:y + h, x:x + w, :2] = nn[..., :2]; nm[y:y + h, x:x + w, 2] = sp
    box = None
    if 'opacity' in A.mats:
        x, y, w, h = REG['opacity']; uv = A.uv[A.T[A.mt == A.mats.index('opacity')]].reshape(-1, 2); lo = np.maximum(uv.min(0) - .004, 0); hi = np.minimum(uv.max(0) + .004, 1); im = tex(A, 'opacity', 'color').convert('RGBA'); WW, HH = im.size; im = im.crop((int(lo[0] * WW), int((1 - hi[1]) * HH), int(hi[0] * WW), int((1 - lo[1]) * HH))); raw = np.asarray(im).astype('f4') / 255; raw = np.dstack([bleed(raw[..., :3], raw[..., 3]), raw[..., 3]]); big = Image.fromarray((raw * 255).astype('u1'), 'RGBA'); ch = [np.asarray(c.resize((w, h), Image.LANCZOS)).astype('f4') / 255 for c in big.split()]; a = np.dstack(ch); a[..., :3] = grade(a[..., :3], opts.get('sat', .96), opts.get('gain', 1.0)); at[y:y + h, x:x + w] = a; box = (lo, hi)
    part[part == 9] = 0
    Image.fromarray((np.clip(at, 0, 1) * 255 + .5).astype('u1'), 'RGBA').save(OUT + tag + '.webp', quality=opts.get('q', 84), alpha_quality=80, exact=True, method=6)
    Image.fromarray((np.clip(nm, 0, 1) * 255 + .5).astype('u1'), 'RGB').resize((W_ // 2, H_ // 2) if not hero else (W_ // 2, H_ // 2), Image.LANCZOS).save(OUT + tag + '_n.webp', quality=88, method=6)
    # الشبكة
    UV = A.uv.copy()
    U = np.zeros((len(A.T), 3, 2))
    for m in A.mats:
        q = A.mt == A.mats.index(m); x, y, w, h = REG.get(m, REG['body']); u = A.uv[A.T[q]]
        if m == 'opacity': u = (u - box[0]) / (box[1] - box[0])
        U[q] = np.stack([(x + u[..., 0] * w) / W_, (y + (1 - u[..., 1]) * h) / H_], 2)
    A.U = U; A.part = part; A.HW = (W_, H_); return A
T = [('p', '<i2', 3), ('part', 'u1'), ('pad', 'u1'), ('n', 'i1', 3), ('n4', 'i1'), ('uv', '<u2', 2), ('j', 'u1', 4), ('w', 'u1', 4)]
def pack(p, n, uv, W, part, tri, ao=255):  # نقاط بدون تكرار + ترتيب للذاكرة السريعة
    o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w /= np.maximum(w.sum(1, keepdims=True), 1e-9); w = np.round(w * 255).astype(int); w[:, 0] += 255 - w.sum(1); r = np.zeros(len(p), T); r['p'] = np.round(p * 16000).clip(-32767, 32767); r['part'] = part; r['pad'] = ao; r['n'] = np.round(n * 127).clip(-127, 127); r['uv'] = np.round(np.clip(uv, 0, 1) * 65535); r['j'] = np.where(w > 0, o, 0); r['w'] = w.clip(0, 255); un, inv = np.unique(r, return_inverse=True); I = inv.ravel()[tri]; I = I[(I[:, 0] != I[:, 1]) & (I[:, 1] != I[:, 2]) & (I[:, 0] != I[:, 2])]
    # ترتيب حسب أول ظهور
    fl = I.ravel(); _, first = np.unique(fl, return_index=True); order = fl[np.sort(first)]; mp = np.full(len(un), -1); mp[order] = np.arange(len(order)); return un[order], mp[I]
def full(A, keep=None):
    q = np.ones(len(A.T), bool) if keep is None else keep; t = A.T[q]; lv = A.lv[t].ravel(); return pack(A.p[lv], A.n[t.ravel()], A.U[q].reshape(-1, 2), A.W[lv], np.repeat(A.part[q], 3), np.arange(len(lv)).reshape(-1, 3))
def lod(A, tgt, keep, face=1.):
    q = keep; lv = A.lv[A.T[q]]; un, inv = np.unique(lv, return_inverse=True); inv = inv.reshape(-1, 3); bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('m'); me.from_pydata(A.p[un].tolist(), [], inv.tolist()); ob = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(ob); ul = me.uv_layers.new(name='U'); at = me.attributes.new('prt', 'INT', 'FACE'); assert len(me.polygons) == len(inv); ul.data.foreach_set('uv', A.U[q].reshape(-1).astype('f4')); at.data.foreach_set('value', A.part[q].astype('i4')); W = A.W[un]
    for i in range(NX):
        g = ob.vertex_groups.new(name=str(i))
        for v in np.nonzero(W[:, i] > .01)[0]: g.add([int(v)], float(W[v, i]), 'REPLACE')
    fz = ob.vertex_groups.new(name='F'); hy = A.H[LID]; pp = A.p[un]; f = 1 - .85 * np.exp(-(((pp - hy) / [.075, .085, .07]) ** 2).sum(1)); f = np.where((W[:, 22:52].sum(1) + W[:, 16] + W[:, 19]) > .5, .55, f)
    for i, c in enumerate(f): fz.add([i], float(c), 'REPLACE')
    # خياطة الصورة بتضل مكانها
    bpy.context.view_layer.objects.active = ob; ob.select_set(True); md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = min(1, tgt / len(me.polygons)); md.vertex_group = 'F'; md.vertex_group_factor = face; bpy.ops.object.modifier_apply(modifier='d'); me.calc_loop_triangles(); n = len(me.loop_triangles); T_ = np.zeros(n * 3, 'i4'); me.loop_triangles.foreach_get('loops', T_); vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); uu = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uu); uu = uu.reshape(-1, 2); pi = np.zeros(n, 'i4'); me.loop_triangles.foreach_get('polygon_index', pi); pr = np.zeros(len(me.polygons), 'i4'); me.attributes['prt'].data.foreach_get('value', pr); co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); Wt = np.zeros((len(co), NX))
    for v in me.vertices:
        for g in v.groups:
            if g.group < NX: Wt[v.index, g.group] = g.weight
    vv = vi[T_]; tr = vv.reshape(-1, 3); fn = np.cross(co[tr[:, 1]] - co[tr[:, 0]], co[tr[:, 2]] - co[tr[:, 0]]); ps = np.unique(np.round(co, 4), axis=0, return_inverse=True)[1].ravel(); no = np.zeros((ps.max() + 1, 3))
    for i in range(3): np.add.at(no, ps[tr[:, i]], fn)
    no = no[ps]; no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-12); from scipy.spatial import cKDTree
    # اتجاه السطح من الأصلي (عشان الطيات تضل)
    lvf = A.lv[A.T[q]].ravel(); ds, ix = cKDTree(A.p[lvf]).query(co, k=6); cand = A.n[A.T[q].ravel()][ix]; sg = (cand * no[:, None]).sum(2); b = cand[np.arange(len(co)), sg.argmax(1)]; mixn = b * .6 + no * .4; mixn /= np.maximum(np.linalg.norm(mixn, axis=1, keepdims=True), 1e-9)
    ut = uu[T_].reshape(-1, 3, 2); return pack(co[vv], mixn[vv], uu[T_], Wt[vv], np.repeat(pr[pi], 3), np.arange(n * 3).reshape(-1, 3))
def write(A, tag, k, hero):
    all_ = np.ones(len(A.T), bool); nl = A.part != 5; L = {'hi': full(A), 'mid': lod(A, 3300, nl, 1.5), 'low': lod(A, 900, nl & ((A.part != 6) | (A.p[A.lv[A.T]].mean(1)[:, 1] < A.H[21][1] + .02)), .6)}; blob = b''; mesh = {}
    for l, (v, I) in L.items():
        vb = v.tobytes(); ib = I.astype('<u2').tobytes(); mesh[l] = [len(blob), len(v), len(blob) + len(vb), I.size, 0]; blob += vb + ib; blob += b'\0' * (-len(blob) % 4); print(tag, l, len(v), I.size // 3)
    open(OUT + tag + '.bin', 'wb').write(blob); r5 = lambda v: [round(float(x), 5) for x in v]; H = A.H; mth = H[LID] + [0, -.068, .02]
    m = dict(k=k, heads=[r5(x) for x in H], fing=[[r5(x) for x in a] for a in fing(H)], height=round(float(A.p[:, 1].max()), 3), mesh=mesh, waist=round(float(H[9][1]), 3), mouth=r5(mth), eye=r5(H[LID] - H[21]), av=A.name); json.dump(m, open(ROOT + f'build/{tag}.json', 'w')); return m
JOB = json.load(open(ROOT + 'tools/rocket.json'))
if __name__ == '__main__':
    tag = sys.argv[1]; j = JOB[tag]; k = j['k']; hero = tag in 'hl'; bt = 'h' if k == 'm' else 'l'; base = None if hero else json.load(open(ROOT + f'build/{bt}.json'))['heads']; A = build(tag, j['av'], k, base, hero, j.get('smile', 0), j); write(A, tag, k, hero)
