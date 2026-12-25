# أدوات النمذجة ببلندر: كل موديل قائمة أجزاء (شكل + لون + خامة) بحواف مدوّرة
import bpy, bmesh, math, numpy as np
from mathutils import Matrix, Vector, Euler
from texnames import T
MAT = dict(matte=0, paint=1, glass=2, chrome=3, rubber=4, lampF=5, lampR=6, seat=7, glow=8, ind=9, gloss=10)
def lin(c):
    if isinstance(c, str): c = [int(c[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return tuple(c)
class M:
    def __init__(s): s.v = []; s.n = []; s.c = []; s.m = []; s.l = []; s.uv = []; s.st = [Matrix()]
    def push(s, loc=(0, 0, 0), rot=(0, 0, 0), sc=1): s.st.append(s.st[-1] @ (Matrix.Translation(Vector(loc)) @ Euler([math.radians(a) for a in rot], 'YXZ').to_matrix().to_4x4() @ Matrix.Scale(sc, 4) if not isinstance(sc, tuple) else Matrix.Translation(Vector(loc)) @ Euler([math.radians(a) for a in rot], 'YXZ').to_matrix().to_4x4() @ Matrix.Diagonal((*sc, 1)))); return s
    def pop(s): s.st.pop(); return s
    def tri(s, V, NN, col, mat, lay, uv):
        X = np.array(s.st[-1]); V = np.asarray(V, float).reshape(-1, 3); NN = np.asarray(NN, float).reshape(-1, 3); V2 = V @ X[:3, :3].T + X[:3, 3]; N3 = NN @ np.linalg.inv(X[:3, :3]); N3 /= np.maximum(np.linalg.norm(N3, axis=1, keepdims=True), 1e-9)
        if uv is None or isinstance(uv, (int, float)):   # إسقاط صندوقي بالمتر
            k = uv or 1.0; a = np.abs(np.cross(V[1::3] - V[::3], V[2::3] - V[::3])); ax = np.repeat(np.argmax(a, 1), 3); uv = np.where((ax == 0)[:, None], V[:, [2, 1]], np.where((ax == 1)[:, None], V[:, [0, 2]], V[:, [0, 1]])) * k
        n = len(V2); s.v.append(V2); s.n.append(N3); s.uv.append(np.asarray(uv, float).reshape(-1, 2)); s.c.append(np.tile(lin(col), (n, 1)) if np.ndim(col) < 2 else np.asarray(col)); s.m.append(np.full(n, MAT[mat] if isinstance(mat, str) else mat)); s.l.append(np.full(n, T[lay] if isinstance(lay, str) else lay)); return s
    def bm(s, bm, col='#ffffff', mat='matte', lay='white', uv=None, smooth=40, bevel=0, seg=2, fcol=None):
        me = bpy.data.meshes.new('x'); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new('x', me); bpy.context.collection.objects.link(ob)
        if bevel:
            md = ob.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = seg; md.limit_method = 'ANGLE'; md.angle_limit = math.radians(38); md.harden_normals = True
            for p in me.polygons: p.use_smooth = True
            dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); me = m2; ob = None
        else: me.shade_smooth() if smooth >= 180 else me.set_sharp_from_angle(angle=math.radians(smooth)); [setattr(p, 'use_smooth', True) for p in me.polygons]
        me.calc_loop_triangles(); n = len(me.loop_triangles) * 3; li = np.zeros(n, 'i4'); me.loop_triangles.foreach_get('loops', li); vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); cn = np.zeros(len(me.loops) * 3, 'f4'); me.corner_normals.foreach_get('vector', cn)
        c = col
        if fcol is not None: pi = np.zeros(len(me.loop_triangles), 'i4'); me.loop_triangles.foreach_get('polygon_index', pi)
        s.tri(co.reshape(-1, 3)[vi[li]], cn.reshape(-1, 3)[li], c, mat, lay, uv)
        if ob: bpy.data.objects.remove(ob)
        bpy.data.meshes.remove(me); return s
    def box(s, c, sz, col='#ffffff', bevel=.01, rot=(0, 0, 0), **k):
        b = bmesh.new(); bmesh.ops.create_cube(b, size=1); bmesh.ops.scale(b, vec=sz, verts=b.verts); s.push(c, rot); s.bm(b, col, bevel=bevel, **k); s.pop(); return s
    def cyl(s, c, r, h, col='#ffffff', r2=None, n=16, rot=(0, 0, 0), bevel=0, cap=True, **k):   # محور y
        b = bmesh.new(); bmesh.ops.create_cone(b, cap_ends=cap, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h); bmesh.ops.rotate(b, matrix=Matrix.Rotation(-math.pi / 2, 3, 'X'), verts=b.verts); s.push(c, rot); s.bm(b, col, bevel=bevel, **k); s.pop(); return s
    def sph(s, c, r, col='#ffffff', n=12, rot=(0, 0, 0), **k):
        r = (r, r, r) if np.isscalar(r) else r; b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=n, v_segments=max(4, n // 2), radius=1); bmesh.ops.rotate(b, matrix=Matrix.Rotation(-math.pi / 2, 3, 'X'), verts=b.verts); bmesh.ops.scale(b, vec=r, verts=b.verts); s.push(c, rot); k.setdefault('smooth', 180); s.bm(b, col, **k); s.pop(); return s
    def tor(s, c, R, r, col='#ffffff', n=24, m=8, rot=(0, 0, 0), arc=1, **k):   # حلقة بمستوى xz
        b = bmesh.new(); V = [[b.verts.new(((R + r * math.cos(j / m * 6.2832)) * math.cos(i / n * 6.2832 * arc), r * math.sin(j / m * 6.2832), (R + r * math.cos(j / m * 6.2832)) * math.sin(i / n * 6.2832 * arc))) for j in range(m)] for i in range(n + (arc < 1))]
        for i in range(n):
            for j in range(m): a, d = V[i], V[(i + 1) % len(V)]; b.faces.new((a[j], a[(j + 1) % m], d[(j + 1) % m], d[j]))
        s.push(c, rot); k.setdefault('smooth', 180); s.bm(b, col, **k); s.pop(); return s
    def lathe(s, pts, c=(0, 0, 0), col='#ffffff', n=20, rot=(0, 0, 0), smooth=35, **k):   # pts: (r,y)
        b = bmesh.new(); V = [[b.verts.new((max(r, 1e-4) * math.cos(i / n * 6.2832), y, max(r, 1e-4) * math.sin(i / n * 6.2832))) for r, y in pts] for i in range(n)]
        for i in range(n):
            for j in range(len(pts) - 1): a, d = V[i], V[(i + 1) % n]; b.faces.new((a[j], a[j + 1], d[j + 1], d[j]))
        bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0004); s.push(c, rot); s.bm(b, col, smooth=smooth, **k); s.pop(); return s
    def tube(s, pts, r, col='#ffffff', n=8, **k):
        P = [Vector(p) for p in pts]; b = bmesh.new(); R = []; up = Vector((0, 1, 0))
        for i, p in enumerate(P):
            d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); a = d.cross(up if abs(d.y) < .95 else Vector((1, 0, 0))).normalized(); q = d.cross(a); rr = r[i] if hasattr(r, '__len__') else r; R.append([b.verts.new(p + a * rr * math.cos(t / n * 6.2832) + q * rr * math.sin(t / n * 6.2832)) for t in range(n)])
        for i in range(len(P) - 1):
            for j in range(n): b.faces.new((R[i][j], R[i][(j + 1) % n], R[i + 1][(j + 1) % n], R[i + 1][j]))
        b.faces.new(R[0][::-1]); b.faces.new(R[-1]); bmesh.ops.recalc_face_normals(b, faces=b.faces); k.setdefault('smooth', 60); return s.bm(b, col, **k)
    def grid(s, G, col='#ffffff', mat='matte', smooth=60, sel=None, solid=0, flip=False, **k):   # G[i][j] نقاط، sel(i,j)->(col,mat) أو None
        G = np.asarray(G, float); I, J_ = G.shape[:2]; parts = {}
        nr = np.zeros_like(G); du = np.gradient(G, axis=0); dv = np.gradient(G, axis=1); nr = np.cross(dv, du); nr /= np.maximum(np.linalg.norm(nr, axis=2, keepdims=True), 1e-9); nr = -nr if flip else nr
        V, N_, C_, Mt = [], [], [], []
        for i in range(I - 1):
            for j in range(J_ - 1):
                r = sel(i, j) if sel else (col, mat)
                if r is None: continue
                q = [(i, j), (i, j + 1), (i + 1, j + 1), (i, j), (i + 1, j + 1), (i + 1, j)]; q = q if not flip else q[::-1]
                for a in q: V.append(G[a]); N_.append(nr[a])
                parts.setdefault(r, [[], []]); parts[r][0] += V[-6:]; parts[r][1] += N_[-6:]
        for (c, m), (v, n) in parts.items(): s.tri(v, n, c, m, k.get('lay', 'white'), k.get('uv'))
        return s
    def join(s, o, loc=(0, 0, 0), rot=(0, 0, 0), sc=1):
        s.push(loc, rot, sc)
        for i in range(len(o.v)): s.tri(o.v[i], o.n[i], o.c[i], int(o.m[i][0]), int(o.l[i][0]), o.uv[i])
        s.pop(); return s
    def arr(s): return dict(v=np.concatenate(s.v), n=np.concatenate(s.n), c=np.concatenate(s.c), m=np.concatenate(s.m), l=np.concatenate(s.l), uv=np.concatenate(s.uv))
