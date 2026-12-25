# السيارات والطيارة والقارب
from bl import *
import json
S_ = lambda t: t * t * (3 - 2 * t)
def interp(x, P): P = np.array(P, float); return float(np.interp(x, P[:, 0], P[:, 1]))
def sm(x, P):   # منحنى ناعم
    P = np.array(P, float); i = int(np.clip(np.searchsorted(P[:, 0], x) - 1, 0, len(P) - 2)); t = np.clip((x - P[i, 0]) / (P[i + 1, 0] - P[i, 0]), 0, 1); m = np.gradient(P[:, 1], P[:, 0]); h = P[i + 1, 0] - P[i, 0]; return (2*t**3-3*t**2+1)*P[i,1]+(t**3-2*t**2+t)*h*m[i]+(-2*t**3+3*t**2)*P[i+1,1]+(t**3-t**2)*h*m[i+1]
DK = '#15171a'
def car(L=4.5, W=1.80, top=None, belt=None, cab=None, roof=None, wb=(1.38, -1.32), wr=.335, gc=.17, kind='sedan', H=1.44, open_=False, bed=None):
    m = M(); g = M(); hw = W / 2; F = L / 2
    ends = lambda z: (1 - max(0, (abs(z) - (F - .75)) / .75) ** 2.6 * (.26 if z > 0 else .20))   # تدوير الزوايا
    yb = lambda z: gc + max(0, (abs(z) - (F - .5)) / .5) ** 2 * .10
    yt = lambda z: sm(z, top)
    def prof(z):   # نص المقطع من تحت لفوق
        w = hw * ends(z); b, t = yb(z), yt(z); h = t - b; a = [(0, b), (w * .80, b), (w * .955, b + .05), (w * .985, b + h * .22), (w * 1.0, b + h * .45), (w * .992, b + h * .62), (w * .972, b + h * .78), (w * .945, b + h * .90), (w * .885, b + h * .975), (w * .74, t + .012), (w * .42, t + .03), (0, t + .036)]
        for (cz) in wb:   # نفخة الرفارف
            d = abs(z - cz)
            if d < .55: k = .028 * (1 - (d / .55) ** 2); a = [(x + (k if 2 <= i <= 7 else 0), y) for i, (x, y) in enumerate(a)]
        return a
    zs = sorted(set([round(v, 4) for v in list(np.linspace(-F, F, 30)) + [F - .02, F - .06, F - .13, -F + .02, -F + .06, -F + .13]])); R = wr + .055
    G = [[(x, y, z) for x, y in prof(z)] for z in zs]; G = np.array(G); full = np.concatenate([G[:, ::-1] * [-1, 1, 1], G[:, 1:]], 1)   # يسار..يمين عبر الأسفل
    full = np.concatenate([G[:, :, :], (G[:, ::-1] * [-1, 1, 1])[:, 1:]], 1)
    b = bmesh.new(); V = [[b.verts.new(p) for p in r[:-1]] for r in full]; n = len(V[0])
    for i in range(len(V) - 1):
        for j in range(n): b.faces.new((V[i][j], V[i][(j + 1) % n], V[i + 1][(j + 1) % n], V[i + 1][j]))
    b.faces.new(V[0]); b.faces.new(V[-1][::-1]); bmesh.ops.recalc_face_normals(b, faces=b.faces); me = bpy.data.meshes.new('h'); b.to_mesh(me); b.free(); hull = bpy.data.objects.new('h', me); bpy.context.collection.objects.link(hull)
    cut = []
    def boolean(bm_):
        mm = bpy.data.meshes.new('c'); bm_.to_mesh(mm); bm_.free(); o = bpy.data.objects.new('c', mm); bpy.context.collection.objects.link(o); md = hull.modifiers.new('b', 'BOOLEAN'); md.object = o; md.operation = 'DIFFERENCE'; md.solver = 'EXACT'; cut.append(o)
    for cz in wb:
        for sx in (-1, 1): c = bmesh.new(); bmesh.ops.create_cone(c, cap_ends=True, segments=36, radius1=R, radius2=R, depth=.52); bmesh.ops.rotate(c, matrix=Matrix.Rotation(math.pi / 2, 3, 'Y'), verts=c.verts); bmesh.ops.translate(c, vec=(sx * (hw - .10), wr + .02, cz), verts=c.verts); boolean(c)
    # فراغ الكابينة
    c0, c1 = cab; bl = belt
    c = bmesh.new(); bmesh.ops.create_cube(c, size=1); iz0, iz1 = (c1 + .12, c0 - .22); bmesh.ops.scale(c, vec=(W * .80, .9, iz0 - iz1 if iz0 > iz1 else iz1 - iz0), verts=c.verts); bmesh.ops.translate(c, vec=(0, gc + .12 + .45, (iz0 + iz1) / 2), verts=c.verts); boolean(c)
    if bed: c = bmesh.new(); bmesh.ops.create_cube(c, size=1); bmesh.ops.scale(c, vec=(W * .82, .9, bed[0] - bed[1]), verts=c.verts); bmesh.ops.translate(c, vec=(0, .62 + .45, (bed[0] + bed[1]) / 2), verts=c.verts); boolean(c)
    dg = bpy.context.evaluated_depsgraph_get(); hm = bpy.data.meshes.new_from_object(hull.evaluated_get(dg)); [bpy.data.objects.remove(o) for o in cut]; bpy.data.objects.remove(hull)
    hb = lambda z, q: yb(z) + (yt(z) - yb(z)) * q
    zf, zr = F - .22, -F + .2; FA = (hb(zf, .50), hb(zf, .78), .50 * hw, F - .46); FG_ = (hb(zf, .26), hb(zf, .62), .44 * hw, F - .4); RA = (hb(zr, .55), hb(zr, .84), .44 * hw, -F + .36); sl = gc + .10
    bb_ = bmesh.new(); bb_.from_mesh(hm)
    def cutp(co, no, lim):
        fs = [f for f in bb_.faces if lim(f.calc_center_median())]; ge = list({v for f in fs for v in f.verts}) + list({e for f in fs for e in f.edges}) + fs; bmesh.ops.bisect_plane(bb_, geom=ge, plane_co=co, plane_no=no)
    fr = lambda c_: c_.z > F - .62; re_ = lambda c_: c_.z < -F + .52
    cutp((0, sl, 0), (0, 1, 0), lambda c_: c_.y < sl + .4)
    for lim, (y0, y1, x0, z0), k_ in ((fr, FA, .10), (re_, RA, 0), (fr, FG_, 0)):
        for y_ in (y0, y1): cutp((0, y_, 0), (0, 1, 0), lim)
        if x0: [cutp((sx * x0, y0, 0), (1, -sx * .5 if k_ else 0, 0), lim) for sx in (-1, 1)]
        cutp((0, 0, z0), (0, 0, 1), lim)
    bb_.to_mesh(hm); bb_.free(); hm.update()
    hm.set_sharp_from_angle(angle=math.radians(34)); hm.calc_loop_triangles(); co = np.array([v.co for v in hm.vertices]); cn = np.array([c.vector for c in hm.corner_normals]); P_ = {}
    lx, ly = .52 * hw, None
    for t in hm.loop_triangles:
        p = co[list(t.vertices)]; c = p.mean(0); nn = np.array(t.normal); x, y, z = abs(c[0]), c[1], c[2]; w = hw * ends(z); h = (y - yb(z)) / max(.1, yt(z) - yb(z)); k = ('#ffffff', 'paint')
        inside = any(math.hypot(y - wr - .02, z - cz) < R + .01 and (x < hw - .02) and abs(nn[0]) < .98 for cz in wb) and abs(math.hypot(y - wr - .02, z - (wb[0] if z > 0 else wb[1])) - R) < .03 or (x < W * .405 and iz1 - .02 < z < iz0 + .02 and nn[1] > .5 and y < gc + .2)
        if iz1 - .05 < z < iz0 + .05 and x < W * .402 and y > gc + .1 and (abs(nn[0]) > .9 and nn[0] * c[0] < 0 or abs(nn[2]) > .9): inside = True
        if bed and bed[1] - .02 < z < bed[0] + .02 and x < W * .412 and y > .6: k = ('#202326', 'matte')
        if inside or nn[1] < -.7: k = (DK, 'matte')
        elif y < sl: k = (DK, 'matte')
        elif z > FA[3] and FA[0] < y < FA[1] and x > FA[2] + (y - FA[0]) * .5 and (nn[2] > .12 or abs(nn[0]) > .5): k = ('#ffffff', 'lampF')
        elif z > FG_[3] and FG_[0] < y < FG_[1] and x < FG_[2] and nn[2] > .2: k = ('#0c0d0f', 'gloss')
        elif z < RA[3] and RA[0] < y < RA[1] and x > RA[2] and (nn[2] < -.12 or abs(nn[0]) > .5): k = ('#ffffff', 'lampR')
        q = P_.setdefault(k, [[], []]); q[0].append(p); q[1].append(cn[list(t.loops)])
    for (cc, mt), (v, nr) in P_.items(): m.tri(np.concatenate(v), np.concatenate(nr), cc, mt, 'white', None)
    bpy.data.meshes.remove(hm)
    # الكابينة: قزاز + أعمدة + سقف
    r0, r1 = roof; ny = 7; col_ = [0, .035, .46, .505, .93, 1.0] if kind not in ('pickup', 'sport') else [0, .05, .90, 1.0]; side_t = []
    for a, b_ in zip(col_[:-1], col_[1:]): side_t += list(np.linspace(a, b_, 5 if b_ - a > .1 else 2)[:-1])
    side_t += [1.0]
    def cabp(u, v, sx):   # u على الطول من قدام لورا، v من الحزام للسقف
        bz = c0 + (c1 - c0) * u; rz = r0 + (r1 - r0) * u; e = v ** .92; z = bz + (rz - bz) * e; wB = hw * .885 * ends(bz) + .0; wT = hw * .70; x = wB + (wT - wB) * (v ** 1.35); y = (yt(bz) + (bl - yt(bz)) * 0 + .0) * (1 - v) + (H - .035 - .03 * abs(2 * u - 1) ** 2.4) * v; return (sx * x, y - (.02 if v == 0 else 0), z)
    vs = [0, .07, .3, .55, .8, .93, 1.0]
    for sx in (-1, 1):
        GG = [[cabp(u, v, sx) for v in vs] for u in side_t]
        def sel(i, j, gl):
            um = (side_t[i] + side_t[i + 1]) / 2; k = next(q for q in range(len(col_) - 1) if col_[q] <= um <= col_[q + 1]); isg = (k % 2 == 1) and 1 <= j <= 4
            if len(col_) == 4: isg = k == 1 and 1 <= j <= 4
            return (('#ffffff', 'glass') if gl else None) if isg else (None if gl else (('#ffffff', 'paint') if j in (0, 5) or k in (0, len(col_) - 2) else (DK, 'gloss')))
        m.grid(GG, sel=lambda i, j: sel(i, j, 0), flip=sx < 0); g.grid(GG, sel=lambda i, j: sel(i, j, 1), flip=sx < 0)
    for u, fl in ((0, True), (1, False)):   # الزجاج الأمامي والخلفي
        xs = np.linspace(-1, 1, 11); GG = [[(cabp(u, v, 1)[0] * x, cabp(u, v, 1)[1], cabp(u, v, 1)[2] + (.10 if u == 0 else -.07) * (1 - x * x) * (1 - v * .4)) for v in vs] for x in xs]
        s2 = lambda i, j, gl: ((('#ffffff', 'glass') if gl else None) if (1 <= i <= 8 or (0 < i < 9)) and 0 <= j <= 4 and 0 < i < 9 else (None if gl else ('#ffffff', 'paint')))
        m.grid(GG, sel=lambda i, j: s2(i, j, 0), flip=fl); g.grid(GG, sel=lambda i, j: s2(i, j, 1), flip=fl)
    # السقف
    us = np.linspace(0, 1, 9); xs = np.linspace(-1, 1, 9); GG = [[(cabp(u, 1, 1)[0] * x, cabp(u, 1, 1)[1] + .035 * (1 - x ** 4) * (1 - (2 * u - 1) ** 4), cabp(u, 1, 1)[2] + (((.10 if u < .5 else -.07) * (1 - x * x) * .6) if u in (0, 1) else 0)) for x in xs] for u in us]; m.grid(GG, col='#ffffff', mat='paint', flip=False); m.grid(np.array(GG) - [0, .03, 0], col='#8d8a84', mat='matte', flip=True)
    # خطوط الأبواب والمسكات والمرايا
    def surf(z, h): p = prof(z); y = yb(z) + h * (yt(z) - yb(z)); return np.interp(y, [q[1] for q in p[2:10]], [q[0] for q in p[2:10]]), y
    dz = [c0 - .28 + (0 if kind != 'sport' else -.05), (c0 + (c1 - c0) * .48) if len(col_) > 4 else c1 + .30] + ([c1 + .22] if len(col_) > 4 else [])
    for sx in (-1, 1):
        for z in dz: pts = [surf(z, h) for h in np.linspace(.14, .97, 9)]; m.grid([[(sx * (x + .0025), y, z - .005), (sx * (x + .0025), y, z + .005)] for x, y in pts], col='#050506', flip=sx < 0)
        for a, b_ in zip(dz[:-1], dz[1:]):
            pts = [(z, surf(z, .145)) for z in np.linspace(a, b_, 7)]; m.grid([[(sx * (x + .0025), y - .004, z), (sx * (x + .0025), y + .004, z)] for z, (x, y) in pts], col='#050506', flip=sx > 0)
            hx, hy = surf(b_ + .16, .80); m.box((sx * (hx + .012), hy, b_ + .17), (.022, .024, .15), '#ffffff', mat='chrome', bevel=.008)
        mx, my = surf(c0 - .34, .97); m.box((sx * (mx + .10), my + .07, c0 - .36), (.17, .115, .10), '#ffffff', mat='paint', bevel=.035, seg=3); m.box((sx * (mx + .10), my + .07, c0 - .412), (.14, .085, .006), '#aeb8c0', mat='chrome', bevel=0); m.box((sx * (mx + .01), my + .03, c0 - .34), (.07, .03, .05), DK, bevel=.008)
    # لوحة وشعار ومصابيح ضباب
    m.box((0, .47 * (yt(F - .02)) + .12, F + .012), (.50, .115, .012), '#f4f4ee', bevel=.004, mat='matte'); m.box((0, yb(-F) + .52 * (yt(-F) - yb(-F)), -F - .010), (.50, .115, .014), '#f4f4ee', bevel=.004); m.cyl((0, yt(F) * .86, F + .004), .045, .02, '#ffffff', rot=(0, 90, 0), mat='chrome', n=18)
    for i in range(4): m.box((0, yb(F) + (.34 + i * .10) * (yt(F) - yb(F)), F + .001), (W * .46 * .98, .012, .02), '#ffffff', mat='chrome', bevel=0)
    for sx in (-1, 1): m.cyl((sx * hw * .55, gc + .06, -F + .04), .032, .12, '#ffffff', rot=(0, 90, 0), mat='chrome', n=12)
    # الداخل: كراسي وطبلون ودركسيون (السواقة يسار)
    fl = gc + .13; sy = fl + .17; sz0 = (c0 + c1) / 2 + (.10 if len(col_) > 4 else .0) + .08; sx_ = W * .205; seats = [(sx_, sz0), (-sx_, sz0)]
    def seat(x, z, w=.50): m.box((x, sy, z), (w, .17, .52), '#2b2724', mat='seat', bevel=.05, seg=2); m.box((x, sy + .34, z - .29), (w * .96, .60, .14), '#2b2724', mat='seat', bevel=.05, rot=(0, -14, 0)); m.box((x, sy + .70, z - .37), (w * .5, .16, .09), '#2b2724', mat='seat', bevel=.035, rot=(0, -10, 0))
    for x, z in seats: seat(x, z)
    if len(col_) > 4: m.box((0, sy, sz0 - .92), (W * .72, .17, .50), '#2b2724', mat='seat', bevel=.05); m.box((0, sy + .32, sz0 - 1.18), (W * .72, .56, .13), '#2b2724', mat='seat', bevel=.05, rot=(0, -16, 0)); seats += [(sx_, sz0 - .92), (-sx_, sz0 - .92)]
    dzz = c0 - .30; m.box((0, bl - .16, dzz), (W * .80, .26, .34), '#1b1c1e', bevel=.06, seg=3); m.box((0, bl - .13, dzz - .172), (.26, .15, .012), '#0b1a26', mat='glow', bevel=.006); m.box((sx_, bl - .055, dzz - .13), (.34, .10, .10), '#101113', bevel=.03); m.box((0, fl + .12, sz0 + .1), (.18, .24, .8), '#1d1e20', bevel=.03)
    sw = (sx_, bl - .10, dzz - .30); m.tor(sw, .175, .016, '#121314', rot=(0, -66, 0), n=22, m=6, mat='seat'); m.box(sw, (.10, .03, .09), '#1a1b1d', rot=(0, -66, 0), bevel=.012); m.box(sw, (.33, .016, .03), '#1a1b1d', rot=(0, -66, 0), bevel=.004)
    return m, g, dict(L=L, W=W, H=H, wb=wb, wr=wr, wx=hw - .13, seats=[[round(float(a), 3), round(sy + .085, 3), round(float(b_), 3)] for a, b_ in seats], sw=[round(float(q), 3) for q in sw])
