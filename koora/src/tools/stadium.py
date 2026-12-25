# الاستاد: حلقة مدرجات بطابقين وسقف، والإضاءة محسوبة بـ Cycles ومخزنة عالنقاط
import bpy, math, json, numpy as np, os
OUT = '/home/user/koora/assets/'; LX, LZ = 52.5, 34.0
SEG = [10, 26, 10, 18]   # تقسيم: زاوية، طول، زاوية، عرض
def path(d):       # حلقة مستطيلة بزوايا مدوّرة على بعد d من الخط
    r = max(1.0, 4 + d * .85); hx, hz = LX + d, LZ + d; P = []
    def arc(cx, cz, a0, n): return [(cx + r * math.cos(a0 + math.pi / 2 * i / n), cz + r * math.sin(a0 + math.pi / 2 * i / n)) for i in range(n)]
    def line(a, b, n): return [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(n)]
    c = [(hx - r, hz - r, 0), (-hx + r, hz - r, math.pi / 2), (-hx + r, -hz + r, math.pi), (hx - r, -hz + r, 1.5 * math.pi)]
    P += arc(*c[0], 10); P += line((hx - r, hz), (-hx + r, hz), 26); P += arc(*c[1], 10); P += line((-hx, hz - r), (-hx, -hz + r), 18); P += arc(*c[2], 10); P += line((-hx + r, -hz), (hx - r, -hz), 26); P += arc(*c[3], 10); P += line((hx, -hz + r), (hx, hz - r), 18); return np.array(P)
NP = len(path(5)); V = []; F = []; M = []   # M: مادة
MAT = dict(conc=(.42, .43, .47), seat=(.07, .10, .17), wall=(.10, .12, .17), roof=(.55, .57, .62), under=(.75, .78, .85), rail=(.8, .82, .86), dark=(.02, .025, .035), lamp=(1, 1, 1), glass=(.10, .22, .30), apron=(.05, .13, .06), red=(.5, .08, .1)); MN = list(MAT)
def ring(d0, y0, d1, y1, mat, flip=False, sel=None):
    a, b = path(d0), path(d1); n = NP; base = len(V); V.extend([(p[0], y0, p[1]) for p in a] + [(p[0], y1, p[1]) for p in b])
    for i in range(n):
        if sel and not sel(i): continue
        j = (i + 1) % n; f = (base + i, base + j, base + n + j, base + n + i); F.append(f[::-1] if flip else f); M.append(MN.index(mat(i) if callable(mat) else mat))
def box(cx, cy, cz, sx, sy, sz, mat):
    b = len(V); V.extend([(cx + x * sx / 2, cy + y * sy / 2, cz + z * sz / 2) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)])
    for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)): F.append(tuple(b + i for i in f)); M.append(MN.index(mat))
crowd = []   # (d, y, صف)
def tier(d, y, rows, dep, rise, vom):
    for r in range(rows):
        aisle = 'seat'
        ring(d, y, d, y + rise, aisle); ring(d, y + rise, d + dep, y + rise, aisle); crowd.append((d + dep * .55, y + rise, r / rows, len(crowd))); d += dep; y += rise
    return d, y
ring(5.6, .02, 9.2, .02, 'wall'); ring(9.2, 0, 9.2, 1.5, 'wall'); ring(9.2, 1.5, 9.6, 1.5, 'rail'); ring(9.6, 1.5, 9.6, .9, 'wall', True)
d, y = tier(9.6, .9, 15, .84, .46, 0)
ring(d, y, d + 2.2, y, 'conc'); ring(d + 2.2, y, d + 2.2, y + 3.4, 'glass'); yb = y + 3.4; d2 = d - 1.6; ring(d + 2.2, yb - .5, d2, yb - .5, 'dark', True); ring(d2, yb - .5, d2, yb + 1.3, 'wall'); ring(d2, yb + 1.3, d2 + .4, yb + 1.3, 'rail'); ring(d2 + .4, yb + 1.3, d2 + .4, yb + .7, 'wall', True)
LEDY = (yb - .45, yb + 1.2, d2 - .06)
d, y = tier(d2 + .4, yb + .6, 17, .80, .60, 0)
ring(d, y, d + 2, y, 'conc'); ring(d + 2, y, d + 2, y + 7.5, 'wall'); top = y + 7.5
ring(d + 3, top + 2.4, 12.5, top + 4.6, 'roof', True); ring(12.5, top + 3.6, d + 3, top + .2, 'under', True); ring(12.5, top + 3.6, 12.5, top + 4.6, 'rail'); LAMPY, LAMPD = top + 3.3, 13.2
R0 = path(12.9)
lamps = []
for i in range(0, NP, 1):
    if i % 3 == 1: continue
    p = R0[i]; lamps.append([round(float(p[0]), 2), round(LAMPY, 2), round(float(p[1]), 2)])
