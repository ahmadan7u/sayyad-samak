# أثاث وأغراض المدينة ببلندر
from bl import *
P = {}
def prop(f): P[f.__name__] = f; return f
WD, WD2, MT, WH = '#a8764a', '#6e4a2e', '#3a3d42', '#f2efe8'
def B(m, c, s, col=WH, lay='white', uv=1, **k): return m.box(c, s, col, lay=lay, uv=uv, **k)
@prop
def lamp():
    m = M(); m.lathe([(.16, 0), (.17, .12), (.10, .22), (.065, .5), (.055, 4.6), (.07, 4.7), (0, 4.75)], col='#2c3230', n=10); m.tube([(0, 4.3, 0), (.35, 4.85, 0), (.95, 5.0, 0), (1.35, 4.9, 0)], .032, '#2c3230', n=6); m.lathe([(.0, .30), (.10, .28), (.26, .06), (.26, 0)], (1.35, 4.62, 0), '#2c3230', n=12); m.sph((1.35, 4.62, 0), (.17, .12, .17), '#fff2cf', n=10, mat='glow'); return m
@prop
def signal():
    m = M(); m.lathe([(.16, 0), (.16, .15), (.08, .3), (.07, 4.9), (0, 4.95)], col='#2f3336', n=10); m.tube([(0, 4.7, 0), (0, 4.85, .6), (0, 4.9, 4.0)], .05, '#2f3336', n=6); return m
@prop
def sigbox(): m = M(); B(m, (0, 0, 0), (.34, .98, .24), '#1b1d1f', bevel=.04); [m.lathe([(.135, 0), (.135, .10), (.12, .10), (.12, 0)], (0, .3 - i * .3, .12), '#111214', n=12, rot=(90, 0, 0)) for i in range(3)]; return m
@prop
def bench():
    m = M(); [B(m, (0, .45, -.16 + i * .13), (1.7, .035, .11), WD, 'wood', bevel=.008) for i in range(4)]; [B(m, (0, .62 + i * .14, -.29 - i * .035), (1.7, .11, .03), WD, 'wood', bevel=.008) for i in range(3)]
    for x in (-.7, .7): m.tube([(x, 0, .26), (x, .42, .24), (x, .43, -.2), (x, .98, -.38)], .025, '#25282a', n=6); m.tube([(x, 0, -.32), (x, .43, -.2)], .025, '#25282a', n=6); m.tube([(x, .43, .22), (x, .66, .2), (x, .68, -.27)], .02, '#25282a', n=6)
    return m