def wheel(r=.335, w=.215, style=0):
    m = M(); rr = r * .66; h = w / 2
    m.lathe([(rr, -h * .92), (r * .80, -h), (r * .95, -h * .92), (r, -h * .66), (r, h * .66), (r * .95, h * .92), (r * .80, h), (rr, h * .92)], col='#17181a', mat='rubber', n=28, smooth=50, rot=(0, 0, 90))
    m.lathe([(rr + .004, h * .92), (rr - .012, h * .84), (rr - .03, h * .3), (rr - .03, -h * .85), (0, -h * .5)], col='#c9ccd0', mat='chrome', n=28, rot=(0, 0, -90))
    n = [5, 10, 7][style]
    for i in range(n):
        a = i * 360 / n; m.push((0, 0, 0), (0, a, 0))
        m.box((h * .56, rr * .53, 0), (.028, rr * .98, [.075, .03, .05][style]), '#d5d8dc', mat='chrome', bevel=.008); m.pop()
    m.cyl((h * .62, 0, 0), .05, .05, '#b8bcc2', rot=(0, 0, 90), mat='chrome', n=14, bevel=.008); m.cyl((h * .1, 0, 0), rr * .78, .02, '#54585c', rot=(0, 0, 90), mat='matte', n=20)
    return m
TOPS = dict(
 sedan=dict(L=4.62, W=1.82, top=[(-2.31, .84), (-2.1, .97), (-1.55, 1.0), (-.5, .965), (.85, .955), (1.35, .90), (2.0, .77), (2.31, .62)], belt=.97, cab=(1.02, -1.62), roof=(.22, -.92), H=1.45),
 hatch=dict(L=3.95, W=1.74, top=[(-1.98, .80), (-1.85, .95), (-1.3, .99), (.7, .96), (1.2, .92), (1.7, .80), (1.98, .62)], belt=.98, cab=(1.0, -1.78), roof=(.25, -1.38), H=1.50, wb=(1.22, -1.24)),
 suv=dict(L=4.75, W=1.94, top=[(-2.38, .98), (-2.2, 1.14), (-1.5, 1.17), (.8, 1.14), (1.5, 1.08), (2.1, .98), (2.38, .78)], belt=1.16, cab=(1.05, -2.12), roof=(.36, -1.86), H=1.76, wr=.385, gc=.24, wb=(1.42, -1.38), kind='suv'),
 sport=dict(L=4.42, W=1.90, top=[(-2.21, .78), (-2.0, .90), (-1.4, .91), (-.3, .85), (.8, .83), (1.4, .78), (1.95, .63), (2.21, .48)], belt=.86, cab=(.98, -1.72), roof=(.02, -.72), H=1.20, wr=.345, gc=.12, wb=(1.33, -1.30), kind='sport'),
 pickup=dict(L=5.1, W=1.92, top=[(-2.55, 1.0), (-2.4, 1.08), (-.9, 1.10), (.9, 1.10), (1.5, 1.06), (2.2, .97), (2.55, .76)], belt=1.12, cab=(1.12, -.62), roof=(.42, -.42), H=1.74, wr=.39, gc=.26, wb=(1.62, -1.55), kind='pickup', bed=(-.78, -2.44)),
 van=dict(L=4.9, W=1.92, top=[(-2.45, 1.10), (-2.3, 1.16), (-1.5, 1.18), (1.2, 1.16), (1.75, 1.10), (2.2, .98), (2.45, .72)], belt=1.18, cab=(1.62, -2.36), roof=(.85, -2.22), H=2.02, wr=.36, gc=.2, wb=(1.55, -1.50), kind='van'),
)
def lightbar():
    m = M(); m.box((0, 0, 0), (1.05, .05, .26), '#22252a', bevel=.02); m.box((.31, .07, 0), (.40, .10, .24), '#2050ff', mat='ind', bevel=.03); m.box((-.31, .07, 0), (.40, .10, .24), '#ff2020', mat='ind', bevel=.03); m.box((0, .06, 0), (.2, .08, .2), '#e8e8e8', bevel=.02); return m
