# لاعبين ولاعبات: جسم + طقم كورة + شعر، بثلاث درجات تفصيل، ملف ثنائي صغير للعبة
import sys, json, struct, os
from base import *
from PIL import ImageFilter
import bpy
OUT = '/home/user/koora/assets/'
PART = dict(skin=0, shirt=1, shorts=2, shoe=3, eye=4, brow=5, hair=6)
LOD = {"hi": dict(skin=6000, shirt=2000, shorts=900, shoe=1500, eye=400, brow=9999, hair=2600), 'mid': dict(skin=1150, shirt=520, shorts=260, shoe=280, eye=60, hair=420), 'low': dict(skin=330, shirt=190, shorts=110, shoe=110, hair=70)}
HAIR = dict(m=['short02', 'short01', 'short03', 'afro01', 'short01'], f=['ponytail01', 'braid01', 'afro01'])
def tex(f, s, mode='RGB'): return Image.open(A + 'textures/' + f).convert(mode).resize((s, s), Image.LANCZOS)
npim = lambda im: np.asarray(im).astype('f4') / 255
toim = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))
def normals(p, tri):
    f = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]]); key = np.unique(np.round(p, 5), axis=0, return_inverse=True)[1].ravel(); acc = np.zeros((key.max() + 1, 3))
    for k in range(3): np.add.at(acc, key[tri[:, k]], f)
    n = acc[key]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def rot(ax, a):
    ax = ax / np.linalg.norm(ax); x, y, z = ax; c, s = math.cos(a), math.sin(a); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + s * K + (1 - c) * K @ K

def athlete(k, pos, heads, tails, kix):
    # جسم لاعب كورة: رجلين أطول، جذع أنحف، راس أصغر شوي. نفس التحويل للجسم والعظام
    fl = pos[:, 1].min(); H = lambda n: heads[names.index(n)].copy(); pv, nk, sh = H('pelvis')[1], H('neck_01'), abs(H('upperarm_l')[0]); leg, tor, hd = (1.115, 1.0, .94) if k == 'm' else (1.12, 1.01, .94)
    def f(p):
        q = p.copy(); y = p[:, 1]; a = fl + (pv - fl) * leg; n = a + (nk[1] - pv) * tor
        q[:, 1] = np.where(y < pv, fl + (y - fl) * leg, np.where(y < nk[1], a + (y - pv) * tor, n + (y - nk[1]) * hd))
        up = np.clip((y - nk[1] + .02) / .06, 0, 1); q[:, 0] *= 1 - (1 - hd) * up; q[:, 2] = nk[2] + (p[:, 2] - nk[2]) * (1 - (1 - hd) * up)
        t = np.clip((y - pv + .12) / .12, 0, 1) * (1 - up); s = (.875 if k == 'm' else .92); q[:, 0] -= np.sign(p[:, 0]) * np.minimum(np.abs(p[:, 0]), sh) * (1 - s) * t; q[:, 2] -= (p[:, 2] - nk[2]) * (1 - s) * t * (np.abs(p[:, 0]) < sh); return q
    return f(pos), f(heads), f(tails), kix
