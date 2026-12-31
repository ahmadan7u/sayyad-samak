# حمود ولولو وأهل المدينة: جسم MakeHuman (CC0) + لبس كامل + أصابع بتمسك + تعابير وجه. كل طقم شبكة وحدة وصورة وحدة
import sys, os, json
from base import *
import bpy
from scipy.spatial import cKDTree
OUT = '/home/user/nafas/assets/ch/'; os.makedirs(OUT, exist_ok=True)
FN = ['index', 'middle', 'ring', 'pinky', 'thumb']
FG = [f'{f}_0{j}_{sd}' for sd in 'lr' for f in FN for j in (1, 2, 3)]; K2 = KEEP + FG   # 22 عظمة جسم + 30 مفصل أصابع
PART = dict(skin=0, c1=1, c2=2, shoe=3, eye=4, brow=5, hair=6, teeth=7)
to2 = to.copy()
for i, n in enumerate(names):
    if n in FG: to2[i] = K2.index(n)
fi, fb = J('faces.json'), B('faces.bin.gz'); oi, ob_ = J('modifiers.json'), B('modifiers.bin.gz')
def remodel(pos, d):
    p = pos.copy(); L = oi['layout']
    for n, w in d.items():
        for q in ([n.replace('*', 'l'), n.replace('*', 'r')] if '*' in n else [n]): idx = np.cumsum(view(ob_, L[q + ':g']).astype(int)) - 1; p[idx] += view(ob_, L[q + ':d']).reshape(-1, 3) * w * oi['quant'] / 10
    return p
FACEM = dict(m={'chin/chin-prominent-incr': .35, 'chin/chin-width-decr': .15, 'eyes/*-eye-scale-incr': .12, 'nose/nose-scale-horiz-decr': .2, 'mouth/mouth-lowerlip-volume-incr': .15}, f={'chin/chin-width-decr': .75, 'head/head-scale-horiz-decr': .30, 'eyes/*-eye-scale-incr': .36, 'nose/nose-volume-decr': .45, 'nose/nose-scale-horiz-decr': .45, 'nose/nose-point-up': .25, 'mouth/mouth-upperlip-volume-incr': .45, 'mouth/mouth-lowerlip-volume-incr': .45, 'cheek/*-cheek-bones-incr': .3})
def morph(pos, d):
    p = pos.copy(); L = fi['layout']; q = fi.get('quant', mi['quant'])
    for n, w in d.items(): idx = np.cumsum(view(fb, L[n + ':g']).astype(int)) - 1; p[idx] += view(fb, L[n + ':d']).reshape(-1, 3) * w * q / 10
    return p
MORPH = [dict(eyeBlinkLeft=1, eyeBlinkRight=1), dict(mouthSmileLeft=.9, mouthSmileRight=.9, cheekSquintLeft=.6, cheekSquintRight=.6, eyeSquintLeft=.3, eyeSquintRight=.3), dict(w_uw_07=.9), dict(jawOpen=.55)]
REG = dict(skin=(0, 0, 1024, 1024), c1=(1024, 0, 704, 704), shoe=(1728, 0, 320, 320), c2=(1728, 320, 320, 384), hair=(1024, 704, 704, 320), eye=(1728, 704, 128, 128), teeth=(1856, 704, 64, 64), lash=(1856, 768, 192, 96), brow=(1728, 864, 320, 160))
def texf(f, w, h, mode='RGB'): return np.asarray(Image.open(A + 'textures/' + f).convert(mode).resize((w, h), Image.LANCZOS)).astype('f4') / 255
def dec(p, tri, uv, D, tgt, face=None):
    bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('m'); me.from_pydata(p.tolist(), [], tri.tolist()); ob = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(ob); ul = me.uv_layers.new(name='U'); li = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', li); ul.data.foreach_set('uv', uv[li].astype('f4').ravel())
    for i, n in enumerate(K2):
        g = ob.vertex_groups.new(name=n)
        for v in np.nonzero(D[:, i] > .01)[0]: g.add([int(v)], float(D[v, i]), 'REPLACE')
    bpy.context.view_layer.objects.active = ob; ob.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.00005); bpy.ops.object.mode_set(mode='OBJECT')
    if face is not None:
        fz = ob.vertex_groups.new(name='FACE'); co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
        for i, c in enumerate(co): fz.add([i], float(face(c)), 'REPLACE')
    if len(me.polygons) > tgt:
        md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = tgt / len(me.polygons)
        if face is not None: md.vertex_group = 'FACE'; md.vertex_group_factor = 400 if tgt > 5000 else .8
        bpy.ops.object.modifier_apply(modifier='d')
    me.calc_loop_triangles(); T_ = np.zeros(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('loops', T_); vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); uu = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uu); uu = uu.reshape(-1, 2)
    co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); no = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('normal', no); no = no.reshape(-1, 3); Wt = np.zeros((len(co), len(K2)))
    for v in me.vertices:
        for g in v.groups:
            if g.group < len(K2): Wt[v.index, g.group] = g.weight
    key = np.concatenate([vi[T_][:, None].astype('i8'), np.round(uu[T_] * 8192).astype('i8')], 1); un, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); sv = vi[T_][first]
    return co[sv], no[sv], uu[T_][first], Wt[sv], inv.ravel()