def taxisign(): m = M(); m.box((0, .07, 0), (.42, .15, .16), '#ffd23a', mat='glow', bevel=.03); return m
def loft(m, secs, n=20, col='#ffffff', mat='paint', sel=None, flip=False, e=1.0):   # secs: (z, cy, rx, ry_up, ry_dn)
    G = []
    for z, cy, rx, ru, rd in secs:
        G.append([(rx * math.copysign(abs(math.cos(a)) ** e, math.cos(a)), cy + (ru if math.sin(a) > 0 else rd) * math.copysign(abs(math.sin(a)) ** e, math.sin(a)), z) for a in np.linspace(-math.pi / 2, 1.5 * math.pi, n + 1)])
    m.grid(G, col=col, mat=mat, sel=sel, flip=flip)
def wing(m, x0, x1, c0, c1, z, y0, y1, th=.13, col='#ffffff', mat='paint', sweep=0):
    pr = [(0, 0), (.02, .35), (.12, .82), (.3, 1), (.6, .72), (1, .04), (.6, -.18), (.3, -.3), (.08, -.3), (0, 0)]; G = []
    for t in np.linspace(0, 1, 7): c = c0 + (c1 - c0) * t; x = x0 + (x1 - x0) * t; G.append([(x, y0 + (y1 - y0) * t + q * th * c * .5, z - sweep * t + c * (.35 - p)) for p, q in pr])
    m.grid(G, col=col, mat=mat, flip=x1 > x0); e = G[-1]; m.grid([[p, (e[0][0], e[0][1], (e[0][2] + e[5][2]) / 2)] for p in e], col=col, mat=mat, flip=x1 < x0)