def build(k):
    pos, heads, tails, kix = athlete(k, *skel(k))
    def item(id):
        inf = J(f'items/{id}.json'); b = B(f'items/{id}.bin.gz'); L = inf['layout']; v = {q: view(b, L[q]) for q in L}
        refs = v['refs'].reshape(-1, 3); w = v['weights'].reshape(-1, 3); off = v['offsets'].reshape(-1, 3).astype('f8'); sc = inf['scale']
        s = [abs(pos[sc[a][0], q] - pos[sc[a][1], q]) * 10 / sc[a][2] if sc.get(a) else 1 for q, a in enumerate('xyz')]
        p = (pos[refs] * w[:, :, None]).sum(1) + off * np.array(s) / 10; D = np.zeros((len(p), len(bones)))
        for r in range(3):
            for q in range(4): np.add.at(D, (np.arange(len(p)), bj[refs[:, r], q]), bw[refs[:, r], q] * w[:, r])
        src = v['source']; return dict(p=p[src], uv=v['uv'].reshape(-1, 2), tri=v['indices'].reshape(-1, 3), D=D[src], hide=v['delete'], tex=inf['texture'])
    # يد نص مسكّرة طبيعية
    def curl(p, D):
        M = {}
        for i, b in enumerate(bones):
            R0, t0 = M[b['parent']] if b['parent'] >= 0 else (np.eye(3), np.zeros(3)); R, t = R0, t0; n = b['name']; f = n.split('_')[0]
            if f in ('index', 'middle', 'ring', 'pinky', 'thumb'):
                s = n[-1]; h = names.index('hand_' + s); d = tails[i] - heads[i]; ac = heads[names.index('index_01_' + s)] - heads[names.index('pinky_01_' + s)]; fw = heads[names.index('middle_01_' + s)] - heads[h]
                palm = np.cross(ac, fw) * (1 if s == 'l' else -1); ax = np.cross(d, palm); hd = R0 @ heads[i] + t0; R = rot(R0 @ ax, -({'thumb': .1}.get(f, .3 if '_01' in n else .42))) @ R0; t = hd - R @ heads[i]
            M[i] = (R, t)
        out = np.zeros_like(p); D = D / D.sum(1, keepdims=True)
        for i in range(len(bones)):
            m = D[:, i] > 0
            if m.any(): out[m] += D[m, i:i + 1] * (p[m] @ M[i][0].T + M[i][1])
        return out
    shirt, shorts, shoes, eye = item('toigo_basic_tucked_t-shirt'), item('cortu_jeans_shorts'), item('shoes06'), item('low-poly')
    H = lambda n: heads[names.index(n)]; L = bi['layout']; src = view(bb, L['source']); tri = view(bb, L['indices']).reshape(-1, 3); D = np.zeros((N, len(bones)))
    for q in range(4): np.add.at(D, (np.arange(N), bj[:, q]), bw[:, q])
    # الشورت: من سطح الجسم نفسه، موسّع لبرا ومقصوص فوق الركبة
    knee = H('calf_l')[1]; crotch = H('thigh_l')[1] - .10; newlow = knee + .165; waist = H('spine_01')[1] + .04; armless = np.abs(pos[:, 0]) < .26
    bp = pos[src]; bn = normals(bp, tri); my = src[tri]; keep = armless[my].all(1) & (pos[my, 1].max(1) > newlow) & (pos[my, 1].min(1) < waist); used = np.unique(tri[keep]); rm = np.full(len(src), -1); rm[used] = np.arange(len(used)); sp = bp[used].copy(); sn = bn[used]; t = np.clip((crotch + .12 - sp[:, 1]) / (crotch + .12 - newlow), 0, 1)
    off = .008 + .019 * t; d = sn * off[:, None]; d[:, 1] *= .2; inner = np.sign(sp[:, 0]) * sn[:, 0] < -.2; d[inner] *= .45; sp += d; sp[:, 1] = np.clip(sp[:, 1], newlow, waist); m = (t > .3) & (np.abs(sp[:, 0]) < .008); sp[m, 0] = np.where(bp[used][m, 0] >= 0, .008, -.008)
    shorts = dict(p=sp, uv=np.stack([np.clip(sp[:, 0] * 1.6 + .5, 0, 1), np.clip((sp[:, 1] - newlow) / (waist - newlow), 0, 1)], 1), tri=rm[tri[keep]], D=D[src][used], tex='cortu_jeans_shorts.webp')
    # البلوزة: فوق الشورت وأوسع شوي
    n_ = normals(shirt['p'], shirt['tri']); y = shirt['p'][:, 1]; bot = y.min(); lw = np.clip((bot + .22 - y) / .14, 0, 1)[:, None]; shirt['p'] += n_ * (.004 + .007 * lw); shirt['p'][:, 1] -= .05 * np.clip((bot + .12 - y) / .12, 0, 1)
    hid = np.zeros(N, bool)
    hid[shoes['hide']] = True; hs = np.zeros(N, bool); hs[shirt['hide']] = True; armx = np.abs(shirt['p'][:, 0]).max(); top = shirt['p'][:, 1].max(); hs[(pos[:, 1] > top - .06) | (np.abs(pos[:, 0]) > armx - .05)] = False; hid |= hs
    nohand = np.abs(pos[:, 0]) < H('lowerarm_l')[0]; hid |= nohand & (pos[:, 1] < bot + .1) & (pos[:, 1] > newlow + .045)
    body = dict(p=pos[src], uv=view(bb, L['uv']).reshape(-1, 2), tri=tri[~hid[src[tri]].any(1)], D=D[src])
    # ---- الأطلس 2048x1024: جلد، قماش (إضاءة فقط)، حذاء، عيون، حواجب، شعر
    SK = 1024; sk = npim(tex(f"skin_young_caucasian_{'male' if k == 'm' else 'female'}.jpg", SK)); beard = npim(Image.open(A + 'masks/mask_beard.png').convert('RGBA').resize((SK, SK)))[..., 3]
    if k == 'f': m = npim(Image.open(A + 'masks/mask_lips.png').convert('RGBA').resize((SK, SK)))[..., 3:]; sk = sk * (1 - m * .28) + np.array([.66, .26, .30]) * m * .28; beard = beard * 0
    atlas = np.zeros((1024, 2048, 4), 'f4'); atlas[..., 3] = 1; atlas[:1024, :1024, :3] = sk; atlas[:1024, :1024, 3] = 1 - beard * .8
    def cloth(it, s, pc):
        g = npim(tex(it['tex'], s)).mean(2); g = g / np.percentile(g, pc); from scipy.ndimage import gaussian_filter as gf; lo = gf(g, s / 40); d = np.clip(.80 + (g - lo) * 1.1 + (lo - lo.mean()) * .5, .3, 1); return np.repeat(d[..., None], 3, 2)
    atlas[:512, 1024:1536, :3] = cloth(shirt, 512, 70); yy, xx = np.mgrid[0:512, 0:512] / 512.; fo = .5 + .5 * np.sin(xx * 46 + np.sin(yy * 9) * 1.4); atlas[:512, 1536:2048, :3] = np.repeat((.83 - .10 * fo * yy ** 1.2 - .10 * np.exp(-((xx - .5) / .035) ** 2) * (yy > .35))[..., None], 3, 2)
    sh = npim(tex(shoes['tex'], 512)); atlas[512:1024, 1024:1536, :3] = np.clip(sh.mean(2, keepdims=True) * 1.5, 0, 1); atlas[512:768, 1536:1792, :3] = npim(tex('eye_brown.jpg', 256))
    P = [('skin', body, (0, 0, 1024)), ('shirt', shirt, (1024, 0, 512)), ('shorts', shorts, (1536, 0, 512)), ('shoe', shoes, (1024, 512, 512)), ('eye', eye, (1536, 512, 256))]
    br = item('eyebrow001' if k == 'm' else 'eyebrow006'); a = npim(tex(br['tex'], 128, 'RGBA')); atlas[512:640, 1792:1920] = np.dstack([a[..., :3] * .55, a[..., 3]]); P.append(('brow', br, (1792, 512, 128)))
    ls = item('eyelashes01'); a = npim(tex(ls['tex'], 128, 'RGBA')); atlas[512:640, 1920:2048] = np.dstack([a[..., :3] * .15, a[..., 3]]); P.append(('brow', ls, (1920, 512, 128)))
    HP = []; slots = [(1536, 768), (1792, 768), (1792, 640), (1920, 640), (1664, 896)]
    hs_ = {}
    himgs = Image.new('RGBA', (1024, 512) if len(HAIR[k]) > 4 else (1024, 256)) if 0 else None
    hat = np.zeros((512, 1536, 4), 'f4')
    for i, h in enumerate(HAIR[k]):
        it = item(h); a = npim(tex(it['tex'], 512, 'RGBA')); l = a[..., :3].mean(2); v = a[..., 3] > .5; l = np.clip(.12 + .72 * l / max(.05, np.percentile(l[v], 85)), 0, 1); x, y0 = (i % 3) * 512, 0
        if i >= 3: continue
        HP.append((h, it, (x, y0, 512))); hat[y0:y0 + 512, x:x + 512] = np.dstack([l, l, l, a[..., 3]])
    toim(atlas).save(f'/home/user/koora/build/{k}_atlas.png'); toim(hat).save(f'/home/user/koora/build/{k}_hair.png')
    toim(atlas).save(OUT + f'{k}.webp', quality=84, exact=True); toim(hat).save(OUT + f'{k}h.webp', quality=80, exact=True)
    floor = shoes['p'][:, 1].min(); meta = dict(heads=[[round(float(v), 5) for v in heads[i] - [0, floor, 0]] for i in kix], tails=[[round(float(v), 5) for v in tails[i] - [0, floor, 0]] for i in kix], meshes={}, hair=[h for h, _, _ in HP], height=round(float(pos[:, 1].max() - floor), 3), hem=round(float(shirt['p'][:, 1].min() - floor), 3), top=round(float(shirt['p'][:, 1].max() - floor), 3), knee=round(float(knee - floor), 3), sleeve=round(float(np.abs(shirt['p'][:, 0]).max()), 3), short=round(float(newlow - floor), 3), wrist=round(float(H('hand_l')[0]), 3), ankle=round(float(H('foot_l')[1] - floor), 3))
    blob = b''
    def emit(tag, group, lod, W, Ht):
        nonlocal blob
        V = []; I = []; nv = 0
        for nm, it, (sx, sy, ss) in group:
            tgt = LOD[lod].get(nm if nm in PART else 'hair')
            if tgt is None: continue
            uv = it['uv']; uv = np.mod(uv, 1) if uv.max() > 1.001 or uv.min() < -.001 else uv; uv = np.clip(uv, .003, .997); U = np.stack([(sx + uv[:, 0] * ss) / W, (sy + (1 - uv[:, 1]) * ss) / Ht], 1)
            DD = np.zeros((len(it['p']), len(KEEP))); np.add.at(DD.T, to, it['D'].T); pp = curl(it['p'], it['D']) if nm == 'skin' else it['p'].copy()
            if nm not in PART or nm in ('brow', 'eye'): DD[:] = 0; DD[:, KEEP.index('head')] = 1
            pp[:, 1] -= floor
            bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('m'); me.from_pydata(pp.tolist(), [], it['tri'].tolist()); ob = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(ob); ul = me.uv_layers.new(name='UVMap'); li = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', li); ul.data.foreach_set('uv', U[li].astype('f4').ravel())
            for i, n in enumerate(KEEP):
                g = ob.vertex_groups.new(name=n)
                for v in np.nonzero(DD[:, i] > .01)[0]: g.add([int(v)], float(DD[v, i]), 'REPLACE')
            bpy.context.view_layer.objects.active = ob; ob.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.00005); bpy.ops.object.mode_set(mode='OBJECT')
            if nm == 'skin':   # الوجه إله تفاصيل أكتر
                fz = ob.vertex_groups.new(name='FACE'); co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); hy = heads[names.index('head')][1] - floor
                for i in range(len(co)): fz.add([i], float(.35 if co[i, 1] > hy and co[i, 2] > .03 else 1.0), 'REPLACE')
            if len(me.polygons) > tgt:
                md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = tgt / len(me.polygons)
                if nm == 'skin': md.vertex_group = 'FACE'; md.vertex_group_factor = .8
                bpy.ops.object.modifier_apply(modifier='d')
            me.calc_loop_triangles(); T_ = np.zeros(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('loops', T_); vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); uu = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uu); uu = uu.reshape(-1, 2)
            co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); no = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('normal', no); no = no.reshape(-1, 3)
            Wt = np.zeros((len(co), len(KEEP)))
            for v in me.vertices:
                for g in v.groups:
                    if g.group < len(KEEP): Wt[v.index, g.group] = g.weight
            o = np.argsort(-Wt, 1)[:, :4]; w = np.take_along_axis(Wt, o, 1); w /= np.maximum(w.sum(1, keepdims=True), 1e-6); w = np.round(w * 255).astype(int); w[:, 0] += 255 - w.sum(1)
            key = np.concatenate([vi[T_][:, None].astype('i8'), np.round(uu[T_] * 8192).astype('i8')], 1); un, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); sv = vi[T_][first]; su = uu[T_][first]
            pa = PART.get(nm, 6); rec = np.zeros(len(sv), dtype=[('p', '<i2', 3), ('part', 'u1'), ('pad', 'u1'), ('n', 'i1', 3), ('n4', 'i1'), ('uv', '<u2', 2), ('j', 'u1', 4), ('w', 'u1', 4)])
            rec['p'] = np.round(co[sv] * 16000).clip(-32767, 32767); rec['part'] = pa; rec['n'] = np.round(no[sv] * 127); rec['uv'] = np.round(su.clip(0, 1) * 65535); rec['j'] = o[sv]; rec['w'] = w[sv].clip(0, 255); V.append(rec.tobytes()); I.append(inv.ravel() + nv); nv += len(sv)
        I = np.concatenate(I).astype('<u2'); vb = b''.join(V); assert nv < 65536
        meta['meshes'][tag] = [len(blob), nv, len(blob) + len(vb), len(I)]; blob += vb + I.tobytes(); blob += b'\0' * (-len(blob) % 4); print(k, tag, 'verts', nv, 'tris', len(I) // 3)
    for lod in LOD:
        emit('body_' + lod, P, lod, 2048, 1024)
        for q in HP: emit(f'{q[0]}_{lod}', [q], lod, 1536, 512)
    return meta, blob
M = {}; O = b''
for k in 'mf':
    m, b = build(k)
    for t in m['meshes'].values(): t[0] += len(O); t[2] += len(O)
    M[k] = m; O += b
M['bones'] = KEEP; M['parents'] = KP
json.dump(M, open(OUT + 'people.json', 'w'), separators=(',', ':')); open(OUT + 'people.bin', 'wb').write(O); print(len(O) // 1024, 'KB', {f: os.path.getsize(OUT + f) // 1024 for f in os.listdir(OUT)})