# دكك الاحتياط
for s in (-1, 1): box(s * 13, 1.1, -41.2, 10, 2.2, .15, 'glass'); box(s * 13, 2.2, -40.4, 10, .12, 1.8, 'rail'); box(s * 13, .45, -40.7, 9.4, .5, .6, 'red'); box(s * 18, 1.1, -40.5, .12, 2.2, 1.5, 'glass'); box(s * 8, 1.1, -40.5, .12, 2.2, 1.5, 'glass')
box(0, 1.6, -43.1, 5.2, 3.2, .5, 'dark')
# ---- Cycles
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; cv = lambda p: (p[0], -p[2], p[1])
me = bpy.data.meshes.new('s'); me.from_pydata([cv(p) for p in V], [], F); ob = bpy.data.objects.new('s', me); sc.collection.objects.link(ob)
def mt(n, c, e=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = .9; return m
for n in MN: me.materials.append(mt(n, MAT[n]))
me.polygons.foreach_set('material_index', M)
gp = bpy.data.meshes.new('g'); gp.from_pydata([cv(p) for p in ((-58, 0, -40), (58, 0, -40), (58, 0, 40), (-58, 0, 40))], [], [(0, 1, 2, 3)]); go = bpy.data.objects.new('g', gp); sc.collection.objects.link(go); gp.materials.append(mt('grass', (.06, .20, .04)))
from mathutils import Vector
for i, l in enumerate(lamps[::3]):
    L = bpy.data.lights.new('l', 'SPOT'); L.energy = 26000; L.spot_size = 1.9; L.spot_blend = .8; L.shadow_soft_size = 1.5; o = bpy.data.objects.new('l', L); sc.collection.objects.link(o); o.location = cv((l[0] * .97, l[1], l[2] * .97)); o.rotation_euler = (Vector(cv((-l[0] * .25, 0, -l[2] * .25))) - o.location).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.25, .4, .9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .05
ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = ca
sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; sc.cycles.max_bounces = 5; sc.render.bake.target = 'VERTEX_COLORS'; sc.render.bake.use_pass_direct = sc.render.bake.use_pass_indirect = sc.render.bake.use_pass_color = True
bpy.context.view_layer.objects.active = ob; ob.select_set(True); bpy.ops.object.bake(type='DIFFUSE')
col = np.zeros(len(me.loops) * 4, 'f4'); ca.data.foreach_get('color', col); col = col.reshape(-1, 4)[:, :3]; li = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', li); mi = np.array(M).repeat(4)
print('light', np.percentile(col, [5, 50, 90, 99]).round(3)); np.save('/home/user/koora/build/col.npy', col)
# نلحم الألوان عند نفس النقطة ونفس المادة
VV = np.array(V, 'f4'); seat = mi == MN.index('seat'); sl = {}
for k, (vi, c) in enumerate(zip(li, col)):
    if seat[k]: p = VV[vi]; sl.setdefault((round(float(p[1]), 2), int(vi) % NP), []).append(c)
scale = 1 / np.percentile(col, 98)
key = np.stack([li.astype('i8'), np.arange(len(li)) // 4], 1); idx = np.arange(len(li)).reshape(-1, 4); tri = np.concatenate([idx[:, [0, 1, 2]], idx[:, [0, 2, 3]]]).astype('u4')
c8 = (np.sqrt(np.clip(col * scale * .8, 0, 1)) * 255).astype('u1')
O = VV[li].astype('<f4').tobytes() + np.concatenate([c8, np.full((len(c8), 1), 255, 'u1')], 1).tobytes() + tri.astype('<u4').tobytes(); meta = dict(stand=[len(li), tri.size])
# شرائح الجمهور: كل صف شريط، وكل نقطة: مكان، المسافة على الشريط، رقم الصف، الإضاءة
P = []; I = []; allc = np.array([np.mean(v, 0) for v in sl.values()]); 
for (dd, yy, f, rn) in crowd:
    p = path(dd); q = np.concatenate([p, p[:1]]); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]); b = len(P)
    for i in range(NP + 1):
        lum = np.mean([np.mean(sl[k]) for k in ((round(yy, 2), i % NP),) if k in sl] or [float(np.median(allc.mean(1)))])
        for h in (0, 1): P.append((q[i, 0], yy + (1.95 if h else 0), q[i, 1], s[i], h, rn, lum * scale))
    for i in range(NP):
        a = b + i * 2; I += [a, a + 2, a + 3, a, a + 3, a + 1]
P = np.array(P, 'f4'); P[:, 6] /= np.percentile(P[:, 6], 90); meta['crowd'] = [len(P), len(I)]; O += P.tobytes() + np.array(I, '<u4').tobytes()
# شريط شاشة LED بين الطابقين
p = path(LEDY[2]); meta['led'] = dict(y0=LEDY[0], y1=LEDY[1], p=[[round(float(a), 2), round(float(b), 2)] for a, b in p]); meta['lamps'] = lamps; meta['top'] = top
json.dump(meta, open(OUT + 'stadium.json', 'w'), separators=(',', ':')); open(OUT + 'stadium.bin', 'wb').write(O); print(meta['stand'], meta['crowd'], len(O) // 1024, 'KB top', top)
# أطلس الجمهور: البلوزات رمادية حتى نلوّنها بألوان الفرق، والشفافية: 255 عادي، 170 بلوزة
from PIL import Image
im = np.asarray(Image.open('/mnt/project-files/couple-site/web/src/dodge/assets/crowd.webp').convert('RGBA')).astype('f4') / 255; SH = np.array([(230, 60, 60), (245, 245, 245), (40, 110, 220), (250, 190, 50), (50, 170, 120), (238, 80, 150), (60, 60, 75), (140, 90, 200)]) / 255; o = im.copy()
for r in range(4):
    for c in range(8):
        s = np.s_[r * 256:r * 256 + 256, c * 128:c * 128 + 128]; t = im[s]; a = t[..., 3] > .5; ys = np.nonzero(a.any(1))[0]; y0, y1 = ys[0], ys[-1]; yy = np.arange(256)[:, None]; zone = (yy > y0 + (y1 - y0) * .13) & (yy < y0 + (y1 - y0) * .56); rgb = t[..., :3]; l = rgb.max(2); hue = rgb / np.maximum(l[..., None], .02); sh = SH[c] / SH[c].max(); near = np.abs(hue - sh).sum(2) < (.42 if c not in (1, 6) else .16); m = a & zone & near & ((l > .55) if c == 1 else (l < .36) if c == 6 else True)
        k = np.clip(l / np.percentile(l[m], 90), 0, 1) if m.any() else l; q = o[s]; q[m, :3] = (k * .95)[m][:, None]; q[..., 3] = np.where(a, np.where(m, .66, 1), 0)
Image.fromarray((o * 255).astype('u1')).resize((512, 512), Image.BOX).save('/home/user/koora/build/crowd.png'); q = np.asarray(Image.open('/home/user/koora/build/crowd.png')).copy(); a = q[..., 3]; q[..., 3] = np.where(a < 90, 0, np.where(a < 212, 168, 255)); rgb = q[..., :3].astype('f4'); al = np.asarray(Image.open('/home/user/koora/build/crowd.png'))[..., 3:4] / 255
Image.fromarray(q).save(OUT + 'crowd.webp', quality=88, exact=True, alpha_quality=100); print(os.path.getsize(OUT + 'crowd.webp') // 1024, 'KB')