def plane():
    m = M(); g = M(); secs = [(2.75, 1.32, .02, .02, .02), (2.72, 1.32, .16, .16, .16), (2.55, 1.32, .40, .36, .36), (2.1, 1.34, .53, .46, .50), (1.45, 1.36, .58, .52, .60), (.95, 1.42, .60, .66, .68), (.35, 1.46, .61, .84, .72), (-.6, 1.47, .60, .84, .70), (-1.3, 1.47, .52, .66, .58), (-2.4, 1.50, .34, .38, .34), (-3.8, 1.56, .18, .22, .18), (-4.7, 1.60, .07, .14, .10), (-4.95, 1.62, .01, .02, .02)]
    zz = [s[0] for s in secs]
    def sel(gl):
        def f(i, j):
            z = (zz[i] + zz[i + 1]) / 2; a = -90 + (j + .5) * 360 / 24; a = a if a < 180 else a; up = math.sin(math.radians(a)); isg = (i in (4, 5) and up > .30) or (i in (6,) and .18 < up < .80) or (i == 7 and .25 < up < .75)
            pil = isg and j in ()
            if gl: return ('#ffffff', 'glass') if isg else None
            if isg: return None
            return ('#d8232f', 'gloss') if -.28 < up < .02 and i > 0 else ('#ffffff', 'paint')
        return f
    loft(m, secs, 24, sel=sel(0)); loft(g, secs, 24, sel=sel(1))
    for sx in (-1, 1):
        wing(m, sx * .0, sx * 5.4, 1.55, 1.15, .45, 2.32, 2.50, .15); m.box((sx * 5.35, 2.50, .35), (.12, .05, .9), '#d8232f', mat='gloss', bevel=.02); m.tube([(sx * .55, .95, .35), (sx * 2.5, 2.38, .42)], .035, '#ffffff', mat='paint', n=6)
        wing(m, 0, sx * 1.7, .95, .62, -4.4, 1.62, 1.66, .10); m.tube([(sx * .42, .85, .15), (sx * 1.15, .34, .12)], [.05, .035], '#ffffff', mat='paint', n=8); m.box((sx * 5.40, 2.52, .7), (.05, .05, .07), '#ff2a2a' if sx > 0 else '#2aff50', mat='glow', bevel=.01)
        for (px, pz) in ((.56, .72), (.56, .0), (.55, -.6)): m.tube([(sx * px, 1.62, pz), (sx * (px - .20), 2.20, pz - .02)], .022, '#ffffff', mat='paint', n=5)
    m.tube([(0, 2.27, .95), (0, 1.86, 1.42)], .018, '#ffffff', mat='paint', n=5)
    G = [[(0 + s * .05 * (1 - t * .6) * (1 - abs(2 * u - 1) ** 2), 1.66 + t * 1.35, -3.75 - t * .75 - u * (1.15 - t * .45)) for u in np.linspace(0, 1, 7)] for t in np.linspace(0, 1, 6) for s in (1,)]; m.grid(G, col='#d8232f', mat='gloss', flip=True); m.grid(np.array(G) * [-1, 1, 1], col='#d8232f', mat='gloss')
    m.tube([(0, .95, 2.0), (0, .34, 2.2)], [.045, .03], '#d0d3d6', mat='chrome', n=8); m.cyl((0, .55, 2.16), .0, .01)
    m.box((0, 1.02, .0), (.92, .06, 1.9), '#3a3a3c', bevel=0); st = []
    for x in (.27, -.27):
        for z in (.28, -.62): m.box((x, 1.14, z), (.44, .16, .46), '#6b2320', mat='seat', bevel=.04); m.box((x, 1.46, z - .26), (.42, .56, .12), '#6b2320', mat='seat', bevel=.04, rot=(0, -10, 0)); st.append([x, 1.22, z])
    m.box((0, 1.58, 1.02), (1.02, .34, .16), '#1d1e20', bevel=.03)
    for i in range(6): m.cyl((-.38 + i * .15, 1.62, .935), .055, .02, '#0d2233', rot=(0, 90, 0), mat='glow', n=12)
    m.tor((.27, 1.50, .74), .12, .014, '#111111', rot=(0, -80, 0), arc=.62, n=14, m=5, mat='seat')
    p = M(); p.sph((0, 0, .08), (.17, .17, .24), '#ffffff', mat='chrome', n=14)
    for s in (-1, 1): p.box((s * .52, 0, 0), (.92, .13, .028), '#26282b', rot=(0, s * 18, 0), bevel=.01); p.box((s * .92, 0, 0), (.12, .132, .030), '#f2c230', rot=(0, s * 18, 0), bevel=.01)
    return m, g, p, dict(L=7.6, W=10.8, H=3, seats=st, prop=[0, 1.32, 2.74], wheels=[[1.15, .20, .12], [-1.15, .20, .12], [0, .20, 2.2]], wr=.2, sw=[.27, 1.5, .74])