def recolor(a, c, k=.5, st=None, c2=None, w=.3):
    # لون جديد للقماش مع طيّاته: c اللون، k قد ما بيضل من الظل الأصلي، st عدد الخطوط
    l = a[..., :3] @ [.3, .59, .11]; ok = a[..., 3] > .5; l = np.where(ok, l, np.median(l[ok])); m = max(.02, np.median(l[ok])); f = np.clip((l / m) ** k, .55, 1.35)[..., None]
    b = np.ones(a.shape[:2] + (3,), 'f4') * np.array(c, 'f4')
    if st: u = (np.arange(a.shape[1]) / a.shape[1] * st) % 1; b[:, u < w] = c2
    n = np.random.default_rng(5).normal(0, .012, l.shape)[..., None]; return np.clip(b * f + n, 0, 1).astype('f4')
LODS = dict(hi=dict(skin=11500, c1=3600, c2=2600, shoe=1300, eye=700, brow=9999, hair=3000, teeth=300), mh=dict(skin=3600, c1=1900, c2=1300, shoe=600, eye=300, brow=1200, hair=1700, teeth=60), mid=dict(skin=1300, c1=950, c2=700, shoe=300, eye=60, hair=520), low=dict(skin=260, c1=260, c2=190, shoe=90, hair=90))
def build(tag, k, shp, cloth, hair, shoe, lods, W, H, eye='eye_brown.jpg', skin='young_caucasian', beard=0, brow=None, push=None, hero=False, hcut=.45, stub=0, tint=None, cut=None):
    pos, heads, tails = shape(*shp); pos = remodel(pos, {a: b * (1 if hero else .6) for a, b in FACEM[k].items()}); mp = [morph(pos, m) for m in MORPH] if hero else []; SC = W / 2048; meta = {}
    push = push or [0] * 4
    def item(id, grow=0):
        inf = J(f'items/{id}.json'); b = B(f'items/{id}.bin.gz'); L = inf['layout']; v = {q: view(b, L[q]) for q in L}; refs = v['refs'].reshape(-1, 3); w = v['weights'].reshape(-1, 3); off = v['offsets'].reshape(-1, 3).astype('f8'); sc = inf['scale']; src = v['source']; tri = v['indices'].reshape(-1, 3)
        def at(P):
            s = [abs(P[sc[a][0], q] - P[sc[a][1], q]) * 10 / sc[a][2] if sc.get(a) else 1 for q, a in enumerate('xyz')]; return (P[refs] * w[:, :, None]).sum(1) + off * np.array(s) / 10
        D = np.zeros((len(refs), len(bones)))
        for r in range(3):
            for q in range(4): np.add.at(D, (np.arange(len(refs)), bj[refs[:, r], q]), bw[refs[:, r], q] * w[:, r])
        p = at(pos)[src]
        if grow: p = p + normals(p, tri) * grow
        return dict(p=p, m=[at(q)[src] - at(pos)[src] for q in mp], uv=v['uv'].reshape(-1, 2), tri=tri, D=D[src], hide=v['delete'], tex=inf['texture'])
    def normals(p, tri):
        f = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]]); key = np.unique(np.round(p, 5), axis=0, return_inverse=True)[1].ravel(); acc = np.zeros((key.max() + 1, 3))
        for q in range(3): np.add.at(acc, key[tri[:, q]], f)
        n = acc[key]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    L = bi['layout']; src = view(bb, L['source']); tri = view(bb, L['indices']).reshape(-1, 3); D = np.zeros((N, len(bones)))
    for q in range(4): np.add.at(D, (np.arange(N), bj[:, q]), bw[:, q])
    C_ = [item(c, push[i]) for i, c in enumerate(cloth)]; sh = item(shoe) if shoe else None; hid = np.zeros(N, bool)
    if cut: # بنطلون مقصوص فوق الركبة: بنشيل المثلثات اللي تحت، وبنرجّع الجلد
        c = C_[cut[0]]; y0 = heads[names.index('calf_l')][1] + cut[1]; c['tri'] = c['tri'][(c['p'][c['tri']][:, :, 1] > y0).all(1)]; hm = np.zeros(N, bool); hm[c['hide']] = True; c['hide'] = np.nonzero(hm & (pos[:, 1] > y0 + .05))[0]
    for c in C_ + ([sh] if sh else []): hid[c['hide']] = True
    body = dict(p=pos[src], m=[(q - pos)[src] for q in mp], uv=view(bb, L['uv']).reshape(-1, 2), tri=tri[~hid[src[tri]].any(1)], D=D[src])
    P = [('skin', body, 'skin')] + [(f'c{i+1}', c, f'c{i+1}') for i, c in enumerate(C_)] + ([('shoe', sh, 'shoe')] if sh else []) + [('eye', item('low-poly'), 'eye'), ('brow', item(brow or ('eyebrow001' if k == 'm' else 'eyebrow006')), 'brow'), ('brow', item('eyelashes01'), 'lash'), ('hair', item(hair), 'hair')]
    if hero: P.append(('teeth', item('teeth_front'), 'teeth'))
    at = np.zeros((1024, 2048, 4), 'f4'); at[..., 3] = 1
    def put(r, a): x, y, w, h = REG[r]; at[y:y + h, x:x + w, :a.shape[2]] = a
    s = texf(f"skin_{skin}_{'male' if k == 'm' else 'female'}.jpg", 1024, 1024)
    if k == 'f': m = np.asarray(Image.open(A + 'masks/mask_lips.png').convert('RGBA').resize((1024, 1024))).astype('f4')[..., 3:] / 255; s = s * (1 - m * .34) + np.array([.70, .24, .30]) * m * .34
    lum = s @ [.3, .59, .11]; s = (lum[..., None] + (s - lum[..., None]) * (.80 if k == 'f' else .9)) * ([1.0, .985, .95] if k == 'f' else [1.02, 1.0, .97]) * (1.03 if k == 'f' else 1.08); s = s.clip(0, 1)
    if stub: m = np.asarray(Image.open(A + 'masks/mask_beard.png').convert('RGBA').resize((1024, 1024))).astype('f4')[..., 3:] / 255; s = s * (1 - m * stub) + np.array([.10, .075, .06]) * m * stub
    put('skin', s)
    for n, it, r in P[1:]:
        x, y, w, h = REG[r]; a = texf(it['tex'], w, h, 'RGBA')
        if r == 'eye': a = texf(eye, w, h, 'RGBA'); lu = a[..., :3].mean(2, keepdims=True); a[..., :3] = lu + (a[..., :3] - lu) * .62
        if n == 'hair':
            l = a[..., :3].mean(2); v = a[..., 3] > .5
            if hair == 'long01': # صورة الشعر الطويل بتغمق من تحت: نسوّي العتمة ونخلي الخصل
                for x0, x1 in ((0, int(w * .615)), (int(w * .615), w)):
                    q = l[:, x0:x1]; vv = v[:, x0:x1]; rr = np.array([q[i][vv[i]].mean() if vv[i].sum() > 12 else np.nan for i in range(h)]); ok = ~np.isnan(rr); rr = np.interp(np.arange(h), np.nonzero(ok)[0], rr[ok]); g = np.exp(-(np.arange(-24, 25) / 9.) ** 2 / 2); rr = np.convolve(np.pad(rr, 24, 'edge'), g / g.sum(), 'valid'); l[:, x0:x1] = q * ((np.percentile(rr, 70) / rr) ** .85)[:, None]
            l = np.clip(.12 + .72 * l / max(.05, np.percentile(l[v], 85)), 0, 1); a = np.dstack([l, l, l, a[..., 3]])
        if r == 'brow': a = np.dstack([a[..., :3] * .55, a[..., 3]])
        if r == 'lash': a = np.dstack([a[..., :3] * .15, a[..., 3]])
        if tint and tint.get(n): a[..., :3] = recolor(a, **tint[n])
        if n in ('c1', 'c2', 'shoe', 'eye', 'teeth'): a[..., 3] = 1
        put(r, a)
    im = Image.fromarray((np.clip(at, 0, 1) * 255).astype('u1'), 'RGBA'); im = im.resize((W, H), Image.LANCZOS) if W != 2048 else im; im.save(OUT + tag + '.webp', quality=82, exact=True)
    floor = (sh['p'] if sh else pos[src])[:, 1].min(); H_ = lambda n: heads[names.index(n)]; kix = [names.index(n) for n in KEEP]
    hd = [heads[i] for i in kix] + [H_(n) for n in FG]; ax = []
    for sd in 'lr':
        kn = (H_('middle_01_' + sd) + H_('ring_01_' + sd)) / 2; k2 = (H_('middle_02_' + sd) + H_('ring_02_' + sd)) / 2
        a = H_('pinky_01_' + sd) - H_('index_01_' + sd); a /= np.linalg.norm(a); fw = k2 - kn; palm = np.cross(a, fw) * (1 if sd == 'r' else -1); palm /= np.linalg.norm(palm); fw = fw / np.linalg.norm(fw); q = [palm.tolist(), fw.tolist()]
        for f in FN:
            d = H_(f + '_02_' + sd) - H_(f + '_01_' + sd) if f != 'thumb' else H_('thumb_03_' + sd) - H_('thumb_02_' + sd); d /= np.linalg.norm(d); c = np.cross(d, palm) if f != 'thumb' else np.cross(d, kn + palm * .05 - H_('thumb_02_' + sd)); q.append((c / np.linalg.norm(c)).tolist())
        ax.append(q)
    r5 = lambda v: [round(float(x), 5) for x in v]
    ty = item('teeth_front')['p'][:, 1].mean(); q_ = (np.abs(pos[:, 0]) < .006) & (np.abs(pos[:, 1] - ty) < .008); mth = pos[np.argmax(np.where(q_, pos[:, 2], -9))].copy(); mth[0] = 0; mth[1] = ty
    meta = dict(k=k, heads=[r5(h - [0, floor, 0]) for h in hd], fing=[[r5(x) for x in a] for a in ax], height=round(float(pos[:, 1].max() - floor), 3), mesh={}, waist=round(float(H_('spine_01')[1] - floor), 3), mouth=r5(mth - [0, floor, 0]))
    blob = b''
    for lod in lods:
        V = []; I = []; MV = []; nv = 0
        for nm, it, r in P:
            tgt = LODS[lod].get(nm)
            if tgt is None: continue
            uv = it['uv']; uv = np.mod(uv, 1) if uv.max() > 1.001 or uv.min() < -.001 else uv; uv = np.clip(uv, .003, .997); x, y, w, h = REG[r]; U = np.stack([(x + uv[:, 0] * w) / 2048, (y + (1 - uv[:, 1]) * h) / 1024], 1)
            DD = np.zeros((len(it['p']), len(K2))); np.add.at(DD.T, to2, it['D'].T)
            if nm in ('brow', 'eye', 'teeth') : DD[:] = 0; DD[:, KEEP.index('head')] = 1
            if nm == 'hair': hy = H_('head')[1]; f = np.clip((it['p'][:, 1] - hy + .10) / .12, 0, 1); E = np.zeros_like(DD); E[:, KEEP.index('head')] = 1; f2 = np.clip((it['p'][:, 1] - hy + .35) / .25, 0, 1); B2 = np.zeros_like(DD); B2[:, KEEP.index('spine_03')] = .55; B2[:, KEEP.index('head')] = .45; DD = E * f[:, None] + (1 - f[:, None]) * (E * f2[:, None] + B2 * (1 - f2[:, None]))
            if nm == 'hair' and hair == 'long01': # الشعر الطويل بيلحق الرقبة والظهر، عشان ما يطير لما تنبطح أو توطي
                yy = it['p'][:, 1]; yk = H_('neck_01')[1]; sm = lambda a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((yy - b) / (a - b), 0, 1)); wh = sm(hy + .02, yk + .01); wn = (1 - wh) * sm(yk + .02, yk - .10); ws = 1 - wh - wn; lo = 1 - sm(H_('spine_03')[1] + .06, H_('spine_03')[1] - .12); DD[:] = 0; DD[:, KEEP.index('head')] = wh; DD[:, KEEP.index('neck_01')] = wn; DD[:, KEEP.index('spine_03')] = ws * (1 - lo * .5); DD[:, KEEP.index('spine_02')] = ws * lo * .5
            pp = it['p'] - [0, floor, 0]; hy = H_('head')[1] - floor; hx = abs(H_('hand_l')[0]); hzz = H_('head')[2]
            face = (lambda c: 0. if lod == 'hi' and c[1] > hy - .135 and c[2] > hzz - .005 else .25 if c[1] > hy - .02 and c[2] > .02 else (.90 if lod == 'hi' else .45) if abs(c[0]) > hx else 1.0) if nm == 'skin' else None
            co, no, su, Wt, inv = dec(pp, it['tri'], U, DD, tgt, face)
            if nm == 'skin': # مثلثات مشوّهة عالخياطة بعد التبسيط
                T3 = inv.reshape(-1, 3); el = np.stack([np.linalg.norm(su[T3[:, a]] - su[T3[:, b]], axis=1) for a, b in ((1, 2), (0, 2), (0, 1))], 1); wl = np.stack([np.linalg.norm(co[T3[:, a]] - co[T3[:, b]], axis=1) for a, b in ((1, 2), (0, 2), (0, 1))], 1); bad = np.nonzero((el.max(1) > .02) & (el.max(1) / wl.max(1) > 6 * np.median(el.max(1) / wl.max(1))))[0]
                ex = []; print(tag, lod, 'bad uv', len(bad))
                for t in bad:
                    j = int(np.argmin(el[t])); a, b = T3[t][(j + 1) % 3], T3[t][(j + 2) % 3]; v = T3[t][j]; ex.append((v, (su[a] + su[b]) / 2)); T3[t][j] = len(co) + len(ex) - 1
                if ex: ei = [e[0] for e in ex]; co = np.concatenate([co, co[ei]]); no = np.concatenate([no, no[ei]]); Wt = np.concatenate([Wt, Wt[ei]]); su = np.concatenate([su, np.array([e[1] for e in ex])]); inv = T3.ravel()
            o = np.argsort(-Wt, 1)[:, :4]; ww = np.take_along_axis(Wt, o, 1); ww /= np.maximum(ww.sum(1, keepdims=True), 1e-6); ww = np.round(ww * 255).astype(int); ww[:, 0] += 255 - ww.sum(1)
            rec = np.zeros(len(co), dtype=[('p', '<i2', 3), ('part', 'u1'), ('pad', 'u1'), ('n', 'i1', 3), ('n4', 'i1'), ('uv', '<u2', 2), ('j', 'u1', 4), ('w', 'u1', 4)]); rec['p'] = np.round(co * 16000).clip(-32767, 32767); rec['part'] = PART[nm]; rec['n'] = np.round(no * 127); rec['uv'] = np.round(su.clip(0, 1) * 65535); rec['j'] = o; rec['w'] = ww.clip(0, 255); V.append(rec.tobytes()); I.append(inv + nv); nv += len(co)
            if hero and lod == 'hi':
                q = np.zeros((len(co), 4, 4), 'i1')
                if it['m'] and nm in ('skin', 'eye', 'brow', 'teeth'):
                    ds, ix = cKDTree(pp).query(co, k=3); wi = 1 / (ds + 1e-5) ** 2; wi /= wi.sum(1, keepdims=True)
                    for j, m in enumerate(it['m']): q[:, j, :3] = np.round((m[ix] * wi[..., None]).sum(1) / .05 * 127).clip(-127, 127)
                MV.append(q.tobytes())
        I = np.concatenate(I).astype('<u2'); vb = b''.join(V); mv = b''.join(MV); assert nv < 65536
        meta['mesh'][lod] = [len(blob), nv, len(blob) + len(vb), len(I), len(blob) + len(vb) + len(I) * 2 + (-(len(vb) + len(I) * 2) % 4) if mv else 0]; blob += vb + I.tobytes(); blob += b'\0' * (-len(blob) % 4) + mv; print(tag, lod, nv, len(I) // 3)
    open(OUT + tag + '.bin', 'wb').write(blob); return meta
HM = (1, .42, .78, .40); HF = (0, .40, .62, .36)
OL = (.33, .34, .24); SA = (.60, .50, .36); KH = (.45, .39, .28); CH = (.17, .18, .19); BR = (.30, .22, .15)
JOB = {
 'h': dict(k='m', shp=HM, cloth=['toigo_fisherman_sweater', 'cortu_cargo_pants'], hair='short02', shoe='toigo_ankle_boots_male', hero=True, stub=.45, push=[.004, .002], tint=dict(c1=dict(c=(.25, .28, .22), k=.55), c2=dict(c=KH, k=.8), shoe=dict(c=(.24, .18, .13), k=.8))),
 'l': dict(k='f', shp=HF, cloth=['toigo_fisherman_sweater', 'cortu_cargo_pants'], hair='long01', shoe='toigo_ankle_boots_female', hero=True, push=[.004, .002], tint=dict(c1=dict(c=(.52, .24, .24), k=.55), c2=dict(c=(.29, .29, .27), k=.8), shoe=dict(c=(.20, .15, .12), k=.8))),
 'b0': dict(k='m', shp=(1, .5, .7, .5), cloth=['male_casualsuit05'], hair='short01', shoe='shoes03', skin='young_caucasian', stub=.6),
 'b1': dict(k='m', shp=(1, .55, .8, .5), cloth=['namuhekam_male_polo_shirt', 'cortu_cargo_pants'], hair='short04', shoe='toigo_ankle_boots_male', skin='young_african', push=[.020, 0], tint=dict(c1=dict(c=(.72, .72, .68)), c2=dict(c=OL, k=.8))),
 'b2': dict(k='m', shp=(1, .62, .6, .6), cloth=['toigo_fisherman_sweater', 'toigo_wool_pants'], hair='short03', shoe='toigo_ankle_boots_male', skin='middleage_caucasian', stub=.8, push=[.004, .002], tint=dict(c1=dict(c=(.62, .60, .55), k=.55), c2=dict(c=CH, k=.6))),
 'b3': dict(k='f', shp=(0, .45, .6, .42), cloth=['female_casualsuit01'], hair='ponytail01', shoe='shoes05'),
 'b4': dict(k='m', shp=(1, .5, .7, .5), cloth=['male_casualsuit03'], hair='short02', shoe='shoes01', skin='young_caucasian', stub=.5),
}
if __name__ == '__main__':
    t = sys.argv[1]; j = dict(JOB[t]); npc = t[0] == 'b'; m = build(t, lods=['mh', 'mid', 'low'] if npc else ['hi', 'mh', 'mid', 'low'], W=1024 if npc else 2048, H=512 if npc else 1024, **j); m['parents'] = KP; json.dump(m, open(f'/home/user/nafas/build/{t}.json', 'w'))