@prop
def bin(): m = M(); m.lathe([(.24, 0), (.27, .75), (.29, .78), (.20, .92), (0, .95)], col='#2f5a46', n=14); m.tor((0, .5, 0), .268, .015, '#d8dcd8', n=14, m=5); return m
@prop
def hydrant(): m = M(); m.lathe([(.17, 0), (.17, .06), (.11, .08), (.11, .5), (.14, .52), (.13, .6), (.05, .7), (0, .72)], col='#c8322a', n=12); m.cyl((0, .38, 0), .055, .38, '#c8322a', rot=(0, 0, 90), n=10); return m
@prop
def planter(): m = M(); m.lathe([(.40, 0), (.55, .5), (.60, .52), (.60, .60), (.50, .60), (.48, .5), (0, .5)], col='#cfc4b0', n=16, lay='concrete', uv=.6); m.sph((0, .78, 0), (.52, .34, .52), '#5d8a3c', n=10, lay='grass', uv=1); [m.sph((.36 * math.cos(a), .95 + .05 * math.sin(a * 3), .36 * math.sin(a)), .09, ['#e8486a', '#f2c84a', '#ffffff'][i % 3], n=6) for i, a in enumerate(np.linspace(0, 6, 9))]; return m
@prop
def umbrella():
    m = M(); m.cyl((0, 1.3, 0), .028, 2.6, '#8a6a48', n=8); G = [[(r * math.cos(a), 2.72 - r * .28 - .05 * abs(math.sin(a * 4)) * (r / 1.7), r * math.sin(a)) for r in (0, .6, 1.2, 1.7)] for a in np.linspace(0, 6.28319, 17)]; m.grid(G, col='#d8443a', smooth=0, sel=lambda i, j: ('#e8e2d4', 'matte') if (i // 2) % 2 else ('#d8443a', 'matte'), flip=True); m.grid(np.array(G) - [0, .01, 0], col='#b8b0a4'); return m
@prop
def lounger():
    m = M(); B(m, (0, .32, .25), (.62, .05, 1.25), WH, bevel=.015); B(m, (0, .54, -.62), (.62, .05, .72), WH, bevel=.015, rot=(0, 40, 0)); B(m, (0, .37, .25), (.56, .07, 1.2), '#4aa0b8', bevel=.03); B(m, (0, .59, -.60), (.56, .07, .66), '#4aa0b8', bevel=.03, rot=(0, 40, 0)); [B(m, (x, .15, z), (.05, .3, .05), WH, bevel=0) for x in (-.27, .27) for z in (-.3, .8)]; return m
@prop
def table(): m = M(); m.cyl((0, .74, 0), .42, .035, WD, n=20, lay='wood', uv=1, bevel=.008); m.lathe([(.24, 0), (.22, .03), (.035, .06), (.035, .72)], col='#26292b', n=12); m.cyl((.12, .80, .08), .035, .09, '#f8f6f0', n=10); m.cyl((-.15, .80, -.05), .035, .09, '#f8f6f0', n=10); m.lathe([(.05, 0), (.06, .1), (.03, .13)], (0, .757, -.18), '#c84a5a', n=10); m.sph((0, .95, -.18), .07, '#e86a80', n=6); return m
@prop
def chair():
    m = M(); B(m, (0, .45, 0), (.42, .035, .42), WD, 'wood', bevel=.01)
    for x in (-.18, .18): m.tube([(x, 0, .19), (x, .45, .17)], .014, '#26292b', n=5); m.tube([(x, 0, -.21), (x, .45, -.18), (x, .92, -.25)], .014, '#26292b', n=5)
    [B(m, (0, .64 + i * .12, -.215 - i * .018), (.38, .07, .02), WD, 'wood', bevel=.006) for i in range(3)]; return m
@prop
def bed():
    m = M(); B(m, (0, .18, 0), (1.9, .24, 2.15), WD2, 'wood', bevel=.02); B(m, (0, .42, .02), (1.82, .26, 2.05), '#f7f3ea', bevel=.07, seg=3); B(m, (0, .72, -1.10), (2.0, 1.05, .09), WD2, 'wood', bevel=.03); B(m, (0, .74, -1.045), (1.8, .8, .05), '#b8877a', bevel=.05)
    b = bmesh.new(); bmesh.ops.create_grid(b, x_segments=26, y_segments=20, size=.5)   # لحاف بطيّات
    for v in b.verts: x, z = v.co.x * 2.06, v.co.y * 1.42 + .36; ed = max(0, (abs(x) - .88) / .15); v.co = (x if ed <= 0 else math.copysign(.90 + .05 * min(1, ed), x), .575 + .022 * math.sin(x * 9 + z * 3) * math.sin(z * 7 + 1) - .30 * min(1, ed) ** 1.5, -z * -1)
    bmesh.ops.recalc_face_normals(b, faces=b.faces); [f.normal_flip() for f in b.faces] if sum(f.normal.y for f in b.faces) < 0 else 0; m.bm(b, '#7f9fb0', smooth=180); B(m, (0, .60, -.36), (1.86, .05, .26), '#f7f3ea', bevel=.02)
    for x in (-.45, .45): B(m, (x, .64, -.76), (.72, .17, .42), '#ffffff', bevel=.075, seg=3, rot=(4 * x, 14, 0)); B(m, (x * 1.0, .70, -.58), (.46, .13, .30), '#c86a5a', bevel=.06, seg=3, rot=(0, 28, 0))
    return m
@prop
def night():
    m = M(); B(m, (0, .26, 0), (.48, .50, .40), WD2, 'wood', bevel=.012); [B(m, (0, .16 + i * .21, .205), (.42, .18, .015), WD, 'wood', bevel=.004) for i in range(2)]; [m.sph((0, .17 + i * .21, .22), .014, '#d8b060', n=6) for i in range(2)]; m.lathe([(.08, 0), (.07, .02), (.02, .06), (.02, .22)], (0, .51, 0), '#c8a060', n=12); m.lathe([(.15, 0), (.10, .20)], (0, .72, 0), '#fff0cc', n=16, mat='glow'); return m
@prop
def sofa():
    m = M(); c = '#5e7f86'; B(m, (0, .22, 0), (2.2, .24, .92), c, bevel=.05); B(m, (0, .56, -.36), (2.2, .62, .22), c, bevel=.08, seg=3); [B(m, (x, .42, .02), (.22, .5, .92), c, bevel=.08, seg=3) for x in (-1.05, 1.05)]; [B(m, (x, .42, .08), (.92, .18, .74), '#6c9098', bevel=.06, seg=3) for x in (-.47, .47)]; B(m, (-.75, .66, -.12), (.42, .40, .14), '#d89a4a', bevel=.06, seg=3, rot=(20, -14, 0)); B(m, (.78, .66, -.12), (.42, .40, .14), '#e8e0d0', bevel=.06, seg=3, rot=(-20, -14, 0)); return m
@prop
def coffee(): m = M(); B(m, (0, .38, 0), (1.15, .05, .62), WD, 'wood', bevel=.012); B(m, (0, .16, 0), (1.05, .03, .54), WD, 'wood', bevel=.008); [B(m, (x, .19, z), (.05, .38, .05), WD2, 'wood', bevel=0) for x in (-.52, .52) for z in (-.26, .26)]; B(m, (.25, .425, 0), (.26, .03, .19), '#c84a3a', bevel=.004); B(m, (.25, .45, .01), (.24, .025, .17), '#3a6a8a', bevel=.004, rot=(12, 0, 0)); m.lathe([(.09, 0), (.13, .06), (.135, .065)], (-.25, .405, 0), '#e8e0d0', n=14); [m.sph((-.25 + .05 * math.cos(a), .46, .05 * math.sin(a)), .045, ['#d8443a', '#e8a030', '#8ab040'][i], n=7) for i, a in enumerate((0, 2, 4))]; return m
@prop
def tv(): m = M(); B(m, (0, .28, 0), (2.0, .42, .42), WD2, 'wood', bevel=.015); [B(m, (x, .28, .212), (.62, .34, .012), WD, 'wood', bevel=.004) for x in (-.65, 0, .65)]; B(m, (0, 1.12, -.05), (1.55, .90, .05), '#101113', bevel=.012); B(m, (0, 1.12, -.022), (1.49, .84, .006), '#17394a', bevel=0, mat='glow'); B(m, (0, .56, -.05), (.5, .03, .22), '#101113', bevel=.008); return m
@prop
def kitchen():
    m = M(); c = '#e8e6de'
    for i in range(5): B(m, (-1.6 + i * .8, .44, 0), (.79, .84, .60), '#5f7a70', bevel=.008); B(m, (-1.6 + i * .8, .46, .305), (.74, .74, .015), '#6d8a7f', bevel=.006); m.tube([(-1.6 + i * .8 - .12, .74, .325), (-1.6 + i * .8 + .12, .74, .325)], .009, '#d8b060', n=5)
    B(m, (0, .885, .01), (4.02, .045, .64), WH, 'marble', bevel=.008); [B(m, (-1.6 + i * .8, 1.92, -.13), (.79, .72, .34), '#6d8a7f', bevel=.008) for i in (0, 1, 3, 4)]; B(m, (0, 1.24, -.295), (4.0, .66, .012), WH, 'marble', bevel=0)
    B(m, (0, .912, .02), (.62, .012, .50), '#15171a', bevel=.004, mat='gloss'); [m.tor((x, .922, z), .075, .008, '#3c3f43', n=14, m=4) for x in (-.15, .15) for z in (-.10, .14)]; m.lathe([(.10, 0), (.11, .09), (.115, .095), (.10, .095), (.095, .02), (0, .02)], (-.15, .925, -.10), '#c04a34', n=16)
    B(m, (0, 1.80, -.14), (.62, .12, .36), '#b8bcc0', bevel=.01); B(m, (0, 2.1, -.18), (.28, .5, .26), '#b8bcc0', bevel=.01); B(m, (-1.2, .90, .02), (.58, .02, .42), '#9aa0a4', bevel=.004); m.tube([(-1.2, .91, -.2), (-1.2, 1.18, -.2), (-1.2, 1.22, -.12), (-1.2, 1.14, -.03)], .014, '#d0d4d8', n=7); [m.cyl((1.1 + i * .13, .99, -.12), .045, .17, ['#c84a3a', '#e8c060', '#4a7a5a'][i], n=10) for i in range(3)]; return m
@prop
def fridge(): m = M(); B(m, (0, .95, 0), (.82, 1.88, .70), '#c4c8cc', bevel=.02, mat='chrome' if 0 else 'matte'); B(m, (0, 1.32, .356), (.80, 1.1, .02), '#d2d6da', bevel=.008); B(m, (0, .40, .356), (.80, .70, .02), '#d2d6da', bevel=.008); m.tube([(-.32, 1.0, .40), (-.32, 1.6, .40)], .014, '#8a8e92', n=6); m.tube([(-.32, .5, .40), (-.32, .7, .40)], .014, '#8a8e92', n=6); [B(m, (.1 + .13 * i, 1.5 - .1 * i, .37), (.1, .12, .004), c, bevel=0) for i, c in enumerate(('#e85a5a', '#f0d060', '#6ab0d8'))]; return m
@prop
def dining():
    m = M(); B(m, (0, .74, 0), (1.7, .05, .92), WD, 'wood', bevel=.015); [B(m, (x, .36, z), (.08, .72, .08), WD2, 'wood', bevel=.01) for x in (-.75, .75) for z in (-.38, .38)]; B(m, (0, .768, 0), (.42, .004, .92), '#c84a3a', 'tatreez', uv=.9, bevel=0); m.lathe([(.05, 0), (.075, .12), (.04, .22), (.05, .26)], (0, .77, 0), '#4a7a9a', n=14); [m.sph((.08 * math.cos(a), 1.12 + .04 * (i % 2), .08 * math.sin(a)), .05, ['#e85a7a', '#f6d060', '#ffffff'][i % 3], n=6) for i, a in enumerate(np.linspace(0, 5.5, 7))]
    for x in (-.45, .45): m.lathe([(0, 0), (.09, .004), (.125, .02)], (x, .768, .25), WH, n=16); m.lathe([(0, 0), (.09, .004), (.125, .02)], (x, .768, -.25), WH, n=16)
    return m
@prop
def wardrobe(): m = M(); B(m, (0, 1.1, 0), (2.0, 2.2, .62), WD2, 'wood', bevel=.015); [B(m, (-.66 + i * .66, 1.12, .316), (.63, 2.08, .02), [WD, '#aebac0', WD][i], ['wood', 'white', 'wood'][i], bevel=.008, mat=['matte', 'chrome', 'matte'][i]) for i in range(3)]; [m.sph((-.38 + i * .76, 1.1, .34), .018, '#d8b060', n=6) for i in range(2)]; return m
@prop
def bath(): m = M(); m.push(sc=(1, 1, .5)); m.lathe([(.0, .12), (.70, .14), (.80, .52), (.86, .56), (.88, .52), (.84, .10), (.74, 0)], col='#ffffff', n=28, mat='gloss'); m.cyl((0, .44, 0), .78, .01, '#bfe4ea', n=24, mat='gloss'); m.pop(); m.tube([(.8, .5, -.0), (.8, .8, 0), (.68, .82, 0)], .018, '#d0d4d8', n=6); return m
@prop
def toilet(): m = M(); m.lathe([(.13, 0), (.12, .2), (.20, .38), (.22, .42), (.17, .42), (.10, .3)], (0, 0, .08), '#ffffff', n=18, mat='gloss'); B(m, (0, .58, -.22), (.44, .38, .18), '#ffffff', bevel=.03, mat='gloss'); return m
@prop
def sinkv(): m = M(); B(m, (0, .42, 0), (.9, .8, .48), WD2, 'wood', bevel=.012); B(m, (0, .84, 0), (.94, .04, .52), WH, 'marble', bevel=.008); m.lathe([(0, .02), (.15, .03), (.21, .12), (.22, .125)], (0, .855, .02), '#ffffff', n=20, mat='gloss'); m.tube([(0, .86, -.2), (0, 1.08, -.2), (0, 1.06, -.08)], .014, '#d0d4d8', n=6); B(m, (0, 1.6, -.23), (.8, 1.0, .02), '#b4c4cc', bevel=.006, mat='chrome'); return m
@prop
def plant():
    m = M(); m.lathe([(.16, 0), (.22, .36), (.24, .38), (.20, .38), (0, .34)], col='#e0d6c4', n=14)
    for i in range(11):
        a = i * 2.4; ln = .65 + .2 * (i % 3); h = .7 + .13 * (i % 4); G = []
        for t in np.linspace(0, 1, 6): w = .085 * math.sin(math.pi * min(1, t * .9 + .08)); x, y = ln * t ** 1.2, .34 + h * math.sin(t * 1.9); ca, sa = math.cos(a), math.sin(a); G.append([(ca * x - sa * w, y + .02, sa * x + ca * w), (ca * x, y, sa * x), (ca * x + sa * w, y + .02, sa * x - ca * w)])
        m.grid(G, col='#4f8a44'); m.grid(np.array(G) - [0, .004, 0], col='#3d6e36', flip=True)
    return m
@prop
def shelfu(): m = M(); B(m, (0, .95, 0), (2.4, 1.9, .5), WH, 'white', bevel=.01); [B(m, (0, .95, s * .256), (2.34, 1.84, .004), WH, 'shelf', uv=.545, bevel=0) for s in (-1, 1)]; B(m, (0, 1.96, 0), (2.4, .12, .54), '#2f7a5a', bevel=.01); return m
@prop
def cooler(): m = M(); B(m, (0, 1.0, 0), (1.3, 2.0, .7), '#d8dadc', bevel=.02); B(m, (0, 1.05, .352), (1.2, 1.7, .006), '#ffffff', 'shelf', uv=.6, bevel=0, mat='glow'); [m.tube([(x, .5, .38), (x, 1.5, .38)], .012, '#707478', n=5) for x in (-.06, .06)]; B(m, (0, 1.95, .355), (1.2, .14, .01), '#c8322a', bevel=0); return m
@prop
def counter(): m = M(); B(m, (0, .5, 0), (2.0, 1.0, .7), WD2, 'wood', bevel=.015); B(m, (0, 1.02, 0), (2.1, .05, .78), WH, 'marble', bevel=.01); B(m, (.5, 1.2, .0), (.40, .30, .06), '#1b1d1f', bevel=.02, rot=(0, -15, 0)); B(m, (.5, 1.06, .1), (.42, .06, .34), '#2b2d30', bevel=.01); return m
@prop
def stall():
    m = M(); [B(m, (x, 1.15, z), (.07, 2.3, .07), WD2, 'wood', bevel=0) for x in (-1.35, 1.35) for z in (-.75, .75)]; B(m, (0, .42, .25), (2.7, .84, .95), WD, 'wood', bevel=.01)
    G = [[(x, 2.5 - .42 * t - .05 * math.sin(t * 3.1), -.85 + 2.15 * t) for t in np.linspace(0, 1, 6)] for x in np.linspace(-1.5, 1.5, 5)]; m.grid(G, col='#e0523c', lay='stripe', uv=.42, flip=True); m.grid(np.array(G) - [0, .015, 0], col='#a8806c', lay='stripe', uv=.42); m.grid([[(x, 2.03, 1.3), (x, 1.84 + .05 * (i % 2), 1.31)] for i, x in enumerate(np.linspace(-1.5, 1.5, 25))], col='#e0523c', lay='stripe', uv=.42, flip=True)
    B(m, (0, .98, .22), (2.62, .22, .88), WD2, 'wood', bevel=.01, rot=(0, 12, 0)); return m
@prop
def fruit(): m = M(); [ (B(m, (-.98 + i * .65, 1.05, .22), (.62, .16, .84), WD, 'wood', bevel=.005, rot=(0, 12, 0)), m.push((-.98 + i * .65, 1.13, .22), (0, 12, 0)), m.box((0, .03, 0), (.55, .12, .76), '#ffffff', bevel=.05, seg=2, lay='fruit', uv=.25 if 0 else 1.0), m.pop()) for i in range(4)]; return m
@prop
def spice():
    m = M()
    for i in range(10): c = ['#c8541e', '#e0a020', '#8a3a1c', '#6a7a2c', '#b81e24', '#d8b878', '#5a3418', '#e8d8a8', '#a86a28', '#3c5a24'][i]; x, z = -1.05 + (i % 5) * .52, .02 + (i // 5) * .40; m.lathe([(.18, 0), (.21, .16), (.20, .16)], (x, 1.06 - z * .2, z), '#b08a58', n=12); m.lathe([(.195, .13), (.10, .26), (.0, .34)], (x, 1.06 - z * .2, z), c, n=12)
    return m
@prop
def sweets():
    m = M()
    for i in range(4): c = ['#e8902a', '#d8b060', '#f2e4b8', '#b87a34'][i]; x = -.96 + i * .64; m.cyl((x, 1.12, .2), .29, .035, '#c0c4c8', n=22, mat='chrome'); m.cyl((x, 1.155, .2), .265, .05, c, n=22, bevel=.012); [m.sph((x + .16 * math.cos(a), 1.185, .2 + .16 * math.sin(a)), .02, '#7aa040', n=5) for a in np.linspace(0, 5.3, 6)]
    return m
@prop
def cloth(): m = M(); m.tube([(-1.2, 1.55, .1), (1.2, 1.55, .1)], .015, '#c0c4c8', n=6); [m.box((-1.05 + i * .19, 1.17, .1), (.035, .68, .42), ['#c84a5a', '#3a6a9a', '#e8dcc0', '#4a7a5a', '#d89a3a', '#6a4a7a'][i % 6], bevel=.012) for i in range(12)]; return m
@prop
def rack(): m = M(); [m.tube([(x, 0, -.22), (x, .05, 0), (x, 1.45, 0), (x, .05, 0), (x, 0, .22)], .016, '#c0c4c8', n=6) for x in (-.8, .8)]; m.tube([(-.85, 1.45, 0), (.85, 1.45, 0)], .016, '#c0c4c8', n=6); [m.box((-.72 + i * .13, 1.07, 0), (.03, .68, .42), ['#c84a5a', '#2f4f7a', '#e8dcc0', '#4a7a5a', '#d89a3a', '#6a4a7a', '#25282a'][(i * 3) % 7], bevel=.01) for i in range(12)]; return m
@prop
def ac(): m = M(); B(m, (0, 0, .16), (.85, .58, .30), '#d8d8d2', bevel=.015); m.cyl((-.14, 0, .315), .22, .01, '#4a4d50', n=16, rot=(90, 0, 0)); return m
@prop
def tank(): m = M(); m.cyl((0, .85, 0), .55, 1.2, '#26292c', n=16, bevel=.05); [B(m, (x, .12, z), (.08, .24, .08), '#7a7d80', bevel=0) for x in (-.4, .4) for z in (-.4, .4)]; m.cyl((0, 1.5, 0), .2, .1, '#26292c', n=12); return m
@prop
def solar(): m = M(); B(m, (0, .55, 0), (1.8, .05, 1.1), '#1c2f4a', bevel=0, rot=(0, 38, 0), mat='gloss'); m.cyl((0, 1.05, -.58), .24, 1.7, '#d4d6d8', rot=(0, 0, 90), n=14, bevel=.03); [B(m, (x, .4, -.5), (.05, .8, .05), '#8a8d90', bevel=0) for x in (-.7, .7)]; return m
@prop
def dish(): m = M(); m.lathe([(0, 0), (.25, .05), (.42, .16)], (0, .8, 0), '#d8d8d4', n=16, rot=(30, 55, 0)); m.tube([(0, 0, 0), (0, .8, 0)], .025, '#8a8d90', n=5); return m
@prop
def pump(): m = M(); B(m, (0, .1, 0), (1.3, .2, .8), '#b8b4aa', 'concrete', bevel=.03); B(m, (0, 1.05, 0), (.75, 1.7, .5), '#e8e6e0', bevel=.05); B(m, (0, 1.45, .256), (.5, .35, .01), '#0f2a38', bevel=0, mat='glow'); B(m, (0, 1.95, 0), (.8, .16, .54), '#d8322a', bevel=.03); m.tube([(.38, 1.3, .1), (.55, .9, .15), (.45, .5, .15), (.42, 1.1, .2)], .022, '#1a1b1d', n=6); return m
@prop
def cabin():   # كابينة الدولاب، المبدأ عند نقطة التعليق
    m = M(); c = '#ffffff'; m.box((0, -2.05, 0), (1.7, .10, 1.9), c, mat='paint', bevel=.03); m.box((0, -.22, 0), (1.8, .10, 2.0), c, mat='paint', bevel=.04); m.lathe([(1.0, 0), (.6, .18), (.08, .28), (.06, .5)], (0, -.18, 0), c, n=4 * 4, mat='paint'); [m.box((x, -1.15, z), (.06, 1.8, .06), '#e8e8e8', bevel=.01) for x in (-.82, .82) for z in (-.92, .92)]
    [m.box((x, -1.72, 0), (.05, .62, 1.84), c, mat='paint', bevel=.015) for x in (-.82, .82)]; m.box((0, -1.72, -.92), (1.64, .62, .05), c, mat='paint', bevel=.015)
    m.box((0, -1.62, -.62), (1.5, .10, .50), '#8a4a30', mat='seat', bevel=.03); m.box((0, -1.28, -.86), (1.5, .52, .08), '#8a4a30', mat='seat', bevel=.03); return m
@prop
def canopy():   # مظلة: القماش فوق 6.2م
    m = M(); n = 9; G = []
    for i in range(n * 4 + 1):
        t = i / (n * 4) * 2 - 1; a = t * 1.05; R = 5.2; puff = .22 * abs(math.sin(i / 4 * math.pi)); x, y = math.sin(a) * (R + puff), 1.4 + math.cos(a) * (R + puff); ch = 1.25 - .35 * abs(t) ** 2; G.append([(x, y - .02 - .10 * (q + .3) ** 2 + .16 * math.sin(min(1, max(0, (.5 - q))) * 3.1), ch * (q * 2) * .8) for q in np.linspace(.5, -.5, 7)])
    m.grid(G, mat='paint', sel=lambda i, j: ('#ffffff', 'paint') if (i // 4) % 2 else ('#ff5a3a', 'matte'), flip=True); m.grid(np.array(G) - [0, .05, 0], sel=lambda i, j: ('#d8d4cc', 'matte') if (i // 4) % 2 else ('#c8442c', 'matte'))
    for i in range(0, n * 4 + 1, 4):
        for j in (0, 3, 6): p = G[i][j]; m.tube([(.22 * (1 if p[0] > 0 else -1), 1.75, 0), p], .008, '#d8d8d8', n=3)
    return m
@prop
def ring(): m = M(); m.tor((0, 0, 0), 9, .35, '#ffc23d', n=40, m=8, rot=(90, 0, 0), mat='glow'); return m
@prop
def bouquet(): m = M(); m.lathe([(.015, -.12), (.03, 0), (.085, .16)], col='#e8dcc8', n=10); [m.sph((.055 * math.cos(a) * (i % 2 + .4), .19 + .02 * (i % 3), .055 * math.sin(a) * (i % 2 + .4)), .035, ['#d8243c', '#f27a94', '#ffffff'][i % 3], n=7) for i, a in enumerate(np.linspace(0, 6, 9))]; return m
@prop
def bottle(): m = M(); m.lathe([(0, -.08), (.032, -.08), (.033, .04), (.014, .10), (.014, .13), (0, .13)], col='#7ac4e0', n=12, mat='gloss'); m.cyl((0, .135, 0), .016, .02, '#2a6ab0', n=10); m.cyl((0, -.01, 0), .0335, .05, '#ffffff', n=12); return m
@prop
def cup(): m = M(); m.lathe([(0, -.05), (.028, -.05), (.036, .05), (.0, .05)], col='#f4efe4', n=12); m.cyl((0, .055, 0), .039, .014, '#5a3a24', n=12); m.cyl((0, 0, 0), .034, .04, '#a8643a', n=12); return m
@prop
def sandwich(): m = M(); m.box((0, 0, 0), (.10, .05, .16), '#d8a45a', bevel=.02, seg=3); m.box((0, .02, 0), (.108, .014, .165), '#6a9a3a', bevel=.004); m.box((0, .005, 0), (.106, .012, .164), '#c8402a', bevel=.004); m.box((0, 0, -.05), (.11, .056, .09), '#f0ece2', bevel=.02); return m
@prop
def kunafa(): m = M(); m.cyl((0, 0, 0), .10, .012, '#f4f2ec', n=18); m.box((0, .025, 0), (.11, .035, .10), '#e8882a', bevel=.012); m.sph((0, .05, 0), .012, '#7aa040', n=6); return m
@prop
def phone(): m = M(); m.box((0, 0, 0), (.074, .15, .009), '#15171a', bevel=.004); m.box((0, 0, .005), (.066, .138, .001), '#3a8ac8', bevel=0, mat='glow'); return m
@prop
def ringbox(): m = M(); m.box((0, 0, 0), (.06, .03, .06), '#8a1c34', bevel=.006); m.box((0, .035, -.034), (.06, .055, .012), '#8a1c34', bevel=.005, rot=(0, -15, 0)); m.tor((0, .035, 0), .013, .0025, '#ffd878', n=16, m=6, rot=(90, 0, 0), mat='chrome'); m.sph((0, .051, 0), .006, '#ffffff', n=6, mat='chrome'); return m
@prop
def pizza(): m = M(); m.box((0, 0, 0), (.38, .05, .38), '#e8dcc4', bevel=.006); m.box((0, .026, 0), (.24, .002, .24), '#c8322a', bevel=0); return m
@prop
def cap(): m = M(); m.lathe([(.098, 0), (.104, .03), (.135, .075), (.13, .09), (0, .10)], col='#16233f', n=18); m.box((0, .005, .10), (.16, .012, .09), '#0c0d10', bevel=.005, mat='gloss', rot=(0, 14, 0)); m.box((0, .045, .108), (.035, .035, .01), '#e8c050', bevel=.004, mat='chrome'); return m
@prop
def icecream(): m = M(); m.lathe([(0, -.075), (.012, -.07), (.036, .05), (.038, .055), (.030, .055)], col='#c98a45', n=14); m.sph((0, .075, 0), (.036, .034, .036), '#f6e3c4', n=14); m.sph((.006, .118, 0), (.030, .029, .030), '#f08aa8', n=14); return m
@prop
def cone(): m = M(); m.lathe([(.18, 0), (.18, .03), (.13, .03), (.03, .62), (0, .62)], col='#f0622a', n=12); m.lathe([(.098, .24), (.072, .40)], col='#ffffff', n=12); return m
@prop
def suitcase(): m = M(); m.box((0, .3, 0), (.42, .56, .22), '#c8842a', bevel=.04, seg=3); m.tube([(-.1, .58, 0), (-.1, .70, 0), (.1, .70, 0), (.1, .58, 0)], .012, '#26292b', n=5); return m

@prop
def wheel():   # دولاب الهوا: إطارين وأسلاك، المحور z
    m = M()
    for z in (-1.35, 1.35):
        m.tor((0, 0, z), 23, .16, '#f4f4f2', n=64, m=6, rot=(90, 0, 0), mat='gloss'); m.tor((0, 0, z), 19.5, .09, '#f4f4f2', n=64, m=4, rot=(90, 0, 0), mat='gloss')
        for i in range(32): a = i / 32 * 6.28319; b = a + math.pi / 32; m.tube([(23 * math.cos(a), 23 * math.sin(a), z), (19.5 * math.cos(b), 19.5 * math.sin(b), z)], .05, '#f4f4f2', n=4, mat='gloss'); m.tube([(19.5 * math.cos(b), 19.5 * math.sin(b), z), (23 * math.cos(a + math.pi / 16), 23 * math.sin(a + math.pi / 16), z)], .05, '#f4f4f2', n=4, mat='gloss'); m.sph((23.1 * math.cos(a), 23.1 * math.sin(a), z * 1.12), .17, ['#ff5a8a', '#ffd24a', '#5ac8ff'][i % 3], n=6, mat='glow')
        for i in range(16): a = i / 16 * 6.28319; m.tube([(0, 0, z * .8), (19.5 * math.cos(a), 19.5 * math.sin(a), z)], .045, '#e8e8e6', n=4, mat='gloss')
    for i in range(16): a = i / 16 * 6.28319; m.tube([(23 * math.cos(a), 23 * math.sin(a), -1.4), (23 * math.cos(a), 23 * math.sin(a), 1.4)], .07, '#d83a6a', n=6, mat='gloss')
    m.cyl((0, 0, 0), .9, 3.4, '#d83a6a', rot=(90, 0, 0), n=20, mat='gloss', bevel=.08); return m
@prop
def lift():
    m = M(); m.box((0, -.06, 0), (2.5, .12, 2.3), '#c8ccd0', bevel=.02); m.box((0, 2.55, 0), (2.5, .14, 2.3), '#26292c', bevel=.03); m.box((0, 2.47, 0), (1.6, .02, 1.4), '#fff4dc', bevel=0, mat='glow'); [m.box((x, 1.25, z), (.07, 2.5, .07), '#d0d4d8', bevel=.01, mat='chrome') for x in (-1.2, 1.2) for z in (-1.1, 1.1)]; m.tube([(-1.12, 1.0, 1.02), (1.12, 1.0, 1.02)], .025, '#d0d4d8', n=8, mat='chrome'); [m.tube([(x, 1.0, -.9), (x, 1.0, 1.02)], .025, '#d0d4d8', n=8, mat='chrome') for x in (-1.12, 1.12)]; m.box((1.13, 1.3, -.75), (.04, .5, .22), '#2a2d30', bevel=.01); [m.cyl((1.105, 1.42 - i * .16, -.75), .035, .02, '#ffd24a', rot=(0, 0, 90), n=10, mat='glow') for i in range(3)]; return m
@prop
def liftg():
    m = M(); [m.grid([[(x, y, z0), (x, y, z1)] for y in (.05, 2.45)], mat='glass') for x, z0, z1 in ((-1.2, -1.05, 1.05), (1.2, -1.05, 1.05))]; m.grid([[(-1.15, y, 1.1), (1.15, y, 1.1)] for y in (.05, 2.45)], mat='glass'); return m