def boat():
    m = M(); g = M(); G = []; zs = np.concatenate([np.linspace(-2.9, 1.2, 9), np.linspace(1.6, 3.2, 9)])
    for z in zs: t = np.clip((z - .4) / 2.8, 0, 1); w = 1.12 * (1 - t ** 2.4) + .012; k = -.38 + .62 * t ** 2.6; s = .62 + .26 * t ** 1.5; G.append([(0, k, z), (w * .50, k + .12 * (1 - t * .4), z), (w * .82, k + .30, z), (w * .9, .12 + .15 * t, z), (w, s - .02, z), (w * .97, s + .03, z), (w * .86, s + .03, z)])
    G = np.array(G); f = lambda i, j: ('#c22a2f', 'gloss') if j < 2 else ('#ffffff', 'gloss')
    m.grid(G, sel=f, flip=True); m.grid(G * [-1, 1, 1], sel=f); b0 = G[0]; m.grid([[p, p * [-1, 1, 1]] for p in b0], col='#ffffff', mat='gloss', flip=False)
    k = [i for i, z in enumerate(zs) if z >= 1.15]; dk = [[(x * G[i][6][0], G[i][6][1] + .05 * (1 - x * x), zs[i]) for x in np.linspace(-1, 1, 7)] for i in k]; m.grid(dk, col='#d9b27c', mat='gloss', flip=True, lay='wood', uv=1)
    ins = [i for i, z in enumerate(zs) if z <= 1.25]
    for sx in (-1, 1): m.grid([[(sx * G[i][6][0], G[i][6][1], zs[i]), (sx * (G[i][6][0] - .06), .12, zs[i])] for i in ins], col='#e9e4d8', flip=sx > 0)
    m.box((0, .10, -.85), (1.86, .05, 4.1), '#b78a55', bevel=0, lay='wood', uv=1); st = []
    for x in (.45, -.45): m.box((x, .36, .05), (.56, .20, .52), '#f3efe6', mat='seat', bevel=.05); m.box((x, .68, -.22), (.54, .52, .12), '#c22a2f', mat='seat', bevel=.05, rot=(0, -10, 0)); st.append([x, .46, .05])
    m.box((0, .36, -1.55), (1.75, .30, .55), '#f3efe6', mat='seat', bevel=.06); m.box((0, .70, -1.86), (1.75, .42, .13), '#c22a2f', mat='seat', bevel=.05); st += [[.45, .51, -1.5], [-.45, .51, -1.5]]
    m.box((0, .62, .92), (1.7, .36, .40), '#24272b', bevel=.06); g.grid([[(x * .92, .80, 1.05 - .22 * x * x), (x * .84, 1.24, .80 - .22 * x * x)] for x in np.linspace(-1, 1, 9)], col='#ffffff', mat='glass', flip=False); m.tube([(x * .84, 1.25, .80 - .22 * x * x) for x in np.linspace(-1, 1, 11)], .014, '#ffffff', mat='chrome', n=6)
    m.tor((.45, .80, .66), .17, .015, '#1a1b1d', rot=(0, -62, 0), mat='seat'); m.box((0, .55, -3.05), (.42, .62, .42), '#24272b', bevel=.10, seg=3, mat='gloss'); m.box((0, -.15, -3.05), (.10, .95, .22), '#24272b', bevel=.03); 
    for sx in (-1, 1): m.tube([(sx * .55, .98, 2.2), (sx * .25, 1.10, 2.85), (0, 1.12, 3.02)], .016, '#ffffff', mat='chrome', n=6); m.box((sx * .3, 1.0, 2.55), (.06, .05, .10), '#ff3030' if sx > 0 else '#30ff60', mat='glow', bevel=.01)
    return m, g, dict(L=6.2, W=2.24, H=1.3, seats=st, sw=[.45, .80, .66])
